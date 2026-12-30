# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the view mask separately from the optical path in a water material."""

from math import cos, radians, sqrt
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


fresnel = new("ShaderNodeFresnel")
mask = new("ShaderNodeEmission")
link(fresnel.outputs[0], mask.inputs["Color"])
link(mask.outputs[0], out.inputs["Surface"])


def reflectance(angle, ratio):
    cosine = cos(radians(angle))
    square = 1 - (1 - cosine**2) / ratio**2
    if square <= 0:
        return 1.0
    transmitted = sqrt(square)
    s = (cosine - ratio * transmitted) / (cosine + ratio * transmitted)
    p = (ratio * cosine - transmitted) / (ratio * cosine + transmitted)
    return (s * s + p * p) / 2


cam.data.ortho_scale = 0.25
with TemporaryDirectory() as folder:
    for ratio in (1.333, 0.333):
        fresnel.inputs["IOR"].default_value = ratio
        for angle in (0, 18, 20, 60, 80):
            card.rotation_euler.y = radians(angle)
            expected = reflectance(angle, ratio)
            pixels = probe((9, 9), (10, 10))
            print("angular", ratio, angle, round(expected, 6), pixels[0])
            for values in pixels:
                assert abs(values[3] - 1.0) < 1e-5
                assert max(abs(x - expected) for x in values[:3]) < 0.0002
print("PASS: Angular mask reference at two IOR settings")
