# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Bake diffuse sky visibility, terrain bounce and solar visibility on a registered height field."""
import argparse
from pathlib import Path

import numpy as np


def horizon(h, dx, dz, distances, spacing):
    """Return the largest elevation tangent and its representative terrain patch per texel."""
    n = len(h)
    axis = np.arange(n)
    slope = np.full_like(h,-1e4)
    index = np.zeros(h.shape, dtype=np.int32)
    for d in distances:
        a, b = round(d*dx), round(d*dz)
        if not (a or b):
            continue
        z, x = axis[:,None]+b, axis[None,:]+a
        offset = z.clip(0,n-1)*n+x.clip(0,n-1)
        angle = (h.ravel()[offset]-h-.35)/float(np.hypot(a,b)*spacing)
        mask = (angle>slope)&(x>=0)&(x<n)&(z>=0)&(z<n)
        np.copyto(index, offset, where=mask, casting="unsafe")
        np.copyto(slope, angle, where=mask)
    return slope, index


def bake(height, spacing=10., sectors=16, bounces=3):
    h = np.asarray(height, np.float32)
    if (h.ndim != 2 or h.shape[0] != h.shape[1] or len(h)<3 or not np.isfinite(h).all()
            or h.min()<0 or spacing<=0 or sectors<4 or not 0<=bounces<=8):
        raise ValueError("Check non-negative square relief and light sampling settings")
    dz, dx = np.gradient(h,spacing)
    ny = 1/np.sqrt(1+dx*dx+dz*dz)
    nx, nz = -dx*ny, -dz*ny
    length = float(np.hypot(.27,1))
    sun, _ = horizon(h,-.27/length,-1/length,np.geomspace(1,len(h),108),spacing)
    vis = np.clip(.5+(.155/length-sun)/.035,0,1)
    vis = vis*vis*(3-2*vis)
    normal_sun = np.maximum(0,(-.27*nx+.155*ny-nz)/np.sqrt(length**2+.155**2))
    sky = np.zeros_like(h)
    weights = []
    # Integrate max(0, N.L) cos(elevation) over each azimuth slice.
    for phi in np.linspace(0,2*np.pi,sectors,endpoint=False):
        a, b = float(np.cos(phi)), float(np.sin(phi))
        tan, idx = horizon(h,a,b,np.geomspace(1,len(h),33),spacing)
        horizontal = a*nx+b*nz
        tangent = np.arctan2(-horizontal,ny)
        top = np.maximum(tangent,np.arctan(tan))

        def primitive(e):
            return horizontal*(.5*e+.25*np.sin(2*e))+.5*ny*np.sin(e)**2

        sky += (2/sectors)*(primitive(np.pi/2)-primitive(top))
        weights.append((idx,(2/sectors)*np.maximum(0,primitive(top)-primitive(tangent))))
    sky = np.clip(sky,0,1)
    snow = np.clip((h-230)/320,0,1)*np.clip((ny-.3)*2,0,1)
    diffuse = np.array([.19,.195,.18]) + snow[...,None]*[.57,.61,.67]
    diffuse[h<=0] = [.018,.065,.092]
    ambient = (sky[...,None]*[.38,.58,.92]).astype("f4")
    direct = ((vis*normal_sun)[...,None]*[3.05,1.85,.96]).astype("f4")
    incoming = direct+ambient
    for _ in range(bounces):
        outgoing = (diffuse*incoming).astype("f4").reshape(-1,3)
        incoming = np.zeros_like(ambient)
        for patch, weight in weights:
            incoming += weight[...,None]*outgoing[patch]
        ambient += incoming
    return ambient, vis


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("surface",type=Path)
    p.add_argument("output",type=Path)
    args = p.parse_args()
    h = np.fromfile(args.surface,dtype="<f4").reshape(512,512)
    rgb, vis = bake(h)
    rgba = np.dstack((rgb/2,vis))
    with args.output.open("xb") as f:
        np.rint(255*np.clip(rgba,0,1)).astype("u1").tofile(f)
    print("Irradiance",rgb.mean((0,1)),"water sun visibility",vis[h==0].mean())


if __name__=="__main__":
    main()
