# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare retained keys and fractional poses on extracted action copies."""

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


def marker(name):
    ob = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def channel(action):
    (fc,) = [
        f
        for layer in action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for f in bag.fcurves
    ]
    return fc


scene = bpy.context.scene
for slope in (1, -1):
    source = marker("Context")
    for t in (3, 4, 5, 6):
        source.location.z = slope * (t - 4)
        assert source.keyframe_insert(data_path="location", index=2, frame=t)
    full = source.animation_data.action
    original = channel(full)
    for key in original.keyframe_points:
        key.interpolation = "BEZIER"
        key.handle_left_type = key.handle_right_type = "AUTO_CLAMPED"
    original.update()
    reference = [original.evaluate(4 + i / 32) for i in range(33)]
    for freeze in (False, True):
        clip = full.copy()
        ob = marker("Extract")
        ad = ob.animation_data_create()
        ad.action = clip
        ad.action_slot = clip.slots[0]
        curve = channel(clip)
        keys = curve.keyframe_points
        if freeze:
            for i in (1, 2):
                k = keys[i]
                left, right = k.handle_left.copy(), k.handle_right.copy()
                k.handle_left_type = k.handle_right_type = "FREE"
                k.handle_left, k.handle_right = left, right
        keys.remove(keys[3], fast=True)
        keys.remove(keys[0], fast=True)
        for k in keys:
            left, right = k.handle_left.copy(), k.handle_right.copy()
            k.co.x -= 4
            k.handle_left = (left.x - 4, left.y)
            k.handle_right = (right.x - 4, right.y)
        curve.update()
        assert list(clip.frame_range) == [0, 1]
        assert list(full.frame_range) == [3, 6]
        errors = []
        for i, ref in enumerate(reference):
            t = i / 32
            scene.frame_set(int(t), subframe=t - int(t))
            dg = bpy.context.evaluated_depsgraph_get()
            z = ob.evaluated_get(dg).matrix_world.translation.z
            assert abs(z - curve.evaluate(t)) < 2e-6
            errors.append(abs(z - ref))
        assert errors[0] == errors[-1] == 0
        assert max(errors) < 2e-6 if freeze else max(errors) > 0.05
        assert all(original.evaluate(4 + i / 32) == value for i, value in enumerate(reference))
        print("slope", slope, "frozen", freeze, "max error", max(errors))
print("PASS: extracted action boundary handles")
