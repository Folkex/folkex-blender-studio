# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
from hashlib import sha256
import json
from pathlib import Path
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]


class GalleryTests(unittest.TestCase):
    def test_245_visual_index_pairs(self):
        index = (ROOT / "docs/make-it-real-245.md").read_text(encoding="utf-8")
        front = index.split("## Release index", 1)[0]
        self.assertEqual(front.count("[!["), 3)
        self.assertIn("docs/make-it-real-245.md", (ROOT / "README.md").read_text(encoding="utf-8"))
        for key in ["chase", "coast", "rally"]:
            for name in ["mir-230-245-" + key, "mir-245" + ("" if key == "chase" else "-" + key) + "-before-after"]:
                for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                    self.assertIn(f"]({asset})", front)
                    self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())
        for n in range(231, 246):
            with self.subTest(release=n):
                self.assertIn(f"](interactive.md#v{n})", index)
                for name in [f"mir-{n}", f"mir-{n}-before-after"]:
                    for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                        self.assertIn(f"]({asset})", index)
                        self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())




    def test_230_visual_index_pairs(self):
        index = (ROOT / "docs/make-it-real-230.md").read_text(encoding="utf-8")
        front = index.split("## Release index", 1)[0]
        self.assertEqual(front.count("[!["), 3)
        self.assertIn("docs/make-it-real-230.md", (ROOT / "README.md").read_text(encoding="utf-8"))
        for key in ["chase", "coast", "rally"]:
            for name in ["mir-215-230-" + key, "mir-230" + ("" if key == "chase" else "-" + key) + "-before-after"]:
                for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                    self.assertIn(f"]({asset})", front)
                    self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())
        for n in range(216, 231):
            with self.subTest(release=n):
                self.assertIn(f"](interactive.md#v{n})", index)
                for name in [f"mir-{n}", f"mir-{n}-before-after"]:
                    for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                        self.assertIn(f"]({asset})", index)
                        self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())



    def test_215_visual_index_pairs(self):
        index = (ROOT / "docs/make-it-real-215.md").read_text(encoding="utf-8")
        front = index.split("## Release index", 1)[0]
        self.assertEqual(front.count("[!["), 3)
        self.assertIn("docs/make-it-real-215.md", (ROOT / "README.md").read_text(encoding="utf-8"))
        for key in ["chase", "coast", "rally"]:
            for name in ["mir-200-215-" + key, "mir-215" + ("" if key == "chase" else "-" + key) + "-before-after"]:
                for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                    self.assertIn(f"]({asset})", front)
                    self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())
        for n in range(201, 216):
            with self.subTest(release=n):
                self.assertIn(f"](interactive.md#v{n})", index)
                for name in [f"mir-{n}", f"mir-{n}-before-after"]:
                    for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                        self.assertIn(f"]({asset})", index)
                        self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())


    def test_200_visual_index_pairs(self):
        index = (ROOT / "docs/make-it-real-200.md").read_text(encoding="utf-8")
        front = index.split("## Release index", 1)[0]
        self.assertEqual(front.count("[!["), 3)
        self.assertIn("docs/make-it-real-200.md", (ROOT / "README.md").read_text(encoding="utf-8"))
        for key in ["chase", "coast", "rally"]:
            for name in ["mir-185-200-" + key, "mir-200" + ("" if key == "chase" else "-" + key) + "-before-after"]:
                for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                    self.assertIn(f"]({asset})", front)
                    self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())
        for n in range(186, 201):
            with self.subTest(release=n):
                self.assertIn(f"](interactive.md#v{n})", index)
                for name in [f"mir-{n}", f"mir-{n}-before-after"]:
                    for asset in [f"preview/{name}.png", f"video/{name}.mp4?raw=1"]:
                        self.assertIn(f"]({asset})", index)
                        self.assertTrue((ROOT / "docs" / asset.split("?")[0]).is_file())

    def test_full_game_comparisons_lead_each_release(self):
        from PIL import Image

        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        section = readme.split("## Make It Real\n", 1)[1].split("## Studio gallery", 1)[0]
        front, details = section.split("<details>", 1)
        self.assertTrue(details.rstrip().endswith("</details>"))
        self.assertIn("docs/interactive.md#release-comparisons", details)
        self.assertNotIn("docs/interactive.md", front)
        self.assertIn("For games, lead with the original", (
            ROOT / "skills/folkex-blender-studio/SKILL.md").read_text(encoding="utf-8"))
        self.assertIn("### Present the complete change", (
            ROOT / "skills/folkex-blender-studio/references/make-it-real.md").read_text(encoding="utf-8"))
        self.assertEqual(front.count("[!["), 3)
        records = json.loads((ROOT / "examples/make-it-real/showcase.json").read_text(encoding="utf-8"))
        manifest = json.loads((ROOT / "directory/plugin.json").read_text(encoding="utf-8"))
        self.assertEqual(records["version"], manifest["version"], "Review the three games for this release")
        self.assertCountEqual([r["scene"] for r in records["records"]], ["chase", "coast", "rally"])
        self.assertIn(records["source"], ("downloads/make-it-real-gallery.zip", "current build"))

        for entry in records["records"]:
            scene = entry["scene"]
            with self.subTest(scene=scene):
                name = f"mir-{scene}-before-after"
                png, film = f"docs/preview/{name}.png", f"docs/video/{name}.mp4"
                self.assertIn(f"]({png})]({film}?raw=1)", front)
                self.assertEqual(entry["frames"], 240)
                self.assertEqual(entry["fps"], 30)
                self.assertLessEqual(entry["start"], entry["still"])
                self.assertLess(entry["still"], entry["start"] + entry["frames"] / entry["fps"])
                self.assertRegex(entry["demo"], r"^[a-f0-9]{64}$")
                if records.get("source") == "downloads/make-it-real-gallery.zip":
                    with zipfile.ZipFile(ROOT / records["source"]) as gallery:
                        self.assertEqual(sha256(gallery.read(scene + "/index.html")).hexdigest(), entry["demo"])
                self.assertEqual(sha256((ROOT / png).read_bytes()).hexdigest(), entry["png"])
                with Image.open(ROOT / png) as pair:
                    self.assertEqual(pair.size, (1080, 720))
                    self.assertFalse(pair.getexif())
                    left = pair.crop((0, 80, 539, 720))
                    right = pair.crop((540, 80, 1079, 720))
                    self.assertNotEqual(left.tobytes(), right.tobytes())
                media = (ROOT / film).read_bytes()
                self.assertEqual(sha256(media).hexdigest(), entry["mp4"])
                self.assertEqual(media[4:8], b"ftyp")
                self.assertIn(b"avc1", media)
                self.assertLess(media.index(b"moov"), media.index(b"mdat"))
                self.assertNotIn(b"soun", media[:media.index(b"mdat")])

    def test_offline_release_uses_the_published_frames_and_only_expected_members(self):
        self.check_gallery("archive", 37, 170, b"#from-0155-to-0170")
        self.check_gallery("gallery", 171, 245, b"#from-0230-to-0245")

    def check_gallery(self, volume, first, last, anchor):
        from PIL import Image
        pairs = [f"preview/mir-{name}.webp" for name in ("replay", "rally", "harbour", "pursuit", "forest")]
        import runpy
        decode = runpy.run_path(str(ROOT / "examples/make-it-real/gallery.py"))["decode_pair"]
        pages = ["index.html"] + [name + "/index.html" for name in ("flight", "rally", "coast", "chase")]
        licenses = ["Folkex-MIT.txt", "Three-MIT.txt"]
        with zipfile.ZipFile(ROOT / f"downloads/make-it-real-{volume}.zip") as bundle:
            names = set(bundle.namelist())
            for n in range(first, last + 1):
                stem = f"preview/mir-{n}"
                pairs.append(stem + (".js" if stem + ".js" in names else ".webp"))
            self.assertEqual(len(pairs), 5 + last - first + 1)
            self.assertCountEqual(bundle.namelist(), pairs + pages + licenses)
            self.assertIn(b"Rock Face 03", bundle.read("index.html"))
            if last == 245:
                self.assertIn(b"Three full-route comparisons from 0.230 to 0.245", bundle.read("index.html"))
                self.assertIn(b"/docs/make-it-real-245.md", bundle.read("index.html"))
            if last == 230:
                self.assertIn(b"Three full-route comparisons from 0.215 to 0.230", bundle.read("index.html"))
                self.assertIn(b"/docs/make-it-real-230.md", bundle.read("index.html"))
            if last == 215:
                self.assertIn(b"Three full-route comparisons from 0.200 to 0.215", bundle.read("index.html"))
                self.assertIn(b"/docs/make-it-real-215.md", bundle.read("index.html"))
            if last == 200:
                self.assertIn(b"Three full-route comparisons from 0.185 to 0.200", bundle.read("index.html"))
                self.assertIn(b"/docs/make-it-real-200.md", bundle.read("index.html"))
            for label in [f"0.{last}".encode(), b"Rocky Terrain 02", b"Sandy Gravel 02", anchor]:
                self.assertIn(label, bundle.read("index.html"))
            for name in pairs:
                original = (ROOT / "docs" / name).with_suffix(".png")
                with Image.open(original) as a, decode(name, bundle.read(name)) as b:
                    self.assertEqual(a.size, b.size, name)
                    self.assertTrue(a.convert("RGBA").tobytes() == b.convert("RGBA").tobytes(), name)
            for name in pages:
                data = bundle.read(name).decode("utf-8")
                self.assertIn("<script>", data)
                self.assertNotIn("/* bundle */", data)
                self.assertNotRegex(data, r"(?i)file:///|[a-z]:[\\/](users|documents)[\\/]|/(home|Users)/|sourceMappingURL=")
            for name in licenses:
                self.assertIn(b"Permission is hereby granted", bundle.read(name))

    def test_before_after_media_precedes_the_technical_comparison(self):
        from PIL import Image

        docs = (ROOT / "docs/interactive.md").read_text(encoding="utf-8")
        ledger = (ROOT / "examples/make-it-real/release-ledger.mjs").read_text(encoding="utf-8")
        for entry in json.loads(ledger.split("export const releases=")[1].strip().removesuffix(";")):
            n = int(entry["id"])
            if n < 171:
                continue
            with self.subTest(release=n):
                page = docs.split(f'<a id="v{n}">', 1)[1].split('<a id="v', 1)[0]
                public, tech = page.split("<details>", 1)
                name = f"mir-{n}-before-after"
                self.assertIn(f"](preview/{name}.png)](video/{name}.mp4?raw=1)", public)
                self.assertIn(f"(video/mir-{n}.mp4?raw=1)", tech)
                self.assertIn(f"(preview/mir-{n}.png)", tech)
                with Image.open(ROOT / "docs/preview" / (name + ".png")) as pair:
                    self.assertEqual(pair.size, (1080, 720))
                    self.assertFalse(pair.getexif())
                data = (ROOT / "docs/video" / (name + ".mp4")).read_bytes()
                self.assertEqual(data[4:8], b"ftyp")
                self.assertLess(data.index(b"moov"), data.index(b"mdat"))
                self.assertNotIn(b"soun", data[:data.index(b"mdat")])

    def test_gallery_numeric_order_across_three_digits(self):
        import runpy
        builder = runpy.run_path(str(ROOT / "examples/make-it-real/gallery.py"))
        series = [{"id": str(n), "before": f"0.{n-1}.0", "after": f"0.{n}.0"} for n in range(37, 141)]
        ids = builder["successive"](series)
        self.assertEqual(ids[62:64], ("99", "100"))
        self.assertEqual(ids[-1], "140")
        with self.assertRaises(ValueError):
            builder["successive"](sorted(series, key=lambda v: v["id"]))

    def test_route_comparisons_and_repeated_samples(self):
        script = (ROOT / "examples/make-it-real/release-ledger.mjs").read_text(encoding="utf-8")
        ledger = json.loads(script.split("export const releases=", 1)[1].strip().removesuffix(";"))
        for n in range(81, len(ledger)+37):
            entry = ledger[n-37]
            self.assertEqual(entry["id"], str(n))
            self.assertEqual([len(g) for g in entry["highPairs"]], [3, 3])
            self.assertEqual([r["from"] for r in entry["returnChecks"]], [4.9, 13, 16.7])
            for i, group in enumerate(entry["highPairs"]):
                self.assertEqual(sorted(r["p95Ms"] for r in group)[1], entry["runs"][i]["p95Ms"])
                self.assertGreater(entry["render"][i]["draws"], 0)
                self.assertGreater(entry["render"][i]["triangles"], 0)
        docs = (ROOT / "docs/interactive.md").read_text(encoding="utf-8")
        for route in ("chase", "coast", "rally"):
            for folder, suffix, sig in (("preview", "png", b"PNG"), ("video", "mp4", b"ftyp")):
                for start, end in ((140, 155), (155, 170), (170, 185), (185, 200), (200, 215), (215, 230), (230, 245)):
                    cumulative = f"{folder}/mir-{start}-{end}-{route}.{suffix}"
                    self.assertIn(cumulative, docs)
                    with (ROOT / "docs" / cumulative).open("rb") as src:
                        self.assertIn(sig, src.read(16))
                current_pair = f"{folder}/mir-125-140-{route}.{suffix}"
                self.assertIn(current_pair, docs)
                with (ROOT / "docs" / current_pair).open("rb") as src:
                    self.assertIn(sig, src.read(16))
                latest = f"{folder}/mir-110-125-{route}.{suffix}"
                self.assertIn(latest, docs)
                with (ROOT / "docs" / latest).open("rb") as src:
                    self.assertIn(sig, src.read(16))
                current = f"{folder}/mir-95-110-{route}.{suffix}"
                self.assertIn(current, docs)
                with (ROOT / "docs" / current).open("rb") as src:
                    self.assertIn(sig, src.read(16))
                name = f"{folder}/mir-80-95-{route}.{suffix}"
                self.assertIn(name, docs)
                with (ROOT / "docs" / name).open("rb") as src:
                    self.assertIn(sig, src.read(16))

    def test_release_evidence_is_contiguous_and_matches_published_links(self):
        script = (ROOT / "examples/make-it-real/release-ledger.mjs").read_text(encoding="utf-8")
        ledger = json.loads(script.split("export const releases=", 1)[1].strip().removesuffix(";"))
        docs = (ROOT / "docs/interactive.md").read_text(encoding="utf-8")
        last = json.loads((ROOT / "directory/plugin.json").read_text(encoding="utf-8"))["version"]
        # A skill-only patch must preserve its parent gallery and measurement history.
        patches = {
            "0.229.1": ("0.229.0",
                        "b1fb9848c91850d6f3d1a38e61ff91046acbd0caa88b2b68abd38ee4090c1a79",
                        "b49ba69b7cc3192e52b7e786f40bfebf35d5bb8544083aec54c4b58dc721a78a"),
            "0.214.1": ("0.214.0",
                        "0b263239af5c05afae57018dcbca34ecae8971e9890e3db0008af301f165aa5b",
                        "19d68ac10b8fd29275eae9e1148edc921bb339c6f22045a7210676ba551b1666"),
            "0.177.1": ("0.177.0",
                        "d1ae53f305d3c3425f6cd7859c4c61aacf8619875f171b2d1adbc86b36fee380",
                        "edd1e9d6a1640757134ebe4af1c0e8c8cc9a6fec76b7a567b9f3fb5cc623d406"),
            "0.119.1": ("0.119.0",
                        "c11ea144f552176f74370918a5bedac321992f145982b43b251a7e9c6eaa1dbf",
                        "28d725f7a3b81e31b34ae1c95126c43e51cfe6b6ba5ea6a9ce9eae09fbb832cf"),
            "0.170.1": ("0.170.0",
                        "061780c1b1093afb28c349b47f22cfe6ceb1224d3bfe2e6c23b59b3d02cfa876",
                        "edd1e9d6a1640757134ebe4af1c0e8c8cc9a6fec76b7a567b9f3fb5cc623d406"),
        }
        if last in patches:
            parent, ledger_hash, gallery_hash = patches[last]
            self.assertEqual(ledger[-1]["release"], parent)
            self.assertEqual(sha256(script.encode("utf-8")).hexdigest(), ledger_hash)
            self.assertEqual(sha256((ROOT / "downloads/make-it-real-gallery.zip").read_bytes()).hexdigest(),
                             gallery_hash)
            self.assertIn("## " + last + " · ", (ROOT / "CHANGELOG.md").read_text(encoding="utf-8"))
        else:
            self.assertEqual(ledger[-1]["release"], last)
        self.assertEqual(len(ledger), int(last.split(".")[1])-36)
        for n, entry in enumerate(ledger, 37):
            with self.subTest(n=n):
                self.assertEqual(entry["id"], str(n))
                self.assertEqual(entry["before"], f"0.{n-1}.0")
                self.assertEqual(entry["release"], f"0.{n}.0")
                self.assertEqual(entry["release"], entry["after"])
                self.assertIn(f'id="v{n}"', docs)
                self.assertEqual(len(entry["runs"]), 2)
                for run in entry["runs"]:
                    self.assertTrue(0 < run["medianMs"] <= run["p95Ms"])
                    self.assertTrue(0 <= run["overBudget"] <= run["frames"])
        for name in [entry["id"] for entry in ledger] + ["65-rally"]:
            for kind, ext in (("video", "mp4"), ("preview", "png")):
                ref = f"{kind}/mir-{name}.{ext}"
                self.assertIn(ref, docs)
                path = ROOT / "docs" / ref
                self.assertGreater(path.stat().st_size, 1024)
                with path.open("rb") as asset:
                    self.assertIn(b"ftyp" if ext == "mp4" else b"PNG", asset.read(16))
