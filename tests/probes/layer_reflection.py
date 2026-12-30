# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Probe a direct overlap and a mirror ray for four view-layer modes."""

from math import pi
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


gloss = new("ShaderNodeBsdfAnisotropic")
gloss.inputs["Color"].default_value = (1, 1, 1, 1)
gloss.inputs["Roughness"].default_value = 0
link(gloss.outputs[0], out.inputs[0])
card.location.x = -0.7
card.scale = (0.6, 0.6, 0.6)
card.rotation_euler.y = pi / 4
scene.cycles.samples = 4
scene.cycles.max_bounces = 4
scene.cycles.glossy_bounces = 2
scene.world = None
objects = bpy.data.collections.new("Contributors")
scene.collection.children.link(objects)


def tile(name, position, yrot, rgb, group):
    data = card.data.copy()
    data.materials.clear()
    obj = bpy.data.objects.new(name, data)
    group.objects.link(obj)
    obj.location = position
    obj.rotation_euler.y = yrot
    obj.scale = (0.55, 0.55, 0.55)
    m = bpy.data.materials.new(name)
    if m.node_tree is None:
        m.use_nodes = True
    data.materials.append(m)
    m.node_tree.nodes.clear()
    em = m.node_tree.nodes.new("ShaderNodeEmission")
    em.inputs[0].default_value = (*rgb, 1)
    target = m.node_tree.nodes.new("ShaderNodeOutputMaterial")
    m.node_tree.links.new(em.outputs[0], target.inputs[0])


tile("Behind", (0.7, 0, -1), 0, (0, 0, 1), scene.collection)
tile("Front", (0.7, 0, 1), 0, (1, 0, 0), objects)
tile("Side", (1.2, 0, 0), -pi / 2, (0, 1, 0), objects)
lc = bpy.context.view_layer.layer_collection.children[objects.name]
with TemporaryDirectory() as folder:
    for label in ("ordinary", "indirect_only", "holdout", "both", "reverse", "exclude", "restored"):
        lc.exclude = False
        lc.holdout = lc.indirect_only = False
        if label == "reverse":
            lc.indirect_only = True
            lc.holdout = True
        else:
            lc.holdout = label in ("holdout", "both")
            lc.indirect_only = label in ("indirect_only", "both")
        if label in ("both", "reverse"):
            assert lc.holdout and lc.indirect_only
        lc.exclude = label == "exclude"
        bpy.context.view_layer.update()
        direct, mirror, empty = probe((14, 10), (5, 10), (1, 1))
        print(label, direct, mirror, empty, flush=True)
        red, green, blue = (1, 0, 0, 1), (0, 1, 0, 1), (0, 0, 1, 1)
        clear = (0, 0, 0, 0)
        expected = {
            "ordinary": (red, green),
            "indirect_only": (blue, green),
            "holdout": (clear, green),
            "exclude": (blue, (0, 0, 0, 1)),
            "both": (clear, green),
            "reverse": (clear, green),
            "restored": (red, green),
        }[label]
        assert (
            max(
                abs(x - y)
                for x, y in zip(direct + mirror + empty, expected[0] + expected[1] + clear)
            )
            < 1e-5
        )
print(
    "PASS: indirect visibility kept the reflection, holdout cut alpha and exclusion removed the reflected source"
)
