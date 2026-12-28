# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Check co-timed bracket fusion, sensitometry and high dynamic range output."""

import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/folkex-blender-studio/scripts"))
from dual_exposure import (
    BLACK,
    CEILING,
    RANGE,
    Dual,
    archive,
    check,
    decode,
    demosaic,
    fuse,
    source,
    write,
)
from film_print import WIDE, density, negative, pq, print16, st2084
from flight_negative import align

CV = importlib.util.find_spec("cv2") is not None


class Exposure(unittest.TestCase):
    def test_source(self):
        x = np.ones((4, 6, 3), "f4")
        check(x)
        for y in (x[:, :-1], x[:, :, :2], x.astype("u1"), x * np.nan, x[:2]):
            with self.assertRaises(ValueError):
                check(y)
        with self.assertRaises(ValueError):
            source("beauty.png")
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "false.exr"
            path.write_bytes(b"does not contain HDR")
            with self.assertRaises(ValueError):
                source(path)

    def test_quantization_at_two_gains(self):
        for stops in (3, 6, 8):
            r = 2**stops
            for ev in (-1, 0, 1.5):
                gain = 2**ev
                x = np.geomspace(1e-4, r * 1.2, 30000)

                def adc(a):
                    return np.uint16(np.rint(BLACK + RANGE * np.minimum(a, 1)))

                y = fuse(adc(x), adc(x / r), gain, r)
                np.testing.assert_allclose(y * gain, np.minimum(x, r), atol=(0.51 * r) / RANGE)
                mask = x < 0.7
                np.testing.assert_allclose(y[mask] * gain, x[mask], atol=0.51 / RANGE)
                self.assertTrue(np.all(np.diff(y) >= -1e-5))

    def test_black_and_white(self):
        np.testing.assert_array_equal(decode(np.array([0, BLACK, CEILING], "u2")), [0, 0, 1])
        for stops in (0, 10, np.nan):
            with self.assertRaises(ValueError):
                Dual(8, 8, stops)

    def test_density_and_curve(self):
        x = np.geomspace(1e-7, 1e5, 1200, dtype="f4")[:, None, None] * np.ones((1, 1, 3), "f4")
        for out in (density(x), negative(x), print16(negative(x)).astype("f4")):
            self.assertTrue(np.all(np.diff(out, axis=0) >= -1e-6))
        a = negative(np.full((1, 1, 3), 0.18, "f4"))
        self.assertTrue(np.all((a > 0.39) & (a < 0.49)))
        self.assertTrue(np.all(negative(x) < 1))
        self.assertTrue(np.all(negative(x) > 0))
        self.assertGreater(negative(x)[-1, 0, 1], negative(np.ones((1, 1, 3), "f4"))[0, 0, 1])

    def test_pq_reference(self):
        np.testing.assert_allclose(
            st2084(np.array([0, 100, 1000, 10000.0])), [0, 0.50807842, 0.7518271, 1], atol=1e-6
        )
        np.testing.assert_allclose(WIDE.sum(axis=1), 1.0, atol=2e-6)
        values = pq(np.ones((2, 2, 3), "f4"))
        np.testing.assert_allclose(values / 65535, st2084(203.0), atol=2e-5)
        bright = pq(np.full((8, 8, 3), 500.0, "f4"))
        self.assertGreater(int(bright.min()), int(values.max()))
        self.assertLessEqual(int(bright.max()), round(65535 * st2084(1000.0)))

    def test_registration(self):
        a = np.array([[[639.5, 359.5], [1188, 700]]], "f4")
        np.testing.assert_allclose(align(a, 1, 0), a)
        b = align(a, 1.04, 0.68)
        np.testing.assert_allclose(b[0, 0], a[0, 0])
        self.assertTrue((b[0, 1] < a[0, 1]).all())

    @unittest.skipUnless(CV, "Needs the camera runtime")
    def test_raw_round_trip(self):
        import os

        os.environ["OPENCV_IO_ENABLE_OPENEXR"] = "1"
        x = np.zeros((100, 200, 3), "f4")
        x[:, 0:50] = 0.12
        x[:, 50:100] = 0.38
        x[:, 100:150] = 16.0
        x[:, 150:200] = 200.0
        camera = Dual(100, 200)
        out, a, b, report = camera.read(x, 1)
        self.assertEqual(report["long_over"], 10000)
        self.assertEqual(report["recovered"], 5000)
        self.assertEqual(report["both_over"], 5000)
        self.assertTrue(15.7 < out[:, 105:145].mean() < 16.3)
        self.assertTrue(0.11 < out[:, :45].mean() < 0.13)
        np.testing.assert_array_equal(camera.read(x, 1)[0], out)
        self.assertFalse(np.array_equal(camera.read(x, 2)[0], out))
        with tempfile.TemporaryDirectory() as d:
            path = Path(d) / "Mosaic.npz"
            archive(path, a, b, 0)
            with np.load(path, allow_pickle=False) as pair:
                restored = demosaic(fuse(pair["long"], pair["short"], 1))
                np.testing.assert_array_equal(restored, out)
            file = Path(d) / "Merged.exr"
            write(file, out)
            np.testing.assert_array_equal(source(file), out)
            with self.assertRaises(FileExistsError):
                write(file, out)
