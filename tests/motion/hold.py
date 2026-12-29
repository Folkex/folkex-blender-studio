# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure an intended hold in local and evaluated world transforms."""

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


def guide(name, keys, parent=None, shaped=False):
    ob = bpy.data.objects.new(name, None)
    ob.parent = parent
    scene.collection.objects.link(ob)
    for t, z in keys:
        ob.location.z = z
        assert ob.keyframe_insert(data_path="location", index=2, frame=t)
    (fc,) = [
        f
        for l in ob.animation_data.action.layers
        for s in l.strips
        for b in s.channelbags
        for f in b.fcurves
    ]
    for p in fc.keyframe_points:
        p.interpolation = "BEZIER"
        p.handle_left_type = p.handle_right_type = "AUTO_CLAMPED"
    if shaped:
        a, b = fc.keyframe_points
        a.handle_right_type = b.handle_left_type = "FREE"
        a.handle_right = (6, 3)
        b.handle_left = (9, 3)
    fc.update()
    return ob, fc


base, _ = guide("Parent", [(3, 0), (7.5, 0.25), (12, 0)])
for raised in (False, True):
    for carried in (False, True):
        ob, fc = guide("Held marker", [(3, 2), (12, 2)], base if carried else None, raised)
        trace = []
        for tick in range(37):
            t = 3 + tick / 4
            scene.frame_set(int(t), subframe=t - int(t))
            dg = bpy.context.evaluated_depsgraph_get()
            point = ob.evaluated_get(dg).matrix_world.translation.copy()
            local = fc.evaluate(t)
            u = tick / 36
            assert abs(local - (2 + 3 * raised * u * (1 - u))) < 2e-6
            trace.append((local - 2, point.z - 2))
        assert max(abs(x) for x in trace[0] + trace[-1]) < 2e-6
        actual = tuple(max(column) for column in zip(*trace))
        expected = (0.75 * raised, 0.75 * raised + 0.25 * carried)
        assert all(abs(m - n) < 2e-6 for m, n in zip(actual, expected))
        print("Shaped", raised, "carried", carried, "local and world peaks", actual)
print("PASS: held keys and changing space")
