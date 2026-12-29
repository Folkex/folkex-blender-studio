# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the timeline clock, fixed follower progress and end behavior."""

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

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
curve = bpy.data.curves.new("Track", "CURVE")
curve.dimensions = "3D"
curve.use_path = True
curve.path_duration = 40
s = curve.splines.new("BEZIER")
s.bezier_points.add(1)
for p, y in zip(s.bezier_points, (0, 8)):
    p.co = (0, y, 0)
    p.handle_right_type = p.handle_left_type = "VECTOR"
path = bpy.data.objects.new("Track", curve)
scene.collection.objects.link(path)


def follower(label, fixed):
    ob = bpy.data.objects.new(label, None)
    scene.collection.objects.link(ob)
    c = ob.constraints.new("FOLLOW_PATH")
    c.target = path
    c.use_fixed_location = fixed
    c.use_curve_follow = True
    c.forward_axis = "FORWARD_Y"
    c.up_axis = "UP_Z"
    return ob, c


a, clock = follower("Shared", False)
b, factor = follower("Independent", True)
for t, e in ((0, 0), (12, 6), (24, 30)):
    curve.eval_time = e
    assert curve.keyframe_insert(data_path="eval_time", frame=t)
for t, e in ((0, 0), (8, 0.25), (12, 0.5), (20, 0.75), (28, 1.0), (32, 1.125)):
    factor.offset_factor = e
    assert factor.keyframe_insert(data_path="offset_factor", frame=t)
for owner in (curve, b):
    for layer in owner.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for f in bag.fcurves:
                    for point in f.keyframe_points:
                        point.interpolation = "LINEAR"
                    f.update()


def y(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    return ob.evaluated_get(dg).matrix_world.translation.y


def close(v, w):
    assert abs(v - w) < 0.00002, (v, w)


samples = []
for span in (40, 80):
    curve.path_duration = span
    for lag in (0, 4, -4):
        clock.offset = lag
        for t in range(8, 33):
            scene.frame_set(t)
            e = t * 0.5 if t <= 12 else min(30, 6 + 2 * (t - 12))
            seen = y(a)
            close(seen, 8 * (e - lag) / span)
            dist = y(b)
            want = 2 + 0.5 * (t - 8) if t <= 12 else 4 + 0.25 * (t - 12)
            close(dist, want)
            samples.append((span, lag, t, seen, dist))


def get(t, lag):
    return next(row[3] for row in samples if row[:3] == (40, lag, t))


close(get(20, 4), 3.6)
close(get(16, 0), 2.8)
print(len(samples), get(20, 4), get(16, 0), samples[-1][-1])
print("PASS: clock and path factor")
