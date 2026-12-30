# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a shading normal preview and the actual height on a tilted surface."""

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


mat.displacement_method = "DISPLACEMENT"
sub = card.modifiers.new("Refine", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sub.render_levels = 3


def pair(kind, one, two):
    n = new("ShaderNodeMath")
    n.operation = kind
    for i, x in enumerate((one, two)):
        if isinstance(x, (float, int)):
            n.inputs[i].default_value = x
        else:
            link(x, n.inputs[i])
    return n.outputs[0]


geo = new("ShaderNodeNewGeometry")
split = new("ShaderNodeSeparateXYZ")
link(geo.outputs["Position"], split.inputs[0])
coord = new("ShaderNodeTexCoord")
axis = new("ShaderNodeNormal")
link(coord.outputs["Normal"], axis.inputs["Normal"])
slope = new("ShaderNodeValue")
height = pair(
    "ADD",
    pair("MULTIPLY", slope.outputs[0], split.outputs["X"]),
    pair("MULTIPLY", axis.outputs["Dot"], 0.5),
)
disp = new("ShaderNodeDisplacement")
disp.space = "WORLD"
disp.inputs["Midlevel"].default_value = 0.0
disp.inputs["Scale"].default_value = 1.0
disp.inputs["Normal"].default_value = (0, 0, 1)
# Explicit connection fixes direction for both sloped and planar control meshes.
up = new("ShaderNodeCombineXYZ")
up.inputs["Z"].default_value = 1.0
link(up.outputs[0], disp.inputs["Normal"])
link(height, disp.inputs["Height"])
link(disp.outputs[0], out.inputs["Displacement"])
col = new("ShaderNodeCombineXYZ")
link(pair("ADD", split.outputs["Z"], 2.0), col.inputs[0])
link(pair("ADD", split.outputs["X"], 2.0), col.inputs[1])
link(axis.outputs["Dot"], col.inputs[2])
em = new("ShaderNodeEmission")
link(col.outputs[0], em.inputs[0])
link(em.outputs[0], out.inputs[0])
with TemporaryDirectory() as folder:
    for adaptive in (False, True):
        sub.use_adaptive_subdivision = adaptive
        for modeled in (False, True):
            for tilt in (-0.75, 0.75):
                for v in card.data.vertices:
                    v.co.z = tilt * v.co.x if modeled else 0.0
                card.data.update()
                slope.outputs[0].default_value = 0.0 if modeled else tilt
                for dx in (-0.6, 0.6):
                    axis.outputs["Normal"].default_value = (dx, 0, 0.8)
                    samples = probe((7, 10), (10, 10), (12, 10))
                    expected = 0.64 - 0.8 * tilt * dx
                    target = 0.5 * expected if modeled else 0.4
                    for r, g, b, a in samples:
                        observed = r - 2 - tilt * (g - 2)
                        assert abs(a - 1) < 1.0e-5 and abs(b - expected) < 2.0e-4
                        assert abs(observed - target) < 2.0e-4, (observed, target)
                    print(
                        "case",
                        adaptive,
                        modeled,
                        tilt,
                        dx,
                        [
                            (round(r - 2 - tilt * (g - 2), 5), round(b, 5), round(a, 5))
                            for r, g, b, a in samples
                        ],
                        expected,
                    )
print("PASS: Normal preview and displacement evaluation stage")
