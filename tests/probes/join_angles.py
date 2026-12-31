# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare both active-object choices on independent folded strips."""

from math import cos, radians, sin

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


def part(name, x, limit):
    a = radians(38)
    profile = [(-0.02, 0), (0, 0), (0.02 * cos(a), 0.02 * sin(a))]
    me = bpy.data.meshes.new(name)
    me.from_pydata(
        [(u, v, z) for v in (-0.018, 0.018) for u, z in profile], [], [(0, 1, 4, 3), (1, 2, 5, 4)]
    )
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.location.x = x
    bevel = ob.modifiers.new("Relief", "BEVEL")
    bevel.limit_method = "ANGLE"
    bevel.angle_limit = radians(limit)
    bevel.width = 0.003
    bevel.segments = 3
    ob.select_set(True)
    return ob


def sample(ob):
    bpy.context.view_layer.update()
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    pts = [ev.matrix_world @ v.co for v in ev.data.vertices]
    fs = [tuple(f.vertices) for f in ev.data.polygons]
    return pts, BVHTree.FromPolygons(pts, fs)


def gap(a, b):
    return max(b.find_nearest(pt)[3] for pt in a)


def compare(active, bake=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = [part("West", -0.06, 30), part("East", 0.06, 45)]
    before = [sample(o) for o in parts]
    assert len(before[0][0]) > len(before[1][0]) == 6
    if bake:
        for o in parts:
            bpy.context.view_layer.objects.active = o
            assert bpy.ops.object.modifier_apply(modifier=o.modifiers[0].name) == {"FINISHED"}
    keep = parts[active]
    bpy.context.view_layer.objects.active = keep
    assert bpy.ops.object.join() == {"FINISHED"}
    assert len(keep.modifiers) == int(not bake)
    after, tree = sample(keep)
    distances = []
    for i, (pts, original) in enumerate(before):
        here = [v for v in after if (v.x > 0) == bool(i)]
        distances.append(max(gap(pts, tree), gap(here, original)))
    print(
        "Active, baked, points, mm",
        active,
        bake,
        len(after),
        [round(e * 1000, 6) for e in distances],
    )
    assert distances[active] < 1e-6
    if bake:
        assert max(distances) < 1e-6
    else:
        assert distances[1 - active] > 0.0001


for side in (0, 1):
    compare(side)
    compare(side, True)
print("PASS: the active bevel threshold changes only the other folded strip")
