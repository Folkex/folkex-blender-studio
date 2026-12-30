# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare three pose operators on a single keyed channel at unequal time distances."""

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
scene.tool_settings.use_keyframe_insert_auto = False
bpy.ops.object.armature_add()
rig = bpy.context.object
bpy.ops.object.mode_set(mode="POSE")
bone = rig.pose.bones[0]
bone.rotation_mode = "XYZ"
rig.data.bones.active = bone.bone
bone.select = True
assert bone in bpy.context.selected_pose_bones
for t, x, v in [(3, 2, 0.0), (5, 9, 0.75), (13, 12, 1.0)]:
    bone.location = (x, 3 * v, -2 * v)
    bone.rotation_euler.z = v
    bone.scale.y = 1 + v
    for path in ("location", "rotation_euler", "scale"):
        assert bone.keyframe_insert(data_path=path, frame=t)


def trial(operator, factor, time=5):
    scene.frame_set(3)
    scene.frame_set(time)
    before = tuple(bone.location) + tuple(bone.rotation_euler) + tuple(bone.scale)
    result = operator(factor=factor, prev_frame=3, next_frame=13, channels="LOC", axis_lock="X")
    after = tuple(bone.location) + tuple(bone.rotation_euler) + tuple(bone.scale)
    print(operator.idname(), time, factor, before[0], after[0])
    assert result == {"FINISHED"} and before[1:] == after[1:]
    return after[0]


for op, expected in (
    (bpy.ops.pose.breakdown, (2, 7, 12)),
    (bpy.ops.pose.relax, (9, 6.5, 4)),
    (bpy.ops.pose.push, (9, 11.5, 14)),
):
    for factor, value in zip((0.0, 0.5, 1.0), expected):
        assert abs(trial(op, factor) - value) < 1e-5
# Explicit equal time offsets. The current value is evaluated before each trial.
assert abs(trial(bpy.ops.pose.relax, 1.0, 8) - 7) < 1e-5
assert abs(trial(bpy.ops.pose.breakdown, 0.5, 8) - 7) < 1e-5
scene.frame_set(3)
scene.frame_set(5)
assert abs(bone.location.x - 9) < 1e-5
print("PASS: breakdown factor and time-aware pose adjustment")
