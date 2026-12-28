# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Assemble the capillary shot in a new offline Blender file."""

import json
import sys
from pathlib import Path

import bpy
import numpy as np

HOME = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOME / "examples/make-it-real"))
from spindrift import verify

S = bpy.context.scene
SRC = HOME / "build/Spindrift"
OUT = HOME / "build/Capillary"
FLOW = OUT / "Deposition"


def node(g, kind, label, x, y):
    n = g.nodes.new(kind)
    n.location = (x, y)
    n.label = label
    return n


def feed(g, target, value):
    if hasattr(value, "node"):
        g.links.new(value, target)
    else:
        target.default_value = value


def math(g, op, left, right, x, y, clamp=False):
    n = node(g, "ShaderNodeMath", op.title(), x, y)
    n.operation = op
    n.use_clamp = clamp
    feed(g, n.inputs[0], left)
    feed(g, n.inputs[1], right)
    return n.outputs[0]


def curved(g, air):
    # Displace the shared primitive before instancing. The volume of the drop
    # template is unchanged since opposite cross-section area changes cancel.
    ico = next(n for n in g.nodes if n.bl_idname == "GeometryNodeMeshIcoSphere")
    smooth = next(n for n in g.nodes if n.bl_idname == "GeometryNodeSetShadeSmooth")
    ico.inputs["Subdivisions"].default_value = 4
    position = node(g, "GeometryNodeInputPosition", "Unit sphere", -2010, 1520).outputs[0]
    deform = node(g, "GeometryNodeSetPosition", "Interface curvature", -495, 1340)
    feed(g, deform.inputs[0], ico.outputs[0])
    if air:
        noise = node(g, "ShaderNodeTexNoise", "Capillary ripples", -1760, 1620)
        feed(g, noise.inputs["Vector"], position)
        feed(g, noise.inputs["Scale"], 2.65)
        feed(g, noise.inputs["Detail"], 1.5)
        wave = math(g, "SUBTRACT", noise.outputs["Fac"], 0.5, -1540, 1650)
        scale = math(g, "MULTIPLY", wave, 0.089, -1330, 1650)
        mul = node(g, "ShaderNodeVectorMath", "Outward displacement", -1100, 1510)
        mul.operation = "SCALE"
        feed(g, mul.inputs[0], position)
        feed(g, mul.inputs["Scale"], scale)
        feed(g, deform.inputs["Offset"], mul.outputs[0])
    else:
        split = node(g, "ShaderNodeSeparateXYZ", "Tangent frame", -1840, 1650)
        feed(g, split.inputs[0], position)
        y = split.outputs["Y"]
        width = math(g, "MULTIPLY", y, 0.48, -1600, 1510)
        square = math(g, "ADD", width, 1.0, -1410, 1510)
        k = math(g, "POWER", square, 0.5, -1210, 1510)
        combine = node(g, "ShaderNodeCombineXYZ", "Downhill bulge", -710, 1470)
        feed(g, combine.inputs[1], y)
        for i in (0, 2):
            val = math(g, "MULTIPLY", split.outputs[i], k, -963, 1700 - i * 202)
            feed(g, combine.inputs[i], val)
        feed(g, deform.inputs["Position"], combine.outputs[0])
    feed(g, smooth.inputs[0], deform.outputs[0])


def refraction():
    curved(S.objects["Shore | Air"].modifiers[-1].node_group, True)
    g = bpy.data.materials["Shore | Air"].node_tree
    output = g.nodes["Material Output"]
    base = g.nodes["Glass BSDF"]
    # The surface is oriented from trapped air into water. Each channel sees
    # a slightly different critical angle at the air/water interface.
    beams = []
    for j, ior in enumerate((1.331, 1.333, 1.338)):
        n = base if j == 0 else g.nodes.new("ShaderNodeBsdfGlass")
        n.label = "Water to air / " + "RGB"[j]
        n.location = (-635, 365 - j * 255)
        color = [0.0, 0.0, 0.0, 1.0]
        color[j] = 0.998
        feed(g, n.inputs["Color"], color)
        feed(g, n.inputs["IOR"], 1 / ior)
        feed(g, n.inputs["Roughness"], 0.011)
        beams.append(n.outputs[0])
    for i in (1, 2):
        add = node(g, "ShaderNodeAddShader", "Separated bands", -560 + 222 * i, 230 - i * 120)
        feed(g, add.inputs[0], beams[0])
        feed(g, add.inputs[1], beams[i])
        beams[0] = add.outputs[0]
    feed(g, output.inputs["Surface"], beams[0])
    output.location = (145, 15)


def foam():
    g = bpy.data.materials["Surge | aerated FLIP"].node_tree
    rim = next(n for n in g.nodes if n.label == "Aerated rim")
    mixer = next(
        n for n in g.nodes if n.type == "MIX_SHADER" and n.inputs[2].links[0].from_node == rim
    )
    # Work only inside the previous dynamic whitewater mask. Keep broad
    # scattering at the cell borders, with transparent centres and curved walls.
    normal = rim.inputs["Normal"].links[0].from_socket
    world = node(g, "ShaderNodeNewGeometry", "Contact field", -3660, -3490).outputs["Position"]
    # An advected texture offset keeps subgrid structure moving without
    # overwriting the resolved surface motion or the temporal foam mask.
    flow = node(g, "ShaderNodeVectorMath", "Film drift", -3430, -3650)
    flow.operation = "ADD"
    feed(g, flow.inputs[0], world)
    for frame in (1, 480):
        dt = (frame - 26) / 24
        flow.inputs[1].default_value = (0.034 * dt, -0.061 * dt, 0.0)
        flow.inputs[1].keyframe_insert(data_path="default_value", frame=frame)
    for layer in g.animation_data.action.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for fc in bag.fcurves:
                    for pt in fc.keyframe_points:
                        pt.interpolation = "LINEAR"
    cloud = node(g, "ShaderNodeTexNoise", "Variable packing", -3050, -3650)
    feed(g, cloud.inputs["Vector"], flow.outputs[0])
    feed(g, cloud.inputs["Scale"], 13.0)
    feed(g, cloud.inputs["Detail"], 2.4)
    feed(g, cloud.inputs["Roughness"], 0.61)
    warp = node(g, "ShaderNodeVectorMath", "Lateral ripples", -2790, -3650)
    warp.operation = "SCALE"
    feed(g, warp.inputs[0], cloud.outputs["Color"])
    feed(g, warp.inputs["Scale"], 0.011)
    local = node(g, "ShaderNodeVectorMath", "Bent lamellae", -2570, -3580)
    local.operation = "ADD"
    feed(g, local.inputs[0], flow.outputs[0])
    feed(g, local.inputs[1], warp.outputs[0])

    def lattice(x, y, scale):
        edges = node(g, "ShaderNodeTexVoronoi", "Foam membranes", x, y)
        edges.feature = "DISTANCE_TO_EDGE"
        feed(g, edges.inputs["Vector"], local.outputs[0])
        feed(g, edges.inputs["Scale"], scale)
        seeds = node(g, "ShaderNodeTexVoronoi", "Rounded gas pockets", x, y - 375)
        seeds.feature = "F1"
        feed(g, seeds.inputs["Vector"], local.outputs[0])
        feed(g, seeds.inputs["Scale"], scale)
        rounded = math(g, "SUBTRACT", 0.67, seeds.outputs["Distance"], x + 220, y - 455, True)
        border = math(g, "MULTIPLY", edges.outputs["Distance"], 1.35, x + 220, y)
        return math(g, "MINIMUM", border, rounded, x + 405, y - 209)

    cells = lattice(-2260, -2880, 68.0)
    fines = lattice(-2260, -3890, 218.0)
    sparse = math(g, "SUBTRACT", cloud.outputs["Fac"], 0.40, -2760, -4390)
    coverage = math(g, "MULTIPLY", sparse, 4.7, -2500, -4390, True)
    wave = node(g, "ShaderNodeMixRGB", "Mixed cell sizes", -1675, -4060)
    feed(g, wave.inputs[0], coverage)
    feed(g, wave.inputs[1], cells)
    feed(g, wave.inputs[2], fines)
    distance = wave.outputs[0]
    windows = math(g, "MULTIPLY", distance, 5.1, -1510, -3180, True)
    variation = math(g, "MULTIPLY", cloud.outputs["Fac"], 0.92, -1570, -3760)
    clear = math(g, "SUBTRACT", 1.03, variation, -1360, -3760, True)
    visibility = math(g, "MULTIPLY", windows, clear, -1250, -3140)
    dome = math(g, "POWER", distance, 0.64, -1500, -3380)
    bump = node(g, "ShaderNodeBump", "Curved water film", -888, -3340)
    feed(g, bump.inputs["Height"], dome)
    feed(g, bump.inputs["Strength"], 0.61)
    feed(g, bump.inputs["Distance"], 0.00265)
    feed(g, bump.inputs["Normal"], normal)
    feed(g, rim.inputs["Normal"], bump.outputs[0])
    feed(g, rim.inputs["Roughness"], 0.325)
    feed(g, rim.inputs["Coat Weight"], 0.42)
    feed(g, rim.inputs["Coat Roughness"], 0.09)
    feed(g, rim.inputs["Coat IOR"], 1.333)
    feed(g, rim.inputs["Coat Normal"], bump.outputs[0])
    glass = node(g, "ShaderNodeBsdfGlass", "Foam / curved dielectric", -530, -3120)
    feed(g, glass.inputs["Normal"], bump.outputs[0])
    feed(g, glass.inputs["IOR"], 1.333)
    feed(g, glass.inputs["Roughness"], 0.052)
    feed(g, glass.inputs["Color"], (0.948, 0.992, 1.0, 1.0))
    mix = node(g, "ShaderNodeMixShader", "Scattering rim and clear film", 770, -1900)
    feed(g, mix.inputs[0], visibility)
    feed(g, mix.inputs[1], rim.outputs[0])
    feed(g, mix.inputs[2], glass.outputs[0])
    feed(g, mixer.inputs[2], mix.outputs[0])


def trail_material():
    m = bpy.data.materials.new("Capillary | thin deposited film")
    m.use_nodes = True
    g = m.node_tree
    p = g.nodes["Principled BSDF"]
    feed(g, p.inputs["Base Color"], (0.63, 0.81, 0.88, 1))
    feed(g, p.inputs["IOR"], 1.333)
    feed(g, p.inputs["Roughness"], 0.055)
    feed(g, p.inputs["Transmission Weight"], 0.976)
    feed(g, p.inputs["Coat Weight"], 0.23)
    feed(g, p.inputs["Coat IOR"], 1.333)
    feed(g, p.inputs["Coat Roughness"], 0.065)
    # A thin open ribbon is a surface coating. Mix in the unperturbed path
    # so oblique rays retain the underlying texture.
    clear = node(g, "ShaderNodeBsdfTransparent", "Substrate", -40, 570)
    mix = node(g, "ShaderNodeMixShader", "Wet contact strip", 360, 355)
    feed(g, mix.inputs[0], 0.37)
    feed(g, mix.inputs[1], clear.outputs[0])
    feed(g, mix.inputs[2], p.outputs[0])
    output = g.nodes["Material Output"]
    output.location = (640, 310)
    feed(g, output.inputs["Surface"], mix.outputs[0])
    return m


def points(name, filename, n):
    path = FLOW / filename
    assert path.stat().st_size == 1928 + n * 12 * 480
    data = bpy.data.meshes.new(name)
    data.vertices.add(n)
    data.vertices.foreach_set("co", np.fromfile(path, ">f4", count=n * 3, offset=1928).astype("f4"))
    return data


def trails(count):
    mesh = points("Capillary | tracks", "Trails.mdd", 6 * count)
    loops = (
        np.arange(count, dtype="i4")[:, None] * 6 + np.array([0, 1, 4, 3, 1, 2, 5, 4], dtype="i4")
    ).flatten()
    mesh.loops.add(len(loops))
    mesh.loops.foreach_set("vertex_index", loops)
    mesh.polygons.add(2 * count)
    mesh.polygons.foreach_set("loop_start", np.arange(0, 8 * count, 4, dtype="i4"))
    mesh.polygons.foreach_set("use_smooth", np.ones(2 * count, dtype=bool))
    mesh.update(calc_edges=True)
    mesh.materials.append(trail_material())
    ob = bpy.data.objects.new("Capillary | wetting paths", mesh)
    S.collection.objects.link(ob)
    c = ob.modifiers.new("Surface deposition", "MESH_CACHE")
    c.cache_format = "MDD"
    c.filepath = bpy.path.relpath(str(FLOW / "Trails.mdd"))
    c.frame_start = 1.0
    c.frame_scale = 1.0
    c.time_mode = "FRAME"
    c.forward_axis = "POS_Y"
    c.up_axis = "POS_Z"
    c.interpolation = "NONE"
    ob.cycles.use_deform_motion = False


def drops(cap):
    ob = S.objects["Shore | Drops"]
    assert len(ob.data.vertices) == 3 * 4096
    mesh = points("Capillary | beads", "Drops.mdd", 3 * cap)
    mesh.update()
    ob.data = mesh
    ob.modifiers[0].filepath = bpy.path.relpath(str(FLOW / "Drops.mdd"))
    ob.modifiers[0].interpolation = "NONE"
    g = ob.modifiers[-1].node_group
    changed = 0
    for n in g.nodes:
        if (
            n.type == "MATH"
            and n.operation in {"LESS_THAN", "ADD"}
            and n.inputs[1].default_value in {4096.0, 8192.0}
        ):
            n.inputs[1].default_value *= cap / 4096
            changed += 1
    assert changed == 3
    curved(g, False)
    p = bpy.data.materials["Shore | Drops"].node_tree.nodes["Principled BSDF"]
    feed(g, p.inputs["Roughness"], 0.022)
    feed(g, p.inputs["Transmission Weight"], 0.987)


def main():
    verify()
    path = OUT / "Capillary.blend"
    if path.exists() or Path(bpy.data.filepath).resolve() != SRC / "Spindrift.blend":
        raise ValueError("Start with Spindrift and a fresh destination")
    stats = json.loads((FLOW / "Drops.json").read_text())
    if len(stats["values"]) != 480 or stats["relative_balance_error"] > 1.0e-8 or stats["unallocated"]:
        raise ValueError("Verify the mass balance, capacity and shot duration")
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
    refraction()
    foam()
    drops(stats["slots"])
    trails(stats["trail_slots"])
    S["Project"] = "North Passage | Capillary"
    S["Contact"] = (
        "Tangent hysteresis, relaxed capillary deformation, collision merges and neck releases. Secondary transport only."
    )
    S.render.filepath = "//Frames/Film-"
    S.frame_set(26)
    import scene

    print("Pre-save", scene.dependency_audit(bpy.data), flush=True)
    verify()
    bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True, relative_remap=True)


if __name__ == "__main__":
    main()
