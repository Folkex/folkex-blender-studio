# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a pre-lit card under independent world intensities in Cycles."""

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


world = scene.world = bpy.data.worlds.new("Light")
if world.node_tree is None:
    world.use_nodes = True
background = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
background.inputs["Color"].default_value = (1, 1, 1, 1)
scene.cycles.samples = 32
scene.cycles.seed = 23
diff = new("ShaderNodeBsdfPrincipled")
color = new("ShaderNodeRGB")
rgb = (0.45, 0.22, 0.065)
color.outputs[0].default_value = (*rgb, 1)
link(color.outputs[0], diff.inputs["Base Color"])
link(color.outputs[0], diff.inputs["Emission Color"])
diff.inputs["Emission Strength"].default_value = 1
em = new("ShaderNodeEmission")
link(color.outputs[0], em.inputs["Color"])
with TemporaryDirectory() as folder:
    for shader in (em, diff):
        link(shader.outputs[0], out.inputs["Surface"])
        readings = []
        for power in (0, 0.5, 1, 2):
            background.inputs["Strength"].default_value = power
            pixels = probe((6, 6), (10, 10), (12, 13))
            print(shader.type, power, *[tuple(round(c, 6) for c in p) for p in pixels], flush=True)
            readings.append(pixels)
            for p in pixels:
                assert abs(p[3] - 1) < 1e-5
                if power == 0 or shader == em:
                    assert max(abs(a - b) for a, b in zip(p[:3], rgb)) < 1e-5
                else:
                    assert all(a > b + 0.01 for a, b in zip(p[:3], rgb))
        for dim, normal, bright in zip(*readings[1:]):
            for a, b, c, base in zip(dim, normal, bright, rgb):
                assert abs((b - base) - 2 * (a - base)) < 0.001
                assert abs((c - base) - 2 * (b - base)) < 0.001
print("PASS: only the emission-only surface preserved the input under changing world light")
