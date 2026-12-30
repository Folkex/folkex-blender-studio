# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Sample a linear mesh offset through a nonuniform, shared, fixed lattice."""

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
data = bpy.data.lattices.new("Offset field")
cage = bpy.data.objects.new("Field", data)
scene.collection.objects.link(cage)
data.points_u, data.points_v, data.points_w = 5, 3, 2
data.interpolation_type_u = "KEY_LINEAR"
data.interpolation_type_v = "KEY_LINEAR"
data.interpolation_type_w = "KEY_LINEAR"
xmin, xmax = min(p.co.x for p in data.points), max(p.co.x for p in data.points)
ymin, ymax = min(p.co.y for p in data.points), max(p.co.y for p in data.points)
cage.scale = (4 / (xmax - xmin), 2 / (ymax - ymin), 1)
for p in data.points:
    x = p.co.x * cage.scale.x
    y = p.co.y * cage.scale.y
    p.co_deform.z += 0.125 * (y + 1) * (4 - abs(x) * 2)
cards = []
for y in (-0.6, 0, 0.6):
    bpy.ops.mesh.primitive_grid_add(
        x_subdivisions=5, y_subdivisions=3, size=0.2, location=(0, y, 0)
    )
    obj = bpy.context.object
    assert len(obj.data.vertices) == (5 + 1) * (3 + 1)
    cards.append(obj)
    obj.shape_key_add(name="Flat")
    travel = obj.shape_key_add(name="Travel")
    for p in travel.data:
        p.co.x += 1.5
    for f, v in ((1, 0), (25, 1)):
        travel.value = v
        travel.keyframe_insert(data_path="value", frame=f)
    ad = obj.data.shape_keys.animation_data
    for layer in ad.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for curve in bag.fcurves:
                    for point in curve.keyframe_points:
                        point.interpolation = "LINEAR"
                    curve.update()
    obj.location.x = -0.75
    mod = obj.modifiers.new("Offset", "LATTICE")
    mod.object = cage
count = 0
worst = 0
for enabled in (False, True):
    for obj in cards:
        obj.modifiers[0].show_viewport = enabled
    for frame in range(1, 26):
        scene.frame_set(frame)
        dg = bpy.context.evaluated_depsgraph_get()
        means = []
        for obj in cards:
            ev = obj.evaluated_get(dg)
            assert len(ev.data.vertices) == len(obj.data.vertices)
            heights = []
            for p, q in zip(obj.data.vertices, ev.data.vertices):
                x, y, _ = obj.matrix_world @ p.co
                x += 1.5 * (frame - 1) / 24
                z = 0.125 * (y + 1) * (4 - abs(x) * 2) if enabled else 0
                got = ev.matrix_world @ q.co
                worst = max(worst, (got - Vector((x, y, z))).length)
                heights.append(got.z)
                count += 1
            means.append(sum(heights) / len(heights))
        if frame in (1, 13, 25):
            print(enabled, frame, *means, flush=True)
        if enabled:
            assert 0 < means[0] < means[1] < means[2]
print(count, worst, flush=True)
assert worst < 2e-6 and count == 3600
print("PASS: one linear shape channel sampled different displacements on three strips")
