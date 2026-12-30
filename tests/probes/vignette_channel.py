# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare inverse color and inverse coverage on a black RGBA mask."""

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


def packet(tag, body):
    return struct.pack(">I", len(body)) + tag + body + struct.pack(">I", zlib.crc32(tag + body))


comp = bpy.data.node_groups.new("Radial coverage", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
new = comp.nodes.new
wire = comp.links.new
output = new("NodeGroupOutput")
image = new("CompositorNodeImage")
invert = new("CompositorNodeInvert")
invert.inputs["Invert Color"].default_value = True
invert.inputs["Invert Alpha"].default_value = False
wire(image.outputs["Image"], invert.inputs["Color"])
mean = new("ShaderNodeVectorMath")
mean.operation = "DOT_PRODUCT"
mean.inputs[1].default_value = (1 / 3, 1 / 3, 1 / 3)
wire(invert.outputs["Color"], mean.inputs[0])
rev = new("ShaderNodeMath")
rev.operation = "SUBTRACT"
rev.inputs[0].default_value = 1.0
wire(image.outputs["Alpha"], rev.inputs[1])
join = new("ShaderNodeCombineXYZ")
for i, plug in enumerate((mean.outputs["Value"], image.outputs["Alpha"], rev.outputs[0])):
    wire(plug, join.inputs[i])
wire(join.outputs[0], output.inputs[0])
with TemporaryDirectory() as folder:
    path = Path(folder) / "mask.png"
    levels = [255, 128, 64, 0]
    row = b"\0" + b"".join(bytes([0, 0, 0, a]) * 5 for a in levels)
    path.write_bytes(
        b"\x89PNG\r\n\x1a\n"
        + packet(b"IHDR", struct.pack(">IIBBBBB", 20, 20, 8, 6, 0, 0, 0))
        + packet(b"IDAT", zlib.compress(row * 20))
        + packet(b"IEND", b"")
    )
    image.image = bpy.data.images.load(str(path), check_existing=False)
    assert image.image.alpha_mode == "STRAIGHT"
    for factor in (0.0, 0.5, 0.9, 1.0):
        invert.inputs["Factor"].default_value = factor
        v = probe((2, 10), (7, 10), (12, 10), (17, 10))
        print("inversion", factor, [[round(x, 5) for x in p] for p in v])
        for pixel, level in zip(v, levels):
            expected = (factor, level / 255.0, 1.0 - level / 255.0, 1.0)
            assert max(abs(x - y) for x, y in zip(pixel, expected)) < 1.0e-5
    bpy.data.images.remove(image.image)
print("PASS: inverse RGB stayed constant across a black mask with varying alpha")
