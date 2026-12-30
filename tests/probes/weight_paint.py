# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a ramp stored on an active color layer to its source weights."""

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
for domain, kind in [
    ("CORNER", "BYTE_COLOR"),
    ("POINT", "FLOAT_COLOR"),
    ("CORNER", "FLOAT_COLOR"),
    ("POINT", "BYTE_COLOR"),
    (None, None),
]:
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=8, y_subdivisions=1)
    obj = bpy.context.object
    mesh = obj.data
    g = obj.vertex_groups.new(name="Source")
    other = obj.vertex_groups.new(name="Other")
    for i, v in enumerate(mesh.vertices):
        g.add([i], (v.co.x + 1) * 0.5, "REPLACE")
        other.add([i], (1 - v.co.x) * 0.5, "REPLACE")
    obj.vertex_groups.active_index = g.index
    attrs = mesh.color_attributes
    if domain:
        keep = attrs.new(name="Protected", type="FLOAT_COLOR", domain="POINT")
        for x in keep.data:
            x.color = (0.25, 0.5, 0.75, 1.0)
        col = attrs.new(name="Transfer", type=kind, domain=domain)
        attrs.active_color = col
    assert bpy.ops.object.mode_set(mode="VERTEX_PAINT") == {"FINISHED"}
    assert bpy.ops.paint.vertex_color_from_weight() == {"FINISHED"}
    bpy.ops.object.mode_set(mode="OBJECT")
    dest = attrs.active_color
    if domain:
        assert len(attrs) == 2 and dest.name == "Transfer"
        assert all(tuple(x.color) == (0.25, 0.5, 0.75, 1.0) for x in attrs["Protected"].data)
        assert (dest.domain, dest.data_type) == (domain, kind)
    else:
        assert len(attrs) == 1
    assert len(dest.data) == (18 if dest.domain == "POINT" else 32)
    errors = []
    for i, x in enumerate(dest.data):
        ix = i if dest.domain == "POINT" else mesh.loops[i].vertex_index
        v = g.weight(ix)
        assert abs(v + other.weight(ix) - 1) < 1.0e-6
        assert abs(v - (mesh.vertices[ix].co.x + 1) * 0.5) < 1.0e-6
        errors.append(max(abs(val - v) for val in x.color[:3]))
        if v == 0.5:
            mid = x.color[0]
            display = x.color_srgb[0]
    assert max(errors) < (0.0045 if dest.data_type == "BYTE_COLOR" else 1.0e-6)
    if dest.data_type == "BYTE_COLOR":
        assert 0.5028 < mid < 0.503
    assert 0.73 < display < 0.74
    print(
        dest.name,
        dest.domain,
        dest.data_type,
        "samples",
        len(errors),
        "max error",
        round(max(errors), 7),
        "linear midpoint",
        round(mid, 6),
        "sRGB",
        round(display, 6),
    )
print("PASS: active-layer conversion preserved float weights and quantized byte weights")
