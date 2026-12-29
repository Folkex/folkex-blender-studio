# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Verify timing and spacing separately for scalar channels with symmetric and unequal durations."""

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

obj = bpy.data.objects.new("Pointer", None)
bpy.context.scene.collection.objects.link(obj)
count = 0
for i, finish in enumerate((20, 26)):
    for frame, value in ((0, 0), (10, 5), (finish, 0)):
        obj.location[i] = value
        assert obj.keyframe_insert(data_path="location", index=i, frame=frame)
    action = obj.animation_data.action
    (fc,) = [
        f
        for layer in action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for f in bag.fcurves
        if f.array_index == i
    ]
    for mode in ("CONSTANT", "LINEAR", "BEZIER"):
        for p in fc.keyframe_points:
            p.interpolation = mode
            p.handle_left_type = p.handle_right_type = "AUTO_CLAMPED"
        fc.update()
        assert [tuple(p.co) for p in fc.keyframe_points] == [(0, 0), (10, 5), (finish, 0)]
        for first, last, initial, final in ((0, 10, 0, 5), (10, finish, 5, 0)):
            values = [fc.evaluate(j) for j in range(first, last + 1)]
            for j, y in enumerate(values):
                t = j / (last - first)
                weight = {"CONSTANT": float(t == 1), "LINEAR": t, "BEZIER": t * t * (3 - 2 * t)}[mode]
                assert abs(y - (initial + (final - initial) * weight)) < 1e-5, (mode, first, last, j, y)
            steps = [abs(b - a) for a, b in zip(values, values[1:])]
            count += len(steps)
            winners = [i + first for i, s in enumerate(steps) if abs(s - max(steps)) < 1e-5]
            if mode == "BEZIER":
                mid = (first + last) // 2
                assert winners == [mid - 1, mid]
            print(
                mode,
                first,
                last,
                "endpoint steps",
                round(steps[0], 6),
                round(steps[-1], 6),
                "maximum",
                round(max(steps), 6),
                "from",
                winners,
            )
assert count == 138
print("PASS: independent timing and spacing")
