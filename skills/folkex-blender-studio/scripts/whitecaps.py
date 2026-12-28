# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Surface bubble contact, rupture and finite-lifetime foam on a moving FLIP sheet."""

import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from entrainment import DT, ORIGIN, SLOTS, mdd_header, ready, sample

STEP = 0.02
ANCHOR = np.array([52.0, 122.0], "f4")


def uv(xy):
    return (xy - ANCHOR) / STEP - 0.5


def fetch(grid, p):
    a = np.clip(p, 0, np.array(grid.shape[::-1]) - 1.0001)
    x, y = a.astype("i4").T
    u, v = a.T - [x, y]
    return (1 - v) * (grid[y, x] * (1 - u) + grid[y, x + 1] * u) + v * (
        grid[y + 1, x] * (1 - u) + grid[y + 1, x + 1] * u
    )


def interface(z, bed, xy):
    p = uv(xy)
    h = fetch(z, p)
    dx, dy = np.eye(2)
    n = np.column_stack(
        [
            fetch(z, p - dx) - fetch(z, p + dx),
            fetch(z, p - dy) - fetch(z, p + dy),
            np.full(len(p), 2 * STEP),
        ]
    )
    n /= np.linalg.norm(n, axis=1)[:, None]
    x, y = xy.T
    ok = (
        (x > 55.15)
        & (x < 72.85)
        & (y > 126.35)
        & (y < 149.94)
        & (h > -2.35)
        & (h < 3.48)
        & (n[:, 2] > 0.55)
        & (h > fetch(bed, p) + 0.045)
    )
    return h, n, ok


def envelope(age, lifetime):
    """Age from rupture, in seconds. The spreading front rises before it drains."""
    u = np.clip(age / lifetime, 0.0, 1.0)
    k = np.clip(age / 0.09, 0.0, 1.0)
    return k * k * (3.0 - 2.0 * k) * (1.0 - u) ** 1.35


def deposit(size, xy, mass):
    # Retain fractional centre motion. Interior-only deposits, including collocated bubbles.
    p = uv(xy)
    x, y = p.astype("i4").T
    u, v = p.T - [x, y]
    grid = np.zeros(size, "f4")
    for i, a in enumerate([1 - u, u]):
        for j, b in enumerate([1 - v, v]):
            np.add.at(grid, (y + j, x + i), a * b * mass)
    return grid


def stream(d, name, counts, blocks):
    cap = max(1, max(counts))
    with (d / (name + ".mdd")).open("xb") as fh:
        mdd_header(fh, len(counts), cap * blocks)
        for k, count in enumerate(counts, 1):
            buf = np.zeros((blocks, cap, 3), dtype=">f4")
            buf[0, :, 2] = -30
            if blocks == 3:
                buf[2, :, 2] = 1
            a = np.load(d / f"Events/Frame-{k:04}.npz")[name]
            assert a.shape == (count, blocks * 3) and np.isfinite(a).all()
            buf[:, :count] = a.reshape(count, blocks, 3).transpose(1, 0, 2)
            fh.write(buf.tobytes())
    (d / (name + ".json")).write_text(json.dumps(dict(slots=cap, values=counts)))


def bake(src, d):
    import cv2

    cv2.setNumThreads(3)
    rng = np.random.default_rng(5439)
    events = d / "Events"
    foam = d / "Froth"
    events.mkdir(exist_ok=False)
    foam.mkdir(exist_ok=False)
    bed = np.load(d / "Heights/Bed.npy")
    t0 = time.time()
    # Each surface track has a unique exit-frame/air-slot key. A recycled slot is a new event.
    labels = ["id", "x", "y", "z", "radius", "vx", "vy", "age", "delay", "lifetime", "phase"]
    cells = np.empty((0, len(labels)))
    jets = np.empty((0, 8))
    stats = []
    for k in range(1, 481):
        path = d / f"Heights/Z-{k:04}.npy"
        ready(path)
        z = np.load(path).astype("f4") * 0.00025
        exits = np.load(d / f"Exits/Exit-{k:04}.npy").astype(float)
        flow = np.moveaxis(np.load(src / f"FLIP/Current-{k:04}.npy"), 0, -1)
        # Integrate only in-plane motion, retaining the measured change of surface elevation.
        current = sample(flow, (cells[:, 1:4] - [0, 0, 0.055] - ORIGIN) / 0.1 - 0.5) * 0.1
        cells[:, 5:7] = cells[:, 5:7] * 0.58 + current[:, :2] * 0.42
        cells[:, 1:3] += DT * cells[:, 5:7]
        cells[:, 7] += DT
        old = len(cells)
        r = exits[:, 5]
        delay = (1 + (r > 0.004).astype(int)) * DT
        life = np.clip((0.43 + 115 * r) * rng.lognormal(0.1, 0.35, len(r)), 0.34, 2.4)
        cells = np.vstack(
            [
                cells,
                np.column_stack(
                    [
                        k * SLOTS + exits[:, 0],
                        exits[:, 2:6],
                        exits[:, 6:8],
                        (2 - exits[:, 1]) * DT / 3,
                        delay,
                        life,
                        rng.random(len(r)) * 2 * np.pi,
                    ]
                ),
            ]
        )
        h, n, ok = interface(z, bed, cells[:, 1:3])
        dz = h - cells[:, 3]
        ok[:old] &= abs(dz[:old]) < 0.21
        ok[old:] &= abs(dz[old:]) < 0.12
        born = int(ok[old:].sum())
        a = cells[:, 7] - cells[:, 8]
        pending = int(((~ok[:old]) & (a[:old] < DT - 1e-7)).sum())
        expired = int((ok & (a >= cells[:, 9])).sum())
        washed = int((~ok[:old]).sum())
        ok &= a < cells[:, 9]
        cells = cells[ok]
        cells[:, 3] = h[ok]
        n = n[ok]
        a = a[ok]
        r = cells[:, 4]
        pos = cells[:, 1:4]
        burst = (a >= -1e-7) & (a < DT - 1e-7)
        keys = cells[burst, 0].astype("i4")
        # Large bubbles pinch off a central jet and two fine satellites.
        jets[:, 6] -= 9.81 * DT
        jets[:, :3] += jets[:, 4:7] * DT
        jets[:, 2] += 0.5 * 9.81 * DT**2
        jets[:, 7] += DT
        water, _, wet = interface(z, bed, jets[:, :2])
        jets = jets[wet & (jets[:, 2] + jets[:, 3] > water) & (jets[:, 7] < 0.42)]
        for i in range(3):
            sel = burst & (r > i * 0.00155)
            rad = r[sel]
            phi = cells[sel, 10] + i * 2.4
            speed = np.clip(4.4 * np.sqrt(0.072 / (1000 * rad)), 0.45, 1.18)
            v = n[sel] * speed[:, None] * (1.16 - 0.16 * i)
            v[:, :2] += cells[sel, 5:7] + (0.25 * i) * np.column_stack([np.cos(phi), np.sin(phi)])
            v[:, 2] += np.clip(dz[ok][sel] / DT, -0.12, 1.6)
            jetpos = pos[sel] + n[sel] * rad[:, None] * 0.48
            jets = np.vstack(
                [jets, np.column_stack([jetpos, rad * (0.29 - 0.069 * i), v, np.zeros(len(rad))])]
            )
        cap = a < -1e-7
        caps = np.column_stack([pos[cap], r[cap], r[cap], r[cap] * 0.81])
        mist = np.vstack([caps, np.column_stack([jets[:, :4], jets[:, 3], jets[:, 3] * 1.18])])
        # Geometry for the retreating film lip. Older subpixel froth lives in the mask.
        u = np.clip(a / 0.175, 0, 1)
        lip = (a >= -1e-7) & (u < 1)
        scale = (1 + 2.8 * np.sqrt(u)) * (1 - u**3) * r
        ring = np.column_stack([pos + n * (r * 0.049)[:, None], scale, scale, scale * 0.8, n])[lip]
        weight = envelope(a, cells[:, 9]) * (r / 0.003) ** 1.5
        density = deposit(z.shape, pos[:, :2], weight)
        m = cv2.GaussianBlur(density, (9, 9), 1.22)
        m = (1.0 - np.exp(-1.6 * m)) * (z > bed + 0.025)
        if not cv2.imwrite(
            str(foam / f"Froth-{k:04}.png"),
            np.rint(m[::-1] * 255).astype("u1"),
            [cv2.IMWRITE_PNG_COMPRESSION, 2],
        ):
            raise IOError("Froth")
        np.savez(
            events / f"Frame-{k:04}.npz",
            Crown=ring.astype("f4"),
            Pearl=mist.astype("f4"),
            cells=cells.astype("f4"),
            burst=keys,
        )
        stats.append(
            [
                k,
                len(exits),
                born,
                len(keys),
                pending,
                expired,
                washed,
                len(cells),
                len(caps),
                len(jets),
                len(ring),
                len(mist),
                int((m > 0.05).sum()),
            ]
        )
        assert old + born == expired + washed + len(cells)
        if k % 48 == 0:
            print(stats[-1], round(time.time() - t0, 1), flush=True)
    stream(d, "Crown", [row[10] for row in stats], 3)
    stream(d, "Pearl", [row[11] for row in stats], 2)
    assert sum(row[2] - row[3] - row[4] for row in stats) == stats[-1][8]
    columns = [
        "frame",
        "candidates",
        "contacts",
        "ruptures",
        "lost_before_rupture",
        "drained",
        "washed_out",
        "tracks",
        "caps",
        "jets",
        "rings",
        "spheres",
        "covered",
    ]
    (events / "Audit.json").write_text(json.dumps(dict(columns=columns, tracks=labels, values=stats)))
    print("PASS", np.sum(stats, axis=0).tolist())


def inspect(d):
    """Reconcile all exit IDs, rupture times and surviving MDD slots with the baked ledger."""
    stats = json.loads((d / "Events/Audit.json").read_text())
    assert len(stats["values"]) == 480
    prior = set()
    seen = set()
    erupted = set()
    tables = {}
    for name, blocks in [("Crown", 3), ("Pearl", 2)]:
        slots = json.loads((d / (name + ".json")).read_text())["slots"]
        tables[name] = np.memmap(
            d / (name + ".mdd"), mode="r", offset=1928, dtype=">f4", shape=(480, blocks, slots, 3)
        )
    for frame, row in enumerate(stats["values"], 1):
        assert frame == row[0]
        with np.load(d / f"Events/Frame-{frame:04}.npz") as packet:
            t = packet["cells"]
            keys = t[:, 0].astype("i4")
            live = set(keys.tolist())
            assert len(live) == len(t) == row[7] and np.isfinite(t).all()
            new = live - prior
            assert not (new & seen) and len(new) == row[2] and len(prior - live) == row[5] + row[6]
            assert all(k // SLOTS == frame for k in new)
            assert np.all(t[:, 7] < t[:, 8] + t[:, 9] + 1.0e-6)
            fire = set(packet["burst"].tolist())
            assert fire <= live and not fire & erupted and len(fire) == row[3]
            assert len((prior - live) - erupted) == row[4]
            erupted.update(fire)
            assert len(live - erupted) == row[8]
            assert ((t[:, 7] >= t[:, 8]) == np.isin(keys, list(live & erupted))).all()
            seen.update(new)
            prior = live
            for name, table in tables.items():
                points = packet[name]
                sample = table[frame - 1]
                assert (np.linalg.norm(sample[1], axis=1) > 1.0e-6).sum() == len(points)
                assert np.array_equal(
                    sample[:, : len(points)],
                    points.reshape(len(points), len(sample), 3).transpose(1, 0, 2),
                )
    return dict(
        contacts=len(seen), ruptures=len(erupted), pending=len(prior - erupted), tracks=len(prior)
    )


if __name__ == "__main__":
    if sys.argv[1] == "--verify":
        print(inspect(Path(sys.argv[2])))
    else:
        bake(Path(sys.argv[1]), Path(sys.argv[2]))
