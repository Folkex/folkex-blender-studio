# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure aperture shape, rotation and squeeze from a defocused emitter."""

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
scene.cycles.samples = 256
scene.cycles.use_denoising = False
scene.render.resolution_x = scene.render.resolution_y = 160
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = False
scene.cycles.use_adaptive_sampling = False
scene.cycles.max_bounces = 0
scene.world = None
bpy.ops.object.camera_add(location=(0, 0, 0))
cam = scene.camera = bpy.context.object
cam.data.lens = 60
cam.data.sensor_width = 36
dof = cam.data.dof
dof.use_dof = True
dof.focus_distance = 0.25
dof.aperture_fstop = 1.6
bpy.ops.mesh.primitive_circle_add(
    vertices=64, radius=0.009, fill_type="NGON", location=(0, 0, -1.2)
)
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


def measure(blades, angle=0, ratio=1):
    dof.aperture_blades = blades
    dof.aperture_rotation = math.radians(angle)
    dof.aperture_ratio = ratio
    bpy.ops.render.render()
    path = Path(folder) / "glint.exr"
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    img = bpy.data.images.load(str(path), check_existing=False)
    pixels = np.empty(160 * 160 * 4, dtype=np.float32)
    img.pixels.foreach_get(pixels)
    bpy.data.images.remove(img)
    w = pixels.reshape(160, 160, 4)[:, :, 0].astype(float)
    assert np.isfinite(w).all() and w.sum() > 5
    w /= w.sum()
    y, x = np.indices(w.shape, dtype=float)
    x -= np.sum(w * x)
    y -= np.sum(w * y)
    sx, sy = (np.sqrt((w * u * u).sum()) for u in (x, y))
    # The sixth moment of a sixfold pattern changes sign on a 30 degree turn.
    z = x + 1j * y
    order = np.sum(w * z**6) / np.sum(w * abs(z) ** 6)
    print(
        blades,
        angle,
        ratio,
        "spreads",
        round(float(sx), 3),
        round(float(sy), 3),
        "sixfold",
        complex(round(order.real, 4), round(order.imag, 4)),
        flush=True,
    )
    return sx, sy, order


with TemporaryDirectory() as folder:
    x0, y0, c0 = measure(0)
    xa, ya, ca = measure(6)
    xb, yb, cb = measure(6, 30)
    xs, ys, cs = measure(0, ratio=2)
    assert abs(c0) < 0.045 and min(abs(ca), abs(cb)) > 0.085
    assert abs(ca + cb) < 0.065
    assert all(abs(x / y - 1) < 0.04 for x, y in [(x0, y0), (xa, ya), (xb, yb)])
    assert 1.86 < ys / xs < 2.1
    assert min(xa, xb) > 4
print("PASS: isolate six-blade rotation and vertical bokeh squeeze")
