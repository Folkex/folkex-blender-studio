# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the screen response to retiming aim keyframes and gated noise."""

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
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100
point = Vector((0, 0, 1))
target = bpy.data.objects.new("Framing target", None)
scene.collection.objects.link(target)
cam = bpy.data.objects.new("Observer", bpy.data.cameras.new("Optics"))
scene.collection.objects.link(cam)
cam.location = (0, -6, 1)
cam.data.lens = 36
constraint = cam.constraints.new("TRACK_TO")
constraint.track_axis = "TRACK_NEGATIVE_Z"
constraint.up_axis = "UP_Y"
constraint.target = target

for frame, z in [(2, 1), (9, 1.2), (16, 1)]:
    target.location.z = z
    target.keyframe_insert(data_path="location", index=2, frame=frame)
action = target.animation_data.action
(curve,) = [
    f
    for layer in action.layers
    for strip in layer.strips
    for bag in strip.channelbags
    for f in bag.fcurves
]
for p in curve.keyframe_points:
    p.interpolation = "LINEAR"
curve.update()
noise = curve.modifiers.new(type="NOISE")
noise.use_restricted_range = True
noise.frame_end = 13
noise.frame_start = 9
noise.blend_out = 4
noise.strength = 0.24


def trace(mute):
    noise.mute = mute
    rows = {}
    for n in range(4, 121):
        scene.frame_set(n // 4, subframe=(n % 4) / 4)
        graph = bpy.context.evaluated_depsgraph_get()
        obj = cam.evaluated_get(graph)
        assert (obj.matrix_world.translation - Vector((0, -6, 1))).length < 1e-6
        uv = world_to_camera_view(scene, obj, point)
        assert abs(uv.x - 0.5) < 1e-5 and uv.z > 0
        rows[n / 4] = 720 * uv.y
    return rows


def window():
    clean = trace(True)
    active = trace(False)
    t = int(curve.keyframe_points[1].co.x)
    start, end = noise.frame_start, noise.frame_end
    movement = {f: abs(active[f] - clean[f]) for f in clean}
    outside = max(d for f, d in movement.items() if f < start or f >= end)
    peak = max(movement.values())
    assert outside < 0.001 and peak > 0.1
    print(
        "Event, modifier, peak in pixels, maximum outside",
        t,
        (start, end),
        round(peak, 4),
        round(outside, 4),
    )
    return max(d for f, d in movement.items() if t <= f < t + 4)


assert window() > 0.1
initial = trace(False)
for p in curve.keyframe_points:
    p.co.x += 11
curve.update()
assert (noise.frame_start, noise.frame_end) == (9, 13)
assert window() < 0.001
noise.frame_end += 11
noise.frame_start += 11
assert window() > 0.1
errors = {}
for offset in (0, -11, 11):
    noise.offset = offset
    shifted = trace(False)
    errors[offset] = max(abs(initial[n / 4] - shifted[11 + n / 4]) for n in range(8, 65))
print("Noise offset and maximum screen error in pixels", errors)
assert min(errors[0], errors[-11]) > 0.1 and errors[11] < 0.001
print("PASS: retimed target and gated shake")
