# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Refract the registered flight through a deposited water film and moving wet caps."""

import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_spray import COUNT, DEPTH, FPS
from wet_glass import EXTENT, radius

WIDTH, HEIGHT = 1280, 720
PIXELS = WIDTH / (2 * EXTENT[0])
FOCAL = 1000 * DEPTH * PIXELS
MIDDLE = np.array([WIDTH, HEIGHT]) * 0.5 - 0.5
WATER = 1.333


def opencv():
    import cv2

    return cv2


def blur(a, sigma):
    cv = opencv()
    return cv.GaussianBlur(a, (0, 0), sigma)


def calibration(height, width):
    """Keep the physical entrance pupil and pane fixed when changing pixel pitch."""
    if width * HEIGHT != height * WIDTH or width < 2 or height < 2:
        raise ValueError("Use the registered pane aspect")
    scale = width / WIDTH
    return scale, PIXELS * scale, FOCAL * scale, np.array((width, height)) * 0.5 - 0.5


def film(pond, lines):
    cv = opencv()
    pond *= 0.891
    if not len(lines):
        return
    # The rivulet persists on the fixed glass. Its cross section decays between frames.
    _, pixels, _, middle = calibration(*pond.shape)
    top = np.zeros_like(pond)
    segments = np.rint((lines[:, :4].reshape(-1, 2, 2) * pixels + middle) * 16).astype("i4")
    for r, (start, end) in zip(lines[:, 4], segments):
        cv.line(top, start, end, float(r), max(1, int(r * pixels * 0.44)), cv.LINE_8, 4)
    np.maximum(pond, top, out=pond)


def height_field(beads, pond):
    height, width_px = pond.shape
    scale, pixels, _, middle = calibration(height, width_px)
    h = blur(pond, 1.27 * scale) * 0.115
    field = np.zeros((height, width_px, 2), "f4")
    for (x, y, u, v, r, age, _, _, phase), width in zip(beads, radius(beads)):
        px, py = np.array([x, y]) * pixels + middle
        speed = np.hypot(u, v)
        angle = np.arctan2(v, u) if speed > 2 else phase
        stretch = 1 + min(0.46, speed * 0.008) + 0.05 * np.sin(phase + age * 3)
        span = width * pixels
        pad = span * stretch * 1.43 + 2
        x0 = max(0, int(px - pad))
        x1 = min(width_px, int(px + pad + 1))
        y0 = max(0, int(py - pad))
        y1 = min(height, int(py + pad + 1))
        if x0 >= x1 or y0 >= y1:
            continue
        dx = (np.arange(x0, x1, dtype="f4") - px) / span
        dy = (np.arange(y0, y1, dtype="f4")[:, None] - py) / span
        c, s = np.cos(angle), np.sin(angle)
        a = (dx * c + dy * s) / stretch
        b = (dy * c - dx * s) * np.sqrt(stretch)
        # Pinched tail and asymmetric contact line, with a short damped recoil.
        b *= 1 - 0.54 * (stretch - 1) * a
        norm = a * a + b * b
        ripple = np.sin(phase) * (a * a - b * b) + np.cos(phase) * 2 * a * b
        norm += 0.085 * ripple + 0.057 * a * (3 * b * b - a * a) * np.cos(phase + 0.52 * age)
        e = np.maximum(1.0 - norm, 0.0)
        roll = 1.0 + 0.27 * np.exp(-age * 19.0) * np.sin(norm * 7 - age * 61.0)
        z = (0.62 * r) * e * (1.15 - 0.15 * e) * roll
        select = z > h[y0:y1, x0:x1]
        field[y0:y1, x0:x1][select] = np.array([u, v]) * (pixels * min(age, 1 / 145))
        np.maximum(h[y0:y1, x0:x1], z, out=h[y0:y1, x0:x1])
    return blur(h, 0.87 * scale), field


def rays(x, y, gx, gy, focal=FOCAL, middle=MIDDLE):
    # Travel from air through a flat entrance, then through the sloped water-air boundary.
    # In an undisturbed parallel slab the exiting direction matches the original pixel.
    ax = (x - middle[0]) / focal
    ay = (y - middle[1]) / focal
    inv = 1 / (WATER * np.sqrt(1 + ax * ax + ay * ay))
    dx = ax * inv
    dy = ay * inv
    dz = np.sqrt(1 - dx * dx - dy * dy)
    nz = 1 / np.sqrt(1 + gx * gx + gy * gy)
    nx = -gx * nz
    ny = -gy * nz
    cosine = dx * nx + dy * ny + dz * nz
    k = 1 - WATER**2 * (1 - cosine * cosine)
    bend = np.sqrt(np.maximum(k, 0)) - WATER * cosine
    den = np.maximum(0.08, WATER * dz + bend * nz)
    uu = middle[0] + focal * (WATER * dx + bend * nx) / den
    vv = middle[1] + focal * (WATER * dy + bend * ny) / den
    return uu, vv, cosine, k, nx, ny


def optics(img, h, field, near=0.0, *, scene_linear=False):
    if not 0.0 <= near <= 1.0:
        raise ValueError("Invalid lens pull")
    cv = opencv()
    height, width = h.shape
    scale, pixels, focal, middle = calibration(height, width)
    layer = np.zeros((height, width, 4), np.float32 if scene_linear else np.uint8)
    valid = h > 0.00075
    y, x = np.nonzero(valid)
    if not len(x):
        return layer, 0.0, 0.0
    a = h[y, x]
    gx = cv.Sobel(h, cv.CV_32F, 1, 0, scale=pixels / 8)[y, x]
    gy = cv.Sobel(h, cv.CV_32F, 0, 1, scale=pixels / 8)[y, x]
    u, v, ci, k, nx, ny = rays(x, y, gx, gy, focal, middle)
    # Resolve only wet samples. Pad a compact remap to stay within OpenCV's row limit.
    count = len(x)

    def column(t):
        return np.pad(t.astype("f4"), (0, (-len(t)) % 512)).reshape(-1, 512)

    radiance = cv.remap(
        blur(img, (1.7 - near * 1.06) * scale),
        column(u),
        column(v),
        cv.INTER_LINEAR,
        borderMode=cv.BORDER_REFLECT_101,
    ).reshape(-1, 3)[:count]
    if not scene_linear:
        radiance = (radiance / np.float32(255)) ** 2.2
    fresnel = 0.0204 + 0.9796 * (1 - np.clip(ci, 0, 1)) ** 5
    reflection = np.where(k <= 0, 1.0, fresnel)
    # Diffuse hemisphere plus a warm glint from the upper-left key light.
    sky = np.clip(0.5 - ny * 1.4, 0, 1)
    env = np.array([0.09, 0.065, 0.055], "f4") + np.array([0.65, 0.76, 0.88], "f4") * sky[:, None]
    slope = np.hypot(nx, ny)
    y0, y1, x0, x1 = [round(v * scale) for v in (12, 162, 120, 510)]
    key = 0.47 + np.mean(img[y0:y1, x0:x1, 2]) / (1.0 if scene_linear else 240.0)
    light = key * np.exp(-((nx + 0.227 - 0.065 * (x / width - 0.5)) ** 2 + (ny + 0.34) ** 2) / 0.008)
    glint = np.exp(-((nx - 0.295) ** 2 + (ny - 0.29) ** 2) / 0.039)
    ring = np.clip(slope * 1.66, 0, 0.9)
    colour = radiance * ((1 - reflection) * (1 - 0.76 * ring))[:, None] + env * reflection[:, None]
    colour += (light * 1.95 + glint * 0.34)[:, None] * np.array([0.71, 0.9, 1.06], "f4")
    # Effective lens softness is a shot control. Convolve premultiplied values before unpremultiplying.
    alpha = (1.0 - np.exp(-a * 43)) * 0.97
    values = np.zeros((height, width, 4), "f4")
    values[y, x, :3] = (colour if scene_linear else np.minimum(colour, 2.5)) * alpha[:, None]
    values[y, x, 3] = alpha
    # Approximate a short shutter by backtracking the contact velocity.
    # No sample can predate an impact and the deposited film stays fixed.
    yy, xx = np.nonzero(np.any(np.abs(field) > 1.25 * scale, axis=2))
    if len(xx):
        vel = field[yy, xx]
        moved = values[yy, xx].copy()
        for t in (0.25, 0.50, 0.75, 1.0):
            pos = cv.remap(
                values,
                column(xx + t * vel[:, 0]),
                column(yy + t * vel[:, 1]),
                cv.INTER_LINEAR,
                borderMode=cv.BORDER_REPLICATE,
            )
            moved += pos.reshape(-1, 4)[: len(xx)]
        values[yy, xx] = moved * 0.2
    spread = blur(values, (1.86 - near * 1.20) * scale)
    halo = 0.26 - 0.18 * near
    mix = spread * (1.0 - halo) + blur(values, (5.0 - 2.2 * near) * scale) * halo
    if scene_linear:
        # Keep the filtered layer premultiplied to retain dim edges and bright glints.
        return mix, float(np.median(np.hypot(u - x, v - y))), float(np.mean(mix[:, :, 3]))
    visible = mix[:, :, 3] > 0.002
    rgb = mix[visible, :3] / mix[visible, 3:4]
    layer[visible, :3] = np.rint(255 * np.minimum(1, rgb ** (1 / 2.2))).astype("u1")
    layer[visible, 3] = np.rint(255 * mix[visible, 3]).astype("u1")
    return layer, float(np.median(np.hypot(u - x, v - y))), float(np.sum(alpha) / (width * height))


def apply(img, layer):
    wet = layer[:, :, 3] > 0
    out = img.copy()
    alpha = layer[wet, 3:4].astype("f4") / 255
    out[wet] = np.rint(img[wet] * (1.0 - alpha) + layer[wet, :3] * alpha).astype("u1")
    return out


def save(path, data):
    cv = opencv()
    if not cv.imwrite(str(path), data, [cv.IMWRITE_PNG_COMPRESSION, 2]):
        raise IOError(path)


def render(source, d, mode="Wet", start=1, end=COUNT, only=()):
    if mode not in {"Wet", "Gravity", "NoAir", "NoGravity"} or not 1 <= start <= end <= COUNT:
        raise ValueError("Invalid registered mode or frame range")
    cv = opencv()
    cv.setNumThreads(3)
    stream = cv.VideoCapture(str(source))
    if (stream.get(cv.CAP_PROP_FPS), stream.get(cv.CAP_PROP_FRAME_COUNT)) != (FPS, COUNT):
        raise ValueError("Plate timing")
    cache = np.load(d / (mode + ".npz"), allow_pickle=False)
    root = d / ("Review" if only else mode)
    root.mkdir(exist_ok=True)
    if not only and mode == "Wet":
        (d / "Cover").mkdir(exist_ok=True)
    pond = np.zeros((HEIGHT, WIDTH), "f4")
    stats = []
    for f in range(1, end + 1):
        if not stream.grab():
            raise OSError(f"Decode failed at {f}")
        film(pond, cache[f"film{f}"])
        if f < start or (only and f not in only):
            continue
        ok, img = stream.retrieve()
        if not ok or img.shape != (HEIGHT, WIDTH, 3):
            raise ValueError(f"Invalid frame {f}")
        h, field = height_field(cache[f"beads{f}"], pond)
        layer, shift, coverage = optics(img, h, field)
        result = apply(img, layer)
        if only:
            save(root / f"Original-{f:04}.png", img)
        elif mode == "Wet":
            save(d / "Cover" / f"Drops-{f:04}.png", layer)
        save(root / f"{mode}-{f:04}.png", result)
        diff = cv.absdiff(img, result).max(axis=2)
        stats.append([f, shift, coverage, int((diff >= 12).sum()), int(diff.max())])
        if f % 40 == 0 or only:
            print(mode, *stats[-1], flush=True)
    stream.release()
    cache.close()
    (root / f"{mode}-{start}.json").write_text(json.dumps(stats))


if __name__ == "__main__":
    render(
        Path(sys.argv[1]),
        Path(sys.argv[2]),
        sys.argv[3],
        int(sys.argv[4]),
        int(sys.argv[5]),
        list(map(int, sys.argv[6:])),
    )
