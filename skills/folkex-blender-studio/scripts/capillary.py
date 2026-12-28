# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Reduced contact-line dynamics for water beads on a resolved solid (SI units)."""

import math

SIGMA = 0.072
RHO = 998.0
K = 4.0 * math.pi / 3.0


def volume(r):
    if not math.isfinite(r) or r <= 0:
        raise ValueError("Radius must be positive and finite")
    return K * r**3


def merged(a, b):
    """Equivalent radius and mass fraction of the second parent."""
    v1, v2 = volume(a), volume(b)
    return ((v1 + v2) / K) ** (1 / 3), v2 / (v1 + v2)


def partition(r, fraction):
    volume(r)
    if not 0 < fraction < 1:
        raise ValueError("Split ratio is outside the open unit interval")
    return r * (1 - fraction) ** (1 / 3), r * fraction ** (1 / 3)


def response(r, g, speed, hysteresis, strain, dt, sigma=SIGMA):
    """Use tangent gravity, contact-angle hysteresis and a capillary recovery time.

    Hysteresis is the receding minus advancing contact-angle cosine.
    Time and shape multipliers model substrate friction at the scale of the shot.
    """
    if sigma <= 0 or dt <= 0 or not 0 <= hysteresis <= 2:
        raise ValueError("Invalid interface parameters")
    mass = RHO * volume(r)
    release = max(0.0, g - 2 * sigma * r * hysteresis / mass)
    drag_time = min(0.050, 0.010 + 5.3 * r)
    target = release * drag_time
    weber = RHO * speed * speed * 2 * r / sigma
    bond = RHO * g * r * r / sigma
    tau = math.sqrt(RHO * r**3 / sigma)
    equilibrium = min(1.40, 0.043 * bond + 0.071 * weber)
    strain = equilibrium + (strain - equilibrium) * math.exp(-dt / max(0.004, 1.55 * tau))
    return target, 1 - math.exp(-dt / drag_time), strain, weber, bond


def shed(r, strain, weber, bond):
    """Shot-calibrated trailing neck release. A static large drop cannot shed."""
    if r < 0.0046 or strain < 0.76 or weber < 9 or weber + 0.72 * bond < 18:
        return 0.0
    return min(0.205, 0.086 + 0.007 * (weber + 0.72 * bond - 18))


def footprint(r, strain, life):
    # Use the same volume Jacobian at every elongation before the final fade.
    height = 0.76
    stretch = 1 + strain
    side = (height * stretch) ** -0.5
    size = r * min(1.0, max(0.0, life * 5))
    return side * size, stretch * size, side * height * size


def deposit(r, travel):
    """Finite transfer to a narrow film, returned as radius and film volume."""
    if travel < 0:
        raise ValueError("Negative path length")
    before = volume(r)
    film = min(before * 0.12, travel * 1.05 * r * 0.000016)
    return ((before - film) / K) ** (1 / 3), film


def orthogonal_section(p, n, v, width):
    sideways = v.cross(n).normalized()
    mid = p + n * 0.00022
    edge = p + n * 0.000058
    return edge - sideways * width, mid, edge + sideways * width


def relief(x, y, z, r):
    """Correlated unresolved slope and pinning in world space, averaged across the footprint."""
    a = math.sin(89 * x - 112 * y + 76 * z)
    b = math.sin(166 * z + 141 * x + 45 * y)
    c = math.cos(61 * x + 138 * y - 109 * z)
    d = math.sin(237 * y - 183 * z + 120 * x)
    f = 1 / (1 + (r / 0.0055) ** 2)
    return (
        f * (0.39 * a + 0.2 * b + 0.17 * d),
        f * (0.27 * b + 0.35 * c - 0.19 * d),
        0.36 * a + 0.27 * c + 0.33 * d,
    )
