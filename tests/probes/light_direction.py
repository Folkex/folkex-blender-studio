# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a translation with a change in direction on a diffuse receiver."""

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
scene.cycles.samples = 8
scene.cycles.max_bounces = 0
scene.world = None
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
cam.data.ortho_scale = 0.15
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


diffuse = new("ShaderNodeBsdfDiffuse")
diffuse.inputs["Color"].default_value = (0.5, 0.5, 0.5, 1)
link(diffuse.outputs[0], out.inputs["Surface"])
bpy.ops.object.light_add(type="POINT", location=(0, 0, 2))
lamp = bpy.context.object
lamp.data.energy = 100
lamp.data.shadow_soft_size = 0


def meter(height, tilt=0):
    lamp.location.z = height
    lamp.rotation_euler.x = tilt
    bpy.context.view_layer.update()
    pixels = probe((9, 9), (9, 10), (10, 9), (10, 10))
    assert all(abs(p[3] - 1) < 1e-6 for p in pixels)
    value = sum(p[0] for p in pixels) / len(pixels)
    print(lamp.data.type, height, tilt, value, flush=True)
    assert value > 0
    return value


with TemporaryDirectory() as folder:
    near = meter(2)
    far = meter(4)
    lamp.data = bpy.data.lights.new("Directional", type="SUN")
    lamp.data.energy = 1
    lamp.data.angle = 0
    direct = meter(2)
    moved = meter(4)
    oblique = meter(4, 1.0471975511965976)
    restored = meter(2)
    print("Ratios", far / near, moved / direct, oblique / direct, restored / direct, flush=True)
    assert abs(far / near - 0.25) < 0.002
    assert abs(moved / direct - 1) < 0.001
    assert abs(oblique / direct - 0.5) < 0.002
    assert abs(restored / direct - 1) < 0.001
print("PASS: separate local falloff from sun orientation with linear samples")
