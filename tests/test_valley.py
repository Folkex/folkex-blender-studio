# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Registration, forcing and one-way wave checks without a GPU."""
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

try:
    import numpy as np
    from PIL import Image
except ImportError:
    np = None

ROOT = Path(__file__).resolve().parents[1] / "skills" / "folkex-blender-studio" / "scripts"


def load(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / (name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


@unittest.skipIf(np is None, "Requires NumPy and Pillow")
class ValleyTests(unittest.TestCase):
    def test_relief_and_axes(self):
        w = load("terrain_wind")
        a = np.zeros((1024,1024), np.uint8)
        a[:,700:] = 120
        with tempfile.TemporaryDirectory() as root:
            f = Path(root)/"map.png"
            Image.fromarray(a).save(f)
            z = w.load_height(f)
            g = w.ground(z)
            self.assertEqual(g.shape,(109,97))
            self.assertEqual(g[20,20],0)
            self.assertGreater(g[20,-1],690)
            self.assertAlmostEqual(w.sample(z,np.array(1020.),np.array(0.)),z[760,716])
            w.write_case(Path(root)/"case", z)
            self.assertEqual((Path(root)/"case/relief.u8").read_bytes(),a.tobytes())
            with self.assertRaises(FileExistsError):
                w.write_case(Path(root)/"case",z)
            Image.fromarray(a[:800]).save(f)
            with self.assertRaises(ValueError):
                w.load_height(f)

    def test_mean_field_inflow(self):
        c = load("cfd")
        row = [np.eye(4).T.ravel(),None,None]
        with tempfile.TemporaryDirectory() as root:
            p = Path(root)/"route.json"
            p.write_text(json.dumps([[4,2,-1]]*4))
            x = c.forces([row]*4,120,1,4,9.,315.)
            y = c.forces([row]*4,120,1,4,9.,315.,p)
            np.testing.assert_allclose(y[:,:3]-x[:,:3],np.tile([-5.,2.,-2.4],(480,1)),atol=1e-6)
            np.testing.assert_array_equal(y[:,3:],x[:,3:])
            p.write_text("[[1,2,3]]")
            with self.assertRaises(ValueError):
                c.forces([row]*4,120,1,4,9.,315.,p)

    def test_light_flat_surface(self):
        light = load("valley_light")
        a = np.zeros((16,16), np.float32)
        rgb, sun = light.bake(a, sectors=8)
        np.testing.assert_allclose(rgb, np.broadcast_to([.38,.58,.92],rgb.shape), atol=2e-6)
        np.testing.assert_array_equal(sun, np.ones_like(sun))
        for bad in (np.full((4,4), np.nan),np.zeros((5,6)),np.full((6,6),-5)):
            with self.assertRaises(ValueError):
                light.bake(bad)

    def test_ridge_shadow_and_energy(self):
        light = load("valley_light")
        a = np.zeros((40,40),np.float32)
        a[10:13,:] = 48
        base, sun = light.bake(a,bounces=0)
        bounce, check = light.bake(a,bounces=3)
        np.testing.assert_array_equal(sun,check)
        self.assertLess(sun[23,20],.01)
        self.assertGreater(sun[6,20],.99)
        self.assertLess(base[14,20,0],base[28,20,0])
        self.assertGreater((bounce-base).max(),.001)
        self.assertTrue((bounce>=base).all() and np.isfinite(bounce).all())

    def test_low_wave_rejects_high_track(self):
        w = load("water_response")
        with tempfile.TemporaryDirectory() as root:
            poses = Path(root)/"poses.json"
            poses.write_text(json.dumps([[[0]*12+[0,100,-80-102*i/24,1]]*3 for i in range(480)]))
            with self.assertRaises(ValueError):
                w.solve_low(poses,Path(root)/"out")
            self.assertFalse((Path(root)/"out").exists())

    def test_invalid_wave_inputs(self):
        w = load("water_response")
        with tempfile.TemporaryDirectory() as root:
            p = Path(root)/"rows.json"
            p.write_text("[]")
            for kw in ({"depth":0},{"load":-1},{}):
                with self.assertRaises(ValueError):
                    w.solve(p,Path(root)/"out",**kw)
            self.assertFalse((Path(root)/"out").exists())
