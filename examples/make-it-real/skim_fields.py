# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Sample the existing valley solution below its first cell centre over water only."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np


def route(case, source, poses, target):
    cfg = json.loads((case / "config.json").read_text())
    ground = np.load(case / "ground.npy")
    eta = np.load(case / "eta.npy")
    fields = np.load(source / "wind.npy")
    xmin, ymin, xmax, ymax = cfg["bounds"]
    nz, ny, nx = cfg["shape"]
    if fields.shape != (nz, ny, nx, 5) or ground.shape != (ny+1, nx+1):
        raise ValueError("Check registered case and weather grid")
    xyz = np.asarray(json.loads(poses.read_text()))[:, 0, 12:15]
    x, alt, z = xyz.T
    if len(xyz) != 480 or alt.min() < 4 or alt.max() > 8:
        raise ValueError("Expected the checked low pass")
    u, v = (x-xmin)*nx/(xmax-xmin)-.5, (-z-ymin)*ny/(ymax-ymin)-.5
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    if i.min() < 0 or j.min() < 0 or i.max()+1 >= nx or j.max()+1 >= ny:
        raise ValueError("Flight outside valley grid")
    data = np.zeros_like(xyz)
    bed = np.zeros_like(x)
    centres = (ground[:-1,:-1]+ground[:-1,1:]+ground[1:,:-1]+ground[1:,1:])*.25
    for a in (0, 1):
        for b in (0, 1):
            w = (1-abs(u-i-a))*(1-abs(v-j-b))
            data += fields[0, j+b, i+a, :3]*w[:, None]
            bed += centres[j+b, i+a]*w
    first = .5*eta[1]*(cfg["top"]-bed)
    agl = alt-bed
    if (agl <= 0).any() or (agl > first).any():
        raise ValueError("Expected over-water points below the first cell centre")
    z0 = .001
    data[:, :2] *= (np.log1p(agl/z0)/np.log1p(first/z0))[:, None]
    data[:, 2] *= agl/first
    result = data[:, [0, 2, 1]] * [1, 1, -1]
    if not np.isfinite(result).all():
        raise ValueError("Non-finite low wind")
    target.mkdir(exist_ok=False)
    for name in ("surface.rgba", "mist.rgba", "high.rgba", "relief.u8"):
        shutil.copyfile(source / name, target / name)
    (target / "track.json").write_text(json.dumps(result.round(6).tolist()))
    print("Wind range", result.min(0), result.max(0), "bed", bed.max())


if __name__ == "__main__":
    route(*map(Path, sys.argv[1:]))
