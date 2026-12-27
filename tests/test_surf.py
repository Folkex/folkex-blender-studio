# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Numerical checks for the registered breaker study. No licensed assets required."""

import json
import struct
import tempfile
import unittest
from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

try:
    import numpy as np
except ImportError:
    np = None

if np is not None:
    spec = spec_from_file_location(
        "coast", Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts/surf.py"
    )
    coast = module_from_spec(spec)
    spec.loader.exec_module(coast)


@unittest.skipIf(np is None, "NumPy is required for the shoreline")
class BreakerTest(unittest.TestCase):
    def test_distance_has_metric_and_boundaries(self):
        m = np.zeros((5, 6), bool)
        m[0, 0] = True
        d = coast.distance(m, 3, 4, 14)
        self.assertEqual(d[1, 1], 5)
        self.assertEqual(d[0, 1], 3)
        self.assertEqual(d[1, 0], 4)
        self.assertEqual(d[0, -1], 14)
        self.assertEqual(d[-1, 0], 14)

    def test_memory_without_new_foam(self):
        current = coast.advance(1, 0, 0, 0, 1, 4.0)
        self.assertAlmostEqual(current, np.exp(-0.25))
        for _ in range(3):
            current = coast.advance(current, 0, 0, 0, 1, 4.0)
        self.assertAlmostEqual(current, 1 / np.e)

    def test_transport_and_bounds(self):
        foam = np.array([0.0, 1.0, 0.0, 0.0])
        moved = coast.advance(foam, 0, np.roll(foam, 1), 1.0, 1 / 24.0, 4.0)
        self.assertEqual(np.argmax(moved), 2)
        self.assertTrue(np.all(moved >= 0))
        self.assertLessEqual(coast.advance(0.9, 500, 0.9, 0.1, 0.4, 10), 1.0)

    def test_rock_projection_excludes_submerged_and_remote_vertices(self):
        xx, yy = np.meshgrid(np.arange(4.0), np.arange(5.0))
        points = np.array([[2, 1, 0.25], [0, 1, -5], [-10, 2, 0], [0, 1, 0.8], [1, 2, 18.0]])
        transform = np.eye(4)
        transform[0, 3] = 1
        out = coast.footprints(xx, yy, 1.0, 1.0, [(points, transform)])
        self.assertEqual((out > 0).sum(), 2)
        self.assertAlmostEqual(out[1, 3], 0.25)
        self.assertAlmostEqual(out[1, 1], 0.8)

    def test_nonuniform_terrain_registration(self):
        xx, yy = np.meshgrid([0.0, 1.0, 5.0], [0.0, 3.0, 8.0])
        height = np.stack([xx, yy, xx + 2.0 * yy], axis=2)
        z = coast.floor_level(np.array([1.0, 3.0, 4.0]), np.array([0.0, 5.0, 7.0]), height)
        np.testing.assert_allclose(z, [1, 13, 18])

    def test_bad_timing_or_registration(self):
        for frames, fps in [(0, 24), (481, 24), (100, 30)]:
            with self.assertRaises(ValueError):
                coast.bake(".", None, None, [], frames=frames, fps=fps)
        with self.assertRaises(ValueError):
            coast.bake(".", None, np.zeros((12, 14, 3)), [])

    def test_coast_stream_and_dry_boundary(self):
        # One short synthetic peninsula on the fixed grid keeps CI independent of the private rig.
        xx, yy = np.meshgrid(np.linspace(-200, 200, 251), np.linspace(-150, 2450, 1301))
        water = np.zeros((1352, 315, 3), dtype="f4")
        water[16:1317, 32:283, :2] = np.stack([xx, yy], axis=-1)
        h = np.stack((xx, yy, 6.0 - np.hypot(xx, yy - 20.0)), axis=2)
        with tempfile.TemporaryDirectory() as tmp:
            dst = Path(tmp)
            result = coast.bake(dst, h, water, [], frames=3)
            self.assertEqual(result["frames"], 3)
            self.assertTrue(result["vertices"] > 10)
            with np.load(dst / "Beach.npz") as data:
                ids = data["index"]
                self.assertEqual(ids[0, 0], 0)
                self.assertGreater(ids.max(), 0)
                self.assertTrue(np.isfinite(data["directions"]).all())
            raw = (dst / "Surf.mdd").read_bytes()
            frames, count = struct.unpack_from(">ii", raw)
            self.assertEqual((frames, count), (3, int(ids.max()) + 1))
            cache = np.frombuffer(raw, dtype=">f4", offset=8 + 4 * frames).reshape(frames, count, 3)
            self.assertTrue(np.isfinite(cache).all())
            self.assertTrue(np.all(cache[:, 0, :] == 0))
            self.assertTrue(np.all((cache[:, :, 1] >= 0) & (cache[:, :, 1] <= 1)))
            self.assertGreater(cache[0, :, 1].max(), 0.7)
            self.assertGreater(np.max(np.abs(cache[2] - cache[0])), 0.02)
            self.assertEqual(json.loads((dst / "Surf.json").read_text())["warmup"], 192)
            with self.assertRaises(FileExistsError):
                coast.bake(dst, h, water, [], frames=3)


if __name__ == "__main__":
    unittest.main()
