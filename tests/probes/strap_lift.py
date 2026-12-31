# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check solidified strap clearance on flat and faceted cloth in metres."""

from math import cos, radians, sin

import bpy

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


def strip(angle, strength, scale=1.0):
    a = radians(angle)
    xz = [(-0.04 * cos(a), -0.04 * sin(a)), (0.0, 0.0), (0.04 * cos(a), -0.04 * sin(a))]
    mesh = bpy.data.meshes.new("Path")
    mesh.from_pydata(
        [(x, y, z) for x, z in xz for y in (-0.01, 0.01)], [], [(0, 2, 3, 1), (2, 4, 5, 3)]
    )
    mesh.update()
    obj = bpy.data.objects.new("Webbing", mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.scale = (scale,) * 3
    lift = obj.modifiers.new("Lift", "DISPLACE")
    lift.direction = "NORMAL"
    lift.strength, lift.mid_level = strength, 0.5
    skin = obj.modifiers.new("Lining", "SOLIDIFY")
    skin.thickness, skin.offset = 0.005, -1.0
    skin.use_even_offset = False
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    assert len(ev.data.vertices) == 12
    pts = [ev.matrix_world @ v.co for v in ev.data.vertices]
    # Signed perpendicular distance of the two middle rows to either
    # of the original planes at the ridge. Positive points lie outside.
    mid = [p.z * cos(a) * 1000 for p in pts if abs(p.x) < 1e-7]
    assert len(mid) == 4
    return min(mid), max(mid)


def expect(actual, expected):
    assert all(abs(x - y) < 0.001 for x, y in zip(actual, expected, strict=True)), (
        actual,
        expected,
    )


low = strip(0, 0.005)
flush = strip(0, 0.010)
small = strip(0, 0.010, 0.5)
ridge = strip(30, 0.010)
print("Inner and outer distances in mm", low, flush, small, ridge)
expect(low, (-2.5, 2.5))
expect(flush, (0.0, 5.0))
expect(small, (0.0, 2.5))
expect(ridge, (0.0, 5 * cos(radians(30))))
print("PASS: strap lift and inward thickness")
