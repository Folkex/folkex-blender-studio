# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Resolve actual source frames when nesting a 24 fps shot in a 30 fps edit."""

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
edit = bpy.context.scene
shot = bpy.data.scenes.new("Signal")
for scene, fps in [(shot, 24), (edit, 30)]:
    r = scene.render
    r.engine = "CYCLES"
    scene.cycles.samples = 1
    scene.cycles.device = "CPU"
    scene.cycles.use_denoising = False
    r.fps = fps
    r.fps_base = 1.0
    r.use_motion_blur = False
    r.use_sequencer = True
    r.resolution_x = r.resolution_y = 16
    r.resolution_percentage = 100
    r.image_settings.file_format = "OPEN_EXR"
    r.image_settings.color_mode = "RGBA"
    r.image_settings.color_depth = "32"
    camera = bpy.data.objects.new("View", bpy.data.cameras.new("Lens"))
    scene.collection.objects.link(camera)
    scene.camera = camera

shot.frame_start, shot.frame_end = 10, 24
world = shot.world = bpy.data.worlds.new("Encoder")
if world.node_tree is None:
    world.use_nodes = True
nodes = world.node_tree.nodes
background = next(n for n in nodes if n.type == "BACKGROUND")
signal = background.inputs["Color"]
for f in (10, 24):
    signal.default_value = ((f - 9) / 16, 0.25, 0.5, 1.0)
    signal.keyframe_insert("default_value", index=0, frame=f)
anim = world.node_tree.animation_data
(curve,) = anim.action.layers[0].strips[0].channelbag(anim.action_slot).fcurves
for key in curve.keyframe_points:
    key.interpolation = "LINEAR"

tracks = edit.sequence_editor_create().strips
bed = tracks.new_effect("Reference", "COLOR", 1, 1, length=199)
bed.color = (0, 1, 0)
nested = tracks.new_scene("Shot", shot, 2, 100)
nested.scene_input = "CAMERA"
assert nested.scene == shot and nested.scene_camera is None
print("length", nested.content_duration, flush=True)


def sample(f):
    edit.frame_set(f)
    assert bpy.ops.render.render(scene=edit.name) == {"FINISHED"}
    path = Path(folder) / "timing.exr"
    bpy.data.images["Render Result"].save_render(str(path), scene=edit)
    image = bpy.data.images.load(str(path), check_existing=False)
    rgba = np.array(image.pixels[:]).reshape(16, 16, 4)
    bpy.data.images.remove(image)
    assert np.isfinite(rgba).all()
    pixel = rgba[8, 8]
    print(f, pixel, float(pixel[0] * 16 + 9), flush=True)
    return pixel


with TemporaryDirectory() as folder:
    frames = (99, 100, 101, 105, 110, 113, 114, 115, 116, 104)
    observed = {f: sample(f) for f in frames}
    assert nested.content_duration == 15
    for f, rgb in observed.items():
        expected = ((f - 99) / 16, 0.25, 0.5, 1) if 100 <= f < 115 else (0, 1, 0, 1)
        assert np.allclose(rgb, expected, atol=0.002), (f, rgb)
    nested.content_start = 94
    nested.left_handle = 100
    assert nested.right_handle == 109 and nested.duration == 9
    for f in (99, 100, 105, 108, 109):
        rgb = sample(f)
        expected = ((f - 93) / 16, 0.25, 0.5, 1) if 100 <= f < 109 else (0, 1, 0, 1)
        assert np.allclose(rgb, expected, atol=0.002), (f, rgb)
print("PASS: resolve the source clock of a nested camera strip")
