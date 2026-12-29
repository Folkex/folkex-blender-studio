# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Evaluate strip references, stack boundaries, blend modes and source time in memory."""

from math import floor

import bpy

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


def make(name):
    ob = bpy.data.objects.new(name, None)
    scene.collection.objects.link(ob)
    ob.animation_data_create()
    return ob


def action(ob, keys, scale=False, x=False):
    ad = ob.animation_data
    assert ad.action is None
    for t, z in keys:
        ob.location.z = z
        ob.keyframe_insert(data_path="location", index=2, frame=t)
        if scale:
            ob.scale.y = 1
            ob.keyframe_insert(data_path="scale", index=1, frame=t)
        if x:
            ob.location.x = 9
            ob.keyframe_insert(data_path="location", index=0, frame=t)
    a = ad.action
    for f in a.layers[0].strips[0].channelbags[0].fcurves:
        for p in f.keyframe_points:
            p.interpolation = "LINEAR"
        f.update()
    ad.action = None
    ob.location = (0, 0, 0)
    return a


def strip(track, label, start, a):
    st = track.strips.new(label, start, a)
    st.action_slot = a.slots[0]
    st.extrapolation = "NOTHING"
    st.blend_type = "REPLACE"
    return st


def sample(ob, t):
    ob.update_tag()
    scene.frame_set(floor(t), subframe=t - floor(t))
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return (e.matrix_world.translation.z, e.matrix_world.translation.x, e.scale.y)


def check(vals, expected):
    print(vals, expected)
    assert len(vals) == len(expected) and all(abs(x - y) < 1e-5 for x, y in zip(vals, expected))


ob = make("Instances")
a = action(ob, [(0, 0), (4, 2), (8, 0)])
track = ob.animation_data.nla_tracks.new()
s1, s2, s3 = [
    strip(track, label, t, src)
    for label, t, src in [("Pose", 1, a), ("Pose.001", 11, a.copy()), ("Pose.002", 21, a)]
]
assert s1.action == s3.action and s1.action != s2.action
times = (5, 15, 25)
check([sample(ob, t)[0] for t in times], [2, 2, 2])
(f,) = a.layers[0].strips[0].channelbags[0].fcurves
f.keyframe_points[1].co.y = 6
f.update()
a.update_tag()
check([sample(ob, t)[0] for t in times], [6, 2, 6])

ob = make("Layered")
tracks = ob.animation_data.nla_tracks
lower = action(ob, [(0, 3), (40, 3)], scale=True, x=True)
upper = action(ob, [(0, 4), (8, 12)], scale=True)
base = tracks.new()
strip(base, "Foundation", 0, lower)
top = strip(tracks.new(prev=base), "Gesture", 5, upper)
for mode, pair in [("HOLD", (4, 12)), ("HOLD_FORWARD", (3, 12)), ("NOTHING", (3, 3))]:
    top.extrapolation = mode
    print(mode)
    check([sample(ob, t)[0] for t in (4.75, 5, 9, 13, 13.25)], [pair[0], 4, 8, 12, pair[1]])
for mode, z, sy in [
    ("ADD", 11, 2),
    ("SUBTRACT", -5, 0),
    ("MULTIPLY", 24, 1),
    ("COMBINE", 11, 1),
    ("REPLACE", 8, 1),
]:
    top.blend_type = mode
    print(mode)
    check(sample(ob, 9), (z, 9, sy))
top.repeat = 2
check([sample(ob, t)[0] for t in (7, 15)], [6, 6])
top.repeat = 1
top.scale = 2
check([sample(ob, t)[0] for t in (7, 15)], [5, 9])
top.use_reverse = True
check([sample(ob, t)[0] for t in (7, 15)], [11, 7])
top.use_reverse = False
top.use_animated_time = True
top.strip_time = 10
top.keyframe_insert(data_path="strip_time", frame=5)
top.strip_time = 14
top.keyframe_insert(data_path="strip_time", frame=21)
for f in top.fcurves:
    for p in f.keyframe_points:
        p.interpolation = "LINEAR"
    f.update()
for enabled, expect in [(False, [12, 12, 12]), (True, [6, 8, 10])]:
    top.use_animated_time_cyclic = enabled
    print("Animated time cyclic", enabled)
    check([sample(ob, t)[0] for t in (5, 13, 21)], expect)
print("PASS: strip ownership and time")
