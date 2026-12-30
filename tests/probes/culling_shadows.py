# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check offscreen shadows before reducing a scatter."""

from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from bpy_extras.object_utils import world_to_camera_view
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


scene.cycles.samples = 16
scene.cycles.max_bounces = 1
card.scale = (3, 3, 3)
diffuse = new("ShaderNodeBsdfDiffuse")
diffuse.inputs["Color"].default_value = (0.8, 0.8, 0.8, 1)
link(diffuse.outputs["BSDF"], out.inputs["Surface"])
bpy.ops.mesh.primitive_cube_add(location=(2.3, 0, 2.3), scale=(0.44, 0.5, 0.18))
blocker = bpy.context.object
blocker.data.materials.append(mat)
bpy.ops.object.light_add(type="SUN", location=(4, 0, 4))
sun = bpy.context.object
sun.data.angle = 0
sun.data.energy = 3
sun.rotation_euler = Vector((-1, 0, -1)).to_track_quat("-Z", "Y").to_euler()
bpy.context.view_layer.update()
xs = [
    world_to_camera_view(scene, cam, blocker.matrix_world @ Vector(p)).x for p in blocker.bound_box
]
assert min(xs) > 1.1
print("Offscreen X bounds", min(xs), max(xs))
with TemporaryDirectory() as folder:

    def read_light():
        return [p[0] for p in probe((9, 9), (10, 10), (10, 17))]

    on = read_light()
    blocker.visible_camera = False
    camera_hidden = read_light()
    blocker.visible_shadow = False
    shadow_hidden = read_light()
    blocker.hide_render = True
    culled = read_light()
    blocker.visible_camera = blocker.visible_shadow = True
    blocker.hide_render = False
    restored = read_light()
    for row in (on, camera_hidden, shadow_hidden, culled, restored):
        print(row)
        assert row[2] > 0.4
    for row in (on, camera_hidden, restored):
        assert max(row[:2]) < 0.01
    for row in (shadow_hidden, culled):
        assert min(row[:2]) > 0.4
print(
    "PASS: A fully off-camera object still casts a visible shadow. Camera-ray exclusion preserves it and render exclusion loses it."
)
