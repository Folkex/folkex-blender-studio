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

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("distribution", ROOT / "tools" / "skill.py")
skill = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(skill)


class Distribution(unittest.TestCase):
    def test_directory_package(self):
        files = skill.payload()
        plugin = skill.plugin_files(files)
        skill.verify(skill.PLUGIN_ZIP.read_bytes(), plugin, skill.PLUGIN)
        prefix = f"skills/{skill.NAME}/"
        self.assertEqual(plugin["LICENSE"], files["LICENSE"])
        self.assertEqual({n for n in plugin if n.endswith("/SKILL.md")}, {prefix + "SKILL.md"})
        icon = plugin[".claude-plugin/icon.png"]
        self.assertEqual(icon[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">II", icon[16:24]), (768, 768))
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
            self.assertEqual(draft[ui[field].removeprefix("./")], plugin[".claude-plugin/icon.png"])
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
                    "scripts/studio.py", "scripts/studio_stage.py", "tests/check_dependencies.py",
                    "tests/check_scene.py", "tests/check_studio.py"}
        listed = {line.strip() for line in files["LICENSE"].decode().splitlines()
                  if line.strip().endswith(".py")}
        self.assertEqual(listed, expected)
        for path in sorted((ROOT / "tests").glob("*.py")) + sorted((ROOT / "tools").glob("*.py")):
            files[path.relative_to(ROOT).as_posix()] = path.read_bytes()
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
        self.assertEqual({p.name for p in (skill.SKILL / "scripts").glob("*.py")},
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
