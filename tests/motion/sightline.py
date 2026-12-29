# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check projected samples and opaque blockers with two camera ray models."""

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

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.resolution_x = scene.render.resolution_y = 800
camera = bpy.data.cameras.new("View")
camera.lens = camera.sensor_width = 36
camera.ortho_scale = 4
cam = bpy.data.objects.new("Survey", camera)
scene.collection.objects.link(cam)
scene.camera = cam


def panel(label, w, depth):
    mesh = bpy.data.meshes.new(label)
    mesh.from_pydata([(-w, -1, 0), (w, -1, 0), (w, 1, 0), (-w, 1, 0)], [], [(0, 1, 2, 3)])
    mesh.update()
    ob = bpy.data.objects.new(label, mesh)
    scene.collection.objects.link(ob)
    ob.location.z = -depth
    return ob


subject = panel("Subject", 1, 6)
screen = panel("Screen", 0.55, 3)
points = [Vector((x / 5, y / 5, -6)) for x in range(-4, 5, 2) for y in (-2, 0, 2)]
for kind, expected in [("PERSP", (15, 6, 0)), ("ORTHO", (9, 6, 0))]:
    camera.type = kind
    for offset, wanted in zip((0, 0.7, 2), expected):
        screen.location.x = offset
        bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get()
        blocked = 0
        for p in points:
            uv = world_to_camera_view(scene, cam, p)
            assert 0 < uv.x < 1 and 0 < uv.y < 1 and camera.clip_start < uv.z < camera.clip_end
            # The camera is at the origin and looks along negative Z.
            origin = Vector((p.x, p.y, 0)) if kind == "ORTHO" else Vector()
            delta = p - origin
            hit, loc, _, _, ob, _ = scene.ray_cast(
                dg, origin, delta.normalized(), distance=delta.length + 0.0001
            )
            screen_x = p.x if kind == "ORTHO" else p.x * 0.5
            front = abs(screen_x - offset) < 0.55
            assert hit and ob == (screen if front else subject)
            assert abs(loc.z - (-3 if front else -6)) < 1e-5
            blocked += int(ob == screen)
        print(kind, offset, len(points), blocked)
        assert blocked == wanted
print("PASS: sight line and camera model")
