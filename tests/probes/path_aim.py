# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Quantify the effect of evaluating the camera aim before and after a path."""

import math

import bpy
from bpy_extras.object_utils import world_to_camera_view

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
scene.render.resolution_x = w = 1600
scene.render.resolution_y = h = 900
scene.render.resolution_percentage = 100


def add(name, data=None):
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    return ob


target = add("Sight")
target.location = (0, 1, 1.5)
focus = add("Sharp detail")
focus.location = (0, -1, 1.5)
track = add("Rail", bpy.data.curves.new("Rail", "CURVE"))
track.data.dimensions = "3D"
track.data.use_path = True
track.data.resolution_u = 48
spline = track.data.splines.new("BEZIER")
spline.bezier_points.add(2)
for p, loc in zip(spline.bezier_points, [(-3, -8, 2), (0, -6, 1.7), (3, -8, 1.3)]):
    p.co = loc
    p.handle_left_type = p.handle_right_type = "AUTO"


def view(label, order):
    c = add(label, bpy.data.cameras.new(label))
    c.data.lens = 40
    c.data.dof.use_dof = True
    c.data.dof.focus_object = focus
    c.parent = add(label + " carriage")
    c.rotation_euler.x = math.pi / 2
    for kind in order:
        k = c.constraints.new(kind)
        if kind == "TRACK_TO":
            k.target = target
            k.track_axis = "TRACK_NEGATIVE_Z"
            k.up_axis = "UP_Y"
        else:
            k.target = track
            k.use_fixed_location = True
            k.use_curve_follow = True
            k.forward_axis = "FORWARD_Y"
            k.up_axis = "UP_Z"
            for f, fac in [(1, 0), (25, 1)]:
                k.offset_factor = fac
                k.keyframe_insert(data_path="offset_factor", frame=f)
    return c


a = view("Aim last", ["FOLLOW_PATH", "TRACK_TO"])
b = view("Aim first", ["TRACK_TO", "FOLLOW_PATH"])
scene.camera = a
errors, wrong, centers, distances = [], [], [], []
for i in range(49):
    scene.frame_set(1 + i // 2, subframe=0.5 * (i % 2))
    g = bpy.context.evaluated_depsgraph_get()
    ca, cb = [o.evaluated_get(g) for o in (a, b)]
    centers.append((ca.matrix_world.translation - cb.matrix_world.translation).length)
    for cam, report in [(ca, errors), (cb, wrong)]:
        assert all(k.is_valid for k in cam.constraints)
        uv = world_to_camera_view(scene, cam, target.location)
        report.append(math.hypot(w * (uv.x - 0.5), h * (uv.y - 0.5)) if uv.z > 0 else math.inf)
    z = -(ca.matrix_world.normalized().inverted() @ focus.location).z
    assert ca.data.dof.focus_object.name == focus.name and z > 0
    distances.append(z)
print(
    "Max translation difference",
    max(centers),
    "max aim error px",
    max(errors),
    "reversed > 100px",
    sum(e > 100 for e in wrong),
    "behind",
    sum(math.isinf(e) for e in wrong),
    "focus depths",
    min(distances),
    max(distances),
)
assert max(centers) < 0.0001 and max(errors) < 0.002
assert sum(e > 100 for e in wrong) > 30
assert max(distances) - min(distances) > 1.5
print("PASS: evaluate camera travel before a final independent aim")
