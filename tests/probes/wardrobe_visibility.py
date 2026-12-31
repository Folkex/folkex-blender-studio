# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a garment in a keyed viewport state and inspect render visibility separately."""

from math import cos, sin, tau

import bmesh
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
b = bpy.context
s = b.scene
n = 16
m = bpy.data.meshes.new("Cloth")
m.from_pydata(
    [(cos(tau * i / n), sin(tau * i / n), z) for z in (0, 1, 2) for i in range(n)],
    [],
    [(j + i, j + (i + 1) % n, j + n + (i + 1) % n, j + n + i) for j in (0, n) for i in range(n)],
)
m.update()
a = bpy.data.objects.new("Fabric", m)
b.collection.objects.link(a)
a.location = (2, 3, -2)
b.view_layer.objects.active = a
a.select_set(True)
mult = a.modifiers.new("Folds", "MULTIRES")
for _ in range(2):
    assert bpy.ops.object.multires_subdivide(modifier=mult.name) == {"FINISHED"}
mult.levels = 2
wall = a.modifiers.new("Lining", "SOLIDIFY")
wall.thickness = 0.02
for fr in (1, 2, 3, 4):
    a.hide_viewport = fr == 1 or fr == 4
    wall.show_viewport = fr >= 3
    assert a.keyframe_insert(data_path="hide_viewport", frame=fr)
    assert wall.keyframe_insert(data_path="show_viewport", frame=fr)
hidden = []


def sample(fr):
    s.frame_set(fr)
    b.view_layer.update()
    dg = b.evaluated_depsgraph_get()
    x = a.evaluated_get(dg)
    visible = a.visible_get(view_layer=b.view_layer)
    print(
        "frame",
        fr,
        "shown",
        visible,
        "render",
        not a.hide_render,
        wall.show_render,
        "evaluated faces",
        len(x.data.polygons),
        "world",
        tuple(x.matrix_world.translation),
    )
    assert not a.hide_render and wall.show_render
    assert len(a.data.polygons) == 32
    if not visible:
        hidden.append([fr, len(x.data.polygons)])
        return None
    assert x.original == a and x.is_evaluated
    assert (x.matrix_world.translation - Vector((2, 3, -2))).length < 1e-5
    bm = bmesh.new()
    bm.from_mesh(x.data)
    result = (len(bm.faces), sum(e.is_boundary for e in bm.edges))
    bm.free()
    return result


result = [sample(i) for i in (1, 2, 3, 4, 2, 1, 3)]
print("Visible samples", result)
assert result == [None, (512, 128), (1152, 0), None, (512, 128), None, (1152, 0)]
print("Hidden samples, ignored for geometry", hidden)
print("PASS: wardrobe visibility")
