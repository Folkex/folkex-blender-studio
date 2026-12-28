# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Preserve the audited flight and add separate exposures, the print and the effects composite."""

import hashlib
import json
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2] / "build"
D = ROOT / "Latitude"
PARENT = ROOT / "Readout"
N = 480


def sequence(seq, channel, label, name):
    src = D / name
    im = seq.strips.new_image(label, str(src / f"{name}-0001.png"), channel, 1)
    im.directory = bpy.path.relpath(str(src)) + "/"
    for i in range(2, N + 1):
        im.elements.append(f"{name}-{i:04}.png")
    im.frame_final_duration = N
    im.blend_type = "ALPHA_OVER"
    im.alpha_mode = "STRAIGHT"
    im.blend_alpha = 1.0
    return im


def build(parent):
    s = bpy.data.scenes.new("Latitude | Camera negative")
    s["Source scene"] = parent.name
    s["Project"] = "North Passage | Latitude"
    s["Review"] = (
        "Mute layers from the top down. Channel 5 includes effects. Channel 4 is the film print. Channels 3 and 2 are the short and long captures. Channel 1 is Readout."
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
    movie = seq.strips.new_movie("01 | Readout", str(plate), 1, 1)
    if movie.frame_duration != N or movie.fps != 24:
        raise ValueError("Registered flight")
    movie.filepath = bpy.path.relpath(str(plate))
    movie.blend_type = "REPLACE"
    sequence(seq, 2, "02 | Long exposure", "Long")
    sequence(seq, 3, "03 | Short exposure", "Short")
    sequence(seq, 4, "04 | Merged film", "Film")
    sequence(seq, 5, "05 | Film with registered effects", "Output")
    for frame, label in [
        (1, "Water highlights"),
        (22, "Burners"),
        (131, "Rolling reflections"),
        (230, "Cover focus"),
        (390, "Evening light"),
    ]:
        s.timeline_markers.new(label, frame=frame)
    for frame in range(1, N + 1):
        stats = json.loads((D / f"Metrics/Frame-{frame:04}.json").read_text())
        if stats["frame"] != frame or stats["ratio"] != 64:
            raise ValueError("Exposure mismatch")
        for name, value in [
            ("Exposure EV", stats["ev"]),
            ("Linear peak", stats["peak"]),
            ("Recovered sites", stats["recovered"]),
            ("Beyond both", stats["both_over"]),
        ]:
            s[name] = float(value)
            s.keyframe_insert(data_path=f'["{name}"]', frame=frame)
    s.frame_set(22)
    return s


def main():
    dest = D / "Latitude.blend"
    if (
        dest.exists()
        or Path(bpy.data.filepath).resolve() != PARENT / "Readout.blend"
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError(
            "Open Readout offline with auto-execution disabled and use a fresh destination."
        )
    parent = bpy.context.scene
    if parent.get("Project") != "North Passage | Readout" or parent.frame_end != N:
        raise ValueError("Source scene")
    checks = json.loads((PARENT / "Final/Checks.json").read_text())
    if (
        hashlib.sha256((D / "Final/Previous-After.mp4").read_bytes()).hexdigest()
        != checks["videos"]["After"]["sha256"]
    ):
        raise ValueError("Unexpected parent movie")
    for name in ("Long", "Short", "Film", "Output"):
        for f in range(1, N + 1):
            if not (D / name / f"{name}-{f:04}.png").is_file():
                raise FileNotFoundError(name, f)
    bpy.context.window.scene = build(parent)
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
