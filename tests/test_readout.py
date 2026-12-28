# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Numerical tests for sub-frame timing, multi-surface reflection and photon response."""

import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from film_sensor import FULL_WELL, PRINT, collect, gain_from_ev, mosaic
from internal_light import PATHS, path_matrix, surface, system, translate
from row_scan import displacement, row_times


class Readout(unittest.TestCase):
    def test_centered_row_clock(self):
        times = row_times(721)
        self.assertEqual(times[360], 0.0)
        self.assertAlmostEqual(float(times[-1] - times[0]), 24 * 0.0176)
        np.testing.assert_allclose(times, -times[::-1])
        with self.assertRaises(ValueError):
            row_times(300, 24, 50)

    def test_static_and_zero_duration(self):
        motion = np.ones((24, 12, 2))
        np.testing.assert_array_equal(
            displacement(motion, -motion, row_times(24, readout=0.0), 1.0), 0.0
        )
        np.testing.assert_array_equal(displacement(motion * 0, motion * 0, row_times(24), 1.0), 0.0)

    def test_pan_direction(self):
        right = np.zeros((9, 5, 2))
        right[:, :, 0] = 12.0
        delta = displacement(-right, right, row_times(9, 25, 20), 2.0)
        self.assertEqual(delta[0, 0, 0], 6.0)
        self.assertEqual(delta[-1, 0, 0], -6.0)
        self.assertFalse(delta[:, :, 1].any())

    def test_reversible_surfaces(self):
        for j in range(8):
            np.testing.assert_allclose(
                surface(j, 1, False) @ surface(j, -1, False), np.eye(2), atol=1e-12
            )
            np.testing.assert_allclose(
                surface(j, 1, True) @ surface(j, -1, True), np.eye(2), atol=1e-12
            )

    def test_infinity_focus(self):
        m, t = path_matrix()
        film = translate(-m[0, 0] / m[1, 0]) @ m
        self.assertAlmostEqual(film[0, 0], 0.0)
        self.assertAlmostEqual(film[0, 1], 29.701, places=3)
        self.assertTrue(np.all((t > 0) & (t < 1)))

    def test_reflection_path_counts_and_power(self):
        self.assertEqual(len(set(PATHS)), 36)
        self.assertEqual(sum(len(p) == 2 for p in PATHS), 28)
        a = system(0.0)
        self.assertTrue(np.all(a[:, 1:] > 0))
        self.assertLess(a[28:, 2:].max(), a[:28, 2:].min())
        self.assertFalse(np.allclose(system(1.0)[:, :2], a[:, :2]))
        with self.assertRaises(ValueError):
            path_matrix([2])
        with self.assertRaises(ValueError):
            path_matrix([1, 6])

    def test_rggb_sampling(self):
        p = np.zeros((4, 6, 3))
        p[:] = [11, 22, 33]
        a = mosaic(p)
        np.testing.assert_array_equal(a[:2, :2], [[33, 22], [22, 11]])
        with self.assertRaises(ValueError):
            mosaic(p[:3])

    def test_photon_variance_and_bias(self):
        rng = np.random.default_rng(42)
        residual = []
        for level in (80.0, 2500.0):
            sample = collect(np.full((300, 300), level), 4.0, rng, 1.0, 0.0)
            self.assertLess(abs(float(sample.mean()) - level), 0.65)
            residual.append(sample.var())
        self.assertGreater(residual[1], residual[0] * 17)
        self.assertLess(abs(residual[1] - 2500.0), 90.0)

    def test_seed_and_saturation(self):
        signal = np.full((40, 50), FULL_WELL * 2)

        def run(seed):
            return collect(signal, 4.0, np.random.default_rng(seed), 1.0, 0.0)

        np.testing.assert_array_equal(run(11), run(11))
        self.assertFalse(np.array_equal(run(11), run(12)))
        self.assertLessEqual(np.max(run(11)), FULL_WELL + 32.0)

    def test_gain_and_tone_curve(self):
        self.assertGreater(gain_from_ev(0.35), gain_from_ev(-0.15))
        self.assertTrue(np.all(np.diff(PRINT.astype(int)) >= 0))
        self.assertGreater(PRINT[0], 0)
        self.assertLess(PRINT[-1], 255)


if __name__ == "__main__":
    unittest.main()
