# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Determine how face area affects random distribution of legacy hair instances."""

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
pool = bpy.data.collections.new("Posts")
sc.collection.children.link(pool)
mesh = bpy.data.meshes.new("Axis")
mesh.from_pydata([(0, 0, 0), (0, 0, 1), (0.1, 0, 0)], [], [(0, 1, 2)])
post = bpy.data.objects.new("Axis", mesh)
pool.objects.link(post)
post.location = (0, 0, -20)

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
s.count = 2000
s.hair_length = 1
s.render_type = "COLLECTION"
s.instance_collection = pool
s.child_type = "NONE"
s.display_percentage = 100
s.use_advanced_hair = True
s.emit_from = "FACE"
s.distribution = "RAND"
s.use_emit_random = True
for even in [False, True]:
    s.use_even_distribution = even
    ratios = []
    for seed in (1, 11, 21):
        ps.seed = seed
        sc.frame_set(1)
        dg = bpy.context.evaluated_depsgraph_get()
        xs = [
            i.matrix_world.translation.x
            for i in dg.object_instances
            if i.is_instance and i.object.original == post
        ]
        assert len(xs) == 2000 and all(-3 <= x <= -2 or 1 <= x <= 5 for x in xs)
        ratios.append(sum(x > 0 for x in xs) / len(xs))
    print("Area weighting", even, "fraction of instances on wide face", ratios)
    assert all(abs(r - (0.8 if even else 0.5)) < 0.05 for r in ratios)
print("PASS: random scatter split by face count or by face area depending on even distribution")
