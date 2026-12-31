# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure both vertex and mid-edge errors after fitting a patch to a cylinder."""

import math

import bpy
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
bpy.ops.mesh.primitive_cylinder_add(vertices=256, radius=0.05, depth=0.08)
support = bpy.context.object
surface = BVHTree.FromPolygons(
    [v.co.copy() for v in support.data.vertices], [tuple(p.vertices) for p in support.data.polygons]
)


def trial(n, levels, reproject):
    data = bpy.data.meshes.new("Wrap coupon")
    points = [
        (0.055 * math.cos(a), 0.055 * math.sin(a), h)
        for i in range(n + 1)
        for a in [math.radians(-40 + 80 * i / n)]
        for h in (-0.012, 0.012)
    ]
    data.from_pydata(points, [], [(i, i + 2, i + 3, i + 1) for i in range(0, 2 * n, 2)])
    data.update()
    obj = bpy.data.objects.new("Patch", data)
    bpy.context.collection.objects.link(obj)
    fit = obj.modifiers.new("Cage", "SHRINKWRAP")
    fit.wrap_method = "NEAREST_SURFACEPOINT"
    fit.target = support
    refine = obj.modifiers.new("Refine", "SUBSURF")
    refine.levels = levels
    if reproject:
        new = obj.modifiers.new("Fit interpolated points", "SHRINKWRAP")
        new.target = support
        new.wrap_method = "PROJECT"
        new.wrap_mode = "ABOVE_SURFACE"
        new.use_positive_direction = new.use_negative_direction = True
        new.project_limit = 0.006
    bpy.context.view_layer.update()
    out = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    coords = [v.co.copy() for v in out.vertices]
    mids = [(coords[a] + coords[b]) * 0.5 for a, b in (e.vertices for e in out.edges)]
    assert len(coords) == (n * 2**levels + 1) * (2**levels + 1)
    assert all(
        (v.co - original).length < 1e-7
        for v, original in zip(data.vertices, [type(coords[0])(p) for p in points])
    )
    errors = tuple(max(surface.find_nearest(v)[3] for v in rows) * 1000 for rows in (coords, mids))
    print(n, levels, reproject, len(coords), errors)
    return errors


for divisions in (4, 8):
    raw, fixed, dense = (
        trial(divisions, 1, False),
        trial(divisions, 1, True),
        trial(divisions, 2, True),
    )
    assert raw[0] > 0.02 and max(fixed[0], dense[0]) < 0.001
    assert 0.001 < dense[1] < fixed[1] < raw[1]
print("PASS: a second surface fit corrects refined vertices while midpoints still cut the arc")
