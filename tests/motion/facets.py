# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a tracked pad against a straight faceted post in Blender."""

from math import cos, pi, sin

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene
bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=1, depth=6, location=(2, -1, 3))
post = bpy.context.object
post.rotation_euler = (0.61, 0.33, -0.2)
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()
ev = post.evaluated_get(dg)
matrix = ev.matrix_world.copy()
verts = [matrix @ v.co for v in ev.data.vertices]
faces = [tuple(f.vertices) for f in ev.data.polygons]
center = matrix.translation.copy()
planes = []
for f in faces:
    a, b, c = [verts[i] for i in f[:3]]
    normal = (b - a).cross(c - a).normalized()
    assert (a - center).dot(normal) > 0 and max((v - a).dot(normal) for v in verts) < 1e-5
    planes.append((a, normal))
tree = BVHTree.FromPolygons(verts, faces)
apothem = cos(pi / 12)
tolerance = 3e-6


def gap(local):
    p = matrix @ Vector(local)
    q, n, index, d = tree.find_nearest(p)
    side = max((p - a).dot(normal) for a, normal in planes)
    return -d if side < 0 else d


count = 0
for face in range(12):
    theta = (face + 0.5) * 2 * pi / 12
    for z in (-1.4, 0, 1.4):
        for d in (-0.01, 0, 0.01, 0.02):
            r = apothem + d
            measured = gap((r * cos(theta), r * sin(theta), z))
            assert abs(measured - d) < tolerance
            if d == 0.02:
                assert r - 1 < 0 < measured
            count += 1
# An edge between two vertices on a common offset circle passes through the post.
a, b = (Vector((1.01 * cos(t), 1.01 * sin(t), 0)) for t in (0, pi / 3))
gaps = [gap(a.lerp(b, i / 64)) for i in range(65)]
assert min(gaps[0], gaps[-1]) > 0.0099
assert gaps[32] < -0.11
print(
    "Four signed offsets on 12 faces at 3 heights",
    count,
    "edge probes",
    len(gaps),
    "ends, middle",
    gaps[0],
    gaps[-1],
    gaps[32],
)
print("PASS: faceted contact and edge samples")
