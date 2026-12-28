# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Verify frame numbering and rates independently of scene content."""
import itertools
from pathlib import Path
import runpy
import unittest

ROOT = Path(__file__).resolve().parents[1]
plan = runpy.run_path(str(ROOT / "skills/folkex-blender-studio/scripts/shot_review.py"))["plan"]


class ReviewPlan(unittest.TestCase):
    def test_short_contact_and_missed_endpoint(self):
        result = plan(1, 400, 30, 10, [49], 1)
        self.assertEqual(result["preview"], dict(first=1, last=391, count=40, step=10, fps="3", misses_end=True))
        self.assertEqual(result["full_speed_ranges"], [[1, 2], [48, 50], [399, 400]])
        self.assertEqual(result["additional_frames"], [2, 48, 49, 50, 399, 400])
        self.assertEqual(result["unique_review_frames"], 46)
        self.assertEqual(result["delivery"]["step"], 1)

    def test_exact_rate_and_overlapping_spans(self):
        result = plan(1001, 1024, "24000/1001", 8, [1014, 1012, 1012])
        self.assertEqual(result["preview"]["fps"], "3000/1001")
        self.assertEqual(result["delivery"]["seconds"], "1001/1000")
        self.assertEqual(result["full_speed_ranges"], [[1001, 1003], [1010, 1016], [1022, 1024]])

    def test_all_short_ranges(self):
        for n, step, radius in itertools.product(range(1, 35), range(1, 12), range(5)):
            frames = list(range(-3, n - 3))
            event = frames[n // 2]
            result = plan(frames[0], frames[-1], 24, step, [event], radius)
            target = {f for f in frames if any(abs(f - v) <= radius for v in (frames[0], event, frames[-1]))}
            uniform = set(frames[::step])
            self.assertEqual(result["additional_frames"], sorted(target - uniform))
            self.assertEqual(result["unique_review_frames"], len(target | uniform))
            self.assertEqual(result["preview"]["misses_end"], frames[-1] not in uniform)
            self.assertEqual([f for a, b in result["full_speed_ranges"] for f in range(a, b+1)], sorted(target))

    def test_reject_invalid_inputs(self):
        for args in [(5, 4, 24, 1), (1, 2, "0", 1), (1, 2, 24, 0), (1, 2, 24, 1, [0]),
                     (1, 2, 24, 1, [3]), (1, 2, 24, 1, [], -1), (0, 1_000_000, "30", 2)]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                plan(*args)
