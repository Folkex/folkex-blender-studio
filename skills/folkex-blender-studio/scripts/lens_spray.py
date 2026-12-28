# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Sample secondary spray and continuous intersections with a moving optical window."""

import json
import struct
import sys
import time
from pathlib import Path

import numpy as np

FPS = 24
DEPTH = 0.06
FH = 2 * DEPTH * np.tan(np.deg2rad(22))
SIZE = np.array([FH * 16 / 9, FH])
GRAVITY = np.array([0.0, 0.0, -9.81])
COUNT = 480


def track(source):
    p = np.array(json.loads((source / "low-path.json").read_text()))
    if p.shape != (480, 3, 16) or not np.isfinite(p).all():
        raise ValueError("Invalid trajectory")
    basis = np.array([[1.0, 0.0, 0.0], [0.0, 0.0, 1.0], [0.0, -1.0, 0.0]])

    def convert(k):
        return p[:, k].reshape(-1, 4, 4)[:, :, :3] @ basis

    ship, cam = convert(0), convert(2)
    if not np.allclose(cam[:, :3] @ cam[:, :3].transpose(0, 2, 1), np.eye(3), atol=1e-7):
        raise ValueError("Camera basis")
    velocity = np.gradient(cam[:, 3], axis=0) * FPS
    u = np.fromfile(source / "paths/spray.f32", "<f4").reshape(-1, 8)
    t = np.arange(COUNT) / FPS
    if u.shape != (COUNT, 8) or not np.allclose(
        ship[:, 3], np.column_stack([72 * np.sin(0.425 * t), 80 + 102 * t, u[:, 7]]), atol=0.001
    ):
        raise ValueError("Unregistered camera and spray")
    return ship, cam, velocity, u


def ballistic(t, drag, w, v):
    """Exact point trajectory under constant gas velocity, linear drag and gravity."""
    dt = np.asarray(t)[..., None]
    tau = -np.expm1(-drag * dt) / drag
    return w * dt + (v - w) * tau + GRAVITY * (dt - tau) / drag


def basis_at(cam, time):
    j = np.minimum(time.astype(int), len(cam) - 2)
    a = time - j
    m = cam[j] + (cam[j + 1] - cam[j]) * a[:, None, None]
    right, up, back, center = m.transpose(1, 0, 2)
    back = back / np.linalg.norm(back, axis=1, keepdims=True)
    right = np.cross(up, back)
    right = right / np.linalg.norm(right, axis=1, keepdims=True)
    return right, np.cross(back, right), back, center


def dot(x, y):
    return np.sum(x * y, axis=-1)


def wake(source):
    path = source / "Prism/Spray.mdd"
    with path.open("rb") as f:
        if struct.unpack(">ii", f.read(8)) != (480, 16000):
            raise ValueError("Spray format")
        if not np.allclose(np.fromfile(f, ">f4", count=480), np.arange(480) / 24.0):
            raise ValueError("Spray timing")
    return np.memmap(path, mode="r", offset=1928, dtype=">f4", shape=(480, 16000, 3))


def original(cam, spray):
    best = np.inf
    at = 0
    hits = 0
    for i in range(1, len(cam)):
        a, b = spray[i - 1], spray[i]
        live = (a[:, 2] > -3.9) & (b[:, 2] > -3.9) & (np.linalg.norm(b - a, axis=1) < 2.0)
        a = (a[live] - cam[i - 1, 3]) @ cam[i - 1, :3].T
        b = (b[live] - cam[i, 3]) @ cam[i, :3].T
        meet = (a[:, 2] < -DEPTH) & (b[:, 2] >= -DEPTH)
        tau = (-DEPTH - a[meet, 2]) / (b[meet, 2] - a[meet, 2])
        flat = a[meet, :2] * (1 - tau[:, None]) + b[meet, :2] * tau[:, None]
        hits += int(np.all(np.abs(flat) <= SIZE * 0.5, axis=1).sum())
        distance = np.linalg.norm(flat, axis=1).min(initial=np.inf)
        if distance < best:
            best = distance
            at = i + 1
    return dict(direct_hits=hits, nearest_plane_m=float(best), nearest_frame=at)


def test_bundle(p, v, k, wind, i, cam, speed):
    # The bank is about a quarter second ahead of the travelling camera.
    # First reject clear misses against a tangent to its path.
    j = min(i + 6, len(cam) - 1)
    center = cam[j, 3] + speed[j] * (i - j) / FPS
    normal = cam[j, 2]
    closing = -speed[j] @ normal
    if closing < 60.0:
        raise ValueError("Expected the registered low pass")
    base = dot(p - center, normal) + DEPTH
    t = np.clip(-base / closing, 0.005, 0.5)
    for _ in range(2):
        dx = ballistic(t, k, wind, v)
        t = np.clip(-(base + dot(dx, normal)) / closing, 0.005, 0.5)
    diff = p + ballistic(t, k, wind, v) - center - speed[j] * t[:, None]
    near = (dot(diff, diff) < 1.25**2) & (i + t * FPS < COUNT)
    ids = np.flatnonzero(near)
    if not len(ids):
        return ids, np.empty((0, 7))
    p, v, k, t = p[ids], v[ids], k[ids], t[ids]

    def offset(t):
        frame = np.clip(i + t * FPS, 0, COUNT - 1)
        x, y, z, c = basis_at(cam, frame)
        delta = p + ballistic(t, k, wind, v) - c
        return np.column_stack([dot(delta, x), dot(delta, y), dot(delta, z) + DEPTH])

    lo = np.maximum(0, t - 0.048)
    hi = np.minimum(t + 0.048, (COUNT - 1 - i) / FPS)
    good = (offset(lo)[:, 2] < 0) & (offset(hi)[:, 2] >= 0)
    for _ in range(20):
        mid = 0.5 * (lo + hi)
        front = offset(mid)[:, 2] < 0
        lo = np.where(front, mid, lo)
        hi = np.where(front, hi, mid)
    t = 0.5 * (lo + hi)
    q = offset(t)
    good &= np.all(np.abs(q[:, :2]) < SIZE * 0.5, axis=1) & (np.abs(q[:, 2]) < 0.00002)
    rel = (offset(t + 0.0001) - offset(t - 0.0001)) / 0.0002
    return ids[good], np.column_stack((t[good], q[good], rel[good]))


def verify_contacts(cam, weather, spray, rows):
    """Reconstruct crossings from parent IDs, launch velocities and recorded times."""
    if not rows:
        raise ValueError("No observed arrivals for this preset")
    a = np.array(rows)
    i = a[:, 1].astype(int) - 1
    slots = a[:, 2].astype(int)
    if len(set(map(tuple, a[:, 1:4]))) != len(a):
        raise ValueError("Duplicate spray contact")
    p = spray[i, slots].astype("f8")
    wind = np.column_stack([weather[i, 2], -weather[i, 3], np.zeros(len(i))])

    def locate(delta):
        when = a[:, 0] - 1 + delta * FPS
        right, up, back, center = basis_at(cam, when)
        rel = (
            p + ballistic((when - i) / FPS, (0.82 + 0.52 / a[:, 6])[:, None], wind, a[:, 11:]) - center
        )
        return 1000 * np.column_stack([dot(rel, right), -dot(rel, up), dot(rel, back) + DEPTH])

    points = locate(0)
    error = np.max(np.abs(points[:, 2]))
    if (
        not np.allclose(points[:, :2], a[:, 4:6], atol=1e-6)
        or not np.all(np.abs(points[:, :2]) < 500 * SIZE)
        or error >= 0.01
        or not (locate(-0.0001)[:, 2] < 0).all()
        or not (locate(0.0001)[:, 2] > 0).all()
    ):
        raise ValueError("Contact registration")
    return float(error)


def trace(source, d, samples=1190):
    if samples < 1:
        raise ValueError("Positive sample count required")
    ship, cam, speed, u = track(source)
    spray = wake(source)
    direct = original(cam, spray)
    if direct["direct_hits"]:
        raise ValueError("New route has direct contacts. Review the shot preset.")
    rng = np.random.default_rng(90307)
    rows = []
    total = 0
    start = time.monotonic()
    for i in range(2, COUNT - 1):
        a, b, c = spray[i - 2], spray[i - 1], spray[i]
        rising = (
            (a[:, 2] < -3.95)
            & (b[:, 2] > -3.95)
            & (c[:, 2] > -3.95)
            & ((c[:, 2] - b[:, 2]) * FPS > 6.0)
        )
        parents = np.flatnonzero(rising)
        n = samples * len(parents)
        if not n:
            continue
        total += n
        p = c[parents].astype("f8")
        v = (p - b[parents]) * FPS
        wind = np.array([u[i, 2], -u[i, 3], 0.0])
        side = dot(p - ship[i, 3], ship[i, 0]) > 0
        rms = np.where(side, u[i, 1], u[i, 0])
        # Ejection is sampled in world space using parent lift and local wing speed fluctuation.
        # There is no aim point on the glass. The particles may miss or strike outside the field.
        strength = (0.36 * v[:, 2] + 0.47 * rms).clip(4.0, 14.0)
        scale = np.repeat(strength, samples)
        radius = np.clip(np.exp(rng.normal(-1.18, 0.51, n)), 0.10, 1.0)
        drag = (0.82 + 0.52 / radius)[:, None]
        jet = np.repeat(v, samples, axis=0)
        spread = rng.normal(size=(n, 3)) * scale[:, None]
        spread[:, 2] = np.abs(spread[:, 2]) * 1.45
        jet += spread
        good, result = test_bundle(np.repeat(p, samples, axis=0), jet, drag, wind, i, cam, speed)
        for index, (t, x, y, dz, dx, dy, dn) in zip(good, result):
            rows.append(
                [
                    float(1 + i + t * FPS),
                    int(i + 1),
                    int(parents[index // samples]),
                    int(index % samples),
                    x * 1000,
                    -y * 1000,
                    float(radius[index]),
                    dx,
                    -dy,
                    dn,
                    dz * 1000,
                    *jet[index].tolist(),
                ]
            )
        if i % 80 == 0:
            print(i, total, len(rows), round(time.monotonic() - start, 1), flush=True)
    rows.sort()
    fields = [
        "frame",
        "parent_frame",
        "parent_slot",
        "sample",
        "x_mm",
        "y_mm",
        "radius_mm",
        "vx",
        "vy",
        "normal_speed",
        "residual_mm",
        "launch_x",
        "launch_y",
        "launch_z",
    ]
    data = dict(
        original=direct,
        max_residual_mm=verify_contacts(cam, u, spray, rows),
        seed=90307,
        window_mm=(SIZE * 1000).tolist(),
        samples=samples,
        emitted=total,
        columns=fields,
        values=rows,
    )
    (d / "Hits.json").write_text(json.dumps(data, indent=2))
    print("DONE", direct, len(rows), total, round(time.monotonic() - start, 2))


if __name__ == "__main__":
    trace(Path(sys.argv[1]), Path(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 1190)
