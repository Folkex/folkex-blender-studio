# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Advect secondary air parcels in a fine North Passage FLIP cache."""

import json
import struct
import sys
import time
from pathlib import Path

import numpy as np

DT = 1 / 24
CELL = 0.1
ORIGIN = np.array([55.0, 126.2, -2.4], dtype="f4")
ROI = (slice(8, 68), slice(70, 310), slice(70, 250))
SHAPE = (60, 240, 180)
SLOTS = 32768


def mdd_header(fp, frames, points):
    fp.write(struct.pack(">ii", frames, points))
    fp.write((np.arange(frames) * DT).astype(">f4").tobytes())


def sample(a, p):
    """Trilinear samples of a scalar ZYX array or a vector ZYXC array at cell-centred XYZ indices."""
    q = np.clip(p, 0.0, np.asarray(a.shape[:3][::-1], dtype="f4") - 1.0001)
    j = q.astype("i4")
    f = q - j
    if a.ndim == 4:
        f = f[..., None]
    x, y, z = j.T
    u, v, w = (f[:, k] for k in range(3))

    def layer(k):
        return (a[k, y, x] * (1 - u) + a[k, y, x + 1] * u) * (1 - v) + (
            a[k, y + 1, x] * (1 - u) + a[k, y + 1, x + 1] * u
        ) * v

    return layer(z) * (1 - w) + layer(z + 1) * w


def rise(radius):
    # Terminal speed is capped to represent a contaminated, deformable interface.
    return np.minimum(0.29, np.sqrt(8 * 9.81 * radius / (3 * 0.92)) * 0.76)


def inside(p, shape=SHAPE):
    return np.all((p > 1) & (p < np.array(shape[::-1]) - 2), axis=1)


def crest(density, flow, solid):
    """Locate the fast moving top layer and seed below its plunging face."""
    y, x = np.indices(density.shape[1:])
    z = density.shape[0] - 1 - np.argmax(density[::-1] > 72, axis=0)
    dx, dy = np.gradient(z.astype("f4"))
    d = np.hypot(dx, dy)
    vx, vy, vz = np.moveaxis(flow[z, y, x], -1, 0)
    speed = np.hypot(vx, vy)
    energy = np.maximum(0.0, -vz - 0.24) + np.minimum(2.0, d) * np.maximum(0.0, speed - 0.83) * 0.37
    ok = (
        (energy > 0.24)
        & (z > 19)
        & (z < density.shape[0] - 4)
        & (density[z - 2, y, x] > 85)
        & (~solid[z - 2, y, x])
    )
    return np.column_stack([x[ok], y[ok], z[ok] - 2]), energy[ok]


class Air:
    def __init__(self, capacity=SLOTS):
        self.rng = np.random.default_rng(317)
        self.p = np.zeros((capacity, 3), dtype="f4")
        self.r = np.zeros(capacity, dtype="f4")
        self.life = np.zeros(capacity, dtype="f4")
        self.drift = np.zeros_like(self.p)
        self.phase = self.rng.uniform(0, 6.28, capacity)
        self.count = 0

    def advance(self, water, flow, solid, on_exit=None):
        self.count += 1
        rng = self.rng
        old = np.flatnonzero(self.life > 0)
        # Substep in the projected, centred fluid field. Add buoyant slip and a weak lateral wobble.
        for j in range(3):
            if not len(old):
                break
            dt = DT / 3.0
            carrier = sample(flow, self.p[old])
            phase = (self.count + j / 3) * DT * 15 + self.phase[old]
            self.drift[old] = 0.29 * self.drift[old] + 0.71 * carrier
            slip = np.column_stack((0.039 * np.sin(phase), 0.033 * np.cos(phase), rise(self.r[old])))
            self.p[old] += (self.drift[old] + slip) * (dt / CELL)
            self.life[old] -= dt
            self.r[old] *= np.exp(-0.112 * dt)
            pos = self.p[old]
            alive = (
                inside(pos, water.shape)
                & (sample(water, pos) > 77.0)
                & (sample(solid, pos) < 0.2)
                & (self.life[old] > 0)
            )
            if on_exit is not None:
                dead = old[~alive]
                if len(dead):
                    xyz = self.p[dead]
                    dry = inside(xyz, water.shape) & (self.life[dead] > 0)
                    dry &= (sample(water, xyz) <= 77.0) & (sample(solid, xyz) < 0.12)
                    ids = dead[dry]
                    if len(ids):
                        on_exit(
                            j, ids, ORIGIN + (self.p[ids] + 0.5) * CELL, self.r[ids], self.drift[ids]
                        )
            self.life[old[~alive]] = 0.0
            old = old[alive]
        candidates, charge = crest(water, flow, solid)
        spares = np.flatnonzero(self.life <= 0)
        launches = min(len(spares), int(min(2030, charge.sum() * 0.18)))
        n = 0
        if launches:
            ids = rng.choice(len(charge), size=launches, p=charge / charge.sum())
            pos = candidates[ids] + rng.normal(0.0, 0.53, (launches, 3))
            pos[:, 2] -= rng.exponential(1.0, launches) * np.minimum(2.0, charge[ids])
            safe = inside(pos, water.shape) & (sample(water, pos) > 88.0) & (sample(solid, pos) < 0.11)
            pos = pos[safe]
            n = len(pos)
            i = spares[:n]
            self.p[i] = pos
            self.r[i] = np.clip(rng.lognormal(-6.06, 0.59, n), 0.00068, 0.0082)
            self.life[i] = rng.uniform(0.56, 3.65, n)
            self.drift[i] = sample(flow, pos)
        i = np.flatnonzero(self.life > 0)
        wire = np.zeros((2 * len(self.life), 3), dtype="f4")
        wire[: len(self.life), 2] = -30
        wire[i] = ORIGIN + (self.p[i] + 0.5) * CELL
        size = self.r[i] * np.minimum(1.0, self.life[i] / 0.135)
        wire[i + len(self.life)] = np.column_stack((size, size, size * (1.0 - 0.21 * size / 0.0082)))
        return wire, n, len(i)


def ready(path):
    deadline = time.monotonic() + 300
    while not path.is_file():
        if time.monotonic() > deadline:
            raise TimeoutError(path)
        time.sleep(0.5)


def bake(root, follow=False):
    cfg = (
        {"dx": 0.1, "grid_xyz": [320, 384, 80], "frames": 480}
        if follow
        else json.loads((root / "FLIP" / "Pressure.json").read_text())
    )
    if cfg["dx"] != CELL or cfg["grid_xyz"] != [320, 384, 80]:
        raise ValueError("Expected the fine bank")
    solid = np.load(root / "Bank.npz", allow_pickle=False)["mask"][ROI] > 0
    air = Air()
    rows = []
    with (root / "Air.mdd").open("xb") as fp:
        mdd_header(fp, cfg["frames"], 2 * SLOTS)
        for k in range(1, cfg["frames"] + 1):
            if follow:
                ready(root / "FLIP" / (f"Liquid-{k + 1:04}.npy" if k < 480 else "Pressure.json"))
            water = np.load(root / "FLIP" / f"Liquid-{k:04}.npy", mmap_mode="r")[ROI].copy()
            field = np.load(root / "FLIP" / f"Current-{k:04}.npy")
            if field.shape != (3, *SHAPE) or field.dtype != np.int8 or water.shape != SHAPE:
                raise ValueError("Check field registration")
            flow = np.moveaxis(field, 0, -1).astype("f4") * 0.1
            data, n, alive = air.advance(water, flow, solid)
            if not np.isfinite(data).all():
                raise ArithmeticError("Invalid parcel data")
            fp.write(data.astype(">f4").tobytes())
            rows.append([k, n, alive])
            if k % 24 == 1:
                print(rows[-1], flush=True)
    (root / "Air.json").write_text(
        json.dumps(dict(columns=["frame", "births", "live"], slots=SLOTS, values=rows))
    )
    print("Complete", len(rows), sum(a[1] for a in rows))


if __name__ == "__main__":
    bake(Path(sys.argv[1]), "--follow" in sys.argv[2:])
