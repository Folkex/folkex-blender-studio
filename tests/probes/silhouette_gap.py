# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""A clear first and last frame can hide a tangent in a camera move."""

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
scene = bpy.context.scene
render = scene.render
render.pixel_aspect_x = render.pixel_aspect_y = 1
render.resolution_percentage = 100
bpy.ops.object.camera_add(location=(0, 0, 10))
cam = scene.camera = bpy.context.object
cam.data.lens = 50
cam.data.sensor_width = 36
cam.data.sensor_fit = "HORIZONTAL"


def card(name, start, end, depth):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(
        [(start, -1, depth), (end, -1, depth), (end, 1, depth), (start, 1, depth)],
        [],
        [(0, 1, 2, 3)],
    )
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    return obj


near = card("Near edge", -0.8, 0.8, 0)
far = card("Far edge", 1.8, 3.8, -10)
for frame, x in [(1, 0), (13, -0.4), (25, 0)]:
    cam.location.x = x
    cam.keyframe_insert(data_path="location", index=0, frame=frame)
ad = cam.animation_data
channel = ad.action.layers[0].strips[0].channelbag(ad.action_slot).fcurves[0]
for key in channel.keyframe_points:
    key.interpolation = "LINEAR"
channel.update()


def box(obj):
    pts = [world_to_camera_view(scene, cam, obj.matrix_world @ v.co) for v in obj.data.vertices]
    assert all(0 < p.x < 1 and 0 < p.y < 1 and p.z > 0 for p in pts)
    return (
        min(p.x for p in pts),
        max(p.x for p in pts),
        min(p.y for p in pts),
        max(p.y for p in pts),
    )


def measure(w, offset):
    render.resolution_x, render.resolution_y = w, w * 9 // 16
    far.location.x = offset
    result = {}
    for f in range(1, 26):
        scene.frame_set(f)
        a, b = box(near), box(far)
        assert max(a[2], b[2]) < min(a[3], b[3])
        assert a[0] < b[0] and a[1] < b[1]
        result[f] = w * (b[0] - a[1])
        expected = w * (0.2 + offset - min(f - 1, 25 - f) / 30) / 14.4
        assert abs(expected - result[f]) < 0.001
    print(w, offset, "gaps", [round(result[i], 4) for i in (1, 7, 13, 19, 25)])
    return result


for width in (1920, 640):
    raw = measure(width, 0)
    assert raw[1] > 8 and raw[25] > 8
    assert [i for i, g in raw.items() if abs(g) < 0.001] == [7, 19]
    assert [i for i, g in raw.items() if g < -0.001] == list(range(8, 19))
    adjusted = measure(width, 0.4)
    assert min(adjusted.values()) > 8
    if width == 1920:
        assert min(adjusted.values()) > 12
    else:
        assert min(adjusted.values()) < 12
print("PASS: trace signed silhouette gaps through a moving camera at two sizes")
