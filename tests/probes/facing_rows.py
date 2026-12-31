# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Detect loss of a small opening when fitting two facing rows to a sculpt."""

import bpy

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
b = bpy.context


def card(name, zs):
    mesh = bpy.data.meshes.new(name)
    corners = ((-1, -1), (1, -1), (1, 1), (-1, 1))
    r = 1 if name == "Rims" else 2
    mesh.from_pydata(
        [(r * x, r * y, z) for z in zs for x, y in corners], [], [(0, 1, 2, 3), (7, 6, 5, 4)]
    )
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    b.collection.objects.link(o)
    return o


guide = card("Guide", (0, 0.04))
o = card("Rims", (0.021, 0.023))
o.select_set(True)
b.view_layer.objects.active = o
p = o.modifiers.new("Transfer", "SHRINKWRAP")
p.wrap_method = "PROJECT"
p.target = guide
p.wrap_mode = "ABOVE_SURFACE"
p.use_project_x = p.use_project_y = p.use_project_z = False
p.use_negative_direction = p.use_positive_direction = True
p.cull_face = "OFF"
p.offset = 0
p.project_limit = 0


def values(ob):
    pos = [v.co.copy() for v in ob.data.vertices]
    assert len(pos) == 8 and len(ob.data.polygons) == 2
    return tuple(round(pos[j].z, 6) for j in (0, 4)), min(
        (pos[i + 4] - pos[i]).length for i in range(4)
    )


def check(expect, gap):
    b.view_layer.update()
    x, d = values(o.evaluated_get(b.evaluated_depsgraph_get()))
    print("Input", values(o), "preview", x, d)
    assert x == expect and abs(d - gap) < 1e-6


check((0.04, 0.04), 0)
assert values(o)[0] == (0.021, 0.023)
p.project_limit = 0.018
check((0.021, 0.04), 0.019)
p.project_limit = 0
p.use_positive_direction = False
check((0, 0.04), 0.04)
p.use_positive_direction = True
for v in list(o.data.vertices)[:4]:
    v.co.z = 0.019
o.data.update()
check((0, 0.04), 0.04)
assert bpy.ops.object.modifier_copy(modifier=p.name) == {"FINISHED"}
assert bpy.ops.object.modifier_apply(modifier=p.name) == {"FINISHED"}
check((0, 0.04), 0.04)
assert len(o.modifiers) == 1 and o.modifiers[0].target == guide
assert values(o)[0] == (0, 0.04)
print("PASS: opposing projection rows")
