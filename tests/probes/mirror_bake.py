# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""When is baking subdivision with a live Mirror safe for two simple cages?"""

import bpy
from mathutils import kdtree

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
plane = bpy.data.objects.new("Assembly center", None)
scene.collection.objects.link(plane)
print(
    "Sculpt settings",
    [
        p.identifier
        for p in scene.tool_settings.sculpt.bl_rna.properties
        if "deform" in p.identifier
    ],
)


def sample(obj):
    bpy.context.view_layer.update()
    live = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    return [live.matrix_world @ v.co for v in live.data.vertices], len(live.data.polygons)


def distance(a, b):
    tree = kdtree.KDTree(len(a))
    for i, p in enumerate(a):
        tree.insert(p, i)
    tree.balance()
    return max(tree.find(p)[2] for p in b)


def check(joined, bake, taper):
    # A separate block and a half block with an open boundary on the mirror plane.
    bpy.ops.mesh.primitive_cube_add(size=2, location=(1 if joined else 2.5, 0, 0))
    obj = bpy.context.object
    if joined:
        import bmesh

        bm = bmesh.new()
        bm.from_mesh(obj.data)
        side = [f for f in bm.faces if f.normal.x < -0.9]
        assert len(side) == 1
        bmesh.ops.delete(bm, geom=side, context="FACES_ONLY")
        if taper:
            for v in bm.verts:
                if v.co.x > 0:
                    v.co.y *= 0.4
        bm.to_mesh(obj.data)
        bm.free()
        obj.data.update()
    mir = obj.modifiers.new("Reflection", "MIRROR")
    mir.mirror_object = plane
    mir.use_mirror_merge = joined
    sub = obj.modifiers.new("Smooth", "SUBSURF")
    sub.levels = 2
    sub.render_levels = 2
    a, n = sample(obj)
    if bake:
        assert bpy.ops.object.modifier_apply(modifier=sub.name) == {"FINISHED"}
    else:
        assert bpy.ops.object.modifier_move_up(modifier=sub.name) == {"FINISHED"}
    b, m = sample(obj)
    delta = max(distance(a, b), distance(b, a))
    print(
        "taper" if taper else "connected" if joined else "separate",
        "bake" if bake else "reorder",
        len(a),
        len(b),
        n,
        m,
        round(delta, 6),
    )
    assert n == m
    if taper:
        assert delta > 0.01
    else:
        assert delta < 1e-5 and len(a) == len(b)
    assert obj.modifiers.get("Reflection") is not None
    return delta


for joined, taper in ((False, False), (True, False), (True, True)):
    assert abs(check(joined, False, taper) - check(joined, True, taper)) < 1e-5
print("PASS: mirror seams before subdivision")
