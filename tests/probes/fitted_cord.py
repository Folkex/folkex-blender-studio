# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check connectivity of an open repeated section bent on an independent guide."""

from collections import Counter
from math import cos, sin, tau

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
guide = bpy.data.curves.new("Arc", "CURVE")
guide.dimensions = "3D"
guide.resolution_u = 24
path = guide.splines.new("BEZIER")
path.bezier_points.add(2)
for p, co in zip(path.bezier_points, [(0, 0, 0), (0.018, 0.004, 0.009), (0.033, 0.016, 0.004)]):
    p.co = co
    p.handle_left_type = p.handle_right_type = "AUTO"
rail = bpy.data.objects.new("Rail", guide)
bpy.context.collection.objects.link(rail)
profile = bpy.data.meshes.new("Open section")
profile.from_pydata(
    [(x, 0.001 * cos(i * tau / 8), 0.001 * sin(i * tau / 8)) for x in (0, 0.003) for i in range(8)],
    [],
    [(i, j, j + 8, i + 8) for i in range(8) for j in [(i + 1) % 8]],
)
profile.update()
cable = bpy.data.objects.new("Test cord", profile)
bpy.context.collection.objects.link(cable)
copies = cable.modifiers.new("Repeat", "ARRAY")
copies.fit_type = "FIT_CURVE"
copies.curve = rail
copies.relative_offset_displace = (1, 0, 0)
copies.merge_threshold = 0.00001
bend = cable.modifiers.new("Bend", "CURVE")
bend.object = rail
bend.deform_axis = "POS_X"
smooth = cable.modifiers.new("Refine", "SUBSURF")


def trial(merge, levels):
    copies.use_merge_vertices = merge
    smooth.levels = levels
    bpy.context.view_layer.update()
    mesh = cable.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    counts = Counter(k for p in mesh.polygons for k in p.edge_keys)
    assert set(counts.values()) == {1, 2}
    neighbors = {v.index: set() for v in mesh.vertices}
    for a, b in counts:
        neighbors[a].add(b)
        neighbors[b].add(a)
    components = 0
    while neighbors:
        todo = [next(iter(neighbors))]
        components += 1
        while todo:
            todo.extend(neighbors.pop(todo.pop(), ()))
    row = (components, sum(v == 1 for v in counts.values()), len(mesh.vertices))
    print(merge, levels, row)
    return row


n, edges, points = trial(False, 0)
assert n > 6 and edges == points == n * 16
for level in (0, 1, 2):
    factor = 2**level
    if level:
        assert trial(False, level) == (n, n * 16 * factor, n * 8 * factor * (factor + 1))
    assert trial(True, level) == (1, 16 * factor, 8 * factor * (n * factor + 1))
assert len(profile.vertices) == 16 and len(path.bezier_points) == 3
print(
    "PASS: welding a fitted array before bending leaves only the two open ends through subdivision"
)
