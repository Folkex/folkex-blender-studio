# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Probe a local garment ridge on opposite sides of a weighted joint."""

from math import cos, radians, sin, tau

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

n = 24
ys = [i / 20 for i in range(-20, 21)]
f = [
    (j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n)
    for j in range(len(ys) - 1)
    for i in range(n)
]


def w(y):
    t = min(1, max(0, (y + 0.65) / 1.3))
    return t * t * (3 - 2 * t)


cases = 0
for ctr in (0, 0.45):
    j0 = ys.index(ctr)
    for side in (-1, 1):
        i0 = n // 2 if side == -1 else 0
        p = []
        for y in ys:
            for i in range(n):
                a = tau * i / n
                r = 0.25 + 0.025 * max(0, 1 - abs(y - ctr) / 0.1) * max(0, side * cos(a)) ** 6
                p.append((r * cos(a), y, r * sin(a)))
        m = bpy.data.meshes.new("Knee")
        m.from_pydata(p, [], f)
        m.update()
        tube = bpy.data.objects.new("Local ridge", m)
        ctx.collection.objects.link(tube)
        a, b = [tube.vertex_groups.new(name=k) for k in ("Upper", "Lower")]
        for j, y in enumerate(ys):
            ii = list(range(j * n, (j + 1) * n))
            a.add(ii, 1 - w(y), "REPLACE")
            b.add(ii, w(y), "REPLACE")
        mod = tube.modifiers.new("Bend", "ARMATURE")
        mod.object = rig
        mod.use_bone_envelopes = False
        path = [j * n + i0 for j in range(j0 - 2, j0 + 3)]

        def length(vs):
            return sum((a - b).length for a, b in zip(vs, vs[1:]))

        ref = length([Vector(p[i]) for i in path])
        for pv in (False, True):
            mod.use_deform_preserve_volume = pv
            for d in (0, 45, 90, 120):
                lower.rotation_euler.z = radians(d)
                ctx.view_layer.update()
                ev = tube.evaluated_get(ctx.evaluated_depsgraph_get())
                verts = [v.co.copy() for v in ev.data.vertices]
                assert len(verts) == len(p)
                line = [verts[i] for i in path]
                ratio = length(line) / ref
                if d == 0:
                    assert abs(ratio - 1) < 1e-5
                if ctr == 0 and d == 45:
                    assert (ratio - 1) * side > 0
                axial = []
                for j, (aa, bb) in enumerate(zip(line, line[1:])):
                    theta = radians(d) * w((ys[j0 - 2 + j] + ys[j0 - 1 + j]) / 2)
                    axial.append((bb - aa).dot(Vector((-sin(theta), cos(theta), 0))))
                if d == 0:
                    assert min(axial) > 0
                if d in (90, 120):
                    print(
                        "ridge",
                        ctr,
                        "side",
                        side,
                        "PV",
                        pv,
                        "deg",
                        d,
                        "length ratio",
                        round(ratio, 4),
                        "reversed along local tangent",
                        sum(v < 0 for v in axial),
                    )
                cases += 1
assert cases == 32
print(cases, "ridge cases. Check for collisions separately.")
print("PASS: opposing ridges change length in different directions")
