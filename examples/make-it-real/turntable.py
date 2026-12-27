# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Render the rangefinder demo at 12 fps from either supplied camera scene."""
import sys
from pathlib import Path

import bpy

args = sys.argv[sys.argv.index("--")+1:]
out = Path(args[0]).absolute()
scene = bpy.context.scene
if not bpy.app.background or bpy.app.online_access or bpy.context.preferences.filepaths.use_scripts_auto_execute:
    raise RuntimeError("Run in a separate background session, offline, with autoexec disabled")
if "--gpu" in args:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    if not any(d.type == "OPTIX" for d in prefs.get_devices_for_type("OPTIX")):
        raise RuntimeError("OptiX unavailable")
    prefs.compute_device_type = "OPTIX"
    for d in prefs.devices:
        d.use = d.type == "OPTIX"
    scene.cycles.device = "GPU"
else:
    scene.cycles.device = "CPU"
out.mkdir(exist_ok=False, parents=True)
scene.render.resolution_percentage = 50
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.cycles.samples = 12
scene.render.use_persistent_data = True
for i in range(36):
    scene.frame_set(i*2+1)
    scene.render.filepath = str(out / f"frame{i:03d}.png")
    bpy.ops.render.render(write_still=True)
