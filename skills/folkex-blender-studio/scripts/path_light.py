# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Bake stochastic diffuse light on the registered North Passage surface."""
import argparse
import json
from pathlib import Path
import sys

import numpy as np


def read_surface(path):
    if path.stat().st_size != 512*512*4:
        raise ValueError("Expected the registered 512 square float surface")
    h = np.fromfile(path, dtype="<f4").reshape(512,512)
    if not np.isfinite(h).all() or h.min()<0 or h.max()>4000:
        raise ValueError("Check surface units, registration and sea level")
    return h


def integrate(h, samples=128, bounces=4):
    if samples not in (8,16,32,64,128,256,512) or not 0<=bounces<=8:
        raise ValueError("Check samples and diffuse depth")
    import torch
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from cfd import Program
    terrain = torch.as_tensor(h,device="cuda",dtype=torch.float32).contiguous()
    if tuple(terrain.shape)!=(512,512):
        raise ValueError("Check terrain dimensions")
    result = torch.zeros((512,512,4),device="cuda")
    program = Program(f"#define SAMPLES {samples}\n#define BOUNCES {bounces}\n",paths=True)
    try:
        launch = program.kernel("integrate",512*512,terrain,result,timed=True)
        for i in range(samples//8):
            launch(i)
        return result.cpu().numpy()/samples
    finally:
        program.close()


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("surface",type=Path)
    cli.add_argument("out",type=Path)
    cli.add_argument("--samples",type=int,default=128)
    cli.add_argument("--bounces",type=int,default=4)
    args = cli.parse_args()
    h = read_surface(args.surface)
    light = integrate(h,args.samples,args.bounces)
    if not np.isfinite(light).all() or light.min()<0 or light[:,:,3].max()>1:
        raise RuntimeError("Invalid transport output")
    rgb = light[:,:,:3]
    scene = dict(samples=args.samples,bounces=args.bounces,points=h.size,
                 primary_paths=int(h.size*args.samples),mean=rgb.mean((0,1)).tolist(),
                 solar_visibility=float(light[:,:,3].mean()),clipped=int((rgb>2).sum()))
    args.out.mkdir(parents=True,exist_ok=False)
    np.save(args.out/"field.npy",light)
    encoded = np.dstack((rgb*.5,light[:,:,3]))
    np.rint(np.clip(encoded,0,1)*255).astype("u1").tofile(args.out/"light.rgba")
    (args.out/"bake.json").write_text(json.dumps(scene,indent=2))
    print(scene)


if __name__=="__main__":
    main()
