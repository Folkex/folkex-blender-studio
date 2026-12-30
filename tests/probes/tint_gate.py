# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Protect neutral regions during per-object color variation."""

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


card.scale = (0.41, 1, 1)
card.name = "Patch middle"
for x, name in ((-1, "Patch west"), (1, "Patch east")):
    twin = card.copy()
    twin.location.x = x
    twin.name = name
    scene.collection.objects.link(twin)
em = new("ShaderNodeEmission")
link(em.outputs[0], out.inputs["Surface"])
uv = new("ShaderNodeTexCoord")
s = new("ShaderNodeSeparateXYZ")
link(uv.outputs["UV"], s.inputs[0])
wood = new("ShaderNodeMath")
wood.operation = "LESS_THAN"
link(s.outputs[1], wood.inputs[0])
wood.inputs[1].default_value = 0.5
inv = new("ShaderNodeInvert")
link(wood.outputs[0], inv.inputs["Color"])
mix = new("ShaderNodeMixRGB")
rand = new("ShaderNodeObjectInfo")
link(rand.outputs["Random"], mix.inputs[0])
link(mix.outputs[0], em.inputs["Color"])
curves = []
for i in range(2):
    cv = new("ShaderNodeRGBCurve")
    cv.mapping.initialize()
    cv.mapping.curves[i].points.new(0.5, 0.8)
    cv.mapping.update()
    cv.inputs["Color"].default_value = (0.5, 0.5, 0.5, 1)
    link(inv.outputs["Color"], cv.inputs[0])
    link(cv.outputs[0], mix.inputs[i + 1])
    curves.append(cv)
points = [(x, y) for y in (6, 14) for x in (3, 10, 16)]
with TemporaryDirectory() as folder:
    base = probe(*points)
    scene.frame_set(47)
    repeat = probe(*points)
    for cv in curves:
        tree.links.remove(cv.inputs[0].links[0])
        cv.inputs[0].default_value = 1
    leak = probe(*points)
print("Gated", base, "ungated", leak)


def close(a, b):
    return max(abs(x - y) for x, y in zip(a, b)) < 0.001


assert all(close(a, b) for a, b in zip(base, repeat))
assert all(close(w, (0.5, 0.5, 0.5, 1)) for w in base[:3])
assert all(close(w, c) and close(c, b) for w, c, b in zip(leak[:3], leak[3:], base[3:]))
assert all(close((r + g, b, a), (1.3, 0.5, 1)) for r, g, b, a in base[3:])
assert max(p[0] for p in base[3:]) - min(p[0] for p in base[3:]) > 0.005
print(
    "PASS: Three shared-material objects vary above the mask and stay neutral below it across two frames. Ungated curves leak into all three lower regions."
)
