# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare automatic and pinned tangents around a short pose correction."""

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


scene = bpy.context.scene
times = tuple(i / 16 for i in range(257))


def run(mode):
    ob = bpy.data.objects.new("Probe", None)
    scene.collection.objects.link(ob)
    for t in (0, 4, 7, 8, 9, 12, 16):
        ob.location.x = t * 0.25
        ob.keyframe_insert(data_path="location", index=0, frame=t)
    (curve,) = [
        fc
        for layer in ob.animation_data.action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for fc in bag.fcurves
    ]
    curve.auto_smoothing = "CONT_ACCEL"
    keys = curve.keyframe_points
    for key in keys:
        key.interpolation = "BEZIER"
        key.handle_left_type = key.handle_right_type = "AUTO_CLAMPED"
    curve.update()
    old = [curve.evaluate(t) for t in times]
    saved = [(key.handle_left.copy(), key.handle_right.copy()) for key in keys]
    if mode == "fixed":
        for idx in (2, 4):
            key = keys[idx]
            key.handle_left_type = key.handle_right_type = "FREE"
            key.handle_left, key.handle_right = saved[idx]
    keys[3].co.y += 1.5
    curve.update()
    diff = [(t, abs(curve.evaluate(t) - x)) for t, x in zip(times, old)]
    assert abs(diff[128][1] - 1.5) < 1e-6
    assert max(diff[i * 16][1] for i in (0, 4, 7, 9, 12, 16)) < 1e-6
    before = max((d, t) for t, d in diff if t < 7)
    after = max((d, t) for t, d in diff if t > 9)
    exterior = max(d for t, d in diff if t < 4 or t > 12)
    print(mode, "before, after and remote difference", before, after, exterior)
    return max(before[0], after[0])


assert run("automatic") > 0.01
assert run("fixed") < 1e-5
print("PASS: pinned neighbor tangents confined a correction on a moving curve")
