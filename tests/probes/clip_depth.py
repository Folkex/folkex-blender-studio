# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check perspective clip planes against camera depth at the frame edge."""

from math import hypot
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


cam.location.z = 0
cam.data.type = "PERSP"
cam.data.sensor_width = 36
cam.data.lens = 18
shader = new("ShaderNodeEmission")
link(shader.outputs[0], out.inputs["Surface"])
samples = ((10, 10), (17, 10))
measurements = []
with TemporaryDirectory() as folder:
    for depth, near, far, expected in (
        (0.9, 0.1, 10, 1),
        (0.9, 1, 10, 0),
        (1.1, 1, 10, 1),
        (9, 1, 10, 1),
        (11, 1, 10, 0),
    ):
        # Cover the entire view at each depth. The outer probe lies at
        # x >= 0.7 times depth, even at the inner limit of its pixel.
        card.scale = (2 * depth, 2 * depth, 1)
        card.location.z = -depth
        cam.data.clip_start = near
        cam.data.clip_end = far
        values = tuple(round(p[3], 6) for p in probe(*samples))
        print(depth, near, far, hypot(depth, 0.7 * depth), values)
        assert all(abs(v - expected) < 1e-5 for v in values), (depth, values)
        measurements.append(values)
assert hypot(0.9, 0.63) > 1 and hypot(9, 6.3) > 10
assert len(measurements) == 5
print("PASS: perspective clipping follows axial depth across both probes")
