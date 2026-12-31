# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure exposure length and temporal alignment on a uniformly moving card."""

import math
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
scene.cycles.samples = 2048
scene.cycles.use_denoising = False
scene.render.resolution_x = 128
scene.render.resolution_y = 32
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = False
scene.cycles.use_adaptive_sampling = False
scene.cycles.max_bounces = 0
scene.world = None
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 4
bpy.ops.mesh.primitive_plane_add(size=1)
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
emission = new("ShaderNodeEmission")
link(emission.outputs[0], out.inputs["Surface"])


card.scale = (0.125, 0.5, 1)
for f in (8, 12):
    card.location.x = f - 10
    card.keyframe_insert("location", index=0, frame=f)
ad = card.animation_data
bag = ad.action.layers[0].strips[0].channelbag(ad.action_slot)
(fc,) = bag.fcurves
for key in fc.keyframe_points:
    key.interpolation = "LINEAR"
scene.render.fps = 30
scene.frame_set(10)


def measure(shutter, position="CENTER"):
    r = scene.render
    r.use_motion_blur = shutter > 0
    r.motion_blur_shutter = shutter
    r.motion_blur_position = position
    bpy.ops.render.render()
    path = Path(folder) / "exposure.exr"
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    img = bpy.data.images.load(str(path), check_existing=False)
    pixels = np.empty(128 * 32 * 4, dtype=np.float32)
    img.pixels.foreach_get(pixels)
    bpy.data.images.remove(img)
    w = pixels.reshape(32, 128, 4)[:, :, 0].astype(float).sum(axis=0)
    total = w.sum()
    assert np.isfinite(w).all() and abs(total - 64) < 1
    w /= total
    x = np.arange(128) + 0.5 - 64
    mean = (x * w).sum()
    variance = (w * (x - mean) ** 2).sum()
    print(
        "shutter",
        shutter,
        position,
        "offset",
        round(float(mean), 4),
        "variance",
        round(float(variance), 4),
        "total",
        round(float(total), 4),
        flush=True,
    )
    return mean, variance


with TemporaryDirectory() as folder:
    center, base = measure(0)
    assert abs(center) < 0.03
    for duration, position, expected in [
        (0.5, "CENTER", 0),
        (0.5, "START", 8),
        (0.5, "END", -8),
        (0.75, "CENTER", 0),
        (1.0, "CENTER", 0),
    ]:
        mean, variance = measure(duration, position)
        assert abs(mean - center - expected) < 0.14
        # A flat shutter moving at 32 pixels per frame adds a uniform kernel.
        length = math.sqrt((variance - base) * 12)
        print("inferred travel", round(length, 4), flush=True)
        assert abs(length - duration * 32) < 0.4
print("PASS: distinguish exposure width from placement in time")
