# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Input and scale checks for the local transport tools. No GPU required."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

try:
    import numpy as np
except ImportError:
    np = None

ROOT = Path(__file__).resolve().parents[1]/"skills"/"folkex-blender-studio"/"scripts"


def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT/(name+".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


@unittest.skipIf(np is None,"Requires NumPy")
class TransportTests(unittest.TestCase):
    def test_surface_size_and_values(self):
        path = load("path_light")
        with tempfile.TemporaryDirectory() as root:
            p = Path(root)/"relief"
            p.write_bytes(b"abc")
            with self.assertRaises(ValueError):
                path.read_surface(p)
            h = np.zeros((512,512),dtype="<f4")
            h.tofile(p)
            np.testing.assert_equal(path.read_surface(p), h)
            for bad in (-1.0, float("inf"), float("nan"), 9000):
                h[1,1] = bad
                h.tofile(p)
                with self.assertRaises(ValueError):
                    path.read_surface(p)

    def test_bad_transport_budget(self):
        path = load("path_light")
        for spp, depth in ((-1,2), (96,1), (32,-1), (128,9)):
            with self.assertRaises(ValueError):
                path.integrate(None, spp, depth)

    def test_both_underwing_samples(self):
        spray = load("spray_driver")
        field = np.zeros((5,180,60,120),dtype="f4")
        field[2] = 3.
        field[2,99:161,5:16,12:44] += 4.
        field[4,99:161,5:16,76:108] = -1.257*25
        np.testing.assert_allclose(spray.bands(field,[0,3.,0]),[4.,5.],rtol=1e-5)
        with self.assertRaises(ValueError):
            spray.bands(field[:4],[0,3.,0])
        field[2,105,9,15] = np.nan
        with self.assertRaises(ValueError):
            spray.bands(field,[0,3.,0])
