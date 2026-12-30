# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check parent mask and local vertical on a sloped legacy hair emitter."""

from math import cos, radians, sin, sqrt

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
mesh.from_pydata([(0, 0, 0), (0, 0, 1), (0.1, 0, 0)], [], [(0, 1, 2)])
post = bpy.data.objects.new("Axis", mesh)
pool.objects.link(post)
post.location = (0, 0, -20)
bpy.ops.mesh.primitive_grid_add(x_subdivisions=12, y_subdivisions=4, size=4)
src = bpy.context.object
for p in src.data.vertices:
    p.co.z = 0.5 * p.co.x
src.data.update()
for sign, label in [(-1, "West"), (1, "East")]:
    group = src.vertex_groups.new(name=label)
    ids = [v.index for v in src.data.vertices if sign * v.co.x > 0.6]
    group.add(ids, 1.0, "REPLACE")
bpy.ops.object.particle_system_add()
ps = src.particle_systems[0]
s = ps.settings
s.type = "HAIR"
s.count = 40
s.hair_length = 1
s.render_type = "COLLECTION"
s.instance_collection = pool
s.particle_size = 0.2
s.use_advanced_hair = True
s.use_rotations = True
s.use_rotation_instance = True
s.use_scale_instance = True
s.child_type = "NONE"
s.display_percentage = 100
checks = 0
worst = 0.0
for groupname in ["West", "East"]:
    ps.vertex_group_density = groupname
    reference = None
    for axis in ["GLOB_Y", "NOR", "GLOB_Z"]:
        s.rotation_mode = axis
        for tilt in (0, 30):
            post.rotation_euler.x = radians(tilt)
            sc.frame_set(1)
            dg = bpy.context.evaluated_depsgraph_get()
            mats = [
                i.matrix_world.copy()
                for i in dg.object_instances
                if i.is_instance and i.object.original == post
            ]
            xs = [m.translation.x for m in mats]
            ups = [(m.to_3x3() @ Vector((0, 0, 1))).normalized() for m in mats]
            assert len(mats) == s.count == 40
            if groupname == "West":
                assert max(xs) < -1 / 3
            else:
                assert min(xs) > 1 / 3
            if reference is None:
                reference = [m.translation.copy() for m in mats]
            c, t = cos(radians(tilt)), sin(radians(tilt))
            predicted = Vector(
                {
                    "GLOB_Y": (t, 0, c),
                    "GLOB_Z": (-c, -t, 0),
                    "NOR": (2 * c / sqrt(5), t, c / sqrt(5)),
                }[axis]
            )
            for origin, m, up in zip(reference, mats, ups):
                worst = max(worst, (m.translation - origin).length, (up - predicted).length)
                checks += 1
            print(groupname, axis, tilt, len(mats), tuple(round(f, 5) for f in ups[0]))
print("instances", checks, "maximum discrepancy", worst)
assert checks == 480 and worst < 0.00002
print("PASS: both painted regions held their roots while source orientation changed the post axis")
