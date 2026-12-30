# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Read true Cycles surface height from an emission pass, including the neutral plane."""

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


disp = new("ShaderNodeDisplacement")
disp.space = "OBJECT"
mul = new("ShaderNodeMath")
mul.operation = "MULTIPLY"
link(mul.outputs[0], disp.inputs["Height"])
link(disp.outputs[0], out.inputs["Displacement"])
geo = new("ShaderNodeNewGeometry")
split = new("ShaderNodeSeparateXYZ")
link(geo.outputs["Position"], split.inputs[0])
bias = new("ShaderNodeMath")
bias.operation = "ADD"
bias.inputs[1].default_value = 10
link(split.outputs["Z"], bias.inputs[0])
em = new("ShaderNodeEmission")
link(bias.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs[0])
cam.location.z = 25
sub = card.modifiers.new("Control", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sub.render_levels = 2
with TemporaryDirectory() as folder:
    for mode, gain, scale, adaptive in [
        ("BUMP", 10, 1, False),
        ("DISPLACEMENT", 10, 1, False),
        ("DISPLACEMENT", 1, 10, False),
        ("DISPLACEMENT", 1, 1, False),
        ("DISPLACEMENT", 10, 1, True),
        ("DISPLACEMENT", 1, 10, True),
    ]:
        sub.use_adaptive_subdivision = adaptive
        mat.displacement_method = mode
        mul.inputs[1].default_value = gain
        disp.inputs["Midlevel"].default_value = 0.5
        disp.inputs["Scale"].default_value = scale
        levels = []
        for value in (0.0, 0.25, 0.5, 0.75, 1.0):
            mul.inputs[0].default_value = value
            center, corner = probe((10, 10), (0, 0))
            height = 0.0 if mode == "BUMP" else (value * gain - 0.5) * scale
            assert max(abs(c - (height + 10)) for c in center[:3]) < 1.0e-4, (value, height, center)
            assert abs(center[3] - 1) < 1.0e-5 and abs(corner[3]) < 1.0e-5
            levels.append(round(center[0] - 10, 5))
        print("levels", mode, gain, scale, adaptive, levels)
print("PASS: Cycles height gain and neutral plane")
