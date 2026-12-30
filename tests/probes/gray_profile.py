# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure three heights and a neutral surround in a generated 16-bit data image."""

import struct
import zlib
from pathlib import Path
from tempfile import TemporaryDirectory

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


def chunk(kind, payload):
    return (
        struct.pack(">I", len(payload))
        + kind
        + payload
        + struct.pack(">I", zlib.crc32(kind + payload))
    )


def make_strip(path, codes):
    # Three wide bands eliminate boundary effects at their probe positions.
    row = b"\0" + b"".join(struct.pack(">H", v) * 3 * 16 for v in codes)
    header = struct.pack(">IIBBBBB", 16 * len(codes), 16, 16, 2, 0, 0, 0)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", header)
        + chunk(b"IDAT", zlib.compress(row * 16))
        + chunk(b"IEND", b"")
    )


def measure(path, space):
    img = bpy.data.images.load(str(path), check_existing=False)
    img.colorspace_settings.name = space
    tex = bpy.data.textures.new(space, type="IMAGE")
    tex.image = img
    values = [tex.evaluate((x, 0.0, 0.0))[0] for x in (-2 / 3, 0, 2 / 3)]
    linear = [img.pixels[4 * (8 * 48 + x)] for x in (8, 24, 40)]
    print(space, "image", linear, "texture", values)
    return linear, values


with TemporaryDirectory() as work:
    name = Path(work) / "numeric.png"
    raw = (16384, 32768, 49151)
    make_strip(name, raw)
    data, evaluated = measure(name, "Non-Color")
    color, alternate = measure(name, "sRGB")
    for v, d, t, c in zip(raw, data, evaluated, color):
        assert abs(d - v / 65535) < 0.00002
        assert abs(t - d) < 0.00002
        assert abs(c - ((d + 0.055) / 1.055) ** 2.4) < 0.0001
    centered = [d - 0.5 for d in data]
    assert centered[0] < -0.249 and centered[2] > 0.249
    assert abs(centered[1]) < 0.00001 and color[1] - 0.5 < -0.28
print(
    "PASS: Non-Color preserved the three numeric heights. The sRGB image buffer moved the middle band below the reference level."
)
