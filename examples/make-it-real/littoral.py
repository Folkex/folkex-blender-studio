# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Add refracted solar flux and surface rupture to the existing Capillary shot."""

import json
import sys
from pathlib import Path

import bpy

HOME = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOME / "examples/make-it-real"))
import spindrift as rig
from capillary_shot import feed, math, node

S = bpy.context.scene
SRC = HOME / "build/Capillary"
OUT = HOME / "build/Littoral"


def projection(g):
    point = node(g, "ShaderNodeNewGeometry", "World receiver", -3280, -5350).outputs["Position"]
    uv = point
    for i, (op, vec) in enumerate([("SUBTRACT", (52, 122, 0)), ("DIVIDE", (24, 28, 1))]):
        n = node(g, "ShaderNodeVectorMath", "Local bank", -3070 + i * 220, -5350)
        n.operation = op
        feed(g, n.inputs[0], uv)
        feed(g, n.inputs[1], vec)
        uv = n.outputs[0]
    return point, uv


def image(g, coords, name, y, sequence=True):
    p = OUT / name
    im = bpy.data.images.load(str(p), check_existing=True)
    im.filepath = bpy.path.relpath(str(p))
    im.colorspace_settings.name = "Non-Color"
    tex = node(g, "ShaderNodeTexImage", p.stem, -2510, y)
    if sequence:
        im.source = "SEQUENCE"
    tex.image = im
    tex.extension = "CLIP"
    if sequence:
        tex.image_user.frame_duration = 480
        tex.image_user.frame_start = 1
        tex.image_user.use_auto_refresh = True
    feed(g, tex.inputs["Vector"], coords)
    return tex.outputs[0]


def caustic(m):
    if m.library:
        raise ValueError("Use the local material copy")
    g = m.node_tree
    pt, uv = projection(g)
    height = image(g, uv, "Light/Receiver.png", -5710, False)
    signal = image(g, uv, "Light/Focus-0001.png", -5030)
    pos = node(g, "ShaderNodeSeparateXYZ", "World elevation", -2230, -5410)
    feed(g, pos.inputs[0], pt)
    bed = math(g, "MULTIPLY", height, 32.0, -2180, -5770)
    bed = math(g, "SUBTRACT", bed, 16.0, -2000, -5770)
    gap = math(g, "SUBTRACT", pos.outputs["Z"], bed, -1810, -5610)
    gap = math(g, "ABSOLUTE", gap, 0, -1610, -5610)
    gate = math(g, "MULTIPLY", gap, 10.0, -1410, -5610)
    gate = math(g, "SUBTRACT", 1.0, gate, -1210, -5610, True)
    signal = math(g, "MULTIPLY", signal, signal, -1970, -5050)
    solar = math(g, "MULTIPLY", signal, gate, -989, -5290)
    power = math(g, "MULTIPLY", solar, 22.0, -750, -5290)
    p = next(n for n in g.nodes if n.type == "BSDF_PRINCIPLED")
    base = p.inputs["Base Color"]
    tint = node(g, "ShaderNodeVectorMath", "Submerged solar tint", -750, -4950)
    tint.operation = "MULTIPLY"
    feed(
        g,
        tint.inputs[0],
        base.links[0].from_socket if base.is_linked else tuple(base.default_value)[:3],
    )
    feed(g, tint.inputs[1], (0.78, 0.96, 0.87))
    emission = node(g, "ShaderNodeEmission", "Refracted direct light", -481, -5070)
    feed(g, emission.inputs[0], tint.outputs[0])
    feed(g, emission.inputs[1], power)
    output = next(n for n in g.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output)
    target = output.inputs["Surface"]
    add = node(g, "ShaderNodeAddShader", "Local caustic", -215, -4880)
    feed(g, add.inputs[0], target.links[0].from_socket)
    feed(g, add.inputs[1], emission.outputs[0])
    feed(g, target, add.outputs[0])


def froth():
    g = bpy.data.materials["Surge | aerated FLIP"].node_tree
    pt, uv = projection(g)
    field = image(g, uv, "Froth/Froth-0001.png", -5230)
    shell = next(n for n in g.nodes if n.label == "Scattering rim and clear film")
    outer = next(
        n
        for n in g.nodes
        if n.type == "MIX_SHADER" and n.inputs[2].is_linked and n.inputs[2].links[0].from_node == shell
    )
    a = outer.inputs[0]
    previous = a.links[0].from_socket
    geo = pt.node
    # Only the upward-facing sheet can collect a bubble footprint.
    n = node(g, "ShaderNodeSeparateXYZ", "Outward normal", -2180, -5550)
    feed(g, n.inputs[0], geo.outputs["True Normal"])
    gate = math(g, "MULTIPLY", n.outputs[2], 1.6, -1940, -5510, True)
    gain = math(g, "MULTIPLY", field, 2.1, -2020, -5160, True)
    extra = math(g, "MULTIPLY", gain, gate, -1720, -5220)
    clean = math(g, "SUBTRACT", 1.0, previous, -1720, -4950, True)
    more = math(g, "MULTIPLY", extra, clean, -1480, -5060)
    joined = math(g, "ADD", previous, more, -1200, -4950, True)
    joined.node.label = "Breaker and draining bubbles"
    feed(g, a, joined)
    # The fresh scattering lobe survives even on top of saturated old whitewater.
    # Its contribution drains away with the same per-bubble envelope.
    rim = next(n for n in g.nodes if n.label == "Aerated rim")
    mix = node(g, "ShaderNodeMixShader", "New film on breaker foam", -680, -4510)
    amount = math(g, "MULTIPLY", extra, 0.72, -910, -4650)
    feed(g, mix.inputs[0], amount)
    feed(g, mix.inputs[1], shell.outputs[0])
    feed(g, mix.inputs[2], rim.outputs[0])
    feed(g, outer.inputs[2], mix.outputs[0])


def membrane(g):
    # Join finely beaded arcs in one shared mesh. Rim scale and local tangent plane
    # are taken from the individual tracked contact, never from the camera.
    import math as trig
    import random

    rng = random.Random(256)
    verts, faces = [], []

    def point(a, d, z):
        rho = d * (
            1
            + 0.054 * trig.sin(5 * a)
            + 0.029 * trig.sin(9 * a + 1.0)
            + 0.021 * trig.sin(16 * a - 0.7)
        )
        return (rho * trig.cos(a), rho * trig.sin(a) * 0.952, z + 0.012 * trig.sin(4 * a))

    def loop(rows):
        last = None
        for row in rows:
            start = len(verts)
            verts.extend(row)
            if last is not None:
                for j in range(8):
                    b = (j + 1) % 8
                    faces.append((last + j, start + j, start + b, last + b))
            last = start

    tau = trig.tau
    for begin, end in [(0.0, 0.19), (0.203, 0.523), (0.574, 0.766), (0.78, 0.913), (0.966, 0.997)]:
        rows = []
        steps = int(180 * (end - begin))
        for i in range(steps + 1):
            a = (begin + (end - begin) * i / steps) * tau
            thickness = (0.032 + 0.012 * trig.sin(11 * a) + 0.008 * trig.sin(22 * a)) * min(
                1.0, (1 + i) * 0.36, (steps + 1 - i) * 0.36
            )
            rows.append(
                [
                    point(
                        a, 1.0 + thickness * trig.cos(k * tau / 8), thickness * trig.sin(k * tau / 8)
                    )
                    for k in range(8)
                ]
            )
        loop(rows)
    for i in range(92):
        a = rng.random() * tau
        r = 0.008 + 0.068 * rng.random() ** 2
        d = rng.gauss(1.0, 0.077 if i % 4 else 0.19)
        x, y, z = point(a, d, r * 0.21)
        rows = []
        for j in range(7):
            h = trig.pi * (j / 6 - 0.5)
            rows.append(
                [
                    (
                        x + r * trig.cos(h) * trig.cos(-k * tau / 8),
                        y + r * trig.cos(h) * trig.sin(-k * tau / 8),
                        z + r * trig.sin(h),
                    )
                    for k in range(8)
                ]
            )
        loop(rows)
    mesh = bpy.data.meshes.new("Littoral | broken lamella")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    ob = bpy.data.objects.new("Littoral | rim template", mesh)
    S.collection.objects.link(ob)
    ob.hide_render = True
    ob.hide_set(True)
    source = node(g, "GeometryNodeObjectInfo", "Retracting membrane", -540, 1040)
    source.transform_space = "ORIGINAL"
    feed(g, source.inputs["Object"], ob)
    return source.outputs["Geometry"]


def bubbles():
    rig.root = OUT
    rig.instances("Crown", False)
    rig.instances("Pearl", True)
    g = bpy.data.node_groups["Shore | Crown"]
    sphere = next(n for n in g.nodes if n.bl_idname == "GeometryNodeMeshIcoSphere")
    socket = sphere.outputs[0].links[0].to_socket
    feed(g, socket, membrane(g))
    g.nodes.remove(sphere)
    p = bpy.data.materials["Shore | Crown"].node_tree.nodes["Principled BSDF"]
    p.inputs["Transmission Weight"].default_value = 0.78
    p.inputs["Roughness"].default_value = 0.049
    g = bpy.data.node_groups["Shore | Pearl"]
    mat = next(n for n in g.nodes if n.bl_idname == "GeometryNodeSetMaterial")
    mat.inputs["Material"].default_value = rig.glass("Shore | dome and ejected water", False)


def main():
    rig.verify()
    path = OUT / "Littoral.blend"
    if path.exists() or Path(bpy.data.filepath).resolve() != SRC / "Capillary.blend":
        raise ValueError("Start with Capillary and a fresh destination")
    for report in ("Light/Light.json", "Events/Audit.json"):
        assert len(json.loads((OUT / report).read_text())["values"]) == 480
    for i in range(1, 481):
        for fmt in ("Froth/Froth", "Light/Focus"):
            assert (OUT / f"{fmt}-{i:04}.png").is_file()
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
    materials = {
        m
        for ob in (
            "North Passage | registered terrain",
            "Fjord / Sc Rockplain rocks 01",
            "Fjord / Sc Rockplain rocks 03",
        )
        for m in S.objects[ob].data.materials
    }
    for m in materials:
        print("Receiver", m.name, flush=True)
        caustic(m)
    froth()
    bubbles()
    S["Project"] = "North Passage | Littoral"
    S["Optics"] = (
        "Direct sunlight on a local height field. Bubble caps, ejected water and draining surface film are secondary effects."
    )
    S.frame_set(26)
    rig.verify()
    bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
