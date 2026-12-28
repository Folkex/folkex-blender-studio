# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Local, coarse-grid 3D compressible air and exhaust solver for a metric chase shot."""
import argparse
import ctypes as ct
import json
import math
import os
from pathlib import Path
import sys
import time

import numpy as np

R = 287.05
P = 100000.
AMBIENT = 277.15
RHO = P / (R * AMBIENT)


def load_solid(source, nx, ny, nz, dx):
    """Rasterize the union of closed convex components by column intersections."""
    obj = json.loads(Path(source).read_text(encoding="utf-8"))
    if obj.get("units") != "m" or len(obj["exits"]) != 2:
        raise ValueError("Use metre geometry and two rear-facing outlets")
    tag = np.zeros((nz, ny, nx), dtype=np.uint8)
    for part in obj["parts"]:
        pts = np.asarray(part["xyz"], dtype=np.float64).reshape(-1, 3) / dx
        pts += [nx/2 - .5, ny/2 - .5, nz/3 - .5]
        if np.any(pts < 2) or np.any(pts > np.array([nx,ny,nz])-3):
            raise ValueError("Geometry outside the fluid domain")
        triangles = (pts if part["index"] is None else pts[part["index"]]).reshape(-1,3,3)
        a,b,c = triangles.transpose(1,0,2)
        e,f = b-a,c-a
        det = e[:,0]*f[:,2]-e[:,2]*f[:,0]
        imin,jmin,kmin = np.ceil(pts.min(axis=0)).astype(int)
        imax,jmax,kmax = np.floor(pts.max(axis=0)).astype(int)
        ii,kk = np.meshgrid(np.arange(imin,imax+1),np.arange(kmin,kmax+1))
        x,z=ii.ravel(),kk.ravel()
        ok = abs(det)>1e-10
        if not ok.any() or not len(x):
            continue
        e,f,a,det = e[ok],f[ok],a[ok],det[ok]
        for start in range(0,len(x),128):
            xx,zz=x[start:start+128],z[start:start+128]
            u,v=xx[:,None]-a[:,0],zz[:,None]-a[:,2]
            s=(u*f[:,2]-v*f[:,0])/det
            t=(v*e[:,0]-u*e[:,2])/det
            valid=(s>=-1e-6)&(t>=-1e-6)&(s+t<=1.000001)
            h=a[:,1]+s*e[:,1]+t*f[:,1]
            lo=np.where(valid,h,np.inf).min(axis=1)
            hi=np.where(valid,h,-np.inf).max(axis=1)
            for j in np.flatnonzero(valid.any(axis=1)):
                l,r=math.ceil(lo[j]),math.floor(hi[j])
                if l>r:
                    l=r=round((lo[j]+hi[j])*.5)
                tag[zz[j],l:r+1,xx[j]]=1
    y,x=np.mgrid[:ny,:nx]
    for k,(cx,cy,cz) in enumerate(obj["exits"]):
        radius=obj["radius"]
        disk=((x+.5-nx/2)*dx-cx)**2+((y+.5-ny/2)*dx-cy)**2 < radius**2
        section=round(cz/dx+nz/3-.5)
        if disk.sum()<6 or not np.all(tag[section-1][disk]==1):
            raise ValueError("Check outlet location, orientation and resolution")
        tag[section:section+2,disk]=k+2
    return tag


def forces(rows, nstep, warm, frames, wind, jets, route=None):
    """Interpolate image-centre body-frame inflow from the original animated path."""
    matrices=np.array([row[0] for row in rows]).reshape(-1,4,4).transpose(0,2,1)
    origin=matrices[:,:3,3]
    vel=np.gradient(origin,axis=0)*24
    t=np.arange(len(rows))/24.
    x,y,z=origin.T
    x=x-wind*t
    z=z-1.4*t
    gust=np.column_stack((
        wind+3.2*np.sin(.048*z+.031*y+.74*t)+1.28*np.cos(.51*z+.37*y-2.85*t)+.58*np.sin(.89*x-.48*y+3.7*t),
        2.32*np.sin(.152*z-.084*x+1.62*t)+1.22*np.sin(.24*x+.32*z-.9*t)+1.0754*np.sin(.89*x-.48*y+3.7*t),
        1.4+1.45*np.cos(.08*x+1.57*t)-.68*np.cos(.51*y-2.25*t)))
    if route is not None:
        mean=np.asarray(json.loads(Path(route).read_text()),dtype=float)
        if mean.shape!=gust.shape or not np.isfinite(mean).all() or abs(mean).max()>40:
            raise ValueError("Supply one bounded world velocity per pose")
        gust+=mean-[wind,0,1.4]
    inlet=np.einsum('ti,tij->tj',gust-vel,matrices[:,:3,:3])
    at=(np.arange((warm+frames-1)*nstep)+.5)/nstep-warm
    phase=at/24*math.tau
    table=np.column_stack([np.interp(at,np.arange(len(rows)),col) for col in inlet.T]+[
        jets+3.8*np.sin(15.6*phase)+1.8*np.sin(5.7*phase),
        jets+3.8*np.sin(14.2*phase+.4)+1.8*np.sin(6.7*phase),
        2.1*np.sin(8.5*phase)+1.9*np.cos(12.2*phase)])
    return np.ascontiguousarray(table,dtype=np.float32)


def library(paths):
    for path in paths:
        try:
            return ct.CDLL(str(path))
        except OSError:
            continue
    raise RuntimeError("Install the NVIDIA driver and CUDA Toolkit with NVRTC")


class Program:
    """Compile the packaged source only. Use the device context owned by PyTorch."""
    def __init__(self, defines, *, paths=False, shore=False, caustics=False):
        import torch
        torch.cuda.init()
        self.stream=torch.cuda.current_stream()
        self.driver=library(["nvcuda.dll"] if os.name=="nt" else ["libcuda.so.1"])
        if os.name=="nt":
            home=Path(os.environ.get("CUDA_PATH",""))
            if not home.is_absolute():
                raise RuntimeError("Set CUDA_PATH to the local CUDA Toolkit directory")
            compiler=library(sorted((home/"bin").glob("nvrtc64_*.dll"),reverse=True))
        else:
            compiler=library(["libnvrtc.so","libnvrtc.so.12","libnvrtc.so.11.2"])
        program=ct.c_void_p()
        kernel_file=Path(__file__).with_name("caustic.cu" if caustics else "shore_flip.cu" if shore else "path_light.cu" if paths else "cfd.cu")
        source=(defines+kernel_file.read_text(encoding="utf-8")).encode()
        def check(status):
            if status:
                raise RuntimeError(f"NVRTC error {status}")
        check(compiler.nvrtcCreateProgram(ct.byref(program),source,kernel_file.name.encode(),0,None,None))
        major,minor=torch.cuda.get_device_capability()
        options=(ct.c_char_p*3)(b"--std=c++14",b"--use_fast_math",f"--gpu-architecture=compute_{major}{minor}".encode())
        result=compiler.nvrtcCompileProgram(program,3,options)
        length=ct.c_size_t()
        if result:
            compiler.nvrtcGetProgramLogSize(program,ct.byref(length))
            log=ct.create_string_buffer(length.value)
            compiler.nvrtcGetProgramLog(program,log)
            raise RuntimeError(log.value.decode(errors="replace"))
        check(compiler.nvrtcGetPTXSize(program,ct.byref(length)))
        ptx=ct.create_string_buffer(length.value)
        check(compiler.nvrtcGetPTX(program,ptx))
        check(compiler.nvrtcDestroyProgram(ct.byref(program)))
        self.module=ct.c_void_p()
        self.check(self.driver.cuModuleLoadData(ct.byref(self.module),ptx))

    @staticmethod
    def check(status):
        if status:
            raise RuntimeError(f"CUDA driver error {status}")

    def kernel(self,name,count,*tensors,timed=False):
        function=ct.c_void_p()
        self.check(self.driver.cuModuleGetFunction(ct.byref(function),self.module,name.encode()))
        tick=ct.c_int()
        params=[ct.c_void_p(t.data_ptr()) for t in tensors]+([tick] if timed else [])
        args=(ct.c_void_p*len(params))(*(ct.addressof(p) for p in params))
        stream=ct.c_void_p(self.stream.cuda_stream)
        def launch(i=0,keep=params):
            tick.value=i
            self.check(self.driver.cuLaunchKernel(function,(count+127)//128,1,1,128,1,1,0,stream,args,None))
        return launch

    def close(self):
        self.stream.synchronize()
        self.check(self.driver.cuModuleUnload(self.module))


def solve(mesh,poses,out,scale=4,frames=480,warm=9,wind=9.,jets=315.,exhaust=780.,control=False,route=None):
    import torch
    if scale not in (3,4,5,6,8) or not 1<=frames<=480 or not 1<=warm<=48:
        raise ValueError("Check resolution and duration")
    if not -25<=wind<=25 or not 120<=jets<=350 or not 4<=exhaust<=950:
        raise ValueError("Check wind, jet speed and temperature")
    nx,ny,nz=20*scale,10*scale,30*scale
    dx=1/scale
    nstep=120*scale
    dt=1/(24*nstep)
    rows=json.loads(Path(poses).read_text())
    if len(rows)<max(2,frames):
        raise ValueError("Not enough camera poses")
    bc=forces(rows,nstep,warm,frames,wind,jets,route)
    tag=load_solid(mesh,nx,ny,nz,dx)
    if control:
        tag.fill(0)
        bc[:,:3]=[0,0,102]
    initial=np.empty((5,nz,ny,nx),dtype=np.float32)
    initial[:]=np.array([RHO,*bc[0,:3],P],np.float32)[:,None,None,None]
    initial[1:4,tag==1]=0
    jet_density=P/(R*(exhaust+273.15))
    defs=dict(NX=nx,NY=ny,NZ=nz,DX=dx,DT=dt,RHO=RHO,PAMB=P,RHOJET=jet_density)
    out=Path(out)
    out.mkdir(parents=True,exist_ok=False)
    print("Grid",defs, "tags",np.bincount(tag.ravel()),flush=True)
    device=torch.device("cuda")
    state=torch.from_numpy(initial).to(device)
    tmp=torch.empty_like(state)
    s=torch.empty((7,nz,ny,nx),dtype=torch.float32,device=device)
    labels=torch.from_numpy(tag).to(device)
    flows=torch.from_numpy(bc).to(device)
    errors=torch.zeros(1,dtype=torch.int32,device=device)
    src="".join(f"#define {k} {v if isinstance(v,int) else format(v,'.10e')+'f'}\n" for k,v in defs.items())
    program=Program(src)
    dispatch=[(program.kernel("stress",tag.size,a,s),program.kernel("advance",tag.size,a,b,s,labels,flows,errors,timed=True)) for a,b in ((state,tmp),(tmp,state))]
    np.save(out/"solid.npy",tag)
    meta=dict(shape=[nz,ny,nx],spacing=dx,step=dt,substeps=nstep,frames=frames,pre_roll=warm,
              wind=wind,terrain_inflow=route is not None,jet_speed=jets,exhaust_C=exhaust,ambient_K=AMBIENT,pressure_Pa=P,
              fields=["density","u","v","w","pressure_minus_ambient"],units=["kg/m3","m/s","m/s","m/s","Pa"])
    (out/"grid.json").write_text(json.dumps(meta,indent=2)+"\n")
    start=time.perf_counter()
    stats=[]
    for i in range(1-warm,frames):
        for tick in range((i+warm-1)*nstep,(i+warm)*nstep):
            stress,step=dispatch[tick%2]
            stress()
            step(tick)
        if errors.item():
            raise FloatingPointError(f"Invalid state at {i}")
        if i<0:
            continue
        a=state.cpu().numpy()
        if not np.isfinite(a).all():
            raise FloatingPointError("Nonfinite field")
        temp=a[4]/(a[0]*R)
        speed2=a[1]**2+a[2]**2+a[3]**2
        cfl=(np.sqrt(3*speed2)+3*np.sqrt(1.4*R*temp)).max()*dt/dx
        row=dict(frame=i,cfl_bound=float(cfl),max_speed=float(np.sqrt(speed2.max())),
                 max_K=float(temp.max()),min_K=float(temp.min()),min_pressure=float(a[4].min()),
                 max_pressure=float(a[4].max()),inlet=bc[tick,:3].tolist())
        if cfl>1.0:
            raise FloatingPointError(str(row))
        if control:
            row["drift"]=float(np.max(np.abs(a-initial)))
        stats.append(row)
        a[4]-=P
        np.save(out/f"field-{i:04d}.npy",a.astype(np.float16))
        if i%24==0 or i==frames-1:
            print(i,round(time.perf_counter()-start,2),row,flush=True)
    program.close()
    (out/"report.json").write_text(json.dumps(stats,indent=2)+"\n")


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    for name in ("mesh","poses","out"):
        parser.add_argument(name,type=Path)
    for name,value in dict(scale=4,frames=480,warm=9,wind=9.,jets=315.,exhaust=780.).items():
        parser.add_argument("--"+name,type=type(value),default=value)
    parser.add_argument("--route",type=Path,help="Optional sampled mean wind in scene axes")
    parser.add_argument("--control",action="store_true")
    solve(**vars(parser.parse_args()))
