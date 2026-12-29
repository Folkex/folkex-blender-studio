# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Exercise Data Transfer in memory with a scalar field and translated surface."""

from math import isclose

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


def patch(name, xs, z):
    m = bpy.data.meshes.new(name)
    m.from_pydata(
        [(x, y, z) for x in xs for y in (0.0, 1.0)],
        [],
        [(j, j + 2, j + 3, j + 1) for j in range(0, 2 * (len(xs) - 1), 2)],
    )
    m.update()
    o = bpy.data.objects.new(name, m)
    ctx.collection.objects.link(o)
    o.vertex_groups.new(name="Lift")
    return o


def values(obj):
    ctx.view_layer.update()
    ob = obj.evaluated_get(ctx.evaluated_depsgraph_get())
    return [next((g.weight for g in v.groups if g.group == 0), 0.0) for v in ob.data.vertices]


def check(title, obj, expected):
    observed = values(obj)
    print(title, [round(w, 5) for w in observed])
    assert len(observed) == 2 * len(expected)
    for i, w in enumerate(observed):
        assert isclose(w, expected[i // 2], abs_tol=2e-5), (title, i, w, expected[i // 2])


src = patch("Linear ramp", [0.0, 1.0], 0.0)
src.vertex_groups[0].add([0, 1], 0.0, "REPLACE")
src.vertex_groups[0].add([2, 3], 1.0, "REPLACE")


def receiver(label, xs, mapping):
    o = patch(label, xs, 0.08)
    m = o.modifiers.new("Transfer", "DATA_TRANSFER")
    m.object = src
    m.use_object_transform = True
    m.use_vert_data = True
    m.data_types_verts = {"VGROUP_WEIGHTS"}
    m.layers_vgroup_select_src = "ALL"
    m.layers_vgroup_select_dst = "NAME"
    m.vert_mapping = mapping
    return o


x = [0.19, 0.4, 0.61, 0.83, 1.07]
near = receiver("Point", x, "NEAREST")
live = receiver("Face", x, "POLYINTERP_NEAREST")
ray = receiver("Ray", x, "POLYINTERP_VNORPROJ")
frozen = receiver("Applied", x, "POLYINTERP_NEAREST")
check("Nearest vertex", near, [0, 0, 1, 1, 1])
check("Nearest surface", live, x[:-1] + [1.0])
check("Normal projection", ray, x[:-1] + [0.0])
ctx.view_layer.objects.active = frozen
frozen.select_set(True)
assert bpy.ops.object.modifier_apply(modifier="Transfer") == {"FINISHED"}
check("Bind", frozen, x[:-1] + [1.0])
src.location.x = 0.2
check("Moved source", live, [max(0.0, u - 0.2) for u in x])
check("Fixed", frozen, x[:-1] + [1.0])
src.location.x = 0.0
check("Back", live, x[:-1] + [1.0])
print("PASS: distinct weight mappings and bind space")
