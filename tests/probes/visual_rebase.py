# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Transfer a held pose between two world-space Child Of constraints on a root bone."""

import bpy
from mathutils import Matrix, Vector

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


sc = bpy.context.scene
view = bpy.context.view_layer
bpy.ops.object.select_all(action="DESELECT")


def make(name, pos, angles, data=None):
    item = bpy.data.objects.new(name, data)
    sc.collection.objects.link(item)
    item.location = pos
    item.rotation_euler = angles
    return item


a = make("Donor", (1, -2, 3), (0.6, -0.3, 0.7))
b = make("Recipient", (-2, 0.6, 2), (-0.2, 0.5, -1.4))
mark = make("Snapshot", (0, 0, 0), (0, 0, 0))
rig = make("Owner", (2, 1, 0.8), (-0.15, 0.8, -0.4), bpy.data.armatures.new("Skeleton"))
view.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bone = rig.data.edit_bones.new("Holder")
bone.head = (0.1, 0.5, -0.2)
bone.tail = (-0.3, 0.6, 0.6)
bone.roll = 0.5
bpy.ops.object.mode_set(mode="OBJECT")
pb = rig.pose.bones["Holder"]
pb.location = (0.4, 0.8, -0.7)
pb.rotation_mode = "XYZ"
pb.rotation_euler = (0.4, -0.5, 0.7)
for parent in (a, b):
    c = pb.constraints.new("CHILD_OF")
    c.target = parent
    c.owner_space = c.target_space = "WORLD"
    c.inverse_matrix = Matrix.Identity(4)


def world():
    view.update()
    r = rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return r.matrix_world @ r.pose.bones[pb.name].matrix


def error(m, n):
    return max(
        (m @ v - n @ v).length
        for v in map(Vector, ((0, 0, 0), (0.37, 0, 0), (0, 0.73, 0), (0, 0, 0.52)))
    )


def record(frame):
    for c in pb.constraints:
        c.keyframe_insert(data_path="influence", frame=frame)
    for path in ("location", "rotation_euler", "scale"):
        pb.keyframe_insert(data_path=path, frame=frame)


pb.constraints[1].influence = 0
goal = world()
record(10)
rig.select_set(False)
view.objects.active = mark
mark.select_set(True)
snap = mark.constraints.new("COPY_TRANSFORMS")
snap.target = rig
snap.subtarget = pb.name
snap.owner_space = snap.target_space = "WORLD"
view.update()
assert bpy.ops.object.visual_transform_apply() == {"FINISHED"}
mark.constraints.remove(snap)
view.update()
held = mark.matrix_world.copy()
print("Visual snapshot error", error(held, goal))
assert error(held, goal) < 1e-5
pb.constraints[0].influence = 0
pb.constraints[1].influence = 1
view.update()
pb.matrix = rig.matrix_world.inverted() @ held
naive = error(world(), goal)
print("Ignoring the receiving space", naive)
assert naive > 0.5
pb.matrix = rig.matrix_world.inverted() @ b.matrix_world.inverted() @ held
print("Solved world error", error(world(), goal))
assert error(world(), goal) < 1e-5
record(11)
for layer in rig.animation_data.action.layers:
    for strip in layer.strips:
        for bag in strip.channelbags:
            for curve in bag.fcurves:
                for key in curve.keyframe_points:
                    key.interpolation = "CONSTANT"
                curve.update()
worst = 0
for i in list(range(33)) + list(reversed(range(33))):
    sc.frame_set(10 + i // 32, subframe=(i % 32) / 32)
    worst = max(worst, error(world(), goal))
    assert pb.constraints[1].influence == int(i == 32)
print("Forward and reverse world error", worst)
assert worst < 1e-5
print("PASS: rebased a visual pose between two world references on a transformed armature")
