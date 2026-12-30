# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a designated forefoot pivot in a planar turn with a raised heel."""

import math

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


scene = bpy.context.scene
radius = 0.2
angle = math.radians(90)
height = 0.12
tolerance = 0.000002


def key_pair(obj, data_path, axis, start, stop):
    for frame, value in [(3, start), (10, stop)]:
        getattr(obj, data_path)[axis] = value
        assert obj.keyframe_insert(data_path=data_path, index=axis, frame=frame)
    action = obj.animation_data.action
    curves = [
        f
        for layer in action.layers
        for strip in layer.strips
        for bag in strip.channelbags
        for f in bag.fcurves
    ]
    (curve,) = [f for f in curves if f.data_path == data_path and f.array_index == axis]
    for key in curve.keyframe_points:
        key.interpolation = "LINEAR"
    curve.update()


def fixture(mode):
    # Vertex 0 is the single intended contact on a flat stationary plane.
    mesh = bpy.data.meshes.new(mode)
    mesh.from_pydata([(radius, 0, -height), (0, -0.05, -0.04), (0, 0.05, -0.04)], [], [(0, 1, 2)])
    mesh.update()
    shoe = bpy.data.objects.new(mode, mesh)
    scene.collection.objects.link(shoe)
    shoe.location = (-radius, 0, height)
    if mode == "pivot":
        pivot = bpy.data.objects.new("Stationary support", None)
        scene.collection.objects.link(pivot)
        shoe.parent = pivot
        key_pair(pivot, "rotation_euler", 2, 0, angle)
    else:
        key_pair(shoe, "rotation_euler", 2, 0, angle)
        if mode == "chord":
            key_pair(shoe, "location", 0, -radius, 0)
            key_pair(shoe, "location", 1, 0, -radius)
    return shoe


shoes = [fixture(mode) for mode in ("pivot", "ankle", "chord")]
rows = {shoe.name: [] for shoe in shoes}
for i in range(29):
    scene.frame_set(3 + i // 4, subframe=0.25 * (i % 4))
    graph = bpy.context.evaluated_depsgraph_get()
    for shoe in shoes:
        obj = shoe.evaluated_get(graph)
        points = [obj.matrix_world @ v.co for v in obj.data.vertices]
        assert abs(points[0].z) < tolerance and min(p.z for p in points[1:]) > 0
        ankle = obj.matrix_world.translation
        travel = (ankle - Vector((-radius, 0, height))).length
        rows[shoe.name].append((travel, points[0].xy.length))

arc, fixed, chord = [rows[shoe.name] for shoe in shoes]
full = math.sqrt(2) * radius
assert abs(arc[-1][0] - full) < tolerance
assert max(err for travel, err in arc) < tolerance
assert max(travel for travel, err in fixed) < tolerance
assert abs(fixed[-1][1] - full) < tolerance
assert max(chord[0][1], chord[-1][1]) < tolerance
peak, sample = max((err, j) for j, (_, err) in enumerate(chord))
assert sample == 14 and abs(peak - radius * (1 - math.cos(angle / 2))) < tolerance
assert peak > max(chord[j][1] for j in range(0, 29, 4))
print(
    "Ankle travel and maximum planar support error",
    {
        name: (round(values[-1][0], 7), round(max(t[1] for t in values), 7))
        for name, values in rows.items()
    },
)
print("Peak at", 3 + sample / 4)
print("PASS: planar pivot and subframe slip")
