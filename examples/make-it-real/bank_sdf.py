# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Rasterize the measured bank on the particle grid. Run with Blender's matching OpenVDB."""

import json
import os
import sys
from pathlib import Path

import numpy as np

if os.name == "nt" and "FOLKEX_VDB_BIN" in os.environ:
    dll = os.add_dll_directory(os.environ["FOLKEX_VDB_BIN"])
import openvdb as vdb

home = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
from surf import floor_level

scale_factor = 2 if __name__ == "__main__" and "--fine" in sys.argv[2:] else 1
shape = tuple(i * scale_factor for i in (160, 192, 40))
dx = 0.20 / scale_factor
origin = np.array([48.0, 119.2, -3.2])
centre = origin + dx * 0.5


def solids(root):
    if (root / "Bank.npz").exists():
        raise FileExistsError("Use a fresh bank folder")
    transforms = json.loads((root / "Stones.json").read_text())
    bed = np.load(root / "Bed.npy").reshape(641, 495, 3)
    x, y, z = [centre[i] + np.arange(count) * dx for i, count in enumerate(shape)]
    xx, yy = np.meshgrid(x, y)
    h = floor_level(xx, yy, bed)
    ground = z[:, None, None] < h
    scale = vdb.createLinearTransform(voxelSize=dx)
    acc = np.full(shape, dx * 4, dtype="f4")
    hits = 0
    meshes = {}
    for label, matrix in transforms:
        name = label[-2:]
        if name not in ("01", "03"):
            raise ValueError("Unknown registered rock group")
        if name not in meshes:
            meshes[name] = dict(np.load(root / ("Stone" + name + ".npz")))
        model = meshes[name]
        m = np.array(matrix, dtype="f4")
        p = (model["verts"] @ m[:3, :3].T + m[:3, 3]) - centre
        if (p.min(0) > np.array(shape) * dx + dx).any() or (p.max(0) < -dx).any():
            continue
        level = vdb.FloatGrid.createLevelSetFromPolygons(
            np.ascontiguousarray(p, dtype="f4"),
            np.ascontiguousarray(model["tris"], dtype="u4"),
            transform=scale,
            halfWidth=4.0,
        )
        box = np.zeros(shape, dtype="f4")
        level.copyToArray(box)
        np.minimum(acc, box, out=acc)
        hits += 1
    rock = acc.T < dx * 0.105
    mask = np.where(ground, 1, 0).astype("u1")
    mask[rock] = 2
    mask[0] = mask[-1] = 1
    mask[:, :1] = mask[:, -1:] = mask[:, :, :1] = mask[:, :, -1:] = 1
    if hits < 8 or (mask == 2).sum() < 3000:
        raise ValueError("Inspect solid raster")
    np.savez(
        root / "Bank.npz",
        mask=mask,
        rock_sdf=acc.T.copy(),
        floor=h.astype("f4"),
        origin=origin,
        dx=dx,
        groups=hits,
    )
    print(
        "Rock groups",
        hits,
        "solid cells",
        int((mask == 2).sum()),
        "surface contacts",
        int((mask[16] == 2).sum()),
        flush=True,
    )


if __name__ == "__main__":
    solids(Path(sys.argv[1]))
