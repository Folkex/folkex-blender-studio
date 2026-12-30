# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure three distinct surface directions on a rotating flat card with a defined UV basis."""

from itertools import product
from math import cos, hypot, radians, sin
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
mat = bpy.data.materials.new("Three directions")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
emission = new("ShaderNodeEmission")
merge = new("ShaderNodeCombineXYZ")
link(merge.outputs[0], emission.inputs[0])
link(emission.outputs[0], new("ShaderNodeOutputMaterial").inputs["Surface"])
geometry = new("ShaderNodeNewGeometry")
coords = new("ShaderNodeTexCoord")
normal = new("ShaderNodeNormalMap")
normal.space = "TANGENT"
normal.uv_map = card.data.uv_layers.active.name
# Use a flat control and a directional perturbation with a positive tangent component.
normal.convention = "OPENGL"
normal.inputs["Strength"].default_value = 1.0
for i, source in enumerate((geometry, coords, normal)):
    sep = new("ShaderNodeSeparateXYZ")
    link(source.outputs["Normal"], sep.inputs["Vector"])
    link(sep.outputs["Z"], merge.inputs[i])

with TemporaryDirectory() as folder:
    for sx, angled, tilt in product((1.0, 1.3, 1.5), (False, True), (0, 30, -30, 45)):
        card.scale = (sx, 0.8, 1.0)
        normal.inputs["Color"].default_value = (
            (0.8, 0.5, 0.9, 1.0) if angled else (0.5, 0.5, 1.0, 1.0)
        )
        a = radians(tilt)
        card.rotation_euler.y = a
        path = Path(folder) / ("tilt_%s_%d_%s.exr" % (sx, angled, tilt))
        bpy.ops.render.render()
        bpy.data.images["Render Result"].save_render(str(path), scene=scene)
        image = bpy.data.images.load(str(path), check_existing=False)
        index = 4 * (10 * 20 + 10)
        values = list(image.pixels[index : index + 4])
        bpy.data.images.remove(image)
        # Inverse transpose of the card's linear transform on the decoded direction.
        x, z = 0.6 / sx, 0.8
        projected = (z * cos(a) - x * sin(a)) / hypot(x, z) if angled else cos(a)
        expected = (cos(a), 1.0, projected, 1.0)
        print(
            "X scale",
            sx,
            "tilt",
            tilt,
            "perturbed",
            angled,
            "Z by source",
            *(round(v, 6) for v in values),
        )
        assert max(abs(v - e) for v, e in zip(values, expected)) < 2e-5, (tilt, values, expected)
print("PASS: transformed card separated world object and mapped normal channels")
