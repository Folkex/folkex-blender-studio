# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate the effects of path length, view angle and gain on a luminous volume."""

from math import cos, radians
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


emission = new("ShaderNodeEmission")
emission.inputs["Color"].default_value = (1.0, 0.5, 0.25, 1.0)
scene.cycles.volume_bounces = 0
with TemporaryDirectory() as folder:
    for socket in ("Volume", "Surface"):
        connection = link(emission.outputs[0], out.inputs[socket])
        for thickness, tilt, gain in (
            (0.5, 0, 1),
            (1, 0, 1),
            (1, 0, 0.5),
            (0.5, 60, 1),
            (1, 60, 0.5),
        ):
            card.scale = (3, 3, thickness / 2)
            card.rotation_euler.y = radians(tilt)
            emission.inputs["Strength"].default_value = gain
            samples = probe((9, 9), (10, 10), (11, 11))
            target = gain * (thickness / cos(radians(tilt)) if socket == "Volume" else 1.0)
            print(socket, thickness, tilt, gain, samples[1], flush=True)
            for pixel in samples:
                assert (
                    max(abs(v - t) for v, t in zip(pixel, (target, target / 2, target / 4, 1)))
                    < 0.0001
                )
        tree.links.remove(connection)
print("PASS: pure volume emission follows ray length and surface emission stays constant")
