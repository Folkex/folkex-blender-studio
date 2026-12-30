# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure two non-color IDs with constant texture coordinates and read floating point EXR values."""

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


labels = bpy.data.images.new("Two labels", width=2, height=1, alpha=True, float_buffer=True)
labels.colorspace_settings.name = "Non-Color"
labels.pixels[:] = (1, 0, 0, 1, 0, 0, 1, 1)
labels.update()
tex = new("ShaderNodeTexImage")
tex.image = labels
tex.extension = "EXTEND"
uv = new("ShaderNodeCombineXYZ")
uv.inputs[1].default_value = 0.5
link(uv.outputs[0], tex.inputs["Vector"])
source = new("ShaderNodeEmission")
link(tex.outputs["Color"], source.inputs["Color"])
link(source.outputs[0], out.inputs["Surface"])


def check(mode, u, red):
    tex.interpolation = mode
    uv.inputs[0].default_value = u
    (pixel,) = probe((10, 10))
    print(mode, u, [round(c, 6) for c in pixel])
    assert max(abs(x - y) for x, y in zip(pixel, (red, 0, 1 - red, 1))) < 1.0e-4
    return pixel[:3]


with TemporaryDirectory() as folder:
    # Stay away from the ambiguous equality at a texel boundary.
    for u, expected in ((0.25, 1.0), (0.375, 0.75), (0.625, 0.25), (0.75, 0.0)):
        near = check("Closest", u, float(u < 0.5))
        linear = check("Linear", u, expected)
        assert (max(abs(a - b) for a, b in zip(near, linear)) < 1.0e-4) == (u in {0.25, 0.75})
print(
    "PASS: Constant-coordinate nearest sampling retained both labels. Linear sampling introduced two extra colors between centers."
)
