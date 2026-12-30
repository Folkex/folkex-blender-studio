# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare equal spatial sampling with two different numerical encodings."""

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


width = 257
levels = [0.375 + i / 1024 for i in range(width)]
mesh = bpy.data.meshes.new("Shallow incline")
mesh.from_pydata(
    [(x, y, 0) for y in range(2) for x in range(width)],
    [],
    [(i, i + 1, i + 1 + width, i + width) for i in range(width - 1)],
)
mesh.update()
uv = mesh.uv_layers.new(name="Centers")
for loop in mesh.loops:
    x, y, _ = mesh.vertices[loop.vertex_index].co
    uv.data[loop.index].uv = ((x + 0.5) / width, 0.375 + 0.25 * y)
obj = bpy.data.objects.new("Profile", mesh)
bpy.context.scene.collection.objects.link(obj)
mod = obj.modifiers.new("Numerical heights", "DISPLACE")
mod.direction = "Z"
mod.texture_coords = "UV"
mod.uv_layer = uv.name
mod.mid_level = 0.5
mod.strength = 4
for floating in (True, False):
    image = bpy.data.images.new("Ramp", width=width, height=4, float_buffer=floating)
    image.colorspace_settings.name = "Non-Color"
    image.pixels.foreach_set([c for y in range(4) for f in levels for c in (f, f, f, 1)])
    image.update()
    tex = bpy.data.textures.new("Numerical samples", type="IMAGE")
    tex.image = image
    tex.extension = "EXTEND"
    tex.use_interpolation = False
    mod.texture = tex
    graph = bpy.context.evaluated_depsgraph_get()
    graph.update()
    vertices = obj.evaluated_get(graph).data.vertices
    assert len(vertices) == 2 * width
    heights = [v.co.z for v in vertices]
    assert heights[:width] == heights[width:]
    values = heights[:width]
    steps = [b - a for a, b in zip(values, values[1:])]
    flats = sum(abs(n) < 1e-6 for n in steps)
    error = max(abs((level - 0.5) * 4 - z) for level, z in zip(levels, values))
    print(
        "Float",
        floating,
        "Unique elevations",
        len(set(values)),
        "Flat intervals",
        flats,
        "Peak step",
        max(steps),
        "Max error",
        error,
    )
    assert min(steps) >= 0
    if floating:
        assert flats == 0 and error < 1e-6 and abs(max(steps) - 4 / 1024) < 1e-6
    else:
        assert len(set(values)) == 64 and flats == 193
        assert abs(max(steps) - 4 / 255) < 1e-6 and error <= 2 / 255 + 1e-6
assert not any(v.co.z for v in mesh.vertices)
print("PASS: identical UV resolution preserved different height increments")
