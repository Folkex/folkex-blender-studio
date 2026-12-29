# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the contribution of each side under successive orientation replacements."""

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

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.object.armature_add(enter_editmode=True)
ob = bpy.context.object
E = ob.data.edit_bones
E[0].name = "Start"
for name in ("End", "Sample"):
    b = E.new(name)
    b.head, b.tail = E[0].head, E[0].tail
bpy.ops.object.mode_set(mode="POSE")
p = ob.pose.bones
c = []
for name in ("Start", "End"):
    p[name].rotation_mode = "XYZ"
    a = p["Sample"].constraints.new("COPY_ROTATION")
    a.target = ob
    a.subtarget = name
    a.owner_space = a.target_space = "LOCAL"
    a.mix_mode = "REPLACE"
    c.append(a)


def read(left, right):
    p["Start"].rotation_euler.x = math.radians(left)
    p["End"].rotation_euler.x = math.radians(right)
    bpy.context.view_layer.update()
    m = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones["Sample"].matrix
    return math.degrees((p["Sample"].bone.matrix_local.inverted() @ m).to_euler().x)


count = 0
err = 0
for w, v in [(1.0, 0.5), (0.6, 0.3), (0.3 / 0.7, 0.3), (0.5, 1.0 / 3), (0.25, 0.2)]:
    c[0].influence, c[1].influence = w, v
    for angle in (-60, -30, -5, 5, 30, 60):
        l = read(angle, 0)
        r = read(0, angle)
        both = read(angle, angle)
        err = max(err, abs(l - angle * w * (1 - v)), abs(r - angle * v), abs(both - l - r))
        gap = max(abs(l - angle * w * (1 - v)), abs(r - angle * v), abs(both - l - r))
        if angle == 60 or gap > 0.0001:
            print(angle, w, v, l, r, both, gap)
        if abs(angle * w) <= 1.25:
            # A small residual angle produces a measurable interpolation error.
            assert gap < 0.002
        else:
            assert gap < 0.0001
        count += 3
print(count, err)
assert count == 90
print("PASS: sequential single-axis rotation weights")
