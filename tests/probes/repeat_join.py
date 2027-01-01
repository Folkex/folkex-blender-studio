# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure how the active modifier stack changes a join of repeated parts."""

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


def trial(owner, convert):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.mesh.primitive_cube_add(size=0.6, location=(0, 0, -1))
    base = bpy.context.object
    bpy.ops.mesh.primitive_cube_add(size=0.6, location=(0, 0, 0))
    part = bpy.context.object
    mod = part.modifiers.new("Repeat", "ARRAY")
    mod.use_relative_offset = False
    mod.use_constant_offset = True
    mod.constant_offset_displace = (1, 0, 0)
    mod.count = 4
    mod.use_merge_vertices = False
    base.select_set(True)
    bpy.context.view_layer.objects.active = [base, part][owner]
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    before = sum(len(o.evaluated_get(dg).data.loop_triangles) for o in (base, part))
    assert before == 60
    if convert:
        assert bpy.ops.object.convert(target="MESH") == {"FINISHED"}
    assert bpy.ops.object.join() == {"FINISHED"}
    bpy.context.view_layer.update()
    assert len(bpy.context.scene.objects) == 1
    active = bpy.context.view_layer.objects.active
    geo = active.evaluated_get(dg).data
    bm = bmesh.new()
    bm.from_mesh(geo)
    remaining = set(bm.verts)
    counts = []
    while remaining:
        todo = [remaining.pop()]
        count = 0
        while todo:
            v = todo.pop()
            count += 1
            for e in v.link_edges:
                u = e.other_vert(v)
                if u in remaining:
                    remaining.remove(u)
                    todo.append(u)
        counts.append(count)
    bm.free()
    result = (len(active.data.loop_triangles), len(geo.loop_triangles), len(counts))
    print(
        "Repeater active",
        bool(owner),
        "converted",
        convert,
        "base and evaluated triangles, parts",
        result,
    )
    assert set(counts) == {8}
    return result


assert trial(0, False) == (24, 24, 2)
assert trial(1, False) == (24, 96, 8)
for owner in (0, 1):
    assert trial(owner, True) == (60, 60, 5)
print("PASS: converting preserves five separate pieces with either active object")
