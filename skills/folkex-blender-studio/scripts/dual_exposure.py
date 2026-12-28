# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Capture two co-timed RGGB exposures from a scene-linear Rec.709 Blender EXR."""

import argparse
import json
import os
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from film_sensor import CEILING, FULL_WELL, Sensor, collect, mosaic
from lens_optics import opencv

BLACK = 512
RANGE = CEILING - BLACK
RATIO = 64.0
SEED = 9267


def source(path):
    # Only opt in to EXR decoding when explicitly reading a local render.
    path = Path(path)
    if path.suffix.lower() != ".exr":
        raise ValueError("Use a scene-linear RGB EXR")
    with path.open("rb") as stream:
        if stream.read(4) != b"\x76\x2f\x31\x01":
            raise ValueError("OpenEXR header missing")
    os.environ.setdefault("OPENCV_IO_ENABLE_OPENEXR", "1")
    cv = opencv()
    img = cv.imread(str(path), cv.IMREAD_UNCHANGED)
    if img is None or img.dtype != np.float32 or img.ndim != 3 or img.shape[2] != 3:
        raise ValueError("Expected three floating channels in an RGB EXR")
    check(img)
    return img


def check(img):
    if (
        img.ndim != 3
        or img.shape[2] != 3
        or img.dtype != np.float32
        or min(img.shape[:2]) < 4
        or any(i % 2 for i in img.shape[:2])
        or not np.isfinite(img).all()
    ):
        raise ValueError("Use even finite scene-linear BGR float32 input, at least 4 by 4")


def demosaic(raw):
    """Interpolate missing samples at floating precision without re-quantizing shadows."""
    cv = opencv()
    red = np.zeros_like(raw)
    blue = np.zeros_like(raw)
    red[::2, ::2] = raw[::2, ::2]
    blue[1::2, 1::2] = raw[1::2, 1::2]
    green = raw - red - blue
    rb = np.array([[1, 2, 1], [2, 4, 2], [1, 2, 1]], "f4") / 4
    g = np.array([[0, 1, 0], [1, 4, 1], [0, 1, 0]], "f4") / 4
    return cv.merge([cv.filter2D(c, -1, k) for c, k in ((blue, rb), (green, g), (red, rb))])


def decode(adc):
    return np.maximum(adc.astype("f4") - BLACK, 0) / RANGE


def fuse(long, short, gain, ratio=RATIO):
    """Smoothly hand over hot sites before clipping. Both branches share a timestamp."""
    a = decode(long)
    b = decode(short) * ratio
    t = np.clip((a - 0.71) / 0.24, 0, 1)
    w = t * t * (3 - 2 * t)
    return (a + w * (b - a)) / gain


class Dual:
    def __init__(self, h, w, stops=6):
        if not 1 <= stops <= 9:
            raise ValueError("Use an exposure difference from one to nine stops")
        self.sensor = Sensor(h, w)
        self.ratio = 2.0**stops

    def read(self, light, frame, ev=0.0):
        check(light)
        if light.shape[:2] != self.sensor.fixed.shape or not -6 <= ev <= 6 or frame < 1:
            raise ValueError(
                "Check sensor dimensions, positive frame ID and exposure within six stops"
            )
        gain = 2.0**ev
        mean = np.maximum(mosaic(light), 0) * (gain * FULL_WELL)

        def adc(signal, channel):
            rng = np.random.default_rng([SEED, frame, channel])
            charge = collect(signal, 1.0, rng, self.sensor.fixed, self.sensor.columns)
            # Full-well clipping precedes read noise. A near-full site is unreliable.
            return np.clip(np.rint(charge * (RANGE / FULL_WELL) + BLACK), 0, CEILING).astype("u2")

        long = adc(mean, 0)
        short = adc(mean / self.ratio, 1)
        hdr = demosaic(fuse(long, short, gain, self.ratio))
        overload = mean >= FULL_WELL
        both = mean >= FULL_WELL * self.ratio
        report = dict(
            frame=int(frame),
            ev=float(ev),
            ratio=self.ratio,
            sites=int(mean.size),
            peak=float(light.max()),
            long_over=int(overload.sum()),
            recovered=int((overload & ~both).sum()),
            both_over=int(both.sum()),
            adc_max_long=int((long == CEILING).sum()),
            adc_max_short=int((short == CEILING).sum()),
        )
        return hdr, long, short, report


def write(path, img):
    cv = opencv()
    if path.exists():
        raise FileExistsError(path)
    if not cv.imwrite(str(path), img):
        raise OSError(path)


def archive(path, long, short, ev, ratio=RATIO):
    with path.open("xb") as stream:
        np.savez_compressed(
            stream,
            long=long,
            short=short,
            ev=ev,
            ratio=ratio,
            black=BLACK,
            white=CEILING,
            full_well=FULL_WELL,
            cfa="RGGB",
        )


def capture(path, dest, ev, stops, frame):
    from film_print import negative, pq, print16

    img = source(path)
    device = Dual(*img.shape[:2], stops)
    hdr, long, short, report = device.read(img, frame, ev)
    dest.mkdir(parents=True, exist_ok=False)
    archive(dest / "Mosaic.npz", long, short, ev, device.ratio)
    write(dest / "Merged.exr", hdr)
    for name, raw in (("Long", long), ("Short", short)):
        write(dest / (name + ".png"), print16(negative(demosaic(decode(raw)))))
    write(dest / "Film.png", print16(negative(hdr * 2.0**ev)))
    write(dest / "PQ.png", pq(hdr * 2.0**ev))
    (dest / "Capture.json").write_text(json.dumps(report, indent=2), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("exr", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--ev", type=float, default=0.0)
    parser.add_argument("--stops", type=float, default=6.0)
    parser.add_argument("--frame", type=int, default=1)
    opt = parser.parse_args()
    capture(opt.exr, opt.output, opt.ev, opt.stops, opt.frame)
