# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Bridge FLIP density and incidence records to a Blender volume sequence and wet material maps."""

import json
import os
import struct
import sys
import zlib
from pathlib import Path

import numpy as np

if os.name == "nt" and "FOLKEX_VDB_BIN" in os.environ:
    dll = os.add_dll_directory(os.environ["FOLKEX_VDB_BIN"])

DT = 1 / 24
SCALE = 2 if __name__ == "__main__" and "--fine" in sys.argv[4:] else 1
DX = 0.20 / SCALE
O = np.array([48.0, 119.2, -3.2], dtype="f4")
NZ, NY, NX = 40 * SCALE, 192 * SCALE, 160 * SCALE
SLOTS = 24576


def clamp(x):
    return np.clip(x, 0.0, 1.0)


def smooth(x):
    x = clamp(x)
    return x * x * (3.0 - 2.0 * x)


def mono(path, unit):
    """Linear scalar texture, first simulation row at V=0. Exclude metadata."""

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))

    h, w = unit.shape
    rows = np.zeros((h, w + 1), dtype="u1")
    rows[:, 1:] = np.rint(255 * clamp(unit[::-1])).astype("u1")
    header = struct.pack(">IIBBBBB", w, h, 8, 0, 0, 0, 0)
    raw = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", header)
        + chunk(b"IDAT", zlib.compress(rows, 2))
        + chunk(b"IEND", b"")
    )
    with path.open("xb") as file:
        file.write(raw)


def blur(a, axes, strength=0.2):
    for ax in axes:
        a = a * (1.0 - 2 * strength) + strength * (np.roll(a, 1, axis=ax) + np.roll(a, -1, axis=ax))
    return a


def waves(bands):
    """The same five original vertical shape bases on the near-field vertices."""
    x, y = np.meshgrid(
        np.linspace(-200.0, 200.0, 251, dtype="f4"), np.linspace(-150.0, 2450.0, 1301, dtype="f4")
    )
    for i, (a, b, length, height) in enumerate(bands[:5]):
        k = 2 * np.pi / length
        u = np.clip((5.0 - length * 0.25) / (0.53 * length), 0, 1)
        height *= 0.94 * (1 - u * u * (3 - 2 * u))
        phase = (k / np.hypot(a, b) * (a * x - b * y) + 2.456 * i).astype("f4")
        yield np.sqrt(9.81 * k), np.sin(phase) * height, -np.cos(phase) * height


def base_sample(x, y):
    col = (x + 200.0) / 1.6
    row = (y + 150.0) * 0.5
    j, i = row.astype(int), col.astype(int)
    u, v = (col - i).astype("f4"), (row - j).astype("f4")

    def get(a):
        return (1 - v) * ((1 - u) * a[j, i] + u * a[j, i + 1]) + v * (
            (1 - u) * a[j + 1, i] + u * a[j + 1, i + 1]
        )

    return get


def nearest(pos):
    p = np.clip(((pos - O) / DX).astype("i4"), [0, 0, 0], [NX - 1, NY - 1, NZ - 1])
    return tuple(p.T[::-1])


class Splash:
    def __init__(self):
        self.rng = np.random.default_rng(443)
        self.xyz = np.zeros((SLOTS, 3), dtype="f4")
        self.vel = np.zeros_like(self.xyz)
        self.remaining = np.zeros(SLOTS, dtype="f4")
        self.aero = np.zeros((SLOTS, 1), dtype="f4")
        self.xyz[:, 2] = -30.0

    def advance(self, impacts, mask, water, wind, hits):
        # The visual parcel layer receives momentum from the resolved contacts.
        # It never adds mass or momentum back to the grid.
        self.landings = []
        rng = self.rng
        idx = np.flatnonzero(self.remaining > 0)
        dt = DT * 0.5
        for _ in range(2):
            vel = self.vel[idx]
            vel[:, 2] -= 9.81 * dt
            vel += (wind - vel) * (1.0 - np.exp(-self.aero[idx] * dt))
            p = self.xyz[idx] + dt * vel
            cells = nearest(p)
            land = mask[cells] > 0
            if SCALE == 2:
                self.landings.append(p[mask[cells] == 2].copy())
            np.add.at(hits, tuple(k[land] for k in cells), 0.72)
            drop = land | (water[cells] > 0.51) | (p[:, 2] < -0.8) | (p[:, 2] > 4.57)
            self.remaining[idx] -= dt
            drop |= self.remaining[idx] <= 0
            self.remaining[idx[drop]] = 0.0
            self.xyz[idx[drop], 2] = -30.0
            self.xyz[idx[~drop]] = p[~drop]
            self.vel[idx[~drop]] = vel[~drop]
            idx = idx[~drop]
        positions = impacts[:, :3] * DX + O
        z = positions[:, 2]
        iy, ix = impacts[:, 1].astype(int), impacts[:, 0].astype(int)
        reach = np.minimum((impacts[:, 2] + 2.6 * SCALE).astype(int), NZ - 1)
        # Favor impacts with an escape path into air above the collision.
        speed = impacts[:, 3]
        eligible = (water[reach, iy, ix] < 0.37) & (z > -0.23) & (speed > 0.62)
        cut = 20 * SCALE
        eligible &= (ix >= cut) & (ix < NX - cut) & (iy >= cut) & (iy < NY - cut)
        ids = np.flatnonzero(eligible)
        rate = np.minimum(8.0, 0.32 * (speed[ids] - 0.5) ** 1.7)
        copies = np.floor(rate / (SCALE**3) + rng.random(len(ids))).astype(int)
        chosen = np.repeat(ids, copies)
        free = np.flatnonzero(self.remaining <= 0)
        if len(chosen) > len(free):
            chosen = rng.choice(chosen, len(free), replace=False)
        if not len(chosen):
            return len(ids), 0, len(idx)
        n = len(chosen)
        normal = impacts[chosen, 4:7]
        start = (
            positions[chosen]
            + normal * rng.uniform(0.02, 0.125, (n, 1))
            + rng.normal(0.0, 0.056, (n, 3))
        )
        launch = np.minimum(7.4, 0.65 + speed[chosen, None] * 0.96 + impacts[chosen, 7:8] * 0.24)
        vel = (normal * np.array([0.73, 0.73, 0.24]) + rng.normal(0.0, 0.29, (n, 3))) * launch
        vel[:, 2] += launch[:, 0] * rng.uniform(0.54, 1.17, n)
        safe = (mask[nearest(start)] == 0) & (start[:, 2] > -0.77)
        free = free[: safe.sum()]
        self.xyz[free] = start[safe]
        self.vel[free] = vel[safe]
        self.aero[free, 0] = rng.uniform(0.41, 2.65, len(free))
        self.remaining[free] = rng.uniform(0.45, 1.36, len(free))
        return len(ids), len(free), int((self.remaining > 0).sum())


def retain(wet, decay, pores, density, deposit, rock):
    """Deposit, drain down the surface band and dry with spatially variable retention."""
    source = clamp(density * 0.62 + clamp(deposit) * 0.86)
    spread = source.copy()
    for axis in (0, 1, 2):
        for direction in (-1, 1):
            np.maximum(spread, np.roll(source, direction, axis), out=spread)
    source = spread
    wet = wet * decay
    wet[:-1] = np.maximum(wet[:-1], wet[1:] * (0.91 + 0.058 * pores))
    wet += source * (1.0 - wet)
    wet[rock > 0.65 / SCALE] = 0.0
    return wet


def bake(home, root, out, frames=480):
    import openvdb as vdb

    if not 1 <= frames <= 480:
        raise ValueError("Expected 1 to 480 frames")
    metadata = json.loads((root / "FLIP/Pressure.json").read_text())
    if metadata["frames"] < frames or metadata["dx"] != DX:
        raise ValueError("Unregistered FLIP data")
    bank = np.load(root / "Bank.npz")
    mask = bank["mask"]
    rock = bank["rock_sdf"]
    spectrum = json.loads((home / "build/Cinema/film.json").read_text())["bands"]
    waveset = list(waves(spectrum))
    ids = np.load(root / "Beach.npz")["index"][16:1317, 32:283]
    surf = np.memmap(
        root / "Surf.mdd", mode="r", dtype=">f4", offset=1928, shape=(480, int(ids.max()) + 1, 3)
    )
    wind = np.load(home / "build/weather/wind.npy")[0, 27, 49, :3].astype("f4")
    x, y = np.meshgrid(
        (np.arange(NX, dtype="f4") + 0.5) * DX + O[0], (np.arange(NY, dtype="f4") + 0.5) * DX + O[1]
    )
    z = ((np.arange(NZ, dtype="f4") + 0.5) * DX + O[2])[:, None, None]
    sample = base_sample(x, y)
    border = np.minimum.reduce([x - O[0], y - O[1], O[0] + NX * DX - x, O[1] + NY * DX - y])
    blend = smooth((border - 5.0) / 3.25)
    dip = smooth((4.45 - border) / 2.9) * 2.48
    edge = smooth((border - 1.0) / 4.0)
    for name in ("Liquid", "White", "Film", "Tide"):
        (out / name).mkdir(parents=True, exist_ok=False)
    if SCALE == 2:
        (out / "Landings").mkdir()
    splash = Splash()
    wet = np.zeros(mask.shape, dtype="f4")
    tide = np.full(ids.shape, -1.45, dtype="f4")
    froth = np.zeros((NY, NX), dtype="f4")
    # Small variation in retention breaks the edges of the draining water film.
    pores = np.random.default_rng(91).random((NY, NX), dtype="f4")
    decay = np.exp(-DT / (1.8 + pores * 4.8))
    stats = []
    with (out / "Impact.mdd").open("xb") as mdd:
        mdd.write(struct.pack(">ii", frames, SLOTS))
        mdd.write((np.arange(frames) * DT).astype(">f4").tobytes())
        for k in range(frames):
            frame = k + 1
            a = np.load(root / "FLIP" / f"Liquid-{frame:04}.npy").astype("f4") / 128.0
            contacts = np.load(root / "FLIP" / f"Contact-{frame:04}.npy")
            if a.shape != mask.shape or contacts.ndim != 2 or contacts.shape[1] != 8:
                raise ValueError("Invalid density or impacts")
            old = surf[k, :, 2][ids].astype("f4")
            for omega, a1, a2 in waveset:
                old += a1 * np.cos(k * omega * DT) + a2 * np.sin(k * omega * DT)
            # Broader shores retain a descending high-water mark from the animated surface.
            tide = np.maximum(tide - 0.0038, old)
            mono(out / "Tide" / f"Tide-{frame:04}.png", (tide + 2.0) * 0.25)
            target = sample(old) - dip
            foam = sample(surf[k, :, 1][ids].astype("f4"))
            # Surface raster and contact volume. Extend through one solid voxel at interfaces.
            density = blur(a, (0, 1, 2), 0.192)
            deposit = np.zeros_like(density)
            impact_cells = tuple(contacts[:, :3].astype("i4").T[::-1])
            np.add.at(deposit, impact_cells, np.minimum(1.0, contacts[:, 3] * 0.38))
            selected, emitted, alive = splash.advance(contacts, mask, density, wind, deposit)
            mdd.write(splash.xyz.astype(">f4").tobytes())
            if SCALE == 2:
                np.save(out / "Landings" / f"Fall-{frame:04}.npy", np.concatenate(splash.landings))
            wet = retain(wet, decay, pores, density, deposit, rock)
            # Retain the registered film atlas size and trilinear shader interface.
            film = wet if SCALE == 1 else wet.reshape(40, 2, 192, 2, 160, 2).mean((1, 3, 5))
            mono(
                out / "Film" / f"Film-{frame:04}.png",
                blur(film, (0, 1, 2), 0.15).reshape(40 * 192, 160),
            )
            collision = clamp(deposit.sum(0))
            froth = clamp(
                0.955 * (0.95 * froth + 0.05 * np.roll(froth, 1, 1))
                + 0.84 * blur(collision, (1, 0, 1, 0), 0.245)
            )
            # A height envelope is used only for the air fraction mask and diagnostics.
            top = np.max(np.where(density > 0.38, z, -3.2), axis=0)
            hy, hx = np.gradient(top, DX)
            breaking = smooth((np.hypot(hy, hx) - 0.32) / 0.91) * smooth((top + 0.38) / 0.85)
            seafoam = np.maximum(foam * 0.74, clamp(0.76 * froth + 0.8 * breaking))
            mono(out / "White" / f"White-{frame:04}.png", foam * (1 - blend) + seafoam * blend)
            inside = mask > 0
            density[inside] = np.minimum(1.0, density[inside] * 2.8)
            body = density * blend + clamp(0.5 + (target - z) / DX) * (1.0 - blend)
            body[:, 0] = body[:, -1] = body[:, :, 0] = body[:, :, -1] = 0.0
            body[body < 0.045] = 0
            body = np.minimum(body, 1.0)
            grid = vdb.FloatGrid()
            grid.transform = vdb.createLinearTransform(voxelSize=DX)
            grid.name = "density"
            grid.saveFloatAsHalf = True
            grid.copyFromArray(np.ascontiguousarray(body.T, dtype="f4"))
            vdb.write(str(out / "Liquid" / f"Liquid-{frame:04}.vdb"), grid)
            # Count vertical columns containing two separated resolved layers.
            surfacing = (body > 0.45) & (mask == 0)
            starts = (~surfacing[:-1]) & surfacing[1:]
            stacked = (
                (starts.sum(axis=0) >= 2) & (blend > 0.99) & (~inside[17 * SCALE : -1].any(axis=0))
            )
            wet_cells = (np.abs(rock) < 0.16) & (z > 0.11) & (wet > 0.45) & (edge > 0.99)
            row = [frame, int(selected), emitted, alive, int(wet_cells.sum()), int(stacked.sum())]
            stats.append(row)
            if frame == 1 or frame % 24 == 0:
                print(row, flush=True)
    (out / "Shore.json").write_text(
        json.dumps(
            dict(
                frames=frames,
                wind=wind.tolist(),
                columns=[
                    "frame",
                    "exposed_contacts",
                    "emitted",
                    "active",
                    "wet_band_voxels",
                    "split_columns",
                ],
                values=stats,
                dx=DX,
                slots=SLOTS,
            )
        )
    )
    print("Complete", len(stats), flush=True)


if __name__ == "__main__":
    bake(Path(__file__).resolve().parents[2], Path(sys.argv[1]), Path(sys.argv[2]), int(sys.argv[3]))
