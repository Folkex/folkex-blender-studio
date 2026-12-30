# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure loss of outline detail under varying lens, distance and output size."""

import math

import bpy
from bpy_extras.object_utils import world_to_camera_view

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
s = bpy.context.scene
s.render.resolution_x = 1920
s.render.resolution_y = 1080
s.render.pixel_aspect_x = s.render.pixel_aspect_y = 1
bpy.ops.object.camera_add(location=(0, 0, 8))
cam = s.camera = bpy.context.object
cam.data.sensor_fit = "HORIZONTAL"
cam.data.sensor_width = 36
cam.data.ortho_scale = 8


def loop(n):
    bpy.ops.mesh.primitive_circle_add(vertices=n, radius=1, fill_type="NOTHING")
    return bpy.context.object


# Circle vertices are meters. Evaluate the midpoint of every coarse chord
# against the corresponding radial direction in a twice as dense loop.
objects = {n: loop(n) for n in (12, 24, 48, 96)}


def check(n, distance, lens, pct, perspective=True):
    cam.location.z = distance
    cam.data.type = "PERSP" if perspective else "ORTHO"
    cam.data.lens = lens
    s.render.resolution_percentage = pct
    bpy.context.view_layer.update()

    def pixels(obj):
        points = []
        for v in obj.data.vertices:
            c = world_to_camera_view(s, cam, obj.matrix_world @ v.co)
            assert 0 < c.x < 1 and 0 < c.y < 1 and c.z > 0
            points.append(complex(c.x * 1920, c.y * 1080) * pct / 100)
        return points

    lo, hi = pixels(objects[n]), pixels(objects[2 * n])
    errors = [abs(hi[2 * i + 1] - (lo[i] + lo[(i + 1) % n]) * 0.5) for i in range(n)]
    ideal = (1 - math.cos(math.pi / n)) * 1920 * pct / 100
    ideal *= lens / (36 * distance) if perspective else 1 / 8
    print(n, distance, lens, pct, perspective, round(max(errors), 4))
    assert max(abs(v - ideal) for v in errors) < 0.002
    return max(errors)


near = check(24, 8, 50, 100)
far = check(24, 32, 50, 100)
long = check(24, 32, 100, 100)
half = check(24, 8, 50, 50)
fine = check(48, 8, 50, 100)
coarse = check(12, 8, 50, 100)
assert coarse > near > half > 1 > fine > 0 and far < 1 < long
assert abs(near - 4 * far) < 0.003 and abs(near - 2 * half) < 0.003
assert abs(check(24, 8, 50, 100, False) - check(24, 32, 100, 100, False)) < 0.001
print(
    "PASS: Lens and delivery size can reverse the same outline decision. Orthographic projection is distance invariant."
)
