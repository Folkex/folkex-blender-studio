# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare direct gray-as-RGB normals to gradients on an unrotated card."""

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


tex = new("ShaderNodeTexCoord")
noise = new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 3.0
noise.inputs["Detail"].default_value = 1.0
link(tex.outputs["Generated"], noise.inputs["Vector"])
normal = new("ShaderNodeNormalMap")
normal.space = "OBJECT"
normal.inputs["Strength"].default_value = 0.05
link(noise.outputs[0], normal.inputs["Color"])
bump = new("ShaderNodeBump")
bump.inputs["Strength"].default_value = 0.05
bump.inputs["Distance"].default_value = 0.5
link(noise.outputs[0], bump.inputs["Height"])
vector = new("ShaderNodeVectorMath")
vector.operation = "ADD"
vector.inputs[1].default_value = (1, 1, 1)
emit = new("ShaderNodeEmission")
link(vector.outputs[0], emit.inputs[0])
link(emit.outputs[0], out.inputs["Surface"])
points = [(x, y) for y in range(5, 15) for x in range(5, 15)]
with TemporaryDirectory() as folder:
    for node in (normal, bump):
        link(node.outputs["Normal"], vector.inputs[0])
        data = probe(*points)
        assert all(p[3] == 1 for p in data)
        values = [(x - 1, y - 1, z - 1) for x, y, z, _ in data]
        d = max(abs(x - y) for x, y, _ in values)
        n = len(set(tuple(round(i, 5) for i in xyz) for xyz in values))
        print(node.name, d, n, min(values), max(values))
        if node == normal:
            assert n == 2 and d < 1.0e-5 and min(values)[0] < 0 < max(values)[0]
        else:
            assert d > 0.005 and n > 50
print("PASS: scalar object-space color locks the two lateral normal components together")
