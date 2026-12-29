# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
from pathlib import Path
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]


class GalleryTests(unittest.TestCase):
    def test_offline_release_uses_the_published_frames_and_only_expected_members(self):
        pairs = [f"preview/mir-{name}.png" for name in ("replay", "rally", "harbour", "pursuit", "forest")]
        pairs.extend(f"preview/mir-{n}.png" for n in range(37, 51))
        pages = ["index.html"] + [name + "/index.html" for name in ("flight", "rally", "coast", "chase")]
        licenses = ["Folkex-MIT.txt", "Three-MIT.txt"]
        with zipfile.ZipFile(ROOT / "downloads/make-it-real-gallery.zip") as bundle:
            self.assertCountEqual(bundle.namelist(), pairs + pages + licenses)
            for name in pairs:
                self.assertEqual(bundle.read(name), (ROOT / "docs" / name).read_bytes())
            for name in pages:
                data = bundle.read(name).decode("utf-8")
                self.assertIn("<script>", data)
                self.assertNotIn("/* bundle */", data)
                self.assertNotRegex(data, r"(?i)file:///|[a-z]:[\\/](users|documents)[\\/]|/(home|Users)/|sourceMappingURL=")
            for name in licenses:
                self.assertIn(b"Permission is hereby granted", bundle.read(name))
