# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure instance root heights on both sides of a live mesh offset."""

import bpy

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
pool = bpy.data.collections.new("Markers")
sc.collection.children.link(pool)
mesh = bpy.data.meshes.new("Marker")
mesh.from_pydata([(0, 0, 0), (0, 0, 1), (0.1, 0, 0)], [], [(0, 1, 2)])
post = bpy.data.objects.new("Marker", mesh)
pool.objects.link(post)
post.location = (0, 0, -20)
bpy.ops.mesh.primitive_grid_add(x_subdivisions=8, y_subdivisions=8, size=4)
obj = bpy.context.object
dis = obj.modifiers.new("Raise", "DISPLACE")
dis.direction = "Z"
dis.mid_level = 0
bpy.ops.object.particle_system_add()
ps = obj.particle_systems[0]
s = ps.settings
s.type = "HAIR"
s.count = 40
s.hair_length = 1
s.render_type = "COLLECTION"
s.instance_collection = pool
s.child_type = "NONE"
s.display_percentage = 100
s.particle_size = 0.1
ref = None
checks = 0
for order in (0, 1, 0):
    bpy.ops.object.modifier_move_to_index(modifier=dis.name, index=order)
    assert obj.modifiers[order] == dis
    for stack in (False, True):
        s.use_modifier_stack = stack
        for strength in (1.25, -0.75):
            dis.strength = strength
            sc.frame_set(1)
            dg = bpy.context.evaluated_depsgraph_get()
            z = [v.co.z for v in obj.evaluated_get(dg).data.vertices]
            assert all(abs(h - strength) < 1e-5 for h in z)
            pts = [
                i.matrix_world.translation.copy()
                for i in dg.object_instances
                if i.is_instance and i.object.original == post
            ]
            assert len(pts) == s.count
            locs = [(round(p.x, 4), round(p.y, 4)) for p in pts]
            if ref is None:
                ref = locs
            print(order, stack, strength, min(x.z for x in pts), max(x.z for x in pts), ref == locs)
            assert ref == locs
            expected = 0.0 if order else strength
            assert all(abs(p.z - expected) < 1e-5 for p in pts)
            checks += len(pts)
assert checks == 480
print("PASS: hair roots follow the preceding displacement with either modifier stack flag")
