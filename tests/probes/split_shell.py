# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish a split sphere's hinge from the center of its visible geometry."""

from math import radians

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
center = Vector((2.0, -3.0, 1.0))
bpy.ops.mesh.primitive_uv_sphere_add(
    segments=64, ring_count=32, radius=1.04, location=center, calc_uvs=False
)
obj = bpy.context.object
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="DESELECT")
bm = bmesh.from_edit_mesh(obj.data)
for v in bm.verts:
    if v.co.z >= -1e-5:
        v.select_set(True)
bm.select_flush_mode()
bmesh.update_edit_mesh(obj.data)
assert bpy.ops.mesh.separate(type="SELECTED") == {"FINISHED"}
bpy.ops.object.mode_set(mode="OBJECT")
pieces = sorted(bpy.context.scene.objects, key=lambda ob: max(v.co.z for v in ob.data.vertices))
assert len(pieces) == 2
assert all(len(ob.data.vertices) == 1025 and (ob.location - center).length < 1e-6 for ob in pieces)
origin = Vector((0, 0, 0))


def sweep(ob, direction, move_origin, thickness):
    copy = ob.copy()
    copy.data = ob.data.copy()
    bpy.context.collection.objects.link(copy)
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = copy
    copy.select_set(True)
    if move_origin:
        assert bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="MEDIAN") == {"FINISHED"}
    shift = copy.location - center
    assert abs(shift.z) > 0.6 if move_origin else shift.length < 1e-6
    before = [ob.matrix_world @ v.co for v in ob.data.vertices]
    assert (
        max(
            (copy.matrix_world @ v.co - p).length
            for v, p in zip(copy.data.vertices, before, strict=True)
        )
        < 2e-6
    )
    wall = copy.modifiers.new("Inward wall", "SOLIDIFY")
    wall.offset = -1
    wall.thickness = thickness
    result = []
    for i in range(17):
        copy.rotation_euler.x = direction * radians(32 * i / 16)
        bpy.context.view_layer.update()
        live = copy.evaluated_get(bpy.context.evaluated_depsgraph_get())
        me = live.data
        points = [live.matrix_world @ v.co - center for v in me.vertices]
        triangles = [tuple(t.vertices) for t in me.loop_triangles]
        tree = BVHTree.FromPolygons(points, triangles, all_triangles=True)
        pos, normal, face, distance = tree.find_nearest(origin)
        # True minimum over the evaluated triangles, against an analytic unit sphere.
        assert normal.dot(pos) < 0 and face is not None
        # Track the outer front margin independently of the nearest (often rear) point.
        front = min(range(len(before)), key=lambda j: before[j].y)
        result.append((distance - 1, points[front].length - 1))
    print(
        direction,
        move_origin,
        thickness,
        "shift",
        round(shift.z, 5),
        "first",
        result[0],
        "last",
        result[-1],
        "penetrating",
        sum(r[0] < 0 for r in result),
    )
    return result


for ob, sign in zip(pieces, (1, -1), strict=True):
    fixed = sweep(ob, sign, False, 0.025)
    moved = sweep(ob, sign, True, 0.025)
    deep = sweep(ob, sign, False, 0.065)
    assert all(0.011 < gap < 0.016 and abs(edge - 0.04) < 1e-5 for gap, edge in fixed)
    assert max(abs(x - y) for x, y in zip(fixed[0], moved[0], strict=True)) < 2e-6
    assert moved[-1][0] < -0.2 and moved[-1][1] > 0.3
    assert all(gap < 0 for gap, _ in moved[1:])
    assert all(gap < -0.024 and abs(edge - 0.04) < 1e-5 for gap, edge in deep)
print("PASS: split shell pivot and wall thickness independently change clearance")
