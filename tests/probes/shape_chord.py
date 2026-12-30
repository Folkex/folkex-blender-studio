# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure rigid turning, point interpolation and relative target offsets."""

from math import pi, sqrt

import bpy
from mathutils import Matrix, Vector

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


scene = bpy.context.scene
mesh = bpy.data.meshes.new("Marker plate")
pts = [Vector(p) for p in ((1, 0, 0), (0, 1, 0), (-1, 0, 0), (0, -1, 0))]
mesh.from_pydata(pts, [], [(0, 1, 2, 3)])
obj = bpy.data.objects.new("Travel", mesh)
scene.collection.objects.link(obj)
obj.rotation_euler = (0.1, -0.45, 0.3)
obj.location = (2, 0.5, -0.3)
base = obj.shape_key_add(name="Start")
quarter = obj.shape_key_add(name="Quarter", from_mix=False)
half = obj.shape_key_add(name="Half", from_mix=False)
for key, angle in ((quarter, pi / 2), (half, pi)):
    key.value = 0
    for i, p in enumerate(pts):
        key.data[i].co = Matrix.Rotation(angle, 3, "Z") @ p


def inspect(expected):
    bpy.context.view_layer.update()
    current = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    points = [p.co.copy() for p in current.data.vertices]
    assert len(points) == len(expected)
    for actual, target in zip(points, expected):
        assert (current.matrix_world @ actual - obj.matrix_world @ target).length < 1e-5
    return points


for key, angle, midpoint in ((quarter, pi / 2, sqrt(0.5)), (half, pi, 0.0)):
    for step in range(9):
        u = step / 8
        key.value = u
        vals = inspect([p.lerp(Matrix.Rotation(angle, 3, "Z") @ p, u) for p in pts])
        rigid = Matrix.Rotation(angle * u, 3, "Z") @ pts[0]
        assert abs(rigid.length - 1) < 1e-6
        if step == 4:
            print(key.name, "midpoint radii", vals[0].length, rigid.length)
            assert all(abs(p.length - midpoint) < 1e-5 for p in vals)
    key.value = 0

lift = obj.shape_key_add(name="Lift", from_mix=False)
trim = obj.shape_key_add(name="Return", from_mix=False)
mask = obj.vertex_groups.new(name="Region")
weights = [1, 0.5, 0.25, 0]
up, side = Vector((0, 0, 0.6)), Vector((0.2, -0.2, 0))
for i, w in enumerate(weights):
    lift.data[i].co = pts[i] + up
    trim.data[i].co = pts[i] + up + side
    if w:
        mask.add([i], w, "REPLACE")
trim.relative_key = lift
trim.vertex_group = mask.name
trim.slider_min = -2
trim.slider_max = 2
for a in (0, 0.5, 1):
    lift.value = a
    for b in (-1, 0.5, 1, 2, 0):
        trim.value = b
        inspect([p + a * up + b * w * side for p, w in zip(pts, weights)])
assert all((v.co - p).length < 1e-6 for v, p in zip(base.data, pts))
print("PASS: morph chords and masked relative deltas at thirty-three settings")
