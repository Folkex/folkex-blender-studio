# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure a nominally stationary border on a curved deformation field."""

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
scene = bpy.context.scene
field = bpy.data.lattices.new("Six rows")
cage = bpy.data.objects.new("Lean", field)
scene.collection.objects.link(cage)
field.points_u, field.points_v, field.points_w = 2, 2, 6
zs = sorted({p.co.z for p in field.points})
assert len(zs) == 6
for p in field.points:
    p.co_deform.x += zs.index(p.co.z) * 0.08
assert all(p.co_deform == p.co for p in field.points if p.co.z == zs[0])
mesh = bpy.data.meshes.new("Probe sheet")
coords = [(x, 0, z) for z in zs for x in (-0.25, 0, 0.25)]
mesh.from_pydata(coords, [], [(k, k + 1, k + 4, k + 3) for k in range(15) if k % 3 < 2])
sheet = bpy.data.objects.new("Sheet", mesh)
scene.collection.objects.link(sheet)
group = sheet.vertex_groups.new(name="Above base")
group.add(list(range(3, 18)), 1.0, "REPLACE")
deform = sheet.modifiers.new("Lean", "LATTICE")
deform.object = cage
worst = count = 0
for mode in ("KEY_LINEAR", "KEY_BSPLINE"):
    field.interpolation_type_w = mode
    for masked in (False, True):
        deform.vertex_group = group.name if masked else ""
        bpy.context.view_layer.update()
        geo = sheet.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
        offsets = []
        for idx, (point, (x, y, z)) in enumerate(zip(geo.vertices, coords)):
            level = idx // 3
            predicted = level * 0.08
            if mode == "KEY_BSPLINE":
                if level == 0 and not masked:
                    predicted += 0.08 / 6
                if level == 5:
                    predicted -= 0.08 / 6
            dx = point.co.x - x
            offsets.append(dx)
            worst = max(worst, abs(dx - predicted), abs(point.co.y - y), abs(point.co.z - z))
            count += 1
        print(mode, masked, [round(x, 7) for x in offsets[1::3]], flush=True)
print(count, worst, flush=True)
assert count == 72 and worst < 2e-6
print("PASS: a weight mask holds the first row under B-spline interpolation")
