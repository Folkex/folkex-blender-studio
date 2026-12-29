# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure signed revolutions separately from apparent steps at playback cadence."""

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
axis = Vector((2, -1, 3)).normalized()
marker = axis.orthogonal().normalized()
subdivisions = 24


def make_rotor(turns):
    obj = bpy.data.objects.new("Orientation probe", None)
    scene.collection.objects.link(obj)
    obj.rotation_mode = "QUATERNION"
    n = max(1, abs(turns) * 4)
    previous = None
    for i in range(n + 1):
        half = radians(turns * 180 * i / n)
        obj.rotation_quaternion = (cos(half), *(axis * sin(half)))
        q = obj.rotation_quaternion.copy()
        if previous is not None:
            assert previous.dot(q) > 0.70
        previous = q
        assert obj.keyframe_insert(data_path="rotation_quaternion", frame=3 + 4 * i / n)
    curves = [
        f
        for layer in obj.animation_data.action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for f in bag.fcurves
    ]
    assert len(curves) == 4
    for f in curves:
        assert len(f.keyframe_points) == n + 1
        for key in f.keyframe_points:
            key.interpolation = "LINEAR"
        f.update()
    return obj


def increments(points):
    return [degrees(atan2(axis.dot(a.cross(b)), a.dot(b))) for a, b in zip(points, points[1:])]


cases = (0, 1, -1, 3, -3, 4, -4)
rotors = {t: make_rotor(t) for t in cases}
paths = {t: [] for t in cases}
for i in range(4 * subdivisions + 1):
    frame, fraction = divmod(i, subdivisions)
    scene.frame_set(3 + frame, subframe=fraction / subdivisions)
    graph = bpy.context.evaluated_depsgraph_get()
    for t, obj in rotors.items():
        v = obj.evaluated_get(graph).matrix_world.to_3x3() @ marker
        assert abs(v.dot(axis)) < 2e-6 and abs(v.length - 1) < 2e-6
        paths[t].append(v)

apparent = (0, 1, -1, -1, 1, 0, 0)
for turns, alias in zip(cases, apparent):
    dense = increments(paths[turns])
    frames = paths[turns][::subdivisions]
    coarse = increments(frames)
    gap = max((a - b).length for a, b in zip(frames, paths[alias][::subdivisions]))
    assert gap < 5e-6 and max(map(abs, dense)) < 18
    assert abs(sum(dense) - 360 * turns) < 0.002
    assert abs(sum(coarse) - 360 * alias) < 0.002
    if turns:
        assert all(x * turns > 0 for x in dense)
    print(
        "Turns",
        turns,
        "dense degrees",
        round(sum(dense), 3),
        "whole frame degrees",
        round(sum(coarse), 3),
        "marker gap",
        gap,
    )
print("PASS: signed rotation at two sampling rates")
