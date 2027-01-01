# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test if the visible cut and the instruction for the next unwrap agree."""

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
cases = []
for sync in [False, True]:
    bpy.context.scene.tool_settings.use_uv_select_sync = sync
    for width in (0.25, 0.8, 1.4):
        bpy.ops.mesh.primitive_plane_add(size=2, calc_uvs=True)
        obj = bpy.context.object
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_mode(type="EDGE")
        bpy.ops.mesh.select_all(action="DESELECT")
        bm = bmesh.from_edit_mesh(obj.data)
        (e,) = [e for e in bm.edges if min(v.co.x for v in e.verts) > 0.9]
        e.select_set(True)
        bmesh.update_edit_mesh(obj.data)
        assert bpy.ops.mesh.extrude_region_move(
            TRANSFORM_OT_translate={"value": (width, 0, 0)}
        ) == {"FINISHED"}
        bpy.ops.mesh.select_all(action="SELECT")

        def mesh():
            m = bmesh.from_edit_mesh(obj.data)
            (ed,) = [e for e in m.edges if e.is_manifold]
            return m, ed, m.loops.layers.uv.active

        def data():
            m, ed, layer = mesh()
            f, g = sorted(m.faces, key=lambda f: -f.calc_area())

            def area(f):
                p = np.array([list(loop[layer].uv) for loop in f.loops])
                return (
                    abs(sum(p[i, 0] * p[i - 1, 1] - p[i, 1] * p[i - 1, 0] for i in range(len(p))))
                    / 2
                )

            a, b = ed.link_loops
            gap = max(
                (u[layer].uv - v.link_loop_next[layer].uv).length for u, v in ((a, b), (b, a))
            )
            return [
                bool(ed.seam),
                round(gap, 6),
                round(float(area(g) / area(f)), 6),
                round(g.calc_area() / f.calc_area(), 6),
            ]

        def unwrap():
            assert bpy.ops.uv.unwrap(method="ANGLE_BASED", margin=0.025) == {"FINISHED"}

        def detach():
            m, ed, layer = mesh()
            small = min(m.faces, key=lambda f: f.calc_area())
            for loop in small.loops:
                loop[layer].uv.x += 0.35
            bmesh.update_edit_mesh(obj.data)

        row = {"width": width, "sync": sync, "extruded": data()}
        unwrap()
        row["initial"] = data()
        detach()
        row["moved"] = data()
        unwrap()
        row["repeat"] = data()
        detach()
        area = next(a for a in bpy.context.screen.areas if a.type in {"VIEW_3D", "IMAGE_EDITOR"})
        initial = area.type
        area.type = "IMAGE_EDITOR"
        area.ui_type = "UV"
        region = next(r for r in area.regions if r.type == "WINDOW")
        with bpy.context.temp_override(area=area, region=region):
            print("Input", row, data(), bpy.ops.uv.select_all(action="SELECT"))
            op = bpy.ops.uv.seams_from_islands(mark_seams=True, mark_sharp=False)
            print("Result", op, data())
            assert op == {"FINISHED"}
        area.type = initial
        row["derived"] = data()
        unwrap()
        row["marked"] = data()
        assert row["extruded"][2] == 0 and row["extruded"][3] > 0
        assert row["moved"][1] > 0.34 and not row["moved"][0]
        for k in ("initial", "repeat", "marked"):
            assert abs(row[k][2] - width / 2) < 0.0001
        assert row["repeat"][1] < 1e-5 and row["derived"][0] and row["marked"][1] > 0.001
        print(row, flush=True)
        cases.append(row)
        bpy.ops.object.mode_set(mode="OBJECT")
        bpy.ops.object.delete()

print("PASS: a detached edge rejoins unless it is marked")
