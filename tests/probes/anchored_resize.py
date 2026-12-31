# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare constrained dimensions and world-space drift on a separate calibration block."""

import bpy
from mathutils import Vector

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
bpy.ops.mesh.primitive_cube_add(size=0.04)
part = bpy.context.object
anchor = bpy.data.objects.new("Mount", None)
bpy.context.collection.objects.link(anchor)
anchor.rotation_euler = (0.6, -0.4, 0.32)
constraint = part.constraints.new(type="COPY_TRANSFORMS")
constraint.target = anchor
constraint.target_space = constraint.owner_space = "WORLD"
origin = Vector((0, 0, 0))


def read():
    bpy.context.view_layer.update()
    sample = part.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m = sample.matrix_world.copy()
    points = [m @ v.co for v in sample.data.vertices]
    center = sum(points, origin.copy()) / len(points)
    assert (m.translation - center).length < 1e-6
    width = min((pt - points[0]).length for pt in points[1:])
    return center, width


for target in ((0.18, -0.24, 0.4), (-0.36, 0.48, 0.8)):
    anchor.location = target
    pos = Vector(target)
    for kind in ("REPLACE", "AFTER_FULL", "AFTER_SPLIT"):
        constraint.mix_mode = kind
        part.location = origin
        part.scale = (1,) * 3
        start, w = read()
        assert (start - pos).length < 1e-6 and abs(w - 0.04) < 1e-6
        part.scale = (0.25,) * 3
        end, w = read()
        print(kind, "drift", round((end - start).length, 6), "width", round(w, 6))
        assert (end - (pos * 0.25 if kind == "AFTER_FULL" else pos)).length < 1e-6
        assert abs(w - (0.04 if kind == "REPLACE" else 0.01)) < 1e-6
    offset = Vector((0.012, 0, 0))
    part.location = offset
    end, w = read()
    assert (end - (pos + offset)).length < 1e-6
print("PASS: split channels resize a centered block without moving its world target")
