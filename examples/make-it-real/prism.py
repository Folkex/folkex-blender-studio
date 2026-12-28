# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Build a new Prism scene on top of the audited Littoral bank."""

import json
import sys
from pathlib import Path

import bpy

HOME = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOME / "examples/make-it-real"))
import littoral
import spindrift as rig
from capillary_shot import feed, math, node
from spectrum import INDICES, WAVELENGTHS

S = bpy.context.scene
SRC = HOME / "build/Littoral"
OUT = HOME / "build/Prism"


def socket(n, name):
    return next(p for p in n.inputs if p.name == name and p.enabled)


def direct(mat):
    g = mat.node_tree
    find = lambda label: next(n for n in g.nodes if n.label == label)
    focus = find("Focus-0001")
    uv = focus.inputs["Vector"].links[0].from_socket
    bands = littoral.image(g, uv, "Bands/Bands-0001.png", -6120)
    emission = find("Refracted direct light")
    old = emission.inputs[1].links[0].from_node
    solar = old.inputs[0].links[0].from_node
    gate = solar.inputs[1].links[0].from_socket
    scale = math(g, "MULTIPLY", gate, old.inputs[1].default_value, -1340, -6370)
    power = node(g, "ShaderNodeVectorMath", "Decode squared radiance", -1930, -6110)
    power.operation = "MULTIPLY"
    feed(g, power.inputs[0], bands)
    feed(g, power.inputs[1], bands)
    tint = find("Submerged solar tint")
    rgb = node(g, "ShaderNodeVectorMath", "Spectral receiver", -1500, -6060)
    rgb.operation = "MULTIPLY"
    feed(g, rgb.inputs[0], tint.outputs[0])
    feed(g, rgb.inputs[1], power.outputs[0])
    feed(g, emission.inputs[0], rgb.outputs[0])
    feed(g, emission.inputs[1], scale)


def attr(g, name, x, y):
    v = node(g, "ShaderNodeAttribute", name, x, y)
    v.attribute_type = "INSTANCER"
    v.attribute_name = name
    return v.outputs["Fac"]


def point_field(g, value, name):
    inst = next(n for n in g.nodes if n.type == "INSTANCE_ON_POINTS")
    p = inst.inputs["Points"]
    field = node(g, "GeometryNodeStoreNamedAttribute", name, -290, 650)
    field.data_type = "FLOAT"
    field.domain = "POINT"
    feed(g, field.inputs["Name"], name)
    feed(g, field.inputs["Geometry"], p.links[0].from_socket)
    feed(g, socket(field, "Value"), value)
    feed(g, p, field.outputs["Geometry"])


def film(mat, mode):
    g = mat.node_tree
    out = next(n for n in g.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output)
    prior = out.inputs[0].links[0].from_socket
    geo = node(g, "ShaderNodeNewGeometry", "Film orientation", -3510, -1100)
    i = node(g, "ShaderNodeVectorMath", "View incidence", -3260, -1200)
    i.operation = "DOT_PRODUCT"
    feed(g, i.inputs[0], geo.outputs["Normal"])
    feed(g, i.inputs[1], geo.outputs["Incoming"])
    cosine = i.outputs["Value"]
    csq = math(g, "MULTIPLY", cosine, cosine, -3020, -1220)
    sin2 = math(g, "SUBTRACT", 1.0, csq, -2810, -1200, True)
    xyz = node(g, "ShaderNodeTexCoord", "Local membrane", -3500, -1800)
    tilt = node(g, "ShaderNodeSeparateXYZ", "Thickness gradient", -3230, -2110)
    feed(g, tilt.inputs[0], xyz.outputs["Generated"])
    noise = node(g, "ShaderNodeTexNoise", "Local drainage", -3210, -1690)
    feed(g, noise.inputs["Vector"], xyz.outputs["Generated"])
    feed(g, noise.inputs["Scale"], 3.8)
    feed(g, noise.inputs["Detail"], 2.0)
    grad = math(g, "MULTIPLY", tilt.outputs[2], -190.0, -2960, -2220)
    ripple = math(g, "MULTIPLY", noise.outputs[0], 135.0, -2950, -1720)
    base = 535.0
    if mode == "Raft":
        base = attr(g, "Film nm", -3190, -2580)
        base = math(g, "MAXIMUM", base, 160.0, -2950, -2520)
    thickness = math(g, "ADD", base, grad, -2700, -2110)
    thickness = math(g, "ADD", thickness, ripple, -2460, -1900)
    thickness = math(g, "MAXIMUM", thickness, 70.0, -2220, -1940)
    # First-order film reflectance for an air-water-air wall. One phase reversal.
    rgb = node(g, "ShaderNodeCombineXYZ", "Three reflected bands", -470, -1240)
    for j, (wave, ior) in enumerate(zip(WAVELENGTHS, INDICES)):
        y = -910 - j * 314
        val = math(g, "SUBTRACT", ior * ior, sin2, -2160, y)
        val = math(g, "SQRT", val, 0.0, -1940, y)
        val = math(g, "MULTIPLY", val, thickness, -1730, y)
        val = math(g, "MULTIPLY", val, 12.566370614359 / wave, -1530, y)
        val = math(g, "COSINE", val, 0.0, -1320, y)
        val = math(g, "MULTIPLY", val, -0.42, -1100, y)
        val = math(g, "ADD", val, 0.55, -883, y)
        feed(g, rgb.inputs[j], val)
    layer = node(g, "ShaderNodeBsdfPrincipled", "Water film over air", -530, -1860)
    for k, v in [
        ("Transmission Weight", 1.0),
        ("Roughness", 0.038),
        ("IOR", 1.003),
        ("Thin Film IOR", 1.334),
        ("Thin Film Thickness", thickness),
        ("Base Color", (0.976, 0.993, 1.0, 1.0)),
    ]:
        feed(g, layer.inputs[k], v)
    gloss = node(g, "ShaderNodeBsdfAnisotropic", "Film glints", -184, -1220)
    feed(g, gloss.inputs["Color"], rgb.outputs[0])
    feed(g, gloss.inputs["Roughness"], 0.071)
    ratio = node(g, "ShaderNodeMixShader", "Fine interference highlights", 165, -1350)
    feed(g, ratio.inputs[0], 0.22)
    feed(g, ratio.inputs[1], layer.outputs[0])
    feed(g, ratio.inputs[2], gloss.outputs[0])
    blend = node(g, "ShaderNodeMixShader", "Preserve original liquid", 470, -760)
    weight = {"Raft": 0.89, "Crown": 0.35, "Pearl": 0.69}[mode]
    if mode == "Pearl":
        weight = math(g, "MULTIPLY", attr(g, "Bubble dome", -80, -550), weight, 141, -580)
    feed(g, blend.inputs[0], weight)
    feed(g, blend.inputs[1], prior)
    feed(g, blend.inputs[2], ratio.outputs[0])
    feed(g, out.inputs[0], blend.outputs[0])
    out.location = (740, -780)


def foam():
    # The original Pearl geometry contains squashed domes plus elongated ballistic water.
    g = bpy.data.node_groups["Shore | Pearl"]
    vec = node(g, "ShaderNodeSeparateXYZ", "Cap shape", -467, -795)
    feed(g, vec.inputs[0], g.nodes["Sample Index"].outputs["Value"])
    dome = math(g, "LESS_THAN", vec.outputs["Z"], vec.outputs["X"], -238, -815)
    point_field(g, dome, "Bubble dome")
    film(bpy.data.materials["Shore | dome and ejected water"], "Pearl")
    film(bpy.data.materials["Shore | Crown"], "Crown")
    rig.root = OUT
    read = rig.instances("Raft", False, extra_blocks=1)
    g = bpy.data.node_groups["Shore | Raft"]
    vec = read(3, -1020)
    align = next(
        n
        for n in g.nodes
        if n.bl_idname == "FunctionNodeAlignRotationToVector" and n.pivot_axis == "Z"
    )
    align.axis = "X"
    feed(g, align.inputs["Vector"], vec)
    length = node(g, "ShaderNodeVectorMath", "Optical thickness", -300, -1160)
    length.operation = "LENGTH"
    feed(g, length.inputs[0], vec)
    point_field(g, length.outputs["Value"], "Film nm")
    mat = bpy.data.materials["Shore | Raft"]
    film(mat, "Raft")
    # Preserve the previous submerged bubble shader, matching the three path indices.
    g = bpy.data.materials["Shore | Air"].node_tree
    for j, index in enumerate(INDICES):
        n = next(n for n in g.nodes if n.label == "Water to air / " + "RGB"[j])
        n.inputs["IOR"].default_value = 1 / index


def main():
    rig.verify()
    dest = OUT / "Prism.blend"
    if dest.exists() or Path(bpy.data.filepath).resolve() != SRC / "Littoral.blend":
        raise ValueError("Use the original Littoral scene and a fresh destination")
    for name in ("Bands/Bake.json", "Events/Audit.json"):
        if len(json.loads((OUT / name).read_text())["values"]) != 480:
            raise ValueError(name)
    for k in range(1, 481):
        assert (OUT / f"Bands/Bands-{k:04}.png").is_file()
    for p in ["Spray.mdd", *[f"SkyMaps/Sky-{i:03}.hdr" for i in range(1, 22)]]:
        if (SRC / p).read_bytes() != (OUT / p).read_bytes():
            raise ValueError(p)
    S.objects["Wake | gas-driven sea spray"].modifiers[0].filepath = bpy.path.relpath(
        str(OUT / "Spray.mdd")
    )
    for im in bpy.data.images:
        if im.name.startswith("Sky-") and im.name.endswith(".hdr") and im.filepath:
            resolved = Path(bpy.path.abspath(im.filepath)).resolve()
            assert resolved.parent == SRC / "SkyMaps"
            im.filepath = bpy.path.relpath(str(OUT / "SkyMaps" / resolved.name))
            im.reload()
    littoral.OUT = OUT
    for name in [
        "Glacial granite | lichen | snow",
        "Surge | Sc Rockplain rocks",
        "Surge | Sc Rockplain gravel",
    ]:
        direct(bpy.data.materials[name])
    foam()
    S["Project"] = "North Passage | Prism"
    S["Optics"] = (
        "Three refracted solar bands and angle-sensitive film. Interacting foam patches inherit the original rupture ledger."
    )
    S.frame_set(26)
    rig.verify()
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
