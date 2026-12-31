# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Confirm the cost of collapsing face-corner paint onto shared points."""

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
m = bpy.data.meshes.new("Two swatches")
m.from_pydata(
    [(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0), (2, 0, 0), (2, 1, 0)],
    [],
    [(0, 1, 2, 3), (1, 4, 5, 2)],
)
ob = bpy.data.objects.new("Card", m)
bpy.context.collection.objects.link(ob)
bpy.context.view_layer.objects.active = ob
ob.select_set(True)
a = m.color_attributes.new(name="Pigment", type="BYTE_COLOR", domain="CORNER")
m.color_attributes.active_color_index = 0
for f in m.polygons:
    for li in f.loop_indices:
        a.data[li].color_srgb = (1 - f.index, 0, f.index, 1)
m.update()


def read():
    a = m.color_attributes["Pigment"]
    return [Vector(c.color) for c in a.data]


def convert(where, storage):
    assert bpy.ops.geometry.color_attribute_convert(domain=where, data_type=storage) == {"FINISHED"}
    assert m.color_attributes["Pigment"].domain == where
    return read()


src = read()


def route(use_float):
    a = m.color_attributes["Pigment"]
    for i, c in enumerate(a.data):
        c.color = src[i]
    if use_float:
        assert convert("CORNER", "FLOAT_COLOR") == src
    p = convert("POINT", "FLOAT_COLOR")
    out = convert("CORNER", "BYTE_COLOR")
    print("Float first", use_float, "shared vertex", tuple(p[1]), "returned corner", tuple(out[1]))
    assert len(src) == len(out) == 8 and len(p) == 6
    half_srgb = ((127 / 255 + 0.055) / 1.055) ** 2.4
    expected = 0.5 if use_float else half_srgb
    for i in (1, 2):
        assert (p[i] - Vector((expected, 0, expected, 1))).length < 1e-5
    error = [(src[i] - c).length for i, c in enumerate(out)]
    assert all(
        (
            error[corner.index] > 0.69
            if corner.vertex_index in {1, 2}
            else error[corner.index] < 1e-6
        )
        for corner in m.loops
    )
    return p


p = route(False)
q = route(True)
assert q[1][0] > p[1][0] * 2
a = m.color_attributes["Pigment"]
for i, c in enumerate(a.data):
    c.color = src[i]
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.mesh.edge_split(type="EDGE")
bpy.ops.object.mode_set(mode="OBJECT")
assert len(m.vertices) == 8
split = read()
assert {tuple(c) for c in split} == {tuple(c) for c in src}
assert all(len({tuple(split[i]) for i in f.loop_indices}) == 1 for f in m.polygons)
convert("POINT", "FLOAT_COLOR")
assert convert("CORNER", "BYTE_COLOR") == split
print("PASS: corner paint conversion")
