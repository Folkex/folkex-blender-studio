# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Offline tests. All fixtures are synthetic and confined to temporary directories."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
SKILL = ROOT / "skills" / "folkex-blender-studio"
SCRIPTS = SKILL / "scripts"
sys.path.insert(0, str(SCRIPTS))
import catalog


def tar_supported():
    binary = shutil.which("bsdtar") or shutil.which("tar")
    return binary and b"bsdtar" in subprocess.check_output([binary, "--version"]).lower()


class StudyTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.library = self.root / "my lessons"
        self.library.mkdir()
        self.dest = self.root / "review"

    def scan(self, expected, dest=None):
        result = subprocess.run(
            [sys.executable, str(SCRIPTS / "catalog.py"), str(self.library), str(dest or self.dest)],
            capture_output=True, text=True, timeout=40)
        self.assertEqual(result.returncode, expected, result.stdout + result.stderr)

    def test_empty_library(self):
        self.scan(0)
        report = json.loads((self.dest / "catalog.json").read_text(encoding="utf8"))
        self.assertEqual(report, dict(videos=[], projects=[], archives=[]))

    def test_separate_output(self):
        self.scan(1, self.library / "nested")
        self.assertFalse((self.library / "nested").exists())

    @unittest.skipUnless(tar_supported(), "Requires bsdtar")
    def test_archive_fidelity_and_no_extraction(self):
        (self.library / "a.blend").write_bytes(b"mesh")
        (self.library / "b.txt").write_bytes(b"ab")
        with zipfile.ZipFile(self.library / "lesson.zip", "w") as z:
            z.writestr("a.blend", b"mesh")
            z.writestr("b.txt", b"ba")
            z.writestr("subdir/new file.blend", b"another project")
            z.writestr("zero.txt", b"")
        self.scan(1)
        data = json.loads((self.dest / "catalog.json").read_text(encoding="utf8"))
        self.assertEqual(data["projects"], ["a.blend"])
        entries = data["archives"][0]["entries"]
        self.assertEqual([e["comparison"] for e in entries],
                         ["identical", "different", "archive only", "archive only"])
        self.assertFalse((self.library / "subdir").exists())
        self.assertEqual((self.library / "b.txt").read_bytes(), b"ab")

    @unittest.skipUnless(tar_supported(), "Requires bsdtar")
    def test_reject_parent_reference(self):
        path = self.library / "bad.zip"
        with zipfile.ZipFile(path, "w") as z:
            z.writestr("../outside", b"x")
        with self.assertRaises(ValueError):
            catalog.audit(path, self.library)
        self.assertFalse((self.root / "outside").exists())

    def test_sample_clip(self):
        try:
            ff = catalog.ffmpeg()
        except ImportError:
            self.skipTest("Requires FFmpeg or imageio-ffmpeg")
        clip = self.library / "sample.mp4"
        subprocess.run([ff, "-loglevel", "error", "-f", "lavfi", "-i", "color=s=128x96:d=2",
                        "-f", "lavfi", "-i", "sine=frequency=320:duration=2", "-c:v", "mpeg4",
                        "-c:a", "aac", str(clip)], check=True, timeout=25)
        self.scan(0)
        data = json.loads((self.dest / "catalog.json").read_text(encoding="utf8"))
        video = data["videos"][0]
        self.assertTrue(video["audio"])
        self.assertAlmostEqual(video["duration"], 2, delta=.1)
        self.assertEqual(video["resolution"], "128x96")
        cmd = [sys.executable, str(SCRIPTS / "sample.py"), str(clip), str(self.dest), "1"]
        subprocess.run(cmd, check=True, capture_output=True)
        subprocess.run(cmd + ["--audio", ".5"], check=True, capture_output=True)
        self.assertTrue((self.dest / "sample-1.jpg").read_bytes().startswith(b"\xff\xd8"))
        self.assertGreater((self.dest / "sample-1.wav").stat().st_size, 12000)
        self.assertNotEqual(subprocess.run(cmd, capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
