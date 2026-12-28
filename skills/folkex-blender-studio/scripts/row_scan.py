# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Estimate row exposure time on a finished moving plate with forward/backward consistency."""

import hashlib
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_optics import HEIGHT, WIDTH, opencv, save
from lens_spray import COUNT, FPS

SCAN_MS = 17.6


def row_times(height, rate=FPS, readout=SCAN_MS):
    """First-to-last row span in frames. The nominal timestamp belongs to the centre."""
    if height < 2 or rate <= 0 or not np.isfinite(readout) or not 0 <= readout <= 1000.0 / rate:
        raise ValueError("Scan outside frame interval")
    return np.linspace(-0.5, 0.5, height, dtype="f4") * rate * (readout / 1000)


def grid(w, h):
    return np.stack(np.meshgrid(np.arange(w, dtype="f4"), np.arange(h, dtype="f4")), axis=2)


def checked_flow(a, b, motion, reverse, xy):
    """Reject disocclusions, image exits and inconsistent estimates."""
    cv = opencv()
    q = xy + motion
    inv = cv.remap(reverse, q, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)
    residual = cv.remap(b, q, None, cv.INTER_LINEAR)
    error = np.sum((motion + inv) ** 2, axis=2)
    mag = np.sum(motion**2, axis=2)
    reliable = np.exp(
        -error / (1.65 + 0.025 * mag) - np.square(cv.absdiff(residual, a).astype("f4") / 31.0)
    )
    valid = (
        (q[:, :, 0] >= 0)
        & (q[:, :, 0] < a.shape[1] - 1)
        & (q[:, :, 1] >= 0)
        & (q[:, :, 1] < a.shape[0] - 1)
    )
    weight = cv.GaussianBlur(reliable * valid, (5, 5), 0.95)
    return motion * weight[:, :, None], float(weight.mean())


def adjacent(a, b, estimator, xy):
    f = estimator.calc(a, b, None)
    r = estimator.calc(b, a, None)
    return checked_flow(a, b, f, r, xy), checked_flow(b, a, r, f, xy)


def displacement(past, future, dt, scale):
    """Backward sample map offset. Row times are relative to this frame, not the film start."""
    w = np.abs(dt)[:, None, None]
    return -scale * w * np.where(dt[:, None, None] < 0, past, future)


def expose(img, past, future, grid_full, clock, *, scene_linear=False):
    cv = opencv()
    half = displacement(past, future, clock, WIDTH / past.shape[1])
    # Fill short confidence holes before the inverse refinement. Bound gradients near
    # fast reflections so unreliable texture does not fold the backward map.
    half = cv.GaussianBlur(half, (0, 0), 3.05)
    length = cv.magnitude(half[:, :, 0], half[:, :, 1])
    half *= np.minimum(1.0, 13.0 / (length + 0.00001))[:, :, None]
    # A source outside the photographed area is unavailable. Fade only the outward
    # component in a boundary strip and keep the tangent component.
    for k, limit in ((0, WIDTH), (1, HEIGHT)):
        pos = (
            np.arange(half.shape[1], dtype="f4")[None, :]
            if k == 0
            else np.arange(half.shape[0], dtype="f4")[:, None]
        ) * 2
        offset = half[:, :, k]
        margin = np.where(offset < 0, pos, limit - 2 - pos)
        offset *= np.clip(margin / 30, 0.0, 1.0)
    flow = cv.resize(half, (WIDTH, HEIGHT), interpolation=cv.INTER_LINEAR)
    # One inverse refinement follows motion boundaries through a sub-frame displacement.
    flow = cv.remap(flow, grid_full + flow, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)
    coordinates = grid_full + flow
    np.clip(coordinates[:, :, 0], 0, WIDTH - 1, out=coordinates[:, :, 0])
    np.clip(coordinates[:, :, 1], 0, HEIGHT - 1, out=coordinates[:, :, 1])
    # Positive weights avoid negative lobes around unbounded light.
    method = cv.INTER_LINEAR if scene_linear else cv.INTER_CUBIC
    remapped = cv.remap(img, coordinates, None, method, borderMode=cv.BORDER_REPLICATE)
    norm = cv.magnitude(half[:, :, 0], half[:, :, 1])
    ymax, xmax = np.unravel_index(np.argmax(norm), norm.shape)
    return remapped, [
        float(norm.mean()),
        float(np.quantile(norm, 0.995)),
        float(norm.max()),
        int(xmax * 2),
        int(ymax * 2),
    ]


def run(src, d):
    cv = opencv()
    cv.setNumThreads(3)
    previous = src / "Dewpoint"
    p = d / "Final/Previous-After.mp4"
    checks = json.loads((previous / "Final/Checks.json").read_text())["videos"]["After"]
    if hashlib.sha256(p.read_bytes()).hexdigest() != checks["sha256"]:
        raise ValueError("Parent checksum")
    clip = cv.VideoCapture(str(p))
    if [
        clip.get(t)
        for t in (
            cv.CAP_PROP_FPS,
            cv.CAP_PROP_FRAME_COUNT,
            cv.CAP_PROP_FRAME_WIDTH,
            cv.CAP_PROP_FRAME_HEIGHT,
        )
    ] != [FPS, COUNT, WIDTH, HEIGHT]:
        raise ValueError("Plate registration")
    root = d / "Scan"
    root.mkdir(exist_ok=True)

    def read():
        ok, img = clip.read()
        if not ok:
            raise OSError("Unexpected end of movie")
        gray = cv.cvtColor(
            cv.resize(img, (WIDTH // 2, HEIGHT // 2), interpolation=cv.INTER_AREA), cv.COLOR_BGR2GRAY
        )
        return img, gray

    im, a = read()
    xy = grid(a.shape[1], a.shape[0])
    full = grid(WIDTH, HEIGHT)
    estimate = cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)
    estimate.setFinestScale(0)
    estimate.setVariationalRefinementIterations(2)
    hold = (np.zeros_like(xy), 0.0)
    backward = hold
    clock = row_times(a.shape[0])
    rows = []
    for f in range(1, COUNT + 1):
        if f < COUNT:
            following, b = read()
            forward, rev = adjacent(a, b, estimate, xy)
        else:
            forward = hold
        transformed, stat = expose(im, backward[0], forward[0], full, clock)
        if f in (1, COUNT):
            part = slice(0, HEIGHT // 2) if f == 1 else slice(HEIGHT // 2, None)
            # No extrapolation at the boundaries of the shot.
            transformed[part] = im[part]
        delta = cv.absdiff(im, transformed)
        rows.append(
            [
                f,
                *stat,
                backward[1],
                forward[1],
                float(delta.mean()),
                int((delta.max(axis=2) > 12).sum()),
            ]
        )
        save(root / f"Scan-{f:04}.png", transformed)
        if f % 48 == 0:
            print("Scan", *np.round(rows[-1], 3), flush=True)
        if f < COUNT:
            im, a, backward = following, b, rev
    clip.release()
    data = dict(
        direction="top to bottom",
        readout_ms=SCAN_MS,
        columns=[
            "frame",
            "mean_px",
            "p995_px",
            "peak_px",
            "x",
            "y",
            "past_confidence",
            "future_confidence",
            "mean_change",
            "pixels_above_12",
        ],
        values=rows,
    )
    (d / "Scan.json").write_text(json.dumps(data, indent=1))


if __name__ == "__main__":
    run(Path(sys.argv[1]), Path(sys.argv[2]))
