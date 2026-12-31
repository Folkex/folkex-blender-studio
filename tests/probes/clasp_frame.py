# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish a static snap, a scaling locator, and an edit to a paired clasp."""

from math import pi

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


def control(name):
    ob = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(ob)
    return ob


plane = control("Coat frame")
plane.location = (0.21, -0.32, 0.7)
plane.rotation_euler[2] = pi / 5
anchor = control("Attachment")
anchor.empty_display_size = 0.005
bpy.context.view_layer.update()
source = Vector((0.45, 0.02, 0.22))
normal = Vector((0.6, 0, 0.8))


def surface(bump):
    return plane.matrix_world @ (source + normal * bump)


anchor.location = surface(0)
anchor.rotation_euler = ((plane.matrix_world.to_3x3() @ normal).to_track_quat("Z", "Y")).to_euler()
bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.02, depth=0.004, location=(0, 0, 0))
pin = bpy.context.object
pin.name = "Pair"
constraint = pin.constraints.new(type="COPY_TRANSFORMS")
constraint.target = anchor
constraint.owner_space = constraint.target_space = "WORLD"
mirror = pin.modifiers.new("Other side", "MIRROR")
mirror.mirror_object = plane
mirror.use_mirror_merge = False


def check(bump, expected_radius, expected_gap):
    bpy.context.view_layer.update()
    obj = pin.evaluated_get(bpy.context.evaluated_depsgraph_get())
    assert len(obj.data.vertices) == 48
    placement = plane.matrix_world.inverted() @ obj.matrix_world
    assert (placement.to_3x3() @ Vector((0, 0, 1))).normalized().dot(normal) > 0.99999
    points = [placement @ v.co for v in obj.data.vertices]
    for side in (1, -1):
        half = [Vector((side * p.x, p.y, p.z)) for p in points if side * p.x > 0]
        assert len(half) == 24
        center = sum(half, Vector((0, 0, 0))) / len(half)
        gap = (source + normal * bump - center).length
        radial = [(p - center).cross(normal).length for p in half]
        print(side, "distance to fixture", round(gap, 6), "radius", round(max(radial), 6))
        assert (
            abs(gap - expected_gap) < 1e-6 and max(abs(d - expected_radius) for d in radial) < 1e-6
        )


check(0, 0.02, 0)
anchor.empty_display_size = 0.1
check(0, 0.02, 0)
anchor.scale = (1.5,) * 3
check(0, 0.03, 0)
anchor.scale = (1, 1, 1)
check(0.012, 0.02, 0.012)
anchor.location = surface(0.012)
check(0.012, 0.02, 0)
pin.data.transform(Matrix.Diagonal((0.85, 0.85, 1, 1)))
pin.data.update()
check(0.012, 0.017, 0)
assert pin.location.length == 0
print("PASS: mirrored clasp centers need a new snap when their support moves")
