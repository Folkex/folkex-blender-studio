# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check whether copies actually follow a support whose radius varies along Z."""

from math import cos, hypot, sin, tau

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


def strip(name, runs):
    n = 48
    xyz = [(r * cos(tau * i / n), r * sin(tau * i / n), z) for z, r in runs for i in range(n)]
    faces = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(xyz, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def measure(order, slope):
    def target(z):
        return 0.043 - slope * z

    shell = strip("Support", [(z, target(z)) for z in (-0.01, 0.065)])
    ring = strip("Ring", [(0, 0.046), (0.002, 0.046)])
    for kind in order:
        mod = ring.modifiers.new(kind, kind)
        if kind == "ARRAY":
            mod.count = 6
            mod.use_relative_offset = False
            mod.use_constant_offset = True
            mod.constant_offset_displace = (0, 0, 0.01)
        else:
            mod.target = shell
            mod.wrap_method = "PROJECT"
            mod.use_project_x = mod.use_project_y = mod.use_project_z = False
            mod.use_positive_direction = mod.use_negative_direction = True
    bpy.context.view_layer.update()
    view = ring.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    heights = [[] for _ in range(6)]
    for v in view.vertices:
        x, y, z = v.co
        layer = round(z / 0.01)
        assert 0 <= layer < 6 and min(abs(z - layer * 0.01 - t) for t in (0, 0.002)) < 1e-6
        heights[layer].append(1000 * (hypot(x, y) - target(z)))
    assert all(len(h) == 96 for h in heights)
    errors = [round(max(map(abs, h)), 3) for h in heights]
    print(order, slope, "peak radial error per ring in mm", errors)
    return errors


for slope in (0, 0.2):
    assert measure(("ARRAY", "SHRINKWRAP"), slope) == [0] * 6
    assert measure(("SHRINKWRAP", "ARRAY"), slope) == [round(10 * i * slope, 3) for i in range(6)]
print("PASS: only projecting each repeat follows the taper")
