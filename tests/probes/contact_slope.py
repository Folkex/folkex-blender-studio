# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check one-sided descent for a Vector handle on a translating, pitching control."""

import math

import bpy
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


def curve(obj, prop, index, start):
    for frame, value in ((2, start), (10, 0.0), (14, 0.0)):
        getattr(obj, prop)[index] = value
        assert obj.keyframe_insert(data_path=prop, index=index, frame=frame)
    action = obj.animation_data.action
    (fc,) = [
        f
        for layer in action.layers
        for strip in layer.strips
        for group in strip.channelbags
        for f in group.fcurves
        if f.data_path == prop
    ]
    for point in fc.keyframe_points:
        point.interpolation = "BEZIER"
        point.handle_left_type = point.handle_right_type = "VECTOR"
    fc.update()
    return fc


def fixture(name, height, pitch, smoothing="CONT_ACCEL"):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    z = curve(obj, "location", 2, 1.0)
    z.auto_smoothing = smoothing
    first = z.keyframe_points[0]
    first.handle_right_type = "FREE"
    first.handle_right = (2 + 8 / 3, height)
    z.update()
    curve(obj, "rotation_euler", 1, pitch)
    return obj, z


tests = [
    fixture("Flat start", 1.0, 0.0),
    fixture("Even start", 2 / 3, 0.0),
    fixture("Steep start", 1 / 3, 0.0),
    fixture("Toe rolls down", 2 / 3, -0.56),
    fixture("Toe rolls up", 2 / 3, 0.56),
    fixture("Flat without smoothing", 1.0, 0.0, "NONE"),
    fixture("Steep without smoothing", 1 / 3, 0.0, "NONE"),
]
paths = [[] for pair in tests]
for step in range(37):
    scene.frame_set(2 + step // 4, subframe=(step % 4) / 4)
    graph = bpy.context.evaluated_depsgraph_get()
    for (obj, z), path in zip(tests, paths):
        world = obj.evaluated_get(graph).matrix_world
        toe = world @ Vector((0.5, 0, 0))
        assert abs(world.translation.z - z.evaluate(2 + step / 4)) < 0.000002
        assert min(toe.z, world.translation.z) > -0.000002
        path.append((world.translation.z, toe.z))


def velocity(path, axis):
    return [4 * (a[axis] - b[axis]) for a, b in zip(path, path[1:])]


slopes = (0.1875, 0.125, 0.0625, 0.125, 0.125, 0.125, 0.125)
for (obj, fc), path, expected in zip(tests, paths, slopes):
    touch = fc.keyframe_points[1]
    assert touch.handle_left_type == "VECTOR"
    slope = touch.handle_left.y / (10 - touch.handle_left.x)
    assert abs(slope - expected) < 2e-6
    print(obj.name, fc.auto_smoothing, slope)
    assert max(abs(v) for positions in path[32:] for v in positions) < 0.000002
    assert min(velocity(path, 1)[:32]) > 0
    print(
        obj.name,
        "last two approach speeds and first support speed",
        [[round(v, 7) for v in velocity(path, axis)[30:33]] for axis in (0, 1)],
    )
flat, even, steep, down, up, no_flat, no_steep = [velocity(p, 0) for p in paths]
assert flat[30] < flat[31] and steep[30] > steep[31]
assert max(abs(v - 0.125) for v in even[:32] + down[:32] + up[:32]) < 2e-6
for path, expected in zip(
    paths[3:5], (0.125 + 0.5 * 4 * math.sin(0.56 / 32), 0.125 - 0.5 * 4 * math.sin(0.56 / 32))
):
    assert abs(velocity(path, 1)[31] - expected) < 2e-6
assert no_flat[30] > no_flat[31] and no_steep[30] < no_steep[31]
print("PASS: variable approach profiles and distinct toe speeds at Vector contact")
