# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare two ways of allocating a child correction across three twist fields."""

from math import cos, radians, sin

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
arm = bpy.data.armatures.new("Turn")
rig = bpy.data.objects.new("Twist fields", arm)
ctx.collection.objects.link(rig)
ctx.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
for name in ("Near", "Center", "Far", "Offset"):
    bone = arm.edit_bones.new(name)
    bone.head = (0, 0, 0)
    bone.tail = (0, 1, 0)
arm.edit_bones["Offset"].parent = arm.edit_bones["Center"]
bpy.ops.object.mode_set(mode="OBJECT")
for b in rig.pose.bones:
    b.rotation_mode = "XYZ"
samples = [
    (p, distribution)
    for p in (0.05, 0.2, 0.4)
    for distribution in ((0.5, 0.5, 0.0), (0.25, 0.5, 0.25), (0.0, 0.5, 0.5))
]
mesh = bpy.data.meshes.new("Radial samples")
mesh.from_pydata([(1, 0.5, 0)] * (3 * len(samples)), [], [])
obj = bpy.data.objects.new("Sources", mesh)
ctx.collection.objects.link(obj)
skin = obj.modifiers.new("Linear", "ARMATURE")
skin.object = rig
skin.use_deform_preserve_volume = False
skin.use_bone_envelopes = False
groups = [obj.vertex_groups.new(name=n) for n in ("Near", "Center", "Far", "Offset")]
for i, (p, dist) in enumerate(samples):
    local = (dist[0], dist[1] - p, dist[2], p)
    scaled = tuple(d * (1 - p) for d in dist) + (p,)
    for j, weights in enumerate((dist + (0.0,), local, scaled)):
        assert abs(sum(weights) - 1) < 1e-7
        for g, w in zip(groups, weights):
            if w:
                g.add([3 * i + j], w, "REPLACE")
worst = checks = 0


def turn(angle):
    return Vector((cos(radians(angle)), 0, -sin(radians(angle))))


for base in (-55, 0, 88):
    for spread in (-80, -45, 0, 45, 80):
        for b, a in zip(("Near", "Center", "Far"), (base - spread, base, base + spread)):
            rig.pose.bones[b].rotation_euler.y = radians(a)
        for delta in (0.0, 0.05, -0.05):
            for p, dist in samples:
                rig.pose.bones["Offset"].location.x = delta / p
                ctx.view_layer.update()
                verts = obj.evaluated_get(ctx.evaluated_depsgraph_get()).data.vertices
                i = 3 * samples.index((p, dist))
                zero, local, scaled = [verts[i + j].co.copy() for j in range(3)]
                expected = sum(
                    (w * turn(a) for w, a in zip(dist, (base - spread, base, base + spread))), Vector()
                )
                move = delta * turn(base)
                drift = p * (turn(base) - expected)
                errors = (
                    (zero - expected - Vector((0, 0.5, 0))).length,
                    (local - zero - move).length,
                    (scaled - zero - move - drift).length,
                )
                worst = max(worst, *errors)
                assert worst < 2e-6, (base, spread, delta, p, dist, errors)
                if base == 0 and spread == 45 and dist[0] == 0.5 and delta >= 0.0:
                    print(
                        "Weight, travel, parent-only distance, proportional distance",
                        p,
                        delta / p,
                        (local - zero).length,
                        (scaled - zero).length,
                    )
                checks += 1
assert checks == 405
print("PASS: corrective weight source", checks, "worst error", worst)
