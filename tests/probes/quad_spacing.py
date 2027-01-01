# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Propagation across a tapered, non-uniform quad grid under three spacing choices."""

import bmesh
import bpy
import numpy as np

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
area = next(a for a in bpy.context.screen.areas if a.type == "VIEW_3D")
area.type = "IMAGE_EDITOR"
area.ui_type = "UV"
region = next(r for r in area.regions if r.type == "WINDOW")
rows = []
for tilt in (0.0, 0.04):
    for mode in ("EVEN", "LENGTH", "LENGTH_AVERAGE"):
        me = bpy.data.meshes.new("Grid")
        co = [
            (x, y, 0)
            for y, xs in enumerate([[0, 1, 1.4, 3], [0, 1, 2.1, 3], [0, 1, 2.6, 3]])
            for x in xs
        ]
        faces = [(i, i + 1, i + 5, i + 4) for i in (0, 1, 2, 4, 5, 6)]
        me.from_pydata(co, [], faces)
        me.update()
        uv = me.uv_layers.new()
        for loop in me.loops:
            i = loop.vertex_index
            uv.uv[loop.index].vector = (
                0.1 + 0.15 * (i % 4) + tilt * (i // 4),
                0.1 + 0.15 * (i // 4),
            )
        obj = bpy.data.objects.new("Strip", me)
        bpy.context.collection.objects.link(obj)
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bm = bmesh.from_edit_mesh(me)
        bm.faces.ensure_lookup_table()
        bm.faces.active = bm.faces[0]
        bmesh.update_edit_mesh(me)
        with bpy.context.temp_override(area=area, region=region):
            assert bpy.ops.uv.select_all(action="SELECT") == {"FINISHED"}
            assert bpy.ops.uv.follow_active_quads(mode=mode) == {"FINISHED"}
        bpy.ops.object.mode_set(mode="OBJECT")
        uv = me.uv_layers.active
        table = np.array(
            [
                [list(uv.uv[loop.index].vector) for loop in me.loops if loop.vertex_index == i][0]
                for i in range(12)
            ]
        ).reshape(3, 4, 2)
        split = max(
            np.linalg.norm(
                np.array(uv.uv[loop.index].vector) - table.reshape(12, 2)[loop.vertex_index]
            )
            for loop in me.loops
        )
        d = np.diff(table[:, :, 0], axis=1) / 0.15
        rec = {
            "tilt": tilt,
            "mode": mode,
            "widths": d.round(6).tolist(),
            "max_corner_split": float(split),
            "top_minus_bottom_u": (table[-1, :, 0] - table[0, :, 0]).round(6).tolist(),
        }
        print(rec, flush=True)
        rows.append(rec)
        assert np.allclose(table[1, 0] - table[0, 0], [tilt, 0.15], atol=1e-6)
        if mode == "EVEN":
            assert np.allclose(d, 1, atol=1e-5)
        bpy.ops.object.delete()
        bpy.data.meshes.remove(me)


assert len(rows) == 6
for row in rows:
    if row["mode"] == "LENGTH":
        assert 0.006 < row["max_corner_split"] < 0.008
    else:
        assert row["max_corner_split"] < 1e-6
print("PASS: spacing and seed shape affect propagation")
