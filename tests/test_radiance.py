# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Checks for linear compositing, changing topology and HDR output."""

import importlib.util
import sys
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from light_transport import transport, verify_tail
from linear_camera import display_pair, film_nits, negative, over, split_tone
from surface_motion import lookup, normal_flow

CV = importlib.util.find_spec("cv2") is not None


class Radiance(unittest.TestCase):
    def test_cell_coordinates(self):
        z, y, x = np.indices((8, 12, 13), dtype="f4")
        q = np.array([[0.3, 2.7, 3.4], [5.5, 2, 1], [10, 10, 5]], "f4")
        np.testing.assert_allclose(lookup(3 * x - 2 * y + z, q), q @ np.array([3, -2, 1]), atol=1.0e-5)

    def test_plane_speed(self):
        z, y, x = np.indices((8, 12, 13), dtype="f4")
        q = np.array([[2.3, 3, 3.4], [5.5, 2, 1], [10, 10, 5]], "f4")
        field = x * 20
        # Two cells in a tenth of a second at 0.1 m per cell.
        v = normal_flow(field, field + 20, field - 20, q, 0.1)
        np.testing.assert_allclose(v[:, 0], 2, atol=0.015)
        self.assertFalse(v[:, 1:].any())
        np.testing.assert_array_equal(normal_flow(field, field, field, q, 0.1), 0)

    def test_tail(self):
        m = np.eye(4)
        m[3, 2] = -1000
        poses = [[None, None, m] for _ in range(480)]
        self.assertGreater(verify_tail(poses), 800)
        poses[212] = [None, None, np.eye(4)]
        with self.assertRaises(ValueError):
            verify_tail(poses)

    def test_unbounded_layers(self):
        light = np.full((6, 6, 3), 40.0, "f4")
        layer = np.zeros((6, 6, 4), "f4")
        layer[:, :, 3] = 0.25
        layer[:, :, :3] = 6
        np.testing.assert_allclose(over(light, layer), 36)
        self.assertTrue((split_tone(light, 0.78) > 10.0).all())
        with self.assertRaises(ValueError):
            over(light, layer.astype("u1"))

    def test_hdr_print(self):
        x = np.geomspace(0.0001, 80, 160, dtype="f4")[:, None, None] * np.ones((1, 2, 3), "f4")
        n = film_nits(negative(x))
        self.assertTrue(np.all(np.diff(n, axis=0) > 0))
        self.assertGreater(n[-1].min(), 900)
        self.assertLessEqual(n.max(), 1000)
        a, b, stats = display_pair(x)
        self.assertEqual(b.dtype, np.uint16)
        self.assertGreater(stats[0], 900.0)
        self.assertTrue((np.diff(b.astype("i4"), axis=0) >= 0).all())
        self.assertFalse(np.array_equal(a, b))

    @unittest.skipUnless(CV, "Camera runtime required")
    def test_water_and_cloud(self):
        from row_scan import grid

        xy = grid(8, 6)
        a = np.full((6, 8, 3), 12.0, "f4")
        a[2, 4] = 50.0
        w = np.zeros((6, 8, 4), "f4")
        w[:, :, 3] = 0.5
        w[:, :, 0] = 2
        shift = np.zeros_like(xy)
        shift[:, :, 0] = 1
        image = transport(a, w, shift, xy)
        np.testing.assert_allclose(image[2, 3], [25, 25, 27])
        np.testing.assert_allclose(image[2, 4], [6, 6, 8])
        w[0, 0, 3] = 1.1
        with self.assertRaises(ValueError):
            transport(a, w, shift, xy)

    @unittest.skipUnless(CV, "Camera runtime required")
    def test_condensation_and_wet_pane(self):
        from lens_climate import scatter, texture
        from lens_optics import optics

        a = np.full((720, 1280, 3), 12, "f4")
        mass = np.full((180, 320), 18, "f4")
        veil = scatter(a, mass, 0.8, 1.01, texture(), scene_linear=True)
        self.assertGreater(veil[:, :, :3].max(), 2)
        h = np.zeros(a.shape[:2], "f4")
        h[200:217, 302:318] = 0.3
        layer, *_ = optics(a, h, np.zeros((720, 1280, 2), "f4"), 0.8, scene_linear=True)
        self.assertGreater(layer[:, :, :3].max(), 3)
        self.assertTrue(np.isfinite(over(a, layer)).all())
