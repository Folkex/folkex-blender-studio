# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""An original sensitometric print curve and a separate 1000 nit PQ viewing transform."""

import numpy as np

Y = np.array([0.0722, 0.7152, 0.2126], dtype="f4")
# Linear sRGB/Rec.709 to BT.2020, both D65, in BGR channel order.
WIDE = np.array(
    [[0.895595, 0.088013, 0.016392], [0.011362, 0.919540, 0.069098], [0.043313, 0.329283, 0.627404]],
    dtype="f4",
)


def density(light):
    """A three-layer negative with a base density, toe, linear region and shoulder."""
    stops = np.log2(np.maximum(light, 1e-9) / 0.18)
    speed = np.array([-0.032, 0.0, 0.057], "f4")
    slope = np.array([0.625, 0.661, 0.675], "f4")
    return 0.12 + 2.23 / (1.0 + np.exp(-(stops + speed - 0.44) * slope))


def negative(light):
    """Develop and print to normalized SDR display code values."""
    # Limit the dye separation at extreme luminance, leaving the core near neutral.
    positive = np.maximum(light, 0.0)
    y = (positive @ Y)[:, :, None]
    bleach = 0.045 + 0.48 * y / (y + 5.0)
    d = density(positive + bleach * (y - positive))
    image = (d - 0.12) / 2.23
    return image * np.array([0.957, 0.977, 0.984], "f4") + np.array([0.029, 0.014, 0.009], "f4")


def print16(code):
    return np.rint(65535 * np.clip(code, 0.0, 1.0)).astype("u2")


def st2084(nits):
    p = np.power(np.clip(nits * 0.0001, 0, 1), 2610.0 / 16384)
    return np.power((3424.0 / 4096 + 2413.0 / 128 * p) / (1.0 + 2392.0 / 128 * p), 2523.0 / 32)


def pq(light):
    """Rec.2020 PQ full-range RGB for a subsequent high-bit-depth YUV conversion."""
    wide = np.maximum(light, 0.0) @ WIDE.T
    # A common gain keeps hue constant and maps 1.0 neutral to 203 nits.
    peak = wide.max(axis=2, keepdims=True)
    display = wide * (1000.0 / (peak + (1000.0 / 203 - 1.0)))
    return print16(st2084(display))
