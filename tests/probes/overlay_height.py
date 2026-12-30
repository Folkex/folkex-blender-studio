# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Probe unclamped overlay and screen on linear height inputs in a Cycles color mix."""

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


em = new("ShaderNodeEmission")
link(em.outputs[0], out.inputs[0])
mix = new("ShaderNodeMix")
mix.data_type = "RGBA"
mix.clamp_result = False
link(next(s for s in mix.outputs if s.enabled), em.inputs["Color"])
fac, base, detail = [s for s in mix.inputs if s.enabled]


def expected(a, b, f, mode):
    full = (
        1 - (1 - a) * (1 - b)
        if mode == "SCREEN"
        else 2 * a * b
        if a < 0.5
        else 1 - 2 * (1 - a) * (1 - b)
    )
    return a + f * (full - a)


count = 0
with TemporaryDirectory() as folder:
    for mode in ("OVERLAY", "SCREEN"):
        mix.blend_type = mode
        for f in (1.0, 0.5, 0.005):
            fac.default_value = f
            for a in (0.25, 0.5, 0.75, 1.0, 3.0):
                colors = (0.25, 0.5, 0.75)
                base.default_value = (a, a, a, 1.0)
                detail.default_value = (*colors, 1.0)
                (center,) = probe((10, 10))
                ref = [expected(a, b, f, mode) for b in colors]
                print(mode, f, a, tuple(round(c, 6) for c in center[:3]), ref)
                assert max(abs(u - v) for u, v in zip(center, ref)) < 2e-5
                count += 3
assert count == 90
print("PASS: Overlay and Screen on linear height values")
