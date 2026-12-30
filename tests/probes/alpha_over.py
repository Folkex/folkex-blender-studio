# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure foreground alpha association in a linear compositor with a known opaque backing."""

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


em = new("ShaderNodeEmission")
em.inputs["Color"].default_value = (0, 0, 1, 1)
link(em.outputs[0], out.inputs[0])
comp = bpy.data.node_groups.new("Coverage", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
output = comp.nodes.new("NodeGroupOutput")
layers = comp.nodes.new("CompositorNodeRLayers")
over = comp.nodes.new("CompositorNodeAlphaOver")
comp.links.new(layers.outputs["Image"], over.inputs["Background"])
comp.links.new(over.outputs[0], output.inputs[0])
with TemporaryDirectory() as folder:
    for value in (1.0, 0.25):
        for straight in (False, True):
            over.inputs["Straight Alpha"].default_value = straight
            over.inputs["Foreground"].default_value = (value, 0, 0, 0.25)
            center, corner = probe((10, 10), (0, 0))
            print("probe", value, straight, center, corner)
            expected = value * (0.25 if straight else 1.0)
            assert max(abs(u - v) for u, v in zip(center, (expected, 0, 0.75, 1))) < 1.0e-5
            assert max(abs(u - v) for u, v in zip(corner, (expected, 0, 0, 0.25))) < 1.0e-5

    # Plain RGBA pixels in a new PNG permit a separate check of the image loader.
    import struct
    import zlib

    def packet(tag, body):
        return struct.pack(">I", len(body)) + tag + body + struct.pack(">I", zlib.crc32(tag + body))

    path = Path(folder) / "test.png"
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + packet(b"IHDR", struct.pack(">IIBBBBB", 20, 20, 8, 6, 0, 0, 0))
        + packet(b"IDAT", zlib.compress((b"\0" + bytes([255, 0, 0, 64]) * 20) * 20))
        + packet(b"IEND", b"")
    )
    image = comp.nodes.new("CompositorNodeImage")
    image.image = bpy.data.images.load(str(path), check_existing=False)
    assert image.image.alpha_mode == "STRAIGHT"
    comp.links.new(image.outputs["Image"], over.inputs["Foreground"])
    for straight in (False, True):
        over.inputs["Straight Alpha"].default_value = straight
        center, corner = probe((10, 10), (0, 0))
        print("png", straight, center, corner)
        alpha = 64 / 255
        expected = alpha ** (2 if straight else 1)
        assert max(abs(u - v) for u, v in zip(center, (expected, 0, 1 - alpha, 1))) < 1.0e-5
        assert max(abs(u - v) for u, v in zip(corner, (expected, 0, 0, alpha))) < 1.0e-5
    bpy.data.images.remove(image.image)
print("PASS: Alpha Over coverage and PNG association")
