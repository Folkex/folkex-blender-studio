# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure competing projection hits, offset direction and the inside of a garment."""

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
bpy.ops.mesh.primitive_cube_add(size=2)
body = bpy.context.object
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.subdivide(number_cuts=15)
bpy.ops.object.mode_set(mode="OBJECT")
data = bpy.data.meshes.new("Three panels")
starts = [0.94, 1.06, 1.35]
uv = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
data.from_pydata(
    [(0.54 * (i - 1) + 0.12 * x, 0.12 * y, z) for i, z in enumerate(starts) for x, y in uv],
    [],
    [list(range(i, i + 4)) for i in (0, 4, 8)],
)
data.update()
sheet = bpy.data.objects.new("Layers", data)
bpy.context.scene.collection.objects.link(sheet)
project = sheet.modifiers.new("Fit", "SHRINKWRAP")
project.target = body
project.wrap_method = "PROJECT"
project.use_project_z = True
project.use_project_x = project.use_project_y = False
project.use_negative_direction = True
wall = sheet.modifiers.new("Inward wall", "SOLIDIFY")
wall.offset = -1
wall.thickness = 0.05


def fit(both, limit, mode, offset, solid=False):
    project.use_positive_direction = both
    project.project_limit = limit
    project.wrap_mode = mode
    project.offset = offset
    wall.show_viewport = solid
    bpy.context.view_layer.update()
    ob = sheet.evaluated_get(bpy.context.evaluated_depsgraph_get())
    z = [round(v.co.z, 5) for v in ob.data.vertices]
    assert len(z) == 12 * (1 + solid)
    assert all(len(set(z[i : i + 4])) == 1 for i in range(0, len(z), 4))
    print(both, limit, mode, offset, solid, z[::4])
    return z[::4]


a = fit(False, 0, "ON_SURFACE", 0)
b = fit(False, 0.1, "ON_SURFACE", 0)
c = fit(True, 0.1, "ON_SURFACE", 0.04)
d = fit(True, 0.1, "ABOVE_SURFACE", 0.04)
e = fit(True, 0.1, "ABOVE_SURFACE", 0.04, True)
f = fit(True, 0.1, "ABOVE_SURFACE", 0.07, True)

assert a == [-1.0, 1.0, 1.0]
assert b == [0.94, 1.0, 1.35]
assert c == [0.96, 1.04, 1.35]
assert d == [1.04, 1.04, 1.35]
assert e == d + [0.99, 0.99, 1.3]
assert f == [1.07, 1.07, 1.35, 1.02, 1.02, 1.3]

# A flat face on a much coarser target can still yield a tilted offset.
bpy.ops.mesh.primitive_cube_add(size=2)
project.target = bpy.context.object
wall.show_viewport = False
bpy.context.view_layer.update()
obj = sheet.evaluated_get(bpy.context.evaluated_depsgraph_get())
coords = [tuple(round(c, 6) for c in v.co) for v in obj.data.vertices]
print("Coarse target", coords)
assert min(v[2] for v in coords[:8]) < 1.069
assert all(1.0 < v[2] <= 1.07 for v in coords[:8])
assert all(v[2] == 1.35 for v in coords[8:])
print(
    "PASS: projection range, normal direction and wall thickness require separate clearance checks"
)
