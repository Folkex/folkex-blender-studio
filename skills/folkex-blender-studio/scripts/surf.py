# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Depth-limited spilling crests and transported whitewater on a registered coastal grid."""

import json
import struct
from pathlib import Path

import numpy as np


def smooth(x):
    f = np.clip(x, 0, 1)
    return f * f * (3 - 2 * f)


def distance(mask, dx, dy, reach):
    """Anisotropic eight-neighbour distance with closed outer boundaries."""
    field = np.where(mask, 0.0, reach).astype("f4")
    diagonal = np.hypot(dx, dy)
    for _ in range(int(np.ceil(reach / min(dx, dy)))):
        p = np.pad(field, 1, mode="edge")
        field = np.minimum.reduce(
            [
                field,
                dx + np.minimum(p[1:-1, :-2], p[1:-1, 2:]),
                dy + np.minimum(p[:-2, 1:-1], p[2:, 1:-1]),
                diagonal + np.minimum.reduce([p[2:, 2:], p[:-2, 2:], p[2:, :-2], p[:-2, :-2]]),
            ]
        )
    return field


def advance(foam, feed, incoming, mix, dt, life):
    """Upwind transport, exponential decay and a saturating source in units per second."""
    stored = (foam + mix * (incoming - foam)) * np.exp(-dt / life)
    return stored + (1.0 - stored) * (-np.expm1(-dt * feed))


def lookup(x, axis):
    i = np.clip(np.searchsorted(axis, x) - 1, 0, len(axis) - 2)
    return i, np.clip((x - axis[i]) / (axis[i + 1] - axis[i]), 0.0, 1.0)


def floor_level(x, y, h):
    a, u = lookup(x, h[0, :, 0])
    b, v = lookup(y, h[:, 0, 1])
    z = h[:, :, 2]
    low = z[b, a] * (1 - u) + z[b, a + 1] * u
    high = z[b + 1, a] * (1 - u) + z[b + 1, a + 1] * u
    return (1 - v) * low + v * high


def footprints(x, y, dx, dy, rocks):
    """Project the evaluated rock vertices that intersect or protrude through the surface."""
    top = np.full(x.shape, -50.0, dtype="f4")
    for pts, transform in rocks:
        q = pts @ transform[:3, :3].T + transform[:3, 3]
        q = q[(q[:, 2] > -1.15) & (q[:, 2] < 2.7)]
        row = np.rint((q[:, 1] - y[0, 0]) / dy).astype(int)
        col = np.rint((q[:, 0] - x[0, 0]) / dx).astype(int)
        ok = (row >= 0) & (col >= 0) & (row < x.shape[0]) & (col < x.shape[1])
        np.maximum.at(top, (row[ok], col[ok]), q[ok, 2])
    return top


def bake(folder, bed, water, rocks, frames=480, fps=24):
    """Store only active vertices as [shoreward shift, foam fraction, vertical offset]."""
    if not 1 <= frames <= 480 or fps != 24:
        raise ValueError("Use the registered shot clock")
    folder = Path(folder)
    if any((folder / item).exists() for item in ("Surf.mdd", "Beach.npz", "Surf.json")):
        raise FileExistsError("Use a fresh surf cache directory")
    if water.shape != (1352, 315, 3):
        raise ValueError("Unexpected water topology")
    x, y = water[16:1317, 32:283, :2].transpose(2, 0, 1).astype("f4")
    dx, dy = 1.6, 2.0
    if (
        not np.allclose((x[0, 0], y[0, 0]), (-200.0, -150.0))
        or not np.allclose(np.diff(x, axis=1), dx, atol=0.0001)
        or not np.allclose(np.diff(y, axis=0), dy, atol=0.0001)
    ):
        raise ValueError("Different water registration")
    rock = footprints(x, y, dx, dy, rocks)
    z = floor_level(x, y, bed)
    solid = np.maximum(z, rock) >= -0.18
    d = distance(solid, dx, dy, 26.0) - distance(~solid, dx, dy, 26.0)
    # Smooth only the distance gradient, retaining actual rock contact.
    for _ in range(2):
        p = np.pad(d, 1, mode="edge")
        d = 0.5 * d + 0.125 * (p[1:-1, 2:] + p[1:-1, :-2] + p[2:, 1:-1] + p[:-2, 1:-1])
    sy, sx = np.gradient(d, dy, dx)
    norm = np.maximum(np.hypot(sy, sx), 0.18)
    nx, ny = -sx / norm, -sy / norm
    valid = (d < 24) & (d > -7) & (z < 4)
    iy, ix = np.where(valid)
    n = len(iy)
    if not n:
        raise ValueError("Empty shore")
    ids = np.zeros(water.shape[:2], dtype="i4")
    ids[16 + iy, 32 + ix] = np.arange(1, n + 1)
    dirs = np.zeros_like(water, dtype="f4")
    dirs[16 + iy, 32 + ix, 0] = nx[valid]
    dirs[16 + iy, 32 + ix, 1] = ny[valid]
    mapping = ids[16:1317, 32:283]
    u, v = nx[valid], ny[valid]
    # Clamp boundary indices only at the computational edge. Index zero is open water.
    incoming_x = mapping[iy, np.clip(ix - np.sign(u).astype(int), 0, x.shape[1] - 1)]
    incoming_y = mapping[np.clip(iy - np.sign(v).astype(int), 0, x.shape[0] - 1), ix]
    kx, ky = np.abs(u) / dx, np.abs(v) / dy
    speed = np.maximum(0.001, kx + ky)
    ax = kx / speed
    d, x, y, bed_depth = d[valid], x[valid], y[valid], -z[valid].astype("f4")
    band = smooth((23.0 - d) / 10) * smooth((d + 6.0) / 4.0)
    shallow = smooth((10.0 - bed_depth) / 9.0)
    contact = np.exp(-np.square(d / 3.9))
    # Shoreward crests steepen on the shoal. A plunging lip is outside this model.
    phase = (
        2
        * np.pi
        * (d / 14.7 + 0.065 * np.sin(x * 0.243 - y * 0.138) + 0.051 * np.sin(y * 0.48 + x * 0.22))
    )
    group = x * 0.09 + y * 0.058
    transport = np.minimum(0.9, (1.15 + 0.78 * shallow) * speed / fps)
    life = 1.2 + 3.35 * contact + 1.4 * shallow
    foam = np.zeros(n + 1, dtype="f4")
    record = np.zeros((n + 1, 3), dtype=">f4")
    metrics = []
    np.savez(folder / "Beach.npz", index=ids, directions=dirs)
    with (folder / "Surf.mdd").open("xb") as out:
        out.write(struct.pack(">ii", frames, n + 1))
        out.write((np.arange(frames) / fps).astype(">f4").tobytes())
        for f in range(-8 * fps, frames):
            t = f / fps
            wave = phase + t * 1.81 + 0.23 * np.sin(0.15 * y - 0.12 * x + 1.7 * t)
            set_height = (
                0.75 + 0.15 * np.cos(group - 0.69 * t) + 0.1 * np.cos(0.29 * y + 0.19 * x - 1.13 * t)
            )
            crest = np.square(0.5 + 0.5 * np.cos(wave))
            breaking = smooth((d + 4.0) / 5.0) * smooth((17.0 - d) / 10.0)
            spilling = smooth((crest - 0.39) / 0.53) * breaking * set_height
            runup = smooth((d + 6.0) / 5.0) * band
            height = (
                runup
                * set_height
                * (0.24 + 0.48 * breaking)
                * (
                    crest
                    - 0.29
                    + 0.105 * np.sin(2 * wave)
                    + 0.15 * np.cos(0.12 * x - 0.43 * y + 2.37 * t)
                )
            )
            feed = band * (spilling * (2.65 + 1.18 * shallow) + contact * (0.33 + crest * 1.49))
            incoming = ax * foam[incoming_x] + (1.0 - ax) * foam[incoming_y]
            foam[1:] = advance(foam[1:], feed, incoming, transport, 1 / fps, life)
            if f < 0:
                continue
            record[1:, 0] = -0.36 * runup * np.sin(wave) * set_height
            record[1:, 1] = np.clip((0.84 * foam[1:] + 0.72 * spilling) * band, 0, 1)
            record[1:, 2] = height
            if not np.isfinite(record).all():
                raise ArithmeticError("Non-finite surf")
            out.write(record.tobytes())
            metrics.append(
                [f + 1, float(height.max()), int((record[:, 1] > 0.4).sum()), float(foam.mean())]
            )
    summary = dict(
        frames=frames,
        fps=fps,
        warmup=8 * fps,
        vertices=n,
        rocks=int((rock > -0.18).sum()),
        values=metrics,
        columns=["frame", "max_added_height_m", "foam_over_40pct", "mean_storage"],
    )
    (folder / "Surf.json").write_text(json.dumps(summary))
    return summary
