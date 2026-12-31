# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test a child marker after the end of the parent's authored keys."""

import bpy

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
scene = bpy.context.scene
pivot = bpy.data.objects.new("Pivot", None)
head = bpy.data.objects.new("Tip", None)
for ob in (pivot, head):
    scene.collection.objects.link(ob)
head.parent = pivot
head.location.x = 0.5
pivot.rotation_mode = "QUATERNION"
for frame, value in [(1, 0.15), (24, 0.0)]:
    pivot.rotation_quaternion.y = value
    assert pivot.keyframe_insert(data_path="rotation_quaternion", frame=frame)
action = pivot.animation_data.action
(curve,) = [
    c
    for layer in action.layers
    for strip in layer.strips
    for bag in strip.channelbags
    for c in bag.fcurves
    if c.array_index == 2
]
assert curve.extrapolation == "CONSTANT"
noise = curve.modifiers.new("NOISE")
noise.strength = 0.25
noise.scale = 12


def probe(label):
    assert tuple(action.frame_range) == (1, 24)
    points = []
    for f in range(25, 122):
        scene.frame_set(f)
        dg = bpy.context.evaluated_depsgraph_get()
        assert pivot.evaluated_get(dg).matrix_world.translation.length < 1e-7
        point = head.evaluated_get(dg).matrix_world.translation.copy()
        assert abs(point.length - 0.5) < 1e-5
        points.append(point)
    spread = max((p - points[0]).length for p in points)
    print(label, round(spread, 6))
    return spread


assert probe("Unrestricted") > 0.02
noise.use_restricted_range = True
noise.frame_start, noise.frame_end = 1, 24
assert probe("Restricted") < 1e-6
noise.use_restricted_range = False
assert probe("Restored") > 0.02
print("PASS: a child marker can move after a constant key range")
