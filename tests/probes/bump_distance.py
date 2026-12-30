# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure whether bump strength can recover a zero height distance on a tilted signal."""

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


scene.cycles.max_bounces = 0
bpy.ops.object.light_add(type="SUN", rotation=(0, 0.75, 0))
sun = bpy.context.object
sun.data.angle = 0
uv = new("ShaderNodeTexCoord")
split = new("ShaderNodeSeparateXYZ")
link(uv.outputs["UV"], split.inputs[0])
bump = new("ShaderNodeBump")
link(split.outputs["X"], bump.inputs["Height"])
diffuse = new("ShaderNodeBsdfDiffuse")
diffuse.inputs["Color"].default_value = (1, 1, 1, 1)
link(bump.outputs[0], diffuse.inputs["Normal"])
emit = new("ShaderNodeEmission")
bias = new("ShaderNodeVectorMath")
bias.operation = "ADD"
bias.inputs[1].default_value = (1, 1, 1)
link(bump.outputs[0], bias.inputs[0])
link(bias.outputs[0], emit.inputs[0])
points = [(7, 8), (10, 10), (13, 12)]


def read(strength, distance):
    bump.inputs["Strength"].default_value = strength
    bump.inputs["Distance"].default_value = distance
    link(emit.outputs[0], out.inputs["Surface"])
    direction = np.array(probe(*points))[:, :3] - 1
    link(diffuse.outputs[0], out.inputs["Surface"])
    brightness = np.array(probe(*points))[:, 0]
    print(strength, distance, direction[1], brightness, flush=True)
    return direction, brightness


with TemporaryDirectory() as folder:
    flat, base = read(0, 1)
    zero, lit0 = read(4, 0)
    regular, lit1 = read(1, 1)
    strong, lit4 = read(4, 1)
    assert np.allclose(flat, [0, 0, 1], atol=2e-5)
    assert np.allclose(zero, flat, atol=2e-5) and np.allclose(lit0, base, atol=2e-5)
    for n, b in ((regular, lit1), (strong, lit4)):
        assert np.allclose(np.linalg.norm(n, axis=1), 1, atol=2e-5)
        assert np.min(np.abs(n[:, 0])) > 0.1 and np.min(np.abs(b - base)) > 0.01
print("PASS: Zero bump distance leaves normals and diffuse light unchanged even at strength four")
