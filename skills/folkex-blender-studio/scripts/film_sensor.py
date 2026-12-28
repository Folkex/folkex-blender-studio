# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Synthetic, display-referred camera negative with per-pixel photon statistics."""

import json
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from internal_light import PATHS, Lens, measure, register
from lens_optics import HEIGHT, WIDTH, opencv
from lens_spray import COUNT

FULL_WELL = 24000.0
BASE_GAIN = 3.8
CEILING = 2**14 - 1
SEED = 7117
LINEAR = np.power(np.arange(256, dtype="f4") / 255, 2.2)
CODE = np.linspace(0.0, 1.0, 65536, dtype="f4")
# A modest toe, mid-tone contrast and a soft shoulder for specular highlights.
PRINT = np.interp(
    CODE ** (1.0 / 2.2),
    [0, 0.04, 0.10, 0.22, 0.37, 0.55, 0.75, 0.88, 0.95, 1.0],
    [0.018, 0.037, 0.081, 0.186, 0.341, 0.548, 0.777, 0.902, 0.956, 0.991],
)
PRINT = np.rint(255 * PRINT).astype("u1")


def mosaic(bgr):
    if bgr.ndim != 3 or bgr.shape[2] != 3 or any(i % 2 for i in bgr.shape[:2]):
        raise ValueError("Even BGR plate required")
    gray = bgr[:, :, 1].copy()
    gray[::2, ::2] = bgr[::2, ::2, 2]
    gray[1::2, 1::2] = bgr[1::2, 1::2, 0]
    return gray


def gain_from_ev(ev):
    return float(np.clip(BASE_GAIN * 2.0**ev, 2.6, 6.2))


def collect(mean, gain, rng, pattern, band):
    """Single Poisson draw per photosite. Fixed response and a new line offset each frame."""
    expected = np.clip(mean * pattern, 0, FULL_WELL)
    shot = rng.poisson(expected).astype("f4")
    read = rng.standard_normal(mean.shape, dtype="f4") * np.float32(3.4 + 2.8 / gain)
    rows = rng.standard_normal((len(mean), 1), dtype="f4") * 0.53
    return np.minimum(shot, FULL_WELL) + read + rows + band


def develop(data, scale):
    cv = opencv()
    adc = np.rint(np.clip(data * (CEILING / scale), 0, CEILING)).astype("u2")
    rgb = cv.cvtColor(adc, cv.COLOR_BayerRGGB2BGR_EA)
    return PRINT[rgb * 4]


class Sensor:
    def __init__(self, h=HEIGHT, w=WIDTH):
        rng = np.random.default_rng(SEED)
        self.fixed = 1.0 + rng.standard_normal((h, w), dtype="f4") * 0.0034
        self.columns = rng.standard_normal((1, w), dtype="f4") * 0.48
        y, x = np.mgrid[-1 : 1 : complex(h), -1 : 1 : complex(w)].astype("f4")
        self.shading = 1.0 - 0.094 * (0.59 * x * x + 0.41 * y * y) ** 1.45

    def read(self, light, ev, frame):
        gain = gain_from_ev(ev)
        scale = FULL_WELL / gain
        signal = mosaic(light) * self.shading * scale
        rng = np.random.default_rng([SEED, frame])
        sample = collect(signal, gain, rng, self.fixed, self.columns)
        clean = develop(signal, scale)
        noisy = develop(sample, scale)
        noise = sample - signal
        return (
            noisy,
            clean,
            [
                gain,
                float(np.sqrt(np.mean(noise**2))),
                float((sample >= scale).mean()),
                float(np.std(noisy.astype("f4") - clean)),
            ],
        )


def latent(frame):
    cv = opencv()
    # Approximate irradiance from final values. This stage has no access to unclipped RAW data.
    linear = LINEAR[frame]
    sm = cv.resize(linear, (WIDTH // 4, HEIGHT // 4), interpolation=cv.INTER_AREA)
    hot = np.maximum((sm - 0.64) * 2.78, 0.0) ** 2
    # Broad angular scatter and a tightly confined warm halo around the strongest reflections.
    halo = cv.GaussianBlur(hot, (0, 0), 3.4) * np.array([0.052, 0.077, 0.129], "f4")
    diffuse = cv.GaussianBlur(hot, (0, 0), 18.0) * 0.11
    return linear + cv.resize(halo + diffuse, (WIDTH, HEIGHT), interpolation=cv.INTER_LINEAR)


def colour(irradiance):
    cv = opencv()
    # Controlled channel separation with a cool shadow bias.
    m = np.array([[1.035, -0.022, -0.019], [-0.02, 1.043, -0.016], [-0.031, -0.042, 1.093]], "f4")
    value = cv.transform(irradiance, m)
    value += np.array([0.0045, 0.0018, 0.0004], "f4")
    knee = np.maximum(value - 0.76, 0.0)
    value -= knee * knee / (knee + 0.27)
    return np.maximum(0.0, value)


def save(path, frame):
    cv = opencv()
    if not cv.imwrite(str(path), frame, [cv.IMWRITE_PNG_COMPRESSION, 0]):
        raise IOError(path)


def sources(src, d, follow):
    cv = opencv()
    drive = register(src)
    raw = []
    # Wait for the next numbered plate rather than reading an unfinished PNG.
    for f, position in enumerate(drive, 1):
        if follow:
            flag = (d / f"Scan/Scan-{f + 1:04}.png") if f < COUNT else (d / "Scan.json")
            start = time.monotonic()
            while not flag.is_file():
                if time.monotonic() - start > 150:
                    raise TimeoutError(flag)
                time.sleep(0.35)
        frame = cv.imread(str(d / f"Scan/Scan-{f:04}.png"), cv.IMREAD_REDUCED_COLOR_4)
        if frame is None:
            raise OSError(f)
        raw.append(measure(frame, position))
        if f >= 2:
            k = f - 2
            yield k + 1, drive[k], 0.62 * raw[k] + 0.19 * (raw[max(0, k - 1)] + raw[k + 1])
    yield COUNT, drive[-1], 0.62 * raw[-1] + 0.19 * (raw[-2] + raw[-1])


def process(src, d, review=(), follow=False):
    cv = opencv()
    cv.setNumThreads(1)
    sensor = Sensor()
    worker = threading.local()
    root = d / "Preview" if review else d
    for tag in ("Optics", "Output", "Bare"):
        (root / tag).mkdir(exist_ok=True, parents=True)

    def expose(f, ctrl, spots):
        if not hasattr(worker, "lens"):
            worker.lens = Lens()
        lens = worker.lens
        img = cv.imread(str(d / f"Scan/Scan-{f:04}.png"))
        if img.shape != (HEIGHT, WIDTH, 3):
            raise ValueError("Image size")
        ghosts = lens.ghosts(spots, ctrl[2])
        scene = latent(img)
        output, clean, metrics = sensor.read(colour(scene + ghosts), ctrl[3], f)
        save(root / f"Output/Output-{f:04}.png", output)
        save(root / f"Optics/Optics-{f:04}.png", clean)
        if review or 1 <= f <= 96:
            bare = develop(mosaic(colour(scene)) * sensor.shading, 1.0)
            save(root / f"Bare/Bare-{f:04}.png", bare)
        item = [
            f,
            *metrics,
            float(ghosts.max()),
            float(ghosts.mean()),
            *spots[0].tolist(),
            ctrl[2],
            ctrl[3],
        ]
        if review or f % 48 == 0:
            print("Sensor", *np.round(item, 4), flush=True)
        return item

    jobs = []
    lights = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        for f, ctrl, spots in sources(src, d, follow):
            lights.append(spots)
            if not review or f in review:
                if len(jobs) >= 6:
                    jobs[-6].result()
                jobs.append(pool.submit(expose, f, ctrl, spots))
    stats = [job.result() for job in jobs]
    lens = Lens()
    record = dict(
        seed=SEED,
        photosites="RGGB",
        bits=14,
        full_well=FULL_WELL,
        paths=PATHS,
        far_paths=lens.far.tolist(),
        near_paths=lens.close.tolist(),
        lights=np.array(lights).tolist(),
        columns=[
            "frame",
            "gain",
            "rms_electrons",
            "clip_fraction",
            "noise_dn",
            "peak_ghost",
            "mean_ghost",
            "sun_x",
            "sun_y",
            "sun_strength",
            "near",
            "ev",
        ],
        values=stats,
    )
    (root / "Sensor.json").write_text(json.dumps(record, indent=1))


if __name__ == "__main__":
    follow = sys.argv[3:] == ["--follow"]
    process(
        Path(sys.argv[1]), Path(sys.argv[2]), () if follow else list(map(int, sys.argv[3:])), follow
    )
