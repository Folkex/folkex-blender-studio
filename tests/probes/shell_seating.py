# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure coverage of a centered shell on a curved support after changing stack order."""

from math import cos, sin

import bpy
from mathutils import Vector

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
bpy.ops.mesh.primitive_cylinder_add(vertices=512, radius=1, depth=2.0)
support = bpy.context.object
scene = bpy.context.scene
directions = [Vector((sin(i / 320), -cos(i / 320), 0)) for i in range(-128, 129)]


def hit(obj, d):
    ok, point, normal, index = obj.ray_cast(2 * d, -d, distance=1.5)
    assert ok and index >= 0
    return point.dot(d)


contact = [hit(support, d) for d in directions]
assert max(abs(x - 1) for x in contact) < 2.0e-5


def run(early, late, thickness=0.016):
    points = [(0.36 * i, -1.05, z) for i in range(-2, 3) for z in (-0.14, 0.14)]
    patch = bpy.data.meshes.new("Band")
    patch.from_pydata(points, [], [(j, j + 2, j + 3, j + 1) for j in range(0, 8, 2)])
    patch.update()
    strip = bpy.data.objects.new("Band", patch)
    scene.collection.objects.link(strip)

    def refine(level):
        m = strip.modifiers.new("Round", "SUBSURF")
        m.levels = m.render_levels = level

    if early:
        refine(early)
    fit = strip.modifiers.new("Seat", "SHRINKWRAP")
    fit.wrap_method = "NEAREST_SURFACEPOINT"
    fit.target = support
    wall = strip.modifiers.new("Center", "SOLIDIFY")
    wall.offset = 0.0
    wall.thickness = thickness
    if late:
        refine(late)
    bpy.context.view_layer.update()
    evaluated = strip.evaluated_get(bpy.context.evaluated_depsgraph_get())
    gaps = [hit(evaluated, d) - r for d, r in zip(directions, contact, strict=True)]
    buried = sum(x < 0.0 for x in gaps)
    print(
        early,
        late,
        thickness,
        "vertices",
        len(evaluated.data.vertices),
        "hidden",
        buried,
        "minimum and maximum",
        min(gaps),
        max(gaps),
    )
    return buried, min(gaps), max(gaps)


a = run(0, 2)
b = run(1, 1)
c = run(2, 0)
control = run(0, 2, 0.064)
assert a[0] == 257 and b[0] == c[0] == control[0] == 0
assert a[2] < 0 < b[1] < b[2] < c[1] < c[2] < control[1]
print("PASS: fitting density and final smoothing affect different parts of the shell")
