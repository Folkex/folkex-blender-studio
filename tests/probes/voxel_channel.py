# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check whether a narrow channel survives object-space voxel sampling."""

import bmesh
import bpy
from mathutils import Matrix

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


def components(mesh):
    bm = bmesh.new()
    bm.from_mesh(mesh)
    try:
        assert all(e.is_manifold and e.is_contiguous for e in bm.edges)
        seen = set()
        count = 0
        for seed in bm.verts:
            if seed in seen:
                continue
            count += 1
            stack = [seed]
            while stack:
                v = stack.pop()
                if v in seen:
                    continue
                seen.add(v)
                stack.extend(e.other_vert(v) for e in v.link_edges)
        return count
    finally:
        bm.free()


def channel(pitch, gap, phase, fix=True):
    # Both closed bars live in one mesh, even when they overlap.
    bm = bmesh.new()
    for side in (-1, 1):
        x = side * (0.2 + gap / 2) + pitch * phase
        bmesh.ops.create_cone(
            bm,
            cap_ends=True,
            cap_tris=False,
            segments=48,
            radius1=0.2,
            radius2=0.2,
            depth=0.72,
            matrix=Matrix.Translation((x, 0, 0)),
        )
    mesh = bpy.data.meshes.new("Channel")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("Pair", mesh)
    bpy.context.scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    assert components(mesh) == 2
    mesh.remesh_voxel_size = pitch
    mesh.remesh_voxel_adaptivity = 0.0
    mesh.use_remesh_preserve_volume = False
    mesh.use_remesh_fix_poles = fix
    assert bpy.ops.object.voxel_remesh() == {"FINISHED"}
    result = components(obj.data)
    bpy.data.objects.remove(obj, do_unlink=True)
    return result


rows = {}
for pitch in (0.05, 0.025, 0.0125):
    for gap in (-0.05, 0.015, 0.035, 0.065, 0.12, 0.2):
        rows[pitch, gap] = [channel(pitch, gap, a / 4) for a in range(4)]
print("components", rows)
assert all(vals == [1] * 4 for (_, gap), vals in rows.items() if gap < 0)
assert all(vals == [2] * 4 for (_, gap), vals in rows.items() if gap > 0.19)
assert any(len(set(vals)) > 1 for vals in rows.values())
for pitch in (0.05, 0.025, 0.0125):
    without_fix = [channel(pitch, 0.065, a / 4, False) for a in range(4)]
    print(pitch, "fix off", without_fix)
    assert without_fix == rows[pitch, 0.065]
assert rows[0.05, 0.065] == [1] * 4
assert rows[0.025, 0.065] == [2, 2, 1, 2]
assert rows[0.0125, 0.065] == [2] * 4
print("PASS: voxel channel")
