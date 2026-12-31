# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare through passages with straight-line clearance after smoothing."""

import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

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


def check_slots(throat, level):
    # Three rectangular cutouts in a flat strip, with a return on every edge.
    xs = [-44, -32, -16, -8, 8, 16, 32, 44]
    ys = [-12, -throat / 2, throat / 2, 12]
    row = len(xs)
    faces = []
    for j in range(3):
        for i in range(row - 1):
            if j == 1 and i in [1, 3, 5]:
                continue
            u = j * row + i
            faces.append((u, u + 1, u + 1 + row, u + row))
    mesh = bpy.data.meshes.new("Strip")
    mesh.from_pydata([(x * 0.001, y * 0.001, 0) for y in ys for x in xs], [], faces)
    mesh.update()
    obj = bpy.data.objects.new("Slots", mesh)
    bpy.context.scene.collection.objects.link(obj)
    shell = obj.modifiers.new("Returns", "SOLIDIFY")
    shell.thickness = 0.004
    shell.offset = 0
    if level:
        mod = obj.modifiers.new("Soft edges", "SUBSURF")
        mod.levels = level
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    bm = bmesh.new()
    bm.from_mesh(ev.data)
    assert all(e.is_manifold and e.is_contiguous for e in bm.edges)
    assert all(v.is_manifold for v in bm.verts)
    bm.verts.ensure_lookup_table()
    connected = {bm.verts[0]}
    pending = list(connected)
    while pending:
        v = pending.pop()
        for e in v.link_edges:
            neighbor = e.other_vert(v)
            if neighbor not in connected:
                connected.add(neighbor)
                pending.append(neighbor)
    assert len(connected) == len(bm.verts)
    chi = len(bm.verts) - len(bm.edges) + len(bm.faces)
    assert chi == -4
    tree = BVHTree.FromBMesh(bm)
    widths = []
    for x in [-0.024, 0.0, 0.024]:
        # Distance from the through-axis to each nearest wall at mid-depth.
        origin = Vector((x, 0, 0))
        assert tree.ray_cast(origin, (0, 0, 1))[0] is None
        assert tree.ray_cast(origin, (0, 0, -1))[0] is None
        pos, neg = (tree.ray_cast(origin, (0, direction, 0))[3] for direction in (1, -1))
        assert abs(pos - neg) < 1e-6
        widths.append(1000 * (pos + neg))
    print(
        "Slot height, level, Euler characteristic, mid-depth widths in mm",
        throat,
        level,
        chi,
        widths,
    )
    bm.free()
    return widths


for throat in (2, 4, 10):
    raw = check_slots(throat, 0)
    assert all(abs(w - throat) < 0.001 for w in raw)
    refined = check_slots(throat, 2)
    if throat == 2:
        assert all(2.65 < w < 2.67 for w in refined)
    elif throat == 4:
        assert all(4.43 < w < 4.45 for w in refined)
    else:
        assert all(0 < w < 9.9 for w in refined)
print("PASS: through topology and slot clearance")
