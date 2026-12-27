# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Build the Breakers study from a verified copy of the reciprocal wake shot."""

import json
import os
import sys
from pathlib import Path

import bpy
import numpy as np
import tomllib

home = Path(os.environ.get("FOLKEX_DIR", Path(__file__).resolve().parents[2]))
directory = home / "build/Breakers"
target = directory / "Breakers.blend"
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene
import surf

s = bpy.context.scene
if (
    not bpy.app.background
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError("Use a separate offline background session with automatic execution off")
if s.get("Project") != "North Passage | Reciprocal wake" or s.frame_end != 480 or s.render.fps != 24:
    raise ValueError("Load the matched reciprocal wake shot")
if target.exists():
    raise FileExistsError(target)
extension = bpy.context.preferences.addons["bl_ext.user_default.geo_scatter"]
manifest = Path(sys.modules[extension.module].__file__).with_name("blender_manifest.toml")
assert tomllib.loads(manifest.read_text(encoding="utf-8-sig"))["version"] == "5.6.4"
assert bpy.app.version[:3] == (5, 2, 6)


def check():
    status = scene.dependency_audit(bpy.data)
    print("Dependencies", status, flush=True)
    assert not status["blocked"] and not any(
        i.is_missing
        for group in (bpy.data.objects, bpy.data.materials, bpy.data.meshes, bpy.data.node_groups)
        for i in group
    )


def points(mesh):
    v = np.empty(3 * len(mesh.vertices), dtype="f4")
    mesh.vertices.foreach_get("co", v)
    return v.reshape(-1, 3)


def register():
    water = points(s.objects["Fjord | animated water"].data).reshape(1352, 315, 3)
    bed = points(s.objects["North Passage | registered terrain"].data).reshape(641, 495, 3)
    dg = bpy.context.evaluated_depsgraph_get()
    models = {}

    def stones():
        for item in dg.object_instances:
            if (
                item.is_instance
                and item.parent.name == "scatter_obj : Snow and rocks"
                and abs(item.matrix_world.translation.z) < 12
            ):
                obj = item.object
                if obj.name not in models:
                    models[obj.name] = points(obj.data)
                yield models[obj.name], np.asarray(item.matrix_world, dtype="f4")

    return surf.bake(directory, bed, water, stones())


def redirect():
    source = Path(bpy.data.filepath).parent
    cache = s.objects["Wake | gas-driven sea spray"].modifiers[0]
    for location in (
        Path("Spray.mdd"),
        *[Path(f"Coupled/Interface/Wake-{k:04d}.tga") for k in range(1, 481)],
        *[Path(f"SkyMaps/Sky-{k:03d}.hdr") for k in range(1, 22)],
    ):
        if (source / location).read_bytes() != (directory / location).read_bytes():
            raise RuntimeError(f"Missing or changed {location}")
    cache.filepath = bpy.path.relpath(str(directory / "Spray.mdd"))
    for img in bpy.data.images:
        if img.name.startswith("Sky-") or img.name.startswith("Wake-"):
            path = Path(bpy.path.abspath(img.filepath)).resolve().relative_to(source)
            img.filepath = bpy.path.relpath(str(directory / path))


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


def vec(g, op, a, b, x, y):
    n = node(g, "ShaderNodeVectorMath", x, y)
    n.operation = op
    assign(g, n.inputs[0], a)
    assign(g, n.inputs["Scale" if op == "SCALE" else 1], b)
    return n.outputs[0]


def split(g, v, x, y):
    n = node(g, "ShaderNodeSeparateXYZ", x, y)
    assign(g, n.inputs[0], v)
    return n.outputs


def combine(g, values, x, y):
    n = node(g, "ShaderNodeCombineXYZ", x, y)
    for i, v in enumerate(values):
        assign(g, n.inputs[i], v)
    return n.outputs[0]


def mod(obj, label, end):
    g = bpy.data.node_groups.new(label, "GeometryNodeTree")
    for direction in ("INPUT", "OUTPUT"):
        g.interface.new_socket(name="Geometry", in_out=direction, socket_type="NodeSocketGeometry")
    start = node(g, "NodeGroupInput", -1350, 440)
    stop = node(g, "NodeGroupOutput", end, 440)
    obj.modifiers.new(label, "NODES").node_group = g
    return g, start.outputs[0], stop.inputs[0]


def source(label, pts):
    mesh = bpy.data.meshes.new(label)
    mesh.vertices.add(len(pts))
    mesh.vertices.foreach_set("co", np.ascontiguousarray(pts, dtype="f4").ravel())
    mesh.update()
    ob = bpy.data.objects.new(label, mesh)
    s.collection.objects.link(ob)
    ob.hide_render = True
    ob.hide_set(True)
    return ob


def sample(g, ob, index, x, y):
    info = node(g, "GeometryNodeObjectInfo", x - 260, y)
    info.inputs["Object"].default_value = ob
    v = node(g, "GeometryNodeInputPosition", x - 260, y - 275)
    get = node(g, "GeometryNodeSampleIndex", x, y)
    get.data_type = "FLOAT_VECTOR"
    get.domain = "POINT"
    get.clamp = True
    assign(g, get.inputs["Geometry"], info.outputs["Geometry"])
    assign(g, get.inputs["Value"], v.outputs[0])
    assign(g, get.inputs["Index"], index)
    return get.outputs["Value"]


def water():
    data = np.load(directory / "Beach.npz")
    ocean = s.objects["Fjord | animated water"]
    raw = directory / "Surf.mdd"
    n = int(data["index"].max()) + 1
    assert raw.stat().st_size == 1928 + 480 * 12 * n
    driver = source(
        "Surf | shift, foam, heave", np.fromfile(raw, ">f4", offset=1928, count=n * 3).reshape(-1, 3)
    )
    cache = driver.modifiers.new("Shoreline | 24 fps", "MESH_CACHE")
    cache.cache_format = "MDD"
    cache.filepath = bpy.path.relpath(str(raw))
    cache.deform_mode = "OVERWRITE"
    cache.time_mode = "FRAME"
    cache.frame_start = 1.0
    cache.frame_scale = 1.0
    cache.forward_axis = "POS_Y"
    cache.up_axis = "POS_Z"
    g, old, out = mod(ocean, "Spilling crests and stored foam", 720)

    def attribute(name, kind, values, y):
        a = ocean.data.attributes.new(name, kind, "POINT")
        a.data.foreach_set("value" if kind == "INT" else "vector", values.ravel())
        n = node(g, "GeometryNodeInputNamedAttribute", -1450, y)
        n.data_type = kind
        n.inputs["Name"].default_value = name
        return n.outputs["Attribute"]

    index = attribute("Coastal index", "INT", data["index"], -355)
    direction = attribute("Approach", "FLOAT_VECTOR", data["directions"], -605)
    fields = split(g, sample(g, driver, index, -925, 35), -695, 20)
    drift = vec(g, "SCALE", direction, fields[0], -425, -150)
    heave = combine(g, (0.0, 0.0, fields[2]), -425, -370)
    offset = vec(g, "ADD", drift, heave, -170, -160)
    move = node(g, "GeometryNodeSetPosition", 35, 440)
    assign(g, move.inputs["Geometry"], old)
    assign(g, move.inputs["Offset"], offset)
    foam = node(g, "GeometryNodeStoreNamedAttribute", 335, 440)
    foam.domain = "POINT"
    foam.data_type = "FLOAT"
    foam.inputs["Name"].default_value = "Retained foam"
    assign(g, foam.inputs["Geometry"], move.outputs[0])
    assign(g, foam.inputs["Value"], fields[1])
    assign(g, out, foam.outputs[0])


def suds():
    g = bpy.data.materials["Cold seawater | dielectric"].node_tree
    p = g.nodes["Principled BSDF"]
    final = g.nodes["Material Output"]
    attr = node(g, "ShaderNodeAttribute", -1320, -1470)
    attr.attribute_name = "Retained foam"
    geo = node(g, "ShaderNodeNewGeometry", -2450, -1640)
    flow = node(g, "ShaderNodeVectorMath", -2160, -1640)
    flow.operation = "ADD"
    assign(g, flow.inputs[0], geo.outputs["Position"])
    for f in (1, 480):
        flow.inputs[1].default_value = (-0.014 * (f - 1), -0.007 * (f - 1), 0)
        flow.inputs[1].keyframe_insert("default_value", frame=f)
    curl = node(g, "ShaderNodeTexNoise", -1880, -1640)
    curl.inputs["Scale"].default_value = 1.22
    curl.inputs["Detail"].default_value = 5.0
    curl.inputs["Roughness"].default_value = 0.63
    curl.inputs["Distortion"].default_value = 0.63
    assign(g, curl.inputs["Vector"], flow.outputs[0])
    micro = node(g, "ShaderNodeTexVoronoi", -1300, -2020)
    micro.feature = "DISTANCE_TO_EDGE"
    micro.inputs["Scale"].default_value = 9.0
    assign(
        g,
        micro.inputs["Vector"],
        vec(
            g,
            "ADD",
            flow.outputs[0],
            vec(g, "SCALE", curl.outputs["Color"], 0.36, -1560, -1810),
            -1550,
            -2020,
        ),
    )
    filaments = math(g, "MULTIPLY", micro.outputs["Distance"], 0.7, -1010, -2020)
    cells = math(g, "SUBTRACT", curl.outputs["Fac"], filaments, -810, -1710)
    cut = math(g, "SUBTRACT", cells, 0.52, -610, -1710)
    rough = math(g, "MULTIPLY", cut, 2.25, -425, -1710)
    swirl = node(g, "ShaderNodeTexNoise", -1350, -2520)
    swirl.inputs["Scale"].default_value = 0.26
    swirl.inputs["Detail"].default_value = 4.8
    swirl.inputs["Distortion"].default_value = 2.5
    assign(g, swirl.inputs["Vector"], flow.outputs[0])
    ribbon = math(g, "SUBTRACT", swirl.outputs["Fac"], 0.51, -1020, -2530)
    trough = math(g, "MULTIPLY", ribbon, 1.85, -820, -2520)
    mottling = math(g, "ADD", trough, rough, -180, -1900)
    base = math(g, "MULTIPLY", attr.outputs["Fac"], 0.92, -432, -1370)
    texture = math(g, "ADD", mottling, base, 20, -1770)
    threshold = math(g, "SUBTRACT", texture, 0.165, 200, -1960)
    broken = math(g, "MULTIPLY", threshold, 2.75, 395, -1980, True)
    weight = math(g, "MULTIPLY", attr.outputs["Fac"], 1.46, 40, -1440, True)
    mask = math(g, "MULTIPLY", broken, weight, 255, -1440, True)
    bubbles = node(g, "ShaderNodeBsdfPrincipled", 540, -1220)
    bubbles.label = "Aerated rim"
    bubbles.inputs["Base Color"].default_value = (0.67, 0.85, 0.91, 1)
    bubbles.inputs["Roughness"].default_value = 0.54
    bubbles.inputs["IOR"].default_value = 1.33
    bump = node(g, "ShaderNodeBump", 200, -1750)
    bump.inputs["Strength"].default_value = 0.66
    bump.inputs["Distance"].default_value = 0.055
    assign(g, bump.inputs["Height"], cells)
    assign(g, bubbles.inputs["Normal"], bump.outputs[0])
    blend = node(g, "ShaderNodeMixShader", 1050, -130)
    assign(g, blend.inputs[0], mask)
    assign(g, blend.inputs[1], p.outputs[0])
    assign(g, blend.inputs[2], bubbles.outputs[0])
    final.location = (1280, -130)
    assign(g, final.inputs["Surface"], blend.outputs[0])


def clock(g, x, y):
    return node(g, "GeometryNodeInputSceneTime", x, y).outputs["Seconds"]


def branches(label, seed):
    """Two delayed bending modes, each weighted towards outboard tips above the collar."""
    obj = s.objects[label]
    xyz = points(obj.data)
    height = xyz[:, 2].max()
    spread = np.percentile(np.hypot(*xyz[:, :2].T), 98)
    g, old, out = mod(obj, "Branch flex | " + str(seed + 1), 1200)
    v = node(g, "GeometryNodeInputPosition", -1530, 10).outputs[0]
    x, y, z = split(g, v, -1290, 40)
    norm = math(g, "MULTIPLY", z, 1.0 / height, -1040, 180, True)
    h = math(g, "SUBTRACT", norm, 0.052, -810, 180, True)
    pin = math(g, "MULTIPLY", h, 3.7, -605, 180, True)
    flat = vec(g, "MULTIPLY", v, (1, 1, 0), -1250, -230)
    length = node(g, "ShaderNodeVectorMath", -1020, -230)
    length.operation = "LENGTH"
    assign(g, length.inputs[0], flat)
    r = math(g, "MULTIPLY", length.outputs["Value"], 1.0 / spread, -820, -230, True)
    lever = math(g, "MULTIPLY", pin, math(g, "MULTIPLY", r, r, -580, -210), -360, 100)
    travel = vec(g, "MULTIPLY", v, (2.3 / spread, -1.8 / spread, 9.0 / height), -1290, -510)
    co = split(g, travel, -1040, -510)
    angle = math(g, "ADD", math(g, "ADD", co[0], co[1], -800, -510), co[2], -595, -510)
    time = clock(g, -1280, -815)
    beat = math(g, "MULTIPLY", time, 3.7 + 0.29 * (seed % 6), -1050, -815)
    wave = math(g, "ADD", beat, seed * 1.3, -810, -815)
    phase = math(g, "ADD", angle, wave, -350, -510)
    w = math(g, "SINE", phase, 0, -135, -510)
    flutter = math(
        g,
        "SINE",
        math(g, "ADD", phase, math(g, "MULTIPLY", time, 4.82, -560, -1045), -140, -820),
        0,
        70,
        -815,
    )
    pulse = math(g, "ADD", w, math(g, "MULTIPLY", flutter, 0.31, 275, -815), 470, -570)
    shift = math(g, "MULTIPLY", pulse, lever, 680, -230)
    offset = vec(g, "SCALE", (0.062 * spread, 0.037 * spread, 0.052 * spread), shift, 890, -190)
    move = node(g, "GeometryNodeSetPosition", 950, 425)
    assign(g, move.inputs["Geometry"], old)
    assign(g, move.inputs["Offset"], offset)
    assign(g, out, move.outputs[0])
    obj.cycles.use_deform_motion = False


def wind():
    """Slope wind rotates each instance about its own root. Leave the distribution untouched."""
    cfg = json.loads((home / "build/Wind/config.json").read_text())
    low = np.load(home / "build/weather/wind.npy")[0, :, :, :3]
    assert (
        low.shape == (108, 96, 3)
        and cfg["bounds"] == [-1920.0, -960.0, 1920.0, 3360.0]
        and np.isfinite(low).all()
    )
    tilt = np.zeros_like(low)
    tilt[:, :, 0] = -low[:, :, 1]
    tilt[:, :, 1] = low[:, :, 0]
    control = source("Inlet | basal wind field", tilt.reshape(-1, 3))
    obj = s.objects["scatter_obj : Pines"]
    g, old, out = mod(obj, "Bending in valley wind", 1100)
    p = node(g, "GeometryNodeInputPosition", -1960, 10).outputs[0]
    coords = split(g, p, -1730, 0)

    def index(socket, origin, maximum, y):
        f = math(g, "ADD", socket, origin, -1510, y)
        f = math(g, "MULTIPLY", f, 0.025, -1310, y)
        f = math(g, "FLOOR", f, 0, -1120, y)
        return math(g, "MINIMUM", math(g, "MAXIMUM", f, 0, -930, y), maximum, -735, y)

    i = index(coords[0], 1920.0, 95, 60)
    j = index(coords[1], 960.0, 107, -225)
    key = math(g, "ADD", i, math(g, "MULTIPLY", j, 96, -540, -225), -340, 20)
    tilt = sample(g, control, key, 55, 100)
    t = clock(g, -1510, -780)
    travel = math(
        g,
        "ADD",
        math(g, "MULTIPLY", coords[0], -0.124, -1360, -465),
        math(g, "MULTIPLY", coords[1], -0.066, -1360, -625),
        -1100,
        -470,
    )
    phase = math(g, "ADD", travel, math(g, "MULTIPLY", t, 2.83, -1080, -815), -850, -575)
    phase2 = math(g, "ADD", math(g, "MULTIPLY", phase, 1.63, -640, -750), t, -435, -765)
    gust = math(
        g,
        "ADD",
        math(g, "SINE", phase, 0, -625, -460),
        math(g, "MULTIPLY", math(g, "SINE", phase2, 0, -225, -760), 0.48, -20, -775),
        180,
        -490,
    )
    strength = math(g, "MULTIPLY", math(g, "ADD", gust, 1.20, 370, -490), 0.0046, 555, -490)
    amount = vec(g, "SCALE", tilt, strength, 550, 110)
    rot = node(g, "GeometryNodeRotateInstances", 830, 440)
    assign(g, rot.inputs["Instances"], old)
    rot.inputs["Local Space"].default_value = False
    assign(g, rot.inputs["Pivot Point"], p)
    assign(g, rot.inputs["Rotation"], amount)
    assign(g, out, rot.outputs[0])


def optics():
    mat = bpy.data.materials["Marine spray | phase"]
    g = mat.node_tree
    vol = next(
        n
        for n in g.nodes
        if n.type == "PRINCIPLED_VOLUME" or n.bl_idname == "ShaderNodeVolumePrincipled"
    )
    for link in list(vol.inputs["Emission Strength"].links):
        g.links.remove(link)
    vol.inputs["Emission Strength"].default_value = 0.0
    vol.inputs["Density"].default_value = 2.68
    vol.inputs["Anisotropy"].default_value = 0.58
    vol.inputs["Color"].default_value = (0.961, 0.983, 0.99, 1.0)
    vol.inputs["Absorption Color"].default_value = (0.014, 0.041, 0.066, 1.0)
    vol.label = "Non-emitting sea mist | daylight and engine scatter"
    mist = s.objects["Wake | gas-driven sea spray"]
    mist.visible_shadow = True
    mist.visible_volume_scatter = True
    grid = next(
        n for n in mist.modifiers[-1].node_group.nodes if n.bl_idname == "GeometryNodePointsToVolume"
    )
    grid.inputs["Voxel Size"].default_value = 0.104
    grid.inputs["Radius"].default_value = 0.216
    drops = bpy.data.materials["Suspended drops"].node_tree.nodes.get("Principled BSDF")
    drops.inputs["Emission Strength"].default_value = 0.0
    drops.inputs["IOR"].default_value = 1.333
    drops.inputs["Transmission Weight"].default_value = 0.56
    drops.inputs["Roughness"].default_value = 0.08
    drops.inputs["Base Color"].default_value = (0.71, 0.88, 0.96, 1)
    for ob in s.objects:
        if ob.type == "LIGHT":
            ob.data.use_shadow = True
            if ob.name.startswith("Engine spill"):
                ob.data.energy = 190.0
    s.cycles.max_bounces = 6
    s.cycles.volume_bounces = 4
    s.cycles.volume_step_rate = 0.85
    s.cycles.volume_max_steps = 1024


check()
s.frame_set(132)
redirect()
register()
water()
suds()
wind()
for number, name in enumerate(sorted(json.loads((home / "build/Estuary/Trees.json").read_text()))):
    branches(name, number)
optics()
s["Project"] = "North Passage | Breakers"
s["Coast"] = "Depth-limited spilling surf and transported foam on the registered water grid"
s["Wind"] = "Valley field, root rotation, height and radial tip flex"
s["Spray"] = "Zero self-emission, Cycles volume scattering, engine lights and sky"
s.render.use_lock_interface = True
s.render.filepath = "//Frames/Film-"
s.frame_set(132)
check()
bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True, relative_remap=True)
print("Saved", target)
