# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the effect of decoding the same three gray patches as color or as data."""

import struct
import tempfile
import zlib
from pathlib import Path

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


def chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))


levels = (64, 128, 192)
header = struct.pack(">IIBBBBB", 24, 8, 8, 2, 0, 0, 0)
row = b"\0" + b"".join(bytes([v]) * 24 for v in levels)
png = (
    b"\x89PNG\r\n\x1a\n"
    + chunk(b"IHDR", header)
    + chunk(b"IDAT", zlib.compress(row * 8))
    + chunk(b"IEND", b"")
)
mesh = bpy.data.meshes.new("Ramp")
mesh.from_pydata([(i, j, 0) for j in range(2) for i in range(3)], [], [(0, 1, 4, 3), (1, 2, 5, 4)])
mesh.update()
uv = mesh.uv_layers.new(name="Data")
for loop in mesh.loops:
    uv.data[loop.index].uv = ((loop.vertex_index % 3 + 0.5) / 3, 0.5)
ob = bpy.data.objects.new("Patches", mesh)
bpy.context.collection.objects.link(ob)
mod = ob.modifiers.new("Lift", "DISPLACE")
mod.direction = "Z"
mod.strength = 0.005
mod.mid_level = 0.5
mod.texture_coords = "UV"
mod.uv_layer = uv.name


def evaluate(path, space):
    tile = bpy.data.images.load(str(path), check_existing=False)
    tile.colorspace_settings.name = space
    assert tile.is_float == (path.name == "high.png")
    tex = bpy.data.textures.new(space, type="IMAGE")
    tex.image = tile
    mod.texture = tex
    bpy.context.view_layer.update()
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    z = [v.co.z * 1000 for v in ev.data.vertices]
    assert len(z) == 6 and z[:3] == z[3:]
    print(space, z[:3])
    return z[:3]


with tempfile.TemporaryDirectory() as folder:
    path = Path(folder) / "levels.png"
    path.write_bytes(png)
    raw = evaluate(path, "Non-Color")
    rgb = evaluate(path, "sRGB")
    assert raw == rgb
    assert all(abs(z - 5 * (v / 255 - 0.5)) < 0.001 for z, v in zip(raw, levels))
    # Keep the same samples but encode them as 16-bit triples to exercise
    # Blender's floating-point image buffer in the legacy texture sampler.
    header16 = struct.pack(">IIBBBBB", 24, 8, 16, 2, 0, 0, 0)
    row16 = b"\0" + b"".join(struct.pack(">H", v * 257) * 24 for v in levels)
    path = Path(folder) / "high.png"
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", header16)
        + chunk(b"IDAT", zlib.compress(row16 * 8))
        + chunk(b"IEND", b"")
    )
    linear = evaluate(path, "Linear Rec.709")
    rgb = evaluate(path, "sRGB")
    for v, a, b in zip(levels, linear, rgb):
        code = v / 255
        assert abs(a - 5 * (code - 0.5)) < 0.001
        assert abs(b - 5 * (((code + 0.055) / 1.055) ** 2.4 - 0.5)) < 0.001
    assert abs(linear[1]) < 0.01 and rgb[1] < -1.4
print("PASS: gray height decoding changes the neutral plane")
