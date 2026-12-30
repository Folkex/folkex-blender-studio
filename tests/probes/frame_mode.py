# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish an image user range from a sequence in offline Cycles."""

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
link(em.outputs[0], out.inputs["Surface"])
tex = new("ShaderNodeTexImage")
link(tex.outputs["Color"], em.inputs["Color"])
with TemporaryDirectory() as folder:
    for i in range(1, 5):
        path = Path(folder) / f"tile_{i:04d}.exr"
        pic = bpy.data.images.new(f"tile{i}", width=4, height=4, float_buffer=True)
        pic.pixels[:] = [i / 8, 1 - i / 8, 0, 1] * 16
        pic.save_render(str(path), scene=scene)
        bpy.data.images.remove(pic)
    path = Path(folder) / "tile_0001.exr"
    tex.image = bpy.data.images.load(str(path))
    for mode, count, ofs, loop, expected in [
        ("FILE", 4, 0, True, [1, 1, 1, 1, 1, 1]),
        ("SEQUENCE", 4, 0, False, [1, 2, 3, 4, 4, 4]),
        ("SEQUENCE", 4, 0, True, [1, 2, 3, 4, 1, 2]),
        ("SEQUENCE", 3, 1, True, [2, 3, 4, 2, 3, 4]),
    ]:
        tex.image.source = mode
        user = tex.image_user
        user.frame_start = 1
        user.frame_duration = count
        user.frame_offset = ofs
        user.use_auto_refresh = True
        user.use_cyclic = loop
        got = []
        for t in range(1, 7):
            scene.frame_set(t)
            (pixel,) = probe((10, 10))
            got.append(round(8 * pixel[0], 5))
            assert abs(1 - pixel[0] - pixel[1]) < 1e-5 and abs(1 - pixel[3]) < 1e-5
        print(mode, count, ofs, loop, got, flush=True)
        assert got == expected, (got, expected)
    bpy.data.images.remove(tex.image)
print("PASS: file, held, cycling and shifted ranges sampled four different time patterns")
