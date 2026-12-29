# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Keep the catalog, the packaged guide and the isolated Blender runs in sync."""

import ast
import contextlib
import io
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

import run_motion


class MotionTests(unittest.TestCase):
    def test_inventory(self):
        directory = Path(run_motion.__file__).resolve().parent
        guide = (
            directory.parent / "skills/folkex-blender-studio/references/motion-review.md"
        ).read_text(encoding="utf-8")
        self.assertCountEqual(run_motion.CASES, [p.stem for p in (directory / "motion").glob("*.py")])
        self.assertGreaterEqual(len(run_motion.CASES), 39)
        markers = set()
        for name, (title, marker) in run_motion.CASES.items():
            with self.subTest(case=name):
                self.assertIn(f"\x60{name}\x60", guide)
                self.assertTrue(title)
                self.assertNotIn(marker, markers)
                markers.add(marker)
                code = (directory / "motion" / (name + ".py")).read_text(encoding="utf-8")
                self.assertIn(marker, code)
                self.assertTrue(any(isinstance(node, ast.Assert) for node in ast.walk(ast.parse(code))))

    def test_isolated_subset(self):
        name = "planted"
        marker = run_motion.CASES[name][1]
        result = subprocess.CompletedProcess([], 0, marker + " 0.0")
        with patch.object(run_motion.subprocess, "run", return_value=result) as launch:
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(run_motion.main(["--blender", "my blender", name, name]), 0)
        launch.assert_called_once()
        command = launch.call_args.args[0]
        self.assertEqual(
            command[:-1],
            [
                "my blender",
                "--background",
                "--factory-startup",
                "--disable-autoexec",
                "--offline-mode",
                "--python-exit-code",
                "1",
                "--python",
            ],
        )
        self.assertEqual(Path(command[-1]), run_motion.HERE / "motion/planted.py")
        self.assertFalse(launch.call_args.kwargs.get("shell", False))

    def test_both_exit_status_and_measurement_required(self):
        name = "cycle_seam"
        marker = run_motion.CASES[name][1]
        for status, stdout in ((0, ""), (0, "log " + marker), (0, marker + "x"), (1, marker)):
            result = subprocess.CompletedProcess([], status, stdout)
            with patch.object(run_motion.subprocess, "run", return_value=result):
                with self.assertRaises(RuntimeError):
                    run_motion.execute("blender", name)

    def test_only_catalog_entries_can_run(self):
        with patch.object(run_motion.subprocess, "run") as launch:
            with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                run_motion.main(["planted", "../other"])
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(run_motion.main(["--list"]), 0)
        launch.assert_not_called()
