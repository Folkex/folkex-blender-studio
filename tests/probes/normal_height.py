# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check whether a BSDF normal changes actual surface height or a separate coverage signal."""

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


scene.cycles.max_bounces = 0
sub = card.modifiers.new("Refine", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sub.render_levels = 3
bpy.ops.object.light_add(type="SUN", rotation=(0, 0.65, 0))
sun = bpy.context.object
sun.data.angle = 0.0
disp = new("ShaderNodeDisplacement")
disp.inputs["Midlevel"].default_value = 0.0
disp.inputs["Scale"].default_value = 1.0
link(disp.outputs[0], out.inputs["Displacement"])
bsdf = new("ShaderNodeBsdfPrincipled")
bsdf.inputs["Base Color"].default_value = (1.0, 1.0, 1.0, 1.0)
bsdf.inputs["Specular IOR Level"].default_value = 0.0
link(bsdf.outputs[0], out.inputs["Surface"])
normal = new("ShaderNodeNormalMap")
link(normal.outputs[0], bsdf.inputs["Normal"])
axis = new("ShaderNodeNormal")
axis.outputs["Normal"].default_value = (0.6, 0.0, 0.8)
link(new("ShaderNodeTexCoord").outputs["Normal"], axis.inputs[0])
rgb = new("ShaderNodeCombineXYZ")
for idx, plug, channel in [
    (0, new("ShaderNodeNewGeometry").outputs["Position"], "Z"),
    (1, normal.outputs[0], "X"),
]:
    sep = new("ShaderNodeSeparateXYZ")
    link(plug, sep.inputs[0])
    link(sep.outputs[channel], rgb.inputs[idx])
link(axis.outputs["Dot"], rgb.inputs[2])
link(rgb.outputs[0], bsdf.inputs["Emission Color"])

with TemporaryDirectory() as folder:
    for adaptive in (False, True):
        sub.use_adaptive_subdivision = adaptive
        for mode in ("BUMP", "DISPLACEMENT", "BOTH"):
            mat.displacement_method = mode
            for space in ("TANGENT", "OBJECT"):
                normal.space = space
                light = []
                for x, z in [(0.0, 1.0), (0.6, 0.8)]:
                    normal.inputs["Color"].default_value = ((x + 1) / 2, 0.5, (z + 1) / 2, 1.0)
                    sun.data.energy = 0.0
                    bsdf.inputs["Emission Strength"].default_value = 1.0
                    for height in (0.1, 0.35):
                        disp.inputs["Height"].default_value = height
                        got = probe((8, 8), (10, 10), (12, 12))
                        expected = (0.0 if mode == "BUMP" else height, x, 0.8, 1.0)
                        print(
                            "position, normal X, coverage and alpha", adaptive, mode, space, got[1]
                        )
                        assert all(
                            max(abs(v - w) for v, w in zip(p, expected)) < 3e-5 for p in got
                        ), (got, expected)
                    sun.data.energy = 3.0
                    bsdf.inputs["Emission Strength"].default_value = 0.0
                    (lit,) = probe((10, 10))
                    light.append(lit[0])
                print("radiance", adaptive, mode, space, light)
                assert light[1] > light[0] + 0.05 and light[0] > 0.0
print("PASS: the BSDF normal changes light response independently of position and coverage")
