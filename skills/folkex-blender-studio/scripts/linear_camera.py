# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Transport scene light through the atmosphere, wet cover, lens and camera before delivery."""

import argparse
import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dual_exposure import Dual, archive, check, write
from film_print import WIDE, Y, negative, print16, st2084
from internal_light import Lens, measure
from lens_climate import SIZE, disk, scatter, texture
from lens_optics import HEIGHT, MIDDLE, WIDTH, film, height_field, opencv, optics
from light_transport import Depth, guide, scene, verify_tail
from row_scan import adjacent, expose, grid, row_times


def over(image, premul):
    if premul.dtype != np.float32 or premul.shape != (*image.shape[:2], 4):
        raise ValueError("Expected premultiplied floating colour and coverage")
    return image * (1.0 - np.clip(premul[:, :, 3:4], 0, 1)) + premul[:, :, :3]


def split_tone(image, amount):
    """Shadows go cool and bright surfaces warm. No clamp on incoming energy."""
    y = (image @ Y)[:, :, None]
    light = y / (0.40 + y)
    saturation = 1 + amount * (0.10 - 0.17 * light**3)
    tint = (1 - light) ** 2 * np.array([0.10, 0.018, -0.055], "f4") + light**2 * np.array(
        [-0.105, 0.021, 0.11], "f4"
    )
    balanced = np.maximum(0.0, (y + (image - y) * saturation) * (1 + amount * tint))
    lum = (balanced @ Y)[:, :, None]
    t = lum / (0.26 + lum)
    warm = np.array([-0.30, -0.044, 0.26], "f4") * t + np.array([-0.046, -0.006, 0.036], "f4")
    return balanced * (1 + amount * (-0.18 + 0.38 * t)) * (1 + amount * warm)


def focus(image, radius, scale):
    cv = opencv()
    out = image
    if radius >= 0.51:
        k = 2 if radius > 5 else 1
        if k > 1:
            out = cv.resize(out, (WIDTH // k, HEIGHT // k), interpolation=cv.INTER_AREA)
        out = cv.filter2D(out, -1, disk(radius / k))
        if k > 1:
            out = cv.resize(out, SIZE, interpolation=cv.INTER_LINEAR)
    if scale != 1.0:
        transform = cv.getRotationMatrix2D(tuple(MIDDLE), 0.0, scale)
        out = cv.warpAffine(
            out, transform, SIZE, flags=cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE
        )
    return np.maximum(out, 0.0)


def film_nits(code):
    """An extended print shoulder. Neutral diffuse white is near 203 nits."""
    d = np.clip(
        (code - np.array([0.029, 0.014, 0.009], "f4")) / np.array([0.957, 0.977, 0.984], "f4"), 0, 1
    )
    # Keep neutral whites neutral as the film layers saturate.
    positive = d**2.25
    return 1000.0 * positive / (positive + 11.2 * (1 - d))


def display_pair(light):
    code = negative(light)
    nits = film_nits(code) @ WIDE.T
    stats = [float(nits.max()), float((nits @ np.array([0.0593, 0.678, 0.2627], "f4")).mean())]
    return print16(code), print16(st2084(nits)), stats


def imprint(image):
    """Local warm halation and broad lens diffusion driven by unbounded light."""
    cv = opencv()
    small = cv.resize(image, (WIDTH // 4, HEIGHT // 4), interpolation=cv.INTER_AREA)
    hot = np.maximum(small - 0.63, 0)
    # Separate a near-threshold component from a small share of incident high energy.
    scattered = (hot / (hot + 1.1)) ** 2 + 0.008 * hot
    glow = cv.GaussianBlur(scattered, (0, 0), 3.4) * np.array([0.052, 0.077, 0.129], "f4")
    wide = cv.GaussianBlur(scattered, (0, 0), 18.0) * 0.078
    return image + cv.resize(glow + wide, SIZE, interpolation=cv.INTER_LINEAR)


class Glass:
    def __init__(self, root):
        self.cache = np.load(root / "Slipstream/Wet.npz", allow_pickle=False)
        self.dew = np.load(root / "Dewpoint/Dew.npy", mmap_mode="r", allow_pickle=False)
        self.ctrl = json.loads((root / "Dewpoint/Focus.json").read_text())["values"]
        if len(self.ctrl) != 480 or self.dew.shape != (480, 180, 320):
            raise ValueError("Missing camera controls")
        self.pond = np.zeros((HEIGHT, WIDTH), "f4")
        self.patterns = texture()

    def apply(self, image, i):
        ctrl = self.ctrl[i - 1]
        if ctrl[0] != i:
            raise ValueError("Unregistered focus control")
        pull, _, zoom, radius = ctrl[8:12]
        film(self.pond, self.cache[f"film{i}"])
        h, field = height_field(self.cache[f"beads{i}"], self.pond)
        wet, shift, fraction = optics(image, h, field, pull, scene_linear=True)
        # A refracting foreground cap remains sharp over the out-of-focus aircraft.
        pane = focus(over(focus(image, radius, 1.0), wet), 0, zoom)
        veil = scatter(pane, self.dew[i - 1], pull, zoom, self.patterns, scene_linear=True)
        return over(pane, veil), [pull, zoom, radius, shift, fraction, float(veil[:, :, 3].mean())]


class World:
    def __init__(self, folder, depth_root):
        import atmosphere
        import torch
        import torch.nn.functional as F
        from tracking import Track

        atmosphere.torch, atmosphere.F = torch, F
        torch.set_num_threads(4)
        self.torch = torch
        self.folder = folder
        self.xy = grid(WIDTH, HEIGHT)
        self.depth = Depth(depth_root)
        self.cfg = json.loads((folder.parent / "prism-film/Report.json").read_text())["settings"]
        self.track = Track(WIDTH, HEIGHT, self.cfg["horizon"])
        self.v = atmosphere.Volume(WIDTH, HEIGHT, self.cfg["sun"], self.cfg["horizon"])
        self.pane = Glass(folder.parent)

    def render(self, i):
        torch = self.torch
        v = self.v
        cfg = self.cfg
        t = (i - 1) / 24.0
        raw = scene(self.folder, i, self.xy)
        mask = self.depth.frame(i)
        motion = self.track.step(guide(raw), mask, t)
        v.follow(motion)
        with torch.inference_mode():
            rgb = torch.as_tensor(raw[:, :, ::-1].copy(), device=v.device).permute(2, 0, 1)
            z = torch.as_tensor(mask, device=v.device)
            shadow = v.shadow(rgb, z, t, cfg["shadows"])
            tau, direct = v.integrate(z, t, cfg["rays"])
            trans = torch.exp(-cfg["fog"] * tau)
            # Integrate direct shafts additively. Screen blending would absorb hot highlights.
            shafts = cfg["rays"] * v.warm * direct * 0.67
            air = shadow * trans + v.air * (1 - trans) + shafts
            lit = v.defocus(air, z, cfg["focus"], cfg["aperture"])
            v.exposure(lit, t, cfg["ev_bias"])
            dust = v.motes(z, t, (140 / 360) / 24, cfg) * cfg["dust"]
            flare = v.lens(lit, z, scene_linear=True) * cfg["flare"]
            plate = v.lens_warp(lit + dust + flare, cfg["optics"])
            image = plate.permute(1, 2, 0).contiguous().cpu().numpy()[:, :, ::-1].copy()
            meter = [float(a.mean()) for a in [1 - trans, shafts, dust, flare]]
        image, wet = self.pane.apply(image, i)
        check(image)
        return (
            image,
            print16(negative(raw * 2.0**v.ev)),
            dict(
                frame=i,
                ev=v.ev,
                peaks=[float(raw.max()), float(image.max())],
                weather=meter,
                wet=wet,
                sun=[float(a) for a in v.sun],
                tracking=self.track.log[-1][1],
            ),
        )


def sample(state, i):
    cv = opencv()
    image, clear, record = state.render(i)
    proxy = cv.resize(image, (WIDTH // 2, HEIGHT // 2), interpolation=cv.INTER_AREA)
    gray = cv.cvtColor(guide(proxy), cv.COLOR_RGB2GRAY)
    near, scale = record["wet"][:2]
    pos = MIDDLE + (np.array(record["sun"]) * [WIDTH, HEIGHT] - MIDDLE) * scale
    spots = measure(image, pos, scene_linear=True)
    return image, record, gray, spots, clear


def rolling(state, count):
    cv = opencv()
    half = grid(WIDTH // 2, HEIGHT // 2)
    estimator = cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)
    estimator.setFinestScale(0)
    estimator.setVariationalRefinementIterations(2)
    clock = row_times(HEIGHT // 2)
    hold = (np.zeros_like(half), 0.0)
    backward = hold
    current = sample(state, 1)
    left = current[3]
    for i in range(1, count + 1):
        image, record, gray, spots, clear = current
        if i < count:
            following = sample(state, i + 1)
            forward, reverse = adjacent(gray, following[2], estimator, half)
        else:
            following = current
            forward = reverse = hold
        scanned, metrics = expose(image, backward[0], forward[0], state.xy, clock, scene_linear=True)
        record["scan"] = metrics
        yield scanned, record, 0.62 * spots + 0.19 * (left + following[3]), clear
        current, backward, left = following, reverse, spots


def run(folder, output, count=480, depth_root=None):
    if not 1 <= count <= 480:
        raise ValueError("Check frame count")
    cv = opencv()
    cv.setNumThreads(3)
    verify_tail(json.loads((folder.parent / "low-path.json").read_text()))
    state = World(folder, depth_root or folder / "Depth")
    device = Dual(HEIGHT, WIDTH)
    lens = Lens()
    for name in ("Optical", "Merged", "Mosaic", "Output", "PQ", "Metrics", "Clear"):
        (output / name).mkdir(parents=True, exist_ok=True)
    t = time.monotonic()
    for image, record, spots, clear in rolling(state, count):
        i = record["frame"]
        ghosts = lens.ghosts(spots, record["wet"][0])
        light = (imprint(image) + ghosts) * device.sensor.shading[:, :, None]
        check(light)
        ev = float(record["ev"])
        hdr, a, b, stats = device.read(light, i, ev)
        # The look operates on the developed, still floating measurement.
        grade = split_tone(hdr * 2.0**ev, state.cfg["grade"])
        sdr, pq, levels = display_pair(grade)
        record.update(sensor=stats, ghost=float(ghosts.max()), nits=levels, spots=spots.tolist())
        archive(output / f"Mosaic/Mosaic-{i:04}.npz", a, b, ev)
        write(output / f"Optical/Optical-{i:04}.exr", light)
        write(output / f"Merged/Merged-{i:04}.exr", hdr)
        write(output / f"Output/Output-{i:04}.png", sdr)
        write(output / f"PQ/PQ-{i:04}.png", pq)
        write(output / f"Clear/Clear-{i:04}.png", clear)
        with (output / f"Metrics/Frame-{i:04}.json").open("x") as out:
            json.dump(record, out, indent=1)
        print(
            "Developed",
            i,
            round(ev, 3),
            round(levels[0], 2),
            round(time.monotonic() - t, 1),
            flush=True,
        )


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("--output", type=Path)
    p.add_argument("--depth-root", type=Path)
    p.add_argument("--count", type=int, default=480)
    a = p.parse_args()
    run(a.folder, a.output or a.folder, a.count, a.depth_root)
