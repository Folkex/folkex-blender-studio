# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure how two crossed lights share modeling and separation duties."""

from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector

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


def patch(x, nx):
    bpy.ops.mesh.primitive_plane_add(size=0.4, location=(x, 0, 0))
    ob = bpy.context.object
    ob.data.materials.append(mat)
    ob.rotation_euler = Vector((nx, 0, 0.6)).to_track_quat("Z", "Y").to_euler()
    return ob


def sun(sign):
    bpy.ops.object.light_add(type="SUN", location=(sign * 4, 0, 3))
    ob = bpy.context.object
    ob.rotation_euler = Vector((sign * 4, 0, 3)).to_track_quat("Z", "Y").to_euler()
    ob.data.energy = 2
    ob.data.angle = 0
    ob.data.normalize = True
    return ob


# Two inward-facing diffuse patches with outward-facing narrow facets.
surfaces = [patch(-1.25, -0.8), patch(-0.75, 0.8), patch(0.75, -0.8), patch(1.25, 0.8)]
left, right = sun(-1), sun(1)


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


def row(label):
    bpy.context.view_layer.update()
    vals = probe((15, 40), (25, 40), (55, 40), (65, 40))
    assert all(v[-1] == 1 for v in vals)
    p = [v[0] for v in vals]
    print(label, p)
    return p


with TemporaryDirectory() as folder:
    both = row("Both")
    left.hide_render = True
    right_only = row("Right only")
    left.hide_render = False
    right.hide_render = True
    left_only = row("Left only")
    right.hide_render = False
    right.hide_set(True)
    local = row("Right hidden by viewport eye")
    right.hide_set(False)
    left.hide_render = right.hide_render = True
    dark = row("None")
    assert max(dark) < 1e-6
    for a, b, c, d in zip(both, left_only, right_only, local):
        assert abs(a - b - c) < 0.012 and abs(a - d) < 0.012
    assert min(left_only[0], left_only[2], right_only[1], right_only[3]) > 0.40
    assert max(left_only[1], left_only[3], right_only[0], right_only[2]) < 0.00001
print("PASS: two crossed sources each lift a face and the opposite edge")
