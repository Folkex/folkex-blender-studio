# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Evaluate order, restricted influence and hold cadence on synthetic height tracks."""

import bpy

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


def track(name, keys):
    probe = bpy.data.objects.new(name, None)
    scene.collection.objects.link(probe)
    for frame, height in keys:
        probe.location.z = height
        assert probe.keyframe_insert(data_path="location", index=2, frame=frame)
    action = probe.animation_data.action
    (curve,) = [
        fc
        for layer in action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for fc in bag.fcurves
    ]
    for point in curve.keyframe_points:
        point.interpolation = "LINEAR"
    curve.update()
    return probe, curve


def offset(curve):
    m = curve.modifiers.new("GENERATOR")
    m.use_additive = True
    m.coefficients = (-2, 0)
    return m


def bound(curve):
    m = curve.modifiers.new("LIMITS")
    m.use_min_y = True
    m.min_y = 0
    return m


def observe(probe, curve):
    values = []
    for frame in range(13):
        scene.frame_set(frame)
        z = probe.evaluated_get(bpy.context.evaluated_depsgraph_get()).matrix_world.translation.z
        assert abs(z - curve.evaluate(frame)) < 1e-5
        values.append(round(z, 5))
    print(probe.name, values)
    return values


flat = [(0, 1), (12, 1)]
for ops, height in [((offset, bound), 0), ((bound, offset), -1)]:
    probe, curve = track("Order", flat)
    for op in ops:
        op(curve)
    assert observe(probe, curve) == [height] * 13
probe, curve = track("Fade", flat)
m = offset(curve)
m.use_restricted_range = True
m.frame_start = 2
m.frame_end = 10
m.blend_in = m.blend_out = 2
assert observe(probe, curve) == [1, 1, 1, 0, -1, -1, -1, -1, -1, 0, 1, 1, 1]
probe, curve = track("Cadence", [(0, 0), (5, 5), (10, 0)])
assert observe(probe, curve) == [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0, 0, 0]
hold = curve.modifiers.new("STEPPED")
hold.frame_step = 2
assert observe(probe, curve) == [0, 0, 2, 2, 4, 4, 4, 4, 2, 2, 0, 0, 0]
hold.frame_offset = 1
assert observe(probe, curve)[1:] == [1, 1, 3, 3, 5, 5, 3, 3, 1, 1, 0, 0]
assert [p.co.x for p in curve.keyframe_points] == [0, 5, 10]
print("PASS: order, influence and step alignment")
