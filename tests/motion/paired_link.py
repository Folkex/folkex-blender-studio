# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check paired linkage motion after phase alignment in a new in-memory armature."""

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

scene = bpy.context.scene
period = 24
half = period // 2


def build(label, bypass):
    data = bpy.data.armatures.new(label)
    rig = bpy.data.objects.new(label, data)
    scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode="EDIT")
    for tag, x in ((".L", 1.0), (".R", -1.0)):
        base = None
        for i, name in enumerate(("Base", "Hinge", "End")):
            b = data.edit_bones.new(name + tag)
            b.head, b.tail = (x, i, 0), (x, i + 1, 0)
            if base:
                b.parent = base
            if not (name == "Hinge" and bypass and tag == ".R"):
                base = b
    bpy.ops.object.mode_set(mode="OBJECT")
    for name, amplitude, bias in [("Hinge", 30, 0), ("End", -12, 4)]:
        for tag, shift in [(".L", 0), (".R", half)]:
            b = rig.pose.bones[name + tag]
            b.rotation_mode = "XYZ"
            for t in range(0, period + 1, 2):
                b.rotation_euler.x = math.radians(amplitude) * math.sin(
                    math.tau * (t + shift + bias) / period
                )
                assert b.keyframe_insert(data_path="rotation_euler", index=0, frame=t)
    for layer in rig.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for fc in bag.fcurves:
                    for p in fc.keyframe_points:
                        p.interpolation = "LINEAR"
                    fc.update()
    return rig


def mirror(v):
    return Vector((-v.x, v.y, v.z))


for bypass in (False, True):
    rig = build("Bypass" if bypass else "Serial", bypass)
    samples = []
    for j in range(period * 4 + 1):
        scene.frame_set(j // 4, subframe=(j % 4) / 4)
        ob = rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
        b = ob.pose.bones
        samples.append(
            {
                tag: (
                    [b[n + tag].rotation_euler.x for n in ["Hinge", "End"]],
                    ob.matrix_world @ b["Hinge" + tag].tail,
                    ob.matrix_world @ b["End" + tag].tail,
                )
                for tag in (".L", ".R")
            }
        )
    for tag in (".L", ".R"):
        assert (samples[0][tag][2] - samples[-1][tag][2]).length < 2e-6
    errors = []
    for j in range(4 * period):
        left, mid, end = samples[j][".L"]
        right, other_mid, other_end = samples[(j + 4 * half) % (4 * period)][".R"]
        assert math.dist(left, right) < 2e-6
        assert (mirror(mid) - other_mid).length < 2e-6
        err = (mirror(end) - other_end).length
        length = math.sqrt(2 + 2 * math.cos(left[1]))
        expected = 2 * length * abs(math.sin(left[0] / 2)) if bypass else 0
        assert abs(err - expected) < 2e-6, (j, err, expected)
        errors.append(err)
    print(
        rig.name,
        "phase samples",
        len(errors),
        "maximum endpoint distance",
        max(errors),
        "mismatches",
        sum(e > 1e-5 for e in errors),
    )
    assert (max(errors) > 1) if bypass else (max(errors) < 2e-6)
print("PASS: paired linkage and phase")
