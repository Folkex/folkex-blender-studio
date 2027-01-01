# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Keep the public measurements discoverable, offline and specific to the requested case."""

import ast
import contextlib
import io
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

import run_motion
import run_probes


class SceneProbeTests(unittest.TestCase):
    def test_measured_cases_and_guide_agree(self):
        folder = run_motion.HERE / "probes"
        refs = folder.parents[1] / "skills/folkex-blender-studio/references"
        guide = "\n".join(
            (refs / name).read_text(encoding="utf-8")
            for name in ("scene-review.md", "character-and-shot.md", "surface-fit.md")
        )
        self.assertCountEqual((p.stem for p in folder.glob("*.py")), run_probes.CASES)
        self.assertGreaterEqual(len(run_probes.CASES), 154)
        markers = {m for _, m in run_motion.CASES.values()}
        for name, (title, marker) in run_probes.CASES.items():
            with self.subTest(case=name):
                self.assertIn(f"`{name}`", guide)
                self.assertTrue(title.strip())
                self.assertNotIn(marker, markers)
                markers.add(marker)
                source = (folder / (name + ".py")).read_text(encoding="utf-8")
                code = ast.parse(source)
                self.assertTrue(ast.get_docstring(code))
                self.assertIn(marker, source)
                self.assertTrue(any(isinstance(n, ast.Assert) for n in ast.walk(code)))
                self.assertIn("not __debug__", source)
                self.assertIn("bpy.app.online_access", source)
                self.assertIn("bpy.context.preferences.filepaths.use_scripts_auto_execute", source)
                self.assertIn("bpy.data.filepath", source)

    def test_character_and_shot_examples_are_runnable(self):
        refs = run_motion.HERE.parent / "skills/folkex-blender-studio/references"
        guide = (refs / "character-and-shot.md").read_text(encoding="utf-8")
        examples = [
            line.split()[3:] for line in guide.splitlines()
            if line.startswith("python tests/run_probes.py --details ")
        ]
        self.assertGreaterEqual(len(examples), 3)
        for group in examples:
            with self.subTest(group=group):
                self.assertGreaterEqual(len(group), 2)
                with contextlib.redirect_stdout(io.StringIO()) as listing:
                    self.assertEqual(run_probes.main(["--list", *group]), 0)
                self.assertEqual([line.split()[0] for line in listing.getvalue().splitlines()], group)

    def test_surface_examples_cover_the_new_measurements_once(self):
        refs = run_motion.HERE.parent / "skills/folkex-blender-studio/references"
        guide = (refs / "surface-fit.md").read_text(encoding="utf-8")
        examples = [
            line.split()[3:] for line in guide.splitlines()
            if line.startswith("python tests/run_probes.py --details ")
        ]
        expected = {
            "hinge_rings", "knee_fold", "shoe_offsets", "cube_support", "relief_scale",
            "repeat_join", "shadow_mask",
            "diagonal_faces", "seam_intent", "quad_spacing", "bake_slots", "bake_ray_window",
            "ao_transfer", "bake_roughness", "bake_precision",
        }
        self.assertCountEqual([name for group in examples for name in group], expected)
        for group in examples:
            with self.subTest(group=group):
                self.assertGreaterEqual(len(group), 2)
                with contextlib.redirect_stdout(io.StringIO()) as listing:
                    self.assertEqual(run_probes.main(["--list", *group]), 0)
                self.assertEqual([line.split()[0] for line in listing.getvalue().splitlines()], group)

    def test_subset_is_separate_from_motion(self):
        cases = ["height_gain", "height_order", "height_gain"]
        results = [
            subprocess.CompletedProcess([], 0, run_probes.CASES[name][1]) for name in cases[:2]
        ]
        with patch.object(run_motion.subprocess, "run", side_effect=results) as run:
            with contextlib.redirect_stdout(io.StringIO()) as out:
                self.assertEqual(run_probes.main(["--blender", "custom executable", *cases]), 0)
        self.assertIn("Passed 2 independent Blender scene checks.", out.getvalue())
        self.assertEqual(run.call_count, 2)
        for name, call in zip(cases, run.call_args_list):
            command = call.args[0]
            self.assertEqual(command[0], "custom executable")
            self.assertEqual(Path(command[-1]), run_motion.HERE / "probes" / (name + ".py"))
            for option in ("--background", "--factory-startup", "--offline-mode", "--disable-autoexec"):
                self.assertIn(option, command)
            self.assertLess(command.index("--python-exit-code"), command.index("--python"))
            self.assertFalse(call.kwargs.get("shell", False))

    def test_reject_wrong_measurement_or_failed_process(self):
        marker = run_probes.CASES["alpha_over"][1]
        other = run_probes.CASES["alpha_factor"][1]
        for status, trace in ((0, other), (0, marker + "x"), (0, ""), (1, marker)):
            result = subprocess.CompletedProcess([], status, trace)
            with patch.object(run_motion.subprocess, "run", return_value=result) as run:
                with contextlib.redirect_stderr(io.StringIO()):
                    self.assertEqual(run_probes.main(["alpha_over", "alpha_factor"]), 1)
                run.assert_called_once()

    def test_catalog_validation_precedes_launch(self):
        with patch.object(run_motion.subprocess, "run") as run:
            for value in ("../other", "planted", "probes/gn_area.py"):
                with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
                    run_probes.main(["gn_area", value])
            with contextlib.redirect_stdout(io.StringIO()) as out:
                self.assertEqual(run_probes.main(["--list"]), 0)
            self.assertCountEqual(
                [line.split()[0] for line in out.getvalue().splitlines()], run_probes.CASES
            )
            run.assert_not_called()
