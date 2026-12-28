# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Preserve the audited flight and add three separately switchable camera stages."""

import hashlib
import json
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2] / "build"
D = ROOT / "Readout"
PARENT = ROOT / "Dewpoint"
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
    s = bpy.data.scenes.new("Readout | Camera negative")
    s["Source scene"] = parent.name
    s["Project"] = "North Passage | Readout"
    s["Review"] = (
        "Mute layers from the top down. Channel 4 is the complete image. Channel 3 removes noise. Channel 2 is the scan. Channel 1 is Dewpoint."
    )
    s["Optical model"] = (
        "Eight refractive surfaces, centred rolling readout and a virtual RGGB sensor. Values below report the baked camera state."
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
    movie = seq.strips.new_movie("01 | Dewpoint", str(plate), 1, 1)
    if movie.frame_duration != N or movie.fps != 24:
        raise ValueError("Registered flight")
    movie.filepath = bpy.path.relpath(str(plate))
    movie.blend_type = "REPLACE"
    sequence(seq, 2, "02 | Row timing", "Scan")
    sequence(seq, 3, "03 | Reflections and sensor response", "Optics")
    sequence(seq, 4, "04 | Complete sensor with noise", "Output")
    scan = json.loads((D / "Scan.json").read_text())
    sensor = json.loads((D / "Sensor.json").read_text())
    s["Readout ms"] = scan["readout_ms"]
    s["Reflection paths"] = len(sensor["paths"])
    if len(scan["values"]) != N or len(sensor["values"]) != N:
        raise ValueError("Incomplete camera ledgers")
    for f, label in [
        (22, "Internal ghosts"),
        (131, "Reflection shear"),
        (230, "Wet cover"),
        (350, "Sensor texture"),
        (390, "Near stop"),
    ]:
        s.timeline_markers.new(label, frame=f)
    for move, exposure in zip(scan["values"], sensor["values"], strict=True):
        if move[0] != exposure[0]:
            raise ValueError("Mismatched frame")
        for name, value in [
            ("Scan displacement px", move[2]),
            ("Gain", exposure[1]),
            ("Noise DN", exposure[4]),
            ("Source response", exposure[9]),
        ]:
            s[name] = float(value)
            s.keyframe_insert(data_path=f'["{name}"]', frame=move[0])
    s.frame_set(22)
    return s


def main():
    dest = D / "Readout.blend"
    if (
        dest.exists()
        or Path(bpy.data.filepath).resolve() != PARENT / "Dewpoint.blend"
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError(
            "Open Dewpoint offline with auto-execution disabled and use a fresh destination."
        )
    parent = bpy.context.scene
    if parent.get("Project") != "North Passage | Dewpoint" or parent.frame_end != N:
        raise ValueError("Source scene")
    checks = json.loads((PARENT / "Final/Checks.json").read_text())
    if (
        hashlib.sha256((D / "Final/Previous-After.mp4").read_bytes()).hexdigest()
        != checks["videos"]["After"]["sha256"]
    ):
        raise ValueError("Unexpected parent movie")
    for name in ("Scan", "Optics", "Output"):
        for f in range(1, N + 1):
            if not (D / name / f"{name}-{f:04}.png").is_file():
                raise FileNotFoundError(name, f)
    bpy.context.window.scene = build(parent)
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
