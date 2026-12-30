# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Check the exact distributable and personal installations without touching real profiles."""
import importlib.util
import json
from pathlib import Path
import re
import struct
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("distribution", ROOT / "tools" / "skill.py")
skill = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(skill)
LINK_SPEC = importlib.util.spec_from_file_location("prepare_links", ROOT / "tools" / "prepare_links.py")
links = importlib.util.module_from_spec(LINK_SPEC)
LINK_SPEC.loader.exec_module(links)


class Distribution(unittest.TestCase):
    def test_standalone_recipes(self):
        files = skill.payload()
        guide = files["references/make-it-real.md"].decode()
        url = "https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#"
        examples = (ROOT / "examples/make-it-real/README.md").read_text(encoding="utf-8")
        for title in ("Native UHD flight review", "Scene-linear effects and changing water"):
            self.assertIn(url + title.lower().replace(" ", "-"), guide)
            self.assertIn("### " + title, examples)
        self.assertNotIn("](../../../examples/", guide)
        for name, data in files.items():
            if name.endswith(".mjs"):
                self.assertIn(b"SPDX-License-Identifier: MIT", data)
                self.assertIn(name, files["LICENSE"].decode())

    def test_both_directory_listings(self):
        plugin = skill.plugin_files(skill.payload())
        claude = json.loads(plugin[".claude-plugin/plugin.json"])
        package = skill.openai_files(plugin)
        openai = json.loads(package["plugin.json"])
        ui = openai["extensions"]["com.openai"]["interface"]
        for name in ("name", "version", "author", "description", "license"):
            self.assertEqual(claude[name], openai[name])
        self.assertEqual(claude["displayName"], ui["displayName"])
        self.assertEqual(claude["supportUrl"], ui["supportURL"])
        self.assertEqual(plugin[claude["icon"][2:]], skill.listing_asset("claude-icon.png"))
        self.assertEqual(package[ui["logo"][2:]], skill.listing_asset("icon.png"))
        self.assertTrue(set(claude).isdisjoint({"hooks", "mcpServers", "apps", "modules"}))
        self.assertGreaterEqual(len(plugin["README.md"].split()), 40)
        self.assertEqual(sum(name.endswith("SKILL.md") for name in package), 1)

    def test_new_links_reach_only_the_matching_manifest_fields(self):
        data = skill.listing()
        ui = data["interface"]
        for key in skill.LINKS:
            ui.pop(key, None)
        with patch.object(skill, "listing", return_value=data):
            bare = skill.plugin_files(skill.payload())
            original = skill.openai_files(bare)
            for name, path in links.PAGES.items():
                ui[name] = links.BASE + path
            final = skill.plugin_files(skill.payload())
            updated = skill.openai_files(final)
        claude = json.loads(final[".claude-plugin/plugin.json"])
        oai = json.loads(updated["plugin.json"])
        for source, dest in skill.LINKS.items():
            self.assertEqual(claude[dest], ui[source])
            self.assertEqual(oai["extensions"]["com.openai"]["interface"][source], ui[source])
            self.assertNotIn(dest, oai)
        self.assertEqual([k for k in bare if bare[k] != final[k]], [".claude-plugin/plugin.json"])
        self.assertEqual([k for k in original if original[k] != updated[k]], ["plugin.json"])

    def test_partial_and_untrusted_links(self):
        ui = {key: links.BASE + links.PAGES[key] for key in skill.LINKS}
        for invalid in ({"websiteURL": ui["websiteURL"]},
                        dict(ui, privacyPolicyURL=ui["termsOfServiceURL"]),
                        dict(ui, websiteURL="https://folkex.com.example.org/"),
                        dict(ui, websiteURL="https://folkex.com/page?key=value")):
            with self.assertRaises(ValueError):
                skill.listing_links(invalid)

    def test_reject_missing_or_misleading_pages(self):
        for html in ["<h1>404 Not found</h1>",
                     "<h1>Home</h1><script>Folkex Studio for Blender Privacy files support delete host</script>",
                     "<h1>Privacy policy</h1><footer>Folkex Studio for Blender</footer>"]:
            with self.assertRaises(ValueError):
                links.check_html("privacyPolicyURL", html)
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp).resolve() / "listing.json"
            source.write_bytes(b"{}")
            failures = links.prepare(source, apply=True, reader=lambda url: "<h1>Home</h1>")
            self.assertEqual(len(failures), 4)
            self.assertEqual(source.read_bytes(), b"{}")

    def test_links_are_opt_in(self):
        fixtures = {"websiteURL": "Pip and the seven studies",
                    "privacyPolicyURL": "Privacy for files. Delete using host controls.",
                    "termsOfServiceURL": "Terms, artwork, MIT and GPL licenses",
                    "supportURL": "Contact our team"}
        pages = {links.BASE + route: "<h1>Folkex Studio for Blender</h1>" + fixtures[k]
                 + '<a href="/contact">Support</a><form></form>' for k, route in links.PAGES.items()}
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp).resolve() / "listing.json"
            seed = b'{"interface": {}, "review": {"commerce": false}}'
            source.write_bytes(seed)
            self.assertFalse(links.prepare(source, reader=pages.__getitem__))
            self.assertEqual(source.read_bytes(), seed)
            self.assertFalse(links.prepare(source, apply=True, reader=pages.__getitem__))
            updated = json.loads(source.read_bytes())
            self.assertEqual(set(updated["interface"].values()), set(pages))
            self.assertIs(updated["review"]["commerce"], False)

    def test_directory_package(self):
        files = skill.payload()
        plugin = skill.plugin_files(files)
        skill.verify(skill.PLUGIN_ZIP.read_bytes(), plugin, skill.PLUGIN)
        prefix = f"skills/{skill.NAME}/"
        self.assertEqual(plugin["LICENSE"], files["LICENSE"])
        self.assertEqual({n for n in plugin if n.endswith("/SKILL.md")}, {prefix + "SKILL.md"})
        icon = plugin[".claude-plugin/icon.png"]
        self.assertEqual(icon[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">II", icon[16:24]), (256, 256))
        self.assertLess(len(icon), 100 * 1024)
        for name, original in files.items():
            if name == "LICENSE":
                continue
            body = plugin[prefix + name]
            if name == "SKILL.md":
                self.assertTrue(body.startswith(original))
                continue
            if Path(name).stem in skill.BREAKS:
                first, link = body.rsplit(b"[Continue this guide]", 1)
                second = link.decode().strip()[1:-1]
                self.assertIn(second.encode(), plugin[prefix + "SKILL.md"])
                body = first + plugin[prefix + "references/" + second]
            self.assertEqual(body, original, name)

    def test_openai_package(self):
        plugin = skill.plugin_files(skill.payload())
        draft = skill.openai_files(plugin)
        skill.verify(skill.OPENAI_ZIP.read_bytes(), draft, skill.PLUGIN)
        shared = {k: v for k, v in plugin.items() if not k.startswith(".claude-plugin/")}
        self.assertEqual(set(draft), set(shared) | {"plugin.json", "assets/pip.png"})
        for key, value in shared.items():
            self.assertEqual(draft[key], value, key)
        meta = json.loads(draft["plugin.json"])
        self.assertEqual(meta["author"], {"name": "Folkex"})
        self.assertNotIn("apps", meta)
        self.assertNotIn(b"@", draft["plugin.json"])
        info = meta["extensions"]["com.openai"]
        self.assertNotIn("apps", info)
        ui = info["interface"]
        self.assertEqual(ui["developerName"], "Folkex")
        self.assertEqual(ui["category"], "Creativity")
        self.assertEqual(ui["supportURL"], "https://folkex.com/contact")
        for label in ("displayName", "shortDescription"):
            self.assertTrue(0 < len(ui[label].strip()) <= 30)
        self.assertTrue(0 < len(ui["longDescription"].strip()) <= 4000)
        for field in ("composerIcon", "composerIconDark", "logo", "logoDark"):
            icon = draft[ui[field].removeprefix("./")]
            self.assertEqual(icon, skill.listing_asset("icon.png"))
            self.assertEqual(struct.unpack(">II", icon[16:24]), (768, 768))
        prompts = ui["defaultPrompt"]
        self.assertEqual(len(prompts), len(set(prompts)))
        self.assertTrue(0 < len(prompts) <= 3)
        self.assertTrue(all(0 < len(p) <= 128 and "\n" not in p for p in prompts))
        self.assertIs(info["review"]["commerce"], False)
        self.assertEqual(info["publication"]["countries"], [])
        self.assertTrue(info["publication"]["release_notes"].strip())
        cases = info["review"]["prompts"]
        self.assertTrue(0 < len(cases) <= 20 and all(0 < len(p.strip()) <= 4000 for p in cases))
        self.assertTrue(set(prompts).issubset(cases))

    def test_license_map_and_sources(self):
        files = skill.payload()
        self.assertIn(b"Copyright (c) 2026 Folkex", files["LICENSES/MIT.txt"])
        self.assertEqual(skill.sha256(files["LICENSES/GPL-3.0-or-later.txt"]).hexdigest(),
                         "3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986")
        expected = {"scripts/coat_test.py", "scripts/meadow.py", "scripts/scene.py",
                    "scripts/studio.py", "scripts/studio_stage.py", "tests/check_animation.py", "tests/check_dependencies.py",
                    "tests/check_scene.py", "tests/check_studio.py", "scripts/realize.py",
                    "examples/make-it-real/camera.py", "examples/make-it-real/turntable.py",
                    "examples/make-it-real/cinema_build.py", "examples/make-it-real/cinema_render.py",
                    "examples/make-it-real/estuary.py", "examples/make-it-real/breakers.py",
                    "examples/make-it-real/surge.py", "examples/make-it-real/runoff.py",
                    "examples/make-it-real/spindrift.py", "examples/make-it-real/meniscus.py",
                    "examples/make-it-real/capillary_shot.py", "examples/make-it-real/light_surface.py",
                    "examples/make-it-real/littoral.py", "examples/make-it-real/prism.py",
                    "examples/make-it-real/slipstream.py", "examples/make-it-real/dewpoint.py",
                    "examples/make-it-real/readout.py",
                    "examples/make-it-real/latitude.py",
                    "examples/make-it-real/radiance_edit.py",
                    "examples/make-it-real/summit.py", "examples/make-it-real/coachwork.py",
                    "examples/make-it-real/forest_kit.py"}
        expected.update(path.relative_to(ROOT).as_posix() for path in (ROOT / "tests/motion").glob("*.py"))
        expected.update(path.relative_to(ROOT).as_posix() for path in (ROOT / "tests/probes").glob("*.py"))
        listed = {line.strip() for line in files["LICENSE"].decode().splitlines()
                  if line.strip().endswith(".py")}
        self.assertEqual(listed, expected)
        for path in (sorted((ROOT / "tests").rglob("*.py")) + sorted((ROOT / "tools").glob("*.py"))
                     + sorted((ROOT / "examples").rglob("*.py"))):
            files[path.relative_to(ROOT).as_posix()] = path.read_bytes()
        for path in ("scripts/make-real.mjs", "scripts/outdoor.mjs", "scripts/physical.mjs", "scripts/flight-effects.mjs", "scripts/airflow.mjs", "scripts/valley.mjs", "scripts/radiance.mjs", "scripts/ray_water.mjs", "scripts/spray.mjs", "scripts/cfd.cu", "scripts/path_light.cu", "scripts/shore_flip.cu", "scripts/caustic.cu"):
            self.assertIn(b"SPDX-License-Identifier: MIT", files[path])
        for name, content in files.items():
            if not name.endswith(".py"):
                continue
            license_id = b"GPL-3.0-or-later" if name in expected else b"MIT"
            self.assertEqual(content.splitlines()[1], b"# SPDX-License-Identifier: " + license_id)
            if re.search(rb"^(from|import) (bpy|mathutils)\b", content, re.M):
                self.assertIn(name, expected)

    def test_upload_is_current(self):
        files = skill.payload()
        skill.verify(skill.PACKAGE.read_bytes(), files)
        self.assertEqual(skill.build(files), skill.build(files))
        files["SKILL.md"] += b"stale"
        with self.assertRaises(ValueError):
            skill.verify(skill.PACKAGE.read_bytes(), files)

    def test_entrypoint_and_guides(self):
        files = skill.payload()
        _, header, body = files["SKILL.md"].decode().split("---", 2)
        fields = dict(line.split(": ", 1) for line in header.strip().splitlines())
        self.assertEqual(fields["name"], skill.NAME)
        self.assertRegex(fields["name"], r"^[a-z0-9]+(-[a-z0-9]+)*$")
        self.assertLessEqual(len(fields["name"]), 64)
        self.assertTrue(1 <= len(fields["description"]) <= 1024)
        self.assertNotRegex(header, "[<>]")
        links = {x.split("#")[0] for x in re.findall(r"\]\(([^)]+)\)", body)}
        self.assertTrue(links <= files.keys())
        self.assertEqual({k for k in links if k.startswith("references/")},
                         {k for k in files if k.startswith("references/")})
        self.assertEqual({p.name for p in (skill.SKILL / "scripts").iterdir() if p.suffix in {".py", ".mjs", ".cu"}},
                         {Path(k).name for k in files if k.startswith("scripts/")})
        self.assertIn(f"${skill.NAME}", files["agents/openai.yaml"].decode())

    def test_both_installations_and_repeated_run(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            files = skill.payload()
            for _ in range(2):
                skill.install(home, ["claude", "codex"], files)
            for base in [".agents", ".claude"]:
                folder = home / base / "skills" / skill.NAME
                self.assertEqual({p.relative_to(folder).as_posix(): p.read_bytes()
                                  for p in folder.rglob("*") if p.is_file()}, files)

    def test_protect_local_changes_before_installing_either_copy(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            target = home / ".agents" / "skills" / skill.NAME
            target.mkdir(parents=True)
            (target / "SKILL.md").write_bytes(b"local edits")
            with self.assertRaises(FileExistsError):
                skill.install(home, ["claude", "codex"], skill.payload())
            self.assertEqual((target / "SKILL.md").read_bytes(), b"local edits")
            self.assertFalse((home / ".claude").exists())
