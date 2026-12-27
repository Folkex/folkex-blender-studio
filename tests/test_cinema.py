# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Check the low flight cache without requiring Blender or commercial assets."""

import importlib.util
import struct
import tempfile
import unittest
from pathlib import Path

try:
    import numpy as np
except ImportError:
    np = None


@unittest.skipIf(np is None, "requires NumPy")
class CinemaCache(unittest.TestCase):
    def setUp(self):
        path = Path(__file__).resolve().parents[1] / "examples/make-it-real/cinema_spray.py"
        spec = importlib.util.spec_from_file_location("cinema_spray", path)
        self.study = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.study)
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.out = Path(work.name) / "Spray.mdd"
        self.bands = [[1, 0, 24 + i, 0.06] for i in range(5)]
        self.signal = np.tile([7, 8, 2.1, -1.0, 530, 4, 0.001, 5.4], (480, 1))

    def test_cache_timing_orientation_and_preservation(self):
        self.study.simulate(self.out, self.signal, self.bands, 64)
        data = self.out.read_bytes()
        self.assertEqual(struct.unpack(">ii", data[:8]), (480, 64))
        times = np.frombuffer(data, dtype=">f4", offset=8, count=480)
        np.testing.assert_allclose(times, np.arange(480) / 24.0, atol=1.0e-6)
        points = np.frombuffer(data, dtype=">f4", offset=8 + 4 * 480).reshape(480, 64, 3)
        self.assertTrue(np.isfinite(points).all())
        self.assertTrue((points[-1, :, 1] > 2000).all())
        self.assertTrue((points[0, :, 1] < 80).all())
        self.assertTrue((points[:, :, 2] > 0).any())
        self.assertTrue((points[:, :, 2] == -4).any())
        self.study.simulate(self.out.with_suffix(".second"), self.signal, self.bands, 64)
        self.assertEqual(self.out.with_suffix(".second").read_bytes(), data)
        with self.assertRaises(FileExistsError):
            self.study.simulate(self.out, self.signal, self.bands, 64)

    def test_reject_bad_frames_before_writing(self):
        for col, val in ((4, -3), (7, 0), (2, np.nan)):
            bad = self.signal.copy()
            bad[40, col] = val
            with self.assertRaises(ValueError):
                self.study.simulate(self.out, bad, self.bands, 4)
        with self.assertRaises(ValueError):
            self.study.simulate(self.out, self.signal[:-1], self.bands, 4)
        with self.assertRaises(ValueError):
            self.study.simulate(self.out, self.signal, [[0, 0, 2, 0.1]] * 5, 4)
        self.assertFalse(self.out.exists())
