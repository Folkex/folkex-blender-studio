# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check sampled glTF skin motion against the source at mesh samples."""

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


def sample(obj):
    ctx.view_layer.update()
    evaluated = obj.evaluated_get(ctx.evaluated_depsgraph_get())
    return [evaluated.matrix_world @ v.co for v in evaluated.data.vertices]


def error(a, b):
    return max(max(min((v - u).length for u in y) for v in x) for x, y in [(a, b), (b, a)])


def run(ordinary, file):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = ctx.scene
    scene.frame_start = 0
    scene.frame_end = 4
    scene.render.fps = 24
    scene.frame_set(0)
    arm = bpy.data.armatures.new("Flex test")
    rig = bpy.data.objects.new("Lab", arm)
    ctx.collection.objects.link(rig)
    ctx.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")

    def add(name, y, length):
        bone = arm.edit_bones.new(name)
        bone.head = (0, y, 0)
        bone.tail = (0, y + length, 0)

    add("Guide", 0, 2)
    names = ["Joint" + str(i) for i in range(7)]
    if ordinary:
        for i, name in enumerate(names):
            add(name, i / 3, 0.12)
    bpy.ops.object.mode_set(mode="OBJECT")
    arm.bones["Guide"].use_deform = not ordinary
    arm.bones["Guide"].bbone_segments = 12
    if ordinary:
        for name in names:
            con = rig.pose.bones[name].constraints.new("ARMATURE")
            target = con.targets.new()
            target.target = rig
            target.subtarget = "Guide"
            target.weight = 1
    mesh = bpy.data.meshes.new("Strip")
    mesh.from_pydata(
        [(x, i / 3, 0) for i in range(7) for x in (-0.04, 0.04)],
        [],
        [(j, j + 1, j + 3, j + 2) for j in range(0, 12, 2)],
    )
    mesh.update()
    obj = bpy.data.objects.new("Ribbon", mesh)
    ctx.collection.objects.link(obj)
    obj.parent = rig
    mod = obj.modifiers.new("Linear blend", "ARMATURE")
    mod.object = rig
    mod.use_deform_preserve_volume = False
    if ordinary:
        for i, name in enumerate(names):
            obj.vertex_groups.new(name=name).add([i * 2, i * 2 + 1], 1, "REPLACE")
    else:
        obj.vertex_groups.new(name="Guide").add(list(range(14)), 1, "REPLACE")
    guide = rig.pose.bones["Guide"]
    for f, x in enumerate([0, 0.45, 0.75, -0.5, 0]):
        guide.bbone_curveinx = x
        guide.bbone_curveoutx = x
        for attr in ["bbone_curveinx", "bbone_curveoutx"]:
            guide.keyframe_insert(attr, frame=f)
    original = []
    for f in range(5):
        scene.frame_set(f)
        original.append(sample(obj))
    scene.frame_set(0)
    assert error(original[0], original[2]) > 0.2
    result = bpy.ops.export_scene.gltf(
        filepath=str(file),
        export_format="GLB",
        export_frame_range=True,
        export_animations=True,
        export_force_sampling=True,
        export_animation_mode="SCENE",
        export_def_bones=True,
        export_optimize_animation_size=False,
        export_bake_animation=True,
    )
    assert result == {"FINISHED"}
    raw = file.read_bytes()
    assert raw[:4] == b"glTF"
    meta = json.loads(raw[20 : 20 + struct.unpack_from("<I", raw, 12)[0]])
    joints = [meta["nodes"][j]["name"] for j in meta["skins"][0]["joints"]]
    print("Exported joints", joints)
    assert sorted(joints) == (names if ordinary else ["Guide"])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ctx.scene.render.fps = 24
    assert bpy.ops.import_scene.gltf(filepath=str(file)) == {"FINISHED"}
    print("Meshes", [(o.name, len(o.data.vertices)) for o in ctx.scene.objects if o.type == "MESH"])
    (ribbon,) = [
        o
        for o in ctx.scene.objects
        if o.type == "MESH" and any(m.type == "ARMATURE" for m in o.modifiers)
    ]
    assert len(ribbon.data.vertices) == 14
    checks = []
    for f in range(5):
        ctx.scene.frame_set(f)
        checks.append(error(original[f], sample(ribbon)))
    print("Sample distances", ordinary, checks)
    return original, checks


with tempfile.TemporaryDirectory() as folder:
    direct, d = run(False, Path(folder) / "direct.glb")
    joints, j = run(True, Path(folder) / "sampled.glb")
    match = [error(a, b) for a, b in zip(direct, joints)]
    print("Original path match", match)
    assert max(match) < 1e-5
    assert abs(d[2] - 0.5625) < 1e-5 and max(d[0], d[-1]) < 1e-5 and max(j) < 1e-5
print("PASS: sampled curve skin motion")
