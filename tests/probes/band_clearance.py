# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test local clearance of a rigid band against an evaluated, warped sheet."""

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


def patch(name, vertices, faces):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(v * 0.001 for v in co) for co in vertices], [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return obj


# A sheet with one ridge running across a strap. Use a known support plane.
band = patch("Band", [(-12, -2, 0), (12, -2, 0), (12, 2, 0), (-12, 2, 0)], [(0, 1, 2, 3)])
shell = band.modifiers.new("Gauge", "SOLIDIFY")
shell.offset = 1
shell.thickness = 0.002
cloth = patch(
    "Fold",
    [(x, y, -5) for x in range(-15, 16) for y in (-6, -2, 0, 2, 6)],
    [(i, i + 5, i + 6, i + 1) for i in range(150) if i % 5 < 4],
)
cloth.shape_key_add(name="Flat")
ridge = cloth.shape_key_add(name="Raised")
for v in ridge.data:
    x = v.co.x * 1000
    v.co.z += 0.001 * max(0, 6 - abs(x - 5))
control = [tuple(v.co) for v in cloth.data.vertices]


def audit(factor):
    ridge.value = factor
    bpy.context.view_layer.update()
    graph = bpy.context.evaluated_depsgraph_get()
    a = BVHTree.FromObject(cloth, graph)
    b = BVHTree.FromObject(band, graph)

    def depth(tree, x):
        pt, _, _, _ = tree.ray_cast(Vector((x * 0.001, 0.0004, -0.02)), Vector((0, 0, 1)))
        return pt.z * 1000

    gaps = [depth(b, x) - depth(a, x) for x in range(-11, 12)]
    hits = a.overlap(b)
    assert [tuple(v.co) for v in cloth.data.vertices] == control
    print(factor, gaps[11], min(gaps), len(hits))
    return gaps[11], min(gaps), bool(hits)


for factor, target, intersects in [(1.0, -1.0, True), (0.75, 0.5, False), (0.5, 2.0, False)]:
    center, minimum, collision = audit(factor)
    assert center > 3.99 and abs(minimum - target) < 0.0001
    assert collision == intersects
print("PASS: a clear center sample can hide a local fabric intersection")
