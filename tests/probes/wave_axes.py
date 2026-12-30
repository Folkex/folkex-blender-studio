# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare grid density, lateral chop, short wave filtering and wind direction independently."""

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


sea.viewport_resolution = 8
sea.resolution = 12
sea.wave_alignment = 0
sea.wave_direction = 0
sea.wave_scale_min = 0
raw = sample("GENERATE", 0)
assert len(raw) == (8**2 + 1) ** 2
sea.resolution = 16
assert np.allclose(raw, sample("GENERATE", 0))
sea.choppiness = 1
chop = sample("GENERATE", 0)
delta = np.max(np.abs(chop - raw), axis=0)
print("Chop delta", delta, flush=True)
assert delta[0] > 0.01 and delta[1] > 0.01 and delta[2] < 1e-5
sea.choppiness = 0
sea.viewport_resolution = 16
n = 16**2 + 1


def stats():
    plane = sample("GENERATE", 0).reshape(n, n, 3)
    assert plane[0, -1, 0] > plane[0, 0, 0] and plane[-1, 0, 1] > plane[0, 0, 1]
    z = plane[:, :, 2]
    result = np.array([[np.std(np.diff(z, n=i, axis=a)) for a in (1, 0)] for i in (1, 2)])
    print("First and second difference standard deviation along X and Y", result, flush=True)
    return result


full = stats()
sea.wave_scale_min = 0.3
smooth = stats()
assert np.all(smooth[1] < 0.5 * full[1])
sea.wave_scale_min = 0
sea.wave_alignment = 1
h = stats()
sea.wave_direction = np.pi / 2
v = stats()
# Directional dominance can flip with unequal magnitudes for a fixed random seed.
assert np.all(h[:, 0] > h[:, 1]) and np.all(v[:, 1] > v[:, 0])
assert h[1, 0] > 2 * h[1, 1] and v[1, 1] > 2 * v[1, 0]
print(
    "PASS: Grid follows viewport resolution, chop moves XY, short wave filtering reduces curvature and a quarter turn swaps the dominant slope"
)
