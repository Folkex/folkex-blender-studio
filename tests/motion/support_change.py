# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare clearance, fixed-point slip and changing support on a rocking pad."""

from math import cos, radians, sin

import bpy

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene
floor = bpy.data.objects.new("Platform", None)
scene.collection.objects.link(floor)
floor.location = (3, -8, 1.2)
mesh = bpy.data.meshes.new("Contact rectangle")
mesh.from_pydata([(-0.5, -0.2, 0), (0.5, -0.2, 0), (0.5, 0.2, 0), (-0.5, 0.2, 0)], [], [(0, 1, 2, 3)])
mesh.update()
pad = bpy.data.objects.new("Pad", mesh)
scene.collection.objects.link(pad)
pad.parent = floor
eps = 4e-6


def trial(mode, yaw, size, direction):
    floor.scale = (size,) * 3
    floor.rotation_euler.z = radians(yaw)
    worst_slip = worst_depth = worst_jump = 0
    previous = None
    count = 0
    for k in range(-12, 13):
        angle = direction * radians(30) * k / 12
        pad.rotation_euler.y = -angle
        side = 1 if angle > 0 else -1
        pad.location.x = 0.5 * side * (cos(angle) - 1) if mode == "rock" else 0
        pad.location.z = 0.5 * abs(sin(angle)) if mode != "fixed" else 0
        bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get()
        obj = pad.evaluated_get(dg)
        to_platform = floor.evaluated_get(dg).matrix_world.inverted() @ obj.matrix_world
        pts = [to_platform @ p.co for p in obj.data.vertices]
        zmin = min(p.z for p in pts)
        low = {i for i, p in enumerate(pts) if p.z <= zmin + eps}
        assert low == ({0, 3} if angle > 0 else {1, 2} if angle < 0 else {0, 1, 2, 3})
        # Use the first among tied vertices to demonstrate a false jump.
        marker = pts[min(low)]
        if previous is not None:
            worst_jump = max(worst_jump, (marker.xy - previous.xy).length)
        previous = marker.copy()
        worst_depth = max(worst_depth, -zmin)
        for i in low:
            worst_slip = max(worst_slip, (pts[i].xy - mesh.vertices[i].co.xy).length)
        count += 1
    expected_depth = 0.25 if mode == "fixed" else 0
    expected_slip = 0.5 * (1 - cos(radians(30))) if mode != "rock" else 0
    assert abs(worst_depth - expected_depth) < eps
    assert abs(worst_slip - expected_slip) < eps
    if mode == "rock":
        assert abs(worst_jump - 1) < eps
    print(
        mode,
        yaw,
        size,
        direction,
        "depth, fixed-point drift from flat, jump",
        worst_depth,
        worst_slip,
        worst_jump,
    )
    return count


samples = sum(
    trial(mode, yaw, size, direction)
    for mode in ("fixed", "lift", "rock")
    for yaw, size in ((0, 1), (48, 2), (-95, 0.5))
    for direction in (1, -1)
)
assert samples == 450
print("PASS: switching contact and marker identity")
