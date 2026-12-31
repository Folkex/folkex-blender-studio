# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check missing and wrong-side hits independently on three open regions."""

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


def patches(name, rows, scale):
    points, faces = [], []
    for x, z, width in rows:
        first = len(points)
        points.extend(
            (scale * (x + i * width), scale * j * width, scale * z)
            for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))
        )
        faces.append(tuple(range(first, first + 4)))
    data = bpy.data.meshes.new(name)
    data.from_pydata(points, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def assess(scale, negative, limit):
    support = patches(
        "Open support", [(-0.2, 0.03, 0.07), (0, -0.016, 0.07), (0, -0.20, 0.35)], scale
    )
    obj = patches("Coupons", [(x, 0, 0.02) for x in (-0.2, 0, 0.2)], scale)
    fit = obj.modifiers.new("Find surface", "SHRINKWRAP")
    fit.target = support
    fit.wrap_method = "PROJECT"
    fit.use_project_x = fit.use_project_y = fit.use_project_z = False
    fit.use_positive_direction = True
    fit.use_negative_direction = negative
    fit.project_limit = limit
    bpy.context.view_layer.update()
    mesh = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    actual = [round(v.co.z / scale, 5) for v in mesh.vertices]
    assert len(actual) == 12 and all(v.co.z == 0 for v in obj.data.vertices)
    assert all(len(set(actual[i : i + 4])) == 1 for i in (0, 4, 8))
    print(scale, negative, limit, actual[::4])
    return actual[::4]


assert assess(1, False, 0) == [0.03, 0, 0]
assert assess(1, True, 0) == [0.03, -0.016, -0.2]
assert assess(1, True, 0.012) == [0, 0, 0]
assert assess(1, True, 0.12) == [0.03, -0.016, 0]
assert assess(0.25, True, 0.12) == [0.03, -0.016, -0.2]
assert assess(0.25, True, 0.03) == [0.03, -0.016, 0]
print("PASS: bounded projection preserves local fits and rejects the rear wall at both scales")
