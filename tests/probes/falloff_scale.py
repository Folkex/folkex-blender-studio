# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a procedural radial density mask before and after applying object scale."""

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


cam.data.ortho_scale = 0.001
coord = new("ShaderNodeTexCoord")
mapping = new("ShaderNodeMapping")
mapping.vector_type = "POINT"
gradient = new("ShaderNodeTexGradient")
gradient.gradient_type = "QUADRATIC_SPHERE"
em = new("ShaderNodeEmission")
link(mapping.outputs[0], gradient.inputs["Vector"])
link(gradient.outputs["Factor"], em.inputs["Color"])
link(em.outputs[0], out.inputs[0])
link(coord.outputs["Object"], mapping.inputs["Vector"])
card.scale = (32, 24, 1)
positions = [(0, 0), (16, 0), (0, 12), (24, 18), (0, 21)]


def measure(tag, scales, expect):
    mapping.inputs["Scale"].default_value = scales
    for (x, y), ref in zip(positions, expect, strict=True):
        cam.location.x = x
        cam.location.y = y
        a, b = probe((9, 9), (10, 10))
        print(tag, x, y, round(a[0], 6), ref)
        assert max(abs(v - ref) for pixel in (a, b) for v in pixel[:3]) < 0.0004
        assert a[-1] == b[-1] == 1.0


values = [1.0, 0.25, 0.25, 0.0, 0.015625]
with TemporaryDirectory() as folder:
    measure("unapplied", (1, 1, 1), values)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    measure("applied", (1, 1, 1), [1.0, 0.0, 0.0, 0.0, 0.0])
    measure("compensated", (1 / 32, 1 / 24, 1), values)
    measure("mirrored", (-1 / 32, 1 / 24, 1), values)
print("PASS: Local scale and quadratic falloff")
