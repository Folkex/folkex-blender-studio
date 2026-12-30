# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check how a tracking constraint on a source card reaches scattered copies."""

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


bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
pool = bpy.data.collections.new("Posts")
sc.collection.children.link(pool)
mesh = bpy.data.meshes.new("Axis")
mesh.from_pydata([(-0.1, 0, 0), (-0.1, 0, 1), (0.1, 0, 1), (0.1, 0, 0)], [], [(0, 1, 2, 3)])
post = bpy.data.objects.new("Axis", mesh)
pool.objects.link(post)
post.location = (0, 0, 0)

land = bpy.data.meshes.new("Two plots")
land.from_pydata(
    [(-3, 0, 0), (-2, 0, 0), (-2, 1, 0), (-3, 1, 0), (1, 0, 0), (5, 0, 0), (5, 1, 0), (1, 1, 0)],
    [],
    [(0, 1, 2, 3), (4, 5, 6, 7)],
)
land.update()
src = bpy.data.objects.new("Plots", land)
sc.collection.objects.link(src)
bpy.context.view_layer.objects.active = src
src.select_set(True)
bpy.ops.object.particle_system_add()
ps = src.particle_systems[0]
s = ps.settings
s.type = "HAIR"
s.count = 240
s.hair_length = 1
s.render_type = "COLLECTION"
s.instance_collection = pool
s.child_type = "NONE"
s.display_percentage = 100
s.use_advanced_hair = True
s.emit_from = "FACE"
s.distribution = "RAND"
s.use_emit_random = True

cam = bpy.data.objects.new("Eye", bpy.data.cameras.new("Eye"))
sc.collection.objects.link(cam)
sc.camera = cam
con = post.constraints.new("TRACK_TO")
con.target = cam
con.track_axis = "TRACK_Y"
con.up_axis = "UP_Z"
s.use_rotation_instance = True
s.use_rotations = True
s.rotation_mode = "NONE"
s.rotation_factor_random = 0
s.phase_factor = 0
s.phase_factor_random = 0
s.size_random = 0
s.particle_size = 1
normal = Vector((0, 1, 0))
up = Vector((0, 0, 1))


def sample(pos, yaw=0):
    cam.location = pos
    cam.rotation_euler = (math.pi / 2, 0, yaw)
    sc.frame_set(1)
    dg = bpy.context.evaluated_depsgraph_get()
    mat = post.evaluated_get(dg).matrix_world.copy()
    basis = mat.to_3x3().normalized()
    aim = basis @ normal
    assert (aim - Vector(pos).normalized()).length < 1e-5
    items = {
        i.persistent_id[0]: i.matrix_world.copy()
        for i in dg.object_instances
        if i.is_instance and i.object.original == post
    }
    assert len(items) == s.count

    def angle(a, b):
        return math.degrees(a.angle(b))

    axes = [m.to_3x3().normalized() @ normal for m in items.values()]
    offsets = [angle(v, Vector(pos) - m.translation) for v, m in zip(axes, items.values())]
    delta = max((n - aim).length for n in axes)
    print(
        "Camera",
        pos,
        yaw,
        "rotation",
        s.use_rotation_instance,
        "prototype delta",
        delta,
        "view errors",
        min(offsets),
        max(offsets),
        "up tilt",
        angle(up, basis @ up),
    )
    return items, axes, delta, max(offsets), angle(up, basis @ up)


a = sample((0, -5, 0))
b = sample((0, -5, 0), 1.7)
c = sample((4, -5, 0))
d = sample((0, -5, 5))
s.use_rotation_instance = False
e = sample((0, -5, 0))
f = sample((4, -5, 0))
for sample_set in [b, c, d, e, f]:
    assert sample_set[0].keys() == a[0].keys()
    assert (
        max((m.translation - sample_set[0][k].translation).length for k, m in a[0].items()) < 1e-5
    )
for sample_set in [a, b, c, d]:
    assert sample_set[2] < 1e-5
assert a[3] > 35 and a[4] < 0.01 and abs(d[4] - 45) < 0.01


def compare(x, y):
    return max((x[0][k].to_3x3() @ normal - y[0][k].to_3x3() @ normal).length for k in x[0])


assert compare(a, b) < 1e-5 and compare(a, c) > 0.5 and compare(e, f) < 1e-5
print("PASS: source tracking shares orientation across scattered cards and preserves their roots")
