# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check sequencer boundaries and keyed opacity with procedural color strips only."""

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

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 24
edit = scene.sequence_editor_create()


def panel(name, channel, first, stop, color):
    strip = edit.strips.new_effect(
        name=name, type="COLOR", channel=channel, frame_start=first, length=stop - first
    )
    strip.color = color
    return strip


a = panel("Opening", 1, 7, 19, (0, 0, 1))
b = panel("Middle", 1, 19, 30, (0, 1, 0))
c = panel("Landing", 2, 25, 40, (1, 0, 0))
c.blend_type = "ALPHA_OVER"
for t, value in ((25, 0), (29, 1)):
    c.blend_alpha = value
    assert c.keyframe_insert("blend_alpha", frame=t)
ad = scene.animation_data
curves = [f for la in ad.action.layers for s in la.strips for bag in s.channelbags for f in bag.fcurves]
assert len(curves) == 1 and curves[0].data_path == c.path_from_id("blend_alpha")
for p in curves[0].keyframe_points:
    p.interpolation = "LINEAR"
curves[0].update()


def coverage():
    return {
        t: tuple(sorted(s.name for s in edit.strips if s.left_handle <= t < s.right_handle))
        for t in range(scene.frame_start, scene.frame_end + 1)
    }


def gaps():
    return [t for t, names in coverage().items() if not names]


scene.frame_start = 7
scene.frame_end = int(c.right_handle)
assert gaps() == [40]
scene.frame_end -= 1
assert not gaps()
assert [s.duration for s in (a, b, c)] == [12, 11, 15]
spans = coverage()
assert len(spans) == 33 and spans[18] == ("Opening",) and spans[19] == ("Middle",)
assert spans[30] == ("Landing",)
overlap = [t for t, names in spans.items() if len(names) == 2]
assert overlap == [25, 26, 27, 28, 29]
values = []
for t in overlap:
    scene.frame_set(t)
    values.append(c.blend_alpha)
assert all(abs(v - i / 4) < 1e-5 for i, v in enumerate(values)), values
b.content_start += 1
assert gaps() == [19]
print(len(spans), overlap, values, gaps())
print("PASS: strip edges and overlap")
