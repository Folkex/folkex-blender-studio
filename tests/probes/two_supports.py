# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the effect of a shared anchor row on two successive projections."""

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


def panel(name, rows, height):
    vertices = [(x, y, height) for x in rows for y in (-0.01, 0.01)]
    faces = [(i, i + 2, i + 3, i + 1) for i in range(0, len(vertices) - 2, 2)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


low = panel("Inner", [-0.1, 0.1], 0)
high = panel("Outer", [-0.1, 0.1], 0.02)
for obj in [low, high]:
    for v in obj.data.vertices:
        v.co.y *= 3
    obj.data.update()


def measure(shared, reverse):
    strip = panel("Bridge", [-0.04, -0.02, 0, 0.02, 0.04], 0.035)
    widths = [0, 1] + [2] * shared
    passes = [(low, widths), (high, [4, 3] + [2] * shared)]
    for target, rows in passes[:: (-1 if reverse else 1)]:
        group = strip.vertex_groups.new(name=target.name)
        group.add([2 * r + i for r in rows for i in (0, 1)], 1, "REPLACE")
        fit = strip.modifiers.new(target.name, "SHRINKWRAP")
        fit.vertex_group = group.name
        fit.target = target
        fit.wrap_method = "PROJECT"
        fit.use_project_z = True
        fit.use_positive_direction = True
        fit.use_negative_direction = True
        fit.wrap_mode = "ABOVE_SURFACE"
        fit.offset = 0.002
    bpy.context.view_layer.update()
    mesh = strip.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    heights = [round(1000 * v.co.z, 3) for v in mesh.vertices]
    assert len(heights) == 10 and heights[::2] == heights[1::2]
    assert all(abs(v.co.z - 0.035) < 1e-7 for v in strip.data.vertices)
    print("shared", shared, "reverse", reverse, "millimeters", heights[::2])
    return heights[::2]


assert measure(True, False) == [2, 2, 22, 22, 22]
assert measure(True, True) == [2, 2, 2, 22, 22]
assert measure(False, False) == measure(False, True) == [2, 2, 35, 22, 22]
print("PASS: two projection orders agree at separate anchors and diverge on a shared row")
