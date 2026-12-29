# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a quaternion channel edit with a specified world-space tilt."""

from math import atan2, cos, degrees, radians, sin, tan

import bpy
from mathutils import Quaternion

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
axis = (1.0, 0.0, 0.0)
desired = radians(24)
shift = tan(desired / 2)
delta = Quaternion(axis, desired)
poses = [(0, -50), (4, 0), (9, 120), (16, -50)]


def keyed(name, variant):
    ob = bpy.data.objects.new(name, None)
    scene.collection.objects.link(ob)
    ob.rotation_mode = "QUATERNION"
    for frame, angle in poses:
        q = Quaternion(axis, radians(angle))
        ob.rotation_quaternion = delta @ q if variant == "compose" else q
        assert ob.keyframe_insert(data_path="rotation_quaternion", frame=frame)
    data = ob.animation_data
    bag = data.action.layers[0].strips[0].channelbag(data.action_slot)
    assert len(bag.fcurves) == 4
    for curve in bag.fcurves:
        for key in curve.keyframe_points:
            key.interpolation = "LINEAR"
            if variant == "offset" and curve.array_index == 1:
                key.co.y += shift
        curve.update()
        assert tuple(key.co.x for key in curve.keyframe_points) == (0, 4, 9, 16)
    return ob


objects = [keyed(name.title(), name) for name in ("initial", "offset", "compose")]
offsets, composed = [], []
for j in range(65):
    scene.frame_set(j // 4, subframe=(j % 4) / 4)
    graph = bpy.context.evaluated_depsgraph_get()
    start, edited, turned = [ob.evaluated_get(graph).matrix_world.to_quaternion() for ob in objects]
    for pose, out in ((edited, offsets), (turned, composed)):
        rel = pose @ start.inverted()
        if rel.w < 0:
            rel.negate()
        assert abs(rel.y) + abs(rel.z) < 1e-6
        out.append(degrees(2 * atan2(rel.x, rel.w)))
    for (a, first), (b, last) in zip(poses, poses[1:]):
        if a <= j / 4 <= b:
            t = (j / 4 - a) / (b - a)
            p, q = radians(first) / 2, radians(last) / 2
            x = sin(p) * (1 - t) + sin(q) * t
            w = cos(p) * (1 - t) + cos(q) * t
            expected = degrees(2 * (atan2(x + shift, w) - atan2(x, w)))
            assert abs(offsets[-1] - expected) < 0.0001
assert abs(offsets[16] - 24) < 0.0001
assert min(offsets) < 11 and max(offsets) > 28
assert max(abs(v - degrees(desired)) for v in composed) < 0.0001
print(
    "Samples",
    len(offsets),
    "X edit",
    min(offsets),
    max(offsets),
    "composition",
    min(composed),
    max(composed),
)
print("PASS: quaternion component and orientation offset")
