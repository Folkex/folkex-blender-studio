# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Small synthetic fixtures for surface optics, gas release and foam accounting."""

import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from caustic import optics
from entrainment import Air
from whitecaps import ANCHOR, STEP, deposit, envelope, interface, stream


class Bank(unittest.TestCase):
    def test_normal_incidence(self):
        ct, passage = optics(1.0)
        self.assertEqual(ct, 1.0)
        self.assertAlmostEqual(1.0 - passage, ((1.333 - 1) / (1.333 + 1)) ** 2)

    def test_refraction(self):
        ct, passage = optics(0.3)
        self.assertGreater(ct, 0.3)
        self.assertAlmostEqual(1.0 - 0.3**2, (1 - ct**2) * 1.333**2)
        self.assertLess(passage, optics(1.0)[1])
        self.assertAlmostEqual(optics(0.0)[1], 0.0)
        with self.assertRaises(ValueError):
            optics(1.2)

    def test_contact(self):
        z = np.zeros((240, 220))
        z[:, 190:] = np.arange(30) * 0.1
        bed = np.full_like(z, -1.0)
        bed[222:224, 177:179] = 0.0
        xy = ANCHOR + (np.array([[178, 223], [181, 223], [200, 226], [20, 15]]) + 0.5) * STEP
        h, n, wet = interface(z, bed, xy)
        np.testing.assert_array_equal(wet, [False, True, False, False])
        self.assertAlmostEqual(h[2], 1.0)
        np.testing.assert_allclose(np.linalg.norm(n, axis=1), 1.0)
        np.testing.assert_allclose(n[1], [0.0, 0.0, 1.0])

    def test_drain(self):
        a = np.array([-0.02, 0.0, 0.09, 0.28, 0.47, 0.99, 1.0, 1.1])
        values = envelope(a, 1.0)
        self.assertEqual(values[0], 0.0)
        self.assertEqual(values[1], 0.0)
        self.assertTrue(np.all(np.diff(values[2:-1]) < 0))
        self.assertEqual(values[-1], 0.0)
        self.assertEqual(envelope(0.51, 0.5), 0.0)
        self.assertGreater(envelope(0.51, 1.0), 0.0)

    def test_subpixel_addition(self):
        xy = ANCHOR + np.array([[0.14, 0.16], [0.14, 0.16]])
        grid = deposit((20, 20), xy, np.array([0.15, 0.85]))
        self.assertEqual(np.count_nonzero(grid), 4)
        self.assertAlmostEqual(grid.sum(), 1.0)
        np.testing.assert_allclose(grid[7:9, 6:8], 0.25, atol=1.0e-6)

    def test_only_air_exits(self):
        z = np.zeros((8, 8, 8), "f4")
        wall = np.zeros_like(z, bool)
        wall[:, :, 5:] = True
        velocity = np.zeros((*z.shape, 3), "f4")

        def init():
            state = Air(4)
            state.p[:] = [[2.0, 2.0, 2.0], [3.0, 3.0, 3.0], [5.0, 5.0, 5.0], [0.0, 0.0, 0.0]]
            state.life[:] = [1.0, 0.001, 1.0, 1.0]
            state.r[:] = 0.002
            return state

        seen = []
        a = init().advance(z, velocity, wall, on_exit=lambda step, ids, *args: seen.extend(ids))
        b = init().advance(z, velocity, wall)
        self.assertEqual(seen, [0])
        np.testing.assert_array_equal(a[0], b[0])
        self.assertEqual(a[1:], b[1:])

    def test_cache_order(self):
        with TemporaryDirectory() as tmp:
            d = Path(tmp)
            (d / "Events").mkdir()
            a = np.arange(18).reshape(2, 9).astype("f4")
            np.savez(d / "Events/Frame-0001.npz", Crown=a)
            np.savez(d / "Events/Frame-0002.npz", Crown=a[:0])
            stream(d, "Crown", [2, 0], 3)
            data = np.fromfile(d / "Crown.mdd", dtype=">f4", offset=16).reshape(2, 3, 2, 3)
            np.testing.assert_array_equal(data[0, 1], a[:, 3:6])
            np.testing.assert_array_equal(data[1, 1], 0.0)
