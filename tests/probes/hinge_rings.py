# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure central polygon area during a bend with fixed topology."""

from math import cos, isclose, radians, sin, tau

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


bpy.ops.wm.read_factory_settings(use_empty=True)
ctx = bpy.context
rig = bpy.data.objects.new("Hinge", bpy.data.armatures.new("Hinge"))
ctx.collection.objects.link(rig)
ctx.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
upper = rig.data.edit_bones.new("Upper")
upper.head, upper.tail = (0, -2, 0), (0, 0, 0)
lower = rig.data.edit_bones.new("Lower")
lower.head, lower.tail = (0, 0, 0), (0, 2, 0)
lower.parent, lower.use_connect = upper, True
bpy.ops.object.mode_set(mode="OBJECT")
lower = rig.pose.bones["Lower"]
lower.rotation_mode = "XYZ"
n = 12
p = [(0.25 * cos(tau * i / n), y, 0.25 * sin(tau * i / n)) for y in (-1, 0, 1) for i in range(n)]
f = [
    (j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n)
    for j in range(2)
    for i in range(n)
]
m = bpy.data.meshes.new("Open tube")
m.from_pydata(p, [], f)
m.update()
tube = bpy.data.objects.new("Three rows", m)
ctx.collection.objects.link(tube)
a, b = [tube.vertex_groups.new(name=k) for k in ("Upper", "Lower")]
a.add(list(range(n)), 1, "REPLACE")
b.add(list(range(2 * n, 3 * n)), 1, "REPLACE")
mod = tube.modifiers.new("Hinge", "ARMATURE")
mod.object = rig
mod.use_bone_envelopes = False


def area(poly):
    vec = sum((x.cross(y) for x, y in zip(poly, poly[1:] + poly[:1])), Vector())
    return vec.length * 0.5


baseline = area([Vector(x) for x in p[n : 2 * n]])
for preserve in (False, True):
    mod.use_deform_preserve_volume = preserve
    for w in (0.25, 0.5):
        a.add(list(range(n, 2 * n)), 1 - w, "REPLACE")
        b.add(list(range(n, 2 * n)), w, "REPLACE")
        for d in (0, 45, 90, 120):
            lower.rotation_euler.z = radians(d)
            ctx.view_layer.update()
            ev = tube.evaluated_get(ctx.evaluated_depsgraph_get())
            verts = [v.co.copy() for v in ev.data.vertices]
            assert len(verts) == len(p)
            assert max((v - Vector(q)).length for v, q in zip(verts[:n], p[:n])) < 1e-6
            assert (
                verts[2 * n]
                - (
                    lower.matrix
                    @ rig.data.bones["Lower"].matrix_local.inverted()
                    @ Vector(p[2 * n])
                )
            ).length < 1e-5
            ratio = area(verts[n : 2 * n]) / baseline
            expected = 1 if preserve else (1 - 2 * w * (1 - w) * (1 - cos(radians(d)))) ** 0.5
            assert isclose(ratio, expected, abs_tol=1e-5), (ratio, expected)
            if d == 90:
                print("preserve", preserve, "lower", w, "bend", d, "area fraction", round(ratio, 6))
print("PASS 16 bend cases. Area of the center polygon only.")
print("PASS: a center ring loses area in a linear bend")
