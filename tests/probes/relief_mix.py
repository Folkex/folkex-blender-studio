# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure two spatial height branches and a common neutral plane with Cycles."""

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


cam.location.z = 40
mat.displacement_method = "DISPLACEMENT"
sub = card.modifiers.new("Tessellate", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sub.render_levels = 6
sub.use_adaptive_subdivision = False
coords = new("ShaderNodeTexCoord")


def weighted_field(scale):
    cell = new("ShaderNodeTexVoronoi")
    cell.feature = "F1"
    cell.voronoi_dimensions = "2D"
    cell.inputs["Scale"].default_value = scale
    cell.inputs["Detail"].default_value = 0
    link(coords.outputs["Generated"], cell.inputs["Vector"])
    mul = new("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    link(cell.outputs["Distance"], mul.inputs[0])
    return mul


large, fine = weighted_field(2.75), weighted_field(6.25)
add = new("ShaderNodeMath")
add.operation = "ADD"
link(large.outputs[0], add.inputs[0])
link(fine.outputs[0], add.inputs[1])
disp = new("ShaderNodeDisplacement")
disp.space = "OBJECT"
disp.inputs["Midlevel"].default_value = 0.5
disp.inputs["Scale"].default_value = 4
link(add.outputs[0], disp.inputs["Height"])
link(disp.outputs[0], out.inputs["Displacement"])
geo = new("ShaderNodeNewGeometry")
split = new("ShaderNodeSeparateXYZ")
link(geo.outputs["Position"], split.inputs[0])
bias = new("ShaderNodeMath")
bias.operation = "ADD"
bias.inputs[1].default_value = 3
link(split.outputs["Z"], bias.inputs[0])
em = new("ShaderNodeEmission")
link(bias.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs[0])

points = [(x, y) for x in range(5, 15) for y in range(5, 15)]


def profile(a, b):
    large.inputs[1].default_value = a
    fine.inputs[1].default_value = b
    pixels = probe(*points)
    assert all(abs(p[3] - 1) < 1.0e-5 for p in pixels)
    zs = [p[0] - 3 for p in pixels]
    print("weights", a, b, "min mean max", min(zs), sum(zs) / len(zs), max(zs), flush=True)
    return zs


with TemporaryDirectory() as folder:
    a = profile(1, 0)
    b = profile(0, 1)
    branch = profile(0.5, 1)
    average = profile(0.5, 0.5)
    both = profile(1, 1)
    errors = []
    deltas = []
    for x, y, weighted, mean, total in zip(a, b, branch, average, both):
        # Each isolated surface has already paid the 2-unit neutral height.
        errors.extend((weighted - (0.5 * x + y + 1), mean - 0.5 * (x + y), total - (x + y + 2)))
        deltas.append(weighted - mean)
    worst = max(map(abs, errors))
    print(
        "max residual",
        worst,
        "branch minus average",
        min(deltas),
        sum(deltas) / len(deltas),
        max(deltas),
        flush=True,
    )
    assert worst < 0.002
    assert min(deltas) > 0.01 and max(deltas) - min(deltas) > 0.25
print("PASS: branch weighting and averaging produced distinct relief across the image")
