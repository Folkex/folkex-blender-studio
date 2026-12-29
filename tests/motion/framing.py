# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate lens framing, viewpoint and image shift using projected measures only."""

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
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene
r = scene.render
r.resolution_x, r.resolution_y = 1920, 1080
r.pixel_aspect_x, r.pixel_aspect_y = 1, 1
data = bpy.data.cameras.new("Optics")
cam = bpy.data.objects.new("Survey", data)
scene.collection.objects.link(cam)
scene.camera = cam
data.sensor_fit = "HORIZONTAL"
data.sensor_width = 36


def spans(lens, offset, shift=0):
    data.lens = lens
    data.shift_x = shift
    cam.location.z = offset
    bpy.context.view_layer.update()
    pairs = []
    for z in (-4, -12):
        l, c, h = [world_to_camera_view(scene, cam, Vector((x, 0, z))) for x in (-0.25, 0, 0.25)]
        assert 0 < l.x < h.x < 1 and abs(c.x - (0.5 - shift)) < 1e-6
        pairs.append(h.x - l.x)
    return pairs


def check(measured, expected):
    print(measured, expected)
    assert len(measured) == len(expected) and all(abs(x - y) < 1e-6 for x, y in zip(measured, expected))


p = spans(36, 0)
q = spans(72, 0)
d = spans(72, 4)
check(p, [1 / 8, 1 / 24])
check(q, [1 / 4, 1 / 12])
check(d, [1 / 8, 1 / 16])
check([a / b for a, b in (p, q, d)], [3, 3, 2])
check(spans(72, 4, 0.15), d)
data.sensor_width = 72
check(spans(72, 0), p)
data.type = "ORTHO"
data.ortho_scale = 4
check(spans(36, 0), [1 / 8, 1 / 8])
check(spans(36, 4), [1 / 8, 1 / 8])
data.ortho_scale = 8
check(spans(36, 4), [1 / 16, 1 / 16])
print("PASS: camera framing and viewpoint")
