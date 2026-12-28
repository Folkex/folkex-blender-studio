# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Prepare measured obstacles or attach the FLIP bank to the licensed Breakers scene."""

import json
import sys
from pathlib import Path

import bpy
import numpy as np
import tomllib

home = Path(__file__).resolve().parents[2]
folder = home / "build/Surge"
cache = folder / "Surface"
s = bpy.context.scene
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene


def check():
    if (
        not bpy.app.background
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError("Start offline and disable automatic execution")
    addon = bpy.context.preferences.addons["bl_ext.user_default.geo_scatter"]
    ver = tomllib.loads(
        Path(sys.modules[addon.module].__file__)
        .with_name("blender_manifest.toml")
        .read_text(encoding="utf-8-sig")
    )["version"]
    if ver != "5.6.4" or bpy.app.version[:3] != (5, 2, 6):
        raise RuntimeError("Check studio versions")
    status = scene.dependency_audit(bpy.data)
    print("Dependencies", status, flush=True)
    assert not status["blocked"] and not any(
        o.is_missing
        for group in (bpy.data.meshes, bpy.data.node_groups, bpy.data.materials, bpy.data.objects)
        for o in group
    )
    assert s.frame_end == 480 and s.render.fps == 24 and s.camera.name.startswith("Flight camera")


def points(mesh):
    v = np.empty(3 * len(mesh.vertices), dtype="f4")
    mesh.vertices.foreach_get("co", v)
    return v.reshape(-1, 3)


def export():
    folder.mkdir(exist_ok=False)
    s.frame_set(26)
    transforms = []
    done = set()
    for i in bpy.context.evaluated_depsgraph_get().object_instances:
        if not (i.is_instance and i.parent.name == "scatter_obj : Snow and rocks"):
            continue
        ob = i.object
        if ob.name not in done:
            m = ob.data
            ids = np.empty(3 * len(m.loop_triangles), dtype="i4")
            m.loop_triangles.foreach_get("vertices", ids)
            np.savez(
                folder / ("Stone" + ob.name[-2:] + ".npz"), verts=points(m), tris=ids.reshape(-1, 3)
            )
            done.add(ob.name)
        if abs(i.matrix_world.translation.z) < 12:
            transforms.append([ob.name, [list(row) for row in i.matrix_world]])
    assert len(done) == 2 and len(transforms) == 4929
    np.save(folder / "Bed.npy", points(s.objects["North Passage | registered terrain"].data))
    (folder / "Stones.json").write_text(json.dumps(transforms))


def node(g, kind, x, y):
    n = g.nodes.new(kind)
    n.location = (x, y)
    return n


def assign(g, socket, value):
    if isinstance(value, bpy.types.NodeSocket):
        g.links.new(value, socket)
    else:
        socket.default_value = value


def math(g, op, a, b, x, y, clip=False):
    n = node(g, "ShaderNodeMath", x, y)
    n.operation = op
    n.use_clamp = clip
    assign(g, n.inputs[0], a)
    assign(g, n.inputs[1], b)
    return n.outputs[0]


def split(g, position, x, y):
    n = node(g, "ShaderNodeSeparateXYZ", x, y)
    assign(g, n.inputs[0], position)
    return n.outputs


def combine(g, x, y, z, px, py):
    n = node(g, "ShaderNodeCombineXYZ", px, py)
    for i, v in enumerate((x, y, z)):
        assign(g, n.inputs[i], v)
    return n.outputs[0]


def uv(g, x, y, a, b, w, h, px, py):
    u = math(g, "MULTIPLY", math(g, "SUBTRACT", x, a, px, py), 1.0 / w, px + 190, py)
    v = math(g, "MULTIPLY", math(g, "SUBTRACT", y, b, px, py - 185), 1.0 / h, px + 190, py - 185)
    return u, v


def image(g, name, u, v, x, y):
    tx = node(g, "ShaderNodeTexImage", x, y)
    if name not in images:
        path = cache / name / (name + "-0001.png")
        im = bpy.data.images.load(str(path))
        im.filepath = bpy.path.relpath(str(path))
        im.source = "SEQUENCE"
        im.colorspace_settings.name = "Non-Color"
        images[name] = im
    tx.image = images[name]
    tx.extension = "CLIP"
    tx.image_user.frame_duration = 480
    tx.image_user.frame_start = 1
    tx.image_user.frame_offset = 0
    tx.image_user.use_auto_refresh = True
    assign(g, tx.inputs[0], combine(g, u, v, 0.0, x - 195, y))
    return tx.outputs["Color"]


def mix(g, a, b, f, x, y):
    n = node(g, "ShaderNodeMixRGB", x, y)
    for i, v in enumerate((f, a, b)):
        assign(g, n.inputs[i], v)
    return n.outputs[0]


def prior(socket):
    if socket.is_linked:
        return socket.links[0].from_socket
    v = socket.default_value
    return (v, v, v, 1.0) if isinstance(v, float) else tuple(v)


def wet_material(original):
    mat = original.copy()
    mat.name = "Surge | " + original.name
    g = mat.node_tree
    p = g.nodes["Principled BSDF"]
    xyz = node(g, "ShaderNodeNewGeometry", -3600, -2410).outputs["Position"]
    x, y, z = split(g, xyz, -3410, -2460)
    u, v = uv(g, x, y, 48.0, 119.2, 32.0, 38.4, -3210, -2360)
    # Interpolate neighboring horizontal slices of the world-space film. The same
    # two shared materials can therefore resolve separate contacts on every stone.
    zindex = math(g, "ADD", math(g, "MULTIPLY", z, 5.0, -3070, -2810), 15.5, -2880, -2810)
    lower = math(g, "FLOOR", zindex, 0.0, -2630, -2710)
    frac = math(g, "FRACT", zindex, 0.0, -2650, -2930)
    band = math(g, "MAXIMUM", math(g, "MINIMUM", v, 0.997, -2670, -2200), 0.003, -2460, -2200)
    row = math(g, "MULTIPLY", math(g, "ADD", lower, band, -2240, -2500), 1.0 / 40, -2050, -2500)
    wet0 = image(g, "Film", u, row, -1600, -2170)
    wet1 = image(g, "Film", u, math(g, "ADD", row, 1.0 / 40, -2020, -2780), -1600, -2630)
    contact = mix(g, wet0, wet1, frac, -1190, -2420)
    # The outer shoreline retains a slower high-water line driven by the original swell.
    sx, sy = uv(g, x, y, -200.8, -151.0, 401.6, 2602.0, -3190, -3240)
    level = image(g, "Tide", sx, sy, -2520, -3400)
    high = math(g, "SUBTRACT", math(g, "MULTIPLY", level, 4.0, -2100, -3360), 1.92, -1900, -3360)
    tide = math(g, "MULTIPLY", math(g, "SUBTRACT", high, z, -1670, -3360), 3.5, -1470, -3360, True)
    a = math(g, "MINIMUM", u, math(g, "SUBTRACT", 1.0, u, -1200, -3130), -970, -3020)
    b = math(g, "MINIMUM", v, math(g, "SUBTRACT", 1.0, v, -1200, -3470), -970, -3270)
    local = math(
        g,
        "MULTIPLY",
        math(g, "SUBTRACT", math(g, "MINIMUM", a, b, -780, -3150), 0.11, -586, -3150),
        10.0,
        -390,
        -3150,
        True,
    )
    wet = mix(g, tide, contact, local, -156, -2670)
    # Narrow streaks follow gravity as the deposited layer thins.
    streak = node(g, "ShaderNodeTexNoise", -910, -1860)
    streak.inputs["Scale"].default_value = 1.0
    streak.inputs["Detail"].default_value = 4.6
    streak.inputs["Distortion"].default_value = 0.23
    drift = node(g, "ShaderNodeVectorMath", -1615, -1660)
    drift.operation = "ADD"
    assign(g, drift.inputs[0], xyz)
    for k, offset in ((1, 0.0), (480, 2.3)):
        drift.inputs[1].default_value = (0.0, 0.0, offset)
        drift.inputs[1].keyframe_insert("default_value", frame=k)
    stretch = node(g, "ShaderNodeVectorMath", -1350, -1660)
    stretch.operation = "MULTIPLY"
    stretch.inputs[1].default_value = (9.0, 9.0, 0.87)
    assign(g, stretch.inputs[0], drift.outputs[0])
    assign(g, streak.inputs[0], stretch.outputs[0])
    flow = math(g, "ADD", math(g, "MULTIPLY", streak.outputs[0], 1.9, -505, -1880), 0.46, -316, -1880)
    sat = math(g, "MULTIPLY", wet, flow, 68, -2230, True)
    old = prior(p.inputs["Base Color"])
    dark = node(g, "ShaderNodeMixRGB", 296, -2010)
    dark.blend_type = "MULTIPLY"
    assign(g, dark.inputs[0], sat)
    assign(g, dark.inputs[1], old)
    dark.inputs[2].default_value = (0.30, 0.38, 0.43, 1)
    assign(g, p.inputs["Base Color"], dark.outputs[0])
    for i, (key, to) in enumerate(
        [("Roughness", 0.135), ("Coat Weight", 1.0), ("Coat Roughness", 0.074), ("Coat IOR", 1.333)]
    ):
        sock = p.inputs[key]
        result = mix(g, prior(sock), (to, to, to, 1.0), sat, 535 + i * 211, -2320 - i * 160)
        assign(g, sock, result)
    p.location = (1540, -250)
    g.nodes["Material Output"].location = (1890, -250)
    return mat


def stones():
    copies = {}
    for label in ("01", "03"):
        model = s.objects["Fjord / Sc Rockplain rocks " + label]
        src = model.data
        model["Linked original"] = src
        model.data = src.copy()
        for i, mat in enumerate(src.materials):
            if mat.name not in copies:
                copies[mat.name] = wet_material(mat)
            model.data.materials[i] = copies[mat.name]
    assert len(copies) == 2


def volume():
    density = bpy.data.volumes.new("FLIP | resolved density")
    density.filepath = bpy.path.relpath(str(cache / "Liquid/Liquid-0001.vdb"))
    density.is_sequence = True
    density.frame_start = 1
    density.frame_duration = 480
    density.frame_offset = 0
    density.sequence_mode = "EXTEND"
    source = bpy.data.objects.new("FLIP | density sequence", density)
    s.collection.objects.link(source)
    source.location = (48.1, 119.3, -3.1)
    source.hide_set(True)
    source.hide_render = True
    obj = bpy.data.objects.new("FLIP | overtopping water", bpy.data.meshes.new("FLIP surface"))
    s.collection.objects.link(obj)
    mod = obj.modifiers.new("Surface from transferred mass", "VOLUME_TO_MESH")
    mod.object = source
    mod.grid_name = "density"
    mod.threshold = 0.42
    mod.resolution_mode = "GRID"
    mod.use_smooth_shade = True
    mod.adaptivity = 0.0
    smooth = obj.modifiers.new("Filter voxel edges", "SMOOTH")
    smooth.factor = 0.46
    smooth.iterations = 2
    obj.cycles.use_deform_motion = False
    water = bpy.data.materials["Cold seawater | dielectric"].copy()
    water.name = "Surge | aerated FLIP"
    g = water.node_tree
    coord = node(g, "ShaderNodeNewGeometry", -2610, -1050).outputs["Position"]
    x, y, _ = split(g, coord, -2300, -1050)
    u, v = uv(g, x, y, 48.0, 119.2, 32.0, 38.4, -2050, -1120)
    air = image(g, "White", u, v, -1440, -1140)
    attr = next(n for n in g.nodes if n.type == "ATTRIBUTE" and n.attribute_name == "Retained foam")
    for link in list(attr.outputs["Fac"].links):
        assign(g, link.to_socket, air)
    obj.data.materials.append(water)
    sea = s.objects["Fjord | animated water"]
    coords = points(sea.data)
    edge = np.minimum.reduce(
        [coords[:, 0] - 48.0, 80.0 - coords[:, 0], coords[:, 1] - 119.2, 157.6 - coords[:, 1]]
    )
    weight = np.clip((edge - 4.05) / 3.0, 0, 1)
    shift = -2.94 * weight**2 * (3.0 - 2.0 * weight)
    sea.data.attributes.new("Inner bank recess", "FLOAT", "POINT").data.foreach_set(
        "value", shift.astype("f4")
    )
    nt = sea.modifiers["Spilling crests and stored foam"].node_group
    outlet = next(n for n in nt.nodes if n.type == "GROUP_OUTPUT")
    outlet.location = (1460, 425)
    old = outlet.inputs[0].links[0].from_socket
    heave = node(nt, "GeometryNodeInputNamedAttribute", 545, -620)
    heave.data_type = "FLOAT"
    heave.inputs["Name"].default_value = "Inner bank recess"
    pos = node(nt, "GeometryNodeSetPosition", 1140, 425)
    assign(nt, pos.inputs["Geometry"], old)
    assign(nt, pos.inputs["Offset"], combine(nt, 0.0, 0.0, heave.outputs["Attribute"], 865, -424))
    assign(nt, outlet.inputs[0], pos.outputs[0])


def spray():
    slots = 24576
    file = cache / "Impact.mdd"
    assert file.stat().st_size == 1928 + slots * 12 * 480
    p = np.fromfile(file, ">f4", count=3 * slots, offset=1928).astype("f4")
    m = bpy.data.meshes.new("Secondary spray | contacts")
    m.vertices.add(slots)
    m.vertices.foreach_set("co", p)
    m.update()
    obj = bpy.data.objects.new("Impact | splash and drift", m)
    s.collection.objects.link(obj)
    mod = obj.modifiers.new("Contact parcels", "MESH_CACHE")
    mod.cache_format = "MDD"
    mod.filepath = bpy.path.relpath(str(file))
    mod.deform_mode = "OVERWRITE"
    mod.time_mode = "FRAME"
    mod.frame_start = 1.0
    mod.frame_scale = 1.0
    mod.forward_axis = "POS_Y"
    mod.up_axis = "POS_Z"
    g = s.objects["Wake | gas-driven sea spray"].modifiers[-1].node_group.copy()
    g.name = "Shore | impact mist and white beads"
    pts = next(n for n in g.nodes if n.bl_idname == "GeometryNodeMeshToPoints")
    pts.inputs["Radius"].default_value = 0.0085
    grid = next(n for n in g.nodes if n.bl_idname == "GeometryNodePointsToVolume")
    grid.inputs["Voxel Size"].default_value = 0.075
    grid.inputs["Radius"].default_value = 0.118
    grid.inputs["Density"].default_value = 0.054
    obj.cycles.use_deform_motion = False
    obj.modifiers.new("Light in secondary droplets", "NODES").node_group = g


def redirect():
    path = Path(bpy.data.filepath).parent
    for name in (
        "Spray.mdd",
        "Surf.mdd",
        "Beach.npz",
        *[f"SkyMaps/Sky-{i:03d}.hdr" for i in range(1, 22)],
        *[f"Coupled/Interface/Wake-{i:04d}.tga" for i in range(1, 481)],
    ):
        if (path / name).read_bytes() != (folder / name).read_bytes():
            raise ValueError(f"Changed input {name}")
    for ob in ("Wake | gas-driven sea spray", "Surf | shift, foam, heave"):
        mod = s.objects[ob].modifiers[0]
        name = "Spray.mdd" if ob.startswith("Wake") else "Surf.mdd"
        assert Path(bpy.path.abspath(mod.filepath)).resolve() == path / name
        mod.filepath = bpy.path.relpath(str(folder / name))
    for im in bpy.data.images:
        if im.name.startswith("Sky-") or im.name.startswith("Wake-"):
            relative = Path(bpy.path.abspath(im.filepath)).resolve().relative_to(path)
            im.filepath = bpy.path.relpath(str(folder / relative))


def bake():
    target = folder / "Surge.blend"
    if target.exists():
        raise FileExistsError(target)
    for name in ("White", "Film", "Tide", "Liquid"):
        suffix = "vdb" if name == "Liquid" else "png"
        for i in range(1, 481):
            file = cache / name / f"{name}-{i:04}.{suffix}"
            if not file.exists() or file.stat().st_size < 64:
                raise ValueError(file)
    redirect()
    volume()
    stones()
    spray()
    s.frame_set(26)
    s.render.use_lock_interface = True
    s["Project"] = "North Passage | Surge"
    s["Impact"] = (
        "Local 3D FLIP. The main water, rocks, wind, sky and chase path use the verified source."
    )
    s.render.filepath = "//Frames/Film-"
    check()
    bpy.ops.wm.save_as_mainfile(filepath=str(target), relative_remap=True, compress=True)
    print("Saved", target)


def transition():
    """Match the outer band to the evaluated swell while preserving the resolved impact."""
    obj = s.objects["FLIP | overtopping water"]
    sea = s.objects["Fjord | animated water"]
    probe = sea.copy()
    probe.name = "Reference | undisturbed crest heights"
    s.collection.objects.link(probe)
    probe.hide_set(True)
    probe.hide_render = True
    surf = probe.modifiers["Spilling crests and stored foam"]
    g = surf.node_group.copy()
    surf.node_group = g
    output = next(n for n in g.nodes if n.type == "GROUP_OUTPUT")
    last = output.inputs[0].links[0].from_node
    assert last.bl_idname == "GeometryNodeSetPosition"
    base = last.inputs["Geometry"].links[0].from_socket
    g.nodes.remove(last)
    center = node(g, "GeometryNodeInputPosition", 450, 830)
    dist = node(g, "ShaderNodeVectorMath", 620, 830)
    dist.operation = "DISTANCE"
    assign(g, dist.inputs[0], center.outputs[0])
    assign(g, dist.inputs[1], (64, 138.4, 0))
    outer = math(g, "GREATER_THAN", dist.outputs["Value"], 38.0, 838, 830)
    crop = node(g, "GeometryNodeDeleteGeometry", 1100, 520)
    crop.domain = "POINT"
    assign(g, crop.inputs["Geometry"], base)
    assign(g, crop.inputs["Selection"], outer)
    assign(g, output.inputs[0], crop.outputs[0])

    g = bpy.data.node_groups.new("FLIP | meet the animated sea", "GeometryNodeTree")
    for io in ("INPUT", "OUTPUT"):
        g.interface.new_socket(name="Geometry", in_out=io, socket_type="NodeSocketGeometry")
    src = node(g, "NodeGroupInput", 1010, 930)
    out = node(g, "NodeGroupOutput", 1790, 830)
    pos = node(g, "GeometryNodeInputPosition", -2090, 100)
    x, y, z = split(g, pos.outputs[0], -1900, 115)
    edges = []
    for i, (coord, mid, r) in enumerate(((x, 64.0, 16.0), (y, 138.4, 19.2))):
        level = 375 - 210 * i
        d = math(g, "SUBTRACT", coord, mid, -1680, level)
        d = math(g, "ABSOLUTE", d, 0.0, -1490, level)
        edges.append(math(g, "SUBTRACT", r, d, -1300, level))
    band = math(g, "MINIMUM", *edges, -1090, 280)

    def ramp(inp, lo, hi, u, v):
        n = node(g, "ShaderNodeMapRange", u, v)
        n.interpolation_type = "SMOOTHERSTEP"
        n.clamp = True
        for i, t in enumerate((inp, lo, hi, 0.0, 1.0)):
            assign(g, n.inputs[i], t)
        return n.outputs[0]

    # The reference keeps horizontal displacements and interpolated triangular faces.
    info = node(g, "GeometryNodeObjectInfo", -1660, -530)
    info.transform_space = "RELATIVE"
    info.inputs["Object"].default_value = probe
    cast = node(g, "GeometryNodeRaycast", -1220, -520)
    assign(g, cast.inputs["Target Geometry"], info.outputs["Geometry"])
    assign(g, cast.inputs["Source Position"], combine(g, x, y, 6.0, -1470, -715))
    cast.inputs["Ray Direction"].default_value = (0.0, 0.0, -1.0)
    cast.inputs["Ray Length"].default_value = 12.0
    target = split(g, cast.outputs["Hit Position"], -952, -610)[2]
    # Match the crest tangents across the join. Drop away below the wave outside the box.
    noise = node(g, "ShaderNodeTexNoise", -1490, 765)
    assign(g, noise.inputs[0], pos.outputs[0])
    noise.inputs["Scale"].default_value = 0.38
    noise.inputs["Detail"].default_value = 3.0
    jitter = math(g, "SUBTRACT", noise.outputs[0], 0.5, -1240, 756)
    jitter = math(g, "MULTIPLY", jitter, 2.0, -1030, 710)
    margin = math(g, "ADD", band, jitter, -820, 510)
    influence = ramp(margin, 9.8, 4.1, -615, 623)
    inner = ramp(band, 0.38, 1.76, -616, 287)
    alpha = math(g, "MULTIPLY", influence, inner, -387, 433)
    top = ramp(z, -3.21, -2.57, -610, -180)
    active = math(g, "MULTIPLY", top, cast.outputs["Is Hit"], -380, -195)
    alpha = math(g, "MULTIPLY", alpha, active, -130, 380)
    bias = math(g, "SUBTRACT", margin, 2.21, -615, -460)
    bias = math(g, "MULTIPLY", bias, 0.004, -395, -456)
    gap = math(g, "SUBTRACT", target, z, -383, -680)
    rise = math(g, "ADD", gap, bias, -166, -505)
    delta = math(g, "MULTIPLY", rise, alpha, 150, 270)
    move = node(g, "GeometryNodeSetPosition", 1470, 826)
    assign(g, move.inputs["Geometry"], src.outputs[0])
    assign(g, move.inputs["Offset"], combine(g, 0.0, 0.0, delta, 750, 430))
    # Carry bathymetry from the actual displaced triangles to the new liquid mesh.
    depth = node(g, "GeometryNodeInputNamedAttribute", -1660, -990)
    depth.data_type = "FLOAT"
    depth.inputs["Name"].default_value = "Water depth"
    cast.data_type = "FLOAT"
    assign(g, cast.inputs["Attribute"], depth.outputs["Attribute"])
    keep = node(g, "GeometryNodeStoreNamedAttribute", 1750, 560)
    keep.data_type = "FLOAT"
    keep.domain = "POINT"
    keep.inputs["Name"].default_value = "Water depth"
    assign(g, keep.inputs["Geometry"], move.outputs[0])
    assign(g, keep.inputs["Value"], cast.outputs["Attribute"])
    out.location.x = 2075
    assign(g, out.inputs[0], keep.outputs["Geometry"])
    obj.modifiers.new("Swell matched perimeter", "NODES").node_group = g


def refine():
    target = folder / "Inlet.blend"
    if target.exists():
        raise FileExistsError(target)
    if s.get("Project") != "North Passage | Surge":
        raise ValueError("Use the checked Surge scene")
    transition()
    s.frame_set(26)
    s.render.filepath = "//Waterline/Film-"
    check()
    bpy.ops.wm.save_as_mainfile(filepath=str(target), relative_remap=True, compress=True)
    print("Saved", target)


check()
images = {}
if sys.argv[-1] == "refine":
    refine()
elif s.get("Project") != "North Passage | Breakers":
    raise ValueError("Load the original Breakers file")
elif sys.argv[-1] == "export":
    export()
elif sys.argv[-1] == "attach":
    bake()
else:
    raise ValueError("Choose export, attach or refine")
