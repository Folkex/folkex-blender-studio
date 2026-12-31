# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare the HSV shader controls with a luminance conversion on linear colors."""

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


emission = new("ShaderNodeEmission")
link(emission.outputs[0], out.inputs["Surface"])
hsv = new("ShaderNodeHueSaturation")
gray = new("ShaderNodeRGBToBW")
link(hsv.outputs[0], emission.inputs["Color"])
other = card.copy()
other.data = card.data.copy()
card.location.x = -1.05
other.location.x = 1.05
scene.collection.objects.link(other)
cam.data.ortho_scale = 4.5
m2 = mat.copy()
other.data.materials[0] = m2
nt = m2.node_tree
nt.links.new(nt.nodes[hsv.name].outputs[0], nt.nodes[gray.name].inputs[0])
nt.links.new(nt.nodes[gray.name].outputs[0], nt.nodes[emission.name].inputs["Color"])


def compare(label, hue=0.5, saturation=1, value=1, factor=1):
    for n in (hsv, nt.nodes[hsv.name]):
        n.inputs["Color"].default_value = (0.5, 0.125, 0.125, 1)
        for index, k in enumerate((hue, saturation, value, factor)):
            n.inputs[index].default_value = k
    bpy.context.view_layer.update()
    rgb, mono = probe((5, 10), (14, 10))
    assert min(rgb[3], mono[3]) > 0.999 and max(mono[:3]) - min(mono[:3]) < 1e-6
    print(label, rgb[:3], mono[0], flush=True)
    return rgb[:3], mono[0]


def close(a, b):
    return max(abs(i - j) for i, j in zip(a, b)) < 1e-5


with TemporaryDirectory() as folder:
    base, luma = compare("original")
    green, g = compare("rotate", hue=0.5 + 1 / 3)
    plain, gray_value = compare("remove chroma", saturation=0)
    light, _ = compare("scale", value=1.66)
    dark, _ = compare("dim", value=0.1)
    edge, _ = compare("bypass", hue=0.9, saturation=0, factor=0)
    assert close(base, (0.5, 0.125, 0.125)) and close(edge, base)
    assert close(green, (0.125, 0.5, 0.125))
    assert close(plain, (0.5,) * 3)
    assert close(light, [1.66 * c for c in base]) and close(dark, [0.1 * c for c in base])
    assert gray_value > g > luma and abs(max(base) - max(green)) < 1e-6
print("PASS: test HSV edits against a separate grayscale branch")
