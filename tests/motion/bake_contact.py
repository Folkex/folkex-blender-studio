# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure contact of a hinged foot before and after baking at two cadences."""

from math import asin, floor, sin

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
scene = ctx.scene
bpy.ops.object.select_all(action="DESELECT")


def obj(name, data=None):
    x = bpy.data.objects.new(name, data)
    scene.collection.objects.link(x)
    return x


def channels(x):
    a = x.animation_data.action
    return [c for layer in a.layers for s in layer.strips for bag in s.channelbags for c in bag.fcurves]


def run(n):
    carrier = obj("Lift")
    point = obj("Floor marker")
    rig = obj("Hinge", bpy.data.armatures.new("Hinge"))
    rig.parent = carrier
    for frame, height in [(0, 0.1), (n, 0.9)]:
        carrier.location.z = height
        assert carrier.keyframe_insert(data_path="location", index=2, frame=frame)
    for key in channels(carrier)[0].keyframe_points:
        key.interpolation = "LINEAR"
    channels(carrier)[0].update()
    driver = point.driver_add("location", 1).driver
    var = driver.variables.new()
    var.name = "h"
    var.type = "TRANSFORMS"
    var.targets[0].id = carrier
    var.targets[0].transform_type = "LOC_Z"
    var.targets[0].transform_space = "WORLD_SPACE"
    driver.expression = "sqrt(1-h*h)"
    rig.select_set(True)
    ctx.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    for label, y in [("Socket", -1), ("Link", 0)]:
        b = rig.data.edit_bones.new(label)
        b.head, b.tail = (0, y, 0), (0, y + 1, 0)
    b.parent = rig.data.edit_bones["Socket"]
    b.use_connect = True
    bpy.ops.object.mode_set(mode="POSE")
    p = rig.pose.bones["Link"]
    p.rotation_mode = "XYZ"
    p.constraints.new("DAMPED_TRACK").target = point
    bpy.ops.pose.select_all(action="DESELECT")
    rig.data.bones.active = p.bone
    p.select = True

    def sample(i):
        t = n * i / 128
        scene.frame_set(floor(t), subframe=t - floor(t))
        dep = ctx.evaluated_depsgraph_get()
        r = rig.evaluated_get(dep)
        end = r.matrix_world @ r.pose.bones["Link"].tail
        target = point.evaluated_get(dep).matrix_world.translation
        assert abs((r.matrix_world.translation - target).length - 1) < 2e-6
        return end.z, (end - target).length

    before = [sample(i) for i in range(129)]
    assert max(d for z, d in before) < 2e-6
    assert bpy.ops.nla.bake(
        frame_start=0,
        frame_end=n,
        step=1,
        only_selected=True,
        visual_keying=True,
        clear_constraints=True,
        bake_types={"POSE"},
    ) == {"FINISHED"}
    assert not p.constraints and all('["Link"]' in c.data_path for c in channels(rig))
    (x,) = [c for c in channels(rig) if c.data_path.endswith("rotation_euler") and c.array_index == 0]
    assert len(x.keyframe_points) == n + 1
    assert all(k.interpolation == "LINEAR" for k in x.keyframe_points)
    depths = []
    for i in range(129):
        z, d = sample(i)
        t = n * i / 128
        f = floor(t)
        if t == f:
            assert d < 2e-6
        angle = asin(0.1 + 0.8 * f / n)
        if f < n:
            angle += (t - f) * (asin(0.1 + 0.8 * (f + 1) / n) - angle)
        assert abs(z - (0.1 + 0.8 * i / 128 - sin(angle))) < 2e-6
        depths.append(-z)
    bpy.ops.object.mode_set(mode="OBJECT")
    rig.select_set(False)
    print(
        "Intervals",
        n,
        "worst penetration",
        round(max(depths), 8),
        "phase",
        depths.index(max(depths)) / 128,
    )
    return max(depths)


slow, fine = run(4), run(16)
assert slow > 0.01 and 0 < fine < slow / 6
print("PASS: contact during a visual bake")
