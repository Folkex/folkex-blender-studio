# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate a static body guide from a known two-point load on flat ground."""

import math
from itertools import permutations

import bpy

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene


def marker(name, parent, xyz):
    obj = bpy.data.objects.new(name, None)
    scene.collection.objects.link(obj)
    obj.parent = parent
    obj.location = xyz
    return obj


def area(a, b, c):
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)


def classify(tri, pt):
    a, b, c = tri
    den = area(a, b, c)
    # Relative to squared span, allowing for evaluated float32 transforms.
    span2 = max((u.x - v.x) ** 2 + (u.y - v.y) ** 2 for u, v in ((a, b), (b, c), (c, a)))
    if abs(den) <= 2e-6 * span2:
        return "degenerate"
    nearest = min(area(pt, b, c) / den, area(a, pt, c) / den, area(a, b, pt) / den)
    return "outside" if nearest < -2e-6 else "edge" if nearest <= 2e-6 else "inside"


root = marker("Plane", None, (4, -7, 0))
pads = [marker("Support", root, p) for p in ((-1, 0, 0), (1, 0, 0), (0, 2, 0))]
guide = marker("Body guide", root, (0, 1, 1))
load = marker("Offset mass", root, (2, 1, 2))
trials = 0
for yaw in (0, 0.45, math.pi / 2, -2.3):
    root.rotation_euler.z = yaw
    for size in (0.5, 1, 2):
        root.scale = (size,) * 3
        bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get()

        def pos(ob):
            return ob.evaluated_get(dg).matrix_world.translation.copy()

        a, b, c = map(pos, pads)
        g, m = pos(guide), pos(load)
        mid = (a + b) * 0.5
        print(yaw, size, "midpoint signed double area", area(a, b, mid))
        assert classify((a, b, mid), g) == "degenerate"
        assert classify((b, b, b), g) == "degenerate"
        for tri in permutations((a, b, c)):
            assert classify(tri, g) == "inside"
            for mass, expected in ((0, "inside"), (1, "inside"), (2, "edge"), (6, "outside")):
                center = (6 * g + mass * m) / (6 + mass)
                assert classify(tri, center) == expected, (
                    yaw,
                    size,
                    mass,
                    center,
                    classify(tri, center),
                )
                trials += 1
print("Cases", trials, "over 12 placements, 6 windings and orders, 4 loads")
assert trials == 288
print("PASS: static marker and weighted load")
