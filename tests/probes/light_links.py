# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Disentangle the lit object from the object that intercepts one emitter."""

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
scene.cycles.samples = 16
scene.cycles.use_denoising = False
scene.render.resolution_x = scene.render.resolution_y = 80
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


def panel(x, size, z):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(x, 0, z))
    ob = bpy.context.object
    ob.data.materials.append(mat)
    ob.visible_camera = not z
    return ob


left, right = (panel(x, 1.8, 0) for x in (-1, 1))
a, b = (panel(x, 0.50, 0.5) for x in (-1, 1))
bpy.ops.object.light_add(type="SUN", location=(0, 0, 4))
sun = bpy.context.object
sun.data.angle = 0
sun.data.energy = 2
sun.data.normalize = True


def group(name, obj):
    result = bpy.data.collections.new(name)
    result.objects.link(obj)
    return result


receivers = group("Left receiver", left)
blockers = group("Right occluder", b)


def probe(*points):
    path = Path(folder) / "linear.exr"
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    values = []
    for x, y in points:
        i = 4 * (80 * y + x)
        values.append(tuple(image.pixels[i : i + 4]))
    bpy.data.images.remove(image)
    return values


def run(label, receiver, blocker, bits):
    sun.light_linking.receiver_collection = receiver
    sun.light_linking.blocker_collection = blocker
    bpy.context.view_layer.update()
    rgba = probe((20, 40), (30, 40), (60, 40), (70, 40))
    levels = [v[0] for v in rgba]
    print(label, levels)
    assert all(v[3] == 1 for v in rgba)
    assert all((0.48 < x < 0.54) if on else x < 0.00001 for x, on in zip(levels, bits, strict=True))


with TemporaryDirectory() as folder:
    run("No lists", None, None, (0, 1, 0, 1))
    run("Set receiver", receivers, None, (0, 1, 0, 0))
    run("Set blocker", None, blockers, (1, 1, 0, 1))
    run("Both lists", receivers, blockers, (1, 1, 0, 0))
    blockers.collection_objects[0].light_linking.link_state = "EXCLUDE"
    run("Exclude right blocker", None, blockers, (0, 1, 1, 1))
    receivers.collection_objects[0].light_linking.link_state = "EXCLUDE"
    run("Exclude left surface and right blocker", receivers, blockers, (0, 0, 1, 1))
    run("Restore", None, None, (0, 1, 0, 1))
print("PASS: separate direct receivers and shadow blockers on one emitter")
