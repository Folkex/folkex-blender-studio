# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Rebuild the North Passage Cycles study from an authorized Geo-Scatter winter rig."""

import collections
import json
import os
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix, Vector

home = Path(__file__).resolve().parents[2]
base = Path(os.environ.get("FOLKEX_CINEMA", home / "build/Cinema")).resolve()
bot = Path(os.environ["FOLKEX_BOT"]).resolve()
output = "North-Passage.blend"
if (base / output).exists():
    raise FileExistsError(base / output)
if (
    not bpy.app.background
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Run a separate background Blender session offline with auto-execution disabled"
    )
if Path(bpy.data.filepath).resolve() != (bot / "comparison" / "Winter.blend").resolve():
    raise ValueError("Start from the registered winter project")
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene

if scene.dependency_audit(bpy.data)["blocked"]:
    raise RuntimeError("Resolve source dependencies before building")
addon = bpy.context.preferences.addons.get("bl_ext.user_default.geo_scatter")
if not addon:
    raise RuntimeError("Enable the licensed Geo-Scatter 5.6.4 extension in the isolated profile")
import tomllib

manifest = Path(sys.modules[addon.module].__file__).with_name("blender_manifest.toml")
if tomllib.loads(manifest.read_text(encoding="utf-8-sig"))["version"] != "5.6.4":
    raise RuntimeError("Verify the Geo-Scatter build")

s = bpy.context.scene


def log(*a):
    print("REPORT", *a, flush=True)


surf = s.objects["03 / Alpine snow / Ground"]
assert hasattr(surf, "scatter5") and bpy.app.version[:2] == (5, 2)
systems = ["Pines", "Snow and rocks", "Frozen ground cover"]
engine = [s.objects["scatter_obj : " + n] for n in systems]


def models(layer):
    nt = (
        s.objects["scatter_obj : " + layer]
        .modifiers[0]
        .node_group.nodes["s_instancing_list"]
        .node_tree
    )
    return [i.inputs["Object"].default_value for i in nt.nodes if i.name.startswith("singleIns|")]


palette = [models(n) for n in systems]
if [len(p) for p in palette] != [2, 2, 4]:
    raise ValueError("Check the original winter system palette")
# Only edit the in-memory scene. Keep the engine and its original instancing nodes.
keep = [surf, *engine] + sum(palette, [])
for o in list(s.objects):
    if o not in keep:
        bpy.data.objects.remove(o, do_unlink=True)
for col in list(s.collection.children):
    if not col.all_objects:
        bpy.data.collections.remove(col)
s.camera = None
data = json.load(open(base / "film.json"))
v = np.fromfile(base / "terrain.f32", dtype="<f4").reshape(-1, 3)
ind = np.arange(len(v), dtype="i4").reshape(data["rows"] + 1, data["cols"] + 1)[:-1, :-1].ravel()
tri = np.vstack(
    [np.column_stack((ind, ind + 1, ind + 495)), np.column_stack((ind + 495, ind + 1, ind + 496))]
)


def mesh(name, pts, faces):
    pts = np.asarray(pts, dtype="f4").reshape(-1, 3)
    faces = np.asarray(faces, dtype="i4").reshape(-1, 3)
    m = bpy.data.meshes.new(name)
    m.vertices.add(len(pts))
    m.vertices.foreach_set("co", pts.ravel())
    m.loops.add(faces.size)
    m.loops.foreach_set("vertex_index", faces.ravel())
    m.polygons.add(len(faces))
    m.polygons.foreach_set("loop_start", np.arange(0, faces.size, 3, dtype="i4"))
    m.update()
    return m


def weights():
    """Partition inlet triangles by slope, height and clustered vegetation cover."""
    mask = (
        (v[:, 1] > -320) & (v[:, 1] < 3350) & (abs(v[:, 0]) < 900) & (v[:, 2] < 220) & (v[:, 2] > -4)
    )
    faces = tri[mask[tri].all(1)]
    idx, k = np.unique(faces.ravel(), return_inverse=True)
    pts = v[idx]
    x, y, h = pts.T
    m = mesh("Fjord | planting surface", pts, k.reshape(-1, 3))
    surf.data = m
    surf.matrix_world = Matrix.Identity(4)
    surf.name = "Shoreline | Geo-Scatter emitter"
    norm = np.zeros(3 * len(pts), dtype="f4")
    m.vertices.foreach_get("normal", norm)
    up = norm.reshape(-1, 3)[:, 2]
    clump = np.clip(
        0.68
        + 0.26 * np.cos(x * 0.079 + y * 0.032)
        + 0.23 * np.sin(x * 0.031 - y * 0.089)
        + 0.18 * np.cos(x * 0.052 - y * 0.14),
        0.06,
        1,
    )
    w = [
        clump
        * (h > 9.5)
        * (h < 182)
        * np.clip((up - 0.44) * 3.0, 0.0, 1.0)
        * np.clip((194.0 - h) * 0.025, 0.05, 1.0),
        np.where((h >= -0.8) & (h < 7.0), 0.95, np.where((h > 5.0) & (h < 68.0), 0.048, 0.0)),
        clump * (h > 1.0) * (h < 12.0) * (up > 0.62),
    ]
    for i, name in enumerate(systems):
        g = surf.vertex_groups.get(name) or surf.vertex_groups.new(name=name)
        a = np.rint(w[i] * 16).astype(int)
        for j in range(1, 17):
            select = np.flatnonzero(a == j).tolist()
            if select:
                g.add(select, j / 16, "REPLACE")
        ps = surf.scatter5.particle_systems[name]
        ps.s_distribution_density = [0.0105, 0.046, 0.008][i]
        ps.s_distribution_method = "random"
        ps.s_mask_master_allow = False
        ps.s_mask_vg_ptr = name
        ps.s_mask_vg_allow = False
        ps.s_abiotic_master_allow = False
        ps.s_push_master_allow = False
        ps.s_scale_master_allow = True
        ps.s_rot_master_allow = True
        ps.s_rot_align_z_allow = False
        ps.s_rot_random_tilt_value = 0.08
        ps.s_scale_random_factor = (0.86, 0.86, 0.86)
        z = [2.36, 15.8, 3.1][i]
        ps.s_scale_default_value = (0.86, 0.86, 2.18) if not i else (z, z, z)
        ps.s_scale_default_multiplier = 1.0
        planes = k.reshape(-1, 3)
        cover = w[i][planes].mean(1)
        choose = np.random.default_rng(i + 330).random(len(planes)) < np.clip(cover * 1.35, 0.0, 1.0)
        ok = planes[choose]
        a0, a1 = np.unique(ok.ravel(), return_inverse=True)
        local = mesh("Banks / " + name, pts[a0], a1.reshape(-1, 3))
        layer = bpy.data.objects.new("Mask / " + name, local)
        s.collection.objects.link(layer)
        layer.hide_render = True
        layer.hide_set(True)
        engine[i].modifiers[0].node_group.nodes["s_surface_evaluator"].inputs[
            "Single Surface"
        ].default_value = layer
        log(name, "density", ps.s_distribution_density, len(ok), len(pts))
    surf.hide_render = True
    surf.hide_set(True)
    surf.data.update()


def assets():
    """Link the original licensed conifers and stone meshes into the active systems."""
    names = [
        "Sc conifer 01.001",
        "Sc conifer 03.001",
        "Sc Rockplain rocks 03",
        "Sc Rockplain rocks 01",
    ]
    with bpy.data.libraries.load(str(bot / "scatter_pro_library.blend"), link=True) as (a, b):
        assert all(i in a.objects for i in names)
        b.objects = names
    if len(b.objects) != 4 or any(a is None for a in b.objects):
        raise ValueError("Check the Scatter Pro collection")
    for o, a in zip(palette[0] + palette[1], b.objects):
        log("Asset", a.name, len(a.data.polygons), a.scale[:], a.bound_box[0][:], a.bound_box[6][:])
        o.data = a.data
        o.name = "Fjord / " + a.name
        o["Source species"] = a.name
        o.location = (0, -600, -250)
    for ob in palette[2]:
        ob.location = (0, -600, -250)
    for ob in sum(palette, []):
        ob.hide_render = True
        ob.hide_set(True)


def count():
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    c = collections.Counter()
    p = {}
    for i in dg.object_instances:
        if i.is_instance:
            c[i.object.name] += 1
            if i.object.name not in p:
                p[i.object.name] = [list(i.matrix_world.translation), list(i.matrix_world.to_scale())]
    log("Instances", c)
    log("Location", str(p)[:535])
    for o in engine:
        log("Engine", o.name, [(w.type, w.message) for w in o.modifiers[0].node_warnings][:6])
    return c


weights()
assets()
counts = count()
from math import cos, pi, radians, sin, sqrt, tan

s.render.engine = "CYCLES"
s.frame_start = 1
s.frame_end = 480
s.render.fps = 24
s.render.fps_base = 1
s.render.resolution_x = 1280
s.render.resolution_y = 720
s.render.resolution_percentage = 100
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGB"
s.render.image_settings.color_depth = "8"
s.render.image_settings.compression = 15
s.render.use_compositing = False
s.render.use_sequencer = False
s.render.film_transparent = False
s.render.use_persistent_data = True
s.render.use_lock_interface = True
s.render.use_motion_blur = True
s.render.motion_blur_shutter = 140 / 360
s.cycles.samples = 8
s.cycles.use_denoising = True
s.cycles.max_bounces = 4
s.cycles.glossy_bounces = 2
s.cycles.diffuse_bounces = 2
s.cycles.volume_bounces = 1
s.cycles.transparent_max_bounces = 6
s.cycles.sample_clamp_indirect = 4.0
s.cycles.use_adaptive_sampling = True
s.cycles.adaptive_threshold = 0.08
s.cycles.device = "GPU"
s.cycles.volume_step_rate = 1.8
s.view_settings.view_transform = "AgX"
s.view_settings.look = "AgX - Base Contrast"
s.view_settings.exposure = 0.24
s.render.use_border = False
s.world = bpy.data.worlds.new("Northern light")
s.world.use_nodes = True


def link(name, block=None):
    obj = bpy.data.objects.new(name, block)
    s.collection.objects.link(obj)
    return obj


def node(nt, kind, x, y=0):
    item = nt.nodes.new(kind)
    item.location = (x, y)
    return item


def wire(nt, src, dst):
    if isinstance(src, bpy.types.NodeSocket):
        nt.links.new(src, dst)
    else:
        dst.default_value = src


def mathnode(nt, op, a, b, x=0, y=0):
    n = node(nt, "ShaderNodeMath", x, y)
    n.operation = op
    wire(nt, a, n.inputs[0])
    wire(nt, b, n.inputs[1])
    return n.outputs[0]


def mix(nt, factor, a, b, x=0, y=0):
    n = node(nt, "ShaderNodeMixRGB", x, y)
    wire(nt, factor, n.inputs[0])
    wire(nt, a, n.inputs[1])
    wire(nt, b, n.inputs[2])
    return n.outputs[0]


def ramp(nt, attr, start, end, c1, c2, x=0, y=0):
    n = node(nt, "ShaderNodeValToRGB", x, y)
    r = n.color_ramp
    r.elements[0].position = start
    r.elements[0].color = c1
    r.elements[1].position = end
    r.elements[1].color = c2
    r.interpolation = "EASE"
    wire(nt, attr, n.inputs[0])
    return n.outputs[0]


def noise(nt, attr, scale, detail, x=0, y=0):
    n = node(nt, "ShaderNodeTexNoise", x, y)
    wire(nt, attr, n.inputs[0])
    n.inputs["Scale"].default_value = scale
    n.inputs["Detail"].default_value = detail
    n.inputs["Roughness"].default_value = 0.63
    return n.outputs["Fac"]


def material(name, color=(0.3, 0.32, 0.36), rough=0.58, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*color, 1.0)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    return m, nt, p


def bump(nt, p, val, h, st):
    n = node(nt, "ShaderNodeBump", -370, -330)
    wire(nt, val, n.inputs["Height"])
    n.inputs["Distance"].default_value = h
    n.inputs["Strength"].default_value = st
    wire(nt, n.outputs["Normal"], p.inputs["Normal"])


def transform(obj, m, frame):
    obj.location = m.translation
    q = m.to_quaternion()
    if obj.rotation_quaternion.dot(q) < 0:
        q.negate()
    obj.rotation_quaternion = q
    obj.keyframe_insert("location", frame=frame)
    obj.keyframe_insert("rotation_quaternion", frame=frame)


def animate():
    origin = link("N-24 | aircraft trajectory")
    origin.rotation_mode = "QUATERNION"
    c = bpy.data.cameras.new("Chase | 44 deg")
    c.sensor_fit = "VERTICAL"
    c.sensor_height = 24
    c.lens = 12 / tan(radians(22))
    c.clip_start = 0.5
    c.clip_end = 15400
    c.dof.use_dof = True
    c.dof.focus_object = origin
    c.dof.aperture_fstop = 6.3
    cam = link("Flight camera", c)
    cam.rotation_mode = "QUATERNION"
    s.camera = cam
    convert = Matrix.Rotation(pi / 2, 4, "X")
    for i, (jet, _, eye) in enumerate(poses, 1):
        for obj, vals in [(origin, jet), (cam, eye)]:
            transform(obj, convert @ Matrix(np.reshape(vals, (4, 4)).T.tolist()), i)
    return origin


poses = json.loads((home / "build/low-path.json").read_text())
if len(poses) != 480:
    raise ValueError("Expected the complete low flight")
root = animate()


def aircraft():
    paint = {}
    for i, part in enumerate(data["parts"]):
        name = part["name"]
        color = part.get("color", [1.0, 0.35, 0.06])
        key = (name, *color)
        if key not in paint:
            m, nt, p = material("Jet / " + name, color, 0.26, 0.32)
            if name.startswith("Enamel"):
                p.inputs["Coat Weight"].default_value = 0.57
                p.inputs["Coat Roughness"].default_value = 0.12
                tc = node(nt, "ShaderNodeTexCoord", -1080, -370)
                bump(nt, p, noise(nt, tc.outputs["Object"], 104.0, 2.0, -835, -378), 0.00038, 0.22)
            if name in ("Metal charcoal", "Aluminum rim", "Panel gap"):
                p.inputs["Metallic"].default_value = 0.84
                p.inputs["Roughness"].default_value = 0.28
            if name == "Glass":
                p.inputs["Coat Weight"].default_value = 1.0
                p.inputs["Roughness"].default_value = 0.09
                p.inputs["Metallic"].default_value = 0.69
            if name in ("Glow", "Exhaust", "Exhaust core", "Navigation"):
                p.inputs["Emission Color"].default_value = (
                    *([1.0, 0.36, 0.061] if name != "Navigation" else color),
                    1,
                )
                p.inputs["Emission Strength"].default_value = {
                    "Glow": 8,
                    "Exhaust": 1.1,
                    "Navigation": 2.8,
                    "Exhaust core": 6,
                }[name]
            if name == "Flame":
                nt.nodes.remove(p)
                vol = node(nt, "ShaderNodeVolumePrincipled", -210, 0)
                vol.inputs["Density"].default_value = 0.001
                tex = node(nt, "ShaderNodeTexCoord", -1260, 0)
                offset = node(nt, "ShaderNodeVectorMath", -960, 0)
                offset.operation = "DISTANCE"
                wire(nt, tex.outputs["Generated"], offset.inputs[0])
                offset.inputs[1].default_value = (0.5, 0.5, 0.24)
                falloff = ramp(
                    nt, offset.outputs["Value"], 0.02, 0.46, (1, 1, 1, 1), (0, 0, 0, 1), -640, 0
                )
                wire(
                    nt,
                    mathnode(nt, "MULTIPLY", falloff, 1.3, -435, 70),
                    vol.inputs["Emission Strength"],
                )
                vol.inputs["Emission Color"].default_value = (1.0, 0.205, 0.025, 1.0)
                wire(nt, vol.outputs[0], nt.nodes.get("Material Output").inputs["Volume"])
            paint[key] = m
        pts = np.reshape(part["xyz"], (-1, 3))
        block = mesh(name, pts, part["index"] if part["index"] is not None else np.arange(len(pts)))
        if part["round"]:
            block.polygons.foreach_set("use_smooth", np.ones(len(block.polygons), dtype=bool))
        ob = link("N-24 / %03d / %s" % (i, name), block)
        ob.parent = root
        block.materials.append(paint[key])
        if name == "Glow":
            light = bpy.data.lights.new("Amber exhaust", "POINT")
            light.energy = 12.0
            light.color = (1.0, 0.27, 0.055)
            light.shadow_soft_size = 0.52
            glow = link("Engine spill", light)
            glow.parent = root
            glow.location = Vector(pts.mean(0)) + Vector((0, 0, 0.52))


aircraft()


def sky():
    """Interpolate 21 scene-linear sky probes at their actual times."""
    nt = s.world.node_tree
    bg = nt.nodes.get("Background")
    for i in range(21):
        t = node(nt, "ShaderNodeTexEnvironment", -6650 + 260 * i, 400 + (i % 2) * 410)
        t.image = bpy.data.images.load(str(base / f"SkyMaps/Sky-{i + 1:03d}.hdr"))
        t.label = f"{i:02d} s / original sky"
        if not i:
            light = t.outputs[0]
            continue
        factor = node(nt, "ShaderNodeValue", -6680 + 260 * i, -260)
        for k in range(25):
            factor.outputs[0].default_value = k / 24
            factor.outputs[0].keyframe_insert("default_value", frame=1 + 24 * (i - 1) + k)
        light = mix(nt, factor.outputs[0], light, t.outputs[0], -6470 + 260 * i, 110)
    wire(nt, light, bg.inputs[0])
    bg.inputs[1].default_value = 1.02
    sun = bpy.data.lights.new("Amber key", "SUN")
    sun.energy = 5.2
    sun.color = (1.0, 0.698, 0.419)
    sun.angle = 0.014
    ob = link("Daybreak", sun)
    ob.rotation_euler = Vector((0.27, -1.0, -0.155)).to_track_quat("-Z", "Y").to_euler()


sky()
fill = bpy.data.lights.new("Sky bounce", "SUN")
fill.energy = 1.25
fill.color = (0.64, 0.788, 1.0)
fill.angle = 1.33
link("Fill over water", fill).rotation_euler = (
    Vector((-0.15, 0.63, -0.58)).to_track_quat("-Z", "Y").to_euler()
)


def terrain():
    obj = link("North Passage | registered terrain", mesh("Inlet", v, tri))
    obj.data.polygons.foreach_set("use_smooth", np.ones(len(tri), dtype=bool))
    m, nt, p = material("Glacial granite | lichen | snow")
    obj.data.materials.append(m)
    geo = node(nt, "ShaderNodeNewGeometry", -2100, 100)
    point = geo.outputs["Position"]
    up = node(nt, "ShaderNodeSeparateXYZ", -1890, 550)
    wire(nt, geo.outputs["Normal"], up.inputs[0])
    elev = node(nt, "ShaderNodeSeparateXYZ", -1890, 900)
    wire(nt, point, elev.inputs[0])
    vein = noise(nt, point, 0.027, 6, -1840, -70)
    grain = noise(nt, point, 1.21, 6, -1840, -450)
    chisels = mathnode(
        nt,
        "ADD",
        mathnode(nt, "MULTIPLY", vein, 0.63, -1530, -55),
        mathnode(nt, "MULTIPLY", grain, 0.37, -1540, -370),
        -1290,
        -106,
    )
    rock = ramp(nt, chisels, 0.325, 0.663, (0.016, 0.024, 0.035, 1), (0.33, 0.32, 0.30, 1), -996, -148)
    snowline = mathnode(
        nt,
        "ADD",
        mathnode(nt, "MULTIPLY", elev.outputs[2], 0.00228, -1570, 940),
        mathnode(
            nt, "ADD", up.outputs[2], mathnode(nt, "MULTIPLY", chisels, 0.9, -1250, 351), -1240, 565
        ),
        -955,
        695,
    )
    snow = ramp(nt, snowline, 0.797, 1.0, (0, 0, 0, 1), (1, 1, 1, 1), -689, 694)
    # Thresholds are expressed in a normalized mountain elevation and slope space.
    snow.node.color_ramp.elements[0].position = 0.78
    nt.links.remove(snow.node.inputs[0].links[0])
    wire(nt, mathnode(nt, "MULTIPLY", snowline, 0.47, -880, 930), snow.node.inputs[0])
    coast = mathnode(nt, "MULTIPLY", elev.outputs[2], 0.17, -1230, 1170)
    beach = ramp(nt, coast, 0.12, 0.91, (0.088, 0.075, 0.054, 1), (0.19, 0.153, 0.104, 1), -960, 1210)
    across = mix(nt, mathnode(nt, "MULTIPLY", coast, 0.96, -948, 1440), beach, rock, -674, 1055)
    height = ramp(
        nt,
        mathnode(nt, "MULTIPLY", elev.outputs[2], 0.012, -670, 1530),
        0.16,
        0.98,
        (0, 0, 0, 1),
        (1, 1, 1, 1),
        -465,
        1295,
    )
    basecol = mix(
        nt,
        mathnode(nt, "MULTIPLY", height, snow, -344, 1138),
        across,
        (0.80, 0.864, 0.926, 1),
        -362,
        721,
    )
    wire(nt, basecol, p.inputs["Base Color"])
    damp = ramp(nt, coast, 0.08, 0.46, (0.16, 0.16, 0.16, 1), (0.73, 0.73, 0.73, 1), -663, -273)
    wire(nt, damp, p.inputs["Roughness"])
    bump(nt, p, chisels, 0.28, 0.73)


terrain()


def sea():
    # Irregular fixed grid keeps sub-metre facets around the same low pass.
    x = np.concatenate(
        (np.linspace(-9000, -202, 32), np.linspace(-200, 200, 251), np.linspace(202, 9000, 32))
    )
    y = np.concatenate(
        (np.linspace(-8600, -152, 16), np.linspace(-150, 2450, 1301), np.linspace(2452, 9500, 35))
    )
    xx, yy = np.meshgrid(x, y)
    q = np.arange(xx.size, dtype="i4").reshape(xx.shape)[:-1, :-1].ravel()
    fc = np.vstack(
        [np.column_stack((q, q + 1, q + len(x))), np.column_stack((q + 1, q + len(x) + 1, q + len(x)))]
    )
    flat = np.column_stack((xx.ravel(), yy.ravel(), np.zeros(xx.size))).astype("f4")
    obj = link("Fjord | animated water", mesh("Dispersive surface", flat, fc))
    obj.data.polygons.foreach_set("use_smooth", np.ones(len(fc), dtype=bool))
    obj.shape_key_add(name="Calm")
    for i, (a, b, w, h) in enumerate(data["bands"][:5]):
        k = 2 * pi / w
        omega = sqrt(9.81 * k)
        u = np.clip((5.0 - w * 0.25) / (0.53 * w), 0.0, 1.0)
        h *= 0.94 * (1.0 - u * u * (3.0 - 2 * u))
        if not h:
            continue
        d = Vector((a, -b)).normalized()
        spatial = k * (flat[:, 0] * d.x + flat[:, 1] * d.y) + 2.456 * i
        for j in range(2):
            key = obj.shape_key_add(name="Swell %.2f m / %d" % (w, j), from_mix=False)
            key.slider_min = -1.0
            key.slider_max = 1.0
            phase = spatial - j * pi * 0.5
            displaced = flat.copy()
            for c in range(2):
                displaced[:, c] += 0.41 * d[c] * h * np.cos(phase)
            displaced[:, 2] = h * np.sin(phase)
            key.data.foreach_set("co", displaced.ravel())
            for fi in range(1, 481, 1):
                key.value = (sin if j else cos)(omega * (fi - 1) / 24.0)
                key.keyframe_insert("value", frame=fi)
    m, nt, p = material("Cold seawater | dielectric", (0.0058, 0.049, 0.072), 0.062)
    obj.data.materials.append(m)
    p.inputs["IOR"].default_value = 1.333
    p.inputs["Transmission Weight"].default_value = 0.18
    tc = node(nt, "ShaderNodeTexCoord", -2130, 110)
    shift = node(nt, "ShaderNodeVectorMath", -1830, 200)
    shift.operation = "ADD"
    wire(nt, tc.outputs["Object"], shift.inputs[0])
    wind = np.array(json.loads((home / "build/low-fields/track.json").read_text()))
    drift = np.cumsum(wind, axis=0) / 24.0
    for j, (a, b, c) in enumerate(drift, 1):
        shift.inputs[1].default_value = (-0.55 * a, 0.55 * c, 0.0)
        shift.inputs[1].keyframe_insert("default_value", frame=j)
    val = shift.outputs[0]
    d1 = noise(nt, val, 0.87, 4, -1440, 40)
    d2 = noise(nt, val, 4.7, 3, -1440, -390)
    furrow = mathnode(
        nt,
        "ADD",
        mathnode(nt, "MULTIPLY", d1, 0.90, -1170, 100),
        mathnode(nt, "MULTIPLY", d2, 0.10, -1170, -230),
        -895,
        -130,
    )
    bump(nt, p, furrow, 0.048, 0.65)
    rough = ramp(nt, d1, 0.23, 0.87, (0.027, 0.027, 0.027, 1), (0.104, 0.104, 0.104, 1), -725, 220)
    wire(nt, rough, p.inputs["Roughness"])
    # Foam and glints follow the local depth sampled on the registered inlet.
    attr = node(nt, "ShaderNodeAttribute", -1510, 608)
    attr.attribute_name = "Water depth"
    shallow = ramp(
        nt,
        attr.outputs["Fac"],
        0.11,
        0.96,
        (0.12, 0.26, 0.20, 1),
        (0.004, 0.047, 0.061, 1),
        -1000,
        720,
    )
    edge = mathnode(
        nt, "SUBTRACT", 1.0, mathnode(nt, "MULTIPLY", attr.outputs["Fac"], 4.8, -1220, 935), -1010, 973
    )
    surf = mix(
        nt,
        mathnode(nt, "MULTIPLY", edge, mathnode(nt, "MULTIPLY", d2, 1.7, -957, 485), -765, 570),
        shallow,
        (0.65, 0.755, 0.806, 1),
        -472,
        614,
    )
    wire(nt, surf, p.inputs["Base Color"])
    h = v.reshape(641, 495, 3)
    ix = np.interp(x, h[0, :, 0], np.arange(495))
    iy = np.interp(y, h[:, 0, 1], np.arange(641))
    a = np.minimum(493, ix.astype(int))
    b = np.minimum(639, iy.astype(int))
    u = ix - a
    w = (iy - b)[:, None]
    alt = h[:, :, 2]
    dh = (1 - w) * ((1 - u) * alt[b[:, None], a] + u * alt[b[:, None], a + 1]) + w * (
        (1 - u) * alt[b[:, None] + 1, a] + u * alt[b[:, None] + 1, a + 1]
    )
    out = obj.data.attributes.new("Water depth", "FLOAT", "POINT")
    out.data.foreach_set("value", np.clip(-dh.ravel() / 6, 0.0, 1.0).astype("f4"))
    return obj


ocean = sea()


def spray():
    path = base / "Spray.mdd"
    assert path.stat().st_size == 8 + 4 * 480 + 480 * 16000 * 3 * 4
    pts = np.fromfile(path, ">f4", count=16000 * 3, offset=8 + 4 * 480).astype("f4").reshape(-1, 3)
    m = bpy.data.meshes.new("Flight spray | cached droplets")
    m.vertices.add(len(pts))
    m.vertices.foreach_set("co", pts.ravel())
    m.update()
    o = link("Wake | gas-driven sea spray", m)
    cache = o.modifiers.new("Matched low flight | 24 fps", "MESH_CACHE")
    cache.cache_format = "MDD"
    cache.filepath = str(path)
    cache.deform_mode = "OVERWRITE"
    cache.time_mode = "FRAME"
    cache.frame_start = 1.0
    cache.frame_scale = 1.0
    cache.forward_axis = "POS_Y"
    cache.up_axis = "POS_Z"
    o.cycles.use_deform_motion = False
    mat, nt, p = material("Marine spray | phase")
    nt.nodes.remove(p)
    medium = node(nt, "ShaderNodeVolumePrincipled", -400, 0)
    medium.inputs["Density"].default_value = 2.2
    medium.inputs["Anisotropy"].default_value = 0.38
    medium.inputs["Color"].default_value = (0.89, 0.95, 1.0, 1.0)
    if medium.inputs.get("Density Attribute"):
        medium.inputs["Density Attribute"].default_value = "density"
    attr = node(nt, "ShaderNodeAttribute", -1200, -160)
    attr.attribute_name = "density"
    wire(
        nt,
        mathnode(nt, "MULTIPLY", attr.outputs["Fac"], 0.69, -850, -130),
        medium.inputs["Emission Strength"],
    )
    medium.inputs["Emission Color"].default_value = (0.85, 0.935, 1.0, 1.0)
    wire(nt, medium.outputs[0], nt.nodes.get("Material Output").inputs["Volume"])
    glint, _, g = material("Suspended drops", (0.54, 0.76, 0.89), 0.11, 0.0)
    g.inputs["Emission Strength"].default_value = 0.88
    g.inputs["Emission Color"].default_value = (0.85, 0.9, 1, 1)
    gn = bpy.data.node_groups.new("Wake | volume and suspended droplets", "GeometryNodeTree")
    gn.interface.new_socket(name="Geometry", in_out="INPUT", socket_type="NodeSocketGeometry")
    gn.interface.new_socket(name="Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")
    inp = node(gn, "NodeGroupInput", -1150, 80)
    out = node(gn, "NodeGroupOutput", 720, 80)
    pos = node(gn, "GeometryNodeInputPosition", -1250, -210)
    z = node(gn, "ShaderNodeSeparateXYZ", -1040, -210)
    wire(gn, pos.outputs[0], z.inputs[0])
    mask = mathnode(gn, "GREATER_THAN", z.outputs[2], -0.83, -846, -236)
    pt = node(gn, "GeometryNodeMeshToPoints", -606, 50)
    wire(gn, inp.outputs[0], pt.inputs["Mesh"])
    wire(gn, mask, pt.inputs["Selection"])
    pt.inputs["Radius"].default_value = 0.014
    grid = node(gn, "GeometryNodePointsToVolume", -316, 250)
    grid.inputs["Resolution Mode"].default_value = "Size"
    grid.inputs["Voxel Size"].default_value = 0.14
    grid.inputs["Radius"].default_value = 0.235
    grid.inputs["Density"].default_value = 0.18
    wire(gn, pt.outputs[0], grid.inputs["Points"])
    mix = node(gn, "GeometryNodeJoinGeometry", 425, 80)
    for i, (src, surfmat) in enumerate(((grid, mat), (pt, glint))):
        assign = node(gn, "GeometryNodeSetMaterial", 90, 260 - i * 330)
        wire(gn, src.outputs[0], assign.inputs["Geometry"])
        assign.inputs["Material"].default_value = surfmat
        wire(gn, assign.outputs[0], mix.inputs["Geometry"])
    wire(gn, mix.outputs[0], out.inputs[0])
    o.modifiers.new("Volumetric whitewater", "NODES").node_group = gn
    return o


spray_object = spray()
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "VIEW_3D":
            view = area.spaces.active
            view.clip_end = 16000
            view.overlay.show_overlays = False
            view.region_3d.view_perspective = "CAMERA"
            view.region_3d.view_camera_zoom = 4.0
s.frame_set(241)
bpy.context.view_layer.update()
report = scene.dependency_audit(bpy.data)
log("Dependencies", report)
assert not report["blocked"]
s["Project"] = "North Passage | Cycles"
s["Source"] = "Original 480 poses and the registered Gaea low pass"
s["Geo-Scatter"] = "5.6.4"
s.render.filepath = "//Frames/Film-"
s.render.use_file_extension = True
s.cycles.samples = 32
# Make the recorded cache and images follow the saved file when the project tree moves.
for image in bpy.data.images:
    if image.filepath and not image.library and image.filepath.startswith(str(base)):
        image.filepath = bpy.path.relpath(image.filepath)
cache = spray_object.modifiers[0]
cache.filepath = bpy.path.relpath(cache.filepath)
bpy.ops.wm.save_as_mainfile(filepath=str(base / output), compress=True, relative_remap=True)
log("SAVED", base / output)
