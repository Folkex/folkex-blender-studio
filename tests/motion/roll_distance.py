# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure distance mismatch on an unparented constant-radius wheel rolling along Y."""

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
wheel = bpy.data.objects.new("Rolling center", None)
scene.collection.objects.link(wheel)
radius = 0.75
wheel.location.z = radius
wheel.rotation_mode = "XYZ"
for frame, angle in [(0, 0.0), (12, -2.0)]:
    wheel.location.y = -angle * radius
    wheel.rotation_euler.x = angle
    assert wheel.keyframe_insert(data_path="location", index=1, frame=frame)
    assert wheel.keyframe_insert(data_path="rotation_euler", index=0, frame=frame)
action = wheel.animation_data.action
curves = {
    c.data_path: c for l in action.layers for s in l.strips for b in s.channelbags for c in b.fcurves
}
assert len(curves) == 2


def check(travel, spin):
    for path, mode in (("location", travel), ("rotation_euler", spin)):
        fc = curves[path]
        for p in fc.keyframe_points:
            p.interpolation = mode
            p.handle_left_type = p.handle_right_type = "AUTO_CLAMPED"
        fc.update()
    samples = []
    for i in range(13):
        scene.frame_set(i)
        w = wheel.evaluated_get(bpy.context.evaluated_depsgraph_get())
        assert abs(w.matrix_world.translation.z - radius) < 1e-6
        samples.append((w.matrix_world.translation.y, w.rotation_euler.x))
    assert samples[0] == (0, 0) and samples[-1] == (1.5, -2)
    increments = [(y1 - y0, a1 - a0) for (y0, a0), (y1, a1) in zip(samples, samples[1:])]
    mismatch = [dy + radius * da for dy, da in increments]
    peak = max(map(abs, mismatch))
    total = sum(map(abs, mismatch))
    assert abs(sum(mismatch)) < 1e-6
    print(travel, spin, "peak", peak, "summed absolute mismatch", total)
    if travel == spin:
        assert peak < 1e-6
    else:
        assert peak > 0.05 and total > 0.4 and min(mismatch) < 0 < max(mismatch)
    if travel == "BEZIER":
        assert all(increments[i][0] > increments[i + 1][0] for i in range(6, 11))


for modes in [("LINEAR", "LINEAR"), ("BEZIER", "LINEAR"), ("LINEAR", "BEZIER"), ("BEZIER", "BEZIER")]:
    check(*modes)
print("PASS: per-step rolling distance")
