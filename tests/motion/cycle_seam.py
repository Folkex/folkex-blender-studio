# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish duplicate delivery, an open seam and a kink in an in-place loop."""

import math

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
scene.render.fps = 25
scene.render.fps_base = 1
first, period = 3, 18
stop = first + period
inc = 0.125


def measure(label, penultimate, last, include_end=False):
    body = bpy.data.objects.new(label, None)
    tip = bpy.data.objects.new(label + " tip", None)
    scene.collection.objects.link(body)
    scene.collection.objects.link(tip)
    tip.parent = body
    body.location = (2, -1, 1)
    tip.location = (0.25, 0, 0)
    for t, z in [
        (first, 0),
        (first + 3, 0.375),
        (first + 8, 0.625),
        (stop - 3, penultimate),
        (stop, last),
    ]:
        tip.location.z = z
        assert tip.keyframe_insert(data_path="location", index=2, frame=t)
    (curve,) = (
        c
        for layer in tip.animation_data.action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for c in bag.fcurves
    )
    for key in curve.keyframe_points:
        key.interpolation = "LINEAR"
    curve.modifiers.new("CYCLES")
    curve.update()
    scene.frame_start = first
    scene.frame_end = stop if include_end else stop - 1
    count = scene.frame_end - scene.frame_start + 1

    def point(t, ob=tip):
        scene.frame_set(math.floor(t), subframe=t - math.floor(t))
        graph = bpy.context.evaluated_depsgraph_get()
        return ob.evaluated_get(graph).matrix_world.translation.copy()

    assert (point(first, body) - point(stop, body)).length < 1e-6
    start, end = point(first), point(stop)
    right = (point(first + inc) - start) / inc
    left = (end - point(stop - inc)) / inc
    gap = (end - start).length
    kink = (right - left).length
    step = (point(scene.frame_end) - start).length
    print(label, "samples", count, "gap", gap, "velocity change", kink, "wrap step", step)
    return count, gap, kink, step


smooth = measure("smooth", -0.375, 0)
held = measure("duplicate", -0.375, 0, True)
open_end = measure("offset", -0.3125, 0.0625)
reverse = measure("reverse", 0.375, 0)
for actual, expected in [
    (smooth, (18, 0, 0, 0.125)),
    (held, (19, 0, 0, 0)),
    (open_end, (18, 0.0625, 0, 0.0625)),
    (reverse, (18, 0, 0.25, 0.125)),
]:
    assert all(abs(a - b) < 1e-6 for a, b in zip(actual, expected)), (actual, expected)
print("PASS: loop range position and one-sided velocity")
