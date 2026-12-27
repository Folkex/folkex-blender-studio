# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Composite relative-depth fog, directional shafts and lens defocus on a local SDR shot."""
import argparse
from contextlib import ExitStack
from fractions import Fraction
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import tempfile


def validate(fog, rays, sun, horizon, focus, aperture):
    for value, low, high, key in ((fog, 0, 3, "fog"), (rays, 0, 3, "rays"),
                                  (sun[0], -2, 3, "sun x"), (sun[1], -2, 2, "sun y"),
                                  (horizon, 0, 1, "horizon"), (focus, 0, 1, "focus"),
                                  (aperture, 0, 24, "aperture")):
        if not low <= value <= high:
            raise ValueError(f"Expected {key} between {low} and {high}")
    if not (fog or rays or aperture):
        raise ValueError("Enable at least one effect")


def distance(z):
    # The estimator encodes inverted relative disparity. Choose an artistic near/far ratio.
    return z / (7 - 6*z)


class Volume:
    """Single scattering with a camera-relative density field and screen-space light visibility."""

    def __init__(self, width, height, sun, horizon):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.size = (height, width)
        w, h = max(2, (width+2)//3), max(2, (height+2)//3)
        self.grid = (h, w)
        aspect = width / height
        y, x = torch.meshgrid((torch.arange(h, device=self.device)+.5)/h,
                              (torch.arange(w, device=self.device)+.5)/w, indexing="ij")
        self.rx, self.ry = (x-.5)*aspect, horizon-y
        self.length = torch.sqrt(1+self.rx**2+self.ry**2)
        dx, dy = (x-sun[0])*aspect, y-sun[1]
        radius = torch.sqrt(dx**2+dy**2)
        self.angle = torch.atan2(dy, dx if sun[0] <= .5 else -dx)
        self.radius = radius
        self.glare = .024/(.022+radius**2)+.63*torch.exp(-radius**2/.079)
        self.light = []
        for q in (.035, .092, .20, .41, .72):
            uv = torch.stack((2*(x+(sun[0]-x)*q)-1, 2*(y+(sun[1]-y)*q)-1), dim=-1)
            self.light.append((uv[None], 1/(1-q)))
        self.steps = ((torch.arange(16, device=self.device)+.5)/16)[:, None, None]
        self.warm = torch.tensor([1., .598, .227], device=self.device)[:, None, None]
        self.air = torch.tensor([.57, .675, .778], device=self.device)[:, None, None]
        self.kernels = {}

    def expand(self, x):
        return F.interpolate(x[None, None], size=self.size, mode="bilinear", align_corners=False)[0, 0]

    def integrate(self, z, seconds, shafts):
        # March along the view ray up to each first surface. Wind moves the low layer continuously.
        stop = distance(F.interpolate(z[None, None], size=self.grid, mode="area")[0, 0])
        t = stop*self.steps
        x = self.rx*t+.014*seconds
        y = self.ry*t
        waves = torch.sin(14*x+8*t) + .48*torch.cos(29*x-19*t+24*y) + .23*torch.sin(55*x+17*t)
        layer = torch.exp(-(y+.018).clamp_min(0)*16)
        rho = (.11+.93*layer)*(1+.21*waves)
        # Use full-resolution surface distance for the final extinction term at silhouettes.
        path = distance(z)*self.expand(self.length)
        tau = path*self.expand(rho.mean(0))
        if not shafts:
            return tau, None
        # Trace projected shadow rays. Screen exits and white/far samples are treated as open sky.
        visible = torch.ones_like(rho)
        for uv, ratio in self.light:
            blocker = 1-F.grid_sample((1-stop)[None,None], uv, align_corners=False)[0, 0]
            hit = ((t*ratio-blocker)*18).clamp(0, 1)*((.99-blocker)*14).clamp(0, 1)
            visible *= 1-.87*hit
        # Irregular off-camera openings modulate the light, with slow drift across the volume.
        a = self.angle+.009*math.sin(.23*seconds)+.007*torch.sin(10*x+4*t)
        gaps = (.024+.30*torch.exp(-((a-.42)/.087)**2)
                +.094*torch.exp(-((a-.55)/.023)**2)
                +.32*torch.exp(-((a-.726)/.061)**2)
                +.095*torch.exp(-((a-.835)/.014)**2)
                +.135*torch.exp(-((a-1.03)/.14)**2)
                +.032*(1+torch.cos(54*a+.7*torch.cos(17*a))))
        beam = (rho*visible*gaps).mean(0)*torch.exp(-self.radius*.70)
        direct = 1.20*beam + self.glare*(.53+.52*visible.mean(0))
        return tau, self.expand(direct)*path

    def disk(self, radius):
        if radius not in self.kernels:
            r = math.ceil(radius)
            a = torch.arange(-r, r+1, device=self.device, dtype=torch.float32)
            k = (radius+.5-torch.sqrt(a[:, None]**2+a[None, :]**2)).clamp(0, 1)
            self.kernels[radius] = (k/k.sum())[None, None]
        return self.kernels[radius]

    def defocus(self, rgb, z, focus, aperture):
        """Approximate a circle of confusion in disparity space with separate near and far gathers."""
        if not aperture:
            return rgb
        max_radius = min(22., aperture*z.shape[0]/1080)
        result = rgb.clone()
        for sign in (1, -1):
            offset = (z-focus)*sign
            coc = ((offset-.06)/.43).clamp(0, 1)
            alpha = ((offset+.015)/.06).clamp(0, 1)
            source = torch.cat((rgb*alpha, alpha[None]))[:, None, :, :]
            for level in (.43, 1.):
                disk = self.disk(max(.6, max_radius*level))
                p = disk.shape[2]//2
                blurred = F.conv2d(F.pad(source, (p,)*4, mode="replicate"), disk)[:, 0]
                weight = (coc/.43 if level < 1 else (coc-.43)/.57).clamp(0, 1)
                weight *= (blurred[3]*8).clamp(0, 1)
                result += weight*(blurred[:3]/blurred[3].clamp_min(.0001)-result)
        return result

    def render(self, rgb, z, seconds, settings, breakdown=False):
        fog, rays = settings["fog"], settings["rays"]
        linear = (torch.as_tensor(rgb, device=self.device).permute(2, 0, 1)/255)**2.2
        z = torch.as_tensor(z, device=self.device)
        focus, aperture = settings["focus"], settings["aperture"]
        result = {}
        lit = linear
        if fog or rays:
            tau, direct = self.integrate(z, seconds, rays)
            if fog:
                trans = torch.exp(-fog*tau)
                lit = linear*trans + self.air*(1-trans)
                if breakdown:
                    result["Fog"] = self.encode(lit)
            if rays:
                # Bound highlights smoothly and reduce spill on foreground occluders.
                light = torch.exp(-rays*direct*self.warm)
                if breakdown:
                    result["Rays"] = self.encode(1-(1-linear)*light)
                lit = 1-(1-lit)*light
        if breakdown and aperture:
            result["Focus"] = self.encode(self.defocus(linear, z, focus, aperture))
        result["After"] = self.encode(self.defocus(lit, z, focus, aperture))
        return result

    @staticmethod
    def encode(rgb):
        return ((rgb.clamp(0, 1)**(1/2.2)*255+.5).byte().permute(1, 2, 0).contiguous().cpu().numpy())


def worker(job):
    # The configured VDA interpreter already has these packages. Use the host's FFmpeg build.
    global torch, F
    import av
    import numpy as np
    import torch
    import torch.nn.functional as F
    torch.set_num_threads(min(6, os.cpu_count() or 1))
    cfg = job["settings"]
    w, h = job["width"], job["height"]
    clock = job["clock"]
    times = dict(clock)
    rate = Fraction(1, job["unit"])
    fps = Fraction(len(clock)*job["unit"], sum(d for _, d in clock)).limit_denominator(100000)
    volume = Volume(w, h, cfg["sun"], cfg["horizon"])
    print(f"Rendering {len(clock)} frames on {volume.device}", flush=True)

    with ExitStack() as stack, torch.inference_mode():
        def reader(inputs, fmt):
            command = [job["binary"], "-v", "error", "-xerror", "-nostdin", *inputs,
                       "-map", "0:V:0", "-threads", "3", "-pix_fmt", fmt, "-fps_mode", "passthrough",
                       "-f", "rawvideo", "pipe:1"]
            process = stack.enter_context(subprocess.Popen(command, stdout=subprocess.PIPE,
                                                         stdin=subprocess.DEVNULL, env=job["reader_env"]))
            stack.callback(process.kill)
            return process

        movie, plate = reader(job["inputs"], "rgb24"), reader(job["depth"], "gray")
        streams = {}

        def write(name, rgb, pts):
            if name not in streams:
                mux = stack.enter_context(av.open(name+".mp4", "w", format="mp4"))
                stream = mux.add_stream("libx264", rate=fps)
                stream.width, stream.height = w, h
                stream.pix_fmt = "yuv420p"
                stream.time_base = stream.codec_context.time_base = rate
                stream.options = {"crf": "14", "preset": "veryfast", "bf": "0", "threads": "2"}
                streams[name] = mux, stream
            mux, stream = streams[name]
            frame = None
            if rgb is not None:
                frame = av.VideoFrame.from_ndarray(rgb, format="rgb24")
                frame.pts, frame.time_base = pts, rate
            for packet in stream.encode(frame):
                packet.duration = times[packet.pts]
                mux.mux(packet)

        for i, (pts, _) in enumerate(clock):
            rgb = movie.stdout.read(w*h*3)
            mask = plate.stdout.read(w*h)
            if len(rgb) != w*h*3 or len(mask) != w*h:
                raise ValueError("Source or depth ended early")
            rgb = np.frombuffer(rgb, np.uint8).reshape(h, w, 3).copy()
            z = np.frombuffer(mask, np.uint8).reshape(h, w).astype(np.float32)/255
            if cfg["near_white"]:
                z = 1-z
            for name, data in volume.render(rgb, z, float(pts*rate), cfg, job["breakdown"]).items():
                write(name, data, pts)
            if (i+1) % 100 == 0:
                print(f"Rendered {i+1} of {len(clock)}", flush=True)
        for process in (movie, plate):
            if process.stdout.read(1) or process.wait() != 0:
                raise ValueError("Unexpected end of decoded stream")
        for name in streams:
            write(name, None, None)
    return {"device": str(volume.device), "outputs": list(streams)}


def apply(source, dest, *, depth=None, home=None, size=266, fog=.18, rays=1.4,
          sun=(.105, -.055), horizon=.52, focus=.8, aperture=8., near_white=False,
          breakdown=False):
    from catalog import reader_environment
    from depth import clock, create, locate
    from finish import ffmpeg, local_input, measure, run, timeline
    validate(fog, rays, sun, horizon, focus, aperture)
    if near_white and depth is None:
        raise ValueError("The automatic estimate already uses black near and white far")
    if dest.exists() or dest.is_symlink():
        raise FileExistsError("Use a fresh output folder")
    inputs, moving = local_input(source)
    if not moving:
        raise ValueError("Use a video shot")
    binary = str(Path(ffmpeg()).resolve(strict=True))
    info = measure(binary, inputs, True)
    stamps = timeline(binary, inputs)
    unit, timings = clock(stamps)
    root, python = locate(home)
    settings = dict(fog=fog, rays=rays, sun=sun, horizon=horizon, focus=focus,
                    aperture=aperture, near_white=near_white)
    dest = dest.absolute()
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
        work = Path(tmp)
        output = work/"deliver"
        output.mkdir()
        automatic = depth is None
        if automatic:
            depth = create(source, work/"estimate", home=root, size=size)
        plate, video = local_input(depth)
        if not video or depth.samefile(source):
            raise ValueError("Expected a separate registered depth video")
        meta = measure(binary, plate, True)
        if any(info[k] != meta[k] for k in ("width", "height")):
            raise ValueError("Depth dimensions differ from the picture")
        if stamps != timeline(binary, plate):
            raise ValueError("Depth timing differs from the picture")
        job = dict(inputs=inputs, depth=plate, binary=binary, reader_env=reader_environment(),
                   width=info["width"], height=info["height"], unit=unit, clock=timings,
                   settings=settings, breakdown=breakdown)
        (work/"job.json").write_text(json.dumps(job), encoding="utf-8")
        env = {k:os.environ[k] for k in ("SystemRoot", "TMP", "TEMP", "LOCALAPPDATA", "HOME",
                                         "USERPROFILE", "CUDA_VISIBLE_DEVICES", "LANG", "LC_ALL")
               if k in os.environ}
        env["PATH"] = str(python.parent)+os.pathsep+os.defpath
        if os.name == "nt":
            env["PATH"] += os.pathsep+str(Path(env["SystemRoot"])/"System32")
        subprocess.run([str(python), "-I", "-B", "-X", "pycache_prefix="+str(work/"bytecode"),
                        str(Path(__file__).resolve()), "--worker"], cwd=tmp, env=env, check=True)
        report = json.loads((work/"run.json").read_text(encoding="utf-8"))
        for name in report["outputs"]:
            if name not in ("After", "Fog", "Rays", "Focus"):
                raise ValueError("Unexpected render output")
            path = output/(name+".mp4")
            run(binary, ["-v", "error", "-xerror", *local_input(work/path.name)[0], *inputs,
                         "-map", "0:V:0", "-map", "1:a?", "-c", "copy", "-map_metadata", "-1",
                         "-map_chapters", "-1", "-movflags", "+faststart", str(path)], 3600)
            if timeline(binary, local_input(path)[0]) != stamps:
                raise ValueError(f"{name} output clock changed")
        run(binary, ["-v", "error", *inputs, *local_input(output/"After.mp4")[0],
                     "-filter_complex", "[0:V:0][1:V:0]hstack=shortest=1",
                     "-frames:v", "1", "-map_metadata", "-1", "-update", "1",
                     str(output/"Compare.png")], 120)
        if automatic:
            for filename in ("Depth.mp4", "Estimate.json"):
                (depth.parent/filename).rename(output/filename)
        report.update(settings=settings, matched_frames=len(stamps), automatic=automatic,
                      width=info["width"], height=info["height"], audio="source stream copy if present",
                      method="16 relative depth samples, screen-space shadows, approximate lens blur")
        (output/"Report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
        if dest.exists() or dest.is_symlink():
            raise FileExistsError("Use a fresh output folder")
        output.rename(dest)
    return report


if __name__ == "__main__":
    if sys.argv[1:] == ["--worker"]:
        if not sys.flags.isolated:
            raise RuntimeError("Use the configured isolated runtime")
        data = worker(json.loads(Path("job.json").read_text(encoding="utf-8")))
        Path("run.json").write_text(json.dumps(data), encoding="utf-8")
    else:
        parser = argparse.ArgumentParser(description=__doc__)
        parser.add_argument("source", type=Path)
        parser.add_argument("dest", type=Path)
        parser.add_argument("--depth", type=Path, help="Registered depth movie. Omit for automatic estimation")
        parser.add_argument("--home", type=Path, help="Local Video Depth Anything runtime")
        parser.add_argument("--size", type=int, default=266, help="Estimator input size")
        parser.add_argument("--near-white", action="store_true")
        parser.add_argument("--fog", type=float, default=.18, help="Extinction scale, 0 to 3")
        parser.add_argument("--rays", type=float, default=1.4, help="Shaft intensity, 0 to 3")
        parser.add_argument("--sun", type=float, nargs=2, default=(.105, -.055), metavar=("X", "Y"),
                            help="Projected light, normalized from upper left. Can be offscreen")
        parser.add_argument("--horizon", type=float, default=.52)
        parser.add_argument("--focus", type=float, default=.8, help="Relative focus from 0 near to 1 far")
        parser.add_argument("--aperture", type=float, default=8., help="Maximum blur radius in pixels at 1080p")
        parser.add_argument("--breakdown", action="store_true", help="Export each enabled effect separately")
        print(json.dumps(apply(**vars(parser.parse_args()))))
