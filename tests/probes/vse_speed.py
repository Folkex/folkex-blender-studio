# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare endpoint holds with time stretching on a trimmed nested camera."""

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
for scene, fps in [(shot, 30), (edit, 30)]:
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
nested.left_handle = 105
nested.right_handle = 145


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


# Place the render under a writable working directory without template variables.
with TemporaryDirectory(dir=Path.cwd()) as folder:
    before = [float(sample(f)[0] * 16 + 9) for f in (105, 114, 120, 144)]
    print("hold", before, flush=True)
    assert np.allclose(before, [15, 24, 24, 24], atol=0.005)
    nested.right_handle = 115
    speed = tracks.new_effect("Expand", "SPEED", 3, 105, input1=nested)
    speed.speed_control = "STRETCH"
    speed.use_frame_interpolate = False
    nested.right_handle = 145
    assert speed.input_1 == nested
    print(speed.left_handle, speed.right_handle)
    frames = list(range(105, 145))
    expected = np.minimum(24, 15 + (np.array(frames) - 105) / 4)

    def decode(raw, final, invalidate):
        edit.sequence_editor.use_cache_raw = raw
        edit.sequence_editor.use_cache_final = final
        nested.invalidate_cache("RAW")
        values = []
        for frame in frames:
            if invalidate:
                nested.invalidate_cache("RAW")
            values.append(float(sample(frame)[0] * 16 + 9))
        print(
            "case",
            raw,
            final,
            invalidate,
            "wrong:",
            np.count_nonzero(abs(expected - values) > 0.005),
            "first:",
            [round(x, 3) for x in values[:8]],
            flush=True,
        )
        return values

    assert speed.duration == 40
    cached = decode(True, True, False)
    without_final = decode(True, False, False)
    without_raw = decode(False, True, False)
    off = decode(False, False, False)
    clean = decode(True, True, True)
    assert np.allclose(clean, expected, atol=0.005)
    for result in (without_raw, off):
        assert np.allclose(result, expected, atol=0.005)
    assert np.allclose(cached, without_final, atol=0.005)
    edit.frame_start, edit.frame_end = 105, 144
    for raw in (True, False):
        edit.sequence_editor.use_cache_raw = raw
        nested.invalidate_cache("RAW")
        edit.render.filepath = str(Path(folder) / ("raw_" if raw else "uncached_"))
        assert bpy.ops.render.render(animation=True, scene=edit.name) == {"FINISHED"}
        sequence = []
        for f in frames:
            frame_path = Path(edit.render.frame_path(frame=f))
            assert frame_path.parent == Path(folder)
            loaded = bpy.data.images.load(str(frame_path), check_existing=False)
            sequence.append(loaded.pixels[0] * 16 + 9)
            bpy.data.images.remove(loaded)
        print(
            "animation",
            raw,
            "wrong",
            np.count_nonzero(abs(expected - sequence) > 0.005),
            flush=True,
        )
        assert np.allclose(sequence, cached if raw else off, atol=0.005)
    print("PASS: distinguish nested scene stretch from endpoint extension")
