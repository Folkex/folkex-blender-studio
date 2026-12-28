# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Wet-window registration, matter balance and directional checks."""

import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from lens_optics import MIDDLE, rays, render
from lens_spray import COUNT, DEPTH, FPS, GRAVITY, ballistic
from lens_spray import test_bundle as crossings
from wet_glass import merge, simulate, splash, target


class Slipstream(unittest.TestCase):
    def test_constant_drag(self):
        t = np.array([0.0, 0.2, 0.7])
        v = np.array([[3.0, 5.0, 1.0]])
        # At terminal velocity the drag exactly cancels the gravitational force.
        wind = v - GRAVITY / 2.5
        solution = ballistic(t, 2.5, wind, v)
        expected = t[:, None] * v
        np.testing.assert_allclose(solution, expected, atol=1.0e-7)

    def test_a_fast_front_crossing_between_frames(self):
        camera = np.zeros((COUNT, 4, 3))
        camera[:, :3, :] = np.eye(3)
        speed = np.tile([0.0, 0.0, -100.0], (COUNT, 1))
        camera[:, 3, :] = speed * np.arange(COUNT)[:, None] / FPS
        p = np.array([[0.0, 0.0, -20.0 - DEPTH], [0.048, 0.0, -20.0 - DEPTH]])
        # The second crosses the plane just outside the window.
        good, contact = crossings(p, np.zeros_like(p), np.ones((2, 1)), -GRAVITY, 0, camera, speed)
        np.testing.assert_array_equal(good, [0])
        self.assertAlmostEqual(contact[0, 0], 0.2, places=6)
        self.assertLess(abs(contact[0, 3]), 0.00001)
        self.assertAlmostEqual(contact[0, 6], 100.0)

    def test_splash(self):
        for r in [0.11, 0.42, 1.0]:
            a = splash(
                [200, 190, 1, 2, 0.0, 0.0, r, 14.0, -6.0, 106.0], 8, 12, np.random.default_rng(3)
            )
            self.assertAlmostEqual((a[:, 4] ** 3).sum(), r**3)
            self.assertEqual(len(set(a[:, 6])), len(a))

    def test_merge_preserves_volume_and_momentum(self):
        a = np.array(
            [
                [0, 0, 2, 7, 0.5, 1, 18, 1, 0],
                [0.7, 0.2, 8, 1, 0.85, 1, 19, 2, 0],
                [8, 9, 5, 1, 0.8, 1, 20, 3, 0],
            ],
            float,
        )

        def sums(a):
            return a[:, 4] ** 3 @ np.column_stack([np.ones(len(a)), a[:, :4]])

        initial = sums(a)
        log = []
        result = merge(a, 31, log)
        self.assertEqual(len(result), 2)
        self.assertEqual(log[0][1:3], (19, 18))
        np.testing.assert_allclose(initial, sums(result))

    def test_pinning_and_airflow(self):
        a = np.zeros((2, 9))
        a[:, 4] = [0.09, 0.95]
        right = np.array([15.0, 0.0, 104.0, 0, 9.8, 0.0, 0.0])
        force = target(a, right)
        np.testing.assert_array_equal(force[0], 0)
        self.assertGreater(force[1, 1], 0.0)
        self.assertGreater(force[1, 0], 0.0)
        self.assertEqual(target(a, right, air=0)[1, 0], 0.0)
        self.assertEqual(target(a, right, gravity=0)[1, 1], 0.0)
        self.assertGreater(force[1, 0], target(a, right * 0.5)[1, 0])

    def test_no_premature_drop_and_budget(self):
        hits = [[473.51, 460, 3, 1, 0.0, 0.0, 0.92, 7.0, -5.0, 110.0]]
        a, log = simulate(hits, np.tile([12.0, 9.0, 104.0, 0.0, 9.8, 0.0, 0.0], (COUNT, 1)))
        self.assertEqual(len(a["beads473"]), 0)
        self.assertGreater(len(a["beads474"]), 1)
        v = np.array(log["values"])
        np.testing.assert_allclose(v[:, 5], v[:, 6:].sum(axis=1), atol=1.0e-10)

    def test_flat_and_curved(self):
        x, y = np.array([11.0, MIDDLE[0], 1189.0]), np.array([200.0, MIDDLE[1], 697.0])
        u, v, *_ = rays(x, y, 0.0, 0.0)
        np.testing.assert_allclose(u, x, atol=1.0e-9)
        np.testing.assert_allclose(v, y, atol=1.0e-9)
        a, b, *_ = rays(x, y, 0.2, 0.0)
        self.assertGreater(a[1], x[1])
        self.assertAlmostEqual(b[1], y[1])

    def test_require_registered_range_and_mode(self):
        for mode, start, end in [("Wet", 0, 480), ("Wet", 20, 19), ("../escape", 1, 2)]:
            with self.assertRaises(ValueError):
                render(None, None, mode, start, end)


if __name__ == "__main__":
    unittest.main()
