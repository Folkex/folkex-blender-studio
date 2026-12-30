# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check projection and parallax of a layer scaled about the camera."""

from math import radians

import bpy
from bpy_extras.object_utils import world_to_camera_view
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
scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
bpy.ops.object.camera_add(location=(2, -3, 1), rotation=(radians(76), 0, radians(-30)))
cam = scene.camera = bpy.context.object
cam.data.lens = 36
cam.data.sensor_width = 36
cam.data.sensor_fit = "HORIZONTAL"
cam.data.clip_start = 0.1
cam.data.clip_end = 200
eye = cam.matrix_world.copy()
start = eye.translation.copy()
right = eye.to_3x3() @ Vector((1, 0, 0))
bpy.ops.mesh.primitive_cube_add(size=2)
near = bpy.context.object
near.matrix_world = eye @ Matrix.Translation((1, -0.25, -12))
far = near.copy()
scene.collection.objects.link(far)
far.matrix_world = eye @ Matrix.Translation((-1, 0.25, -120))
initial = near.matrix_world.copy()
pivot = Matrix.Translation(start) @ Matrix.Scale(0.25, 4) @ Matrix.Translation(-start)


def project(obj):
    bpy.context.view_layer.update()
    positions = [obj.matrix_world.translation]
    positions.extend(obj.matrix_world @ vertex.co for vertex in obj.data.vertices)
    points = [world_to_camera_view(scene, cam, p) for p in positions]
    assert all(0 < u < 1 and 0 < v < 1 and 0.1 < z < 200 for u, v, z in points)
    return [(1920 * u, 1080 * v, z) for u, v, z in points]


def move_and_measure(obj):
    cam.location = start
    reference = project(obj)
    cam.location = start + right * 0.25
    moved = project(obj)
    cam.location = start
    for (x, y, z), (u, v, depth) in zip(reference, moved):
        assert abs(x - u - 480 / z) < 0.002 and abs(y - v) < 0.002 and abs(z - depth) < 0.001
    return reference, reference[0][0] - moved[0][0]


a, before = move_and_measure(near)
near.matrix_world = pivot @ initial
b, after = move_and_measure(near)
_, background = move_and_measure(far)
err = max(abs(x - y) for p, q in zip(a, b) for x, y in zip(p[:2], q[:2]))
assert err < 0.002 and all(abs(q[2] - p[2] / 4) < 1.0e-4 for p, q in zip(a, b))
print("Frame difference in pixels", err, "lateral motion in pixels", before, after, background)
assert abs(before - 40) < 0.002 and abs(after - 160) < 0.002 and abs(background - 4) < 0.002
# Same size change about the mesh origin does not preserve the first view.
near.matrix_world = initial @ Matrix.Scale(0.25, 4)
c = project(near)
assert max(abs(p[0] - q[0]) for p, q in zip(a, c)) > 80
print("PASS: camera pivot held the first framing and quadrupled near parallax")
