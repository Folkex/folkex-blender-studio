# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure a two-link knee near reach in depth, in projection and against a fixed support."""

import bpy
from bpy_extras.object_utils import world_to_camera_view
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


def add(label, xyz, data=None):
    item = bpy.data.objects.new(label, data)
    scene.collection.objects.link(item)
    item.location = xyz
    return item


foot = add("Fixed support", (0, 2, 0))
guide = add("Side", (3, 0, 0))
view = add("End view", (5, 1, 0), bpy.data.cameras.new("Projection"))
view.rotation_euler = Vector((-1, 0, 0)).to_track_quat("-Z", "Y").to_euler()
view.data.type = "ORTHO"
view.data.ortho_scale = 3
bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
arm = bpy.context.object
links = arm.data.edit_bones
root = links[0]
root.name = "Upper"
root.head, root.tail = (0, 0, 0), (0.6, 0.8, 0)
tip = links.new("Lower")
tip.head, tip.tail = root.tail, (0, 1.6, 0)
tip.parent, tip.use_connect = root, True
bpy.ops.object.mode_set(mode="OBJECT")
ik = arm.pose.bones["Lower"].constraints.new("IK")
ik.use_stretch = False
ik.target, ik.pole_target = foot, guide
ik.chain_count = 2
ik.iterations = 500


def measure(power):
    if arm.animation_data:
        arm.animation_data_clear()
    for i in range(9):
        arm.location.y = 0.002 + 0.158 * (1 - i / 8) ** power
        assert arm.keyframe_insert(data_path="location", index=1, frame=i + 1)
    for layer in arm.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for key in curve.keyframe_points:
                        key.interpolation = "LINEAR"
                    curve.update()
    rows = []
    for tick in range(33):
        scene.frame_set(1 + tick // 4, subframe=tick % 4 / 4)
        deps = bpy.context.evaluated_depsgraph_get()
        rig = arm.evaluated_get(deps)
        top, low = [rig.pose.bones[n] for n in ("Upper", "Lower")]
        origin, knee, contact = [rig.matrix_world @ v for v in (top.head, top.tail, low.tail)]
        error = (contact - foot.location).length
        screen = world_to_camera_view(scene, view.evaluated_get(deps), knee)
        assert error < 0.0005, (tick, error)
        assert abs((knee - origin).length - 1) < 1e-5 and abs((contact - knee).length - 1) < 1e-5
        assert (low.head - top.tail).length < 1e-5
        assert knee.x > 0 and screen.z > 0
        rows.append((origin, knee, screen.xy.copy(), error))
    return rows


def peak(rows, col, step):
    return max((b[col] - a[col]).length for a, b in zip(rows[::step], rows[step::step]))


linear, eased = measure(1), measure(2)
for i in (0, -1):
    assert (linear[i][1] - eased[i][1]).length < 1e-4
for step in (4, 1):
    for case, rows in (("linear", linear), ("eased", eased)):
        print(
            case,
            "interval",
            step / 4,
            "peak root, joint, projected XY, max support error",
            *(round(peak(rows, j, step), 7) for j in range(3)),
            round(max(x[3] for x in rows), 7),
        )
    assert peak(eased, 1, step) < 0.65 * peak(linear, 1, step)
    assert peak(eased, 0, step) > 1.8 * peak(linear, 0, step)
    assert peak(eased, 2, step) > peak(linear, 2, step)
print("PASS: 66 joint samples separate depth, projected spacing and fixed support")
