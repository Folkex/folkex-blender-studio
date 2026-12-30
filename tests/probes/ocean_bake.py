# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check signed vector components and foam history on an independent Ocean bake."""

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


def read_map(path, n):
    im = bpy.data.images.load(str(path), check_existing=False)
    assert im.is_float and tuple(im.size) == (n, n)
    im.colorspace_settings.name = "Non-Color"
    arr = np.empty(4 * n * n, dtype="f")
    im.pixels.foreach_get(arr)
    bpy.data.images.remove(im)
    assert np.isfinite(arr).all()
    return arr.reshape(n, n, 4)[:, :, :3].copy()


n = sea.resolution**2
sea.choppiness = 1
sea.use_foam = True
sea.foam_layer_name = "Crest"
sea.foam_coverage = 0.2
sea.frame_start = 1
sea.frame_end = 3
for f in (1, 2, 3):
    sea.time = 0.2 * f
    sea.keyframe_insert("time", frame=f)
axis = np.linspace(-12, 12, n + 1, dtype="f")
x, y = np.meshgrid(axis, axis)
base = np.stack((x, y, 0 * x), axis=-1)
live = [sample("GENERATE", 0, 0.2 * f, f).reshape(base.shape) - base for f in (1, 2, 3)]
with TemporaryDirectory() as tmp:
    target = Path(tmp)
    sea.filepath = str(target) + "/"
    sea.bake_foam_fade = 0.98
    sc.frame_set(1)
    import time

    assert bpy.ops.object.ocean_bake(modifier=sea.name, free=False) == {"FINISHED"}
    paths = [target / f"{kind}_{f:04d}.exr" for kind in ("disp", "foam") for f in (1, 2, 3)]
    # The background operator can return before its final EXR is closed.
    previous = None
    for attempt in range(300):
        time.sleep(0.1)
        if all(f.is_file() for f in paths):
            sizes = [f.stat().st_size for f in paths]
            if min(sizes) > 0 and sizes == previous:
                break
            previous = sizes
    else:
        raise AssertionError("Incomplete bake")
    disp = [read_map(f, n) for f in paths[:3]]
    foam = [read_map(f, n) for f in paths[3:]]
    for i, (d, a, p) in enumerate(zip(disp, foam, live)):
        expected = p[:-1, :-1, :]
        error = np.max(np.abs(d[:, :, [0, 2, 1]] - expected))
        wrong = np.max(np.abs(d - expected))
        print(i + 1, "swizzled, unswizzled, foam", error, wrong, a.min(), a.max(), flush=True)
        assert np.all(d.min((0, 1)) < 0) and np.all(d.max((0, 1)) > 0)
        assert error < 0.001 and wrong > 0.1
        assert a.min() >= 0 and a.max() <= 1 and np.ptp(a) > 0.05
        assert np.array_equal(a[:, :, 0], a[:, :, 1]) and np.array_equal(a[:, :, 1], a[:, :, 2])
        assert np.allclose(p[0], p[-1], atol=1e-5) and np.allclose(p[:, 0], p[:, -1], atol=1e-5)
    assert np.max(np.abs(foam[0] - foam[-1])) > 0.01
print(
    "PASS: Three paired Ocean EXRs reconstruct local XYZ from signed RBG and preserve an independent moving foam signal"
)
