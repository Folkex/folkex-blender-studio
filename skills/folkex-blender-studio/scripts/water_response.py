# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""One-way linear gravity waves under an assumed moving pressure footprint."""
import argparse
import json
from pathlib import Path

import numpy as np


def solve(poses, out, load=98000., depth=16., preroll=120):
    if not 0 <= load <= 500000 or not 1 <= depth <= 200 or not 0 <= preroll <= 480:
        raise ValueError("Check load, constant depth and pre-roll")
    rows=json.loads(poses.read_text())
    pos=np.array([row[0][12:15] for row in rows],float)
    if pos.shape!=(480,3) or not np.isfinite(pos).all() or np.min(pos[:,1])<60:
        raise ValueError("Use the 480 matched chase poses in metres")
    out.mkdir(parents=True,exist_ok=False)
    nx,nz,dx=192,576,8.
    x,z=np.meshgrid(dx*np.arange(nx)-768,dx*np.arange(nz)-3328)
    kx,kz=np.meshgrid(2*np.pi*np.fft.rfftfreq(nx,dx),2*np.pi*np.fft.fftfreq(nz,dx))
    k=np.hypot(kx,kz)
    omega=np.sqrt(9.81*k*np.tanh(k*depth))
    dt=1/24
    c=np.cos(omega*dt)
    s=dt*np.sinc(omega*dt/np.pi)
    eta=np.zeros_like(k,dtype=complex)
    velocity=np.zeros_like(eta)
    history=[]
    for i in range(-preroll,len(pos)):
        x0,h,z0=pos[i] if i>=0 else pos[0]+i*(pos[1]-pos[0])
        # Spatial footprint integrates to the assumed aircraft weight on an infinite plane.
        pressure=load*h/(2*np.pi*((x-x0)**2+(z-z0)**2+h*h)**1.5)
        if i<0:
            pressure*=min(1.,(preroll+i)/48)
        eq=-np.fft.rfft2(pressure)/(1025*9.81)
        eq[0,0]=0
        eta,velocity=c*eta+s*velocity+(1-c)*eq, c*velocity-omega**2*s*(eta-eq)
        if i<0:
            continue
        water=np.fft.irfft2(eta)
        dz,dxs=np.gradient(water,dx)
        history.append([i,float(pressure.max()),float(1000*abs(water).max()),float(np.hypot(dxs,dz).max())])
        buffer=np.stack((dxs*1e7,dz*1e7,water*5e5,pressure*40),axis=-1)
        np.rint(buffer+128).clip(0,255).astype("u1").tofile(out/f"wave-{i:03d}.rgba")
    (out/"response.json").write_text(json.dumps(dict(load_N=load,depth_m=depth,pre_roll=preroll,
      columns=["frame","peak_pressure_Pa","peak_abs_displacement_mm","peak_slope"],values=history),indent=2))


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("poses",type=Path)
    cli.add_argument("out",type=Path)
    cli.add_argument("--load",type=float,default=98000.)
    cli.add_argument("--depth",type=float,default=16.)
    solve(**vars(cli.parse_args()))
