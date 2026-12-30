# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Track individual samples of a cellular cloud field and its local cutoff in Cycles."""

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


cam.data.ortho_scale = 1.8
local = new("ShaderNodeTexCoord")
world = new("ShaderNodeNewGeometry")
billow = new("ShaderNodeTexVoronoi")
billow.feature = "F1"
billow.voronoi_dimensions = "3D"
billow.inputs["Scale"].default_value = 2.8
edge = new("ShaderNodeTexGradient")
edge.gradient_type = "SPHERICAL"
link(local.outputs["Object"], edge.inputs["Vector"])
combine = new("ShaderNodeCombineXYZ")
link(edge.outputs["Factor"], combine.inputs[1])
link(billow.outputs["Distance"], combine.inputs[0])
product = new("ShaderNodeMath")
product.operation = "MULTIPLY"
link(edge.outputs["Factor"], product.inputs[0])
link(billow.outputs["Distance"], product.inputs[1])
link(product.outputs[0], combine.inputs[2])
em = new("ShaderNodeEmission")
link(combine.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs[0])
points = [(x, y) for x in range(1, 19, 2) for y in range(1, 19, 2)]


def sample(offset, source):
    card.location.x = cam.location.x = offset
    link(source, billow.inputs["Vector"])
    values = probe(*points)
    for field, mask, mixed, alpha in values:
        assert abs(mixed - field * mask) < 1e-5 and alpha > 0.999
    return values


with TemporaryDirectory() as folder:
    local_space = local.outputs["Object"]
    world_space = world.outputs["Position"]
    base = sample(0, local_space)
    assert (
        max(abs(a - b) for p, q in zip(base, sample(0, world_space)) for a, b in zip(p, q)) < 1.0e-5
    )
    for dx in (0.375, 1.125, -2.0):
        for source, locked in ((local_space, True), (world_space, False)):
            probe_values = sample(dx, source)
            errors = [[abs(a - b) for a, b in zip(p, q)] for p, q in zip(base, probe_values)]
            changes = sum(e[0] > 0.01 for e in errors)
            print("track", source.name, dx, changes, [round(max(col), 6) for col in zip(*errors)])
            assert max(e[1] for e in errors) < 1.0e-5
            if locked:
                assert max(max(e) for e in errors) < 1.0e-5
            else:
                assert changes >= 65 and max(e[2] for e in errors) > 0.05
print("PASS: Translation of world and object fields")
