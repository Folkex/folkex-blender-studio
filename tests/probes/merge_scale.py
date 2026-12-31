# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check array joins in mesh coordinates before subdivision or displacement."""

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


def measure(step_mm, world_scale, distance_mm):
    step = 0.001 * step_mm
    m = bpy.data.meshes.new("Coupon")
    m.from_pydata(
        [(i * step, j * step, 0) for i in range(6) for j in range(3)],
        [],
        [(a, a + 3, a + 4, a + 1) for i in range(5) for j in range(2) for a in (3 * i + j,)],
    )
    m.update()
    ob = bpy.data.objects.new("Coupon", m)
    bpy.context.collection.objects.link(ob)
    ob.scale = (world_scale,) * 3
    ar = ob.modifiers.new("Repeat", "ARRAY")
    ar.count = 3
    ar.relative_offset_displace = (1, 0, 0)
    ar.use_merge_vertices = distance_mm is not None
    if distance_mm is not None:
        ar.merge_threshold = distance_mm * 0.001
    bpy.context.view_layer.update()
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    bm = bmesh.new()
    bm.from_mesh(ev.data)
    nodes = set(bm.verts)
    groups = 0
    while nodes:
        groups += 1
        stack = [nodes.pop()]
        while stack:
            v = stack.pop()
            for e in v.link_edges:
                w = e.other_vert(v)
                if w in nodes:
                    nodes.remove(w)
                    stack.append(w)
    result = (
        len(bm.verts),
        len(bm.edges),
        len(bm.faces),
        groups,
        sum(not e.is_boundary and not e.is_manifold for e in bm.edges),
    )
    span = 1000 * ev.dimensions.x
    bm.free()
    bpy.data.objects.remove(ob, do_unlink=True)
    bpy.data.meshes.remove(m)
    print(step_mm, world_scale, distance_mm, result, span)
    return result, span


loose = measure(2, 1, None)
small = measure(2, 1, 0.1)
large = measure(2, 1, 3)
unapplied = measure(20, 0.1, 3)

for topology, width in (loose, small, large, unapplied):
    assert abs(width - 30) < 0.0001
assert loose[0] == (54, 81, 30, 3, 0)
assert small[0] == unapplied[0] == (48, 77, 30, 1, 0)
assert large[0] == (42, 67, 26, 1, 0)
print("PASS: array merging at equal world spans")
