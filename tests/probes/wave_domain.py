# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure which domain and samples survive an Ocean modifier on an original mesh."""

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
sc = bpy.context.scene
bpy.ops.mesh.primitive_plane_add(size=18)
surface = bpy.context.object
for v in surface.data.vertices:
    v.co.y *= 0.5
sub = surface.modifiers.new("Refine", "SUBSURF")
sub.subdivision_type = "SIMPLE"
sea = surface.modifiers.new("Waves", "OCEAN")
sea.spatial_size = 24
sea.size = 1
sea.choppiness = 0
sea.wave_scale = 1.2
sea.wind_velocity = 10
sea.random_seed = 17
sea.spectrum = "PHILLIPS"
sea.viewport_resolution = sea.resolution = 6


def sample(mode, levels, time=1, frame=1):
    sub.levels = levels
    sea.geometry_mode = mode
    sea.time = time
    sc.frame_set(frame)
    dg = bpy.context.evaluated_depsgraph_get()
    m = surface.evaluated_get(dg).data
    pts = np.empty(3 * len(m.vertices), dtype="f")
    m.vertices.foreach_get("co", pts)
    pts = pts.reshape(-1, 3)
    span = np.ptp(pts, axis=0)
    print(mode, levels, time, frame, len(pts), span, flush=True)
    assert np.isfinite(pts).all()
    return pts


g0 = sample("GENERATE", 0)
g4 = sample("GENERATE", 4)
a = sample("DISPLACE", 0)
b = sample("DISPLACE", 4)
c = sample("DISPLACE", 4, 1, 19)
d = sample("DISPLACE", 4, 2, 19)
assert np.allclose(g0, g4) and np.allclose(np.ptp(g0[:, :2], axis=0), [24, 24])
assert len(a) == 4 and len(b) == 289
assert all(np.allclose(np.ptp(v[:, :2], axis=0), [18, 9]) for v in (a, b, c, d))
assert np.allclose(b, c)
assert np.allclose(c[:, :2], d[:, :2]) and np.max(np.abs(c[:, 2] - d[:, 2])) > 0.01
assert np.ptp(b[:, 2]) > 0.01
print(
    "PASS: Ocean generation replaces a refined surface while displacement uses input vertices and explicit time"
)
