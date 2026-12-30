# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Round-trip pure luminous volumes and compare stored light to coverage."""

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
bpy.ops.mesh.primitive_cube_add(size=2)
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


emission = new("ShaderNodeEmission")
emission.inputs["Color"].default_value = (1.0, 0.5, 0.25, 1.0)
emission.inputs["Strength"].default_value = 0.25
link(emission.outputs[0], out.inputs["Volume"])
scene.cycles.volume_bounces = 0
scene.view_settings.view_transform = "Standard"
scene.render.dither_intensity = 0
fmt = scene.render.image_settings


def load_pixel(path):
    img = bpy.data.images.load(str(path), check_existing=False)
    value = tuple(img.pixels[840:844])
    print(path.name, img.alpha_mode, value, flush=True)
    bpy.data.images.remove(img)
    return value


with TemporaryDirectory() as folder:
    bpy.ops.render.render()
    for mode, layout in [
        ("OPEN_EXR", "RGBA"),
        ("PNG", "RGBA"),
        ("PNG", "RGB"),
        ("OPEN_EXR", "RGB"),
    ]:
        fmt.file_format = mode
        fmt.color_mode = layout
        fmt.color_depth = "32" if mode == "OPEN_EXR" else "8"
        path = Path(folder) / (layout + (".exr" if mode == "OPEN_EXR" else ".png"))
        bpy.data.images["Render Result"].save_render(str(path), scene=scene)
        pixel = load_pixel(path)
        alpha = 0 if layout == "RGBA" else 1
        assert abs(pixel[3] - alpha) < 1e-6
        if mode == "PNG":
            assert path.read_bytes()[24:26] == bytes([8, 6 if layout == "RGBA" else 2])
            assert all(0.35 < v < 0.76 for v in pixel[:3])
        else:
            assert max(abs(v - t) for v, t in zip(pixel[:3], (0.5, 0.25, 0.125))) < 1e-5
    scene.render.film_transparent = False
    fmt.file_format = "OPEN_EXR"
    fmt.color_mode = "RGBA"
    fmt.color_depth = "32"
    graph = bpy.data.node_groups.new("Expose RGB", "CompositorNodeTree")
    scene.compositing_node_group = graph
    graph.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    result = graph.nodes.new("NodeGroupOutput")
    node = graph.nodes.new("CompositorNodeImage")
    screen = graph.nodes.new("ShaderNodeMix")
    screen.data_type = "RGBA"
    screen.blend_type = "SCREEN"
    sockets = {s.name: s for s in screen.inputs if s.enabled}
    sockets["Factor"].default_value = 1
    sockets["A"].default_value = (0.2, 0.2, 0.2, 1)
    graph.links.new(node.outputs["Image"], sockets["B"])
    graph.links.new(next(s for s in screen.outputs if s.enabled), result.inputs[0])
    for name in ("RGBA.exr", "RGBA.png", "RGB.png", "RGB.exr"):
        node.image = bpy.data.images.load(str(Path(folder) / name), check_existing=False)
        bpy.ops.render.render()
        path = Path(folder) / ("mix_" + name + ".exr")
        bpy.data.images["Render Result"].save_render(str(path), scene=scene)
        value = load_pixel(path)
        expected = (0.2, 0.2, 0.2, 1) if name == "RGBA.png" else (0.6, 0.4, 0.3, 1)
        assert max(abs(v - t) for v, t in zip(value, expected)) < (
            0.004 if name == "RGB.png" else 1e-5
        )
print("PASS: pure emission survives EXR at zero alpha and RGB PNG through Screen")
