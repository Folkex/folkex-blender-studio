# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Track a mesh point and a keyed object with a delta under three parent frames."""

import math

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
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene
obj = bpy.data.objects.new("Track", bpy.data.meshes.new("OneSample"))
obj.data.from_pydata([(1, 0, 0)], [], [])
scene.collection.objects.link(obj)
frame = bpy.data.objects.new("Carrier", None)
scene.collection.objects.link(frame)
obj.scale = (2, 1, 1)
obj.delta_scale = (1.5, 1, 1)
obj.rotation_euler.z = math.pi / 2
for f, v in [(2, 0), (8, 3), (14, 0)]:
    obj.location.z = v
    assert obj.keyframe_insert(data_path="location", index=2, frame=f)
action = obj.animation_data.action
curves = [
    fc
    for layer in action.layers
    for strip in layer.strips
    for bag in strip.channelbags
    for fc in bag.fcurves
]
assert len(curves) == 1 and curves[0].array_index == 2
fc = curves[0]


def signature():
    return [
        (tuple(key.co), tuple(key.handle_left), tuple(key.handle_right), key.interpolation)
        for key in fc.keyframe_points
    ]


saved = signature()


def data(f):
    scene.frame_set(f)
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return ev.matrix_world.translation.copy(), ev.matrix_world @ ev.data.vertices[0].co


samples = 0
for angle, xscale, expected in [(0, 1, (1, 0, 0)), (90, 1, (0, 1, 0)), (90, 2, (0, 2, 0))]:
    obj.parent = frame
    obj.matrix_parent_inverse = Matrix.Identity(4)
    frame.rotation_euler.z = math.radians(angle)
    frame.scale.x = xscale
    obj.delta_location.x = 0
    plain = [data(f) for f in range(2, 15)]
    obj.delta_location.x = 1
    for f, (a, b) in enumerate(plain, 2):
        c, d = data(f)
        assert (c - a - Vector(expected)).length < 1e-5, (angle, xscale, f, a, c)
        assert (d - b - Vector(expected)).length < 1e-5
        assert abs((d - c).length - 3) < 1e-5
        assert abs(c.z - fc.evaluate(f)) < 1e-5
        samples += 1
    assert signature() == saved
    print(angle, xscale, tuple(round(x, 6) for x in c - a), round((d - c).length, 6))
assert samples == 39
print("PASS: placement delta in the parent frame")
