# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure signed wave mixing in a linear Cycles render using an offset for negative channels."""

from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
import numpy as np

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


src = [(-2.0, 0.5, 2.25), (0.5, 1.5, -1.0), (1.5, -2.0, 0.75)]


def mix(a, b):
    node = new("ShaderNodeMix")
    node.data_type = "RGBA"
    node.blend_type = "MIX"
    node.clamp_factor = True
    node.clamp_result = False
    entries = [s for s in node.inputs if s.enabled and s.name in ("A", "B")]
    for v, slot in zip((a, b), entries):
        if isinstance(v, tuple):
            c = new("ShaderNodeCombineXYZ")
            for s, x in zip(c.inputs, v):
                s.default_value = x
            link(c.outputs[0], slot)
        else:
            link(v, slot)
    return node, next(s for s in node.outputs if s.enabled)


first, pair = mix(src[0], src[1])
second, signal = mix(pair, src[2])
gain = new("ShaderNodeVectorMath")
gain.operation = "SCALE"
link(signal, gain.inputs[0])
offset = new("ShaderNodeVectorMath")
offset.operation = "ADD"
link(gain.outputs[0], offset.inputs[0])
offset.inputs[1].default_value = (4, 4, 4)
emit = new("ShaderNodeEmission")
link(offset.outputs[0], emit.inputs["Color"])
link(emit.outputs[0], out.inputs["Surface"])


def check(m, n, g, clip=False):
    first.inputs[0].default_value = m
    second.inputs[0].default_value = n
    second.clamp_result = clip
    gain.inputs["Scale"].default_value = g
    (value,) = probe((10, 10))
    readback = np.array(value[:3]) - 4
    weights = np.array([(1 - m) * (1 - n), m * (1 - n), n])
    assert abs(weights.sum() - 1) < 1e-6
    target = weights @ np.array(src)
    requested = np.clip(target, 0, 1) if clip else target
    print(m, n, g, clip, readback, g * requested, flush=True)
    assert np.allclose(readback, g * requested, atol=2e-5)
    return readback


with TemporaryDirectory() as folder:
    for m, n in [(0, 0), (1, 0), (0, 1), (0.5, 0.5), (0.25, 0.125)]:
        check(m, n, 1)
    original = check(0.125, 0.125, 1)
    flat = check(0.125, 0.125, 0)
    quiet = check(0.125, 0.125, 0.3)
    lost = check(0.125, 0.125, 1, True)
    assert original.min() < 0 and original.max() > 1
    assert np.max(abs(flat)) < 1e-5 and np.allclose(quiet, original * 0.3, atol=1e-5)
    assert np.max(abs(lost - original)) > 1
print(
    "PASS: Two spatial mixes preserve signed vector weights with unclamped output and independent gain"
)
