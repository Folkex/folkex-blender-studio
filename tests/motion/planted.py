# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test a fixed pad marker in travel space, through support and across a seam."""

import math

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
scene.render.fps = 24
scene.render.fps_base = 1


def empty(name, parent=None):
    ob = bpy.data.objects.new(name, None)
    scene.collection.objects.link(ob)
    ob.parent = parent
    return ob


def channel(ob, path, index, keys, mode="LINEAR"):
    for t, value in keys:
        getattr(ob, path)[index] = value
        assert ob.keyframe_insert(data_path=path, index=index, frame=t)
    (fc,) = [
        c
        for l in ob.animation_data.action.layers
        for s in l.strips
        for b in s.channelbags
        for c in b.fcurves
        if c.data_path == path and c.array_index == index
    ]
    for p in fc.keyframe_points:
        p.interpolation = mode
        p.handle_left_type = p.handle_right_type = "AUTO_CLAMPED"
    fc.update()
    return fc


def probe(speed, mode, angle):
    root = empty("Carrier")
    pad = empty("Pad", root)
    tip = empty("Distal marker", pad)
    tip.location.y = 0.25
    channel(root, "location", 1, [(0, 0), (16, -speed * 16 / 24)])
    channel(pad, "location", 1, [(0, 0), (8, 0.5), (16, 0)], mode)
    channel(pad, "rotation_euler", 0, [(0, 0), (8, 0), (16, angle)])
    samples = []
    for step in range(65):
        scene.frame_set(step // 4, subframe=(step % 4) * 0.25)
        dg = bpy.context.evaluated_depsgraph_get()
        carrier, origin, point = [
            ob.evaluated_get(dg).matrix_world.translation.copy() for ob in (root, pad, tip)
        ]
        samples.append((point.y - 0.25, origin - carrier, point - carrier))
    support = [row[0] for row in samples[:33]]
    seam = (samples[0][2] - samples[-1][2]).length
    assert (samples[0][1] - samples[-1][1]).length < 1e-6
    assert abs(seam - 0.50 * abs(math.sin(angle / 2))) < 1e-6
    print(speed, mode, "support end", support[-1], "peak", max(map(abs, support)), "seam", seam)
    return support


for speed in (1.2, 1.5, 1.8):
    trace = probe(speed, "LINEAR", 0)
    assert all(abs(y - (1.5 - speed) * i / 96) < 1e-6 for i, y in enumerate(trace))
eased = probe(1.5, "BEZIER", 0)
assert abs(eased[0]) + abs(eased[-1]) < 1e-6
assert min(eased) < -0.04 and max(eased) > 0.04
stable = probe(1.5, "LINEAR", math.pi / 3)
assert max(map(abs, stable)) < 1e-6


def rolling_support():
    """Check the transition on a turning and translating platform in its own frame."""
    platform = empty("Platform")
    toe_pivot = empty("Front pivot", platform)
    heel_pivot = empty("Back pivot", toe_pivot)
    foot = empty("Sole", heel_pivot)
    toe_pivot.location.y = 0.25
    heel_pivot.location.y = -0.5
    foot.location.y = 0.25
    heel = empty("Heel sample", foot)
    heel.location.y = -0.25
    toe = empty("Toe sample", foot)
    toe.location.y = 0.25
    channel(platform, "location", 0, [(0, 2), (8, 5)], "LINEAR")
    channel(platform, "rotation_euler", 2, [(0, 0), (8, math.pi / 2)], "LINEAR")
    channel(heel_pivot, "rotation_euler", 0, [(0, math.pi / 4), (4, 0), (8, 0)], "LINEAR")
    channel(toe_pivot, "rotation_euler", 0, [(0, 0), (4, 0), (8, -math.pi / 4)], "LINEAR")
    largest = 0.0
    for step in range(33):
        scene.frame_set(step // 4, subframe=step % 4 / 4)
        graph = bpy.context.evaluated_depsgraph_get()
        local = platform.evaluated_get(graph).matrix_world.inverted()
        back, front = [local @ obj.evaluated_get(graph).matrix_world.translation for obj in (heel, toe)]
        if step <= 16:
            largest = max(largest, (back - heel.location).length)
        if step >= 16:
            largest = max(largest, (front - toe.location).length)
        lifted = front if step <= 16 else back
        assert abs(lifted.z - 0.5 * math.sin(abs(16 - step) * math.pi / 64)) < 1e-6
        assert abs((front - back).length - 0.5) < 1e-6
    assert largest < 1e-6
    print("Maximum heel and toe support error", largest)


rolling_support()

print("PASS: carrier speed and distal seam")
