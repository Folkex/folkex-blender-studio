# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish camera recomposition from cropping a delivery master."""

from math import sqrt

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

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
bpy.ops.object.camera_add(location=(0, 0, 10))
scene = bpy.context.scene
cam = scene.camera = bpy.context.object
cam.data.lens = 50
cam.data.sensor_fit = "AUTO"
cam.data.sensor_width = 36
cam.data.sensor_height = 24
r = scene.render
r.pixel_aspect_x = r.pixel_aspect_y = 1
r.resolution_percentage = 100
target = Vector((1.2, 0.675, 0))
edge = Vector((2.16, 0, 0))


def frame(w, h):
    r.resolution_x, r.resolution_y = w, h
    bpy.context.view_layer.update()
    pos = [world_to_camera_view(scene, cam, v) for v in (target, edge)]
    assert all(v.z > 0 for v in pos)
    result = tuple(float(v) for v in (pos[0].x, pos[0].y, pos[1].x))
    print(w, h, cam.data.sensor_fit, result)
    return result


master = frame(1920, 1080)
assert max(abs(x - y) for x, y in zip(master, (2 / 3, 2 / 3, 0.8))) < 1e-6
golden = (sqrt(5) - 1) / 2
assert 93 < (master[0] - golden) * 1920 < 94
for name in ("show_composition_thirds", "show_composition_golden", "show_composition_center"):
    setattr(cam.data, name, True)
    assert master == frame(1920, 1080)
    setattr(cam.data, name, False)
portrait = frame(1080, 1920)
crop = tuple((v - 0.5) * (16 / 9) ** 2 + 0.5 for v in (master[0], master[2]))
print("Central vertical crop at master height", crop)
assert crop[1] > crop[0] > 1
assert abs(portrait[0] - (0.5 + 1.2 / (7.2 * 9 / 16))) < 1e-6
assert abs(portrait[1] - 0.59375) < 1e-6 and portrait[2] > 1
cam.data.sensor_fit = "HORIZONTAL"
wide = frame(1080, 1920)
assert abs(wide[0] - master[0]) < 1e-6 and wide[1] < portrait[1] and wide[2] < 1
cam.data.sensor_fit = "AUTO"
cam.data.shift_x = (portrait[0] - 2 / 3) * (9 / 16)
cam.data.shift_y = portrait[1] - 2 / 3
framed = frame(1080, 1920)
assert abs(framed[0] - 2 / 3) < 1e-6 and abs(framed[1] - 2 / 3) < 1e-6 and framed[2] < 1
print("PASS: check framing after a crop or a sensor fit change")
