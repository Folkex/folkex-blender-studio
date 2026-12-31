# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Keep camera binding, side of the action and screen order separate."""

import math

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Quaternion, Vector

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
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
a, b = Vector((-1, 0, 1.6)), Vector((1, 0, 1.6))
center = a.lerp(b, 0.5)


def view(name, x, y, roll=0):
    camera = bpy.data.objects.new(name, bpy.data.cameras.new(name))
    scene.collection.objects.link(camera)
    camera.location = (x, y, 1.6)
    camera.data.lens = 36
    aim = (center - camera.location).to_track_quat("-Z", "Y")
    camera.rotation_mode = "QUATERNION"
    camera.rotation_quaternion = aim @ Quaternion((0, 0, 1), roll)
    return camera


wide = view("Opening", 0, -4)
cues = [
    (1, wide, -1, 1),
    (10, view("Offset", -2, -3), -1, 1),
    (20, view("Neutral", 4, 0), 0, 0),
    (30, view("Reverse", 0, 4), 1, -1),
    (40, view("Roll", 0, -4, math.pi), -1, -1),
    (50, wide, -1, 1),
]
scene.camera = wide
for index, (start, cam, _, _) in enumerate(cues):
    scene.timeline_markers.new(f"Note {90 + index}", frame=start).camera = cam
scene.timeline_markers.new("Reverse", frame=15)


def sign(value):
    return 0 if abs(value) < 1e-5 else (1 if value > 0 else -1)


def check(frame):
    scene.frame_set(frame)
    _, expected, side, order = max(row for row in cues if row[0] <= frame)
    assert scene.camera == expected, (frame, scene.camera.name)
    graph = bpy.context.evaluated_depsgraph_get()
    camera = scene.camera.evaluated_get(graph)
    signed = (b - a).cross(camera.matrix_world.translation - a).z
    ua, ub = [world_to_camera_view(scene, camera, point) for point in (a, b)]
    assert all(0 < uv.x < 1 and 0 < uv.y < 1 and uv.z > 0 for uv in (ua, ub))
    assert (sign(signed), sign(ub.x - ua.x)) == (side, order), (frame, signed, ua, ub)
    if frame in (1, 10, 15, 20, 30, 40, 50):
        print(frame, camera.name, round(signed, 4), round(ub.x - ua.x, 5))


for frame in [*range(1, 52), 49, 19, 50, 9, 15, 30, 10, 29, 39, 40, 20, 1]:
    check(frame)
print("PASS: check camera bindings against projected order and axis side")
