# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Build a separate low-flight study from the registered, normal-aligned rock scene."""

import collections
import json
import os
import sys
from pathlib import Path

import bpy
import numpy as np
import tomllib

home = Path(os.environ.get("FOLKEX_DIR", Path(__file__).resolve().parents[2]))
folder = Path(os.environ.get("FOLKEX_ESTUARY", home / "build/Estuary")).resolve()
bot = Path(os.environ["FOLKEX_BOT"])
s = bpy.context.scene
sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene


def log(*a):
    print("REPORT", *a, flush=True)


if (
    not bpy.app.background
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError("Use a separate offline background process with scripts disabled")


def check():
    audit = scene.dependency_audit(bpy.data)
    log("Dependencies", audit)
    if audit["blocked"] or any(
        x.is_missing
        for t in (bpy.data.objects, bpy.data.meshes, bpy.data.materials, bpy.data.node_groups)
        for x in t
    ):
        raise ValueError("Check the original scene and libraries")


check()
a = bpy.context.preferences.addons["bl_ext.user_default.geo_scatter"]
ver = tomllib.loads(
    Path(sys.modules[a.module].__file__)
    .with_name("blender_manifest.toml")
    .read_text(encoding="utf-8-sig")
)["version"]
if ver != "5.6.4" or bpy.app.version[:2] != (5, 2):
    raise RuntimeError("Check the original build")
if not s.camera.name.startswith("Flight camera") or s.get("Project") != "North Passage | Cycles":
    raise ValueError("Use the original Cycles flight with its registered camera")
if s.frame_end != 480 or s.render.fps != 24:
    raise ValueError("Check the low pass timing")
emitter = s.objects["Shoreline | Geo-Scatter emitter"]
rocks = emitter.scatter5.particle_systems["Snow and rocks"]
if not s.get("Detail study"):
    # The optional saved rock study already contains these settings.
    if rocks.s_rot_align_z_allow:
        raise ValueError("Unexpected rock state. Verify the source")
    rocks.s_rot_master_allow = True
    rocks.s_rot_align_z_method = "meth_align_z_normal"
    rocks.s_rot_align_z_allow = True
    rocks.s_rot_align_z_influence_allow = False
    rocks.s_rot_random_tilt_value = 0.032
    mask = s.objects["Mask / Snow and rocks"].data
    for v in mask.vertices:
        v.co.z -= 0.46
    mask.update()
    s["Detail study"] = "Rock bases seated 0.46 m deeper with local normal alignment."
assert rocks.s_rot_align_z_allow and rocks.s_rot_align_z_method == "meth_align_z_normal"
ps = emitter.scatter5.particle_systems["Pines"]
base = folder / "Coupled"
out = folder / "Tide.blend"
if out.exists():
    raise FileExistsError(out)
if json.loads((base / "exchange.json").read_text())["feedback"] is not True:
    raise ValueError("Use two-way outputs")


# Use the original camera and terrain. New erosion maps only affect stand selection.
def read_map(name):
    img = bpy.data.images.load(str(folder / "Relief" / (name + ".png")), check_existing=False)
    img.colorspace_settings.name = "Non-Color"
    if tuple(img.size) != (2048, 2048):
        raise ValueError(name)
    samples = np.empty(2048 * 2048 * 4, dtype="f4")
    img.pixels.foreach_get(samples)
    field = samples.reshape(2048, 2048, 4)[::-1, :, 0].copy()
    bpy.data.images.remove(img)
    return field


def planting():
    mask = s.objects["Mask / Pines"]
    source = mask.data
    p = np.empty(3 * len(source.vertices), dtype="f4")
    source.vertices.foreach_get("co", p)
    p = p.reshape(-1, 3)
    assert len(source.loops) == 3 * len(source.polygons)
    tris = np.empty(len(source.loops), dtype="i4")
    source.loops.foreach_get("vertex_index", tris)
    tris = tris.reshape(-1, 3)
    x, y, z = np.mean(p[tris], axis=1).T
    ix = np.rint((x + 2560) / 2.5).astype(int)
    iy = np.rint((3800 - y) / 2.5).astype(int)
    if not ((ix >= 0) & (ix < 2048) & (iy >= 0) & (iy < 2048)).all():
        raise ValueError("Check map registration")
    height = read_map("NorthPassage")
    original = np.fromfile(home / "build/low-fields/relief.u8", "u1").reshape(1024, 1024)
    correlation = np.corrcoef(height[::2, ::2].ravel(), original.ravel())[0, 1]
    if correlation < 0.985:
        raise ValueError("Check terrain orientation, seed and extent")
    elevation = height[iy, ix] * 1536 - 24.0
    drainage = read_map("Drainage")[iy, ix]
    scour = read_map("Wear")[iy, ix]
    bands = (
        np.sin(0.053 * x + 0.017 * y)
        + 0.61 * np.sin(y * 0.098 - x * 0.036)
        + 0.75 * np.cos(y * 0.036 - x * 0.055)
    )
    thickets = np.clip(0.68 + 0.33 * bands, 0.09, 1)
    score = (
        thickets
        * np.clip(1.0 - drainage * 11.0 - scour * 13.0, 0.18, 1)
        * np.clip((255.0 - elevation) / 105, 0.15, 1.0)
    )
    keep = (
        (z > 5.8)
        & (np.min(p[tris, 2], axis=1) > 1.6)
        & (np.random.default_rng(347).random(len(tris)) < score)
    )
    if keep.sum() < 5000:
        raise ValueError("Too few registered planting faces")
    layer = bpy.data.meshes.new("Conifer cover | drainage and weathering")
    layer.from_pydata(p.tolist(), [], tris[keep].tolist())
    layer.update()
    mask.data = layer
    ps.s_distribution_density = 0.021
    ps.s_scale_default_value = (0.96, 0.96, 1.85)
    ps.s_rot_random_tilt_value = 0.061
    log("Habitat", len(tris), int(keep.sum()), round(correlation, 6))


def trees():
    names = [
        "Sc conifer 01.002",
        "Sc conifer 01.003",
        "Sc conifer 03.002",
        "Sc Conifer small A 1",
        "Sc Conifer small A 3",
        "Sc Conifer small A 4",
        "Sc Winter coniferous pine small 01",
        "Sc Winter coniferous pine small 02",
    ]
    with bpy.data.libraries.load(str(bot / "scatter_pro_library.blend"), link=True) as (src, dst):
        if not all(n in src.objects for n in names):
            raise ValueError("Check Scatter Pro")
        dst.objects = list(names)
    col = s.objects["Fjord / Sc conifer 01.001"].users_collection[0]
    extra = []
    for template, label in zip(dst.objects, names):
        obj = bpy.data.objects.new("Fjord / " + label, template.data)
        col.objects.link(obj)
        obj.location = (0, -600, -250)
        obj.hide_render = True
        obj.hide_set(True)
        obj["Source species"] = label
        extra.append(obj)
    ps.instancinglist_add(extra)
    nt = s.objects["scatter_obj : Pines"].modifiers[0].node_group.nodes["s_instancing_list"].node_tree
    weights = [8, 7, 6, 3, 6, 3, 4, 6, 4, 5]
    ids = ["Sc conifer 01.001", "Sc conifer 03.001", *names]
    for node in nt.nodes:
        if not node.name.startswith("singleIns|"):
            continue
        obj = node.inputs["Object"].default_value
        node.inputs["Ins Count"].default_value = weights[ids.index(obj["Source species"])]
    log("Palette", len(ps.instancinglist_get()))


planting()
trees()
s.frame_set(132)


def count():
    bpy.context.view_layer.update()
    stats = collections.Counter()
    for i in bpy.context.evaluated_depsgraph_get().object_instances:
        if i.is_instance and i.parent.name == "scatter_obj : Pines":
            stats[i.object.name] += 1
    log("Conifers", stats)
    if len(stats) != 10 or min(stats.values()) < 150:
        raise ValueError("Check evaluated tree palette")
    return dict(stats)


stats = count()


def install_wake():
    source = folder / "Spray.mdd"
    if not source.is_file() or source.stat().st_size != 8 + 4 * 480 + 480 * 16000 * 3 * 4:
        raise ValueError("Incomplete particle cache")
    if source.read_bytes() != (base / "Spray.mdd").read_bytes():
        raise ValueError("Mismatch in evaluated spray data")
    spray = s.objects["Wake | gas-driven sea spray"]
    spray.modifiers[0].filepath = bpy.path.relpath(str(source))
    spray["Dynamics"] = "Two-way air and surface exchange with parcel drag, launch and impact"
    gn = spray.modifiers[-1].node_group
    grid = next(n for n in gn.nodes if n.bl_idname == "GeometryNodePointsToVolume")
    grid.inputs["Voxel Size"].default_value = 0.12
    grid.inputs["Radius"].default_value = 0.222
    grid.inputs["Density"].default_value = 0.162
    pt = next(n for n in gn.nodes if n.bl_idname == "GeometryNodeMeshToPoints")
    pt.inputs["Radius"].default_value = 0.017
    s.frame_set(1)
    # Use the simulated local air/sea interface for crest aeration in the water material.
    nt = bpy.data.materials["Cold seawater | dielectric"].node_tree
    p = nt.nodes.get("Principled BSDF")

    def new(key, x, y):
        item = nt.nodes.new("ShaderNode" + key)
        item.location = (x, y)
        return item

    wire = nt.links.new
    point = new("NewGeometry", -2400, -920)
    add = new("VectorMath", -2120, -920)
    add.operation = "ADD"
    wire(point.outputs["Position"], add.inputs[0])
    for j in range(480):
        ox = int(np.rint(72 * np.sin(0.425 * j / 24)))
        oy = int(np.rint(80 + 102 * j / 24))
        add.inputs[1].default_value = (48.5 - ox, 94.5 - oy, 0)
        add.inputs[1].keyframe_insert("default_value", frame=j + 1)
    scale = new("VectorMath", -1870, -920)
    scale.operation = "MULTIPLY"
    wire(add.outputs[0], scale.inputs[0])
    scale.inputs[1].default_value = (1.0 / 96, 1.0 / 128, 0)
    tex = new("TexImage", -1650, -920)
    files = [base / "Interface" / f"Wake-{k:04d}.tga" for k in range(1, 481)]
    if not all(f.is_file() and f.stat().st_size == 18 + 96 * 128 * 3 for f in files):
        raise ValueError("Missing air-water image sequence")
    tex.image = bpy.data.images.load(str(files[0]))
    tex.image.filepath = bpy.path.relpath(str(files[0]))
    tex.image.source = "SEQUENCE"
    tex.image.colorspace_settings.name = "Non-Color"
    tex.extension = "CLIP"
    tex.interpolation = "Linear"
    tex.image_user.frame_duration = 480
    tex.image_user.frame_start = 1
    tex.image_user.frame_offset = 0
    tex.image_user.use_auto_refresh = True
    wire(scale.outputs[0], tex.inputs["Vector"])
    sep = new("SeparateColor", -1300, -920)
    wire(tex.outputs[0], sep.inputs[0])
    white = new("Math", -1020, -920)
    white.operation = "MULTIPLY"
    wire(sep.outputs[1], white.inputs[0])
    white.inputs[1].default_value = 0.83
    for i, (key, target) in enumerate(
        [("Base Color", (0.67, 0.83, 0.9, 1)), ("Roughness", (0.55, 0.55, 0.55, 1))]
    ):
        old = p.inputs[key].links[0].from_socket
        mx = new("MixRGB", -485, -715 - 235 * i)
        wire(white.outputs[0], mx.inputs[0])
        wire(old, mx.inputs[1])
        mx.inputs[2].default_value = target
        wire(mx.outputs[0], p.inputs[key])
    # Reuse the same HDR probes, saved relative to this build.
    for image in bpy.data.images:
        if image.filepath and image.name.startswith("Sky-") and image.name.endswith(".hdr"):
            here = folder / "SkyMaps" / image.name
            if (
                not here.exists()
                or here.read_bytes() != Path(bpy.path.abspath(image.filepath)).read_bytes()
            ):
                raise ValueError("Sky probes must match the registered flight")
            image.filepath = bpy.path.relpath(str(here))


install_wake()
s.frame_set(132)
s["Project"] = "North Passage | Reciprocal wake"
s["Habitat"] = "Gaea 2048 height, drainage and wear, 10 conifer models"
s["Geo-Scatter"] = ver
s.render.filepath = "//Frames/Film-"
check()
(folder / "Trees.json").write_text(json.dumps(stats, indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True, relative_remap=True)
log("Saved", out)
