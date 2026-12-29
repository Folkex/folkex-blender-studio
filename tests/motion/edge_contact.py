# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a rigid rectangular platform rocking on either or both of its axes."""

from itertools import product
from math import pi, radians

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
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

rig = bpy.data.objects.new("Platform", bpy.data.armatures.new("Platform"))
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
ed = rig.data.edit_bones


def support(name, loc, parent=None):
    b = ed.new(name)
    b.head = loc
    b.tail = Vector(loc) + Vector((0, 0.4, 0))
    if parent:
        b.parent = ed[parent]


support("Dial", (0, 2, 0))
pivots = [
    ("Far", (0, 0, -1), "x", -1),
    ("Near", (0, 0, 1), "x", 1),
    ("Left", (-0.5, 0, 0), "z", 1),
    ("Right", (0.5, 0, 0), "z", -1),
]
prev = None
for name, loc, axis, sign in pivots:
    support(name, loc, prev)
    prev = name
support("Deck", (0, 0, 0), prev)
bpy.ops.object.mode_set(mode="OBJECT")
p = rig.pose.bones
for b in p:
    b.rotation_mode = "XYZ"
for name, loc, axis, sign in pivots:
    c = p[name].constraints.new("COPY_ROTATION")
    c.target = rig
    c.subtarget = "Dial"
    c.target_space = c.owner_space = "LOCAL"
    c.use_x, c.use_y, c.use_z = axis == "x", False, axis == "z"
    c.euler_order = "XYZ"
    lim = p[name].constraints.new("LIMIT_ROTATION")
    lim.owner_space = "LOCAL"
    setattr(lim, "use_limit_" + axis, True)
    setattr(lim, "min_" + axis, min(0, pi * sign))
    setattr(lim, "max_" + axis, max(0, pi * sign))


def evaluate(a, b):
    p["Dial"].rotation_euler = (radians(a), 0, radians(b))
    bpy.context.view_layer.update()
    r = rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return r.matrix_world @ r.pose.bones["Deck"].matrix


samples = 0
worst = 0
for base, scale in ((0, 1), (32, 0.6), (-117, 1.8)):
    rig.matrix_world = (
        Matrix.Translation((1.5, -2, 0))
        @ Matrix.Rotation(radians(base), 4, "Z")
        @ Matrix.Rotation(pi / 2, 4, "X")
        @ Matrix.Scale(scale, 4)
    )
    flat = evaluate(0, 0)
    for a, b in product((-55, -15, -1, 0, 1, 15, 55), (-35, -10, -1, 0, 1, 10, 35)):
        pose = evaluate(a, b)
        for x, z in product((-0.5, 0.5), (-1, 1)):
            local = Vector((x, 0, z))
            hit = pose @ local
            ideal = flat @ local
            if x * b <= 0 and z * a >= 0:
                worst = max(worst, (hit - ideal).length)
            else:
                assert hit.z > 0.001, (a, b, hit)
        samples += 1
assert worst < 0.00001, worst
rig.matrix_world = Matrix.Rotation(pi / 2, 4, "X")
p["Left"].constraints[0].invert_z = True
p["Right"].constraints[0].invert_z = True
shift = (evaluate(0, 30) @ Vector((-0.5, 0, 1))).z
assert abs(shift - 0.5) < 1e-5, shift
print(samples, "poses, max contact error", worst, "opposite sign lifts support", shift)
print("PASS: combined signed support")
