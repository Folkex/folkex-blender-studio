# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate shared mesh edits from local changes to a paired lattice."""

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
link = bpy.context.scene.collection.objects.link


def panel(name, start, z, width):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(
        [(x, y, z) for y in (-width, width) for x in (start, 0.42)], [], [(0, 1, 3, 2)]
    )
    mesh.update()
    return mesh


pad = panel("Support", -0.4, 0, 0.16)
strip = panel("Strip", 0.18, 0.03, 0.08)
pairs = []
for n in range(2):
    lat = bpy.data.lattices.new("Cage")
    lat.points_u = 5
    cage = bpy.data.objects.new("Control", lat)
    link(cage)
    span = max(p.co.x for p in lat.points) - min(p.co.x for p in lat.points)
    print("Local cage width", span)
    cage.scale.x = 1 / span
    cage.location.y = n * 1.3
    members = []
    for mesh in (pad, strip):
        obj = bpy.data.objects.new(mesh.name, mesh)
        link(obj)
        obj.location = cage.location
        obj.modifiers.new("Bend", "LATTICE").object = cage
        members.append(obj)
    pairs.append((cage, *members))
assert pad.users == strip.users == 2
left, base, cap = pairs[0]
right, other, top = pairs[1]


def snapshot():
    bpy.context.view_layer.update()
    graph = bpy.context.evaluated_depsgraph_get()
    result = []
    for obj in (base, cap, other, top):
        evaluated = obj.evaluated_get(graph)
        result.append([evaluated.matrix_world @ p.co for p in evaluated.data.vertices])
    return result


def change(initial):
    return [
        max((v - w).length for v, w in zip(group, start, strict=True))
        for group, start in zip(snapshot(), initial, strict=True)
    ]


def extend(amount):
    for p in left.data.points:
        p.co_deform = p.co + Vector((amount / left.scale.x if p.co.x > 0 else 0, 0, 0))
    left.data.update_tag()


before = snapshot()
pad.vertices[0].co.y += 0.05
pad.update()
shared = change(before)
print("Shared mesh edit", shared)
assert max(abs(a - b) for a, b in zip(shared, [0.05, 0, 0.05, 0], strict=True)) < 1e-6
rest = snapshot()
for distance in (0.12, -0.08):
    extend(distance)
    moved = change(rest)
    print("Local cage edit", moved)
    assert min(moved[:2]) > abs(distance) * 0.8 and max(moved[2:]) < 1e-6
    current = snapshot()
    for i in (1, 3):
        delta = [current[j][i] - rest[j][i] for j in (0, 1)]
        assert (delta[0] - delta[1]).length < 1e-6 and delta[0].x * distance > 0
    cap.modifiers[0].object = right
    wrong = change(rest)
    print("Strip assigned to adjacent cage", wrong)
    assert wrong[0] > abs(distance) * 0.8 and max(wrong[1:]) < 1e-6
    cap.modifiers[0].object = left
    extend(0)
    assert max(change(rest)) < 1e-6
print("PASS: shared base edits propagate while each lattice controls its own pair")
