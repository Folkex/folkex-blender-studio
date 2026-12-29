# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check the pose cost of discarding a small influence with a synthetic linear skin."""

from math import radians, sin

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
arm = bpy.data.armatures.new("Fan")
rig = bpy.data.objects.new("Common axis", arm)
ctx.collection.objects.link(rig)
ctx.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for i in range(5):
    bone = arm.edit_bones.new("B" + str(i))
    bone.head = (0, 0, 0)
    bone.tail = (0, 1, 0)
bpy.ops.object.mode_set(mode="OBJECT")
for b in rig.pose.bones:
    b.rotation_mode = "XYZ"
mesh = bpy.data.meshes.new("Pair samples")
obj = bpy.data.objects.new("Comparisons", mesh)
ctx.collection.objects.link(obj)
samples = [(r, p) for r in (0.0, 0.5, 1.0, 2.0) for p in (0.01, 0.025, 0.1)]
mesh.from_pydata([(r, 0, 0) for r, p in samples for _ in range(2)], [], [])
skin = obj.modifiers.new("Skin", "ARMATURE")
skin.object = rig
skin.use_deform_preserve_volume = False
skin.use_bone_envelopes = False
for j in range(5):
    g = obj.vertex_groups.new(name="B" + str(j))
    for i, (r, p) in enumerate(samples):
        g.add([2 * i], p if j == 4 else (1 - p) / 4, "REPLACE")
        if j < 4:
            g.add([2 * i + 1], 0.25, "REPLACE")
worst = 0
n = 0
for base in (-30, 0, 70):
    for shift in (-150, -90, 0, 30, 90, 150):
        for b in rig.pose.bones:
            b.rotation_euler.y = radians(base + (shift if b.name == "B4" else 0))
        ctx.view_layer.update()
        verts = obj.evaluated_get(ctx.evaluated_depsgraph_get()).data.vertices
        for i, (r, p) in enumerate(samples):
            offset = (verts[2 * i].co - verts[2 * i + 1].co).length
            expected = 2 * r * p * abs(sin(radians(shift) / 2))
            err = abs(expected - offset)
            assert err < 2e-6, (shift, r, p, expected, offset)
            worst = max(worst, err)
            n += 1
            if base == 0 and shift == 90 and r == 1:
                print(p, offset)
assert n == 216
print("PASS: four influence reduction", n, "worst error", worst)
