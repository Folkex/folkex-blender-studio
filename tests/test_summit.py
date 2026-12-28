# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Scale invariance and delivery tests for the registered UHD camera."""

import importlib.util
import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from lens_optics import calibration, film, height_field, optics, rays
from linear_camera import display_pair, split_tone
from summit_camera import develop, weather

CV = importlib.util.find_spec("cv2") is not None


class Summit(unittest.TestCase):
    def test_pupil(self):
        s, pixels, focal, mid = calibration(2160, 3840)
        self.assertEqual(s, 3)
        self.assertEqual(pixels, 3 * calibration(720, 1280)[1])
        self.assertEqual(focal, 3 * calibration(720, 1280)[2])
        np.testing.assert_equal(mid, [1919.5, 1079.5])
        with self.assertRaises(ValueError):
            calibration(2160, 3841)

    def test_refraction(self):
        _, _, focal, center = calibration(2160, 3840)
        x = np.array([220.0, 400.0, 950.0])
        y = np.array([60.0, 325.0, 680.0])
        a = rays(x, y, 0.09, -0.16)
        b = rays(3 * x + 1, 3 * y + 1, 0.09, -0.16, focal, center)
        for j in [0, 1]:
            np.testing.assert_allclose(3 * a[j] + 1, b[j], atol=0.0001)
        for j in range(2, 6):
            np.testing.assert_allclose(a[j], b[j], atol=0.0001)

    def test_local_grade(self):
        a = np.random.default_rng(53).uniform(0, 8, (312, 136, 3)).astype("f4")
        a[55, 60] = 1600.0
        a[100] = 0
        expected = display_pair(split_tone(a * 2**-0.13, 0.78))
        actual = develop(a, -0.13, 0.78)
        for i in (0, 1):
            np.testing.assert_equal(expected[i], actual[i])
        np.testing.assert_allclose(expected[2], actual[2], rtol=0.00001)

    def test_reject_proxy(self):
        with self.assertRaises(ValueError):
            weather(np.zeros((720, 1280, 3), "f4"), None, 1, None)

    @unittest.skipUnless(CV, "Camera runtime required")
    def test_scaled_cover(self):
        pond = np.zeros((360, 640), "f4")
        lines = np.array([[0.0, 0.0, 0.1, 0.2, 0.2]], "f4")
        film(pond, lines)
        self.assertGreater(float(pond.max()), 0)
        h, field = height_field(np.empty((0, 9), "f4"), pond)
        wet, shift, coverage = optics(
            np.full((360, 640, 3), 2.5, "f4"), h, field, 0.7, scene_linear=True
        )
        self.assertTrue(np.isfinite(wet).all())
        self.assertEqual(wet.shape, (360, 640, 4))
        self.assertGreater(coverage, 0)
        self.assertGreaterEqual(shift, 0)


if __name__ == "__main__":
    unittest.main()
