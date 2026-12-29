# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a planned short turn, a sign change, and a deliberately long turn."""

from math import atan2, cos, degrees, radians, sin

import bpy
from mathutils import Vector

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
axis = Vector((1.0, -2.0, 3.0)).normalized()
marker = axis.orthogonal().normalized()


def quaternion_at(angle):
    half = radians(angle / 2)
    return (cos(half), *(axis * sin(half)))


def path(angles, interpolation):
    obj = bpy.data.objects.new("Angular path", None)
    scene.collection.objects.link(obj)
    obj.rotation_mode = "QUATERNION"
    for j, angle in enumerate(angles):
        obj.rotation_quaternion = quaternion_at(angle)
        assert obj.keyframe_insert(data_path="rotation_quaternion", frame=2 + 12 * j / (len(angles) - 1))
    curves = [
        f
        for l in obj.animation_data.action.layers
        for s in l.strips
        for b in s.channelbags
        for f in b.fcurves
    ]
    assert len(curves) == 4
    for f in curves:
        for p in f.keyframe_points:
            p.interpolation = interpolation
            p.handle_left_type = p.handle_right_type = "AUTO_CLAMPED"
        f.update()
    trace = []
    for tick in range(97):
        t = 2 + tick / 8
        scene.frame_set(int(t), subframe=t - int(t))
        dg = bpy.context.evaluated_depsgraph_get()
        trace.append(obj.evaluated_get(dg).matrix_world.to_3x3() @ marker)
    steps = [degrees(atan2(axis.dot(a.cross(b)), a.dot(b))) for a, b in zip(trace, trace[1:])]
    assert max(map(abs, steps)) < 25
    return trace, sum(steps), max(map(abs, steps))


for interpolation in ("LINEAR", "BEZIER"):
    experiments = ((15, 75), (15, 75 - 360), (15, -85, -185, -285))
    paths = [path(pair, interpolation) for pair in experiments]
    for (trace, signed, largest), expected in zip(paths, (60, -300, -300)):
        assert abs(signed - expected) < 0.002, signed
        assert all((trace[i] - paths[0][0][i]).length < 2e-6 for i in (0, -1))
        print(interpolation, "degrees", round(signed, 4), "largest step", round(largest, 4))
    assert (paths[0][0][48] - paths[1][0][48]).length > 1.999
    assert paths[1][2] > 2 * paths[2][2]
print("PASS: quaternion paths with equal terminal orientations")
