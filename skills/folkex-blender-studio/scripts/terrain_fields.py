# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Run with pvpython. Inspect and sample only the solved internal volume."""
import argparse
import json
from pathlib import Path

import numpy as np
from paraview import servermanager
import paraview.simple as pv
from vtkmodules.util.numpy_support import vtk_to_numpy


def read(case, out):
    meta=json.loads((case/"config.json").read_text())
    steps=meta["iterations"]
    if not (case/str(steps)/"U").is_file():
        raise ValueError("Finish the wind solve first")
    reader=pv.OpenFOAMReader(FileName=str((case/"NorthPassage.foam").resolve()))
    reader.MeshRegions=["internalMesh"]
    reader.CellArrays=["U","p","k","epsilon"]
    pv.GetAnimationScene().AnimationTime=float(steps)
    reader.UpdatePipeline(time=float(steps))
    data=servermanager.Fetch(reader).GetBlock(0)
    nz,ny,nx=meta["shape"]
    if data.GetNumberOfCells()!=nx*ny*nz:
        raise ValueError("Unexpected internal mesh")
    def values(name):
        return vtk_to_numpy(data.GetCellData().GetArray(name)).reshape(nz,ny,nx,-1)
    a=np.concatenate((values("U"),values("k"),values("p")),axis=-1)
    if not np.isfinite(a).all() or a[...,0].std()<0.01 or abs(a[...,:3]).max()>100:
        raise ValueError("Check the wind solver and selected timestep")
    out.mkdir(parents=True,exist_ok=False)
    relief=(case/"relief.u8").read_bytes()
    if len(relief)!=1024**2:
        raise ValueError("Check the registered Gaea height map")
    (out/"relief.u8").write_bytes(relief)
    np.save(out/"wind.npy",a)
    h=np.load(case/"ground.npy",allow_pickle=False)
    h=(h[1:,1:]+h[:-1,1:]+h[1:,:-1]+h[:-1,:-1])*.25
    eta=np.load(case/"eta.npy",allow_pickle=False)
    mids=.5*(eta[1:]+eta[:-1])
    def layer(alt):
        f=np.clip((alt-h)/(meta["top"]-h),0,1)
        l=np.interp(f,mids,np.arange(nz))
        j,i=np.indices(h.shape)
        k=l.astype(int).clip(0,nz-2)
        return a[k,j,i]+(a[k+1,j,i]-a[k,j,i])*(l-k)[...,None]
    def sample(field,x,y):
        u,v=np.clip((x+1920)/40-.5,0,nx-1.001),np.clip((y+960)/40-.5,0,ny-1.001)
        i,j=int(u),int(v)
        u,v=u-i,v-j
        return ((1-v)*((1-u)*field[j,i]+u*field[j,i+1])+
                v*((1-u)*field[j+1,i]+u*field[j+1,i+1]))
    for key,field in [("surface",a[0]),("mist",layer(105)),("high",layer(920))]:
        rgba=np.concatenate((.5+field[...,:3]/48,np.sqrt(np.maximum(0,field[...,3:4]))/8),axis=2)
        np.rint(255*rgba.clip(0,1)).astype("u1").tofile(out/(key+".rgba"))
    track=[]
    for i in range(480):
        t=i/24
        u,v,w,k,p=sample(layer(104+18*np.sin(.49*t)),72*np.sin(.425*t),80+t*102)
        track.append([u,w,-v])
    track=np.round(track,6)
    (out/"track.json").write_text(json.dumps(track.tolist()))
    stats=dict(time=steps,cells=nx*ny*nz,extrema=[a.min(axis=(0,1,2)).tolist(),a.max(axis=(0,1,2)).tolist()],
               route_min=track.min(axis=0).tolist(),route_max=track.max(axis=0).tolist())
    print(stats,flush=True)
    (out/"fields.json").write_text(json.dumps(stats,indent=2))
    pv.SaveData(str((out/"Valley.vtu").resolve()),proxy=pv.MergeBlocks(Input=reader),DataMode="Appended")


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("case",type=Path)
    p.add_argument("output",type=Path)
    args=p.parse_args()
    read(args.case,args.output)
