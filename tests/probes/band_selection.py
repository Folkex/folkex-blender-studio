# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Isolate a band while preserving both the support mesh and its appearance."""

import math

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
scene = bpy.context.scene
sides = 12
rows = 8
points = [
    (math.cos(i * math.tau / sides), math.sin(i * math.tau / sides), j)
    for j in range(rows + 1)
    for i in range(sides)
]
faces = []
for j in range(rows):
    for i in range(sides):
        a = j * sides + i
        b = j * sides + (i + 1) % sides
        faces.append((a, b, b + sides, a + sides))
mesh = bpy.data.meshes.new("Tube")
mesh.from_pydata(points, [], faces)
mesh.update()
obj = bpy.data.objects.new("Support", mesh)
scene.collection.objects.link(obj)
obj.select_set(True)
bpy.context.view_layer.objects.active = obj
material = bpy.data.materials.new("Neutral")
material.diffuse_color = (0.5, 0.5, 0.5, 1)
mesh.materials.append(material)
initial = [v.co.copy() for v in mesh.vertices]
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_mode(type="FACE")


def height(f):
    return int(f.calc_center_median().z)


def isolate(include_boundaries):
    bpy.ops.mesh.select_all(action="DESELECT")
    bm = bmesh.from_edit_mesh(mesh)
    for f in bm.faces:
        if height(f) in (2, 5):
            f.select_set(True)
    bmesh.update_edit_mesh(mesh)
    assert bpy.ops.mesh.hide(unselected=False) == {"FINISHED"}
    bm = bmesh.from_edit_mesh(mesh)
    seed = next(f for f in bm.faces if height(f) == 3)
    seed.select_set(True)
    bmesh.update_edit_mesh(mesh)
    assert bpy.ops.mesh.select_linked(delimit=set()) == {"FINISHED"}
    bm = bmesh.from_edit_mesh(mesh)
    assert [sum(f.select for f in bm.faces if height(f) == j) for j in range(rows)] == [
        0,
        0,
        0,
        12,
        12,
        0,
        0,
        0,
    ]
    assert bpy.ops.mesh.reveal(select=include_boundaries) == {"FINISHED"}
    bm = bmesh.from_edit_mesh(mesh)
    assert not any(f.hide for f in bm.faces)
    picked = [f for f in bm.faces if f.select]
    levels = sorted({height(f) for f in picked})
    print("Select revealed", include_boundaries, "rows", levels, "faces", len(picked))
    assert levels == ([2, 3, 4, 5] if include_boundaries else [3, 4])
    assert len(picked) == sides * len(levels)


isolate(False)
isolate(True)
assert bpy.ops.mesh.duplicate() == {"FINISHED"}
assert bpy.ops.mesh.separate(type="SELECTED") == {"FINISHED"}
bpy.ops.object.mode_set(mode="OBJECT")
(band,) = [ob for ob in scene.objects if ob != obj]
assert len(mesh.polygons) == 96 and len(band.data.polygons) == 48
assert all((v.co - p).length < 1e-6 for v, p in zip(mesh.vertices, initial, strict=True))
assert band.data != mesh and band.active_material == material and material.users == 2
band.active_material = material.copy()
band.active_material.diffuse_color = (0.1, 0.3, 0.2, 1)
assert material.users == band.active_material.users == 1
assert tuple(obj.active_material.diffuse_color) == (0.5, 0.5, 0.5, 1)
assert abs(band.active_material.diffuse_color[0] - 0.1) < 1e-6
print(
    "PASS: reveal selection controls band width and material ownership is independent of mesh separation"
)
