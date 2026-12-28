# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Read the evaluated bank triangles and true light direction in Blender."""

import json
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

HOME = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOME / "examples/make-it-real"))
from spindrift import verify


def mesh(ob):
    v = np.empty(len(ob.data.vertices) * 3, dtype="f4")
    ob.data.vertices.foreach_get("co", v)
    m = np.asarray(ob.matrix_world, dtype="f4")
    return v.reshape(-1, 3) @ m[:3, :3].T + m[:3, 3]


def faces(ob, v):
    tri = np.empty(len(ob.data.loop_triangles) * 3, dtype="i4")
    ob.data.loop_triangles.foreach_get("vertices", tri)
    tri = tri.reshape(-1, 3)
    keep = (v[:, 0] > 50) & (v[:, 0] < 78) & (v[:, 1] > 120) & (v[:, 1] < 153)
    p = v[tri[keep[tri].any(1)]]
    u = p[:, 1] - p[:, 0]
    w = p[:, 2] - p[:, 0]
    return p[u[:, 0] * w[:, 1] - u[:, 1] * w[:, 0] > 1e-10].astype("f4")


def export():
    verify()
    source = bpy.context.scene
    base = HOME / "build/Capillary"
    if Path(bpy.data.filepath).resolve() != base / "Capillary.blend":
        raise ValueError("Expected Capillary")
    d = HOME / "build/Littoral/Surface"
    d.mkdir(parents=True, exist_ok=False)
    sea = source.objects["FLIP | overtopping water"]
    sun = source.objects["Daybreak"]
    direction = sun.matrix_world.to_quaternion() @ Vector((0, 0, -1))
    original = {}
    for f in (1, 26, 104, 480):
        source.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get()
        original[f] = mesh(sea.evaluated_get(dg))
    bed = source.objects["North Passage | registered terrain"].evaluated_get(dg)
    np.save(d / "Bed.npy", faces(bed, mesh(bed)))
    (d / "Sun.json").write_text(
        json.dumps(
            dict(
                incoming=list(direction),
                strength=sun.data.energy,
                angle=sun.data.angle,
                color=list(sun.data.color),
            )
        )
    )
    # Reference the actual objects in an isolated dependency graph. Nothing is saved to the .blend.
    view = bpy.data.scenes.new("Liquid export")
    for name in (
        "FLIP | density sequence",
        "FLIP | overtopping water",
        "Reference | undisturbed crest heights",
        "Surf | shift, foam, heave",
    ):
        view.collection.objects.link(source.objects[name])
    bpy.context.window.scene = view
    start = time.monotonic()
    for f in range(1, 481):
        view.frame_set(f)
        ob = sea.evaluated_get(bpy.context.evaluated_depsgraph_get())
        v = mesh(ob)
        if f in original:
            assert v.shape == original[f].shape and np.max(np.abs(v - original[f])) < 0.0001, (
                v.shape,
                original[f].shape,
            )
        assert len(v) > 200000
        t = faces(ob, v)
        temp = d / "frame.npy"
        np.save(temp, t)
        temp.rename(d / f"Top-{f:04}.npy")
        if f == 1 or f % 24 == 0:
            print(f, len(t), round(time.monotonic() - start, 2), flush=True)
    print("PASS surface export")


if __name__ == "__main__":
    export()
