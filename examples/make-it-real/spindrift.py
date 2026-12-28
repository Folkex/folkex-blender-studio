# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Relink the 10 cm North Passage cache and instance refractive bubbles and sliding beads."""

import json
import sys
from pathlib import Path

import bpy
import numpy as np
import tomllib

home = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene

s = bpy.context.scene
root = home / "build/Spindrift"
original = home / "build/Surge"
target = root / "Spindrift.blend"
SEA = "FLIP | overtopping water"


def verify():
    ver = tomllib.loads(
        Path(sys.modules["bl_ext.user_default.geo_scatter"].__file__)
        .with_name("blender_manifest.toml")
        .read_text(encoding="utf-8-sig")
    )["version"]
    if (
        not bpy.app.background
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError("Run offline with file scripts off")
    if ver != "5.6.4" or bpy.app.version[:3] != (5, 2, 6):
        raise RuntimeError("Review rig version")
    status = scene.dependency_audit(bpy.data)
    assert not status["blocked"] and not any(
        ob.is_missing
        for group in (
            bpy.data.objects,
            bpy.data.materials,
            bpy.data.images,
            bpy.data.meshes,
            bpy.data.node_groups,
        )
        for ob in group
    )
    assert s.render.fps == 24 and s.frame_end == 480 and s.camera.name.startswith("Flight camera")
    print("Checked dependencies", status, flush=True)


def glass(name, air):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    g = m.node_tree
    p = g.nodes.get("Principled BSDF")
    if air:
        # Light crosses from the liquid to the trapped gas. Use the relative index.
        bs = g.nodes.new("ShaderNodeBsdfGlass")
        bs.inputs["Color"].default_value = (0.987, 0.998, 1.0, 1.0)
        bs.inputs["Roughness"].default_value = 0.024
        bs.inputs["IOR"].default_value = 1.0 / 1.333
        bs.location = (-220, 60)
        g.nodes.remove(p)
        g.links.new(bs.outputs[0], g.nodes["Material Output"].inputs["Surface"])
    else:
        p.inputs["IOR"].default_value = 1.333
        p.inputs["Transmission Weight"].default_value = 0.96
        p.inputs["Base Color"].default_value = (0.928, 0.978, 1.0, 1.0)
        p.inputs["Roughness"].default_value = 0.044
        p.inputs["Coat Weight"].default_value = 0.26
        p.inputs["Coat IOR"].default_value = 1.333
        p.inputs["Coat Roughness"].default_value = 0.025
    return m


def water():
    g = s.objects[SEA].data.materials[0].node_tree
    p = g.nodes["Principled BSDF"]
    p.inputs["Transmission Weight"].default_value = 0.57
    volume = s.objects["FLIP | density sequence"]
    volume.hide_render = False
    medium = bpy.data.materials.new("Shore | graded liquid density")
    medium.use_nodes = True
    volume.data.materials.append(medium)
    g = medium.node_tree
    out = g.nodes["Material Output"]
    g.nodes.remove(g.nodes["Principled BSDF"])
    density = g.nodes.new("ShaderNodeVolumeInfo")
    density.location = (-920, 0)

    def coefficient(shader, amount, y):
        factor = g.nodes.new("ShaderNodeMath")
        factor.operation = "MULTIPLY"
        factor.inputs[1].default_value = amount
        factor.location = (-710, y)
        g.links.new(density.outputs["Density"], factor.inputs[0])
        g.links.new(factor.outputs[0], shader.inputs["Density"])

    absorb = g.nodes.new("ShaderNodeVolumeAbsorption")
    coefficient(absorb, 0.24, -475)
    absorb.inputs["Color"].default_value = (0.12, 0.68, 0.82, 1.0)
    scatter = g.nodes.new("ShaderNodeVolumeScatter")
    coefficient(scatter, 0.033, -732)
    scatter.inputs["Color"].default_value = (0.22, 0.74, 0.83, 1.0)
    scatter.inputs["Anisotropy"].default_value = 0.52
    add = g.nodes.new("ShaderNodeAddShader")
    for n, y in ((scatter, 1), (absorb, 0)):
        n.location = (out.location.x - 543, out.location.y - 400 - 240 * y)
        g.links.new(n.outputs[0], add.inputs[y])
    add.location = (out.location.x - 240, out.location.y - 360)
    g.links.new(add.outputs[0], out.inputs["Volume"])


def instances(key, air, extra_blocks=0):
    info = json.loads((root / (key + ".json")).read_text())
    cap = info["slots"]
    count = cap * ((2 if air else 3) + extra_blocks)
    path = root / (key + ".mdd")
    assert path.stat().st_size == 1928 + 480 * count * 12 and len(info["values"]) == 480
    mesh = bpy.data.meshes.new(key + " | animation attributes")
    mesh.vertices.add(count)
    mesh.vertices.foreach_set(
        "co", np.fromfile(path, ">f4", count=count * 3, offset=1928).astype("f4")
    )
    mesh.update()
    obj = bpy.data.objects.new("Shore | " + key, mesh)
    s.collection.objects.link(obj)
    m = obj.modifiers.new("Parcel samples", "MESH_CACHE")
    m.cache_format = "MDD"
    m.filepath = bpy.path.relpath(str(path))
    m.time_mode = "FRAME"
    m.frame_start = 1.0
    m.frame_scale = 1.0
    m.forward_axis = "POS_Y"
    m.up_axis = "POS_Z"
    obj.cycles.use_deform_motion = False
    g = bpy.data.node_groups.new("Shore | " + key, "GeometryNodeTree")
    for io in ("INPUT", "OUTPUT"):
        g.interface.new_socket(name="Geometry", in_out=io, socket_type="NodeSocketGeometry")

    def node(name, x, y):
        n = g.nodes.new(name)
        n.location = (x, y)
        return n

    def wire(a, b):
        g.links.new(a, b)

    src = node("NodeGroupInput", -1260, 575).outputs[0]
    out = node("NodeGroupOutput", 1010, 530)
    idx = node("GeometryNodeInputIndex", -1290, 140).outputs[0]
    pos = node("GeometryNodeInputPosition", -1230, -180).outputs[0]
    cut = node("ShaderNodeMath", -970, 375)
    cut.operation = "LESS_THAN"
    wire(idx, cut.inputs[0])
    cut.inputs[1].default_value = cap
    # Retain the first block in slot order. The remaining blocks carry per-frame scale and normal.
    cloud = node("GeometryNodeMeshToPoints", -700, 550)
    wire(src, cloud.inputs["Mesh"])
    wire(cut.outputs[0], cloud.inputs["Selection"])
    cloud.inputs["Radius"].default_value = 1.0

    def offset(block, y):
        add = node("ShaderNodeMath", -990, y)
        add.operation = "ADD"
        add.inputs[1].default_value = cap * block
        wire(idx, add.inputs[0])
        sample = node("GeometryNodeSampleIndex", -720, y)
        sample.data_type = "FLOAT_VECTOR"
        sample.domain = "POINT"
        wire(src, sample.inputs["Geometry"])
        wire(pos, sample.inputs["Value"])
        wire(add.outputs[0], sample.inputs["Index"])
        return sample.outputs["Value"]

    scales = offset(1, 30)
    length = node("ShaderNodeVectorMath", -418, 130)
    length.operation = "LENGTH"
    wire(scales, length.inputs[0])
    valid = node("ShaderNodeMath", -172, 95)
    valid.operation = "GREATER_THAN"
    wire(length.outputs["Value"], valid.inputs[0])
    valid.inputs[1].default_value = 0.000001
    ball = node("GeometryNodeMeshIcoSphere", -340, 900)
    ball.inputs["Subdivisions"].default_value = 3 if air else 4
    smooth = node("GeometryNodeSetShadeSmooth", -60, 870)
    smooth.domain = "FACE"
    wire(ball.outputs[0], smooth.inputs[0])
    mat = node("GeometryNodeSetMaterial", 170, 870)
    wire(smooth.outputs[0], mat.inputs["Geometry"])
    mat.inputs["Material"].default_value = glass("Shore | " + key, air)
    inst = node("GeometryNodeInstanceOnPoints", 660, 545)
    wire(cloud.outputs[0], inst.inputs["Points"])
    wire(valid.outputs[0], inst.inputs["Selection"])
    wire(mat.outputs[0], inst.inputs["Instance"])
    wire(scales, inst.inputs["Scale"])
    if not air:
        normal = offset(2, -470)
        align = node("FunctionNodeAlignRotationToVector", -240, -430)
        align.axis = "Z"
        wire(normal, align.inputs["Vector"])
        downhill = node("FunctionNodeAlignRotationToVector", 124, -454)
        downhill.axis = "Y"
        downhill.pivot_axis = "Z"
        downhill.inputs["Vector"].default_value = (0.0, 0.0, -1.0)
        wire(align.outputs[0], downhill.inputs["Rotation"])
        wire(downhill.outputs[0], inst.inputs["Rotation"])
    wire(inst.outputs[0], out.inputs[0])
    obj.modifiers.new("Animated glass instances", "NODES").node_group = g
    return offset


def relink():
    for name in (
        "Spray.mdd",
        "Surf.mdd",
        "Beach.npz",
        *[f"SkyMaps/Sky-{i:03d}.hdr" for i in range(1, 22)],
        *[f"Coupled/Interface/Wake-{i:04d}.tga" for i in range(1, 481)],
    ):
        if (original / name).read_bytes() != (root / name).read_bytes():
            raise ValueError(name)
    report = json.loads((root / "Surface/Shore.json").read_text())
    assert report["dx"] == 0.1 and len(report["values"]) == 480
    for name in ("White", "Film", "Tide", "Liquid"):
        ext = "vdb" if name == "Liquid" else "png"
        for i in range(1, 481):
            if (root / "Surface" / name / f"{name}-{i:04}.{ext}").stat().st_size < 64:
                raise ValueError(name)
    for ob, name in (
        ("Wake | gas-driven sea spray", "Spray.mdd"),
        ("Surf | shift, foam, heave", "Surf.mdd"),
        ("Impact | splash and drift", "Surface/Impact.mdd"),
    ):
        mod = s.objects[ob].modifiers[0]
        assert Path(bpy.path.abspath(mod.filepath)).resolve() == original / name
        mod.filepath = bpy.path.relpath(str(root / name))
    for im in bpy.data.images:
        if im.name.startswith(("Sky-", "Wake-", "White-", "Film-", "Tide-")):
            relative = Path(bpy.path.abspath(im.filepath)).resolve().relative_to(original)
            im.filepath = bpy.path.relpath(str(root / relative))
            im.reload()
    source = s.objects["FLIP | density sequence"]
    source.location = (48.05, 119.25, -3.15)
    source.data.filepath = bpy.path.relpath(str(root / "Surface/Liquid/Liquid-0001.vdb"))


def main():
    verify()
    if Path(bpy.data.filepath).resolve() != original / "Inlet.blend":
        raise ValueError("Start with the registered Inlet scene")
    if target.exists():
        raise FileExistsError(target)
    relink()
    instances("Air", True)
    instances("Drops", False)
    water()
    s["Project"] = "North Passage | Spindrift"
    s["Patch"] = (
        "10 cm MAC cells with a centred current crop. Air and surface beads are one-way secondary particles."
    )
    s.frame_set(26)
    s.render.filepath = "//Frames/Film-"
    verify()
    bpy.ops.wm.save_as_mainfile(filepath=str(target), relative_remap=True, compress=True)


if __name__ == "__main__":
    main()
