# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test compensated perspective over time using a moving reference plane."""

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


scene = bpy.context.scene
scene.render.resolution_x = width = 1440
scene.render.resolution_y = 810
scene.render.resolution_percentage = 100


def add(label, data=None):
    o = bpy.data.objects.new(label, data)
    scene.collection.objects.link(o)
    return o


def key(o, field, t, value, i=-1):
    if i == -1:
        setattr(o, field, value)
    else:
        getattr(o, field)[i] = value
    o.keyframe_insert(data_path=field, frame=t, index=i)


def span(view, center):
    def u(offset):
        p = world_to_camera_view(scene, view, center + Vector((offset, 0, 0)))
        assert view.data.clip_start < p.z < view.data.clip_end
        assert 0 < p.x < 1 and 0 < p.y < 1
        return p.x * width

    return u(0.5) - u(-0.5)


cam = add("Dolly", bpy.data.cameras.new("Zoom"))
cam.data.sensor_fit = "HORIZONTAL"
cam.data.sensor_width = 36
cam.rotation_euler.x = 1.5707963267948966
actor = add("Moving plane")
for t, y, dy in [(1, -10, 0), (5, -8, -2), (9, -6, 0)]:
    key(cam, "location", t, y, 1)
    key(actor, "location", t, dy, 1)


def run(correct):
    # The mark comes toward the camera and returns while staying on axis.
    for t, lens in [(1, 50), (5, 30 if correct else 40), (9, 30)]:
        key(cam.data, "lens", t, lens)
    for o in (cam, actor, cam.data):
        action = o.animation_data.action
        for layer in action.layers:
            for strip in layer.strips:
                bag = strip.channelbag(o.animation_data.action_slot)
                for curve in bag.fcurves:
                    for p in curve.keyframe_points:
                        p.interpolation = "LINEAR"
                    curve.update()
    a, b = [], []
    for i in range(4, 37):
        scene.frame_set(i // 4, subframe=(i % 4) / 4)
        graph = bpy.context.evaluated_depsgraph_get()
        view = cam.evaluated_get(graph)
        pos = actor.evaluated_get(graph).matrix_world.translation
        a.append(span(view, pos))
        b.append(span(view, Vector((0, 6, 0))))
        depth = -(view.matrix_world.inverted() @ pos).z
        assert abs(a[-1] - width * view.data.lens / (36 * depth)) < 0.001
    return a, b


for correct in (False, True):
    subject, backdrop = run(correct)
    assert max(abs(subject[i] - 200) for i in (0, -1)) < 0.001
    assert abs(backdrop[0] - 125) < 0.001 and abs(backdrop[-1] - 100) < 0.001
    error = max(abs(p - 200) for p in subject)
    if correct:
        assert error < 0.001
    else:
        assert abs(error - 200 / 3) < 0.001
    print(
        "Depth compensation, max error, background spans",
        correct,
        error,
        backdrop[0],
        backdrop[16],
        backdrop[-1],
    )
print("PASS: subject depth preserves projected span during a moving dolly zoom")
