# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare slope channels and shader endpoint polarity using linear emission."""

from math import cos, radians, sin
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
mat = bpy.data.materials.new("Inclination")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
geo = new("ShaderNodeNewGeometry")
normal = geo.outputs["Normal"]
offset = new("ShaderNodeCombineXYZ")
scalar = new("ShaderNodeMath")
scalar.operation = "ADD"
vector = new("ShaderNodeVectorMath")
vector.operation = "ADD"
for op in (scalar, vector):
    link(normal, op.inputs[0])
    link(offset.outputs[0], op.inputs[1])
out = new("ShaderNodeOutputMaterial")
color = new("ShaderNodeCombineXYZ")
em = new("ShaderNodeEmission")
for idx, socket in enumerate((normal, scalar.outputs[0], vector.outputs["Vector"])):
    xyz = new("ShaderNodeSeparateXYZ")
    link(socket, xyz.inputs[0])
    link(xyz.outputs["Z"], color.inputs[idx])
link(color.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs["Surface"])


def check(label, expected):
    path = Path(folder) / ("probe_%s.exr" % label)
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    i = 4 * (10 * 20 + 10)
    values = list(image.pixels[i : i + 4])
    bpy.data.images.remove(image)
    print(label, *(round(c, 6) for c in values), flush=True)
    assert max(abs(x - y) for x, y in zip(values, (*expected, 1))) < 3e-5, (label, expected, values)
    return values


with TemporaryDirectory() as folder:
    for tilt in (-30, 0, 30):
        a = radians(tilt)
        card.rotation_euler.y = a
        for component in (-1, 0, 1, 2):
            for j in range(3):
                offset.inputs[j].default_value = 0.3 if j == component else 0.0
            mean = (cos(a) + sin(a) + (0.3 if component >= 0 else 0.0)) / 3
            check(
                "slope_%d_%d" % (tilt, component),
                (cos(a), mean, cos(a) + (0.3 if component == 2 else 0.0)),
            )
    card.rotation_euler.y = 0.0
    mix = new("ShaderNodeMixShader")
    for i, rgba in enumerate(((1.0, 0.0, 0.0, 1.0), (0.0, 0.0, 1.0, 1.0))):
        m = new("ShaderNodeEmission")
        m.inputs["Color"].default_value = rgba
        link(m.outputs[0], mix.inputs[i + 1])
    link(mix.outputs[0], out.inputs["Surface"])
    for f in (0.0, 0.25, 0.5, 0.75, 1.0):
        mix.inputs[0].default_value = f
        check("mix_%d" % int(100 * f), (1 - f, 0.0, f))

print("PASS: scalar conversion lost the axis and the white factor selected the second shader")
