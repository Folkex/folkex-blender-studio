# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Verify selection boundaries on one connected panel before any geometry split."""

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
mesh = bpy.data.meshes.new("Panel")
obj = bpy.data.objects.new("Panel", mesh)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
verts = [(x, y, 0) for y in range(4) for x in range(7)]
faces = [(i, i + 1, i + 8, i + 7) for i in range(21) if i % 7 < 6]
mesh.from_pydata(verts, [], faces)
mesh.update()
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_mode(type="FACE")


def region(gap, use_seam):
    bpy.ops.mesh.select_all(action="DESELECT")
    bm = bmesh.from_edit_mesh(mesh)
    assert (len(bm.verts), len(bm.edges), len(bm.faces)) == (28, 45, 18)
    for e in bm.edges:
        mid = (e.verts[0].co + e.verts[1].co) * 0.5
        e.seam = mid.x in (2, 4) and (mid.x, mid.y) != gap
    n = sum(e.seam for e in bm.edges)
    seed = next(f for f in bm.faces if f.calc_center_median().x < 1)
    seed.select_set(True)
    bm.faces.active = seed
    bmesh.update_edit_mesh(mesh)
    result = bpy.ops.mesh.select_linked(delimit={"SEAM"} if use_seam else set())
    assert result == {"FINISHED"}
    bm = bmesh.from_edit_mesh(mesh)
    cells = {
        (int(f.calc_center_median().x), int(f.calc_center_median().y)) for f in bm.faces if f.select
    }
    width = 6 if not use_seam else 4 if gap and gap[0] == 2 else 2
    print("Marks", n, "gap", gap, "delimiter", use_seam, "faces", len(cells))
    assert cells == {(x, y) for x in range(width) for y in range(3)}


region(None, True)
region((2, 1.5), True)
region((4, 1.5), True)
region(None, False)
bpy.ops.object.mode_set(mode="OBJECT")
assert [tuple(f.vertices) for f in mesh.polygons] == faces
assert [tuple(v.co) for v in mesh.vertices] == verts
print("PASS: seam boundaries isolate face selection only when the reachable border is complete")
