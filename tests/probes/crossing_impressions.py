# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure isolated and intersecting impressions on a planar swatch."""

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


def mesh_object(name, positions, faces=()):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(positions, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


grid = range(-5, 6)
coords = [(x * 0.001, y * 0.001, 0) for y in grid for x in grid]
faces = [(j, j + 1, j + 12, j + 11) for j in range(110) if j % 11 < 10]
panel = mesh_object("Swatch", coords, faces)
group = panel.vertex_groups.new(name="Pressure")
group.add(list(range(len(coords))), 1, "REPLACE")
for axis in (0, 1):
    target = mesh_object("Contact", [p for p in coords if p[axis] == 0])
    field = panel.modifiers.new("Guide", "VERTEX_WEIGHT_PROXIMITY")
    field.target = target
    field.vertex_group = group.name
    field.proximity_mode = "GEOMETRY"
    field.proximity_geometry = {"VERTEX"}
    field.min_dist, field.max_dist = 0.0015, 0
    field.falloff_type = "SHARP"

first, second = panel.modifiers
press = panel.modifiers.new("Indent", "DISPLACE")
press.vertex_group = group.name
press.direction = "NORMAL"
press.mid_level = 0.5


def sample(a, b, strength):
    first.mask_constant, second.mask_constant = a, b
    press.strength = strength
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    ev = panel.evaluated_get(dg)
    assert len(ev.data.vertices) == len(coords)
    return [-1000 * v.co.z for v in ev.data.vertices]


left = sample(1, 0, -0.002)
right = sample(0, 1, -0.002)
overwrite = sample(1, 1, -0.002)
balanced = sample(1, 0.5, -0.002)
boosted = sample(1, 0.5, -0.004)
center, west, north = 60, 56, 104
for x, y, full, half, both in zip(left, right, overwrite, balanced, boosted):
    assert abs(full - y) < 0.00001
    assert abs(half - 0.5 * (x + y)) < 0.00001
    assert abs(both - (x + y)) < 0.00001
assert abs(overwrite[north]) < 0.00001 and abs(overwrite[west] - 1) < 0.00001
assert abs(balanced[north] - 0.5) < 0.00001 and abs(balanced[west] - 0.5) < 0.00001
assert abs(boosted[north] - 1) < 0.00001 and abs(boosted[west] - 1) < 0.00001
assert abs(boosted[center] - 2) < 0.00001 and abs(boosted[0]) < 0.00001
print("PASS: Two proximity fields double the impression at a crossing after compensation")
