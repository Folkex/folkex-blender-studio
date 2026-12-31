# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure visibility through two collection paths using actual render alpha."""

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


emission = new("ShaderNodeEmission")
link(emission.outputs[0], out.inputs["Surface"])
primary, secondary = (bpy.data.collections.new(n) for n in ("Group A", "Group B"))
for c in (primary, secondary):
    scene.collection.children.link(c)
    c.objects.link(card)
scene.collection.objects.unlink(card)
layer = bpy.context.view_layer


def check(label, visible, alpha):
    layer.update()
    present = card.name in layer.objects and card.visible_get(view_layer=layer)
    center, empty = probe((10, 10), (1, 1))
    print(label, present, center[3], empty[3], flush=True)
    assert visible == present and abs(center[3] - alpha) < 1e-6 and abs(empty[3]) < 1e-6


with TemporaryDirectory() as folder:
    check("Both paths", True, 1)
    card.hide_set(True, view_layer=layer)
    check("Viewport eye", False, 1)
    card.hide_set(False, view_layer=layer)
    primary.hide_render = True
    check("One collection camera", True, 1)
    secondary.hide_render = True
    check("Both collection cameras", True, 0)
    primary.hide_render = secondary.hide_render = False
    card.hide_render = True
    check("Object camera", True, 0)
    card.hide_render = False
    layer.layer_collection.children[primary.name].exclude = True
    check("One exclusion", True, 1)
    layer.layer_collection.children[secondary.name].exclude = True
    check("Two exclusions", False, 0)
    layer.layer_collection.children[secondary.name].exclude = False
    check("One restored path", True, 1)
print("PASS: check every collection path and separate viewport from render")
