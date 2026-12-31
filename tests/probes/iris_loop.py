# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure iris loop movement on synthetic UV globes. No source assets."""

from math import cos, pi, sin

import bpy
from mathutils import Matrix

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


def check(n, fraction):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=n, radius=1)
    obj = bpy.context.object
    mesh = obj.data
    mesh.transform(Matrix.Rotation(pi / 2, 4, "X"))
    angle = pi / 4
    step = pi / n
    rings = [
        [v for v in mesh.vertices if abs(-v.co.y - cos(a)) < 1e-5] for a in (angle, angle + step)
    ]
    assert all(len(row) == 32 for row in rings)
    adjacent = {frozenset(e.vertices) for e in mesh.edges}
    pairs = [
        (v, next(w for w in rings[1] if frozenset((v.index, w.index)) in adjacent))
        for v in rings[0]
    ]
    radius = (1 - 2 * fraction * (1 - fraction) * (1 - cos(step))) ** 0.5
    # A linear edge interpolation is independent of viewport and keyboard settings.
    for v, w in pairs:
        v.co = v.co.lerp(w.co, fraction)
    mesh.update()
    assert max(abs(v.co.length - radius) for v, w in pairs) < 2e-6
    projected = [(v.co.x**2 + v.co.z**2) ** 0.5 for v, w in pairs]
    before = sum(projected) / 32
    for v, w in pairs:
        v.co.normalize()
    mesh.update()
    assert max(abs(v.co.length - 1) for v in mesh.vertices) < 2e-6
    width = sum((v.co.x**2 + v.co.z**2) ** 0.5 for v, w in pairs) / 32
    assert abs(before / width - radius) < 2e-6
    if fraction == 0.5:
        assert abs(width - sin(angle + step / 2)) < 2e-6
    print(
        n,
        fraction,
        "inset",
        round(1 - radius, 8),
        "projected ring radii",
        round(before, 6),
        round(width, 6),
    )
    return 1 - radius


for f in (0.25, 0.5, 0.75):
    a, b, c = [check(n, f) for n in (8, 16, 32)]
    assert a > b > c > 0 and 3.9 < b / c < 4.01
    if f == 0.5:
        assert abs(b - 0.004815273) < 1e-8
print("PASS: iris loop chord and projection")
