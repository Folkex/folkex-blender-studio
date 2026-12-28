# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Add a separate editable wet cover finishing scene to the Prism master."""

from pathlib import Path

import bpy

BASE = Path(__file__).resolve().parents[2] / "build"
D = BASE / "Slipstream"
N = 480


def add_edit(master, limit=N):
    finish = bpy.data.scenes.new("Slipstream | Wet cover")
    finish["Source scene"] = master.name
    finish["Project"] = "North Passage | Slipstream"
    finish["Workflow"] = (
        "Use channel 2 opacity to adjust the wet cover. Mute it for Prism. Rebuild the layer for any change to the camera or underlying image."
    )
    finish.render.fps = 24
    finish.render.fps_base = 1.0
    finish.frame_start = 1
    finish.frame_end = limit
    finish.render.resolution_x = 1280
    finish.render.resolution_y = 720
    finish.render.resolution_percentage = 100
    finish.render.use_sequencer = True
    finish.render.use_compositing = False
    finish.render.image_settings.file_format = "PNG"
    finish.view_settings.view_transform = "Standard"
    finish.view_settings.look = "None"
    finish.render.filepath = bpy.path.relpath(str(D / "Export" / "Frame-"))
    seq = finish.sequence_editor_create()
    plate = D / "Final/Previous-After.mp4"
    movie = seq.strips.new_movie("01 | Prism  /  finished flight", str(plate), 1, 1)
    assert movie.frame_duration == N and movie.fps == 24
    movie.filepath = bpy.path.relpath(str(plate))
    movie.blend_type = "REPLACE"
    water = seq.strips.new_image(
        "02 | Water  /  lens refraction", str(D / "Cover/Drops-0001.png"), 2, 1
    )
    water.directory = bpy.path.relpath(str(D / "Cover")) + "/"
    for i in range(2, limit + 1):
        water.elements.append(f"Drops-{i:04}.png")
    water.frame_final_duration = limit
    water.blend_type = "ALPHA_OVER"
    water.alpha_mode = "STRAIGHT"
    water.blend_alpha = 1.0
    for f, title in (
        (40, "First strike"),
        (206, "Right bead"),
        (219, "Left bead"),
        (230, "Crossflow"),
        (245, "Most beads"),
    ):
        finish.timeline_markers.new(title, frame=f)
    finish.frame_set(230)
    return finish


def main():
    source = BASE / "Prism/Prism.blend"
    dest = D / "Slipstream.blend"
    if (
        dest.exists()
        or Path(bpy.data.filepath).resolve() != source
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError(
            "Open the audited Prism master offline with auto-execution off and use a fresh destination."
        )
    master = bpy.context.scene
    if master.get("Project") != "North Passage | Prism" or master.frame_end != N:
        raise ValueError("Source scene")
    for i in range(1, N + 1):
        if not (D / f"Cover/Drops-{i:04}.png").is_file():
            raise FileNotFoundError(i)
    edited = add_edit(master)
    bpy.context.window.scene = edited
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
