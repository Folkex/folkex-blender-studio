# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure directional projection and clearance on synthetic surfaces."""

from itertools import product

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
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

bpy.ops.wm.read_factory_settings(use_empty=True)


def mesh(name, v, f):
    data = bpy.data.meshes.new(name)
    data.from_pydata(v, [], f)
    data.update()
    o = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(o)
    return o


corners = [(-3, -3), (3, -3), (3, 3), (-3, 3)]
flat = mesh("Single face", [(x, y, 0) for x, y in corners], [(0, 1, 2, 3)])
slope = mesh("Slope", [(x, y, x) for x, y in corners], [(0, 1, 2, 3)])
bpy.ops.object.armature_add()
rig = bpy.context.object
bone = rig.pose.bones[0]
c = bone.constraints.new("SHRINKWRAP")
c.target = flat
c.shrinkwrap_type = "PROJECT"
c.project_axis_space = "WORLD"
c.project_axis = "NEG_Z"
c.wrap_mode = "ON_SURFACE"


def at(z):
    rig.location = (0, 0, z)
    bpy.context.view_layer.update()
    pb = rig.evaluated_get(bpy.context.evaluated_depsgraph_get()).pose.bones[0]
    return rig.matrix_world @ pb.head


hits = {}
for opposite, invert, face in product([False, True], [False, True], ["OFF", "BACK", "FRONT"]):
    c.use_project_opposite = opposite
    c.use_invert_cull = invert
    c.cull_face = face
    hits[opposite, invert, face] = [abs(at(z).z) < 1e-5 for z in [1.0, -1.0]]
    assert hits[opposite, invert, face] == [
        face != "FRONT",
        opposite and face != ("FRONT" if invert else "BACK"),
    ]
print("Observed hit above and below", hits)
c.use_project_opposite = False
c.use_invert_cull = False
c.cull_face = "OFF"
c.project_limit = 1.2
c.distance = 0.2
print("Below and beyond range", tuple(at(1.19)), tuple(at(1.21)))
assert abs(at(1.19).z - 0.2) < 1e-5 and abs(at(1.21).z - 1.21) < 1e-5
c.project_limit = 0.0
c.target = slope
for m in ["OUTSIDE_SURFACE", "ABOVE_SURFACE"]:
    c.wrap_mode = m
    hit = at(1.0)
    print(m, tuple(hit), "normal clearance", Vector((-1, 0, 1)).normalized().dot(hit))
    assert (
        abs(Vector((-1, 0, 1)).normalized().dot(hit) - (0.2 if m == "ABOVE_SURFACE" else 0.2 / (2**0.5)))
        < 1e-5
    )
print("PASS: projection sides and clearance")
