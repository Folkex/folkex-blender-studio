# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Process native UHD Cycles frames on the registered North Passage camera path."""

import argparse
import hashlib
import json
import sys
import time
import zlib
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dual_exposure import Dual, archive, check, source, write
from internal_light import Lens, measure
from lens_climate import disk, scatter, texture
from lens_optics import MIDDLE, film, height_field, opencv, optics
from light_transport import Depth, exhaust, guide, scene, transport, verify_tail
from linear_camera import display_pair, imprint, over, split_tone
from row_scan import adjacent, expose, grid, row_times

SIZE = (3840, 2160)
CONTROL = (1280, 720)
PITCH = 3
FPS = 24


def load(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def controls(folder, parent_capture, target):
    """Recover the continuous tracking curve, including history between isolated stills."""
    from tracking import Track

    cv = opencv()
    cv.setNumThreads(3)
    cfg = load(folder.parent / "prism-film/Report.json")["settings"]
    depth = Depth(folder / "Depth")
    verify_tail(load(folder.parent / "low-path.json"))
    tracker = Track(*CONTROL, cfg["horizon"])
    xy = grid(*CONTROL)
    rows = []
    for i in range(1, 481):
        record = load(parent_capture / f"Metrics/Frame-{i:04}.json")
        # Tracking only. No RGB from the previous capture enters the new optical path.
        motion = tracker.step(guide(scene(folder, i, xy)), depth.frame(i), (i - 1) / FPS)
        sx, sy = cfg["sun"]
        ox, oy, roll = motion[:3]
        observed = [sx + ox - roll * (sy - 0.5) * 9 / 16, sy + oy + roll * (sx - 0.5) * 16 / 9]
        if record["frame"] != i or not np.allclose(observed, record["sun"], atol=1e-5):
            raise ValueError(f"Camera registration drift at frame {i}")
        rows.append(
            dict(
                frame=i,
                motion=list(map(float, motion)),
                ev=record["ev"],
                tracking=record["tracking"],
                sun=record["sun"],
            )
        )
        if i % 24 == 0 or i == 1:
            print("Registered", i, flush=True)
    with target.open("x", encoding="utf-8") as stream:
        json.dump(rows, stream, indent=1)


def enlarge(field, *, vector=False):
    """Expand a control field, converting reference pixel offsets to UHD pixels once."""
    cv = opencv()
    out = cv.resize(field, SIZE, interpolation=cv.INTER_LINEAR)
    if vector:
        out *= PITCH
    return out


def weather(plate, folder, i, xy):
    if plate.shape != (*SIZE[::-1], 3) or plate.dtype != np.float32:
        raise ValueError("Expected a native 3840 by 2160 floating-point plate")
    data = zlib.decompress((folder / f"Weather/Field-{i:04}.z").read_bytes())
    cloud, drift = np.frombuffer(data, dtype="<f2").reshape(2, 720, 1280, 4)[:, ::-1].astype("f4")
    if not np.all(drift[:, :, 3] == 1) or not np.all(drift[:, :, 2] > 0):
        raise ValueError("Invalid wave field")
    cloudy = transport(plate, enlarge(cloud), enlarge(drift[:, :, :2], vector=True), xy)
    with np.load(folder / f"Exhaust/Ray-{i:04}.npz", allow_pickle=False) as z:
        rays = enlarge(z["rays"])
    rays[:, :, :2] *= PITCH
    return exhaust(cloudy, rays, xy)


def pupil(image, radius, zoom):
    cv = opencv()
    if radius >= 0.51:
        # Maintain the pupil radius in field-of-view units. The 4K input is never replaced
        # by a control plate. Filter broad defocus at half resolution as in the HD study.
        if radius > 5:
            small = cv.resize(image, (1920, 1080), interpolation=cv.INTER_AREA)
            small = cv.filter2D(small, -1, disk(radius * PITCH * 0.5))
            image = cv.resize(small, SIZE, interpolation=cv.INTER_LINEAR)
        else:
            image = cv.filter2D(image, -1, disk(radius * PITCH))
    if zoom != 1.0:
        transform = cv.getRotationMatrix2D(((SIZE[0] - 1) * 0.5, (SIZE[1] - 1) * 0.5), 0, zoom)
        image = cv.warpAffine(
            image, transform, SIZE, flags=cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE
        )
    return np.maximum(image, 0)


class Cover:
    def __init__(self, root):
        self.cache = np.load(root / "Slipstream/Wet.npz", allow_pickle=False)
        self.ctrl = load(root / "Dewpoint/Focus.json")["values"]
        self.dew = np.load(root / "Dewpoint/Dew.npy", mmap_mode="r", allow_pickle=False)
        self.patterns = texture()
        self.pond = np.zeros(SIZE[::-1], "f4")
        self.frame = 0

    def apply(self, image, i):
        cv = opencv()
        if i <= self.frame or self.ctrl[i - 1][0] != i:
            raise ValueError("Develop in increasing capture order")
        # Advance the contact history even when producing a still late in the shot.
        for j in range(self.frame + 1, i + 1):
            film(self.pond, self.cache[f"film{j}"])
        self.frame = i
        near, _, zoom, radius = self.ctrl[i - 1][8:12]
        h, field = height_field(self.cache[f"beads{i}"], self.pond)
        wet, shift, fraction = optics(image, h, field, near, scene_linear=True)
        del h, field
        focused = pupil(image, radius, 1.0)
        pane = pupil(over(focused, wet), 0, zoom)
        del wet, focused
        proxy = cv.resize(pane, CONTROL, interpolation=cv.INTER_AREA)
        dew = scatter(proxy, self.dew[i - 1], near, zoom, self.patterns, scene_linear=True)
        return over(pane, enlarge(dew)), [
            near,
            zoom,
            radius * PITCH,
            shift,
            fraction,
            float(dew[:, :, 3].mean()),
        ]


class Camera:
    def __init__(self, folder, master, register):
        import atmosphere
        import torch
        import torch.nn.functional as F

        atmosphere.torch, atmosphere.F = torch, F
        torch.set_num_threads(3)
        self.torch = torch
        self.folder, self.master = folder, master
        self.poses = load(register)
        self.cfg = load(folder.parent / "prism-film/Report.json")["settings"]
        self.depth = Depth(folder / "Depth")
        self.xy = grid(*SIZE)
        self.v = atmosphere.Volume(*SIZE, self.cfg["sun"], self.cfg["horizon"])
        self.cover = Cover(folder.parent)
        self.sensor = Dual(*SIZE[::-1])
        self.lens = Lens()
        self.low = grid(*CONTROL)
        self.clock = row_times(360)
        print("Camera", self.v.device, SIZE, flush=True)

    def sample(self, i):
        cv, torch = opencv(), self.torch
        info = self.poses[i - 1]
        if i != info["frame"]:
            raise ValueError("Unregistered shot")
        filename = self.master / f"Linear/clean-{i:04}.exr"
        plate = source(filename)
        raw = weather(plate, self.folder, i, self.xy)
        del plate
        cfg, v, t = self.cfg, self.v, (i - 1) / FPS
        with torch.inference_mode():
            v.follow(info["motion"])
            if not np.allclose(v.sun, info["sun"], atol=1.0e-5):
                raise ValueError("Incorrect solar projection")
            z = torch.as_tensor(enlarge(self.depth.frame(i)), device=v.device)
            rgb = torch.as_tensor(raw[:, :, ::-1].copy(), device=v.device).permute(2, 0, 1)
            del raw
            shadow = v.shadow(rgb, z, t, cfg["shadows"])
            del rgb
            tau, direct = v.integrate(z, t, cfg["rays"])
            trans = torch.exp(-cfg["fog"] * tau)
            shafts = cfg["rays"] * v.warm * direct * 0.67
            air = shadow * trans + v.air * (1 - trans) + shafts
            del shadow, tau, direct, trans, shafts
            lit = v.defocus(air, z, cfg["focus"], cfg["aperture"])
            del air
            dust = v.motes(z, t, (140 / 360) / FPS, cfg) * cfg["dust"]
            flare = v.lens(lit, z, scene_linear=True) * cfg["flare"]
            corrected = v.lens_warp(lit + dust + flare, cfg["optics"])
            image = corrected.permute(1, 2, 0).contiguous().cpu().numpy()[:, :, ::-1].copy()
            del lit, z, flare, dust, corrected
        image, wet = self.cover.apply(image, i)
        check(image)
        pos = MIDDLE + (np.array(v.sun) * CONTROL - MIDDLE) * wet[1]
        spots = measure(image, pos, scene_linear=True)
        small = cv.resize(image, (640, 360), interpolation=cv.INTER_AREA)
        gray = cv.cvtColor(guide(small), cv.COLOR_RGB2GRAY)
        meta = dict(
            frame=i,
            ev=info["ev"],
            tracking=info["tracking"],
            wet=wet,
            source=hashlib.sha256(filename.read_bytes()).hexdigest(),
        )
        return image, gray, spots, meta

    def read(self, sample, back, forward, spots):
        cv = opencv()
        image, _, _, r = sample
        i = r["frame"]
        # Solve rolling displacement on the original clock. Apply the vector to native light.
        mapping, r["scan_control_pixels"] = expose(
            self.low, back, forward, self.low, self.clock, scene_linear=True
        )
        mapped = self.xy + enlarge(mapping - self.low, vector=True)
        light = cv.remap(image, mapped, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)
        del mapped
        small = cv.resize(light, CONTROL, interpolation=cv.INTER_AREA)
        halo = imprint(small) - small
        ghosts = self.lens.ghosts(spots, r["wet"][0])
        light += enlarge(halo + ghosts)
        light *= self.sensor.sensor.shading[:, :, None]
        ev = float(r["ev"])
        hdr, long, short, r["sensor"] = self.sensor.read(light, i, ev)
        sdr, pq, levels = develop(hdr, ev, self.cfg["grade"])
        r["nits"] = levels
        for tag, ext, a in [
            ("Optical", "exr", light),
            ("Merged", "exr", hdr),
            ("Print", "png", sdr),
            ("PQ", "png", pq),
        ]:
            write(self.master / f"{tag}/{tag}-{i:04}.{ext}", a)
        archive(self.master / f"Mosaic/Mosaic-{i:04}.npz", long, short, ev)
        with (self.master / f"Stats/Frame-{i:04}.json").open("x", encoding="utf-8") as stream:
            json.dump(r, stream, indent=1)
        print("Exposed", i, round(levels[0], 2), r["sensor"]["recovered"], flush=True)


def develop(hdr, ev, strength):
    """Develop strips independently to bound the peak memory of the pixel-local print."""
    sdr = np.empty(hdr.shape, "u2")
    pq = np.empty_like(sdr)
    peak = mean = 0.0
    for start in range(0, len(hdr), 120):
        index = slice(start, start + 120)
        grade = split_tone(hdr[index] * 2.0**ev, strength)
        sdr[index], pq[index], l = display_pair(grade)
        peak = max(peak, l[0])
        mean += l[1] * len(grade) / len(hdr)
    return sdr, pq, [peak, mean]


def shoot(folder, master, register, first, last, selection):
    cv = opencv()
    cv.setNumThreads(3)
    if (
        not 1 <= first <= last <= 480
        or not selection
        or not selection.issubset(range(first, last + 1))
    ):
        raise ValueError("Choose a registered ascending interval")
    for name in ("Optical", "Merged", "Print", "PQ", "Mosaic", "Stats"):
        (master / name).mkdir(exist_ok=True)
    for i in range(first, last + 1):
        if not (master / f"Linear/clean-{i:04}.exr").is_file():
            raise FileNotFoundError(i)
        if i in selection and (master / f"Stats/Frame-{i:04}.json").exists():
            raise FileExistsError(i)
    start = time.monotonic()
    camera = Camera(folder, master, register)
    half = grid(640, 360)
    estimator = cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)
    estimator.setFinestScale(0)
    estimator.setVariationalRefinementIterations(2)
    hold = (np.zeros_like(half), 0.0)
    back = hold
    current = camera.sample(first)
    left = current[2]
    for i in range(first, last + 1):
        if i < last:
            following = camera.sample(i + 1)
            forward, reverse = adjacent(current[1], following[1], estimator, half)
        else:
            following = current
            forward = reverse = hold
        if i in selection:
            spots = 0.62 * current[2] + 0.19 * (left + following[2])
            camera.read(current, back[0], forward[0], spots)
        current, back, left = following, reverse, current[2]
    print("Developed in", time.monotonic() - start, flush=True)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("radiance", type=Path)
    cli.add_argument("register", type=Path)
    cli.add_argument(
        "--recover", type=Path, help="The previous linear camera capture for control registration"
    )
    cli.add_argument("--master", type=Path, help="New UHD capture root")
    cli.add_argument("--range", type=int, nargs=2, dest="frames", metavar=("FIRST", "LAST"))
    cli.add_argument(
        "--keep", type=int, nargs="+", help="Selected frames inside an interval with motion handles"
    )
    args = cli.parse_args()
    if args.recover:
        controls(args.radiance, args.recover, args.register)
    elif args.frames and args.master:
        lo, hi = args.frames
        shoot(args.radiance, args.master, args.register, lo, hi, set(args.keep or range(lo, hi + 1)))
    else:
        cli.error("Provide --recover, or --master and --range")


if __name__ == "__main__":
    main()
