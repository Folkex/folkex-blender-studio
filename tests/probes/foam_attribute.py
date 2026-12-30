# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish generated ocean foam from preview gain and a wrong attribute name."""

from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
import numpy as np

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


sea = card.modifiers.new("Ocean field", "OCEAN")
sea.geometry_mode = "GENERATE"
sea.spatial_size = 8
sea.random_seed = 17
sea.wave_scale = 1.5
sea.choppiness = 1.2
sea.wind_velocity = 10
sea.viewport_resolution = sea.resolution = 6
sea.use_foam = True
sea.foam_layer_name = "Breaker"
sea.foam_coverage = 0.25
a = new("ShaderNodeAttribute")
a.attribute_type = "GEOMETRY"
emit = new("ShaderNodeEmission")
link(a.outputs["Color"], emit.inputs["Color"])
link(emit.outputs[0], out.inputs["Surface"])
mesh = card.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
layer = mesh.attributes[sea.foam_layer_name]
print("Mask", layer.domain, layer.data_type, len(layer.data), len(mesh.loops), flush=True)
assert not card.data.attributes.get(sea.foam_layer_name)
assert layer.domain == "CORNER" and len(layer.data) == len(mesh.loops)
points = [(x, y) for y in range(2, 18) for x in range(2, 18)]


def sample(label, gain):
    a.attribute_name = label
    emit.inputs["Strength"].default_value = gain
    values = np.array(probe(*points))
    assert np.isfinite(values).all() and np.min(values[:, 3]) > 0.999
    print(label, gain, values[:, 0].min(), values[:, 0].max(), values[:, 0].mean(), flush=True)
    return values[:, :3]


with TemporaryDirectory() as folder:
    dim = sample("Breaker", 1)
    raised = sample("Breaker", 3)
    mismatch = sample("breaker", 3)
    assert np.ptp(dim[:, 0]) > 0.01
    assert np.allclose(raised, 3 * dim, rtol=1e-4, atol=1e-6)
    assert np.max(abs(mismatch)) < 1e-6
print("PASS: An evaluated corner mask survives gain changes while a case mismatch yields black")
