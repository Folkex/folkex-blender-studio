# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test whether a source revision reaches every reused part of a cut."""

from collections import defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory

import bpy
import numpy as np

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


bpy.ops.wm.read_factory_settings(use_empty=True)
base = bpy.context.scene
base.name = "Performance"
base.frame_start, base.frame_end = 1, 18
base.render.fps = 30
base.render.fps_base = 1
base.render.engine = "CYCLES"
base.cycles.samples = 1
base.cycles.device = "CPU"
base.cycles.use_denoising = False
base.render.resolution_x = base.render.resolution_y = 16
base.render.resolution_percentage = 100
base.render.image_settings.file_format = "OPEN_EXR"
base.render.image_settings.color_mode = "RGBA"
base.render.image_settings.color_depth = "32"
world = base.world = bpy.data.worlds.new("Signal")
if world.node_tree is None:
    world.use_nodes = True
signal = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND").inputs["Color"]
for f in (1, 18):
    signal.default_value = (f / 32, 0.0, 0.125, 1)
    signal.keyframe_insert("default_value", index=0, frame=f)
anim = world.node_tree.animation_data
(curve,) = anim.action.layers[0].strips[0].channelbag(anim.action_slot).fcurves
for k in curve.keyframe_points:
    k.interpolation = "LINEAR"
cameras = []
for i in range(3):
    view = bpy.data.objects.new("Station %d" % i, bpy.data.cameras.new("Lens"))
    base.collection.objects.link(view)
    view.location.x = 2 * i
    cameras.append(view)

base.camera = cameras[0]
shots = []
for i, cam in enumerate(cameras):
    bpy.context.window.scene = base
    assert bpy.ops.scene.new(type="LINK_COPY") == {"FINISHED"}
    take = bpy.context.scene
    take.name = "View %d" % i
    take.timeline_markers.new("Choose", frame=1).camera = cam
    take.camera = cam
    assert set(take.objects) == set(base.objects) and take.world == world
    shots.append(take)
assert not base.timeline_markers
assert [s.timeline_markers[0].camera for s in shots] == cameras
edit = bpy.data.scenes.new("Delivery")
bpy.context.window.scene = edit
edit.render.fps = 24
edit.render.fps_base = 1.0
edit.render.resolution_x = edit.render.resolution_y = 16
edit.render.resolution_percentage = 100
edit.render.image_settings.file_format = "OPEN_EXR"
edit.render.image_settings.color_mode = "RGBA"
edit.render.image_settings.color_depth = "32"
edit.render.use_sequencer = True
edit.frame_start, edit.frame_end = 1, 21
seq = edit.sequence_editor_create()
for prop in ("use_cache_raw", "use_cache_preprocessed", "use_cache_composite", "use_cache_final"):
    if hasattr(seq, prop):
        setattr(seq, prop, False)
mapping = defaultdict(list)
for idx, (src, start, stop) in enumerate(((2, 1, 9), (6, 9, 16), (4, 16, 24))):
    strip = seq.strips.new_scene(shots[idx].name, shots[idx], idx + 1, start - src + 1)
    strip.scene_input = "CAMERA"
    strip.left_handle = start
    strip.right_handle = stop
    assert strip.content_duration == 18 and not strip.retiming_keys
    for f in range(strip.left_handle, min(strip.right_handle, edit.frame_end + 1)):
        n = int(f - strip.content_start + strip.scene.frame_start)
        mapping[n].append(f)
assert mapping[8] == [7, 11, 20] and mapping[9] == [8, 12, 21]
assert sorted(f for frames in mapping.values() for f in frames) == list(range(1, 22))


def render_pixels():
    values = {}
    for frames in mapping.values():
        for f in frames:
            edit.frame_set(f)
            assert bpy.ops.render.render(scene=edit.name) == {"FINISHED"}
            result = bpy.data.images["Render Result"]
            p = Path(folder) / "sample.exr"
            result.save_render(str(p), scene=edit)
            img = bpy.data.images.load(str(p), check_existing=False)
            values[f] = np.array(img.pixels[:]).reshape(16, 16, 4)[8, 8, 0]
            bpy.data.images.remove(img)
    return values


with TemporaryDirectory() as folder:
    before = render_pixels()
    for n, frames in mapping.items():
        for f in frames:
            assert abs(before[f] - n / 32) < 0.002, (n, f, before[f])
    for n in [7, 8, 9]:
        pt = curve.keyframe_points.insert(n, 0.75 if n == 8 else n / 32)
        pt.interpolation = "LINEAR"
    curve.update()
    world.node_tree.update_tag()
    after = render_pixels()
    changed = sorted(f for f in before if abs(after[f] - before[f]) > 0.002)
    assert changed == mapping[8], changed
    assert all(abs(after[f] - 0.75) < 0.002 for f in changed)
    print("Count", len(after), "unique", len(mapping), "source 8 changed", changed)
print("PASS: trace a single source revision through three linked camera strips")
