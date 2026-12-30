# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate projected subject movement from tracking and optical changes."""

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


scene = bpy.context.scene
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100


def place(label, data=None):
    obj = bpy.data.objects.new(label, data)
    scene.collection.objects.link(obj)
    return obj


point = place("Rising point")
aim = place("Framing")
cam = place("Following", bpy.data.cameras.new("Glass"))
cam.location = (0, -8, 1)
tracker = cam.constraints.new("TRACK_TO")
tracker.target = aim
tracker.track_axis = "TRACK_NEGATIVE_Z"
tracker.up_axis = "UP_Y"
for frame, z, shift, lens in ((1, 1, 0, 40), (5, 1.6, 0.04, 50), (9, 1, 0, 36)):
    aim.location.z = z
    aim.keyframe_insert(data_path="location", index=2, frame=frame)
    cam.data.lens = lens
    cam.data.shift_y = shift
    for prop in ("lens", "shift_y"):
        cam.data.keyframe_insert(data_path=prop, frame=frame)
    point.location = (0.15, 0.4, 1 + 0.05 * frame)
    point.keyframe_insert(data_path="location", index=2, frame=frame)


def sample(index):
    scene.frame_set(index // 4, subframe=(index % 4) / 4)
    graph = bpy.context.evaluated_depsgraph_get()
    return (point.evaluated_get(graph).matrix_world.translation.copy(), cam.evaluated_get(graph))


def height(view, p):
    q = world_to_camera_view(scene, view, p)
    assert q.z > 0 and 0 < q.y < 1 and 0 < q.x < 1
    return q.y * 720


samples = {}
for t in range(4, 37):
    pos, view = sample(t)
    samples[t] = pos, height(view, pos)
assert all(samples[t][0].z > samples[t - 1][0].z for t in range(5, 37))
for anchor in (4, 20, 36):
    _, view = sample(anchor)
    # Keep the evaluated view and data at this time while projecting all points.
    fixed = {t: height(view, p) for t, (p, _) in samples.items()}
    assert abs(fixed[anchor] - samples[anchor][1]) < 0.001
    assert all(fixed[t] > fixed[t - 1] for t in range(5, 37))
    rise = fixed[20] - fixed[4]
    apparent = samples[20][1] - samples[4][1]
    assert rise > 20 and apparent < -80
    print("Frame, fixed change, moving change", anchor / 4, rise, apparent)
print("PASS: three fixed projections reveal rising subject in apparent fall")
