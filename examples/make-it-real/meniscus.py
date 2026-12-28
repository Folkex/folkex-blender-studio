# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Bake surface-tension-driven bead transport in the verified Spindrift shot."""

import json
import sys
import time
from dataclasses import dataclass
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

home = Path(__file__).resolve().parents[2]
sys.path[:0] = [
    str(home / "skills/folkex-blender-studio/scripts"),
    str(home / "examples/make-it-real"),
]
from capillary import (
    deposit,
    footprint,
    merged,
    orthogonal_section,
    partition,
    relief,
    response,
    shed,
    volume,
)
from entrainment import mdd_header
from runoff import DOWN, bvh, immerse

CAP = 12288
KEEP = 16
STEPS = 2
DT = 1 / (24 * STEPS)
SOURCE = home / "build/Spindrift"
ROOT = home / "build/Capillary/Deposition"


@dataclass(slots=True)
class Drop:
    uid: int
    p: Vector
    n: Vector
    v: Vector
    r: float
    life: float
    pin: float
    strain: float = 0.0
    wait: float = 0.085
    start: object = None
    last: object = None
    trace: float = 0.0


def hit(tree, p, n, limit=0.021):
    q, nn, _, d = tree.find_nearest(p + n * 0.00018, limit)
    if q is None or nn.z < -0.55 or nn.dot(n) < 0.32:
        return None
    return q, nn


class Surface:
    def __init__(self):
        self.tree = bvh(SOURCE)
        self.d = {}
        self.free = list(reversed(range(CAP)))
        self.rng = np.random.default_rng(137)
        self.uid = 0
        self.errors = []
        self.film = 0.0
        self.retired = 0.0
        self.added = 0.0
        self.events = []
        self.max_contact = 0.0
        self.full = 0

    def seed(self, impacts, grid):
        born = 0
        for k in self.rng.permutation(len(impacts))[:210]:
            pt = Vector(impacts[k])
            if pt.z < 0.14:
                continue
            p, n, _, _ = self.tree.find_nearest(pt, 0.17)
            if p is None or n.z < -0.32 or immerse(grid, p + n * 0.105):
                continue
            r = float(np.clip(self.rng.lognormal(-5.58, 0.51), 0.0011, 0.009))
            life = float(self.rng.uniform(1.0, 4.7))
            pin = float(self.rng.uniform(0.12, 0.59))
            if not self.free:
                self.full += 1
                continue
            self.uid += 1
            self.d[self.free.pop()] = Drop(self.uid, p, n, Vector((0.0, 0.0, 0.0)), r, life, pin)
            self.added += volume(r)
            born += 1
        return born

    def event(self, frame, step, kind, keys, p, prior, after):
        a = sum(map(volume, prior))
        b = sum(map(volume, after))
        e = abs(a - b) / a
        if e > 1.0e-10:
            raise ArithmeticError("Volume discontinuity")
        self.errors.append(e)
        self.events.append([frame, step, kind, keys, list(p), prior, after])

    def merge(self, frame, step, grid):
        if len(self.d) < 2:
            return 0
        kd = KDTree(len(self.d))
        for i, a in self.d.items():
            kd.insert(a.p, i)
        kd.balance()
        joined = 0
        consumed = set()
        for i, a in list(self.d.items()):
            if i in consumed:
                continue
            for _, j, d in kd.find_range(a.p, 2.05 * a.r):
                if j == i or j in consumed:
                    continue
                b = self.d[j]
                if a.n.dot(b.n) < 0.86 or d > 0.96 * (a.r + b.r):
                    continue
                delta = b.p - a.p
                if abs(delta.dot(a.n)) > 0.001 + 0.18 * d:
                    continue
                if (a.v - b.v).length > 0.70:
                    continue
                r, w = merged(a.r, b.r)
                point = a.p.lerp(b.p, w)
                contact = hit(self.tree, point, a.n, 0.0028)
                if not contact or immerse(grid, contact[0] + contact[1] * 0.095):
                    continue
                q, n = contact
                self.event(frame, step, "merge", [a.uid, b.uid], q, [a.r, b.r], [r])
                vel = a.v.lerp(b.v, w)
                a.p, a.n, a.v, a.r = q, n, vel - n * vel.dot(n), r
                a.life = max(a.life, b.life)
                a.pin = (1 - w) * a.pin + w * b.pin
                a.strain = min(1.24, 0.16 + (1 - w) * a.strain + w * b.strain)
                a.wait = 0.09
                a.start = a.last = None
                self.free.append(j)
                del self.d[j]
                consumed.update((i, j))
                joined += 1
                break
        return joined

    def pinch(self, a, ratio, frame, step, grid):
        if not self.free:
            return False
        big, small = partition(a.r, ratio)
        direction = a.v.normalized()
        gap = 1.48 * (big + small)
        front = hit(self.tree, a.p + direction * (gap * ratio), a.n, 0.003)
        rear = hit(self.tree, a.p - direction * (gap * (1.0 - ratio)), a.n, 0.003)
        if not front or not rear:
            return False
        q, n = front
        p, m = rear
        if (p - q).length < 1.3 * (big + small) or n.dot(m) < 0.78:
            return False
        if immerse(grid, p + m * 0.095) or immerse(grid, q + n * 0.095):
            return False
        self.uid += 1
        self.event(frame, step, "split", [a.uid, self.uid], a.p, [a.r], [big, small])
        v = a.v * 0.28
        w = (a.v - v * ratio) / (1 - ratio)
        self.d[self.free.pop()] = Drop(
            self.uid, p, m, v - m * v.dot(m), small, a.life * 0.76, min(1.0, a.pin * 1.48), 0.17, 0.34
        )
        a.p, a.n, a.r, a.v = q, n, big, w - n * w.dot(n)
        a.wait = 0.36
        a.strain = 0.40
        a.start = a.last = None
        return True

    def move(self, frame, step, grid):
        broken = 0
        for i, a in list(self.d.items()):
            grav = DOWN - a.n * DOWN.dot(a.n)
            dx, dy, variation = relief(*a.p, a.r)
            local_pin = min(1.9, a.pin * (1.48 + 0.85 * variation) + 0.13)
            target, relax, a.strain, we, bo = response(
                a.r, grav.length, a.v.length, local_pin, a.strain, DT
            )
            micro = Vector((dx, dy, 0.0))
            tangent = micro - a.n * micro.dot(a.n)
            direction = grav.normalized() + tangent
            a.v = a.v.lerp(direction.normalized() * target, relax)
            a.life -= DT
            a.wait -= DT
            contact = hit(self.tree, a.p + a.v * DT, a.n)
            if (
                not contact
                or a.life <= 0
                or (contact[0] - a.p).length > 0.023
                or contact[0].z > a.p.z + 0.00032
                or immerse(grid, contact[0] + contact[1] * 0.095)
            ):
                self.retired += volume(a.r)
                self.free.append(i)
                del self.d[i]
                continue
            q, n = contact
            distance = (q - a.p).length
            if a.start is None:
                a.start = (a.p, a.n)
            if distance > 0.000015:
                a.r, amount = deposit(a.r, distance)
                self.film += amount
                a.trace += distance
            a.p, a.n, a.v = q, n, a.v - n * a.v.dot(n)
            ratio = shed(a.r, a.strain, we, bo)
            if ratio and a.wait <= 0 and self.pinch(a, ratio, frame, step, grid):
                broken += 1
        return broken

    def sample(self, frame):
        data = np.zeros((CAP * 3, 3), "f4")
        data[:CAP, 2] = -30
        data[CAP * 2 :, 2] = 1
        strokes = []
        for i, a in self.d.items():
            sizes = footprint(a.r, a.strain, a.life)
            data[i] = a.p + a.n * (0.29 * sizes[2])
            data[i + CAP] = sizes
            data[i + CAP * 2] = a.n
            if frame % 6 == 0 and i % 31 == 0:
                self.max_contact = max(self.max_contact, self.tree.find_nearest(a.p)[3])
            if a.start is None:
                continue
            p, n = a.start
            dv = a.p - p
            if dv.length > 0.00035 and n.dot(a.n) > 0.91:
                width = sizes[0] * (0.43 + 0.14 * relief(*a.p, a.r)[2])
                first = a.last if a.last else orthogonal_section(p, n, dv, width)
                end = orthogonal_section(a.p, a.n, dv, width)
                strokes.append((*first, *end))
                a.last = end
            else:
                a.last = None
            a.start = None
        return data, np.asarray(strokes, dtype="f4").reshape(-1, 6, 3)


def bake_films():
    from collections import deque

    history = deque(maxlen=KEEP)
    counts = []
    for i in range(1, 481):
        counts.append(len(np.load(ROOT / f"Tracks/F-{i:04}.npy", mmap_mode="r")))
    size = max(sum(counts[max(0, k - KEEP) : k]) for k in range(1, 481))
    with (ROOT / "Trails.mdd").open("xb") as fp:
        mdd_header(fp, 480, size * 6)
        stock = np.zeros((size, 6, 3), dtype="f4")
        for i in range(1, 481):
            pieces = np.load(ROOT / f"Tracks/F-{i:04}.npy")
            centre = np.repeat(0.5 * (pieces[:, 0::3] + pieces[:, 2::3]), 3, axis=1)
            history.appendleft((centre, pieces - centre))
            stock.fill(0.0)
            stock[:, :, 2] = -30.0
            offset = 0
            for age, (mid, delta) in enumerate(history):
                end = offset + len(mid)
                stock[offset:end] = mid + delta * ((KEEP - age) / KEEP) ** 0.61
                offset = end
            fp.write(stock.astype(">f4").tobytes())
    return size


def bake():
    if (
        not bpy.app.background
        or bpy.app.online_access
        or bpy.context.preferences.filepaths.use_scripts_auto_execute
    ):
        raise RuntimeError("Use an offline Blender process with auto-execution off")
    if Path(bpy.data.filepath).resolve() != SOURCE / "Spindrift.blend":
        raise ValueError("Start from Spindrift")
    if not np.isclose(json.loads((SOURCE / "Surface/Shore.json").read_text())["dx"], 0.10):
        raise ValueError("Use the fine bank")
    ROOT.mkdir(parents=True, exist_ok=False)
    (ROOT / "Tracks").mkdir()
    surface = Surface()
    start = time.monotonic()
    rows = []
    ring = [None] * KEEP
    with (ROOT / "Drops.mdd").open("xb") as fp:
        mdd_header(fp, 480, CAP * 3)
        for frame in range(1, 481):
            grid = np.load(SOURCE / f"FLIP/Liquid-{frame:04}.npy", mmap_mode="r")
            impacts = np.load(SOURCE / f"Surface/Landings/Fall-{frame:04}.npy")
            born = surface.seed(impacts, grid)
            splits = merges = 0
            for step in range(STEPS):
                splits += surface.move(frame, step, grid)
                merges += surface.merge(frame, step, grid)
            data, pieces = surface.sample(frame)
            np.save(ROOT / f"Tracks/F-{frame:04}.npy", pieces)
            ring[frame % KEEP] = len(pieces)
            live = sum(i or 0 for i in ring)
            if not np.isfinite(data).all() or len(surface.d) + len(surface.free) != CAP:
                raise ArithmeticError("Pool")
            fp.write(data.astype(">f4").tobytes())
            row = [frame, born, len(surface.d), merges, splits, len(pieces), live]
            rows.append(row)
            if frame % 24 == 0 or frame == 1:
                print(row, round(time.monotonic() - start, 1), flush=True)
    remaining = sum(volume(a.r) for a in surface.d.values())
    balance = abs(surface.added - surface.retired - surface.film - remaining) / surface.added
    if (
        balance > 1e-8
        or surface.max_contact > 0.0001
        or not all(sum(x[k] for x in rows) > 0 for k in [3, 4, 5])
    ):
        raise ArithmeticError("Inspect contacts and volume")
    stats = dict(
        slots=CAP,
        trail_slots=bake_films(),
        frames_of_film=KEEP,
        substeps=STEPS,
        columns=["frame", "new", "live", "merges", "splits", "segments", "visible_segments"],
        values=rows,
        max_relative_event_error=max(surface.errors),
        max_contact_error_m=surface.max_contact,
        relative_balance_error=balance,
        added_m3=surface.added,
        film_m3=surface.film,
        retired_m3=surface.retired,
        remaining_m3=remaining,
        unallocated=surface.full,
    )
    (ROOT / "Events.json").write_text(
        json.dumps(
            dict(
                columns=["frame", "substep", "type", "ids", "world", "radii_before", "radii_after"],
                values=surface.events,
            )
        )
    )
    (ROOT / "Drops.json").write_text(json.dumps(stats))
    print("Complete", len(surface.events), balance, surface.full, flush=True)


if __name__ == "__main__":
    bake()
