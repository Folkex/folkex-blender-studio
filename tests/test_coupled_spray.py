# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Feedback, byte layout, replay and input checks for the waterline stage."""

import importlib.util
import tempfile
import unittest
from pathlib import Path

try:
    import numpy as np
except ImportError:
    np = None

ROOT = Path(__file__).resolve().parents[1] / "skills" / "folkex-blender-studio" / "scripts"


@unittest.skipIf(np is None, "requires NumPy")
class WakeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        spec = importlib.util.spec_from_file_location("wake", ROOT / "coupled_spray.py")
        cls.wake = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cls.wake)
        cls.driver = np.tile([10.0, 6.0, 2.0, -0.5, 545.0, 5.0, 0.0011, 5.4], (480, 1))
        cls.bands = [[0.3, 1, 19.0 + k, 0.05] for k in range(5)]

    def test_contact_exchanges_opposite_momentum(self):
        w = self.wake
        a = np.array([5.0, -3.0, -18.0])[:, None, None]
        b = np.array([-0.3, 0.8, 1.2])[:, None, None]
        before = a * w.AIR + b * w.WATER
        energy = (a * a * w.AIR + b * b * w.WATER).sum()
        impulse = w.exchange(a, b)
        w.transfer(a, b, impulse, True)
        np.testing.assert_allclose(a * w.AIR + b * w.WATER, before, atol=1.0e-11)
        self.assertGreater(a[2, 0, 0], -18.0)
        self.assertLess(b[2, 0, 0], 1.2)
        self.assertLess((a * a * w.AIR + b * b * w.WATER).sum(), energy)
        np.testing.assert_array_equal(w.exchange(a, a), 0)

    def test_impulses_survive_collisions_in_one_cell(self):
        p = np.array([[1.0, 3.0, 0.0], [-7.0, 1.0, 0.3], [3.0, 0.4, -0.1]])
        grid = self.wake.deposit([3, 3, 16], p)
        np.testing.assert_allclose(grid.sum(axis=(1, 2)), p.sum(axis=1))
        np.testing.assert_allclose(grid[:, 0, 3], p[:, :2].sum(axis=1))

    def test_feedback_moves_both_fields(self):
        def run(**flags):
            return self.wake.solve(self.driver, self.bands, n=128, frames=4, **flags)

        two = run()
        one = run(feedback=False)
        off = run(forcing=False)
        self.assertEqual(off["emitted_kg"], 0.0)
        self.assertEqual(off["peak_interface_m"], 0.0)
        self.assertLess(two["peak_interface_m"], one["peak_interface_m"])
        self.assertGreater(two["values"][0][3], one["values"][0][3])
        self.assertGreater(two["returned"], 0)
        self.assertAlmostEqual(
            two["emitted_kg"],
            two["deposited_kg"] + two["outside_lifetime_kg"] + two["live_kg"],
            places=8,
        )
        self.assertLess(two["max_drag_scatter_residual_Ns"], 1.0e-10)
        self.assertEqual(two, run())

    def test_bounds_and_recorded_output(self):
        with tempfile.TemporaryDirectory() as folder:
            temp = Path(folder)
            out = temp / "Result"
            with self.assertRaises(ValueError):
                self.wake.solve(self.driver, self.bands, out, temp, n=96, frames=1)
            self.assertFalse(out.exists())
            np.full((576, 192, 4), 128, dtype="u1").tofile(temp / "wave-000.rgba")
            self.wake.solve(self.driver, self.bands, out, temp, n=96, frames=1)
            self.assertEqual((out / "Interface/Wake-0001.tga").stat().st_size, 18 + 96 * 128 * 3)
            self.assertEqual((out / "Spray.mdd").stat().st_size, 12 + 96 * 12)
            self.assertEqual((out / "waves/wave-000.rgba").stat().st_size, 576 * 192 * 4)
            with self.assertRaises(FileExistsError):
                self.wake.solve(self.driver, self.bands, out, temp, n=96, frames=1)
        for a in [self.driver[:-1], self.driver * float("nan")]:
            with self.assertRaises(ValueError):
                self.wake.solve(a, self.bands, n=96, frames=1)
