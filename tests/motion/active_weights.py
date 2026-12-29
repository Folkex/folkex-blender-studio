# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Evaluate a whole branch translation and individual weight pairs on an original strip."""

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

ctx = bpy.context
arm = bpy.data.armatures.new("Diagnostic")
skeleton = bpy.data.objects.new("Skin check", arm)
ctx.collection.objects.link(skeleton)
ctx.view_layer.objects.active = skeleton
skeleton.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for i, n in enumerate(("A", "B", "Helper")):
    bone = arm.edit_bones.new(n)
    bone.head = (i, 0, 0)
    bone.tail = (i, 1, 0)
    bone.use_deform = n != "Helper"
bpy.ops.object.mode_set(mode="OBJECT")
mesh = bpy.data.meshes.new("Raw markers")
obj = bpy.data.objects.new("Markers", mesh)
ctx.collection.objects.link(obj)
pairs = [(0, 0), (1, 0), (0, 1), (0.2, 0), (0.2, 0.3), (0.4, 0.6), (0.8, 1), (0.01, 0.99)]
pts = [(i * 0.25, 0.5, 0) for i in range(len(pairs))]
mesh.from_pydata(pts, [], [])
mod = obj.modifiers.new("Skin", "ARMATURE")
mod.object = skeleton
mod.use_bone_envelopes = False
for j, n in enumerate(("A", "B", "Helper", "Mask")):
    group = obj.vertex_groups.new(name=n)
    for i, pair in enumerate(pairs):
        w = pair[j] if j < 2 else 1.0
        if w:
            group.add([i], w, "REPLACE")
skeleton.pose.bones["Helper"].location.x = 100
worst = 0
num = 0
for dq in [False, True]:
    mod.use_deform_preserve_volume = dq
    for left, right in [(True, True), (False, True), (False, False), (True, False)]:
        arm.bones["A"].use_deform = left
        arm.bones["B"].use_deform = right
        for x, y in [(1.0, 1.0), (2.0, -1.0), (0.0, 0.0)]:
            skeleton.pose.bones["A"].location.x = x
            skeleton.pose.bones["B"].location.x = y
            ctx.view_layer.update()
            dg = ctx.evaluated_depsgraph_get()
            out = obj.evaluated_get(dg)
            for i, ((a, b), v) in enumerate(zip(pairs, out.data.vertices, strict=True)):
                a, b = a * left, b * right
                shift = (x * a + y * b) / (a + b) if a + b else 0.0
                error = (v.co - Vector(pts[i]) - Vector((shift, 0, 0))).length
                worst = max(worst, error)
                assert error < 2e-6, (i, dq, left, right, x, y, v.co[:], shift)
                num += 1
assert num == 192
print("PASS: active weight sum", num, "max error", worst)
