# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Preserve the audited flight and add a linear HDR edit and a matched viewing edit."""

import argparse
import hashlib
import json
import sys
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2] / "build"
D = ROOT / "Radiance"
PARENT = ROOT / "Latitude"
N = 480


def sequence(seq, channel, label, capture, name, ext="png"):
    src = capture / name
    im = seq.strips.new_image(label, str(src / f"{name}-0001.{ext}"), channel, 1)
    # Blender paths cannot be relative across volume boundaries.
    if src.drive.casefold() == PARENT.drive.casefold():
        im.directory = bpy.path.relpath(str(src)) + "/"
    else:
        im.directory = src.as_posix() + "/"
    for i in range(2, N + 1):
        im.elements.append(f"{name}-{i:04}.{ext}")
    im.frame_final_duration = N
    im.blend_type = "ALPHA_OVER"
    im.alpha_mode = "STRAIGHT"
    im.blend_alpha = 1.0
    if ext == "exr":
        im.colorspace_settings.name = "Linear Rec.709"
        im.blend_type = "REPLACE"
    return im


def linear_edit(capture):
    s = bpy.data.scenes.new("Radiance | Scene-linear HDR")
    s.render.fps = 24
    s.render.fps_base = 1.0
    s.frame_start = 1
    s.frame_end = N
    s.render.resolution_x = 1280
    s.render.resolution_y = 720
    s.render.resolution_percentage = 100
    s.render.use_sequencer = True
    s.render.use_compositing = False
    s.render.image_settings.file_format = "OPEN_EXR"
    s.render.image_settings.color_depth = "32"
    s.render.image_settings.color_mode = "RGB"
    s.render.image_settings.exr_codec = "ZIP"
    s.render.filepath = bpy.path.relpath(str(D / "Linear-Export" / "Light-"))
    s.sequencer_colorspace_settings.name = "Linear Rec.709"
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Base Contrast"
    s["Review"] = (
        "Channel 1 shows light arriving at the sensor. Channel 2 shows the merged raw measurement before the film print. AgX is for monitoring only."
    )
    seq = s.sequence_editor_create()
    sequence(seq, 1, "01 | Incident light", capture, "Optical", "exr")
    sequence(seq, 2, "02 | Dual exposure", capture, "Merged", "exr")
    s.frame_set(10)
    return s


def build(parent, capture):
    s = bpy.data.scenes.new("Radiance | Screening")
    s["Source scene"] = parent.name
    s["Project"] = "North Passage | Radiance"
    s["Review"] = (
        "Mute layers from the top down. Channel 3 shows the finished print. Channel 2 isolates the cloud and water pass. Channel 1 is Latitude."
    )
    s["Optical model"] = (
        "Two simultaneous 14-bit virtual exposures, six stops apart. Sensor data and scene-linear HDR live beside this edit."
    )
    s.render.fps = 24
    s.render.fps_base = 1.0
    s.frame_start = 1
    s.frame_end = N
    s.render.resolution_x = 1280
    s.render.resolution_y = 720
    s.render.resolution_percentage = 100
    s.render.use_sequencer = True
    s.render.use_compositing = False
    s.render.image_settings.file_format = "PNG"
    s.render.filepath = bpy.path.relpath(str(D / "Export" / "Frame-"))
    s.view_settings.view_transform = "Standard"
    s.view_settings.look = "None"
    seq = s.sequence_editor_create()
    plate = D / "Final/Previous-After.mp4"
    movie = seq.strips.new_movie("01 | Latitude", str(plate), 1, 1)
    if movie.frame_duration != N or movie.fps != 24:
        raise ValueError("Registered flight")
    movie.filepath = bpy.path.relpath(str(plate))
    movie.blend_type = "REPLACE"
    sequence(seq, 2, "02 | Cloud and water", capture, "Clear")
    sequence(seq, 3, "03 | Complete print", capture, "Output")
    s["HDR edit"] = linear_edit(capture).name
    for frame, label in [
        (1, "Water highlights"),
        (22, "Burners"),
        (131, "Rolling reflections"),
        (230, "Cover focus"),
        (390, "Evening light"),
    ]:
        s.timeline_markers.new(label, frame=frame)
    for frame in range(1, N + 1):
        stats = json.loads((capture / f"Metrics/Frame-{frame:04}.json").read_text())
        if stats["frame"] != frame or stats["sensor"]["ratio"] != 64:
            raise ValueError("Exposure mismatch")
        for name, value in [
            ("Exposure EV", stats["ev"]),
            ("Linear peak", stats["sensor"]["peak"]),
            ("Lens focus", stats["wet"][0]),
            ("PQ peak", stats["nits"][0]),
        ]:
            s[name] = float(value)
            s.keyframe_insert(data_path=f'["{name}"]', frame=frame)
    s.frame_set(22)
    return s


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--capture", type=Path, default=D)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else [])
    capture = args.capture.resolve()
    dest = D / "Radiance.blend"
    if (
        dest.exists()
        or Path(bpy.data.filepath).resolve() != PARENT / "Latitude.blend"
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError(
            "Open Latitude offline with auto-execution disabled and use a fresh destination."
        )
    parent = bpy.context.scene
    if parent.get("Project") != "North Passage | Latitude" or parent.frame_end != N:
        raise ValueError("Source scene")
    checks = json.loads((PARENT / "Final/Checks.json").read_text())
    if (
        hashlib.sha256((D / "Final/Previous-After.mp4").read_bytes()).hexdigest()
        != checks["videos"]["After"]["sha256"]
    ):
        raise ValueError("Unexpected parent movie")
    for name in ("Clear", "Output"):
        for f in range(1, N + 1):
            if not (capture / name / f"{name}-{f:04}.png").is_file():
                raise FileNotFoundError(name, f)
    for name in ("Optical", "Merged"):
        for f in range(1, N + 1):
            if not (capture / name / f"{name}-{f:04}.exr").is_file():
                raise FileNotFoundError(name, f)
    bpy.context.window.scene = build(parent, capture)
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
