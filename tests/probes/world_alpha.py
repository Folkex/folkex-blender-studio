# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure direct backdrop alpha separately from illumination on a diffuse plane."""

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


scene.cycles.samples = 16
scene.cycles.seed = 31
dif = new("ShaderNodeBsdfDiffuse")
dif.inputs["Color"].default_value = (1, 1, 1, 1)
link(dif.outputs[0], out.inputs["Surface"])
world = scene.world = bpy.data.worlds.new("Steady")
if world.node_tree is None:
    world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
rgb = (0.75, 0.5, 0.25)
bg.inputs["Color"].default_value = (*rgb, 1)
with TemporaryDirectory() as folder:
    for power in (1, 0.5, 0):
        bg.inputs["Strength"].default_value = power
        readings = []
        for hide in (False, True):
            scene.render.film_transparent = hide
            target, corner = probe((10, 10), (1, 1))
            readings.append(target)
            print(power, hide, target, corner, flush=True)
            expected = (0, 0, 0, 0) if hide else (*[x * power for x in rgb], 1)
            assert max(abs(x - y) for x, y in zip(corner, expected)) < 1e-5
            assert abs(target[3] - 1) < 1e-5
            if power:
                assert target[0] > target[1] > target[2] > 0
            else:
                assert max(map(abs, target[:3])) < 1e-6
        assert max(abs(x - y) for x, y in zip(*readings)) < 1e-5
        if power == 1:
            full = target
        if power == 0.5:
            assert max(abs(x - 2 * y) for x, y in zip(full[:3], target[:3])) < 1e-5
print("PASS: the film hid the background and retained diffuse illumination")
