# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Integrate density gradients and one-way liquid water along matched camera rays."""
import argparse
import json
import math
import time
from pathlib import Path

import importlib.util
import numpy as np

_spec = importlib.util.spec_from_file_location("folkex_cfd", Path(__file__).resolve().with_name("cfd.py"))
_solver = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_solver)
Program, P, RHO = _solver.Program, _solver.P, _solver.RHO


def local_camera(row):
    ship,camera=(np.array(row[j]).reshape(4,4).T for j in (0,2))
    view=np.linalg.solve(ship,camera)
    result=list(view.T.ravel())
    focal=360/math.tan(math.radians(22))
    for x in (-.96,.96):
        u,v,z,_=np.linalg.solve(view,[x,0,4.974,1])
        if z>=-.5:
            raise ValueError("This plate requires a rear view of the aircraft")
        result.extend((639.5-focal*u/z,359.5+focal*v/z,-.72*focal/z))
    return np.array(result,np.float32)


def integrate(grid,plate,out,first=0,frames=480,humidity=.964,gain=14.,extinction=450.,stream_poses=None,fields_only=False):
    import cv2
    import torch
    if not 0<=humidity<=1 or not 0<=gain<=30 or not 0<=extinction<=10000:
        raise ValueError("Check the humidity, optical gain or extinction")
    meta=json.loads((grid/"grid.json").read_text())
    nz,ny,nx=meta["shape"]
    n=nx*ny*nz
    if (nx,ny,nz) not in [(20*k,10*k,30*k) for k in (3,4,5,6,8)]:
        raise ValueError("Unknown domain")
    poses=json.loads((stream_poses or plate/"verified.json").read_text())
    if first<0 or frames<1 or first+frames>min(meta["frames"],len(poses)):
        raise ValueError("Check the requested frames against both inputs")
    out.mkdir(parents=True,exist_ok=False)
    defs=dict(NX=nx,NY=ny,NZ=nz,DX=20./nx,DT=1./(144*nx),RHO=RHO,PAMB=P,RHOJET=.33)
    src="".join(f"#define {k} {v if isinstance(v,int) else format(v,'.10e')+'f'}\n" for k,v in defs.items())
    program=Program(src)
    def empty(*dims):
        return torch.empty(dims,device="cuda",dtype=torch.float32)
    mask=np.load(grid/"solid.npy",allow_pickle=False)
    if mask.dtype!=np.uint8 or mask.shape!=(nz,ny,nx):
        raise ValueError("Wrong solid mask")
    tag=torch.from_numpy(mask).contiguous().cuda()
    a,prev=empty(5,nz,ny,nx),empty(5,nz,ny,nx)
    rho,goal,l0,l1=empty(n),empty(n),empty(n).zero_(),empty(n)
    field=empty(n,4)
    view,pixels=empty(22),empty(720,1280,3)
    inputs=torch.tensor([humidity,gain,extinction],dtype=torch.float32,device="cuda")
    target=program.kernel("parcel",n,a,tag,rho,goal,inputs)
    advect=[program.kernel("transport",n,prev,a,goal,x,y,tag,timed=True) for x,y in ((l0,l1),(l1,l0))]
    grad=program.kernel("optics",n,a,rho,l0,tag,field)
    rays=program.kernel("rays",1280*720,field,tag,view,pixels,inputs)
    stats=[]
    start=max(0,first-6)
    for i in range(start,first+frames):
        if stream_poses:
            # Only read a frame once both producers have advanced beyond it.
            next_field=grid/(f"field-{i+1:04d}.npy" if i+1<meta["frames"] else "report.json")
            next_plate=plate/(f"clean-{i+1:03d}.png" if i+1<len(poses) else "verified.json")
            limit=time.monotonic()+180
            while not (next_field.exists() and next_plate.exists()):
                if time.monotonic()>limit:
                    raise TimeoutError("Check the solver and plate capture")
                time.sleep(.35)
        flow=np.load(grid/f"field-{i:04d}.npy",allow_pickle=False)
        if flow.shape!=tuple(a.shape) or flow.dtype!=np.float16:
            raise ValueError("Unexpected field")
        a.copy_(torch.from_numpy(flow))
        if i==start:
            prev.copy_(a)
        target()
        for _ in range(6 if i==start else 1):
            for j in range(32):
                advect[j%2](j)
        prev.copy_(a)
        if i<first:
            continue
        view.copy_(torch.from_numpy(local_camera(poses[i])))
        grad()
        rays()
        maps=pixels.cpu().numpy()
        if not np.isfinite(maps).all():
            raise ValueError("Invalid optical field")
        if fields_only:
            # Store displacements and optical depth without touching display colour.
            delta=maps.copy()
            delta[:,:,0]-=np.arange(1280,dtype=np.float32)
            delta[:,:,1]-=np.arange(720,dtype=np.float32)[:,None]
            opacity=delta[:,:,2]
            stats.append([i,float(opacity.max()),float(opacity.mean()),float(abs(delta[:,:,0]).max())])
            np.savez_compressed(out/f"Ray-{i+1:04}.npz",rays=delta)
            if (i-first)%24==0:
                print("Ray field",*stats[-1],flush=True)
            continue
        frame=cv2.imread(str(plate/f"clean-{i:03d}.png"))
        if frame is None or frame.shape!=(720,1280,3):
            raise ValueError("Use the clean matching 1280 x 720 plate")
        rgb=cv2.remap(frame,maps[:,:,:2],None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        opacity=maps[:,:,2:3]
        color=np.array([238.,235.,229.],np.float32)
        rgb=np.sqrt(np.maximum(0.,rgb.astype(np.float32)**2*(1-opacity)+opacity*color**2))
        delta=maps[:,:,0]-np.arange(1280,dtype=np.float32)
        stats.append([i,float(opacity.max()),float(opacity.mean()),float(abs(delta).max())])
        if not cv2.imwrite(str(out/f"flow-{i:03d}.png"),np.rint(rgb).clip(0,255).astype(np.uint8),
                           [cv2.IMWRITE_PNG_COMPRESSION,1]):
            raise OSError("Cannot write frame")
        if (i-first)%48==0:
            print(stats[-1],flush=True)
    program.close()
    if stream_poses:
        observed=json.loads((plate/"verified.json").read_text())
        if any(observed[i][j]!=poses[i][j] for i in range(first,first+frames) for j in (0,2)):
            raise ValueError("Mismatched camera or aircraft motion")
    (out/"optical.json").write_text(json.dumps(dict(humidity=humidity,gain=gain,extinction=extinction,
         columns=["frame","max_alpha","mean_alpha","max_horizontal_pixels"],frames=stats),indent=2)+"\n")


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    for name in ("grid","plate","out"):
        cli.add_argument(name,type=Path)
    for name,value in dict(first=0,frames=480,humidity=.964,gain=14.,extinction=450.).items():
        cli.add_argument("--"+name,type=type(value),default=value)
    cli.add_argument("--stream-poses",type=Path,help="Reference transforms for simultaneous full-length capture")
    cli.add_argument("--fields-only",action="store_true",help="Export floating ray displacement and opacity without a colour plate")
    integrate(**vars(cli.parse_args()))
