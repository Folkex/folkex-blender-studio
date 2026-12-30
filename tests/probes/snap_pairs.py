# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check one-sided edits on a displaced seam and symmetric outer rows."""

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
scene = bpy.context.scene
coords = [
    (x + 0.003 if x >= 0 else x, y, 0.12 * (1 - x * x))
    for y in (-1, 0, 1)
    for x in (-1, -0.5, 0, 0.5, 1)
]
faces = [(i, i + 1, i + 6, i + 5) for i in range(10) if i % 5 != 4]
mesh = bpy.data.meshes.new("Raised panel")
mesh.from_pydata(coords, [], faces)
mesh.update()
obj = bpy.data.objects.new("Tilted panel", mesh)
scene.collection.objects.link(obj)
obj.location = (3, 2, 5)
obj.rotation_euler.z = 0.58
obj.select_set(True)
bpy.context.view_layer.objects.active = obj
mesh.use_mirror_x = True
mesh.use_mirror_topology = False


def positions():
    return [v.co.copy() for v in mesh.vertices]


def mismatch():
    pts = positions()
    return max(
        (Vector((-p.x, p.y, p.z)) - pts[5 * (i // 5) + 4 - i % 5]).length for i, p in enumerate(pts)
    )


def snap(threshold):
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    assert bpy.ops.mesh.symmetry_snap(
        direction="NEGATIVE_X", threshold=threshold, factor=1.0, use_center=True
    ) == {"FINISHED"}
    bpy.ops.object.mode_set(mode="OBJECT")
    print("Snap", threshold, "residual", mismatch())


def corner_edit():
    before = positions()
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="DESELECT")
    bpy.ops.object.mode_set(mode="OBJECT")
    mesh.vertices[0].select = True
    bpy.ops.object.mode_set(mode="EDIT")
    assert bpy.ops.transform.translate(
        value=(0, 0, 0.07), mirror=True, use_proportional_edit=False
    ) == {"FINISHED"}
    bpy.ops.object.mode_set(mode="OBJECT")
    delta = [(p - q).length for p, q in zip(positions(), before, strict=True)]
    print("Changed vertices", [(i, round(d, 6)) for i, d in enumerate(delta) if d > 1e-6])
    assert max(min(abs(d - 0.07), abs(d)) for d in delta) < 1e-6
    for v, p in zip(mesh.vertices, before, strict=True):
        v.co = p
    mesh.update()
    return {i for i, d in enumerate(delta) if d > 1e-6}


print("Initial residual", mismatch())
assert abs(mismatch() - 0.006) < 1e-6
first = corner_edit()
snap(0.0001)
assert abs(mismatch() - 0.006) < 1e-6
second = corner_edit()
snap(0.012)
third = corner_edit()
assert first == second == {0} and third == {0, 4}
assert mismatch() < 1e-6 and max(abs(positions()[i].x) for i in (2, 7, 12)) < 1e-6
assert max((positions()[i] - Vector(coords[i])).length for i in (0, 1, 5, 6, 10, 11)) < 1e-6
print("PASS: local pairing restores mirrored corner edits on a rotated panel")
