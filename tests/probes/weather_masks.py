# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate edge falloff from depth-band coverage."""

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
em.inputs["Color"].default_value = (0, 0, 0, 1)
link(em.outputs[0], out.inputs[0])
comp = bpy.data.node_groups.new("Independent masks", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
make = comp.nodes.new
connect = comp.links.new
output = make("NodeGroupOutput")
layers = make("CompositorNodeRLayers")
image = make("CompositorNodeImage")
invert = make("CompositorNodeInvert")
print([i.name for i in invert.inputs])
invert.inputs["Factor"].default_value = 0.8
connect(image.outputs["Image"], invert.inputs["Color"])
connect(invert.outputs[0], output.inputs[0])
with TemporaryDirectory() as folder:
    import struct
    import zlib

    def packet(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))

    path = Path(folder) / "levels.png"
    row = bytes([0]) + b"".join(bytes([i] * 3 + [255]) * 4 for i in (0, 64, 128, 192, 255))
    path.write_bytes(
        bytes.fromhex("89504e470d0a1a0a")
        + packet(b"IHDR", struct.pack(">IIBBBBB", 20, 20, 8, 6, 0, 0, 0))
        + packet(b"IDAT", zlib.compress(row * 20))
        + packet(b"IEND", b"")
    )
    image.image = bpy.data.images.load(str(path), check_existing=False)
    image.image.colorspace_settings.name = "Non-Color"
    points = [(x, 10) for x in (2, 6, 10, 14, 18)]
    raw = [i / 255 for i in (0, 64, 128, 192, 255)]

    def expect(label, values):
        values = list(values)
        measured = [p[0] for p in probe(*points)]
        print(label, measured)
        assert max(abs(a - b) for a, b in zip(measured, values)) < 1e-5

    m = [0.8 - 0.6 * x for x in raw]
    expect("partial reverse", m)

    def product(mask, scale):
        op = make("ShaderNodeMath")
        op.operation = "MULTIPLY"
        connect(mask, op.inputs[0])
        op.inputs[1].default_value = scale
        return op

    far = product(invert.outputs[0], 0.0)
    near = product(far.outputs[0], 0.75)
    connect(near.outputs[0], output.inputs[0])
    for v in (0.0, 0.25, 1.0):
        far.inputs[1].default_value = v
        expect("near through far", (x * v * 0.75 for x in m))
    connect(invert.outputs[0], near.inputs[0])
    far.inputs[1].default_value = 0.0
    expect("near independent", (x * 0.75 for x in m))
    invert.inputs["Factor"].default_value = 1.0
    near.inputs[1].default_value = 0.8
    expect("full reverse then scale", (0.8 * (1 - x) for x in raw))
    bpy.data.images.remove(image.image)
print("PASS: Partial inversion retains an edge floor. Chaining masks loses independent coverage.")
