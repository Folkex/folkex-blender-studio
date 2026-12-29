# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Inspect filtered skeleton topology and world motion on two independent child branches."""

import json
import struct
import tempfile
from pathlib import Path

import bpy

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

ctx = bpy.context


def sample(obj, frame):
    ctx.scene.frame_set(frame)
    ev = obj.evaluated_get(ctx.evaluated_depsgraph_get())
    return [(ev.matrix_world @ v.co).copy() for v in ev.data.vertices]


def run(enabled, filename):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = ctx.scene
    scene.frame_start = 1
    scene.frame_end = 3
    scene.render.fps = 24
    arm = bpy.data.armatures.new("Structure")
    rig = bpy.data.objects.new("Traveler", arm)
    scene.collection.objects.link(rig)
    ctx.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    for name, x, y in [("Base", 0, 0), ("Left", -2, 1), ("Right", 2, 1), ("Helper", 0, 1)]:
        b = arm.edit_bones.new(name)
        b.head = (x, y, 0)
        b.tail = (x, y + 1, 0)
        if name != "Base":
            b.parent = arm.edit_bones["Base"]
        b.use_deform = enabled if name == "Base" else name != "Helper"
    bpy.ops.object.mode_set(mode="OBJECT")
    pts = [(x + u, v + 1, 0) for x in [-2, 2] for u, v in [(0, 0), (0.3, 0), (0, 0.4)]]
    mesh = bpy.data.meshes.new("Triangles")
    mesh.from_pydata(pts, [], [(0, 1, 2), (3, 4, 5)])
    ob = bpy.data.objects.new("Markers", mesh)
    scene.collection.objects.link(ob)
    ob.parent = rig
    ob.modifiers.new("Skin", "ARMATURE").object = rig
    for i, name in enumerate(("Left", "Right")):
        ob.vertex_groups.new(name=name).add([3 * i + j for j in range(3)], 1.0, "REPLACE")
    base = rig.pose.bones["Base"]
    for f, x in enumerate([0.0, 1.5, 3.0], 1):
        base.location.x = x
        base.keyframe_insert(data_path="location", frame=f)
    orig = [sample(ob, f) for f in (1, 2, 3)]
    assert abs(orig[-1][0].x - orig[0][0].x - 3) < 1e-6
    scene.frame_set(1)
    assert bpy.ops.export_scene.gltf(
        filepath=str(filename),
        export_format="GLB",
        export_frame_range=True,
        export_animations=True,
        export_force_sampling=True,
        export_animation_mode="SCENE",
        export_def_bones=True,
        export_optimize_animation_size=False,
        export_bake_animation=True,
    ) == {"FINISHED"}
    raw = filename.read_bytes()
    obj = json.loads(raw[20 : 20 + struct.unpack_from("<I", raw, 12)[0]])
    js = obj["skins"][0]["joints"]
    nodes = obj["nodes"]
    names = [nodes[j]["name"] for j in js]
    ancestors = {c for j in js for c in nodes[j].get("children", [])}
    roots = [nodes[j]["name"] for j in js if j not in ancestors]
    print("Deform on base", enabled, "joints", names, "top", roots, flush=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ctx.scene.render.fps = 24
    assert bpy.ops.import_scene.gltf(filepath=str(filename)) == {"FINISHED"}
    (obj,) = [
        o
        for o in ctx.scene.objects
        if o.type == "MESH" and any(m.type == "ARMATURE" for m in o.modifiers)
    ]
    error = 0
    for f in (1, 2, 3):
        pts = sample(obj, f)
        assert len(pts) == len(orig[f - 1]) == 6
        error = max(error, max(min((a - b).length for a in pts) for b in orig[f - 1]))
    print("Error", error, flush=True)
    return names, roots, error


with tempfile.TemporaryDirectory() as tmp:
    for state in (False, True):
        names, roots, error = run(state, Path(tmp) / f"filtered_{state}.glb")
        assert sorted(names) == (["Base", "Left", "Right"] if state else ["Left", "Right"])
        assert sorted(roots) == (["Base"] if state else ["Left", "Right"])
        assert error < 1e-5
print("PASS: filtered root topology and baked motion")
