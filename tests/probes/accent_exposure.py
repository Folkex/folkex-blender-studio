# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure a transient deformation independently from its onset and key labels."""

import bpy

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
scene.render.fps = 24
obj = bpy.data.objects.new("Flag tip", None)
scene.collection.objects.link(obj)
# The X event and recovery columns are visible even without keys for Y.
for axis, points in enumerate(
    (((2, 0), (7, 1), (9, 1), (10, 2), (13, 0)), ((2, 0), (9, -0.3), (15, 0)))
):
    for t, x in points:
        obj.location[axis] = x
        assert obj.keyframe_insert(data_path="location", index=axis, frame=t)
action = obj.animation_data.action
channels = [
    c
    for layer in action.layers
    for strip in layer.strips
    for bag in strip.channelbags
    for c in bag.fcurves
]
assert len(channels) == 2
(accent,) = [c for c in channels if c.array_index == 1]
for c in channels:
    for key in c.keyframe_points:
        key.interpolation = "CONSTANT"
    c.update()


def samples():
    rows = {}
    for tick in range(4, 33):
        scene.frame_set(tick // 2, subframe=(tick % 2) / 2)
        depsgraph = bpy.context.evaluated_depsgraph_get()
        x, y, z = obj.evaluated_get(depsgraph).matrix_world.translation
        rows[tick / 2] = (round(x, 5), round(y, 5))
    return rows


def exposure(rows):
    onset = min(t for t, (x, y) in rows.items() if x > 0)
    active = [t for t, (x, y) in rows.items() if abs(y) > 0.001]
    assert active == [active[0] + i / 2 for i in range(len(active))]
    return active[0] - onset, len(active) / 2


original = samples()
assert exposure(original) == (2, 6)
assert original[10] == (2, -0.3) and original[13] == (0, -0.3)
assert original[14.5][1] == -0.3 and original[15][1] == 0
for c in channels:
    for key in c.keyframe_points:
        key.type = "EXTREME" if key.co.x == 9 else "BREAKDOWN"
    c.update()
assert samples() == original
# Reuse the visible column at 10. Only key the sparse channel.
before = {p.co.x for c in channels for p in c.keyframe_points}
assert 10 not in {p.co.x for p in accent.keyframe_points}
point = accent.keyframe_points.insert(10, 0)
point.interpolation = "CONSTANT"
accent.update()
obj.update_tag(refresh={"OBJECT"})
assert before == {p.co.x for c in channels for p in c.keyframe_points}
edited = samples()
assert exposure(edited) == (2, 1)
assert all(original[t][0] == edited[t][0] for t in original)
assert edited[9.5][1] == -0.3 and edited[10][1] == 0
print("Event delay and duration in frames", exposure(original), exposure(edited))
print("Shared columns", sorted(before))
print("PASS: channel exposure and key types")
