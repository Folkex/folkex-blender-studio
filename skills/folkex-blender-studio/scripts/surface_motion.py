# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Assign shutter velocities to a changing FLIP surface in solver coordinates."""

from pathlib import Path

import numpy as np

ORIGIN = np.array([48.05, 119.25, -3.15], "f4")
LOW = np.array([70, 70, 8], "f4")
DX = 0.1


def lookup(field, p):
    """Trilinear sample of a z,y,x grid at x,y,z positions in cell units."""
    q = np.clip(p, 0, np.asarray(field.shape[::-1], dtype="f4") - 1.0001)
    base = np.floor(q).astype("i4")
    frac = q - base.astype("f4")
    x, y, z = base.T
    u, v, w = frac.T
    result = np.zeros(len(q), "f4")
    for k, h in ((0, 1 - w), (1, w)):
        for j, g in ((0, 1 - v), (1, v)):
            result += h * g * ((1 - u) * field[z + k, y + j, x] + u * field[z + k, y + j, x + 1])
    return result


def normal_flow(current, before, after, q, dt):
    """Level set normal speed from the mass transport equation outside the saved MAC crop."""
    grad = np.stack(
        [lookup(current, q + u) - lookup(current, q - u) for u in np.eye(3, dtype="f4")], axis=1
    ) / (2 * DX)
    d = (lookup(after, q) - lookup(before, q)) / dt
    # Densities are stored in units of 1/128. Regularize very flat plateaus.
    return -grad * (d / (np.sum(grad**2, axis=1) + 16**2))[:, None]


def velocity(root, frame, vertices):
    root = Path(root)
    if not (
        1 <= frame <= 480
        and vertices.ndim == 2
        and vertices.shape[1] == 3
        and np.isfinite(vertices).all()
    ):
        raise ValueError("Check frame and world coordinates")

    def read(tag, i):
        a = np.load(root / f"{tag}-{i:04}.npy", allow_pickle=False)
        if tag == "Current":
            if a.shape != (3, 60, 240, 180) or a.dtype != np.int8:
                raise ValueError("Expected the original fine-grid current packet")
        elif a.shape != (80, 384, 320) or a.dtype != np.uint8:
            raise ValueError("Expected the original fine liquid grid")
        return a

    v = read("Current", frame)
    q = (vertices - ORIGIN) / DX
    p = q - LOW
    margin = np.minimum(p, np.array(v.shape[:0:-1], "f4") - 1 - p).min(axis=1)
    weight = np.clip(margin / 3, 0, 1)
    flow = np.zeros_like(q)
    live = weight > 0
    flow[live] = np.stack([lookup(a, p[live]) for a in v], axis=1) * 0.1
    outer = weight < 1
    first = max(frame - 1, 1)
    last = min(frame + 1, 480)
    a = normal_flow(
        read("Liquid", frame),
        read("Liquid", first),
        read("Liquid", last),
        q[outer],
        (last - first) / 24,
    )
    a *= np.minimum(1.0, 12.7 / np.maximum(1.0e-7, np.linalg.norm(a, axis=1)))[:, None]
    flow[outer] += (a - flow[outer]) * (1 - weight[outer, None])
    if not np.isfinite(flow).all() or not live.any():
        raise ValueError("Unregistered current")
    return flow, int(live.sum())
