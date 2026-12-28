# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Kinematic thin water on a camera cover, in millimetres and seconds."""

import json
import sys
from pathlib import Path

import numpy as np

if __package__:
    from .lens_spray import COUNT, FPS, GRAVITY, SIZE, dot, track
else:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from lens_spray import COUNT, FPS, GRAVITY, SIZE, dot, track

EXTENT = SIZE * 500
STEPS = 8
DT = 1 / (STEPS * FPS)
# Stored radius is the equivalent spherical water radius. XYZ beyond the pane is discarded.
X, Y, U, V, R, AGE, ID, EVENT, PHASE = range(9)


def forces(source):
    aircraft, camera, velocity, weather = track(source)
    wind = np.column_stack([weather[:, 2], -weather[:, 3], np.zeros(COUNT)])
    flight = np.gradient(aircraft[:, 3], axis=0) * FPS
    # The chasing camera samples a slipstream moving with the airplane.
    # Project the two relative velocities separately from the apparent weight.
    flow = wind - 0.78 * velocity - 0.22 * flight
    accel = np.gradient(velocity, axis=0) * FPS
    right, down, back = camera[:, 0], -camera[:, 1], camera[:, 2]
    return np.column_stack(
        [
            dot(flow, right),
            dot(flow, down),
            dot(flow, back),
            dot(GRAVITY, right),
            dot(GRAVITY, down),
            -dot(accel, right),
            -dot(accel, down),
            np.linalg.norm(flight, axis=1),
            np.linalg.norm(velocity, axis=1),
        ]
    )


def radius(a):
    # Footprint spreads rapidly after impact, then relaxes to a cap.
    return a[:, R] * (2.46 + 1.53 * np.exp(-a[:, AGE] * 24))


def splash(row, event, uid, rng):
    _, _, _, _, x, y, r, vx, vy, vn, *_ = row
    count = int(np.clip(1.12 * r * vn * 0.082, 0, 8))
    small = rng.uniform(0.12, 0.32, count) * r
    size = np.r_[np.cbrt(max(r**3 - sum(small**3), 0)), small]
    angle = (
        rng.random() * 6.283 + np.arange(count) * (6.283 / max(1, count)) + rng.normal(0, 0.24, count)
    )
    axes = np.column_stack([np.cos(angle), np.sin(angle)])
    ring = rng.uniform(3.65, 5.1, count) * r
    a = np.zeros((count + 1, 9))
    a[:, R] = size
    a[:, X : Y + 1] = [x, y]
    a[1:, X : Y + 1] += axes * ring[:, None]
    a[:, U : V + 1] = np.array([vx, vy]) * 1.7
    a[1:, U : V + 1] += axes * rng.uniform(0.76, 1.84, (count, 1)) * vn
    a[:, ID] = np.arange(uid, uid + len(a))
    a[:, EVENT] = event
    a[:, PHASE] = rng.uniform(0, 6.283, len(a))
    return a


def target(a, effort, air=1.0, gravity=1.0, inertia=1.0):
    # Outflow at the edges and oblique incidence on a moving, banked pane.
    r = a[:, R]
    tangent = effort[:2] + 0.118 * effort[2] * a[:, :2] / EXTENT
    force = gravity * effort[3:5] + inertia * effort[5:7] + air * (0.76 * effort[2] / 104.0) * tangent
    amplitude = np.linalg.norm(force, axis=1)
    pin = (1.74 + 0.21 * np.sin(a[:, PHASE] + a[:, X] * 1.31 + 0.47 * a[:, Y])) / (r * r)
    resistance = pin * np.where(np.linalg.norm(a[:, 2:4], axis=1) > 1.6, 0.78, 1.0)
    excess = np.maximum(amplitude - resistance, 0.0)
    return force * (1.94 * r**0.83 * excess / (amplitude + 1e-12))[:, None]


def merge(a, instant, log):
    if len(a) < 2:
        return a
    size = 0.78 * radius(a)
    # One sweep per substep. A merged pair becomes available again on the next sweep.
    order = np.argsort(a[:, X], kind="stable")
    sx = a[order, X]
    limits = np.searchsorted(sx, sx + size[order] + max(size))
    taken = np.zeros(len(a), bool)
    keep = ~taken
    for k, i in enumerate(order):
        if taken[i]:
            continue
        for j in order[k + 1 : limits[k]]:
            if taken[j] or (a[i, EVENT] == a[j, EVENT] and min(a[i, AGE], a[j, AGE]) < 0.048):
                continue
            dx = a[i, X] - a[j, X]
            dy = a[i, Y] - a[j, Y]
            if dx**2 + dy**2 > (size[i] + size[j]) ** 2:
                continue
            if a[j, R] > a[i, R]:
                i, j = j, i
            m, n = a[i, R] ** 3, a[j, R] ** 3
            a[i, :4] = (m * a[i, :4] + n * a[j, :4]) / (m + n)
            a[i, R] = np.cbrt(m + n)
            log.append((instant, int(a[i, ID]), int(a[j, ID]), *a[i, :2], a[i, R]))
            taken[i] = taken[j] = True
            keep[j] = False
            break
    return a[keep]


def simulate(hits, force, air=1.0, gravity=1.0, inertia=1.0):
    if not hits or np.any(np.diff(np.array(hits)[:, 0]) < 0):
        raise ValueError("Expected ordered impacts")
    a = np.zeros((0, 9))
    book = []
    merges = []
    archive = {}
    emitted = 0.0
    removed = 0.0
    shed = 0.0
    rng = np.random.default_rng(7345)
    event = uid = 0
    for frame in range(1, COUNT + 1):
        lines = []
        for step in range(1, STEPS + 1):
            now = frame - 1 + step / STEPS
            if now < 1:
                continue
            effort = force[max(0, frame - 2)] + (force[frame - 1] - force[max(0, frame - 2)]) * (
                step / STEPS
            )
            while event < len(hits) and hits[event][0] <= now:
                impact = splash(hits[event], event, uid, rng)
                a = np.vstack((a, impact))
                emitted += hits[event][6] ** 3
                uid += len(impact)
                event += 1
            if not len(a):
                continue
            prev = a[:, :2].copy()
            vel = a[:, U : V + 1]
            goal = target(a, effort, air, gravity, inertia)
            vel += (goal - vel) * (-np.expm1(-DT / (0.013 + 0.019 * a[:, R])))[:, None]
            a[:, :2] += vel * DT
            a[:, AGE] += DT
            distance = np.linalg.norm(a[:, :2] - prev, axis=1)
            before = a[:, R] ** 3
            # Loss to the deposited film and evaporation. Never add the same packet twice.
            a[:, R] = np.sqrt(np.maximum(0.000001, a[:, R] ** 2 - 0.0068 * DT)) * np.exp(
                -0.0058 * distance
            )
            lost = before - a[:, R] ** 3
            shed += sum(lost)
            traced = (distance > 0.021) & (a[:, R] > 0.145)
            if traced.any():
                lines.append(
                    np.column_stack((prev[traced], a[traced, :2], a[traced, R], lost[traced]))
                )
            valid = (a[:, R] > 0.048) & np.all(np.abs(a[:, :2]) < EXTENT + radius(a)[:, None], axis=1)
            removed += sum(a[~valid, R] ** 3)
            a = merge(a[valid], now, merges)
        archive[f"beads{frame}"] = a.astype("f4")
        archive[f"film{frame}"] = np.vstack(lines).astype("f4") if lines else np.empty((0, 6), "f4")
        resident = sum(a[:, R] ** 3)
        if abs(resident + removed + shed - emitted) > 1e-8:
            raise RuntimeError("Water budget mismatch")
        book.append(
            [
                frame,
                event,
                len(a),
                len(merges),
                int(sum(np.linalg.norm(a[:, 2:4], axis=1) > 2)),
                emitted,
                resident,
                shed,
                removed,
            ]
        )
    if event != len(hits):
        raise ValueError("Impact outside take")
    return archive, dict(
        steps=STEPS,
        air=air,
        gravity=gravity,
        inertia=inertia,
        total_beads=uid,
        bead_columns=[
            "x_mm",
            "y_mm",
            "u_mm_s",
            "v_mm_s",
            "radius_mm",
            "age_s",
            "id",
            "event",
            "phase",
        ],
        film_columns=["start_x", "start_y", "end_x", "end_y", "radius_mm", "lost_r3"],
        columns=[
            "frame",
            "hits",
            "beads",
            "joins",
            "moving",
            "input_r3",
            "live_r3",
            "lost_r3",
            "out_r3",
        ],
        merge_columns=["frame", "kept_id", "absorbed_id", "x_mm", "y_mm", "radius_mm"],
        merges=merges,
        values=book,
        force_columns=[
            "air_right",
            "air_down",
            "air_normal",
            "g_right",
            "g_down",
            "inertial_right",
            "inertial_down",
            "aircraft_m_s",
            "camera_m_s",
        ],
        forces=force.tolist(),
    )


def solve(source, d):
    rows = json.loads((d / "Hits.json").read_text())["values"]
    field = forces(source)
    for name, params in [
        ("Wet", {}),
        ("Gravity", dict(air=0.0, inertia=0.0)),
        ("NoAir", dict(air=0.0)),
        ("NoGravity", dict(gravity=0.0)),
    ]:
        archive, stats = simulate(rows, field, **params)
        peak = max(stats["values"], key=lambda r: r[2])
        print(name, stats["total_beads"], len(stats["merges"]), peak, flush=True)
        np.savez_compressed(d / (name + ".npz"), **archive)
        (d / (name + ".json")).write_text(json.dumps(stats))


if __name__ == "__main__":
    solve(Path(sys.argv[1]), Path(sys.argv[2]))
