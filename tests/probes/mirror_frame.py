# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check how moving the local symmetry frame affects an unparented assembly."""

from math import radians

import bpy
from mathutils import Matrix, Vector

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
scene.tool_settings.transform_pivot_point = "MEDIAN_POINT"
p = Vector((0.68, 0.1, 1.82))
pieces = []
for i in range(3):
    bpy.ops.mesh.primitive_cube_add(size=0.11)
    obj = bpy.context.object
    obj.data.transform(Matrix.Translation(p + Vector((0.12 + 0.1 * i, 0, -0.22 - i * 0.24))))
    mod = obj.modifiers.new("Pair", "MIRROR")
    mod.use_mirror_merge = False
    pieces.append(obj)
anchor = bpy.data.objects.new("Stationary plane", None)
scene.collection.objects.link(anchor)
for obj in pieces:
    obj.select_set(True)
source = [[v.co.copy() for v in obj.data.vertices] for obj in pieces]


def error(a, b):
    return max(min((v - w).length for w in b) for v in a)


def check(label, expected):
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    residuals = []
    for obj, record in zip(pieces, expected, strict=True):
        live = obj.evaluated_get(dg)
        pts = [live.matrix_world @ v.co for v in live.data.vertices]
        assert len(pts) == 2 * len(record)
        assert error(record, pts) < 2e-6
        want = record + [Vector((-v.x, v.y, v.z)) for v in record]
        residuals.append(max(error(pts, want), error(want, pts)))
    print(label, *[round(r, 7) for r in residuals])
    return residuals


def apply(location, rotation):
    assert bpy.ops.object.transform_apply(location=location, rotation=rotation, scale=False) == {
        "FINISHED"
    }


assert max(check("baseline", source)) < 2e-6
for index, degree in enumerate((-19, 13, 28)):
    move = Matrix.Translation(p) @ Matrix.Rotation(radians(degree), 4, "Y") @ Matrix.Translation(-p)
    target = [[move @ v for v in vertices] for vertices in source]
    for obj in pieces:
        obj.matrix_world = move
    assert min(check("rotated", target)) > 0.1
    for obj in pieces:
        obj.modifiers[0].mirror_object = anchor
    assert max(check("fixed reference", target)) < 2e-6
    for obj in pieces:
        obj.modifiers[0].mirror_object = None
    apply(False, True)
    assert min(check("applied rotation", target)) > 0.1
    apply(True, False)
    assert max(check("applied rotation and location", target)) < 2e-6
    source = target
print("PASS: the source can stay correct while its reflected copy moves with the local plane")
