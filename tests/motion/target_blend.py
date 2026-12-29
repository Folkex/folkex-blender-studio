# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure planar aim after a point blend under whole-object transforms."""

from math import atan2, cos, degrees, radians, sin

import bpy
from mathutils import Vector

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

rig = bpy.data.objects.new("Dial", bpy.data.armatures.new("Dial"))
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for name in ("Socket", "Pointer", "Trim", "Input", "Mix"):
    bone = rig.data.edit_bones.new(name)
    y = 2 if name in ("Input", "Mix") else 0
    bone.head, bone.tail = (0, y, 0), (0, y + 1, 0)
    if name != "Socket":
        bone.parent = rig.data.edit_bones["Pointer" if name == "Trim" else "Socket"]
bpy.ops.object.mode_set(mode="OBJECT")
p = rig.pose.bones
for bone in p:
    bone.rotation_mode = "XYZ"


def add(name, kind, source):
    c = p[name].constraints.new(kind)
    c.target = rig
    c.subtarget = source
    return c


copy = add("Mix", "COPY_TRANSFORMS", "Input")
aim = add("Pointer", "DAMPED_TRACK", "Mix")
aim.track_axis = "TRACK_Y"
count = 0
worst = 0
for scale, turn in ((1, 0), (0.25, -38), (3, 125)):
    rig.scale = (scale,) * 3
    rig.location = (3, -2, 1)
    rig.rotation_euler.z = radians(turn)
    for weight in (0, 0.3, 0.5, 0.7, 1):
        copy.influence = weight
        for angle in (-120, -90, -30, 0, 30, 90, 120):
            theta = radians(angle)
            p["Input"].location = (-2 * sin(theta), 2 * cos(theta) - 2, 0)
            for trim in (0, 7):
                p["Trim"].rotation_euler.z = radians(trim)
                bpy.context.view_layer.update()
                r = rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
                b = r.pose.bones
                ideal = atan2(weight * sin(theta), 1 - weight + weight * cos(theta))
                for tag, adj in (("Pointer", 0), ("Trim", trim)):
                    phi = ideal + radians(turn + adj)
                    expected = Vector((-sin(phi), cos(phi), 0)) * scale
                    measured = r.matrix_world.to_3x3() @ (b[tag].tail - b[tag].head)
                    worst = max(worst, (expected - measured).length)
                    assert worst < 1e-5, (weight, angle, trim, tag, worst)
                if scale == 1 and weight == 0.7 and angle == 90:
                    measured = b["Trim"].tail - b["Trim"].head
                    print(
                        "at 90, trim",
                        trim,
                        "measured",
                        round(degrees(atan2(-measured.x, measured.y)), 5),
                    )
                count += 1
print(count, "poses, max endpoint error", worst)
print("PASS: point mix and aim")
