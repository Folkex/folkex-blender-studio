# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure detail transfer weight near a protected moving boundary."""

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
b = bpy.context


def part(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    b.collection.objects.link(ob)
    return ob


guide = part("Guide", [(-6, -6, 1), (6, -6, 1), (6, 6, 1), (-6, 6, 1)], [(0, 1, 2, 3)])
o = part(
    "Strip",
    [(x, y, 0) for y in range(-2, 3) for x in range(-4, 5)],
    [(a, a + 1, a + 10, a + 9) for j in range(4) for i in range(8) for a in [j * 9 + i]],
)
b.view_layer.objects.active = o
o.select_set(True)
m = o.modifiers.new("Resolution", "MULTIRES")
for _ in range(2):
    assert bpy.ops.object.multires_subdivide(modifier=m.name) == {"FINISHED"}
m.levels = 2
p = o.modifiers.new("Detail", "SHRINKWRAP")
p.target = guide
p.wrap_method = "PROJECT"
p.use_project_z = True
p.use_positive_direction = True
p.use_negative_direction = False
p.offset = 0


def sample(exclude, extra, level, blur):
    m.levels = level
    g = o.vertex_groups.new(name="Protect" if exclude else "Transfer")
    for v in o.data.vertices:
        t = v.co.x - extra
        w = max(0, min(1, t * 0.5)) if blur else float(t > 0)
        if bool(w) or exclude:
            g.add([v.index], 1 - w if exclude else w, "REPLACE")
    p.vertex_group = g.name
    p.invert_vertex_group = exclude
    o.data.update()
    b.view_layer.update()
    ev = o.evaluated_get(b.evaluated_depsgraph_get())
    mid = {
        round(v.co.x, 3): round(v.co.z, 6)
        for v in ev.data.vertices
        if abs(v.co.y) < 1e-4 and abs(v.co.x) <= 3.1
    }
    print(level, extra, exclude, blur, [mid.get(x) for x in (0, 0.25, 0.5, 1, 2)])
    return mid


for extra in (0, 1):
    for level in (0, 2):
        for blur in (False, True):
            a = sample(True, extra, level, blur)
            c = sample(False, extra, level, blur)
            assert a == c
            assert len(a) == 6 * 2**level + 1
            for x, z in a.items():
                assert z == max(0, min(1, (x - extra) * (0.5 if blur else 1)))
            if level == 2:
                assert a[0] == 0 and a[0.25] == (0 if extra else (0.125 if blur else 0.25))
                assert a[0.5] == (0 if extra else (0.25 if blur else 0.5))
assert all(v.co.z == 0 for v in o.data.vertices)
print("PASS: multires detail falloff")
