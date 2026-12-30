# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Quantify two failure cases for endpoint-only sculpt comparisons."""

import bpy
from mathutils.bvhtree import BVHTree

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_probes.py in an empty offline background session with assertions enabled."
    )


bpy.ops.wm.read_factory_settings(use_empty=True)


def grid(n, lift=0.0, reverse=False):
    points = [
        (c / n, r / n, lift if c * 2 == n and r * 2 == n else 0)
        for r in range(n + 1)
        for c in range(n + 1)
    ]
    quads = []
    for r in range(n):
        for c in range(n):
            i = r * (n + 1) + c
            quads.append([i, i + 1, i + n + 2, i + n + 1])
    if reverse:
        points.reverse()
        quads = [[len(points) - 1 - i for i in q] for q in quads]
    mesh = bpy.data.meshes.new("Grid")
    mesh.from_pydata(points, [], quads)
    mesh.update()
    obj = bpy.data.objects.new("Patch", mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = (2.0, -1.5, 0.25)
    obj.scale = (1.5, 1.5, 2.0)
    bpy.context.view_layer.update()
    vertices = [obj.matrix_world @ v.co for v in mesh.vertices]
    faces = [list(p.vertices) for p in mesh.polygons]
    return vertices, faces, BVHTree.FromPolygons(vertices, faces)


def moved(a, b):
    # Correspondence also needs provenance on real symmetric meshes.
    if len(a[0]) != len(b[0]) or a[1] != b[1]:
        return None
    return sum((v - w).length > 1e-6 for v, w in zip(a[0], b[0]))


def directed(a, b):
    # A sampled lower bound. The surface between probes may diverge.
    return max(b[2].find_nearest(p)[3] for p in a[0])


coarse = grid(1)
dense = grid(4)
swap = grid(4, reverse=True)
raised = grid(4, lift=0.125)
assert moved(dense, swap) is None and moved(coarse, dense) is None
assert sum((p - q).length > 1e-6 for p, q in zip(dense[0], swap[0])) == 24
assert moved(dense, raised) == 1
for a, b, forward, backward in (
    (dense, swap, 0, 0),
    (coarse, dense, 0, 0),
    (coarse, raised, 0, 0.25),
):
    ab, ba = directed(a, b), directed(b, a)
    print(len(a[0]), len(b[0]), "forward", ab, "backward", ba)
    assert abs(ab - forward) < 1e-6 and abs(ba - backward) < 1e-6
print(
    "PASS: Reordering changed 24 naive pairs on an unchanged surface. Reverse probes found a 0.25 bump missed by the four original corners."
)
