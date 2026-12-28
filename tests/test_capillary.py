# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""SI-scale contact tests that do not require the licensed shore."""

import math
import unittest
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

spec = spec_from_file_location(
    "capillary",
    Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts/capillary.py",
)
c = module_from_spec(spec)
spec.loader.exec_module(c)


class Contacts(unittest.TestCase):
    def test_join_is_symmetric(self):
        for a, b in ((0.001, 0.009), (0.002, 0.002), (0.004, 0.006)):
            r, w = c.merged(a, b)
            r2, w2 = c.merged(b, a)
            self.assertAlmostEqual(w + w2, 1.0)
            self.assertAlmostEqual(r, r2)
            self.assertAlmostEqual(c.volume(r) / (c.volume(a) + c.volume(b)), 1.0, places=13)

    def test_fragmentation_conserves_water(self):
        for f in (0.0001, 0.08, 0.205, 0.7, 0.99):
            a, b = c.partition(0.007, f)
            r, w = c.merged(a, b)
            self.assertAlmostEqual(r, 0.007, places=14)
            self.assertAlmostEqual(w, f, places=14)

    def test_pinning_and_relaxation(self):
        pinned = c.response(0.0006, 7.0, 0.0, 0.6, 1.0, 0.02)
        large = c.response(0.008, 7.0, 0.0, 0.6, 1.0, 0.02)
        self.assertEqual(pinned[0], 0.0)
        self.assertGreater(large[0], 0.0)
        self.assertLess(pinned[2], large[2])
        self.assertTrue(0 < large[1] < 1.0)

    def test_stronger_interface_resists_motion(self):
        weak = c.response(0.004, 8.0, 0.3, 0.5, 0.05, 0.04, sigma=0.04)
        strong = c.response(0.004, 8.0, 0.3, 0.5, 0.05, 0.04, sigma=0.1)
        for j in (0, 2, 3, 4):
            self.assertGreater(weak[j], strong[j])

    def test_static_and_understrained_beads_do_not_split(self):
        self.assertEqual(c.shed(0.01, 1.0, 0.0, 43.0), 0.0)
        self.assertEqual(c.shed(0.007, 0.3, 24, 6), 0.0)
        self.assertEqual(c.shed(0.002, 1.0, 24, 6), 0.0)
        self.assertTrue(0.08 < c.shed(0.007, 0.91, 24, 6) < 0.22)

    def test_film_withdrawal(self):
        r = 0.005
        total = 0.0
        for i in range(200):
            r, v = c.deposit(r, 0.003)
            total += v
        self.assertAlmostEqual((c.volume(r) + total) / c.volume(0.005), 1.0, places=11)
        self.assertGreater(total, 0.0)
        self.assertEqual(c.deposit(r, 0.0)[1], 0.0)

    def test_shape_volume_is_invariant(self):
        for strain in (0, 0.2, 0.8, 1.0, 1.4):
            dims = c.footprint(0.007, strain, 1.0)
            self.assertAlmostEqual(math.prod(dims) / 0.007**3, 1.0, places=13)
            self.assertLess(math.prod(c.footprint(0.007, strain, 0.05)), math.prod(dims))

    def test_surface_detail_is_stable_and_size_filtered(self):
        a = c.relief(1.0, 2.0, 3.0, 0.002)
        self.assertEqual(a, c.relief(1.0, 2.0, 3.0, 0.002))
        b = c.relief(1.0, 2.0, 3.0, 0.009)
        self.assertGreater(math.hypot(*a[:2]), math.hypot(*b[:2]))

    def test_invalid_inputs(self):
        for r in (float("nan"), float("inf"), 0.0, -1.0):
            with self.assertRaises(ValueError):
                c.volume(r)
        for v in (-1.0, 0.0, 1.0, float("nan")):
            with self.assertRaises(ValueError):
                c.partition(0.004, v)
        with self.assertRaises(ValueError):
            c.deposit(0.001, -0.5)
        with self.assertRaises(ValueError):
            c.response(0.002, 1.0, 0.1, 0.15, 1.0, 0.01, sigma=0.0)
