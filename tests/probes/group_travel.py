# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure translation, stance drift and light alignment under shared Child Of motion."""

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


bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 24


def add(name, data=None):
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    return ob


def make_linear(ob):
    anim = ob.animation_data
    curves = anim.action.layers[0].strips[0].channelbag(anim.action_slot).fcurves
    for fc in curves:
        for point in fc.keyframe_points:
            point.interpolation = "LINEAR"
        fc.update()


def follow(owner, weight):
    c = owner.constraints.new("CHILD_OF")
    c.target = leader
    c.inverse_matrix = Matrix.Identity(4)
    c.influence = weight
    return c


leader = add("Travel")
for f in (0, 24):
    leader.location.y = f / 8
    assert leader.keyframe_insert("location", index=1, frame=f)
make_linear(leader)
scene.frame_set(0)
rig = add("Support rig", bpy.data.armatures.new("Support"))
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
foot = rig.data.edit_bones.new("Contact")
foot.head, foot.tail = (0, 0, 0), (0, 1, 0)
bpy.ops.object.mode_set(mode="POSE")
bone = rig.pose.bones["Contact"]
for f in (0, 24):
    bone.location.y = -f / 8
    assert bone.keyframe_insert("location", index=1, frame=f)
bpy.ops.object.mode_set(mode="OBJECT")
make_linear(rig)
body = follow(rig, 1)
key = add("Key", bpy.data.lights.new("Key", "SPOT"))
key.location.z = 3.0
lamp = follow(key, 1)


def evaluate(f):
    scene.frame_set(int(f), subframe=f - int(f))
    graph = bpy.context.evaluated_depsgraph_get()
    actor = rig.evaluated_get(graph)
    world = actor.matrix_world
    anchor = world @ actor.pose.bones["Contact"].head
    spot = key.evaluated_get(graph).matrix_world
    axis = spot.to_3x3() @ Vector((0, 0, -1))
    point = spot.translation - axis * (spot.translation.z / axis.z)
    return world.translation.y, anchor.y, point.y - world.translation.y


for weight in (1.0, 0.9, 0.8, 0.75, 0.6):
    body.influence = weight
    for lamp_weight in (1.0, weight):
        lamp.influence = lamp_weight
        for i in range(97):
            travel = i / 32
            result = evaluate(i / 4)
            expected = travel * weight, travel * (weight - 1), travel * (lamp_weight - weight)
            assert max(abs(a - b) for a, b in zip(result, expected)) < 2e-6, (result, expected)
        print("Weight", weight, "spot", lamp_weight, "after 8", evaluate(8), "after 24", result)
body.influence = 0.6
lamp.influence = 0.6
for f in (0, 24):
    bone.location.y = -0.6 * f / 8
    assert bone.keyframe_insert("location", index=1, frame=f)
make_linear(rig)
peak = max(max(abs(x) for x in evaluate(i / 4)[1:]) for i in range(97))
assert peak < 2e-6, peak
print("Matched stance and spot, maximum error", peak)
print("PASS: validate both contact and aim after varying shared travel")
