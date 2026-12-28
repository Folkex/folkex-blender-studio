# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Read the two floating WebGL targets and recompute temporal depth from unencoded images."""

import argparse
import hashlib
import json
import sys
import time
import zlib
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from dual_exposure import check, source
from lens_optics import HEIGHT, WIDTH, opencv
from row_scan import grid

SAMPLE = (672, 378)


def transport(img, cloud, offset, xy):
    """Apply refracted water rays, optical transmission and in-scattering in linear units."""
    check(img)
    cv = opencv()
    if (
        cloud.shape != (*img.shape[:2], 4)
        or offset.shape != xy.shape
        or offset.shape != (*img.shape[:2], 2)
    ):
        raise ValueError("Mismatched ray fields")
    trans = cloud[:, :, 3:4]
    if (
        not np.isfinite(cloud).all()
        or not np.isfinite(offset).all()
        or trans.min() < 0
        or trans.max() > 1
    ):
        raise ValueError("Invalid volume sample")
    moved = cv.remap(img, xy + offset, None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE)
    return np.maximum(moved * trans + cloud[:, :, 2::-1], 0.0)


def scene(d, i, xy, follow=False):
    if not 1 <= i <= 480:
        raise ValueError("Unregistered time")
    origin = d / "Water" if i <= 36 else d.parent / "Latitude/Linear"
    image = origin / f"clean-{i:04}.exr"
    fields = d / f"Weather/Field-{i:04}.z"
    if follow:
        start = time.monotonic()
        while not (fields.is_file() and image.is_file()):
            if time.monotonic() - start > 300:
                raise TimeoutError(i)
            time.sleep(0.8)
    if i > 36:
        record = json.loads((d.parent / f"Latitude/Metrics/Frame-{i:04}.json").read_text())
        if record["sha256"] != hashlib.sha256(image.read_bytes()).hexdigest():
            raise ValueError("Changed linear tail")
    data = zlib.decompress(fields.read_bytes())
    cloud, drift = np.frombuffer(data, dtype="<f2").reshape(2, HEIGHT, WIDTH, 4)[:, ::-1].astype("f4")
    if not np.all(drift[:, :, 3] == 1) or not np.all(drift[:, :, 2] > 0):
        raise ValueError("Invalid ray length or incomplete target")
    light = source(image)
    cloudy = transport(light, cloud, drift[:, :, :2], xy)
    with np.load(d / f"Exhaust/Ray-{i:04}.npz", allow_pickle=False) as packet:
        rays = packet["rays"]
    return exhaust(cloudy, rays, xy)


def exhaust(light, rays, xy):
    cv = opencv()
    if rays.shape != light.shape or not np.isfinite(rays).all():
        raise ValueError("Missing gas optical field")
    alpha = rays[:, :, 2:3]
    if alpha.min() < 0 or alpha.max() > 1:
        raise ValueError("Invalid exhaust opacity")
    warped = cv.remap(
        light, xy + rays[:, :, :2], None, cv.INTER_LINEAR, borderMode=cv.BORDER_REPLICATE
    )
    source_colour = np.array([238.0, 235.0, 229.0], "f4") ** 2 / 255.0**2
    return warped * (1 - alpha) + source_colour * alpha


def guide(bgr):
    """A bounded RGB guide used exclusively by computer vision. Never used as picture data."""
    compressed = bgr / (0.78 + bgr)
    return np.ascontiguousarray(np.rint(255 * compressed[:, :, ::-1] ** (1 / 2.2)).astype("u1"))


class Guidance:
    def __init__(self, d, count, follow):
        self.d, self.count, self.follow = d, count, follow
        self.i = 0
        self.xy = grid(WIDTH, HEIGHT)

    def read(self, n):
        if self.i == self.count:
            return b""
        if n != SAMPLE[0] * SAMPLE[1] * 3:
            raise ValueError("Unexpected sample request")
        self.i += 1
        cv = opencv()
        lit = scene(self.d, self.i, self.xy, self.follow)
        if self.i == 1 or self.i % 12 == 0:
            print("Guidance", self.i, float(lit.max()), flush=True)
        return guide(cv.resize(lit, SAMPLE, interpolation=cv.INTER_AREA)).tobytes()


def verify_tail(poses):
    """Prove the registered FLIP domain stays behind the lens after the opening."""
    corners = np.array(
        [[x, z, -y, 1.0] for x in (48.0, 80.0) for y in (119.2, 157.6) for z in (-3.2, 4.8)]
    )
    if len(poses) != 480:
        raise ValueError("Require the whole camera path")
    nearest = min(
        float((corners @ np.linalg.inv(np.asarray(row[2]).reshape(4, 4)))[:, 2].min())
        for row in poses[36:]
    )
    if not np.isfinite(nearest) or nearest < 1.0:
        raise ValueError("The FLIP domain may be visible. Re-render the changed flight.")
    return nearest


def depth_pass(folder, dest, home, count=480, follow=False):
    from depth import estimate, locate

    if not 1 <= count <= 480:
        raise ValueError("Choose one to 480 frames")
    verify_tail(json.loads((folder.parent / "low-path.json").read_text()))
    if follow:
        deadline = time.monotonic() + 1500
        while not (folder / "Exhaust/optical.json").is_file():
            if time.monotonic() > deadline:
                raise TimeoutError("Exhaust maps")
            time.sleep(3)
    root, _ = locate(str(home))
    job = dict(
        home=str(root),
        width=WIDTH,
        height=HEIGHT,
        work=SAMPLE,
        timings=[(i, 1) for i in range(count)],
        unit=24,
        linear_output=str(dest),
        size=322,
    )
    dest.mkdir(exist_ok=False)
    record = estimate(job, guidance=Guidance(folder, count, follow))
    (dest / "Windows.json").write_text(json.dumps(record, indent=2))
    return record


class Depth:
    def __init__(self, root):
        meta = json.loads((root / "Windows.json").read_text())
        if tuple(meta["work"]) != SAMPLE:
            raise ValueError("Unexpected depth dimensions")
        self.blocks = meta["blocks"]
        self.planes = np.memmap(
            root / "Disparity.f32", mode="r", dtype="<f4", shape=(meta["frames"], *SAMPLE[::-1])
        )

    def frame(self, i):
        cv = opencv()
        for start, stop, lo, hi in self.blocks:
            if start <= i - 1 < stop:
                z = np.clip((hi - self.planes[i - 1]) / (hi - lo), 0, 1)
                return cv.resize(z, (WIDTH, HEIGHT), interpolation=cv.INTER_LINEAR)
        raise ValueError("No depth window for frame")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("--home", type=Path, required=True)
    p.add_argument("--count", type=int, default=480)
    p.add_argument("--follow", action="store_true")
    a = p.parse_args()
    print(depth_pass(a.folder, a.folder / "Depth", a.home, a.count, a.follow))
