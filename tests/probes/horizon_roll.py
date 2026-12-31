# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Fit a horizon from two projected ground axes and cross-check eye level."""

from math import radians, tan

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Euler, Matrix, Vector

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
r = scene.render
r.resolution_x, r.resolution_y = 1920, 1080
r.resolution_percentage = 100
r.pixel_aspect_x = r.pixel_aspect_y = 1
aspect = r.resolution_x / r.resolution_y
bpy.ops.object.camera_add(location=(0, -8, 2))
cam = scene.camera = bpy.context.object
cam.data.lens = 35
cam.data.sensor_fit = "HORIZONTAL"
cam.data.sensor_width = 36


def cross(a, b):
    return tuple(a[i - 2] * b[i - 1] - a[i - 1] * b[i - 2] for i in range(3))


def project(x, y, z=0):
    u, v, depth = world_to_camera_view(scene, cam, Vector((x, y, z)))
    assert depth > 0
    return (u, v, 1.0)


def measure(height, pitch=90, roll=0, shift=0):
    cam.location.z = height
    cam.data.shift_y = shift
    rotation = Euler((radians(pitch), 0, radians(28))).to_matrix()
    cam.rotation_euler = (rotation @ Matrix.Rotation(radians(roll), 3, "Z")).to_euler()
    bpy.context.view_layer.update()
    a, b, c, d = (project(x, y) for x, y in ((-5, 0), (2, 0), (-5, 9), (2, 9)))
    vx = cross(cross(a, b), cross(c, d))
    vy = cross(cross(a, c), cross(b, d))
    assert min(abs(vx[2]), abs(vy[2])) > 1e-6
    h = cross(vx, vy)
    slope = -h[0] / h[1]
    intercept = -h[2] / h[1]
    for x, y in ((-4, 0), (1, 7), (5, 30)):
        u, v, _ = project(x, y, height)
        assert abs(v - (slope * u + intercept)) < 1e-5
    mid = slope * 0.5 + intercept
    print(
        "height/pitch/roll/shift",
        height,
        pitch,
        roll,
        shift,
        "VP x",
        vx[0] / vx[2],
        vy[0] / vy[2],
        "center y",
        mid,
        "slope in pixels",
        slope / aspect,
        "ground y",
        a[1],
    )
    return mid, slope / aspect, a[1], vx[0] / vx[2], vy[0] / vy[2]


low, level, near, left, right = measure(2)
high, _, far, l2, r2 = measure(4)
assert max(abs(low - 0.5), abs(high - low), abs(level), abs(left - l2), abs(right - r2)) < 1e-5
assert left < 0 and right > 1 and near > far + 0.2
shifted = measure(2, shift=0.11)[0]
assert abs(shifted - low + 0.11 * aspect) < 1e-5
tilted = measure(2, pitch=78)[0]
assert abs(tilted - low - 35 / 36 * aspect * tan(radians(12))) < 1e-5
rolled, slope, *_ = measure(2, pitch=78, roll=12)
assert abs(slope + tan(radians(12))) < 1e-5
print("PASS: solve two ground directions and validate independent eye-level points")
