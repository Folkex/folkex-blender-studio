# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Numerical fixtures for light transport, close contacts, drainage and coalescence."""

import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from rafts import evolve, exchange, merge, pairs
from spectrum import INDICES, LOSS, shift


class Prism(unittest.TestCase):
    def test_refraction_offsets(self):
        self.assertTrue(np.all(np.diff(INDICES) > 0))
        self.assertTrue(np.all(np.diff(LOSS) < 0))
        self.assertTrue(np.all(np.diff(shift(0.6, 0.9)) < 0))
        np.testing.assert_allclose(shift(0.4, 1.5), 3.0 * shift(0.4, 0.5))
        np.testing.assert_array_equal(shift(1.0, 8.0), 0.0)
        with self.assertRaises(ValueError):
            shift(-1.0, 1.0)

    def test_all_pairs_agree_with_brute_force(self):
        rng = np.random.default_rng(30)
        for n in [0, 1, 20, 247]:
            p = rng.random((n, 3)) * [0.12, 0.14, 0.03]
            r = rng.uniform(0.001, 0.012, n)
            got = pairs(p, r)
            dist = np.linalg.norm(p[:, None] - p[None, :], axis=2)
            expected = np.argwhere(np.triu(dist < r[:, None] + r[None, :], k=1))
            self.assertEqual(len(got), len(expected))
            self.assertEqual(set(map(tuple, got)), set(map(tuple, expected)))

    def test_equal_centres_separate_layers(self):
        p = np.array([[0.0, 0.0, 1.0], [0.0, 0.0, 1.0], [0.0, 0.0, 2.0]])
        self.assertEqual(pairs(p, np.full(3, 0.005)).tolist(), [[0, 1]])

    def test_multiple_contacts_cannot_empty_donor(self):
        v = np.full(60, 8.0)
        v[0] = 1.0
        before = v.sum()
        exchange(v, np.zeros(59, int), np.arange(1, 60), np.ones(59))
        self.assertAlmostEqual(v.sum(), before)
        self.assertAlmostEqual(v[0], 0.93)
        self.assertTrue((v[1:] > 8.0).all())

    def test_strongest_pair_has_priority(self):
        ij = np.array([[0, 1], [1, 2], [2, 3], [0, 3]])
        self.assertEqual(list(merge(ij, np.array([0.4, 0.9, 0.1, 0.2]))), [(1, 2), (0, 3)])

    def step(self, state, links, second=0.004):
        rows = np.array(
            [
                [a, 55.65 + dx, 126.55, 0.0, r, 0.0, 0.0, 0.18, 0.05, 1.0, 0.4]
                for a, dx, r in [(40001, 0.0, 0.006), (40002, second, 0.004)]
            ]
        )
        z = np.zeros((240, 220))
        return evolve(rows, state, links, z, z - 1.0)

    def test_rendered_contacts_remain_tangent(self):
        # A double correction (separation and a compressed cap) used to open a gap.
        spheres, _, _, _, _ = self.step({}, {}, 0.012)
        self.assertEqual(len(spheres), 2)
        span = np.linalg.norm(spheres[0, :3] - spheres[1, :3])
        self.assertLessEqual(span, spheres[:, 3].sum())
        self.assertGreater(span, 0.012)

    def test_transient_touch_is_not_a_merge(self):
        state = {}
        _, info, links, events, err = self.step(state, {})
        self.assertGreater(info[0, 3], 0.0)
        self.assertLess(err, 1.0e-12)
        self.assertEqual(events, [])
        _, _, links, events, _ = self.step(state, links, 0.19)
        self.assertEqual(links, {})
        self.assertEqual(events, [])

    def test_sustained_touch_preserves_proxy_volume(self):
        state, links = {}, {}
        results = []
        for _ in range(6):
            spheres, info, links, events, err = self.step(state, links, 0.0)
            self.assertAlmostEqual(info[:, 1].sum(), 0.006**3 + 0.004**3, places=16)
            self.assertLess(err, 1.0e-12)
            results.append(len(events))
        self.assertEqual(results[:2], [0, 0])
        self.assertEqual(sum(results), 1)
        self.assertEqual(len(spheres), 1)
        self.assertTrue(np.isfinite(spheres).all())
        self.assertAlmostEqual(np.linalg.norm(spheres[0, 9:]), info[0, 4], places=4)
