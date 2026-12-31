# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure a bent strand on the same wire with two independent subdivision positions."""

from collections import Counter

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
P = [
    (0.0, 0.0, 0.0),
    (1.0, 0.0, 0.0),
    (2.0, 1.0, 0.0),
    (3.0, 1.0, 0.0),
    (4.0, 0.0, 0.0),
    (5.0, 0.0, 0.0),
]
m = bpy.data.meshes.new("Path")
m.from_pydata(P, [(i, i + 1) for i in range(5)], [])
obj = bpy.data.objects.new("Path", m)
bpy.context.collection.objects.link(obj)
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
pre = obj.modifiers.new("Path sampling", "SUBSURF")
skin = obj.modifiers.new("Section", "SKIN")
post = obj.modifiers.new("Finish", "SUBSURF")
for s in pre, post:
    s.levels = s.render_levels = 2
bpy.context.view_layer.update()
if not m.skin_vertices:
    bpy.ops.mesh.customdata_skin_add()
for i, v in enumerate(m.skin_vertices[0].data):
    v.use_root = i == 0
    v.radius = (0.12, 0.12)
m.update()


def probe(a, b):
    pre.show_viewport = a
    post.show_viewport = b
    bpy.context.view_layer.update()
    eo = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    mesh = eo.to_mesh()
    try:
        verts = [v.co.copy() for v in mesh.vertices]
        faces = [tuple(f.vertices) for f in mesh.polygons]
        assert faces and all(len(f) == 4 for f in faces)
        incidence = Counter(tuple(sorted((x, y))) for f in faces for x, y in zip(f, f[1:] + f[:1]))
        assert set(incidence.values()) == {2}
        assert len(verts) - len(incidence) + len(faces) == 2
        visited = {0}
        while True:
            n = len(visited)
            for x, y in incidence:
                if x in visited or y in visited:
                    visited.update((x, y))
            if len(visited) == n:
                break
        assert n == len(verts)
        tree = BVHTree.FromPolygons(verts, faces)

        def span(x, axis, y=0):
            offsets = []
            for sign in (1, -1):
                direction = Vector((0, 0, 0))
                direction[axis] = sign
                loc, _, _, _ = tree.ray_cast(Vector((x, y, 0)) + direction * 3, -direction, 6)
                assert loc is not None
                offsets.append(loc[axis])
            return offsets

        crest = span(2.5, 1)
        height = sum(crest) * 0.5
        depth = span(2.5, 2, height)
        width = depth[0] - depth[1]
        extent = max(v.x for v in verts) - min(v.x for v in verts)
        data = (len(verts), len(faces), height, width, extent)
        print("Before/after, points, quads, center Y, thickness, length X", a, b, data)
        return data
    finally:
        eo.to_mesh_clear()


base, first, last, both = [
    probe(*ab) for ab in [(False, False), (True, False), (False, True), (True, True)]
]
assert len(m.vertices) == 6 and len(m.edges) == 5 and len(m.polygons) == 0
assert all((v.co - Vector(p)).length < 1e-7 for v, p in zip(m.vertices, P))
assert first[1] > base[1] and last[1] == base[1] * 16 and both[1] == first[1] * 16
assert last[3] < base[3] and both[3] < first[3]
assert abs(first[3] - base[3]) < 1e-5 and abs(last[2] - base[2]) < 1e-5
assert first[2] < base[2] - 0.03 and both[2] < first[2] - 0.003
assert last[4] < base[4] - 0.02 and both[4] < first[4] - 0.02
print("PASS: two-stage strand subdivision")
