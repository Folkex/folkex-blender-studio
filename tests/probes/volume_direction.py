# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check transmitted and reflected single scattering on a small neutral slab."""

from math import pi
from pathlib import Path
from statistics import fmean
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


card.scale = (2.0, 2.0, 0.5)
scene.cycles.samples = 384
scene.cycles.volume_bounces = 0
scene.cycles.use_adaptive_sampling = False
scene.render.film_transparent = False
volume = new("ShaderNodeVolumeScatter")
volume.inputs["Density"].default_value = 0.25
volume.inputs["Color"].default_value = (1, 1, 1, 1)
link(volume.outputs[0], out.inputs["Volume"])
bpy.ops.object.light_add(type="SUN", location=(0, 0, 4))
sun = bpy.context.object
sun.data.energy = 1
sun.data.angle = 0.01
grid = [(x, y) for x in range(5, 15) for y in range(5, 15)]
readings = {}
with TemporaryDirectory() as folder:
    for direction, angle in [("front", 0.0), ("back", pi)]:
        sun.rotation_euler.x = angle
        row = []
        for g in (-0.5, 0.0, 0.5):
            volume.inputs["Anisotropy"].default_value = g
            row.append(fmean(v[0] for v in probe(*grid)))
        readings[direction] = row
        print(direction, row)

front, back = readings["front"], readings["back"]
assert front[0] > 3 * front[1] > 6 * front[2] > 0
assert back[2] > 3 * back[1] > 6 * back[0] > 0
assert all(0.8 < a / b < 1.2 for a, b in zip(front, reversed(back)))
print("PASS: scattering direction responds to relative light orientation")
