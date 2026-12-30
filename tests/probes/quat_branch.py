# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check pose flip persistence and both neighboring segments at subframes."""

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
        "Use tests/run_probes.py in an empty offline background session with assertions enabled."
    )


scene = bpy.context.scene
scene.tool_settings.use_keyframe_insert_auto = False
bpy.ops.object.armature_add()
rig = bpy.context.object
bpy.ops.object.mode_set(mode="POSE")
bone = rig.pose.bones[0]
bone.rotation_mode = "QUATERNION"
rig.data.bones.active = bone.bone
bone.select = True
assert bpy.context.selected_pose_bones == [bone]
for frame, angle in enumerate((170, -170, -150, -130), 1):
    a = radians(angle / 2)
    bone.rotation_quaternion = (cos(a), 0, 0, sin(a))
    assert bone.keyframe_insert(data_path="rotation_quaternion", frame=frame)
curves = [
    f
    for layer in rig.animation_data.action.layers
    for strip in layer.strips
    for bag in strip.channelbags
    for f in bag.fcurves
]
assert len(curves) == 4


def linearize():
    for f in curves:
        assert len(f.keyframe_points) == 4
        for key in f.keyframe_points:
            key.interpolation = "LINEAR"
        f.update()


def flip(frame, save):
    scene.frame_set(frame)
    current = bone.rotation_quaternion.copy()
    assert bpy.ops.pose.quaternions_flip() == {"FINISHED"}
    assert abs(current.dot(bone.rotation_quaternion) + 1) < 2e-6
    if save:
        assert bone.keyframe_insert(data_path="rotation_quaternion", frame=frame)
        linearize()
    scene.frame_set(1)
    scene.frame_set(frame)
    assert abs(current.dot(bone.rotation_quaternion) - (-1 if save else 1)) < 2e-6


def trace(bad):
    samples = []
    n = 64
    for i in range(3 * n + 1):
        whole, part = divmod(i, n)
        scene.frame_set(1 + whole, subframe=part / n)
        depsgraph = bpy.context.evaluated_depsgraph_get()
        evaluated = rig.evaluated_get(depsgraph).pose.bones[0]
        basis = evaluated.bone.matrix_local.inverted() @ evaluated.matrix
        samples.append(basis.to_3x3() @ Vector((1, 0, 0)))
    step = [degrees(atan2(a.cross(b).z, a.dot(b))) for a, b in zip(samples, samples[1:])]
    paths = [sum(step[j * n : (j + 1) * n]) for j in range(3)]
    assert max(map(abs, step)) < 43
    assert all(abs(total - (-340 if j == bad else 20)) < 0.002 for j, total in enumerate(paths))
    print("Segment angles", [round(t, 3) for t in paths])
    return samples[::n]


linearize()
baseline = trace(0)
flip(2, False)
copies = [trace(0)]
for t in (2, 3, 4):
    flip(t, True)
    copies.append(trace(t - 1))
error = max((a - b).length for poses in copies for a, b in zip(baseline, poses))
assert error < 0.000002
print("Whole-frame marker error", error)
print("PASS: keyed pose flips moved and then removed a subframe turn")
