# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Tests for the fine bank and secondary air, without production assets."""

import io
import struct
import unittest
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

try:
    import numpy as np
except ImportError:
    np = None


def local(name):
    spec = spec_from_file_location(
        name,
        Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts" / (name + ".py"),
    )
    m = module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


if np is not None:
    air = local("entrainment")
    solver = local("shore_flip")


@unittest.skipIf(np is None, "NumPy required")
class FineWater(unittest.TestCase):
    def test_grid_extents_and_seed_plane(self):
        dims = tuple(k * 2 for k in solver.DIMS)
        grid = np.ones(dims, dtype="u1")
        grid[30:36, 3:13, 5:16] = 0
        self.assertRaises(ValueError, solver.seed, grid)
        p = solver.seed(grid, fine=True)
        self.assertEqual(len(p), 2 * 10 * 11 * 8)
        self.assertTrue((p[:, 2] < 32).all())
        np.testing.assert_allclose(np.asarray(dims[::-1]) * air.CELL, [32.0, 38.4, 8.0])

    def test_sample_xyz(self):
        z, y, x = np.indices((7, 8, 9))
        v = x + 10 * y + 100 * z
        p = np.array([[2.125, 3.25, 5.5]])
        np.testing.assert_allclose(air.sample(v, p), [584.625])
        np.testing.assert_allclose(air.sample(np.stack([x, y, z], -1), p), p)

    def test_entry_and_drag(self):
        radii = np.array([0.0008, 0.0016, 0.0032, 0.009])
        self.assertTrue((np.diff(air.rise(radii)) > 0).all())
        self.assertLessEqual(air.rise(radii).max(), 0.29)

    def test_flat_water_and_plunging_crest(self):
        density = np.zeros((10, 11, 12), dtype="u1")
        solid = density.astype(bool)
        flow = np.zeros((*density.shape, 3), "f4")
        density[:5] = 128
        cloud = air.Air(10)
        data, n, live = cloud.advance(density, flow, solid)
        self.assertEqual((n, live), (0, 0))
        self.assertFalse(data[10:].any())
        density = np.zeros((35, 18, 18), dtype="u1")
        density[:27] = 128
        solid = np.zeros_like(density, dtype=bool)
        flow = np.zeros((*density.shape, 3), "f4")
        flow[26, :, :, 2] = -2.0
        data, n, live = cloud.advance(density, flow, solid)
        self.assertTrue(0 < n == live <= 10)
        self.assertEqual((data[10:, 0] > 0).sum(), n)
        _, new, alive = cloud.advance(density, flow, ~solid)
        self.assertEqual((new, alive), (0, 0))

    def test_steady_buoyancy_and_surface_exit(self):
        flow = np.zeros((12, 12, 12, 3), "f4")
        water = np.full(flow.shape[:3], 128, dtype="u1")
        walls = np.zeros_like(water, dtype=bool)
        cloud = air.Air(3)
        cloud.life[0] = 0.8
        cloud.p[0] = [5.0, 6.0, 6.0]
        cloud.r[0] = 0.005
        data, _, n = cloud.advance(water, flow, walls)
        self.assertEqual(n, 1)
        self.assertGreater(cloud.p[0, 2], 6.0)
        self.assertLess(cloud.r[0], 0.005)
        self.assertGreater(data[3, 0], data[3, 2])
        _, _, n = cloud.advance(water * 0, flow, walls)
        self.assertEqual(n, 0)

    def test_parcel_clock(self):
        f = io.BytesIO()
        air.mdd_header(f, 480, 65536)
        h = f.getvalue()
        self.assertEqual(len(h), 1928)
        self.assertEqual(struct.unpack(">ii", h[:8]), (480, 65536))
        np.testing.assert_allclose(np.frombuffer(h[8:], ">f4"), np.arange(480) / 24)
