# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Two-plane focus acquisition and an internal-focus breathing profile for North Passage."""

import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_optics import FOCAL, MIDDLE, PIXELS
from lens_spray import COUNT, DEPTH, FPS, dot, track
from wet_glass import forces


def meter(beads, subject):
    """Return projected bead salience and the strongest candidate in the focus zone."""
    if not len(beads):
        return 0.0, 0.0, -1
    points = beads[:, :2] * PIXELS + MIDDLE
    weights = np.exp(-0.5 * np.sum(((points - subject) / [265.0, 190.0]) ** 2, axis=1))
    score = weights * beads[:, 4] ** 2
    j = int(np.argmax(score))
    return float(score.sum()), float(score[j]), int(beads[j, 6])


def drive(samples):
    """Require consecutive support. Limit lens travel and hold a target during brief occlusion."""
    lock = False
    acquired = lost = age = cooldown = 0
    position = velocity = 0.0
    for total, peak, _ in samples:
        strong = (peak > 0.36 and total > 1.58) or peak > 0.566
        weak = peak < 0.255 or (total < 1.56 and peak < 0.397)
        acquired = acquired + 1 if strong else 0
        lost = lost + 1 if weak else 0
        if lock and age >= 15 and lost >= 4:
            lock = False
            cooldown = 14
            acquired = 0
        elif not lock and cooldown <= 0 and acquired >= 3:
            lock = True
            age = 0
            lost = 0
        age += 1
        cooldown -= 1
        # Damped movement in reciprocal distance. No hard focus jump at a target switch.
        for _ in range(4):
            dt = 1 / (4 * FPS)
            omega = 12.5 if lock else 10.9
            velocity += (omega**2 * (float(lock) - position) - 2.0 * omega * velocity) * dt
            velocity = float(np.clip(velocity, -3.7, 3.7))
            position += dt * velocity
        if abs(position - int(lock)) < 0.0006:
            position = float(lock)
            velocity = 0.0
        yield lock, position


def optics(distance, pull, breathing=0.023):
    """Plate-specific internal focus. The maximum accepted blur is a creative control."""
    if distance <= DEPTH or not 0 <= pull <= 1:
        raise ValueError("Invalid focus range")
    demand = (1 - pull) / distance + pull / DEPTH
    extension = (demand - 1 / distance) / (1 / DEPTH - 1 / distance)
    scale = 1.0 + breathing * extension * (0.85 + 0.15 * extension)
    # Effective pupil for a macro insert. The dry Cycles plate retains its original aperture.
    pupil = 0.00212
    disc = FOCAL * scale * pupil * abs(demand - 1 / distance)
    return 1 / demand, scale, 0.5 * disc


def solve(source, d):
    aircraft, cam, _, _ = track(source)
    rel = aircraft[:, 3] - cam[:, 3]
    z = -dot(rel, cam[:, 2])
    if np.min(z) <= 1:
        raise ValueError("Camera pose")
    aim = MIDDLE + np.column_stack([dot(rel, cam[:, 0]), -dot(rel, cam[:, 1])]) * (FOCAL / z)[:, None]
    # Align the AF zone to the jet without chasing high-frequency camera pitch.
    zone = 0.63 * aim + 0.37 * MIDDLE
    wet = source / "Slipstream"
    previous = json.loads((wet / "Wet.json").read_text())
    if not np.allclose(forces(source), previous["forces"]):
        raise ValueError("Flight cache mismatch")
    with np.load(wet / "Wet.npz", allow_pickle=False) as book:
        scores = [meter(book[f"beads{i + 1}"], zone[i]) for i in range(COUNT)]
    rows = []
    for i, (locked, near) in enumerate(drive(scores)):
        rows.append([i + 1, *zone[i], z[i], *scores[i], int(locked), near, *optics(z[i], near)])
    meta = dict(
        columns=[
            "frame",
            "zone_x",
            "zone_y",
            "aircraft_m",
            "total",
            "peak",
            "bead_id",
            "cover_target",
            "pull",
            "focus_m",
            "scale",
            "disc_radius_px",
        ],
        values=rows,
    )
    (d / "Focus.json").write_text(json.dumps(meta, indent=1))
    print(
        "Target changes",
        [(r[0], r[6], r[7]) for j, r in enumerate(rows) if j == 0 or r[7] != rows[j - 1][7]],
    )
    print("Maximum pull / magnification / blur radius", np.max(np.array(rows)[:, [8, 10, 11]], axis=0))


if __name__ == "__main__":
    solve(Path(sys.argv[1]), Path(sys.argv[2]))
