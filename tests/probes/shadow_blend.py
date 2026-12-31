# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare beam feathering and occlusion across a fixed receiver in linear light."""

from math import radians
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
scene.cycles.samples = 256
scene.cycles.use_adaptive_sampling = False
scene.cycles.use_denoising = False
scene.render.resolution_x = 200
scene.render.resolution_y = 16
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = True
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 4

scene.cycles.max_bounces = 0
scene.world = None
mat = bpy.data.materials.new("Neutral")
if mat.node_tree is None:
    mat.use_nodes = True
tree = mat.node_tree
tree.nodes.clear()
out = tree.nodes.new("ShaderNodeOutputMaterial")
diffuse = tree.nodes.new("ShaderNodeBsdfDiffuse")
diffuse.inputs[0].default_value = (0.8, 0.8, 0.8, 1)
tree.links.new(diffuse.outputs[0], out.inputs["Surface"])


bpy.ops.mesh.primitive_plane_add(size=6)
bpy.context.object.data.materials.append(mat)
bpy.ops.mesh.primitive_plane_add(size=2, location=(-1, 0, 1.5))
flag = bpy.context.object
flag.visible_camera = False
bpy.ops.object.light_add(type="SPOT", location=(0, 0, 3))
light = bpy.context.object.data
light.spot_size = radians(60)
light.energy = 500
light.normalize = True


def probe(*points):
    path = Path(folder) / "linear.exr"
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    values = []
    for x, y in points:
        i = 4 * (200 * y + x)
        values.append(tuple(image.pixels[i : i + 4]))
    bpy.data.images.remove(image)
    return values


def run(radius, blend):
    light.shadow_soft_size = radius
    light.spot_blend = blend
    points = [(i, 8) for i in [75, 94, 105, 125, 176, 196]]
    flag.hide_render = True
    clear = [v[0] for v in probe(*points)]
    flag.hide_render = False
    cast = [v[0] for v in probe(*points)]
    ratio = [a / b for a, b in zip(cast[:-1], clear[:-1])]
    print("Radius", radius, "blend", blend, "open", clear, "transmission", ratio)
    assert min(clear[:4]) > 0.3
    if radius == 0:
        assert max(clear[-1], cast[-1]) < 0.001
    else:
        # A finite emitter can leak past the nominal cone on this receiver.
        assert 0.005 < min(clear[-1], cast[-1]) < 0.2
    assert ratio[0] < 0.02 and min(ratio[3:]) > 0.96
    return clear, ratio


with TemporaryDirectory() as folder:
    hard, a = run(0, 0)
    soft, b = run(0, 0.9)
    wide, c = run(0.25, 0)
    assert soft[4] < 0.25 * hard[4]
    assert abs(hard[2] - soft[2]) < 0.02
    assert a[1] < 0.001 and b[1] < 0.001 and min(a[2], b[2]) > 0.99
    assert 0.06 < c[1] < 0.45 and 0.55 < c[2] < 0.96
print("PASS: beam blend alone leaves the cast edge sharp while a larger emitter spreads both")
