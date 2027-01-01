# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Isolate the geometric effects of sculpt density and display-only optimizations."""

import hashlib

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
rows = []
for mode in ("SIMPLE", "CATMULL_CLARK"):
    bpy.ops.mesh.primitive_cube_add(size=2)
    o = bpy.context.object
    m = o.modifiers.new("Grid", "MULTIRES")
    for i in range(1, 8):
        assert bpy.ops.object.multires_subdivide(modifier=m.name, mode=mode) == {"FINISHED"}
        m.levels = m.render_levels = m.sculpt_levels = i
        if i not in (2, 4, 7):
            continue
        for opt in (True, False):
            m.show_only_control_edges = opt
            bpy.context.view_layer.update()
            ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get())
            xyz = np.empty((len(ev.data.vertices), 3), dtype="f")
            ev.data.vertices.foreach_get("co", xyz.ravel())
            err = np.abs(np.abs(xyz).max(axis=1) - 1)
            row = dict(
                mode=mode,
                level=i,
                optimal=opt,
                maximum=float(err.max()),
                adjacent=int((err < 1e-5).sum()),
                count=len(xyz),
                polys=len(ev.data.polygons),
                signature=hashlib.sha256(xyz.tobytes()).hexdigest(),
            )
            print(mode, i, opt, row["maximum"], row["count"], row["polys"], flush=True)
            assert row["count"] == 6 * 4**i + 2 and row["polys"] == row["count"] - 2
            if not opt:
                assert row["signature"] == rows[-1]["signature"]
            assert (row["maximum"] < 1e-5) == (mode == "SIMPLE")
            rows.append(row)
    bpy.data.objects.remove(o, do_unlink=True)

print("Passed", len(rows))
print("PASS: display settings preserve the evaluated positions")
