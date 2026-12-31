# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish local shaping symmetry from assembly symmetry on offset parts."""

from math import radians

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
points = [
    (x * 0.03, -0.012 * (1 - x * x) * (1 - 0.25 * y * y), y * 0.04)
    for y in (-1, 0, 1)
    for x in (-1, 0, 1)
]
faces = [(i, i + 1, i + 4, i + 3) for i in (0, 1, 3, 4)]
mesh = bpy.data.meshes.new("Crown")
mesh.from_pydata(points, [], faces)
obj = bpy.data.objects.new("Tilted cap", mesh)
plane = bpy.data.objects.new("Body axis", None)
for ob in (obj, plane):
    bpy.context.scene.collection.objects.link(ob)
obj.select_set(True)
bpy.context.view_layer.objects.active = obj
obj.location = (0.12, 0.01, 0.61)
obj.rotation_euler[1] = radians(-8)
obj.scale = (1.1, 1.1, 1.1)
mod = obj.modifiers.new("Opposite side", "MIRROR")
mod.use_mirror_merge = False
bpy.context.view_layer.update()


def evaluate():
    bpy.context.view_layer.update()
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    out = [ev.matrix_world @ v.co for v in ev.data.vertices]
    assert len(out) == 18
    return out


def error(a, b):
    return max(min((x - y).length for y in b) for x in a)


def expected(original):
    frame = plane.matrix_world
    n = (frame.to_3x3() @ Vector((1, 0, 0))).normalized()
    return original + [v - 2 * n.dot(v - frame.translation) * n for v in original]


original = [obj.matrix_world @ v.co for v in mesh.vertices]
local = evaluate()
assert min(v.x for v in local) > 0 and error(local, original) < 1e-6
mod.mirror_object = plane
shared = evaluate()
assert sum(v.x < 0 for v in shared) == 9
assert error(expected(original), shared) < 1e-6
plane.location.x = 0.018
plane.rotation_euler[1] = radians(5)
posed = evaluate()
assert error(expected(original), posed) < 1e-6
assert error(posed, shared) > 0.01
print("Moved reference max shift", error(posed, shared))
mod.mirror_object = None
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
assert error(evaluate(), original) < 1e-6
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
applied = evaluate()
assert error(shared, applied) < 1e-6
assert error(posed, applied) > 0.01
assert error(original, [obj.matrix_world @ v.co for v in obj.data.vertices]) < 1e-6
print("PASS: applying transforms matches a world mirror but misses a tilted body plane")
