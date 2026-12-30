# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare two support patches before and after Catmull-Clark smoothing."""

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


def make(name, x, h):
    bpy.ops.mesh.primitive_cube_add(size=2, location=(x, 0, 0))
    obj = bpy.context.active_object
    obj.name = name
    for v in obj.data.vertices:
        v.co.z = h if v.co.z > 0 else 0.08 * v.co.x + 0.02
    mod = obj.modifiers.new("Round", "SUBSURF")
    mod.levels = mod.render_levels = 2
    return obj


a = make("Thin", -2, 0.5)
b = make("Thick", 2, 1.5)
bpy.context.scene.tool_settings.transform_pivot_point = "CURSOR"
bpy.context.scene.cursor.location = (0, 0, 0)
for obj in (a, b):
    obj.select_set(True)

bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_mode(type="VERT")
bpy.ops.mesh.select_all(action="DESELECT")
for obj in (a, b):
    mesh = bmesh.from_edit_mesh(obj.data)
    for v in mesh.verts:
        v.select_set(v.co.z < 0.25)
    mesh.select_flush_mode()
    assert sum(v.select for v in mesh.verts) == 4
    bmesh.update_edit_mesh(obj.data)
assert bpy.ops.transform.resize(
    value=(1, 1, 0), orient_type="GLOBAL", center_override=(0, 0, 0)
) == {"FINISHED"}
bpy.ops.object.mode_set(mode="OBJECT")


def contact(obj, evaluated):
    if evaluated:
        obj = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    levels = sorted((obj.matrix_world @ v.co).z for v in obj.data.vertices)
    if not evaluated:
        assert all(abs(z) < 1e-6 for z in levels[:4]) and levels[4] > 0.49, levels
    return levels[0]


base = [contact(obj, False) for obj in (a, b)]
smoothed = [contact(obj, True) for obj in (a, b)]
print("Cage", base, "evaluated", smoothed)
assert smoothed[0] > 0.001 and abs(smoothed[1] / smoothed[0] - 3) < 1e-4
for obj, dz in zip((a, b), smoothed, strict=True):
    obj.location.z -= dz
bpy.context.view_layer.update()
aligned = [contact(obj, True) for obj in (a, b)]
print("After independent offsets", aligned)
assert max(map(abs, aligned)) < 1e-6
print("PASS: level control points can produce different evaluated contact heights")
