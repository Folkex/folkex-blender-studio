# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish a clear bore from local interference around a coiled bar."""

from math import cos, sin, tau

import bpy
from mathutils.bvhtree import BVHTree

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


def coil(rise):
    points = []
    quads = []
    count = 144
    sides = 12
    for i in range(count + 1):
        t = 1.125 * i / count
        for j in range(sides):
            phase = tau * j / sides
            r = 0.024 + 0.003 * cos(phase)
            points.append((r * cos(tau * t), r * sin(tau * t), rise * t + 0.003 * sin(phase)))
            if i:
                a = (i - 1) * sides + j
                b = (i - 1) * sides + (j + 1) % sides
                quads.append((a, a + sides, b + sides, b))
    faces = quads + [tuple(range(sides)), tuple(reversed(range(count * sides, len(points))))]
    mesh = bpy.data.meshes.new("Bar")
    mesh.from_pydata(points, [], faces)
    mesh.update()
    assert not mesh.validate()
    assert len(mesh.vertices) - len(mesh.edges) + len(mesh.polygons) == 2
    bvh = BVHTree.FromPolygons(points, faces)
    assert bvh.ray_cast((0, 0, -0.05), (0, 0, 1), 0.1)[2] is None
    assert bvh.ray_cast((-0.024, 0, -0.05), (0, 0, 1), 0.1)[2] is not None
    contacts = [(i, j) for i, j in bvh.overlap(bvh) if i < j and set(faces[i]).isdisjoint(faces[j])]

    # The two sample straps occupy the same azimuth at different radii.
    def strip(x):
        panel = [
            (x, y, z) for y, z in [(-0.006, -0.02), (0.006, -0.02), (0.006, 0.02), (-0.006, 0.02)]
        ]
        return bool(bvh.overlap(BVHTree.FromPolygons(panel, [(0, 1, 2, 3)])))

    assert strip(-0.023) and not strip(-0.018)
    print(round(rise * 1000, 1), len(contacts))
    return bool(contacts)


assert coil(0.004) and not coil(0.008)
print("PASS: an open bore can hide end and strap intersections")
