# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check two moving reference spaces and the hand and tip between matched keys."""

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
offset = Vector((2.0, -0.5, -3.0))
drift = Vector((0.24, 0.4, 0.07))
start = Vector((1.2, 2.6, 0.4))
rest = Vector((0.2, 0.1, 0.5))
tip_vector = Vector((0.6, 0.02, 0.9))


def point(label, parent=None):
    obj = bpy.data.objects.new(label, None)
    scene.collection.objects.link(obj)
    obj.parent = parent
    return obj


def mode(obj, interpolation):
    for layer in obj.animation_data.action.layers:
        for strip in layer.strips:
            for channels in strip.channelbags:
                for curve in channels.fcurves:
                    for key in curve.keyframe_points:
                        key.interpolation = interpolation
                    curve.update()


a, b = point("First base"), point("Second base")
for obj, delta in ((a, Vector()), (b, offset)):
    for i in (0, 1):
        obj.location = start + drift * i + delta
        obj.keyframe_insert(data_path="location", frame=8 + i)
    mode(obj, "LINEAR")


def make(reference_mode, local_mode):
    space = point("Reference")
    space.constraints.new("COPY_TRANSFORMS").target = a
    switch = space.constraints.new("COPY_TRANSFORMS")
    switch.target = b
    hand = point("Contact", space)
    tip = point("Endpoint", hand)
    tip.location = tip_vector
    for i in (0, 1):
        switch.influence = i
        switch.keyframe_insert(data_path="influence", frame=8 + i)
        hand.location = rest - offset * i
        hand.keyframe_insert(data_path="location", frame=8 + i)
    mode(space, reference_mode)
    mode(hand, local_mode)
    return hand, tip


cases = {
    pair: make(*pair)
    for pair in (
        ("CONSTANT", "BEZIER"),
        ("CONSTANT", "LINEAR"),
        ("LINEAR", "CONSTANT"),
        ("CONSTANT", "CONSTANT"),
        ("LINEAR", "LINEAR"),
    )
}
errors = {pair: [] for pair in cases}
for step in range(17):
    u = step / 16
    scene.frame_set(8 + step // 16, subframe=u % 1)
    graph = bpy.context.evaluated_depsgraph_get()
    goal = start + drift * u + rest
    for pair, (hand, tip) in cases.items():
        h, p = (obj.evaluated_get(graph).matrix_world.translation.copy() for obj in (hand, tip))
        assert (p - h - tip_vector).length < 1e-5
        err = max((h - goal).length, (p - goal - tip_vector).length)
        if step in (0, 16):
            assert err < 1e-5
        errors[pair].append(err)
for pair, trace in errors.items():
    if pair[0] == pair[1]:
        assert max(trace) < 1e-5
    else:
        assert max(trace) > 0.9 * offset.length
        assert abs(trace[8] - 0.5 * offset.length) < 1e-5
    print(pair, "midpoint and peak deviation", trace[8], max(trace))
print("PASS: moving reference handovers checked at seventeen times in five cases")
