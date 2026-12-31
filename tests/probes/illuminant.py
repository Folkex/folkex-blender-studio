# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Use two diffuse receivers to isolate tint, temperature and channel loss."""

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
cam.data.ortho_scale = 4.5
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
card.location.x = -1.05
paint = card.copy()
paint.data = card.data.copy()
paint.location.x = 1.05
scene.collection.objects.link(paint)
tint = mat.copy()
paint.data.materials[0] = tint
tint.node_tree.nodes[diffuse.name].inputs["Color"].default_value = (0.8, 0.2, 0.05, 1)
bpy.ops.object.light_add(type="SUN", location=(0, 0, 3))
lamp = bpy.context.object.data
lamp.angle = 0
lamp.energy = 2


def read_pair(label, rgb=(1, 1, 1), kelvin=None):
    lamp.color = rgb
    lamp.use_temperature = kelvin is not None
    if kelvin is not None:
        lamp.temperature = kelvin
    bpy.context.view_layer.update()
    gray, red = probe((5, 10), (14, 10))
    print(label, gray, red, flush=True)
    assert gray[3] > 0.999 and red[3] > 0.999
    for a, b, scale in zip(gray, red, (1.6, 0.4, 0.1)):
        assert abs(a * scale - b) < 0.00001
    return gray[:3], red[:3]


with TemporaryDirectory() as folder:
    base, subject = read_pair("White")
    warm, _ = read_pair("Low K", kelvin=2700)
    cool, _ = read_pair("High K", kelvin=10000)
    blue, dim = read_pair("Blue", rgb=(0, 0, 1))
    mixed, _ = read_pair("Tint with temperature", rgb=(0.5, 1, 1), kelvin=2700)
    restored, _ = read_pair("Reset")
    assert min(base) > 0 and max(base) - min(base) < 1e-6
    assert warm[0] > warm[1] > warm[2] > 0
    assert cool[2] > cool[1] > cool[0] > 0
    assert max(map(abs, blue[:2] + dim[:2])) < 1e-6 and dim[2] > 0
    assert abs(mixed[0] / mixed[1] - 0.5 * warm[0] / warm[1]) < 1e-5
    assert max(abs(a - b) for a, b in zip(restored, base)) < 1e-6
print("PASS: separate diffuse tint from lamp color using a neutral control")
