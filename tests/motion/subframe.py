# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a time-scaled peak to evaluated samples at two cadences."""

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
probe = bpy.data.objects.new("Indicator", None)
scene.collection.objects.link(probe)
scene.render.fps = 24
for frame, height in ((4, 0), (7, 6), (10, 0)):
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
for p in curve.keyframe_points:
    p.interpolation = "LINEAR"
curve.update()


def evaluated(t):
    scene.frame_set(int(t), subframe=t - int(t))
    ob = probe.evaluated_get(bpy.context.evaluated_depsgraph_get())
    z = ob.matrix_world.translation.z
    assert abs(z - curve.evaluate(t)) < 1e-5
    return z


assert [evaluated(t) for t in range(4, 11)] == [0.0, 2.0, 4.0, 6.0, 4.0, 2.0, 0.0]
for p in curve.keyframe_points:
    p.co.x = 4 + (p.co.x - 4) * 0.5
curve.update()
assert [p.co.x for p in curve.keyframe_points] == [4, 5.5, 7]
half = [evaluated(4 + n * 0.5) for n in range(7)]
whole = [evaluated(n) for n in range(4, 8)]
assert half == [0.0, 2.0, 4.0, 6.0, 4.0, 2.0, 0.0]
assert whole == [0.0, 4.0, 4.0, 0.0]
print("Retimed keys", [(p.co.x, p.co.y) for p in curve.keyframe_points])
print("Samples", whole, half)
assert abs((max(half) - max(whole)) / max(half) - 1 / 3) < 1e-6
print("PASS: fractional peak and integer samples")
