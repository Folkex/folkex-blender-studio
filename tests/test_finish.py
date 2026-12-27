# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Exercise the local FFmpeg pipeline on synthetic inputs only."""
from pathlib import Path
import csv
from fractions import Fraction
import json
import os
import random
import shutil
from unittest.mock import patch
import sys
import tempfile
import unittest

SCRIPTS = Path(__file__).resolve().parents[1]/"skills"/"folkex-blender-studio"/"scripts"
sys.path.insert(0, str(SCRIPTS))
import finish
import depth
import atmosphere
sys.path.pop(0)


class Curves(unittest.TestCase):
    def test_tracking_and_grade_options(self):
        base = (0, 0, (.5, -.1), .5, .4, 0)
        atmosphere.validate(*base, track_camera=True)
        for option in ("shadows", "grade", "optics"):
            atmosphere.validate(*base, **{option: .5})
            for bad in (float("nan"), -.1, 1.1):
                with self.assertRaises(ValueError):
                    atmosphere.validate(*base, **{option: bad})

    def test_exposure_time_steps_and_limits(self):
        self.assertEqual(atmosphere.meter_step(None, .19, 0), (0, 0))
        self.assertEqual(atmosphere.meter_step(None, .001, 0), (1.5, 1.5))
        self.assertEqual(atmosphere.meter_step(None, 1, 0), (-1.5, -1.5))
        for luma in (.095, .38):
            target, once = atmosphere.meter_step(0, luma, .8)
            ev = 0
            for dt in (.06, .14, .2, .4):
                _, ev = atmosphere.meter_step(ev, luma, dt)
            self.assertAlmostEqual(once, ev)
            self.assertLess(abs(ev), abs(target))
        self.assertGreater(abs(atmosphere.meter_step(0, .38, .1)[1]),
                           abs(atmosphere.meter_step(0, .095, .1)[1]))

    def test_camera_options(self):
        base = (0, 0, (.2, .12), .46, .7, 0)
        for option in ({"auto_exposure": True}, {"dust": .8}, {"flare": 1.2}):
            atmosphere.validate(*base, **option)
        for bad in ({"travel": 1.1, "dust": 1}, {"dust": -1}, {"flare": float("nan")},
                    {"auto_exposure": True, "ev_bias": 2}, {"dust": 1, "ev_bias": .2}):
            with self.assertRaises(ValueError):
                atmosphere.validate(*base, **bad)

    def test_atmosphere_parameters_and_projection(self):
        self.assertEqual(atmosphere.distance(0), 0)
        self.assertEqual(atmosphere.distance(1), 1)
        z = [atmosphere.distance(i/100) for i in range(101)]
        self.assertTrue(all(x < y for x, y in zip(z, z[1:])))
        for bad in [(0, 0, (.3, 0), .4, .7, 0), (1, 2, (0, float("nan")), .5, .1, 2),
                    (.2, .3, (0, 0), .5, -1, 5), (1, .4, (0, .1), .5, 1, 100)]:
            with self.assertRaises(ValueError):
                atmosphere.validate(*bad)

    def test_relative_depth_worker_contract(self):
        times = [(Fraction(0), Fraction(1,24)), (Fraction(1,24),Fraction(1,30))]
        self.assertEqual(depth.clock(times), (120, [(0,5),(5,4)]))
        for bad in [[],times[::-1],times+times,[(0,0)]]:
            with self.assertRaises(ValueError):
                depth.clock(bad)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root/"weights").mkdir()
            (root/"weights"/depth.MODEL).write_bytes(b"bad checkpoint")
            with self.assertRaisesRegex(ValueError, "weights"):
                depth.verify(root)
            with self.assertRaisesRegex(ValueError, "trusted"):
                depth.locate("relative_path")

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

    def test_depth_direction_and_airlight(self):
        plate = self.work/"depth.png"
        source = self.work/"base.png"
        for target, pattern in [(plate, "color=black:size=120x72,drawbox=x=60:y=0:w=60:h=72:color=white:t=fill"),
                                (source, "color=black:size=120x72")]:
            self.call("-f", "lavfi", "-i", pattern, "-frames:v", "1", "-pix_fmt", "rgb24", "-update", "1", target)
        for invert in [True, False]:
            dst = self.work/str(invert)
            finish.finish(source, dst, False, False, depth=plate, near_white=invert, air="FFFFFF", density=1)
            raw = self.call("-i", dst/"After.png", "-pix_fmt", "rgb24", "-f", "rawvideo", "-")
            near, far = (raw[30],raw[300]) if not invert else (raw[300],raw[30])
            self.assertLessEqual(near, 2)
            self.assertAlmostEqual(far, 255*(1-2.71828**-1)**(1/2.2), delta=3)

    def test_mismatched_plates(self):
        def video(name, rate, frames, size):
            f = self.work/name
            self.call("-f", "lavfi", "-i", f"testsrc2=size={size}:rate={rate}",
                      "-frames:v", frames, "-c:v", "libx264", f)
            return f
        shot = video("src.mp4", 24, 12, "120x72")
        for i, settings in enumerate([(30,12,"120x72"), (24,11,"120x72"), (24,12,"122x72")]):
            plate = video(f"mist{i}.mp4", *settings)
            with self.assertRaisesRegex(ValueError, "Depth"):
                finish.finish(shot, self.work/"reject", False, False, depth=plate)
            self.assertFalse((self.work/"reject").exists())
        with self.assertRaises(ValueError):
            finish.air_graph("format=gbrp", float("nan"), "FFFFFF", False)
        with self.assertRaises(ValueError):
            finish.air_graph("format=gbrp", 1, "ABCD,1", False)

    def test_auto_depth_is_atomic_and_does_not_invent_a_missing_model(self):
        src = self.work/"video.mp4"
        self.call("-f","lavfi","-i","testsrc2=size=120x72:rate=24","-frames:v","10",
                  "-c:v","libx264",src)
        output = self.work/"result"
        with patch.object(depth, "create", side_effect=ValueError("Missing model")):
            with self.assertRaisesRegex(ValueError, "Missing model"):
                finish.with_auto_depth(src,output)
        self.assertFalse(output.exists())
        def synthetic_plate(source,dest,**kwargs):
            dest.mkdir()
            shutil.copyfile(source,dest/"Depth.mp4")
            (dest/"Estimate.json").write_text("{}",encoding="utf-8")
            return dest/"Depth.mp4"
        with patch.object(depth, "create", side_effect=synthetic_plate):
            result = finish.with_auto_depth(src,output)
        self.assertEqual(result["matched_frames"],10)
        self.assertEqual({p.name for p in output.iterdir()},
                         {"Depth.mp4","After.mp4","Compare.png","Report.json","Estimate.json"})

    def test_variable_clock_uses_display_intervals(self):
        clip = self.work/"variable.mp4"
        self.call("-f","lavfi","-i","testsrc2=size=120x72:rate=30:duration=2",
                  "-vf","select='lt(n,25)+gte(n,25)*not(mod(n,2))'","-fps_mode","vfr","-c:v","libx264",clip)
        stamps = finish.timeline(self.binary, finish.local_input(clip)[0])
        self.assertEqual(len(stamps),42)
        self.assertEqual(stamps[24],(Fraction(24,30),Fraction(2,30)))
        self.assertEqual(stamps[-1][0],Fraction(58,30))

    def test_atmosphere_blocks_mismatched_plate(self):
        shot = self.work/"shot.mp4"
        plate = self.work/"plate.mp4"
        for name, rate in [(shot, 24), (plate, 25)]:
            self.call("-f", "lavfi", "-i", f"testsrc2=size=128x72:rate={rate}",
                      "-frames:v", "6", "-c:v", "libx264", name)
        dest = self.work/"output"
        with patch.object(depth, "locate", return_value=(self.work, Path(sys.executable))):
            with self.assertRaisesRegex(ValueError, "timing"):
                atmosphere.apply(shot, dest, depth=plate)
            with self.assertRaisesRegex(ValueError, "automatic"):
                atmosphere.apply(shot, dest, near_white=True)
        self.assertFalse(dest.exists())

    @unittest.skipUnless(os.getenv("FOLKEX_VDA_TEST_HOME"), "Optional local VDA interpreter")
    def test_atmosphere_real_renderer(self):
        src, plate, out = self.work/"test.mp4", self.work/"mask.mp4", self.work/"layers"
        patterns = [(src, "nullsrc=size=320x180:rate=25,geq=lum='55+65*mod(floor(X/3),2)':cb=128:cr=128"),
                    (plate, "color=black:size=320x180:rate=25,drawbox=x=160:y=0:w=160:h=180:color=white:t=fill")]
        for file, pattern in patterns:
            self.call("-f", "lavfi", "-i", pattern, "-vf", "select='lt(n,3)+gte(n,3)*not(mod(n,2))'",
                      "-fps_mode", "vfr", "-frames:v", "8", "-c:v", "libx264", "-crf", "0", file)
        report = atmosphere.apply(src, out, depth=plate, home=os.environ["FOLKEX_VDA_TEST_HOME"],
                                  focus=1, aperture=22, breakdown=True)
        self.assertEqual(report["matched_frames"], 8)
        self.assertEqual(set(report["outputs"]), {"Fog", "Rays", "Focus", "After"})
        self.assertNotIn(str(self.work), json.dumps(report))
        def sample(name, x):
            frame = self.call("-i", out/(name+".mp4"), "-frames:v", "1", "-pix_fmt", "gray",
                              "-f", "rawvideo", "-")
            row = frame[90*320+x:90*320+x+90]
            return sum(row)/len(row), max(row)-min(row)
        for name in ("Fog", "Rays"):
            self.assertGreater(sample(name, 190)[0], sample(name, 20)[0]+2)
        self.assertLess(sample("Focus", 20)[1], sample("Focus", 190)[1]*.5)
        self.assertTrue((out/"Compare.png").is_file())

    @unittest.skipUnless(os.getenv("FOLKEX_VDA_TEST_HOME"), "Optional local VDA interpreter")
    def test_camera_layers_and_surface_occlusion(self):
        src, plate, out = self.work/"light.mp4", self.work/"depth.mp4", self.work/"camera"
        patterns = [(src, "nullsrc=s=480x270:r=25,geq=lum='80+60*gte(N,6)':cb=128:cr=128"),
                    (plate, "color=black:s=480x270:r=25,drawbox=x=240:y=0:w=240:h=270:color=white:t=fill")]
        for path, pattern in patterns:
            self.call("-f", "lavfi", "-i", pattern, "-vf", "select='lt(n,6)+gte(n,6)*not(mod(n,2))'",
                      "-fps_mode", "vfr", "-frames:v", "12", "-c:v", "libx264", "-crf", "0", path)
        report = atmosphere.apply(src, out, depth=plate, home=os.environ["FOLKEX_VDA_TEST_HOME"],
                                  fog=0, rays=0, aperture=0, sun=(.87, .05), dust=2., travel=.1,
                                  flare=1., auto_exposure=True, camera_layers=True)
        self.assertEqual(set(report["outputs"]), {"Dust", "Exposure", "Flare", "After"})
        with (out/"Exposure.csv").open(encoding="utf-8", newline="") as handle:
            records = list(csv.DictReader(handle))
        self.assertEqual(len(records), 12)
        stamps = finish.timeline(self.binary, finish.local_input(src)[0])
        for record, (pts, _) in zip(records, stamps):
            self.assertAlmostEqual(float(record["seconds"]), float(pts))
        self.assertGreater(float(records[6]["applied_ev"]), float(records[6]["target_ev"]))
        self.assertLess(float(records[-1]["applied_ev"]), float(records[6]["applied_ev"]))
        for effect in ("Dust", "Flare"):
            gray = self.call("-i", out/(effect+".mp4"), "-frames:v", "1", "-pix_fmt", "gray",
                             "-f", "rawvideo", "-")
            left = max(max(gray[i*480:i*480+216]) for i in range(270))
            right = max(max(gray[i*480+264:(i+1)*480]) for i in range(270))
            self.assertGreater(right, left+10)

    @unittest.skipUnless(os.getenv("FOLKEX_VDA_TEST_HOME"), "Optional local VDA interpreter")
    def test_known_pan_and_finish(self):
        # Translate one seeded texture without relying on footage or external downloads.
        src, plate, out = self.work/"pan.mp4", self.work/"mask.mp4", self.work/"shot"
        texture = self.work/"field.pgm"
        texture.write_bytes(b"P5\n544 270\n255\n"+random.Random(71).randbytes(544*270))
        self.call("-loop", "1", "-framerate", "25", "-i", texture,
                  "-vf", "crop=480:270:x=2*n:y=0", "-frames:v", "15", "-pix_fmt", "yuv420p",
                  "-c:v", "libx264", "-crf", "8", src)
        self.call("-f", "lavfi", "-i", "color=gray:s=480x270:r=25", "-frames:v", "15",
                  "-c:v", "libx264", plate)
        report = atmosphere.apply(src, out, depth=plate, home=os.environ["FOLKEX_VDA_TEST_HOME"],
                                  track_camera=True, shadows=.75, grade=.85, optics=.66,
                                  finish_layers=True, fog=0, rays=0, aperture=0)
        self.assertEqual(report["tracked_intervals"], 14)
        self.assertEqual(report["held_intervals"], 0)
        self.assertEqual(set(report["outputs"]), {"After", "Tracking", "Grade", "Shadows"})
        with (out/"Tracking.csv").open(encoding="utf-8", newline="") as handle:
            rows = list(csv.DictReader(handle))
        self.assertEqual(len(rows), 15)
        self.assertAlmostEqual(float(rows[-1]["local_offset_x"])*480, -28, delta=1)
        self.assertLess(abs(float(rows[-1]["local_offset_y"])*270), 1)
        self.assertLess(abs(float(rows[-1]["local_roll_rad"])), .005)
        def picture(name):
            return self.call("-i", out/(name+".mp4"), "-frames:v", "1",
                             "-pix_fmt", "gray", "-f", "rawvideo", "-")
        shadows, grade, final = map(picture, ("Shadows", "Grade", "After"))
        self.assertNotEqual(grade, shadows)
        self.assertNotEqual(grade, final)
        self.assertEqual(len(final), 480*270)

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
        plate = self.work/"plate.mp4"
        self.call("-i", src, "-an", "-vf", "hue=s=0", "-c:v", "libx264", plate)
        result = finish.finish(src, self.work/"air", depth=plate)
        self.assertEqual(result["matched_frames"], 36)
        self.assertEqual(before, inspect(self.work/"air"/"After.mp4"))
