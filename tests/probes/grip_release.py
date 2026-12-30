# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a handoff from a rotating handle to free motion at fractional times."""

from math import pi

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
        "Use tests/run_probes.py in an empty offline background session with assertions enabled."
    )


scene = bpy.context.scene


def obj(name):
    item = bpy.data.objects.new(name, None)
    scene.collection.objects.link(item)
    return item


def set_mode(item, mode):
    action = item.animation_data.action
    for layer in action.layers:
        for strip in layer.strips:
            for group in strip.channelbags:
                for curve in group.fcurves:
                    for key in curve.keyframe_points:
                        key.interpolation = mode
                    curve.update()


handle = obj("Handle")
handle.location = (1.0, 2.0, -0.5)
for t, angle in [(20, 0), (21, pi / 2)]:
    handle.rotation_euler.z = angle
    handle.keyframe_insert(data_path="rotation_euler", index=2, frame=t)
set_mode(handle, "LINEAR")
scene.frame_set(20)
inv = handle.matrix_world.inverted()
wrist = handle.location.copy()
across = Vector((0, 0.24, 0))
long = Vector((0.9, 0, 0))


def fixture(blend):
    item = obj("Holding")
    item.location = wrist
    constraint = item.constraints.new("CHILD_OF")
    constraint.target = handle
    constraint.inverse_matrix = inv
    for i in (0, 1):
        constraint.influence = 1 - i
        constraint.keyframe_insert(data_path="influence", frame=20 + i)
        item.rotation_euler.z = i * pi / 2
        item.keyframe_insert(data_path="rotation_euler", index=2, frame=20 + i)
    set_mode(item, blend)
    return item


cases = {mode: fixture(mode) for mode in ("CONSTANT", "LINEAR", "BEZIER")}
# All endpoint positions and orientations match. Inspect the center and two offsets.
for mode, item in cases.items():
    errors = []
    for j in range(33):
        scene.frame_set(20 + j // 32, subframe=j % 32 / 32)
        dg = bpy.context.evaluated_depsgraph_get()
        h = handle.evaluated_get(dg).matrix_world
        grip = item.evaluated_get(dg)
        w = grip.matrix_world
        assert (h.translation - w.translation).length < 2e-6
        errors.append([(h @ v - w @ v).length for v in (long, across)])
        if mode != "CONSTANT" and j == 16:
            assert abs(grip.constraints[0].influence - 0.5) < 0.00001
    print(mode, "mid and max lateral errors", errors[16], max(errors))
    assert max(errors[0] + errors[-1]) < 2e-6
    if mode == "CONSTANT":
        assert max(max(pair) for pair in errors) < 2e-6
    else:
        assert errors[16][0] > 0.3 and errors[16][1] > 0.08
print("PASS: rotating handle handoff checked at thirty-three samples in three modes")
