# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Keep both source scenes and add an independent focus and condensate edit."""

import hashlib
import json
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2] / "build"
D = ROOT / "Dewpoint"
PARENT = ROOT / "Slipstream"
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
    s = bpy.data.scenes.new("Dewpoint | Focus and glass")
    s["Source scene"] = parent.name
    s["Project"] = "North Passage | Dewpoint"
    s["Review"] = (
        "Mute 3 for focus alone. Mute 2 and 3 for Slipstream. Keep the veil and focus registered when editing."
    )
    s["Optical model"] = (
        "Two planes, refracting water and an internal focus profile. Rebuild offline for a new cut."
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
    movie = seq.strips.new_movie("01 | Slipstream", str(plate), 1, 1)
    if movie.frame_duration != N or movie.fps != 24:
        raise ValueError("Registered flight")
    movie.filepath = bpy.path.relpath(str(plate))
    movie.blend_type = "REPLACE"
    sequence(seq, 2, "02 | Focus pull and breathing", "Focus")
    sequence(seq, 3, "03 | Condensation", "Veil")
    focus = json.loads((D / "Focus.json").read_text())["values"]
    climate = json.loads((D / "Dew.json").read_text())
    for row in focus:
        frame = row[0]
        if frame == 1 or row[7] != focus[frame - 2][7]:
            s.timeline_markers.new("Acquire cover" if row[7] else "Track plane", frame=frame)
    s.timeline_markers.new("Condensation peak", frame=climate["fork_after_frame"])
    # These animated custom properties are readouts. The registered image sequences carry the effect.
    for lens, film in zip(focus, climate["values"], strict=True):
        for key, value in zip(
            ("Cover focus", "Magnification", "Glass C", "Dew C", "Film mg per m2"),
            (lens[8], lens[10], film[3], film[4], film[6]),
        ):
            s[key] = float(value)
            s.keyframe_insert(data_path=f'["{key}"]', frame=lens[0])
    s.frame_set(230)
    return s


def main():
    dest = D / "Dewpoint.blend"
    if (
        dest.exists()
        or Path(bpy.data.filepath).resolve() != PARENT / "Slipstream.blend"
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError(
            "Open Slipstream offline with auto-execution disabled and use a fresh destination."
        )
    parent = bpy.context.scene
    if parent.get("Project") != "North Passage | Slipstream" or parent.frame_end != N:
        raise ValueError("Source scene")
    checks = json.loads((PARENT / "Final/Checks.json").read_text())
    if (
        hashlib.sha256((D / "Final/Previous-After.mp4").read_bytes()).hexdigest()
        != checks["videos"]["After"]["sha256"]
    ):
        raise ValueError("Unexpected parent movie")
    for name in ("Focus", "Veil"):
        for f in range(1, N + 1):
            if not (D / name / f"{name}-{f:04}.png").is_file():
                raise FileNotFoundError(name, f)
    bpy.context.window.scene = build(parent)
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
