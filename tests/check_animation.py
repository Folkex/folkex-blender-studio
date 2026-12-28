# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure independent causes of unexpected movement on synthetic animation data."""
from math import isclose
import bpy

assert bpy.app.background and not bpy.data.filepath and not bpy.app.online_access
assert not bpy.context.preferences.filepaths.use_scripts_auto_execute


def check_hold():
    probe = bpy.data.objects.new("Hold probe", None)
    for frame, value in ((1, -2), (7, 0), (13, 0), (19, 2)):
        probe.location.x = value
        probe.keyframe_insert(data_path="location", index=0, frame=frame)
    animation = probe.animation_data
    strip = animation.action.layers[0].strips[0]
    curve = strip.channelbag(animation.action_slot).fcurves[0]
    assert len(curve.keyframe_points) == 4
    for smoothing in ("NONE", "CONT_ACCEL"):
        curve.auto_smoothing = smoothing
        errors = []
        for kind in ("AUTO", "AUTO_CLAMPED"):
            for point in curve.keyframe_points:
                point.interpolation = "BEZIER"
                point.handle_left_type = point.handle_right_type = kind
            curve.update()
            assert all(isclose(curve.evaluate(f), 0.0, abs_tol=1e-6) for f in (7, 13))
            peak = max(abs(curve.evaluate(7 + sample / 10)) for sample in range(61))
            print(f"{smoothing} {kind} peak between equal endpoints = {peak:.8f}")
            errors.append(peak)
        assert errors[0] > 0.01 and errors[1] < 1e-6, errors
    print("PASS", bpy.app.version_string, "on the isolated translation curve")


def check_steps():
    def make_curve(name, axis):
        probe = bpy.data.objects.new(name, None)
        for frame in (0, 9, 10, 21, 30):
            probe.location[axis] = frame
            probe.keyframe_insert(data_path="location", index=axis, frame=frame)
        data = probe.animation_data
        strip = data.action.layers[0].strips[0]
        curve = strip.channelbag(data.action_slot).fcurves[0]
        for point in curve.keyframe_points:
            point.interpolation = "LINEAR"
        curve.update()
        return curve

    def stepped(curve, phase):
        modifier = curve.modifiers.new(type="STEPPED")
        modifier.frame_step = 10
        modifier.frame_offset = phase
        return modifier


    left, right, body = [make_curve(name, i) for i, name in enumerate(("L", "R", "Torso"))]
    step_l, step_r = stepped(left, 0), stepped(right, 0)
    times = (1, 5, 9, 9.99, 10, 11, 19, 20, 21, 29.99, 30)
    print("times", times)
    for curve in (left, right, body):
        print("axis", curve.array_index, [round(curve.evaluate(f), 3) for f in times])
    for frame in times:
        assert isclose(left.evaluate(frame), 10 * (frame // 10), abs_tol=1e-5)
        assert isclose(left.evaluate(frame), right.evaluate(frame), abs_tol=1e-5)
        assert isclose(body.evaluate(frame), frame, abs_tol=1e-5)
    assert left.evaluate(9) != 9
    step_r.frame_offset = 1
    print("offset", right.evaluate(9), right.evaluate(10), right.evaluate(11))
    assert right.evaluate(10) != left.evaluate(10)
    assert isclose(right.evaluate(11), 11, abs_tol=1e-5)
    step_l.mute = True
    assert isclose(left.evaluate(9), 9, abs_tol=1e-5)
    print("PASS", bpy.app.version_string, "paired step timing, skipped target, clean neighbor and bypass")


def check_nla():
    scene = bpy.context.scene
    probe = bpy.data.objects.new("NLA probe", None)
    scene.collection.objects.link(probe)
    anim = probe.animation_data_create()

    def add_strip(name, keys):
        for frame, size, rotation in keys:
            probe.scale.x = size
            probe.keyframe_insert(data_path="scale", index=0, frame=frame)
            if rotation is not None:
                probe.rotation_euler.y = rotation
                probe.keyframe_insert(data_path="rotation_euler", index=1, frame=frame)
        action = anim.action
        slot = anim.action_slot
        action.name = name
        curves = action.layers[0].strips[0].channelbag(slot).fcurves
        anim.action = None
        track = anim.nla_tracks.new()
        strip = track.strips.new(name, 1, action)
        strip.action_slot = slot
        strip.blend_type = "REPLACE"
        return curves

    def sample(frame):
        scene.frame_set(frame)
        obj = probe.evaluated_get(bpy.context.evaluated_depsgraph_get())
        return (round(obj.scale.x, 6), round(obj.rotation_euler.y, 6))


    base = add_strip("Breath", ((1, 1, None), (11, 1.08, None), (21, 1, None)))
    original = sample(11)
    layer = add_strip("Response", ((1, 1, 0), (11, 1, 0.16), (21, 1, 0)))
    conflict = sample(11)
    assert len(layer) == 2 and len(base) == 1
    layer.remove(layer.find("scale", index=0))
    probe.update_tag()
    forward = [sample(f) for f in range(1, 22)]
    reordered = [sample(f) for f in (11, 20, 3, 21, 1)]
    print("Base", original, "Both", conflict, "After correction", forward[10])
    assert original == (1.08, 0.0) and conflict == (1.0, 0.16)
    assert forward[10] == (1.08, 0.16)
    assert reordered == [forward[f - 1] for f in (11, 20, 3, 21, 1)]
    assert len(layer) == len(base) == 1
    assert isclose(base[0].evaluate(11), 1.08, abs_tol=1e-6)
    print("PASS", bpy.app.version_string, "independent tracks and random access")


def check_bend_signal():
    """Exercise a constrained bend with both a raw and an evaluated reader."""
    from math import radians

    rig = bpy.data.objects.new("Signal probe", bpy.data.armatures.new("Signal probe"))
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    edit = rig.data.edit_bones
    for name in ("Carrier", "Handle", "Joint"):
        shaft = edit.new(name)
        shaft.head, shaft.tail = (0, 0, 0), (0, 1, 0)
        if name != "Carrier":
            shaft.parent = edit["Carrier"]
    bpy.ops.object.mode_set(mode='OBJECT')
    bones = rig.pose.bones
    for bone in bones:
        bone.rotation_mode = 'XYZ'
    joint = bones["Joint"]
    follow = joint.constraints.new('COPY_TRANSFORMS')
    follow.target, follow.subtarget = rig, "Handle"
    marker = bpy.data.objects.new("Readers", None)
    bpy.context.scene.collection.objects.link(marker)
    for axis, source in enumerate(('SINGLE_PROP', 'TRANSFORMS')):
        driver = marker.driver_add("location", axis).driver
        driver.type = 'AVERAGE'
        variable = driver.variables.new()
        variable.type = source
        target = variable.targets[0]
        target.id = rig
        if axis == 0:
            target.data_path = joint.path_from_id("rotation_euler") + "[2]"
        else:
            target.bone_target = joint.name
            target.transform_space = 'LOCAL_SPACE'
            target.rotation_mode = 'XYZ'
            target.transform_type = 'ROT_Z'
    count = 0
    for base in (0, 33, -40):
        for typed in (0, -12):
            for bend in (0, 25, -55, 70, 0):
                bones["Carrier"].rotation_euler.z = radians(base)
                joint.rotation_euler.z = radians(typed)
                bones["Handle"].rotation_euler.z = radians(bend)
                bpy.context.view_layer.update()
                graph = bpy.context.evaluated_depsgraph_get()
                raw, local, _ = marker.evaluated_get(graph).location
                pose = rig.evaluated_get(graph).pose.bones["Joint"]
                actual = pose.parent.matrix.inverted() @ pose.matrix
                assert isclose(actual.to_euler().z, radians(bend), abs_tol=1e-5)
                assert isclose(raw, radians(typed), abs_tol=1e-5)
                assert isclose(local, radians(bend), abs_tol=1e-5)
                count += 1
    print("PASS", bpy.app.version_string, count, "authored and constrained bend samples")


check_hold()
check_steps()
check_nla()
check_bend_signal()
