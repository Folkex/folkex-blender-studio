# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Check the reopened scene before starting a local OptiX sequence."""

import collections
import json
import math
import os
import sys
import time
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix

home = Path(__file__).resolve().parents[2]
base = Path(bpy.data.filepath).parent
s = bpy.context.scene


def log(*a):
    print("REPORT", *a, flush=True)


sys.path.insert(0, str(home / "skills/folkex-blender-studio/scripts"))
import scene

status = scene.dependency_audit(bpy.data)
log("Dependencies", status)
assert (
    not status["blocked"]
    and not bpy.app.online_access
    and not bpy.context.preferences.filepaths.use_scripts_auto_execute
)
assert all(
    not a.is_missing
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.node_groups, bpy.data.objects)
    for a in coll
)
assert hasattr(s, "scatter5") and all(
    (base / "SkyMaps" / f"Sky-{i:03d}.hdr").exists() for i in range(1, 22)
)
if not bpy.context.preferences.addons.get("bl_ext.user_default.geo_scatter"):
    raise RuntimeError("Load the verified Geo-Scatter extension")
cache = s.objects["Wake | gas-driven sea spray"].modifiers[0]
if Path(bpy.path.abspath(cache.filepath)).resolve() != (base / "Spray.mdd").resolve():
    raise ValueError("Use the spray cache from this shot")
if (base / "Spray.mdd").stat().st_size != 8 + 4 * 480 + 480 * 16000 * 3 * 4:
    raise ValueError("Incomplete spray cache")
p = bpy.context.preferences.addons["cycles"].preferences
p.compute_device_type = "OPTIX"
p.get_devices()
for item in p.devices:
    item.use = item.type == "OPTIX"
log("GPU", [(x.type, x.name) for x in p.devices if x.use])
assert any(x.use for x in p.devices)
s.cycles.device = "GPU"
s.cycles.denoiser = "OPTIX"
s.cycles.use_denoising = True
s.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
s.cycles.use_denoising = True
s.render.use_persistent_data = True
s.render.use_compositing = False
s.render.use_sequencer = False
s.cycles.use_adaptive_sampling = True
s.render.use_file_extension = True
s.render.use_overwrite = False
s.render.use_placeholder = False
s.render.image_settings.file_format = "PNG"
s.render.image_settings.compression = 10
s.render.fps = 24
spec = sys.argv[sys.argv.index("--") + 1 :]
if len(spec) != 5 or not spec[0].isalnum():
    raise ValueError("Pass folder, samples, percentage, first frame and last frame")
bank = spec[0] in ("ShoreStill", "ShoreMotion")
water = spec[0] in ("Water", "Still") or bank
uhd = spec[0] in ("Summit", "Survey", "SummitTail", "SurveyTail")
if uhd:
    water = not spec[0].endswith("Tail")
    detail = spec[0].startswith("Summit")
    if detail != (s.get("Summit detail") == 1):
        raise ValueError("Choose the matching airframe and landscape revision")
    if (
        base.name != ("Prism" if water else "Surge")
        or int(spec[2]) != 100
        or int(spec[1]) < 8
        or (water and int(spec[4]) > 36)
        or (not water and int(spec[3]) < 37)
    ):
        raise ValueError("Verify UHD frame range, camera source, scale and sampling")
    if (s.render.resolution_x, s.render.resolution_y) != ((3840, 2160) if detail else (1280, 720)):
        raise ValueError("Unexpected input format")
    s.render.resolution_x, s.render.resolution_y = 3840, 2160
    s.cycles.use_adaptive_sampling = False
    s.cycles.use_auto_tile = True
    s.cycles.tile_size = 1024
    log("UHD", s.render.resolution_x, s.render.resolution_y, int(spec[1]), detail)
linear = spec[0] == "Latitude" or water or uhd
if linear:
    s.render.image_settings.file_format = "OPEN_EXR"
    s.render.image_settings.color_mode = "RGB"
    s.render.image_settings.color_depth = "32"
    s.render.image_settings.exr_codec = "ZIP"
    s.render.use_lock_interface = True
    log("Capture", "Scene-linear, RGB float32, ZIP", s.cycles.sample_clamp_indirect)
target = home / "build/Latitude/Linear" if linear else base / spec[0]
if water:
    target = home / "build/Radiance" / spec[0]
if uhd:
    target = Path(os.environ.get("FOLKEX_CAPTURE", home / "build/Summit")).resolve(strict=True)
    target = target / ("Linear" if detail else "Control")
target.mkdir(exist_ok=True)
s.cycles.samples = int(spec[1])
s.render.resolution_percentage = int(spec[2])
s.render.filepath = str(target / "clean-")
start = int(spec[3])
stop = int(spec[4])
if not (1 <= start <= stop <= 480):
    raise ValueError("Choose frames 1 to 480")
extension = "exr" if linear else "png"
if any((target / f"clean-{i:04d}.{extension}").exists() for i in range(start, stop + 1)):
    raise FileExistsError("Use a clean output range")
s.frame_set(start)
counts = collections.Counter()
heights = collections.defaultdict(list)
for i in bpy.context.evaluated_depsgraph_get().object_instances:
    if i.is_instance and i.parent.name.startswith("scatter_obj"):
        counts[i.parent.name] += 1
        heights[i.parent.name].append(i.matrix_world.translation.z)
log("Geo-Scatter", counts)
log("Elevations", [(k, round(min(v), 2), round(max(v), 2)) for k, v in heights.items()])
assert (
    len(counts) == 3
    and counts["scatter_obj : Pines"] > 1000
    and 500 < counts["scatter_obj : Snow and rocks"] < 24000
)
poses = json.load(open(home / "build/low-path.json"))
M = Matrix.Rotation(math.pi / 2, 4, "X")


def check(sc, dg=None):
    i = sc.frame_current - 1
    for ob, k in ((s.camera, 2), (s.objects["N-24 | aircraft trajectory"], 0)):
        if dg:
            ob = ob.evaluated_get(dg)
        goal = M @ Matrix(np.reshape(poses[i][k], (4, 4)).T.tolist())
        diff = max(abs(a - b) for aa, bb in zip(goal, ob.matrix_world) for a, b in zip(aa, bb))
        if diff > 0.001:
            raise ValueError((i, ob.name, diff))
    log("Frame", i + 1, "time", round(time.time() - t, 2))


t = time.time()
wake = s.objects["Wake | gas-driven sea spray"]
geometry = wake.evaluated_get(bpy.context.evaluated_depsgraph_get()).evaluated_geometry()
log("Wake", geometry)
assert len(geometry.pointcloud.points) > 100 and len(geometry.volume.grids) == 1
check(s)
s.frame_start = start
s.frame_end = stop
checked = set()


def posecheck(scene, dg):
    if abs(scene.frame_subframe) < 1.0e-5 and dg.mode == "RENDER":
        check(scene, dg)
        checked.add(scene.frame_current)


def shutter_frames():
    from surface_motion import velocity

    if (
        base.name != ("Surge" if uhd and not water else "Prism")
        or not s.render.use_motion_blur
        or s.render.motion_blur_position != "CENTER"
    ):
        raise ValueError("Expected the original centred shutter and fine FLIP domain")
    original = s.objects["FLIP | overtopping water"]
    if original.hide_render or any(
        abs(x - y) > 1.0e-5
        for a, b in zip(original.matrix_world, Matrix.Identity(4))
        for x, y in zip(a, b)
    ):
        raise ValueError("Expected a visible world-space surface")
    if bank:
        from mathutils import Vector

        camera = bpy.data.cameras.new("Shore | shutter inspection")
        ob = bpy.data.objects.new("Shore | locked camera", camera)
        s.collection.objects.link(ob)
        camera.lens = 65.0
        camera.sensor_width = 36.0
        camera.clip_end = 16000.0
        ob.location = Vector((56.0, 125.0, 6.25))
        target_point = Vector((65.0, 136.5, 2.01))
        camera.dof.use_dof = True
        camera.dof.aperture_fstop = 7.1
        camera.dof.focus_distance = (target_point - ob.location).length
        ob.rotation_euler = (target_point - ob.location).to_track_quat("-Z", "Y").to_euler()
        s.camera = ob
    for frame in range(start, stop + 1):
        s.frame_set(frame)
        dg = bpy.context.evaluated_depsgraph_get()
        if not bank:
            check(s, dg)
        obj = original.evaluated_get(dg)
        data = bpy.data.meshes.new_from_object(obj, preserve_all_data_layers=True, depsgraph=dg)
        n = len(data.vertices)
        if (
            n < (100000 if water else 25000)
            or not data.materials
            or not data.attributes.get("Water depth")
        ):
            raise ValueError("Incomplete FLIP mesh")
        p = np.empty((n, 3), "f4")
        data.vertices.foreach_get("co", p.ravel())
        speed, core = velocity(home / "build/Spindrift/FLIP", frame, p)
        if spec[0] in ("Still", "ShoreStill"):
            speed.fill(0)
        attr = data.attributes.new("velocity", "FLOAT_VECTOR", "POINT")
        attr.data.foreach_set("vector", speed.ravel())
        data.update()
        proxy = bpy.data.objects.new("FLIP | shutter sample", data)
        s.collection.objects.link(proxy)
        proxy.cycles.use_motion_blur = True
        proxy.cycles.use_deform_motion = True
        original.hide_render = True
        try:
            log(
                "SHUTTER",
                frame,
                n,
                core,
                float(np.linalg.norm(speed, axis=1).mean()),
                float(np.abs(speed).max()),
                [mat.name for mat in data.materials],
            )
            s.render.filepath = str(target / f"clean-{frame:04}.exr")
            bpy.ops.render.render(write_still=True)
            if not (target / f"clean-{frame:04}.exr").is_file():
                raise RuntimeError("Missing shutter plate")
        finally:
            original.hide_render = False
            bpy.data.objects.remove(proxy, do_unlink=True)
            bpy.data.meshes.remove(data)


if water or uhd:
    shutter_frames()
else:
    bpy.app.handlers.frame_change_post.append(posecheck)
    bpy.ops.render.render(animation=True)
    if checked != set(range(start, stop + 1)):
        raise RuntimeError("Failed camera or aircraft checks")
log("Done", time.time() - t)
