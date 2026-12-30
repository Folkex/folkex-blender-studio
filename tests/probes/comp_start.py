# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check the actual source selected by a zero-indexed compositor sequence."""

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
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 1
scene.cycles.use_denoising = False
scene.render.resolution_x = scene.render.resolution_y = 20
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = True
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 3
bpy.ops.mesh.primitive_plane_add(size=2, calc_uvs=True)
card = bpy.context.object
mat = bpy.data.materials.new("Calibration")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
out = new("ShaderNodeOutputMaterial")


def probe(*points):
    path = Path(folder) / "linear.exr"
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    values = []
    for x, y in points:
        i = 4 * (20 * y + x)
        values.append(tuple(image.pixels[i : i + 4]))
    bpy.data.images.remove(image)
    return values


def chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))


def plate(i):
    pixel = bytes((i * 5, 255 - i * 5, 128, 255))
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", 20, 20, 8, 6, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress((b"\0" + pixel * 20) * 20))
        + chunk(b"IEND", b"")
    )


comp = bpy.data.node_groups.new("Indices", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
output = comp.nodes.new("NodeGroupOutput")
source = comp.nodes.new("CompositorNodeImage")
with TemporaryDirectory(dir=Path.cwd()) as folder:
    for i in range(46):
        (Path(folder) / f"probe_{i:05d}.png").write_bytes(plate(i))
    data = source.image = bpy.data.images.load(
        str(Path(folder) / "probe_00000.png"), check_existing=False
    )
    data.colorspace_settings.name = "Non-Color"
    comp.links.new(source.outputs["Image"], output.inputs[0])
    scene.frame_end = 45
    frames = (1, 2, 23, 45, 46, 47)
    for mode, cyclic, expect in [
        ("FILE", False, (0,) * 6),
        ("SEQUENCE", False, (0, 1, 22, 44, 45, 45)),
        ("SEQUENCE", True, (0, 1, 22, 44, 45, 0)),
    ]:
        data.source = mode
        source.frame_duration = 46
        source.frame_start = 1
        source.frame_offset = -1
        source.use_auto_refresh = True
        source.use_cyclic = cyclic
        for frame, i in zip(frames, expect):
            scene.frame_set(frame)
            (center,) = probe((10, 10))
            print(mode, cyclic, frame, i, center, flush=True)
            assert (
                max(abs(x - y / 255) for x, y in zip(center, (5 * i, 255 - 5 * i, 128, 255)))
                < 1.0e-5
            )
    bpy.data.images.remove(data)
print("PASS: zero-based compositor timing including the unused last file")
