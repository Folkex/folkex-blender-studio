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


def solve_low(poses, out, load=98000., depth=16., preroll=60):
    """Band-limited moving point load. Only the output window moves with the aircraft."""
    if not 0 <= load <= 500000 or not 1 <= depth <= 200 or not 0 <= preroll <= 72:
        raise ValueError("Check load, constant depth and pre-roll")
    pos = np.asarray(json.loads(poses.read_text()), float)[:, 0, 12:15]
    if (pos.shape != (480,3) or not np.isfinite(pos).all() or np.min(pos[:,1]) < 4
            or np.max(pos[:,1]) > 8 or np.max(abs(pos[:,0])) > 100
            or not np.allclose(pos[:,2], -80-102*np.arange(480)/24)):
        raise ValueError("Expected the checked 20-second low pass")
    out.mkdir(parents=True, exist_ok=False)
    nx, nz, dx, sub = 384, 1536, 2., 4
    kx = 2*np.pi*np.fft.rfftfreq(nx,dx)
    kz = 2*np.pi*np.fft.fftfreq(nz,dx)
    k = np.hypot(kx[None,:],kz[:,None])
    w2 = 9.81*k*np.tanh(k*depth)
    dt = 1/(24*sub)
    angle = np.sqrt(w2)*dt
    c, s = np.cos(angle), dt*np.sinc(angle/np.pi)
    acc, relax = w2*s, 1-c
    eta = np.zeros_like(k,dtype=complex)
    velocity = np.zeros_like(eta)
    history = []

    def at(i):
        return pos[i] if i >= 0 else pos[0]+i*(pos[1]-pos[0])

    for i in range(-preroll,len(pos)):
        for m in range(sub):
            x0,h,z0 = at(i-1)+(at(i)-at(i-1))*((m+.5)/sub)
            # Analytic Fourier transform of F*h/(2*pi*(r^2+h^2)^1.5).
            force = load*min(1.,(i+preroll)/48) if i < 0 else load
            phase = np.exp(-1j*kz*(z0+2624))[:,None]*np.exp(-1j*kx*(x0+384))[None,:]
            eq = (-force/(dx*dx*1025*9.81))*np.exp(-k*h)*phase
            eq[0,0] = 0
            eta, velocity = c*eta+s*velocity+relax*eq, c*velocity-acc*(eta-eq)
        if i < 0:
            continue
        x0,h,z0 = at(i)
        centre = int(np.floor(z0/dx+.5))
        rows = np.arange(-288,288)
        water = np.fft.irfft2(eta)[(rows+centre+1312)%nz,96:288]
        dz, ds = np.gradient(water,dx)
        r2 = (dx*np.arange(-96,96)-x0)**2 + (dx*(rows+centre)-z0)[:,None]**2
        pressure = load*h/(2*np.pi*(r2+h*h)**1.5)
        history.append([i,float(load/(2*np.pi*h*h)),float(1000*abs(water).max()),float(np.hypot(ds,dz).max())])
        buffer = np.stack((ds*5e4,dz*5e4,water*1e4,pressure*.1),axis=-1)
        np.rint(buffer+128).clip(0,255).astype("u1").tofile(out/f"wave-{i:03d}.rgba")
    (out/"response.json").write_text(json.dumps(dict(load_N=load, depth_m=depth, pre_roll=preroll,
        step_m=dx, substeps=sub, columns=["frame","peak_pressure_Pa","peak_abs_displacement_mm","peak_slope"],
        values=history),indent=2))


if __name__=="__main__":
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("poses",type=Path)
    cli.add_argument("out",type=Path)
    cli.add_argument("--load",type=float,default=98000.)
    cli.add_argument("--depth",type=float,default=16.)
    cli.add_argument("--low",action="store_true",help="Use the finer North Passage low-pass grid")
    args=vars(cli.parse_args())
    solver=solve_low if args.pop("low") else solve
    solver(**args)
