# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure a sculpt mask extraction on an original stepped sleeve in Blender."""

import math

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


def extract(loop, repeats, reproject=True):
    n = 64
    mesh = bpy.data.meshes.new("Sleeve guide")
    verts = [
        (math.cos(2 * math.pi * i / n), math.sin(2 * math.pi * i / n), j * 0.1)
        for j in range(-10, 11)
        for i in range(n)
    ]
    faces = [
        (j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i)
        for j in range(20)
        for i in range(n)
    ]
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    src = bpy.data.objects.new("Guide", mesh)
    bpy.context.scene.collection.objects.link(src)
    bpy.context.view_layer.objects.active = src
    src.select_set(True)
    mask = mesh.attributes.new(".sculpt_mask", "FLOAT", "POINT")
    for i, v in enumerate(mesh.vertices):
        mask.data[i].value = float(4 <= i // n <= 15 + int((i // 4) % 2))
    assert bpy.ops.object.mode_set(mode="SCULPT") == {"FINISHED"}
    result = bpy.ops.sculpt.paint_mask_extract(
        add_boundary_loop=loop,
        smooth_iterations=repeats,
        apply_shrinkwrap=reproject,
        add_solidify=True,
    )
    assert result == {"FINISHED"}
    cloth = bpy.context.object
    assert cloth != src
    assert len(mesh.vertices) == len(verts) and len(mesh.polygons) == len(faces)
    assert len(cloth.modifiers) == 1 and cloth.modifiers[0].type == "SOLIDIFY"
    assert abs(cloth.modifiers[0].offset + 1) < 1.0e-5
    if cloth.mode != "OBJECT":
        bpy.ops.object.mode_set(mode="OBJECT")
    bm = bmesh.new()
    bm.from_mesh(cloth.data)
    border = [e for e in bm.edges if e.is_boundary]
    hem = [(v.co, w.co) for v, w in (e.verts for e in border) if v.co.z > 0]
    vertical = sum(abs(p.z - q.z) for p, q in hem)
    minr = min(math.hypot(v.co.x, v.co.y) for v in bm.verts)
    minarea = min(f.calc_area() for f in bm.faces)
    collapsed = sum(f.calc_area() < 1e-9 for f in bm.faces)
    info = len(bm.verts), len(bm.faces), len(border), len(hem), vertical, minr, minarea, collapsed
    print("profile", info)
    bm.free()
    ev = cloth.evaluated_get(bpy.context.evaluated_depsgraph_get())
    bm = bmesh.new()
    bm.from_mesh(ev.data)
    assert all(e.is_manifold and e.is_contiguous for e in bm.edges)
    print("evaluated degenerate faces", sum(f.calc_area() < 1e-9 for f in bm.faces))
    bm.free()
    bpy.ops.object.select_all(action="DESELECT")
    return info


rows = [extract(*p) for p in [(False, 0), (True, 0), (False, 4), (True, 4), (True, 4, False)]]
plain, border, plain4, border4, floating4 = rows
assert plain[:4] == plain4[:4] == (800, 728, 144, 80)
assert border[:4] == border4[:4] == floating4[:4] == (944, 872, 144, 80)
assert abs(plain[4] - plain4[4]) < 1e-5 and abs(plain[4] - border[4]) < 1e-5
assert 1.05 < border4[4] < 1.1 < 1.59 < plain[4]
assert abs(border4[4] - floating4[4]) < 1e-5
assert floating4[5] < 0.98 < 0.998 < border4[5]
assert border[7] == 144 and border4[7] == 0 and floating4[7] == 0
print("PASS: sleeve extraction")
