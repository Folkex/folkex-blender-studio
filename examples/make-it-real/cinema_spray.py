# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Build an MDD particle cache in Blender coordinates from the low-flight measurements."""

import json
import struct
import sys
from pathlib import Path

import numpy as np


def simulate(out, signal, bands, n=16000):
    if signal.shape != (480, 8) or not np.isfinite(signal).all():
        raise ValueError("Check the matched low-pass spray signal")
    if np.any(signal[:, 4] <= 0) or np.any(signal[:, 7] <= 0):
        raise ValueError("Check the recorded temperature and aircraft clearance")
    band = np.asarray(bands, dtype=float)
    if band.ndim != 2 or len(band) < 5 or band.shape[1] != 4 or not np.isfinite(band).all():
        raise ValueError("Expected the matched wave spectrum")
    if np.any(band[:, 2] <= 0) or np.any(np.hypot(band[:, 0], band[:, 1]) == 0):
        raise ValueError("Check the wavelength and direction")
    rng = np.random.default_rng(422)
    side = np.where(np.arange(n) % 2 == 0, -1.0, 1.0)
    phase = rng.random(n)
    rand = rng.random((5, 32, n))

    def sea(x, y, t):
        height = 0.0
        for i, (a, b, length, w) in enumerate(bands[:5]):
            k = 2 * np.pi / length
            u = np.clip((5.0 - 0.25 * length) / (0.53 * length), 0, 1)
            amp = 0.94 * w * (1 - u * u * (3.0 - 2 * u))
            height += amp * np.sin(
                k * (a * x - b * y) / np.hypot(a, b) - np.sqrt(9.81 * k) * t + i * 2.456
            )
        return height

    with out.open("xb") as file:
        file.write(struct.pack(">ii", 480, n))
        (np.arange(480) / 24.0).astype(">f4").tofile(file)
        for frame in range(480):
            time = frame / 24.0
            age = np.mod(phase + time / 0.68, 1.0) * 0.68
            birth = time - age
            noise, size, spread, jitter, drive = rand[
                :, np.floor(phase + time / 0.68).astype(int), np.arange(n)
            ]
            f = np.clip(24.0 * birth, 0, 479)
            i = f.astype(int)
            gas = (
                signal[i] * (1.0 - (f - i)[:, None])
                + signal[np.minimum(i + 1, 479)] * (f - i)[:, None]
            ).T
            ax = 30.6 * np.cos(0.425 * birth)
            length = np.hypot(102.0, ax)
            fx = ax / length
            fy = 102.0 / length
            k = np.where(side < 0, gas[0], gas[1])
            wing = gas[7] + side * 5.9 * np.sin(0.397 * np.sin(0.68 * birth + 0.23))
            energy = np.clip(
                (0.67 + 0.032 * k) * np.sqrt(gas[4] / 540.0) * np.sqrt(5.4 / np.maximum(2.0, wing)),
                0.53,
                1.7,
            )
            streak = np.sin(43.0 * birth + side * 0.7) + 0.56 * np.sin(89.0 * birth + side * 2.0)
            tip = (4.7 + 2.32 * (noise - 0.5) + 0.39 * streak) * side
            delay = 4.25 + jitter * 3.7 + 0.31 * wing
            x = 72.0 * np.sin(0.425 * birth) + fy * tip - fx * delay
            y = 80.0 + 102.0 * birth - fx * tip - fy * delay
            crest = sea(x, y, birth)
            pulse = np.clip(
                0.95 + 0.18 * streak + 0.34 * crest + 0.08 * (gas[6] * 1e3 - 1.0), 0.35, 1.4
            )
            drag = 1.3 + 3.2 * (1 - size)
            tau = (1 - np.exp(-drag * age)) / drag
            outflow = energy * (2.4 + drive * 10.8) * side
            rear = 3.0 + 12.0 * jitter
            x += (fy * outflow - fx * rear) * tau + gas[2] * (age - tau)
            y += (-fx * outflow - fy * rear) * tau - gas[3] * (age - tau)
            z = (
                crest
                + 0.04
                + gas[5] * 0.001
                + energy * (3.3 + spread**2 * 10.4) * pulse * tau
                - 9.81 * (age - tau) / drag
            )
            z = np.where((age < 0.38) & (z > sea(x, y, time)), z, -4.0)
            np.column_stack((x, y, z)).astype(">f4").tofile(file)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    simulate(
        folder / "Spray.mdd",
        np.fromfile(sys.argv[2], "<f4").reshape(480, 8),
        json.loads((folder / "film.json").read_text())["bands"],
    )
