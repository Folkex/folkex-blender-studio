# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Inspect an actual Mist output and the effect of two different composites."""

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
scene.render.film_transparent = False
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 3
cam.data.clip_start = 0.001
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
link(emission.outputs[0], out.inputs["Surface"])
emission.inputs["Color"].default_value = (0.6, 0.6, 0.6, 1)
scene.world = bpy.data.worlds.new("Etalon")
m = scene.world.mist_settings
m.start, m.depth = 2, 8
scene.view_layers[0].use_pass_mist = True
scene.render.use_compositing = True
t = bpy.data.node_groups.new("Measure", "CompositorNodeTree")
if hasattr(scene, "compositor_effects"):
    scene.compositor_effects.new("Mist check").node_group = t
else:
    scene.compositing_node_group = t
t.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
source = t.nodes.new("CompositorNodeRLayers")
final = t.nodes.new("NodeGroupOutput")
mix = t.nodes.new("ShaderNodeMix")
mix.data_type = "RGBA"
mix.inputs[0].default_value = 0.8
t.links.new(source.outputs["Image"], mix.inputs[6])
t.links.new(source.outputs["Mist"], mix.inputs[7])
t.links.new(source.outputs["Mist"], final.inputs[0])


def sample(distance):
    card.location.z = cam.location.z - distance
    bpy.context.view_layer.update()
    return probe((10, 10))[0][0]


with TemporaryDirectory() as folder:
    for mode, power in [("LINEAR", 1), ("QUADRATIC", 2), ("INVERSE_QUADRATIC", 0.5)]:
        m.falloff = mode
        values = [sample(d) for d in (1, 4, 6, 8, 11)]
        print(mode, values, flush=True)
        assert all(abs(v - u**power) < 0.001 for v, u in zip(values, (0, 0.25, 0.5, 0.75, 1)))
    m.falloff = "LINEAR"
    t.links.new(mix.outputs[2], final.inputs[0])
    for mode, target in [("SCREEN", 0.76), ("ADD", 1.0)]:
        mix.blend_type = mode
        values = [sample(d) for d in (1, 6, 11)]
        print(mode, values, flush=True)
        assert abs(values[0] - 0.6) < 0.001 and abs(values[1] - target) < 0.001
        assert abs(values[2] - (0.92 if mode == "SCREEN" else 1.4)) < 0.001
print("PASS: measure Mist response before and after compositing")
