# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check that a generated rim group scopes smoothing to both shell boundaries."""

import math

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

n = 7
points = [
    (i * 0.1, j * 0.1, 0.13 * math.exp(-((i - 3) ** 2 + (j - 3) ** 2)))
    for i in range(n)
    for j in range(n)
]
faces = [(i, i + n, i + n + 1, i + 1) for i in range(n * (n - 1)) if i % n < n - 1]
mesh = bpy.data.meshes.new("Panel")
mesh.from_pydata(points, [], faces)
mesh.update()
panel = bpy.data.objects.new("Cloth", mesh)
bpy.context.collection.objects.link(panel)
rim = panel.vertex_groups.new(name="Edge")
sub = panel.modifiers.new("Refine", "SUBSURF")
shell = panel.modifiers.new("Shell", "SOLIDIFY")
shell.offset = -1
shell.thickness = 0.04
shell.rim_vertex_group = rim.name


def measure():
    bpy.context.view_layer.update()
    result = panel.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    return (
        [v.co.copy() for v in result.vertices],
        {
            v.index
            for v in result.vertices
            if any(g.group == rim.index and g.weight > 0.99 for g in v.groups)
        },
        [tuple(face.vertices) for face in result.polygons],
    )


for level in (1, 2):
    sub.levels = level
    p, ids, top = measure()
    side = (n - 1) * (2**level)
    assert len(ids) == 8 * side and len(p) == 2 * (side + 1) ** 2
    smooth = panel.modifiers.new("Ease", "SMOOTH")
    smooth.iterations = 3
    smooth.factor = 0.5
    center = max(range(len(p)), key=lambda i: p[i].z)
    assert center not in ids
    for group in (rim.name, ""):
        smooth.vertex_group = group
        q, keys, after = measure()
        assert ids == keys and after == top
        delta = [(b - a).length for a, b in zip(p, q, strict=True)]
        moved = {i for i, d in enumerate(delta) if d > 1e-6}
        print(
            "Level",
            level,
            group or "All",
            len(p),
            "rim",
            len(ids),
            "moved",
            len(moved),
            "peak",
            delta[center],
        )
        if group:
            assert ids == moved and delta[center] < 1e-8
        else:
            assert moved > ids and delta[center] > 1e-4
    panel.modifiers.remove(smooth)
    assert not any(v.groups for v in panel.data.vertices)
print("PASS: output weights round both rims without moving the interior peak")
