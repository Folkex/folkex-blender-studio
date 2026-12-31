# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure wall loss at a raised tab when joining two garment patches."""

import bmesh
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


def plate(label, x, y, z, depth, bake):
    me = bpy.data.meshes.new(label)
    me.from_pydata([(-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)], [], [(0, 1, 2, 3)])
    obj = bpy.data.objects.new(label, me)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    wall = obj.modifiers.new("Wall", "SOLIDIFY")
    wall.thickness = depth
    wall.offset = -1
    if bake:
        assert bpy.ops.object.modifier_apply(modifier=wall.name) == {"FINISHED"}
    return obj


def check(active, bake):
    assert not bpy.context.scene.objects
    objs = [
        plate("Field", 0.5, 0.38, 0, 0.08, bake[0]),
        plate("Tab", 0.1, 0.16, 0.025, 0.04, bake[1]),
    ]
    target = objs[active]
    bpy.context.view_layer.objects.active = target
    assert bpy.ops.object.join() == {"FINISHED"}
    assert len(target.modifiers) == 1 - int(bake[active])
    dg = bpy.context.evaluated_depsgraph_get()
    ev = target.evaluated_get(dg)
    bm = bmesh.new()
    bm.from_mesh(ev.data)
    z = [
        sorted(set(round(v.co.z, 5) for v in bm.verts if (abs(v.co.x) < 0.2) == which))
        for which in (False, True)
    ]
    boundary = sum(e.is_boundary for e in bm.edges)
    parts = 0
    seen = set()
    for v in bm.verts:
        if v in seen:
            continue
        parts += 1
        todo = [v]
        while todo:
            u = todo.pop()
            if u in seen:
                continue
            seen.add(u)
            todo.extend(e.other_vert(u) for e in u.link_edges)
    print(
        "Active",
        active,
        "baked",
        bake,
        "base",
        len(target.data.polygons),
        "evaluated",
        len(bm.faces),
        "components",
        parts,
        "open",
        boundary,
        "z",
        z,
    )
    bm.free()
    bpy.data.objects.remove(target, do_unlink=True)
    return parts, boundary, z


for active in [0, 1]:
    assert check(active, (True, True)) == (2, 0, [[-0.08, 0], [-0.015, 0.025]])
    assert check(active, (False, False)) == (
        2,
        0,
        [[-0.08, 0], [-0.055, 0.025]] if not active else [[-0.04, 0], [-0.015, 0.025]],
    )
    assert check(active, (active == 0, active == 1)) == (
        2,
        4,
        [[-0.08, 0], [0.025]] if not active else [[0], [-0.015, 0.025]],
    )
    assert check(active, (active == 1, active == 0))[0:2] == (3, 0)
print("PASS: tab walls")
