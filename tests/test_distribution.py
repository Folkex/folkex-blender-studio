"""Check the exact distributable and personal installations without touching real profiles."""
import importlib.util
from pathlib import Path
import re
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("distribution", ROOT / "tools" / "skill.py")
skill = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(skill)


class Distribution(unittest.TestCase):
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
