# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate a wire chord from a cut using face incidence in Blender."""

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
outputs = {}
for op in ("edge_face_add", "vert_connect_path"):
    m = bpy.data.meshes.new(op)
    m.from_pydata([(0, 0, 0), (1, 0, 0), (1, 1, 0.12), (0, 1, 0)], [], [(0, 1, 2, 3)])
    m.update()
    ob = bpy.data.objects.new(op, m)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_mode(type="VERT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bm = bmesh.from_edit_mesh(m)
    bm.verts.ensure_lookup_table()
    for i in (0, 2):
        bm.verts[i].select_set(True)
        bm.select_history.add(bm.verts[i])
    bmesh.update_edit_mesh(m)
    assert getattr(bpy.ops.mesh, op)() == {"FINISHED"}
    bm = bmesh.from_edit_mesh(m)
    (e,) = [e for e in bm.edges if set(v.index for v in e.verts) == {0, 2}]
    outputs[op] = [
        len(bm.verts),
        len(bm.edges),
        len(bm.faces),
        len(bm.calc_loop_triangles()),
        len(e.link_faces),
    ]
    bpy.ops.object.mode_set(mode="OBJECT")
    ob.select_set(False)
assert outputs == dict(edge_face_add=[4, 5, 1, 2, 0], vert_connect_path=[4, 5, 2, 2, 2]), outputs
print(outputs)

print("PASS: only the connected path divides the quad")
