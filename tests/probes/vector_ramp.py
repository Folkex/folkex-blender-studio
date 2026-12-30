# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test what a scalar color ramp receives from a rotated point mapping."""

from math import pi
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


vector = new("ShaderNodeCombineXYZ")
transform = new("ShaderNodeMapping")
transform.vector_type = "POINT"
transform.inputs["Rotation"].default_value[1] = pi / 2
transform.inputs["Scale"].default_value = (1, 1, 4)
transform.inputs["Location"].default_value = (0, 0, -0.24)
ramp = new("ShaderNodeValToRGB")
separate = new("ShaderNodeSeparateXYZ")
emission = new("ShaderNodeEmission")
link(vector.outputs[0], transform.inputs["Vector"])
link(transform.outputs[0], separate.inputs[0])
link(ramp.outputs["Color"], emission.inputs["Color"])
link(emission.outputs[0], out.inputs["Surface"])
with TemporaryDirectory() as folder:
    for source in (transform.outputs[0], separate.outputs["X"]):
        edge = link(source, ramp.inputs[0])
        for x, y, z in (
            (0.2, 0.2, 0.2),
            (0.2, 0.8, 0.2),
            (0.6, 0.2, 0.2),
            (0.2, 0.2, 0.4),
            (0.8, 0.2, 0.05),
            (0.1, 0.9, 0.8),
        ):
            for socket, value in zip(vector.inputs, (x, y, z)):
                socket.default_value = value
            (center,) = probe((10, 10))
            target = (4 * z + y - x - 0.24) / 3 if source.name == "Vector" else 4 * z
            print(source.name, x, y, z, center[0], target, flush=True)
            assert abs(center[0] - min(1, max(0, target))) < 1e-5
        tree.links.remove(edge)
print("PASS: mapped vectors into scalar ramps average three axes before clamping")
