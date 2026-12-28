# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Portable shoreline tests using synthetic masks and impacts."""

import tempfile
import unittest
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

try:
    import numpy as np
except ImportError:
    np = None


def local(name, folder):
    spec = spec_from_file_location(name, Path(__file__).resolve().parents[1] / folder / (name + ".py"))
    mod = module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


if np is not None:
    flip = local("shore_flip", "skills/folkex-blender-studio/scripts")
    cache = local("bank_cache", "examples/make-it-real")


@unittest.skipIf(np is None, "NumPy is required")
class ShoreTest(unittest.TestCase):
    def pool(self):
        mask = np.ones(flip.DIMS, dtype="u1")
        mask[5:19, 45:55, 31:46] = 0
        mask[6:18, 50, 33:36] = 2
        return mask

    def test_particles_are_stratified_and_no_solid_is_seeded(self):
        m = self.pool()
        points = flip.seed(m)
        np.testing.assert_array_equal(points, flip.seed(m))
        self.assertTrue(points.flags.c_contiguous)
        self.assertEqual(len(points), 8 * (m[:16] == 0).sum())
        self.assertEqual(points.dtype, np.float32)
        self.assertTrue((m[tuple(points.astype(int).T[::-1])] == 0).all())
        cubes = np.floor(2 * points).astype(int)
        self.assertEqual(len(np.unique(cubes, axis=0)), len(points))

    def test_closed_edges_and_materials(self):
        for index, value in [((0, 9, 5), 0), ((6, -1, 8), 0), ((4, 6, -1), 0), ((6, 7, 8), 3)]:
            mask = self.pool()
            mask[index] = value
            with self.assertRaises(ValueError):
                flip.seed(mask)
        with self.assertRaises(ValueError):
            flip.seed(self.pool().astype("f4"))

    def test_reject_unregistered_data_before_loading_gpu(self):
        with tempfile.TemporaryDirectory() as t:
            file = Path(t) / "bank.npz"
            mask = self.pool()
            d = np.zeros_like(mask, dtype="f4")
            np.savez(file, mask=mask, dx=0.2, origin=cache.O, rock_sdf=d)
            self.assertEqual(flip.geometry(file)[1].shape, mask.shape)
            for origin, field in [
                (cache.O + 0.2, d),
                (cache.O, np.full_like(d, np.nan)),
                (cache.O, d.T),
            ]:
                np.savez(file, mask=mask, dx=0.2, origin=origin, rock_sdf=field)
                with self.assertRaises(ValueError):
                    flip.geometry(file)
            with self.assertRaises(FileExistsError):
                flip.solve(file, Path(t))

    def test_substeps_and_blend(self):
        flip.validate(480, 152, 3, 34, 0.94)
        for bad in [
            (481, 0, 2, 5, 0.5),
            (10, 0, 2.5, 26, 0.9),
            (1, 1, 1, 32, 0.94),
            (1, 0, 3, 0, 0.5),
            (1, 0, 3, 34, float("nan")),
        ]:
            with self.assertRaises(ValueError):
                flip.validate(*bad)

    def test_water_film_drains_and_fades(self):
        dry = np.zeros((9, 6, 6), dtype="f4")
        impact = dry.copy()
        impact[6, 3, 3] = 5.0
        rock = dry.copy()
        rock[6, 3, 4] = 0.68
        wet = cache.retain(dry, 0.91, 0.2, dry, impact, rock)
        self.assertGreater(wet[6, 3, 3], 0.7)
        self.assertEqual(wet[6, 3, 4], 0)
        self.assertEqual(wet[4, 3, 3], 0)
        later = cache.retain(wet, 0.91, 0.2, dry, dry, rock)
        self.assertGreater(later[4, 3, 3], 0.4)
        self.assertLess(later.max(), wet.max())
        self.assertEqual(later[8, 3, 3], 0)
        for _ in range(128):
            later = cache.retain(later, 0.91, 0.2, dry, dry, rock)
        self.assertLess(later.max(), 0.00001)

    def test_exposed_impact_launches_and_deposits(self):
        spray = cache.Splash()
        water = np.zeros(flip.DIMS, dtype="f4")
        mask = water.astype("u1")
        trace = water.copy()
        impacts = np.array([[80, 70, 18, 7, 0, -1, 0, 2], [90, 70, 18, 0.5, 0, -1, 0, 1]], dtype="f4")
        wind = np.array([3, 0, 0], dtype="f4")
        self.assertEqual(spray.advance(impacts, mask, water + 1.0, wind, trace), (0, 0, 0))
        eligible, launched, active = spray.advance(impacts, mask, water, wind, trace)
        self.assertEqual(eligible, 1)
        self.assertGreater(launched, 0)
        self.assertEqual(launched, active)
        mask[:] = 2
        self.assertEqual(spray.advance(impacts[:0], mask, water, wind, trace), (0, 0, 0))
        self.assertGreater(trace.sum(), 0)
        self.assertTrue((spray.xyz[:, 2] == -30.0).all())
