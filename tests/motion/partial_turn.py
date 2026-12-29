# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Stress partial rotation copies at the wrap in a one-axis test armature."""

from math import atan2, degrees, radians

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

ctx = bpy.context
data = bpy.data.armatures.new("Calibration")
rig = bpy.data.objects.new("Roll comparison", data)
ctx.collection.objects.link(rig)
ctx.view_layer.objects.active = rig
rig.select_set(True)
weights = (0.0, 0.125, 0.25, 0.5, 0.75, 0.875, 1.0)
bpy.ops.object.mode_set(mode="EDIT")
for i in range(len(weights) + 1):
    b = data.edit_bones.new(str(i))
    b.head, b.tail = (i, 0, 0), (i, 1, 0)
bpy.ops.object.mode_set(mode="OBJECT")
source, *receivers = rig.pose.bones
source.rotation_mode = "XYZ"
for b, w in zip(receivers, weights):
    c = b.constraints.new("COPY_ROTATION")
    c.target = rig
    c.subtarget = source.name
    c.influence = w


def capture(angle):
    source.rotation_euler.y = radians(angle)
    ctx.view_layer.update()
    return [b.matrix.to_quaternion() for b in receivers]


def separation(a, b):
    q = a.rotation_difference(b)
    return degrees(2 * atan2((q.x * q.x + q.y * q.y + q.z * q.z) ** 0.5, abs(q.w)))


count = 0
worst = 0
for sign in (1, -1):
    for center in (15, 100, 180, 212):
        for half in (0.1, 0.5, 2):
            a, b = [capture(sign * (center + d)) for d in (-half, half)]
            steps = [separation(u, v) for u, v in zip(a, b)]
            if center == 180 and half == 0.1:
                print("Across wrap", sign, [round(s, 4) for s in steps])
            for step, w in zip(steps, weights):
                path = w * (360 - 2 * half if center == 180 else 2 * half)
                worst = max(worst, abs(step - min(path, 360 - path)))
                assert worst < 0.002, (center, half, w, steps, worst)
                count += 1
            if center == 180:
                assert steps[3] > 177 and max(steps[0], steps[-1]) < 4.01
assert count == 168
print("PASS: partial rotation continuity", count, "maximum angular error", worst)
