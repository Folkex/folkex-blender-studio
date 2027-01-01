# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test the topology step of Offset Edge Loops on closed shoe-like runs."""

from math import cos, sin, tau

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
ctx = bpy.context
print(bpy.ops.mesh.offset_edge_loops.get_rna_type().description)
for n in (8, 16, 24):
    for row in (0, 1):
        mesh = bpy.data.meshes.new("Rim")
        pts = [(cos(tau * i / n), 2 * sin(tau * i / n), z) for z in (0, 1, 2) for i in range(n)]
        mesh.from_pydata(
            pts,
            [],
            [
                (j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)
                for j in (0, 1)
                for i in range(n)
            ],
        )
        mesh.update()
        obj = bpy.data.objects.new("Rim", mesh)
        ctx.collection.objects.link(obj)
        ctx.view_layer.objects.active = obj
        obj.select_set(True)
        ctx.tool_settings.mesh_select_mode = (False, True, False)
        for group in (mesh.polygons, mesh.edges, mesh.vertices):
            for el in group:
                el.select = False
        for e in mesh.edges:
            if all(i // n == row for i in e.vertices):
                e.select = True
                for i in e.vertices:
                    mesh.vertices[i].select = True
        assert sum(e.select for e in mesh.edges) == n
        bpy.ops.object.mode_set(mode="EDIT")
        result = bpy.ops.mesh.offset_edge_loops()
        bpy.ops.object.mode_set(mode="OBJECT")
        extra = n * (1 + row)
        assert result == {"FINISHED"} and len(mesh.vertices) == 3 * n + extra
        assert (
            len(mesh.polygons) == 2 * n + extra
            and sum(p.area < 1e-8 for p in mesh.polygons) == extra
        )
        assert sum(e.select for e in mesh.edges) == extra
        bm = bmesh.new()
        bm.from_mesh(mesh)
        movers = [v for v in bm.verts if any(e.select for e in v.link_edges)]
        assert len(movers) == extra
        targets = {}
        for v in movers:
            far = [
                e.other_vert(v) for e in v.link_edges if abs(e.other_vert(v).co.z - v.co.z) > 0.5
            ]
            assert len(far) == 1
            targets[v] = v.co.lerp(far[0].co, 0.15)
        for v, pt in targets.items():
            v.co = pt
        assert all(f.calc_area() > 1e-7 and len(f.verts) == 4 for f in bm.faces)
        assert sum(e.is_boundary for e in bm.edges) == n * 2
        assert all(e.is_boundary or e.is_contiguous for e in bm.edges)
        print("segments", n, "row", row, "collapsed before spacing", extra, "after", 0)
        bm.free()
        obj.select_set(False)
print("PASS six topology and spacing cases")
print("PASS: spacing opens the collapsed offset faces")
