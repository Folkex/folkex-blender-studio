# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check the difference between board pitch and usable openings in a scaled run."""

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


def sample(width, relative, scale):
    bpy.ops.mesh.primitive_cube_add(size=1)
    board = bpy.context.object
    for v in board.data.vertices:
        v.co.y *= width
    board.scale.y = scale
    board.rotation_euler.z = math.radians(35)
    m = board.modifiers.new("Row", "ARRAY")
    m.count = 8
    m.use_relative_offset = relative
    m.use_constant_offset = not relative
    m.relative_offset_displace = (0, 2, 0)
    m.constant_offset_displace = (0, 4, 0)
    e = board.evaluated_get(bpy.context.evaluated_depsgraph_get())
    axis = (e.matrix_world.to_3x3() @ Vector((0, 1, 0))).normalized()
    # Group vertices by connected component so overlapping ranges remain distinct.
    import bmesh

    bm = bmesh.new()
    bm.from_mesh(e.data)
    unused = set(bm.verts)
    intervals = []
    while unused:
        todo = [unused.pop()]
        positions = []
        while todo:
            v = todo.pop()
            positions.append(axis.dot(e.matrix_world @ v.co))
            for edge in v.link_edges:
                w = edge.other_vert(v)
                if w in unused:
                    unused.remove(w)
                    todo.append(w)
        assert len(positions) == 8
        intervals.append((min(positions), max(positions)))
    bm.free()
    intervals.sort()
    assert len(intervals) == 8
    steps = []
    for a, b in zip(intervals, intervals[1:]):
        pitch = (sum(b) - sum(a)) / 2
        gap = b[0] - a[1]
        expected = (width * 2 if relative else 4) * scale
        assert abs(pitch - expected) < 0.00002
        assert abs(gap - (expected - width * scale)) < 0.00002
        steps.append((pitch, gap))
    print(width, relative, scale, [round(x, 4) for x in steps[0]])
    return steps[0]


for relative in (True, False):
    for width in (2, 3, 4.5):
        sample(width, relative, 1)
        sample(width, relative, 0.25)
print("PASS: measure spacing and the free opening separately")
