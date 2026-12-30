# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the cost of covering the same camera path twice in an absorbing medium."""

from math import exp, log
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


emission = new("ShaderNodeEmission")
emission.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
link(emission.outputs[0], out.inputs["Surface"])
bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 3))
box = bpy.context.object
fog = bpy.data.materials.new("Slab")
if fog.node_tree is None:
    fog.use_nodes = True
box.data.materials.append(fog)
fog.node_tree.nodes.clear()
end = fog.node_tree.nodes.new("ShaderNodeOutputMaterial")
absorb = fog.node_tree.nodes.new("ShaderNodeVolumeAbsorption")
absorb.inputs["Color"].default_value = (0, 0, 0, 1)
fog.node_tree.links.new(absorb.outputs[0], end.inputs["Volume"])
scene.cycles.volume_bounces = 0
scene.unit_settings.system = "METRIC"
extinction = log(2) / 2
with TemporaryDirectory() as folder:
    for depth, scale, density, expected in (
        (2, 1, 0, 1),
        (2, 1, extinction, 0.5),
        (4, 1, extinction, 0.25),
        (4, 1, extinction / 2, 0.5),
        (4, 0.01, extinction, 0.25),
    ):
        scene.unit_settings.scale_length = scale
        box.scale.z = depth / 2
        absorb.inputs["Density"].default_value = density
        (center,) = probe((10, 10))
        print("depth, unit scale, density, light", depth, scale, density, center, flush=True)
        assert abs(exp(-depth * density) - expected) < 1e-6
        assert max(abs(a - b) for a, b in zip(center, (expected, expected, expected, 1))) < 1e-4

    # Reuse the once-attenuated background and cover it again with a neutral, absorbing veil.
    box.scale.z = 1
    scene.unit_settings.scale_length = 1
    graph = bpy.data.node_groups.new("Two layers", "CompositorNodeTree")
    scene.compositing_node_group = graph
    graph.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    result = graph.nodes.new("NodeGroupOutput")
    layers = graph.nodes.new("CompositorNodeRLayers")
    over = graph.nodes.new("CompositorNodeAlphaOver")
    over.inputs["Straight Alpha"].default_value = False
    over.inputs["Foreground"].default_value = (0, 0, 0, 0.5)
    graph.links.new(layers.outputs["Image"], over.inputs["Background"])
    graph.links.new(over.outputs[0], result.inputs[0])
    for factor in (1.0, 0.0, 3 / 255, 0.5):
        over.inputs["Factor"].default_value = factor
        (center,) = probe((10, 10))
        print("matte, light", factor, center, flush=True)
        target = 0.5 * (1 - 0.5 * factor)
        assert max(abs(a - b) for a, b in zip(center, (target, target, target, 1))) < 1e-4
print("PASS: Absorbing path and foreground coverage")
