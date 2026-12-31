# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a directional material before and after baking object tilt into mesh coordinates."""

from math import cos, radians
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
from mathutils import Matrix, Vector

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
mat = bpy.data.materials.new("Slope comparison")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
emission = new("ShaderNodeEmission")
merge = new("ShaderNodeCombineXYZ")
link(merge.outputs[0], emission.inputs[0])
link(emission.outputs[0], new("ShaderNodeOutputMaterial").inputs["Surface"])
geometry = new("ShaderNodeNewGeometry")
coords = new("ShaderNodeTexCoord")
direct = []
for i, node in enumerate((coords, geometry)):
    split = new("ShaderNodeSeparateColor")
    split.mode = "RGB"
    link(node.outputs["Normal"], split.inputs[0])
    ramp = new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.494
    ramp.color_ramp.elements[1].position = 1.0
    link(split.outputs["Blue"], ramp.inputs[0])
    blend = new("ShaderNodeMix")
    blend.data_type = "RGBA"
    blend.inputs[6].default_value = (0.1, 0.1, 0.1, 1.0)
    blend.inputs[7].default_value = (0.9, 0.9, 0.9, 1.0)
    link(ramp.outputs["Color"], blend.inputs[0])
    link(blend.outputs[2], merge.inputs[i])
    direct.append(split.outputs["Blue"])
encode = new("ShaderNodeMath")
encode.operation = "MULTIPLY_ADD"
encode.inputs[1].default_value = encode.inputs[2].default_value = 0.5
link(direct[1], encode.inputs[0])
link(encode.outputs[0], merge.inputs[2])


def swatch(z):
    return 0.1 + 0.8 * min(1.0, max(0.0, (z - 0.494) / 0.506))


flat = [v.co.copy() for v in card.data.vertices]
with TemporaryDirectory() as folder:
    path = Path(folder) / "pixel.exr"
    for tilt in (0, 45, 60, 80, 120):
        a = radians(tilt)
        rotate = Matrix.Rotation(a, 3, "Y")
        cam.rotation_euler.y = a
        cam.location = rotate @ Vector((0, 0, 4))
        for applied in (False, True):
            for v, start in zip(card.data.vertices, flat):
                v.co = rotate @ start if applied else start
            card.data.update()
            card.rotation_euler.y = 0 if applied else a
            bpy.context.view_layer.update()
            assert all(
                (card.matrix_world @ v.co - rotate @ p).length < 1e-5
                for v, p in zip(card.data.vertices, flat)
            )
            assert bpy.ops.render.render() == {"FINISHED"}
            bpy.data.images["Render Result"].save_render(str(path), scene=scene)
            image = bpy.data.images.load(str(path), check_existing=False)
            i = 4 * (10 * 20 + 10)
            rgb = list(image.pixels[i : i + 4])
            bpy.data.images.remove(image)
            target = [swatch(cos(a)) if applied else 0.9, swatch(cos(a)), 0.5 * cos(a) + 0.5, 1.0]
            print("angle", tilt, "baked", applied, "observed", rgb, "reference", target)
            assert max(abs(v - e) for v, e in zip(rgb, target)) < 0.002, (
                tilt,
                applied,
                rgb,
                target,
            )
print("PASS: applying tilt changed the local ramp while the world ramp held")
