# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Develop North Passage camera plates. Keep the clean HDR and registered effects separate."""

import argparse
import hashlib
import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dual_exposure import Dual, archive, decode, demosaic, source, write
from film_print import negative, pq, print16
from film_sensor import latent
from internal_light import Lens, register
from lens_climate import breathe, disk
from lens_optics import HEIGHT, MIDDLE, WIDTH, opencv
from lens_spray import COUNT
from row_scan import adjacent, expose, grid, row_times


def clock_maps(src, first, last):
    """Reuse the locked exposure scan, including frames outside a selected range."""
    cv = opencv()
    path = src / "Readout/Final/Previous-After.mp4"
    check = json.loads((src / "Dewpoint/Final/Checks.json").read_text())["videos"]["After"]
    if hashlib.sha256(path.read_bytes()).hexdigest() != check["sha256"]:
        raise ValueError("Wrong timing source")
    v = cv.VideoCapture(str(path))
    xy = grid(WIDTH // 2, HEIGHT // 2)
    full = grid(WIDTH, HEIGHT)
    dt = row_times(HEIGHT // 2)
    estimator = cv.DISOpticalFlow_create(cv.DISOPTICAL_FLOW_PRESET_FAST)
    estimator.setFinestScale(0)
    estimator.setVariationalRefinementIterations(2)
    hold = np.zeros_like(xy)

    def read():
        ok, frame = v.read()
        if not ok:
            raise OSError("Missing timing frame")
        return cv.cvtColor(
            cv.resize(frame, (WIDTH // 2, HEIGHT // 2), interpolation=cv.INTER_AREA), cv.COLOR_BGR2GRAY
        )

    try:
        start = max(1, first - 1)
        for _ in range(start - 1):
            if not v.grab():
                raise OSError("Camera registration")
        a, back = read(), hold
        for n in range(start, last + 1):
            if n < COUNT:
                b = read()
                forward, reverse = adjacent(a, b, estimator, xy)
                a = b
            else:
                forward = reverse = (hold, 0.0)
            if n >= first:
                coords, _ = expose(full, back, forward[0], full, dt)
                yield n, coords
            back = reverse[0]
    finally:
        v.release()


def align(xy, zoom, optics):
    p = (xy - MIDDLE.astype("f4")) / np.float32(zoom)
    r = (p**2).sum(axis=2) / np.float32(MIDDLE @ MIDDLE)
    return MIDDLE.astype("f4") + p * (1.0 - optics * (0.009 * r + 0.002 * r**2))[:, :, None]


def read(path, channels=3):
    cv = opencv()
    a = cv.imread(str(path), -1)
    if a is None or a.dtype != np.uint8 or a.shape != (HEIGHT, WIDTH, channels):
        raise ValueError(f"Check plate {path.name}")
    return a


def composite(src, frame, xy, ctrl, lens, lights, code, optics):
    """Transfer the film change through existing SDR effects in display space only."""
    cv = opencv()
    near, _, zoom, radius = ctrl[8:12]
    dry = "Prism" if frame <= 36 else "Littoral"
    old = read(src / dry / f"Frames/clean-{frame:04}.png")
    scan = read(src / f"Readout/Scan/Scan-{frame:04}.png")
    cover = read(src / f"Slipstream/Cover/Drops-{frame:04}.png", 4)
    fog = read(src / f"Dewpoint/Veil/Veil-{frame:04}.png", 4)
    clear = (1.0 - breathe(cover[:, :, 3], zoom) / np.float32(255)) * (
        1.0 - fog[:, :, 3] / np.float32(255)
    )
    clear = cv.remap(clear, xy, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)
    ghost = lens.ghosts(lights, near)
    # Recompute optical scatter and path ghosts without baking in the previous sensor noise.
    plate = (latent(scan) + ghost) ** (1.0 / 2.2)
    delta = code - old.astype("f4") / 255
    # Match the optical bandwidth of the prior scan. Direct subtraction would
    # introduce Bayer false colour and sharp double edges in defocused trees.
    delta = cv.GaussianBlur(delta, (0, 0), 2.15)
    if radius >= 0.51:
        delta = cv.filter2D(delta, -1, disk(radius))
    diff = cv.remap(
        delta, align(xy, zoom, optics), None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE
    )
    # Retain the foreground in front of the registered film. Weak transmission at the
    # sun or in mist prevents a display-space difference from punching through fog.
    strength = cv.GaussianBlur(np.minimum(1.0, 0.30 + 3.1 * (1 - plate.mean(axis=2))), (0, 0), 2)
    trans = np.clip(strength * clear, 0.0, 1.0)
    combined = plate + np.clip(diff, -0.19, 0.19) * trans[:, :, None]
    # A mild print contrast adjustment on the full composite ties the overlay to the plate.
    z = np.clip(combined, 0.0, 1.0)
    z += 0.34 * z * (1 - z) * (z - 0.54)
    z *= np.array([0.972, 0.985, 1.0], "f4")
    # Preserve the original high-frequency residual after low-pass transfer.
    original = read(src / f"Readout/Output/Output-{frame:04}.png")
    clean = read(src / f"Readout/Optics/Optics-{frame:04}.png")
    grain = (original.astype("f4") - clean) / 255
    return print16(z + grain * 0.80)


def process(d, first, last, follow):
    src = d.parent
    cv = opencv()
    cv.setNumThreads(3)
    cam = register(src)
    lights = json.loads((src / "Readout/Sensor.json").read_text())
    focus = json.loads((src / "Dewpoint/Focus.json").read_text())["values"]
    opt = json.loads((src / "prism-film/Report.json").read_text())["settings"]["optics"]
    hashes = json.loads((src / "Prism/Plates.json").read_text())
    if not 1 <= first <= last <= COUNT or len(lights["lights"]) != COUNT:
        raise ValueError("Check requested range and camera ledger")
    for tag in ("Mosaic", "Merged", "Film", "Long", "Short", "Output", "PQ", "Metrics"):
        (d / tag).mkdir(exist_ok=True, parents=True)
    lens = Lens()
    device = Dual(HEIGHT, WIDTH)
    for f, xy in clock_maps(src, first, last):
        dry = "Prism" if f <= 36 else "Littoral"
        key = f"Frames/clean-{f:04}.png"
        reference = hashlib.sha256((src / dry / key).read_bytes()).hexdigest()
        if f > 36 and reference != hashes[key]:
            raise ValueError(f"Reference changed at {f}")
        path = d / f"Linear/clean-{f:04}.exr"
        if follow:
            start = time.monotonic()
            while not path.is_file() or (
                f < last and not (d / f"Linear/clean-{f + 1:04}.exr").is_file()
            ):
                if time.monotonic() - start > 300:
                    raise TimeoutError(f)
                time.sleep(1)
            time.sleep(1)
        light = source(path)
        ev = float(cam[f - 1][3])
        hdr, a, b, stats = device.read(light, f, ev)
        archive(d / f"Mosaic/Mosaic-{f:04}.npz", a, b, ev)
        write(d / f"Merged/Merged-{f:04}.exr", hdr)
        film = negative(hdr * 2.0**ev)
        write(d / f"Film/Film-{f:04}.png", print16(film))
        write(d / f"PQ/PQ-{f:04}.png", pq(hdr * 2.0**ev))
        for name, raw in (("Long", a), ("Short", b)):
            write(d / name / f"{name}-{f:04}.png", print16(negative(demosaic(decode(raw)))))
        spots = np.array(lights["lights"][f - 1])
        result = composite(src, f, xy, focus[f - 1], lens, spots, film, opt)
        write(d / f"Output/Output-{f:04}.png", result)
        stats["reference"] = reference
        stats["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
        with (d / f"Metrics/Frame-{f:04}.json").open("x", encoding="utf-8") as out:
            json.dump(stats, out, indent=2)
        print("Captured", f, stats["recovered"], stats["both_over"], flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--first", type=int, default=1)
    parser.add_argument("--last", type=int, default=COUNT)
    parser.add_argument("--follow", action="store_true")
    args = parser.parse_args()
    process(args.folder, args.first, args.last, args.follow)
