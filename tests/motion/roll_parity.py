# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare frames on equal directions using two choices of roll reference."""

import math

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

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.object.armature_add(enter_editmode=True)
rig = bpy.context.object
links = rig.data.edit_bones
links[0].name = "Base"
links[0].head = (0, 0, 0)
links[0].tail = (0, 1, 0)
links[0].roll = 0
for name in ("Guide", "Direct", "Cascaded"):
    link = links.new(name)
    link.head = (0, 0, 0)
    link.tail = (0, 1, 0)
bpy.ops.object.mode_set(mode="POSE")
bones = rig.pose.bones


def point():
    obj = bpy.data.objects.new("Goal", None)
    bpy.context.scene.collection.objects.link(obj)
    return obj


mid, end = point(), point()
for name, source, target in (
    ("Guide", "Base", mid),
    ("Direct", "Base", end),
    ("Cascaded", "Guide", end),
):
    owner = bones[name]
    roll = owner.constraints.new("COPY_ROTATION")
    roll.target, roll.subtarget = rig, source
    aim = owner.constraints.new("STRETCH_TO")
    aim.target = target
    aim.rest_length = 1
    aim.volume = "NO_VOLUME"
    aim.keep_axis = "SWING_Y"


def gap(a, b):
    return math.degrees(math.atan2(a.cross(b).length, a.dot(b)))


stats = {}
for tag in ("straight", "one_plane", "mixed"):
    gaps = []
    worst = 0.0
    for turn in (0, 35, -30, 80):
        bones["Base"].rotation_mode = "XYZ"
        bones["Base"].rotation_euler.y = math.radians(turn)
        for bend in (10, 20, 40, 65):
            u = math.radians(bend)
            mid.location = (
                Vector((math.sin(u), math.cos(u), 0)) if tag != "straight" else Vector((0, 1, 0))
            )
            end.location = (
                Vector((0, math.cos(u), math.sin(u)))
                if tag == "mixed"
                else Vector((math.sin(u * 0.6), math.cos(u * 0.6), 0))
            )
            bpy.context.view_layer.update()
            E = rig.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones
            a, b = E["Direct"], E["Cascaded"]
            worst = max(worst, (a.tail - b.tail).length, (a.tail - end.location).length)
            gaps.append(gap(a.x_axis.normalized(), b.x_axis.normalized()))
    stats[tag] = [len(gaps), worst, min(gaps), max(gaps)]
    assert worst < 2e-6, stats
    if tag != "mixed":
        assert max(gaps) < 0.001, stats
    else:
        assert min(gaps) > 0.1 and max(gaps) > 10.0, stats
print(stats)
print("PASS: equal tips can conceal different roll")
