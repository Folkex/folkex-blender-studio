# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""CPU contracts for the optional local flow study."""
import importlib.util
import json
from pathlib import Path
import struct
import tempfile
import unittest

try:
    import numpy as np
except ImportError:
    np = None

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "skills" / "folkex-blender-studio" / "scripts"


def module(path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    result = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(result)
    return result


@unittest.skipIf(np is None, "Optional NumPy integration")
class TestFlow(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.solver = module(SCRIPTS / "cfd.py")
        cls.view = module(SCRIPTS / "cfd_view.py")
        cls.volume = module(ROOT / "examples" / "make-it-real" / "export_volume.py")

    def test_body_frame_and_timing(self):
        poses = []
        for i in range(4):
            ship = np.eye(4)
            ship[2, 3] = -4 * i
            camera = ship.copy()
            camera[2, 3] += 20
            poses.append([ship.T.ravel(), None, camera.T.ravel()])
        table = self.solver.forces(poses, 720, 10, 4, 9, 315)
        self.assertEqual(table.shape, (13 * 720, 6))
        self.assertTrue(np.all((table[:, 2] > 94) & (table[:, 2] < 101)))
        self.assertTrue(np.all(table[:, 3:5] > 309))
        self.assertTrue(np.allclose(self.view.local_camera(poses[0]), self.view.local_camera(poses[3])))
        dots = self.view.local_camera(poses[0])[16:].reshape(2, 3)
        self.assertAlmostEqual(float(dots[:, 0].mean()), 639.5, places=3)
        self.assertTrue(np.all(dots[:, 2] > 0))
        with self.assertRaises(ValueError):
            self.view.local_camera([poses[0][0], None, poses[0][0]])

    def test_outlet_seals(self):
        verts = [[x, y, z] for y in (-1, 1) for z in (-1, 1) for x in (-2, 2)]
        faces = [0,1,2, 1,2,3, 4,5,6, 5,6,7, 0,1,4, 1,4,5, 2,3,6, 3,6,7,
                 0,2,4, 2,4,6, 1,3,5, 3,5,7]
        data = dict(units="m", parts=[dict(xyz=verts, index=faces)], radius=.5,
                    exits=[[-1, 0, 1.125], [1, 0, 1.125]])
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "mesh.json"
            path.write_text(json.dumps(data))
            tag = self.solver.load_solid(path, 80, 40, 120, .25)
            self.assertEqual((tag == 1).sum(), 16 * 8 * 8)
            self.assertEqual((tag == 2).sum(), (tag == 3).sum())
            self.assertGreater((tag == 2).sum(), 0)
            data["exits"][1][2] = 2
            path.write_text(json.dumps(data))
            with self.assertRaises(ValueError):
                self.solver.load_solid(path, 80, 40, 120, .25)

    def test_cell_data_layout(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            shape = (3, 2, 4)
            info = dict(frames=1, spacing=.25, pressure_Pa=100000, shape=shape)
            (folder / "grid.json").write_text(json.dumps(info))
            np.save(folder / "solid.npy", np.zeros(shape, np.uint8))
            flow = np.ones((5, *shape), dtype=np.float16)
            flow[1:4] *= np.array([2, 3, 4])[:, None, None, None]
            np.save(folder / "field-0000.npy", flow)
            out = folder / "cell.vti"
            self.volume.export(folder, 0, out)
            tail = out.read_bytes().split(b'encoding="raw">\n_')[1]
            for size in (24, 96, 288, 96, 96):
                self.assertEqual(struct.unpack_from("<Q", tail)[0], size)
                if size == 288:
                    self.assertEqual(struct.unpack_from("<3f", tail, 8), (2, 3, 4))
                tail = tail[size+8:]
            self.assertTrue(tail.startswith(b'\n</AppendedData>'))
            with self.assertRaises(FileExistsError):
                self.volume.export(folder, 0, out)
