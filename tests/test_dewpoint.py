# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Focus, pupil and dew balance fixtures that run with NumPy only."""

import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from focus_drive import drive, meter, optics
from lens_climate import disk
from lens_optics import MIDDLE
from lens_spray import DEPTH
from window_dew import balance, dewpoint, saturation


class Dewpoint(unittest.TestCase):
    def test_ignore_isolated_flash(self):
        cold = (0.0, 0.0, -1)
        peak = (3.0, 1.0, 5)
        trial = [cold, peak, peak, cold] * 12
        self.assertEqual(list(drive(trial)), [(False, 0.0)] * len(trial))

    def test_slew_and_reacquisition(self):
        a = list(drive([(0.0, 0.0, -1)] * 5 + [(2.5, 0.43, 7)] * 40 + [(0.2, 0.1, 3)] * 55))
        x = np.array([r[1] for r in a])
        self.assertTrue(a[7][0])
        self.assertEqual(min(x), 0.0)
        self.assertEqual(max(x), 1.0)
        self.assertEqual(a[-1], (False, 0.0))
        self.assertLess(np.max(np.abs(np.diff(x))), 0.155)

    def test_short_occlusion(self):
        a = list(drive([(2.0, 0.5, 1)] * 30 + [(0.0, 0.0, -1)] * 3 + [(2.0, 0.5, 1)] * 10))
        self.assertTrue(all(lock for lock, _ in a[2:]))

    def test_meter_prefers_centre(self):
        a = np.zeros((2, 9))
        a[:, 4] = 0.6
        a[0, :2] = [28.0, 10.0]
        a[:, 6] = [1, 2]
        self.assertEqual(meter(a, MIDDLE)[2], 2)
        self.assertEqual(meter(a[:0], MIDDLE)[2], -1)

    def test_breathing_stops(self):
        self.assertEqual(optics(37.0, 0.0), (37.0, 1.0, 0.0))
        d, scale, radius = optics(37.0, 1.0)
        self.assertAlmostEqual(d, DEPTH)
        self.assertAlmostEqual(scale, 1.023)
        self.assertTrue(15.0 < radius < 17.0)
        self.assertEqual(optics(37.0, 1.0, breathing=0.0)[1], 1.0)
        with self.assertRaises(ValueError):
            optics(DEPTH, 0.05)

    def test_disk_integrates_one(self):
        for radius in [0.0, 0.3, 1.2, 7.0, 16.08]:
            k = disk(radius)
            np.testing.assert_allclose(k, k[::-1, ::-1])
            self.assertAlmostEqual(float(k.sum()), 1.0, places=6)
            self.assertTrue(np.min(k) >= 0.0)
        with self.assertRaises(ValueError):
            disk(-0.01)

    def test_dew_boundary(self):
        t = np.array([1.0, 7.0, 23.0])
        np.testing.assert_allclose(dewpoint(t, 1.0), t)
        self.assertTrue(np.all(dewpoint(t, 0.7) < t))
        self.assertTrue(np.all(np.diff(saturation(t)) > 0))

    def test_no_condensation_on_warm_dry_glass(self):
        a, gain, loss = balance(np.zeros(4), 0.83 * saturation(11.0), 11.0, 5.0, 1.0)
        np.testing.assert_array_equal(a, 0.0)
        np.testing.assert_array_equal(loss, 0.0)
        self.assertEqual(float(gain), 0.0)

    def test_cooling_deposits_and_heating_dries(self):
        mass = np.array([0.0, 0.2, 300.0])
        wet, gain, loss = balance(mass, saturation(11.0), 6.0, 5.0, 1.0)
        self.assertTrue(np.all(wet > mass))
        np.testing.assert_allclose(wet, mass + gain - loss)
        dry, _, loss = balance(wet, saturation(11.0), 21.0, 5.0, 1.0)
        self.assertTrue(np.all(dry >= 0.0))
        self.assertTrue(np.all(loss <= wet))
        np.testing.assert_allclose(wet, dry + loss)

    def test_air_enhances_evaporation(self):
        m = np.array([34.0, 52.0])
        still = balance(m, saturation(8.0), 17.0, 1.0, 1.0)[0]
        moving = balance(m, saturation(8.0), 17.0, 6.0, 1.0)[0]
        self.assertTrue(np.all(moving < still))


if __name__ == "__main__":
    unittest.main()
