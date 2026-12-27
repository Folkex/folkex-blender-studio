# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Exercise the local FFmpeg pipeline on synthetic inputs only."""
from pathlib import Path
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1]/"skills"/"folkex-blender-studio"/"scripts"
sys.path.insert(0, str(SCRIPTS))
import finish
sys.path.pop(0)


class Curves(unittest.TestCase):
    def test_independent_passes(self):
        a = {"luma": [45, 120, 186]}
        self.assertNotIn("curves", finish.grade(a, tone=False))
        self.assertNotIn("cas", finish.grade(a, detail=False))
        self.assertNotIn("curves", finish.grade({"luma": [0, 120, 255]}))
        with self.assertRaises(ValueError):
            finish.grade({"luma": [84, 90, 92]})

    def test_no_output_even_on_existing_folder(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(FileExistsError):
                finish.finish(Path(__file__), Path(tmp))
            self.assertEqual(list(Path(tmp).iterdir()), [])


class Media(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        try:
            cls.binary = finish.ffmpeg()
        except ImportError:
            raise unittest.SkipTest("FFmpeg unavailable")

    def call(self, *args):
        return finish.run(self.binary, ["-loglevel", "error", *map(str, args)], 40)[0]

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.work = Path(tmp.name)

    def still(self, name, fmt):
        f = self.work/name
        self.call("-f", "lavfi", "-i", "testsrc=size=120x72", "-frames:v", "1",
                  "-pix_fmt", fmt, "-update", "1", f)
        return f

    def test_picture_and_pair(self):
        for filename, fmt in [("trip 100%.png", "rgb24"), ("trip.jpg", "yuvj420p")]:
            src = self.still(filename, fmt)
            orig = src.read_bytes()
            output = self.work/src.suffix[1:]
            info = finish.finish(src, output, tone=False)
            self.assertEqual(info["samples"], 1)
            self.assertEqual(src.read_bytes(), orig)
            self.assertNotIn(str(src.parent), (output/"Report.json").read_text())
            pair = self.call("-i", output/"Compare.png", "-pix_fmt", "rgb24", "-f", "rawvideo", "-")
            self.assertEqual(len(pair), 2*120*72*3)

    def test_alpha_and_deep_color_are_never_flattened(self):
        for fmt in ["rgba", "rgb48be"]:
            file = self.still(fmt+".png", fmt)
            with self.assertRaisesRegex(ValueError, "opaque"):
                finish.finish(file, self.work/"unsupported")
            self.assertFalse((self.work/"unsupported").exists())

    def test_time_and_audio(self):
        src = self.work/"scene.mp4"
        self.call("-f", "lavfi", "-i", "testsrc2=size=120x72:rate=24000/1001",
                  "-f", "lavfi", "-i", "anullsrc", "-t", "1.5", "-c:v", "libx264", "-c:a", "aac", src)
        dest = self.work/"version"
        result = finish.finish(src, dest)
        self.assertEqual(result["samples"], 3)
        def inspect(file):
            audio = self.call("-i", file, "-map", "0:a", "-c", "copy", "-f", "hash", "-")
            times = self.call("-i", file, "-map", "0:v", "-fps_mode", "passthrough",
                              "-enc_time_base", "demux", "-f", "framemd5", "-")
            return audio, [line.rsplit(b",", 1)[0] for line in times.splitlines() if not line.startswith(b"#")]
        before, after = inspect(src), inspect(dest/"After.mp4")
        self.assertEqual(before, after)
        self.assertEqual(len(after[1]), 36)
