# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Transient, reduced-order condensation on a cooled, ventilated optical window."""

import copy
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_optics import MIDDLE, PIXELS, opencv
from lens_spray import COUNT, FPS

SHAPE = (180, 320)
DT = 1 / FPS
AIR = 11.0
WATER = 4.5


def saturation(celsius):
    return 6.112 * np.exp(17.62 * celsius / (243.12 + celsius))


def dewpoint(temperature, humidity):
    b = np.log(humidity * saturation(temperature) / 6.112)
    return 243.12 * b / (17.62 - b)


def balance(mass, vapour, temperature, exchange, nuclei, dt=DT):
    """Nonnegative condensate in mg/m². Positive mass flux releases latent heat."""
    pressure = vapour - saturation(temperature)
    delta = dt * exchange * np.maximum(pressure, 0) * nuclei
    loss = np.minimum(
        mass, -dt * exchange * np.minimum(pressure, 0) * (0.45 + 0.55 * np.minimum(mass * 0.07, 1.0))
    )
    return mass + delta - loss, delta, loss


def material(shape):
    cv = opencv()
    rng = np.random.default_rng(6430)
    y, x = np.mgrid[-1 : 1 : complex(shape[0]), -1 : 1 : complex(shape[1])].astype("f4")

    def noise(size):
        a = rng.normal(size=size).astype("f4")
        return cv.resize(a, shape[::-1], interpolation=cv.INTER_CUBIC)

    variation = (
        0.48 * noise((4, 8)) + 0.27 * noise((13, 22)) + 0.11 * noise((48, 72)) + 0.05 * noise(shape)
    )
    rim = 0.5 * (x**4 + y**4)
    return x, y, variation, rim, np.exp(0.41 * variation).astype("f4")


def forcing(parent):
    # Build the humidity and cooling inputs once for all ablations.
    cv = opencv()
    rows = json.loads((parent / "Wet.json").read_text())
    hits = json.loads((parent / "Hits.json").read_text())["values"]
    impact = np.zeros((COUNT, *SHAPE), "f4")
    dose = np.zeros(COUNT)
    for h in hits:
        i = int(np.ceil(h[0])) - 1
        point = np.rint((np.array(h[4:6]) * PIXELS + MIDDLE) / 4).astype(int)
        cv.circle(impact[i], tuple(point), int(6 + 9 * h[6]), float(h[6]), -1)
        dose[i] += h[6] ** 2
    cache = np.load(parent / "Wet.npz", allow_pickle=False)
    pulse = 0.0
    for i, wind in enumerate(rows["forces"]):
        pulse += DT * (dose[i] * FPS - pulse / 0.75)
        wet = np.zeros(SHAPE, "f4")
        for b in cache[f"beads{i + 1}"]:
            point = tuple(np.rint((b[:2] * PIXELS + MIDDLE) / 4).astype(int))
            cv.circle(wet, point, max(1, int(PIXELS * 0.59 * b[4])), 1.0, -1)
        wash = cv.GaussianBlur(wet, (0, 0), 0.94)
        chill = cv.GaussianBlur(impact[i], (0, 0), 9.0)
        yield wind, 1 - np.exp(-pulse * 0.62), chill, wash
    cache.close()


class Window:
    def __init__(self, heater=True, air=True):
        self.heater = heater
        self.air = air
        self.on = False
        self.power = 0.0
        self.x, self.y, self.delta, self.edge, self.nuclei = material(SHAPE)
        self.t = 10.3 - 0.68 * self.edge + 0.22 * self.delta
        self.mass = np.zeros(SHAPE, "f4")
        self.rh = np.full(SHAPE, 0.71, "f4")
        self.rows = []

    def step(self, wind, pulse, chill, wash):
        cv = opencv()
        lateral = np.hypot(wind[0] + 11 * self.x, wind[1] + 10 * self.y)
        flow = (0.52 * wind[2] / 105 + 0.025 * lateral) * float(self.air)
        # Heat from a clear resistive coating is triggered by the measured film load.
        if self.heater:
            if self.mass.mean() > 15.0:
                self.on = True
            elif self.mass.mean() < 0.5 and pulse < 0.28:
                self.on = False
        self.power += DT * (int(self.on) - self.power) / 0.63
        target = 0.71 + 0.282 * pulse
        self.rh += DT * (target - self.rh) * (0.48 + 2.25 * flow)
        self.rh = np.clip(self.rh + 0.32 * chill, 0.01, 0.999)
        diffuser = cv.GaussianBlur(self.t, (5, 5), 1.18) - self.t
        heat = self.power * (2.85 - 0.94 * self.edge + 0.18 * self.delta)
        ambient = (AIR - self.t) * (0.086 + 0.265 * flow)
        # Cool mist and large deposited beads extract sensible heat from the pane.
        cooling = (WATER - self.t) * (
            0.50 * pulse * (0.91 + 0.54 * self.edge - 0.23 * self.delta) + 0.56 * wash
        )
        self.t += (
            DT * (heat + ambient + cooling - 0.43 * self.edge + 0.20 * self.delta)
            + 0.51 * diffuser
            - 2.2 * chill
        )
        pressure = self.rh * saturation(AIR)
        exchange = 1.65 + 5.6 * flow
        initial = self.mass
        mass, gain, loss = balance(initial, pressure, self.t, exchange, self.nuclei)
        cleared = 0.77 * wash * mass
        self.mass = np.maximum(0.0, mass - cleared)
        self.t += 0.0036 * (gain - loss)
        residual = np.abs((initial + gain - loss - cleared) - self.mass).max()
        if residual > 1.0e-4 or not np.isfinite(self.mass).all():
            raise ArithmeticError("Film balance")
        self.rows.append(
            [
                len(self.rows) + 1,
                float(pulse),
                float(self.rh.mean()),
                float(self.t.mean()),
                float(dewpoint(AIR, self.rh).mean()),
                float(self.power),
                float(self.mass.mean()),
                float(np.max(self.mass)),
                float(gain.mean()),
                float(loss.mean()),
                float(cleared.mean()),
                float((self.mass > 7.0).mean()),
            ]
        )
        return self.mass


def solve(source, d):
    cv = opencv()
    cv.setNumThreads(2)
    main = Window()
    inputs = list(forcing(source / "Slipstream"))
    if len(inputs) != COUNT:
        raise ValueError("Incomplete flow record")
    maps = {"Dew": np.stack([main.step(*args) for args in inputs])}
    modes = {"Dew": main}
    # Fork identical glass, humidity and controller states at the measured peak.
    peak = int(np.argmax([row[6] for row in main.rows]))
    base = Window()
    for args in inputs[: peak + 1]:
        base.step(*args)
    for name in ("NoHeat", "NoFlow"):
        w = copy.deepcopy(base)
        if name == "NoHeat":
            w.heater = False
            w.on = False
        else:
            w.air = False
        modes[name] = w
        maps[name] = maps["Dew"].copy()
        for i in range(peak + 1, COUNT):
            maps[name][i] = w.step(*inputs[i])
    columns = [
        "frame",
        "spray_load",
        "relative_humidity",
        "glass_C",
        "dew_C",
        "heater",
        "film_mg_m2",
        "max_film_mg_m2",
        "deposited",
        "evaporated",
        "swept",
        "fraction_above_7",
    ]
    for name, w in modes.items():
        np.save(d / (name + ".npy"), maps[name])
        (d / (name + ".json")).write_text(
            json.dumps(
                dict(
                    fork_after_frame=peak + 1,
                    columns=columns,
                    heater_enabled=w.heater,
                    flow_enabled=w.air,
                    values=w.rows,
                ),
                indent=1,
            )
        )
        print(name, "peak", max(w.rows, key=lambda v: v[6])[:8], "end", w.rows[-1][6])


if __name__ == "__main__":
    solve(Path(sys.argv[1]), Path(sys.argv[2]))
