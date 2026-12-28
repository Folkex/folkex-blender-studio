# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Paraxial paths for a virtual four-element lens, in millimetres."""

import csv
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_optics import FOCAL, HEIGHT, MIDDLE, WIDTH, opencv
from lens_spray import COUNT

RADII = np.array([34.06, -38.3, -65.07, 55.4, 33.77, -38.68, -79.16, -35.06])
SPACING = np.array([0.0, 4.4, 6.0, 8.6, 11.3, 16.4, 18.0, 23.0])
INDEX = np.array([1.0, 1.59, 1.0, 1.65, 1.0, 1.58, 1.0, 1.61, 1.0])
# Relative BGR reflection at the eight coated surfaces, at normal incidence.
COAT = np.array(
    [
        [0.017, 0.012, 0.023],
        [0.022, 0.015, 0.011],
        [0.012, 0.017, 0.025],
        [0.015, 0.021, 0.012],
        [0.014, 0.016, 0.024],
        [0.025, 0.021, 0.012],
        [0.013, 0.020, 0.026],
        [0.023, 0.019, 0.012],
    ]
)
PATHS = [(rear, front) for rear in range(1, 8) for front in range(rear)]
PATHS += [
    (7, 0, 6, 0),
    (6, 3, 7, 0),
    (7, 5, 6, 2),
    (5, 0, 7, 3),
    (4, 0, 5, 0),
    (5, 3, 6, 0),
    (6, 2, 7, 5),
    (7, 3, 5, 0),
]
FACTOR = 29.701042 / 23.226107


def translate(d):
    return np.array([[1.0, d], [0.0, 1.0]])


def surface(j, sign, bounce):
    r = RADII[j] * FACTOR
    if bounce:
        return np.array([[1.0, 0.0], [-2.0 / r, -1.0]])
    a, b = (INDEX[j], INDEX[j + 1]) if sign == 1 else (INDEX[j + 1], INDEX[j])
    return np.array([[1.0, 0.0], [(a / b - 1.0) / r, a / b]])


def path_matrix(path=(), near=0.0):
    """Transfer height and slope in a fixed world-axis convention. Count every encounter."""
    if len(path) % 2:
        raise ValueError("Path must end on the image side")
    z = SPACING * FACTOR
    z[6:] += 0.48 * near
    mat = np.eye(2)
    throughput = np.ones(3)
    sign = 1
    index = 0
    encounter = 0
    while 0 <= index < 8:
        bounce = encounter < len(path) and index == path[encounter]
        mat = surface(index, sign, bounce) @ mat
        if bounce:
            throughput *= COAT[index]
            sign = -sign
            encounter += 1
        else:
            throughput *= 1 - COAT[index]
        new = index + sign
        if 0 <= new < 8:
            mat = translate(z[new] - z[index]) @ mat
        index = new
    if index != 8 or encounter != len(path):
        raise ValueError("Unreachable reflection")
    return mat, throughput


def system(near):
    direct, transmit = path_matrix((), near)
    back = -direct[0, 0] / direct[1, 0]
    end = translate(back)
    focal = (end @ direct)[0, 1]
    if min(back, focal) <= 0:
        raise ValueError("No real focus")
    out = []
    for path in PATHS:
        m, t = path_matrix(path, near)
        row = (end @ m)[0]
        # Offset relative to the measured source and entrance pupil image radius in pixels.
        out.append([row[1] / focal, abs(row[0]) * FOCAL / (2 * 6.3), *(t / transmit)])
    return np.array(out)


def register(src):
    report = json.loads((src / "prism-film/Report.json").read_text())
    sx, sy = report["settings"]["sun"]
    with (src / "prism-film/Tracking.csv").open(encoding="utf-8-sig") as stream:
        tracking = list(csv.DictReader(stream))
    with (src / "prism-film/Exposure.csv").open(encoding="utf-8-sig") as stream:
        exposure = list(csv.DictReader(stream))
    focus = json.loads((src / "Dewpoint/Focus.json").read_text())["values"]
    if not len(tracking) == len(focus) == len(exposure) == COUNT:
        raise ValueError("Camera ledger length")
    result = []
    for i, (pos, ev, foc) in enumerate(zip(tracking, exposure, focus)):
        if foc[0] != i + 1 or any(abs(float(r["seconds"]) * 24 - i) > 0.001 for r in (pos, ev)):
            raise ValueError("Plate time")
        ox, oy, roll = [float(pos[n]) for n in ("local_offset_x", "local_offset_y", "local_roll_rad")]
        x = (sx - 0.5 + ox) * WIDTH - roll * (sy - 0.5) * HEIGHT
        y = (sy - 0.5 + oy) * HEIGHT + roll * (sx - 0.5) * WIDTH
        result.append([*(MIDDLE + np.array([x, y]) * foc[10]), foc[8], float(ev["applied_ev"])])
    return np.array(result)


def measure(img, position, *, scene_linear=False):
    cv = opencv()
    small = cv.resize(img, (160, 90), interpolation=cv.INTER_AREA).astype("f4")
    # Normalize only the detector. No intensity data flows back into the plate.
    small = small / (small + .44) if scene_linear else small / 255
    y, x = np.mgrid[:90, :160].astype("f4")
    x = x * 8 + 3.5
    y = y * 8 + 3.5
    light = 0.13 * small[:, :, 0] + 0.55 * small[:, :, 1] + 0.32 * small[:, :, 2]
    hot = np.maximum(0, (light - 0.685) / 0.315) ** 3

    def source(px, py, sx, sy, area):
        gate = np.exp(-0.5 * (((x - px) / sx) ** 2 + ((y - py) / sy) ** 2))
        w = hot * gate
        m = w.sum()
        return np.array(
            [
                (px * area + np.sum(w * x)) / (m + area),
                (py * area + np.sum(w * y)) / (m + area),
                1 - np.exp(-m / area),
            ]
        )

    p = source(*position[:2], 84.0, 57.0, 70.0)
    q = source(p[0], 409.0, 155.0, 85.0, 20.0)
    e = source(645.0, 350.0, 63.0, 36.0, 8.0)
    return np.stack([p, q, e])


def stamp(x, y, size, shape, near):
    cv = opencv()
    a = (x * x + y * y) ** 0.5
    theta = np.arctan2(y, x)
    # A rounded nine-blade stop, with a soft rim and radial coating falloff.
    sector = (theta + np.pi / 9) % (2 * np.pi / 9) - np.pi / 9
    r = a * (0.34 + 0.66 * np.cos(sector) / np.cos(np.pi / 9))
    edge = (r - 0.91) / (0.04 + shape * 0.03)
    soft = np.clip((1.035 - r) / (0.115 + shape * 0.09), 0, 1)
    lobe = 0.29 + 0.29 * r + 0.23 * shape + 0.64 * np.exp(-(edge**2))
    psf = soft * lobe + 0.13 * np.exp(-1.68 * a * a)
    return cv.GaussianBlur(psf, (0, 0), max(0.68, size * (0.018 + 0.035 * near)))


class Lens:
    def __init__(self):
        self.far = system(0.0)
        self.close = system(1.0)
        self.psf = {}

    def ghosts(self, sources, near):
        cv = opencv()
        ghost = np.zeros((HEIGHT // 2, WIDTH // 2, 3), "f4")
        syst = (1 - near) * self.far + near * self.close
        # A preview must produce the same pixels regardless of frame ordering.
        if len(self.psf) > 180:
            self.psf.clear()
        for rank, (x, y, flux) in enumerate(sources):
            if flux < 0.002:
                continue
            # The master has no unclipped radiometry. These gains are shot controls.
            strength = (132.0, 18.0, 4.0)[rank] * flux
            for idx, (factor, r, b, g, red) in enumerate(syst):
                centre = (MIDDLE + (np.array([x, y]) - MIDDLE) * factor) * 0.5
                radius = max(6.0, np.hypot(r, 9 + near * 7)) * 0.5
                extent = int(1.36 * radius) + 3
                cx, cy = np.rint(centre).astype(int)
                left = max(cx - extent, 0)
                right = min(cx + extent + 1, WIDTH // 2)
                top = max(cy - extent, 0)
                bottom = min(cy + extent + 1, HEIGHT // 2)
                if left >= right or top >= bottom:
                    continue
                # Small angular sources concentrate energy. Wide ghosts spread it over the pupil.
                energy = strength * min(2.25, (25.0 / radius) ** 1.62)
                if energy * max(b, g, red) < 1.0e-7:
                    continue
                key = (idx, float(near), extent)
                if key not in self.psf:
                    yy, xx = np.mgrid[-extent : extent + 1, -extent : extent + 1].astype("f4") / radius
                    self.psf[key] = stamp(xx, yy, radius, (idx % 5) * 0.25, near)
                kernel = self.psf[key]
                sub = centre - [cx, cy]
                if radius < 68:
                    kernel = cv.warpAffine(
                        kernel,
                        np.array([[1, 0, sub[0]], [0, 1, sub[1]]], dtype="f4"),
                        (2 * extent + 1, 2 * extent + 1),
                    )
                patch = kernel[
                    top - cy + extent : bottom - cy + extent, left - cx + extent : right - cx + extent
                ]
                colour = np.array([b, g, red], "f4") * energy
                ghost[top:bottom, left:right] += patch[:, :, None] * colour
        return cv.resize(ghost, (WIDTH, HEIGHT), interpolation=cv.INTER_CUBIC).clip(min=0)
