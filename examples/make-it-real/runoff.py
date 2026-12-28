# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Trace separate, surface-bound water beads on the measured rock triangles."""

import json
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

home = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
from entrainment import mdd_header, ready

COUNT = 4096
STEP = 1 / 24
DOWN = Vector((0, 0, -9.81))
BANK = Vector((48.0, 119.2, -3.2))


def bvh(folder):
    vertices = []
    triangles = []
    assets = {key: dict(np.load(folder / f"Stone{key}.npz")) for key in ("01", "03")}
    for label, transform in json.loads((folder / "Stones.json").read_text()):
        mesh = assets[label[-2:]]
        mat = np.asarray(transform)
        points = mesh["verts"] @ mat[:3, :3].T + mat[:3, 3]
        if (points.min(0) > [77.0, 155.0, 5.0]).any() or (points.max(0) < [51.0, 122.0, -0.8]).any():
            continue
        triangles.extend((mesh["tris"].astype("i4") + len(vertices)).tolist())
        vertices.extend(points.tolist())
    if not triangles:
        raise ValueError("Missing original rock surfaces")
    return BVHTree.FromPolygons(vertices, triangles, all_triangles=True)


def immerse(grid, p):
    x, y, z = (p - BANK) * 10.0
    return not (1 <= x < 319 and 1 <= y < 383 and 1 <= z < 79) or grid[int(z), int(y), int(x)] > 88


def drip(folder, follow):
    if (
        not bpy.app.background
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError("Run Blender offline with automatic script execution off")
    tree = bvh(folder)
    rng = np.random.default_rng(137)
    frame_data = []
    free = list(reversed(range(COUNT)))
    active = {}
    longest = 0.0
    elapsed = time.monotonic()
    max_error = 0.0
    with (folder / "Drops.mdd").open("xb") as fp:
        mdd_header(fp, 480, COUNT * 3)
        for f in range(1, 481):
            if follow:
                ready(folder / "Surface/White" / f"White-{f:04}.png")
            impacts = np.load(folder / "Surface/Landings" / f"Fall-{f:04}.npy")
            grid = np.load(folder / "FLIP" / f"Liquid-{f:04}.npy", mmap_mode="r")
            born = 0
            for q in rng.permutation(len(impacts))[:210]:
                if not free:
                    break
                pt = Vector(impacts[q])
                if pt.z < 0.14:
                    continue
                pos, n, face, d = tree.find_nearest(pt, 0.17)
                if pos is None or n.z < -0.32 or immerse(grid, pos + n * 0.105):
                    continue
                i = free.pop()
                radius = float(np.clip(rng.lognormal(-5.58, 0.51), 0.0011, 0.009))
                active[i] = [
                    pos,
                    n,
                    Vector((0, 0, 0)),
                    radius,
                    float(rng.uniform(1.0, 4.7)),
                    float(rng.uniform(0.12, 0.59)),
                    0.0,
                ]
                born += 1
            data = np.zeros((COUNT * 3, 3), "f4")
            data[:COUNT, 2] = -30.0
            data[COUNT * 2 :, 2] = 1.0
            moving = 0
            for i, state in list(active.items()):
                p, n, v, r, life, stick, dist = state
                # Gravity projected onto the current tangent. Small droplets can remain pinned.
                gravity = DOWN - n * DOWN.dot(n)
                speed = max(0.0, gravity.length * 0.101 * r / 0.005 - stick)
                v = (v - n * v.dot(n)) * 0.71 + gravity.normalized() * min(0.47, speed) * 0.29
                guess = p + v * STEP
                q, n2, face, d = tree.find_nearest(guess + n * 0.00018, 0.023)
                life -= STEP
                if (
                    q is None
                    or life <= 0
                    or n2.z < -0.55
                    or n2.dot(n) < 0.15
                    or (q - p).length > 0.029
                    or q.z > p.z + 0.00032
                    or immerse(grid, q + n2 * 0.095)
                ):
                    free.append(i)
                    del active[i]
                    continue
                travel = (q - p).length
                moving += travel > 0.00055
                dist += travel
                longest = max(longest, dist)
                if i % 31 == 0 and f % 8 == 0:
                    max_error = max(max_error, tree.find_nearest(q)[3])
                radius = r * min(1.0, life * 5.0)
                stretch = 1.0 + 0.86 * min(1.0, v.length / 0.49)
                data[i] = q + n2 * (0.28 * radius)
                data[i + COUNT] = (
                    radius / stretch**0.33,
                    radius * stretch,
                    0.84 * radius / stretch**0.33,
                )
                data[i + COUNT * 2] = n2
                active[i] = [q, n2, v, r * (1.0 - 0.135 * travel), life, stick, dist]
            if not np.isfinite(data).all() or len(active) + len(free) != COUNT:
                raise ArithmeticError("Surface pool")
            fp.write(data.astype(">f4").tobytes())
            row = [f, len(impacts), born, len(active), moving]
            frame_data.append(row)
            if f % 24 == 1:
                print(row, round(time.monotonic() - elapsed, 1), flush=True)
    metrics = dict(
        columns=["frame", "landings", "new", "live", "moving"],
        values=frame_data,
        slots=COUNT,
        longest_track_m=longest,
        max_sampled_surface_error_m=max_error,
    )
    if longest < 0.02 or max_error > 0.0001:
        raise ValueError("Verify surface tracks")
    (folder / "Drops.json").write_text(json.dumps(metrics))
    print("Complete", longest, max_error)


if __name__ == "__main__":
    arguments = sys.argv[sys.argv.index("--") + 1 :]
    drip(Path(arguments[0]), "--follow" in arguments)
