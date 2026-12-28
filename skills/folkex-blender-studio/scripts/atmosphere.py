# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Composite depth-aware atmosphere, lens and camera effects on a local SDR shot."""
import argparse
import csv
from contextlib import ExitStack
from fractions import Fraction
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import tempfile


def validate(fog, rays, sun, horizon, focus, aperture, dust=0., travel=0., flare=0.,
             auto_exposure=False, ev_bias=0., track_camera=False, shadows=0., grade=0., optics=0.):
    for value, low, high, key in ((shadows, 0, 1, "shadows"), (grade, 0, 1, "grade"),
                                  (optics, 0, 1, "optics"), (fog, 0, 3, "fog"), (rays, 0, 3, "rays"),
                                  (dust, 0, 4, "dust"), (travel, 0, 1, "travel"),
                                  (flare, 0, 3, "flare"), (ev_bias, -1, 1, "ev bias"),
                                  (sun[0], -2, 3, "sun x"), (sun[1], -2, 2, "sun y"),
                                  (horizon, 0, 1, "horizon"), (focus, 0, 1, "focus"),
                                  (aperture, 0, 24, "aperture")):
        if not low <= value <= high:
            raise ValueError(f"Expected {key} between {low} and {high}")
    if ev_bias and not auto_exposure:
        raise ValueError("Specify auto exposure to use an EV bias")
    if not (fog or rays or aperture or dust or flare or auto_exposure or track_camera or shadows or grade or optics):
        raise ValueError("Enable at least one effect")


def meter_step(previous, luminance, elapsed, bias=0.):
    """Meter in stops. Protect highlights faster than opening into shadow."""
    target = max(-1.5, min(1.5, math.log2(.19/max(.001, luminance))+bias))
    if previous is None:
        return target, target
    blend = -math.expm1(-elapsed/(.36 if target < previous else .96))
    return target, previous+blend*(target-previous)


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
        self.initial_sun, self.initial_horizon = sun, horizon
        self.motion = self.warp = None
        self.project_light(x, y, sun)
        self.steps = ((torch.arange(16, device=self.device)+.5)/16)[:, None, None]
        self.warm = torch.tensor([1., .598, .227], device=self.device)[:, None, None]
        self.air = torch.tensor([.57, .675, .778], device=self.device)[:, None, None]
        self.kernels = {}
        self.sun = sun
        self.horizon = horizon
        self.aspect = aspect
        self.ev = self.last_time = None
        self.exposure_log = []
        self.optics = None
        self.cloud = None
        self.screen = (x, y)

    def project_light(self, x, y, sun):
        aspect = self.size[1]/self.size[0]
        dx, dy = (x-sun[0])*aspect, y-sun[1]
        radius = torch.sqrt(dx**2+dy**2)
        self.angle = torch.atan2(dy, dx if sun[0] <= .5 else -dx)
        self.radius = radius
        self.glare = .024/(.022+radius**2)+.63*torch.exp(-radius**2/.079)
        self.light = []
        for q in (.035, .092, .20, .41, .72):
            uv = torch.stack((2*(x+(sun[0]-x)*q)-1, 2*(y+(sun[1]-y)*q)-1), dim=-1)
            self.light.append((uv[None], 1/(1-q)))
        self.shadow_steps = []
        for q in (.012, .026, .047, .078, .12, .17, .23, .30):
            uv = torch.stack((2*(x+(sun[0]-x)*q)-1, 2*(y+(sun[1]-y)*q)-1), dim=-1)
            self.shadow_steps.append((uv[None], 1/(1-q)))

    def follow(self, motion):
        # Register virtual layers to the picture, leaving the original camera path untouched.
        ox, oy, roll, distance_along, speed = motion
        sx, sy = self.initial_sun
        ax = (sx-.5)*self.aspect
        ay = sy-.5
        self.sun = (sx+ox-roll*ay/self.aspect, sy+oy+roll*ax)
        self.horizon = self.initial_horizon+oy
        self.motion = motion
        self.optics = None
        x, y = self.screen
        self.rx = (x-.5-ox)*self.aspect
        self.ry = self.horizon-y+roll*self.rx
        self.project_light(x, y, self.sun)

    def shadow(self, linear, z, seconds, strength):
        # March toward the key for near occlusion. Treat out-of-frame light paths as open.
        small = F.interpolate(z[None, None], size=self.grid, mode="area")[0, 0]
        stop = distance(small)
        shade = torch.zeros_like(stop)
        for uv, ratio in self.shadow_steps:
            blocker = 1-F.grid_sample((1-stop)[None,None], uv, align_corners=False)[0, 0]
            hit = ((stop*ratio-blocker-.016)/(.03+.11*stop)).clamp(0, 1)
            hit *= ((stop-blocker+.012)*22).clamp(0, 1)
            shade = torch.maximum(shade, hit)
        # A low-frequency cloud shadow moves across the surface in relative scene coordinates.
        along = self.motion[3] if self.motion else 0.
        x = self.rx*stop+.037*seconds
        y = self.ry*stop
        v = stop+along
        a = 4.7*x+3.4*v+.39*torch.sin(13*x+6*v)
        patch = torch.sin(a)+.47*torch.sin(7.3*x-6.7*v+4*y)+.15*torch.cos(18*x+13*v)
        cloud = torch.sigmoid(3.4*(patch-.27))
        mask = F.avg_pool2d((.47*shade+.68*cloud)[None, None], 7, stride=1, padding=3,
                            count_include_pad=False)[0, 0]
        sky_guard = ((.998-z)/.055).clamp(0, 1)
        # Preserve detail in existing dark shade and leave the sky clear.
        mask = self.expand(mask)*sky_guard*(linear.mean(0)/.07).clamp(0, 1)
        tint = torch.tensor([.66, .58, .47], device=self.device)[:, None, None]
        return linear*(1-(mask*strength).clamp(0, .92)*tint)

    def grade(self, scene, amount):
        # Mild film curve in perceptual space, with split toning and protected highlights.
        rgb = scene.clamp(0, 1)**(1/2.2)
        luma = .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
        curve = luma+.96*luma*(1-luma)*(luma-.55)
        curve = .026+.966*curve
        saturation = 1.08-.25*luma**4
        color = curve+(rgb-luma)*saturation
        cold = torch.tensor([-.064, .020, .05], device=self.device)[:, None, None]
        warm = torch.tensor([.10, .019, -.082], device=self.device)[:, None, None]
        color += 3.9*luma*(1-luma)*(cold*(1-luma)**2+warm*luma**2)
        return (rgb+amount*(color-rgb)).clamp(0, 1)**2.2

    def lens_warp(self, scene, amount):
        # Inverse sampling with edge-constrained barrel distortion and subpixel RGB separation.
        h, w = self.size
        if self.warp is None or self.warp[0] != amount:
            y, x = torch.meshgrid(torch.linspace(-1, 1, h, device=self.device),
                                  torch.linspace(-1, 1, w, device=self.device), indexing="ij")
            radius = ((x*self.aspect)**2+y*y)/(self.aspect**2+1)
            distortion = 1-amount*(.009*radius+.002*radius**2)
            split = torch.tensor([-.00095, 0., .00095], device=self.device)[:, None, None]
            scale = distortion+amount*split*radius
            self.warp = (amount, torch.stack((x*scale, y*scale), dim=-1),
                         1-.155*amount*radius**1.55)
        _, grid, vignette = self.warp
        image = F.grid_sample(scene[:, None], grid, mode="bilinear", padding_mode="border",
                              align_corners=True)[:, 0]
        return image*vignette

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
        gaps = self.openings(a)
        beam = (rho*visible*gaps).mean(0)*torch.exp(-self.radius*.70)
        direct = 1.20*beam + self.glare*(.53+.52*visible.mean(0))
        return tau, self.expand(direct)*path

    @staticmethod
    def openings(a):
        return (.024+.30*torch.exp(-((a-.42)/.087)**2)
                +.094*torch.exp(-((a-.55)/.023)**2)
                +.32*torch.exp(-((a-.726)/.061)**2)
                +.095*torch.exp(-((a-.835)/.014)**2)
                +.135*torch.exp(-((a-1.03)/.14)**2)
                +.032*(1+torch.cos(54*a+.7*torch.cos(17*a))))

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

    def lens_pattern(self):
        """Soft dispersed reflections on the optical axis. Keep the source outside the crop if requested."""
        x, y = self.screen
        sx, sy = self.sun
        u = (x-.5)*self.aspect
        v = y-.5
        sun_x, sun_y = (sx-.5)*self.aspect, sy-.5
        warm = torch.tensor([1., .53, .16], device=self.device)[:, None, None]
        r = self.radius
        veil = .32*torch.exp(-r**2/.056)+.06*torch.exp(-r**2/.44)
        streak = .20*torch.exp(-((y-sy)/.048)**2-abs(x-sx)*2.1)
        halo = .065*torch.exp(-((r-.32)/.043)**2)
        pattern = warm*(veil+streak+halo)
        # Displace opposite wavelengths a fraction of a lens radius for each reflection.
        for shift, radius, tint in ((.65, .12, (.075, .032, .009)),
                                    (.41, .035, (.057, .020, .006)),
                                    (-.27, .014, (.066, .038, .009)),
                                    (-.52, .063, (.011, .041, .033)),
                                    (-.81, .155, (.023, .009, .028)),
                                    (-.94, .078, (.041, .019, .007))):
            for channel, delta in enumerate((-.035, 0, .035)):
                s = shift+radius*delta
                rr = torch.sqrt((u-s*sun_x)**2+(v-s*sun_y)**2)/radius
                shape = .52*torch.sigmoid((1-rr)*9)+.36*torch.exp(-((rr-.93)/.125)**2)
                pattern[channel] += tint[channel]*shape
        return F.interpolate(pattern[None], size=self.size, mode="bilinear", align_corners=False)[0]

    def lens(self, scene, z, *, scene_linear=False):
        if self.optics is None:
            self.optics = self.lens_pattern()
        sx, sy = self.sun
        # Estimate visibility from the local far region. An offscreen key uses the nearest edge.
        x, y = self.screen
        mask = torch.exp(-(((x-min(1., max(0., sx)))*self.aspect)**2+
                           (y-min(1., max(0., sy)))**2)/.0025)
        depth = F.interpolate(z[None, None], size=self.grid, mode="area")[0, 0]
        light = ((depth-.82)/.16).clamp(0, 1)
        key = (mask*light).sum()/mask.sum().clamp_min(.00001)
        # The source's brightest actual pixels drive the small, moving component of lens glow.
        thumb = F.interpolate(scene[None], size=self.grid, mode="area")
        # A fixed energy fraction replaces the display-space square on an HDR input.
        hot = ((thumb-.88).clamp_min(0)*.0042 if scene_linear else (thumb-.62).clamp_min(0)**2)
        shine = F.avg_pool2d(F.pad(hot, (4,)*4, mode="replicate"), 9, stride=1)
        line = F.avg_pool2d(F.pad(hot, (35, 35, 1, 1), mode="replicate"), (3, 71), stride=1)
        scatter = F.interpolate(.51*shine+.48*line, size=self.size, mode="bilinear", align_corners=False)
        return self.optics*key + scatter[0]

    def motes(self, z, seconds, shutter, settings):
        """Project a persistent 3D cloud. Fade at depth wrap and mask every stamp against the plate."""
        h, w = self.size
        speed = settings["travel"]
        if self.cloud is None:
            generator = torch.Generator().manual_seed(7164)
            self.cloud = torch.rand((7, 1730), generator=generator).to(self.device)
        px, py, pz, phase, power, size, wobble = self.cloud
        # Recycle particles at new lateral positions during the invisible part of the depth wrap.
        along = speed*seconds
        if self.motion:
            ox, _, roll, along, speed = self.motion
        advance = pz-along/.57
        cycle = torch.floor(advance)
        px = torch.remainder(px+cycle*.381966, 1.)
        py = torch.remainder(py+cycle*.754878, 1.)
        t = .047+(advance-cycle)*.57
        fade = ((t-.047)*24).clamp(0, 1)*((.617-t)*14).clamp(0, 1)
        drift = phase*6.283+seconds*(.46+.45*wobble)
        dx = (px-.5)*self.aspect*.58+.017*torch.sin(drift)
        dy = (py-.5)*.57+.018*torch.cos(drift*.78)
        x = w*.5+h*dx/t
        y = h*self.horizon+h*dy/t
        if self.motion:
            x, y = x+w*ox-roll*h*dy/t, y+roll*h*dx/t
        # A short shutter spreads bright energy along the projected velocity.
        length = h*shutter/t
        vx = (speed*dx/t+.017*(.46+.45*wobble)*torch.cos(drift))*length
        vy = (speed*dy/t-.014*(.46+.45*wobble)*torch.sin(drift*.78))*length
        width = (.63+size**3*1.06)*h/540
        depth = 7*t/(1+6*t)
        coc = settings["aperture"]*h/1080*((depth-settings["focus"]).abs()-.06).clamp(0, .43)/.43
        radius = torch.sqrt(width**2+(.42*coc)**2).clamp(.47, 4.2)
        # Sample directional illumination at particle depth, independent of integrated camera haze.
        sx, sy = self.sun
        ux = (x/w-sx)*self.aspect
        uy = y/h-sy
        angle = torch.atan2(uy, ux if sx <= .5 else -ux)
        a = angle+.009*math.sin(.23*seconds)+.007*torch.sin(10*(dx+.014*seconds)+4*t)
        transmission = torch.ones_like(t)
        for q in (.045, .16, .34, .63):
            ix = (x*(1-q)+sx*w*q).long()
            iy = (y*(1-q)+sy*h*q).long()
            in_view = (ix>=0)&(ix<w)&(iy>=0)&(iy<h)
            shade = distance(z[iy.clamp(0, h-1), ix.clamp(0, w-1)])
            transmission *= 1-.88*in_view*((t/(1-q)-shade)*15).clamp(0, 1)*((.99-shade)*12).clamp(0, 1)
        light = (.042+3.20*self.openings(a))*torch.exp(-.85*torch.sqrt(ux**2+uy**2))
        energy = (.021+.97*power**4)*light*fade*transmission*(width/radius)**1.3
        # Elliptical spot matched to the second moment of motion during an open shutter.
        speed2 = vx**2+vy**2
        sigma2 = radius**2+speed2/12
        energy *= radius/sigma2.sqrt()
        limit = min(20, max(10, round(12*h/540)))
        grid = torch.arange(-limit, limit+1, device=self.device)
        ix = x.long()[:, None, None]+grid[None, None, :]
        iy = y.long()[:, None, None]+grid[None, :, None]
        ax = ix+.5-x[:, None, None]
        ay = iy+.5-y[:, None, None]
        along = (ax*vx[:, None, None]+ay*vy[:, None, None])**2
        rr = (ax**2+ay**2-along/(12*sigma2[:, None, None]))/radius[:, None, None]**2
        valid = (ix>=0)&(ix<w)&(iy>=0)&(iy<h)
        index = iy.clamp(0, h-1)*w+ix.clamp(0, w-1)
        visibility = ((z.view(-1)[index]-depth[:, None, None])/.035).clamp(0, 1)
        stamp = torch.exp(-.5*rr)*valid*visibility*energy[:, None, None]
        dust = torch.zeros(h*w, device=self.device)
        dust.scatter_add_(0, index.flatten(), stamp.flatten())
        return dust.view(h, w)*torch.tensor([1., .705, .257], device=self.device)[:, None, None]

    def exposure(self, scene, seconds, bias):
        # Meter before glints. Weight mid-frame more heavily and use elapsed source time.
        thumb = F.interpolate(scene[None], size=self.grid, mode="area")[0]
        luma = .2126*thumb[0]+.7152*thumb[1]+.0722*thumb[2]
        x, y = self.screen
        weights = .16+torch.exp(-((x-.5)**2/.11+(y-.60)**2/.075))
        measured = float(torch.exp((weights*luma.clamp(.018, .75).log()).sum()/weights.sum()))
        dt = 0 if self.last_time is None else seconds-self.last_time
        target, self.ev = meter_step(self.ev, measured, dt, bias)
        self.last_time = seconds
        self.exposure_log.append((seconds, measured, target, self.ev))
        return 2**self.ev

    @staticmethod
    def response(rgb, gain):
        # Preserve white while applying the metered gain to shadows.
        return (rgb*gain)/(1+(gain-1)*rgb.clamp(0, 1))

    def camera(self, scene, z, seconds, shutter, settings, result, separate):
        gain = self.exposure(scene, seconds, settings["ev_bias"]) if settings["auto_exposure"] else 1.
        extra = 0.
        if settings["dust"]:
            dust = self.motes(z, seconds, shutter, settings)*settings["dust"]
            if separate:
                result["Dust"] = self.encode(1-(1-scene)*torch.exp(-dust))
            extra = dust
        if settings["flare"]:
            flare = self.lens(scene, z)*settings["flare"]
            if separate:
                result["Flare"] = self.encode(1-(1-scene)*torch.exp(-flare))
            extra = extra+flare
        if settings["auto_exposure"] and separate:
            result["Exposure"] = self.encode(self.response(scene, gain))
        if settings["dust"] or settings["flare"]:
            scene = 1-(1-scene)*torch.exp(-extra)
        return self.response(scene, gain)

    def render(self, rgb, z, seconds, settings, breakdown=False, shutter=.02, camera_layers=False, finish_layers=False):
        fog, rays = settings["fog"], settings["rays"]
        linear = (torch.as_tensor(rgb, device=self.device).permute(2, 0, 1)/255)**2.2
        z = torch.as_tensor(z, device=self.device)
        focus, aperture = settings["focus"], settings["aperture"]
        result = {}
        isolated = finish_layers or breakdown
        if settings.get("shadows"):
            linear = self.shadow(linear, z, seconds, settings["shadows"])
            if isolated:
                result["Shadows"] = self.encode(linear)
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
        scene = self.defocus(lit, z, focus, aperture)
        if settings.get("dust") or settings.get("flare") or settings.get("auto_exposure"):
            scene = self.camera(scene, z, seconds, shutter, settings, result, breakdown or camera_layers)
        if settings.get("grade"):
            scene = self.grade(scene, settings["grade"])
            if isolated:
                result["Grade"] = self.encode(scene)
        if settings.get("optics"):
            scene = self.lens_warp(scene, settings["optics"])
        result["After"] = self.encode(scene)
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
    tracker = None
    if cfg["track_camera"]:
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from tracking import Track, cv2
        cv2.setNumThreads(3)
        tracker = Track(w, h, cfg["horizon"])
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

        for i, (pts, duration) in enumerate(clock):
            rgb = movie.stdout.read(w*h*3)
            mask = plate.stdout.read(w*h)
            if len(rgb) != w*h*3 or len(mask) != w*h:
                raise ValueError("Source or depth ended early")
            rgb = np.frombuffer(rgb, np.uint8).reshape(h, w, 3).copy()
            z = np.frombuffer(mask, np.uint8).reshape(h, w).astype(np.float32)/255
            if cfg["near_white"]:
                z = 1-z
            if tracker:
                volume.follow(tracker.step(rgb, z, float(pts*rate)))
                if job["finish_layers"] or job["breakdown"]:
                    write("Tracking", tracker.overlay(rgb), pts)
            frames = volume.render(rgb, z, float(pts*rate), cfg, job["breakdown"],
                                   min(.04, .5*float(duration*rate)), job["camera_layers"], job["finish_layers"])
            for name, data in frames.items():
                write(name, data, pts)
            if (i+1) % 100 == 0:
                print(f"Rendered {i+1} of {len(clock)}", flush=True)
        for process in (movie, plate):
            if process.stdout.read(1) or process.wait() != 0:
                raise ValueError("Unexpected end of decoded stream")
        for name in streams:
            write(name, None, None)
    if volume.exposure_log:
        with Path("Exposure.csv").open("x", encoding="utf-8", newline="") as out:
            writer = csv.writer(out)
            writer.writerow(("seconds", "weighted_luminance", "target_ev", "applied_ev"))
            writer.writerows(volume.exposure_log)
    report = {"device": str(volume.device), "outputs": list(streams)}
    if tracker:
        with Path("Tracking.csv").open("x", encoding="utf-8", newline="") as out:
            writer = csv.writer(out)
            writer.writerow(("seconds", "status", "features", "inliers", "median_residual_px",
                             "local_offset_x", "local_offset_y", "local_roll_rad", "travel", "speed"))
            writer.writerows(tracker.log)
        report["tracked_intervals"] = sum(row[1] == "tracked" for row in tracker.log)
        report["held_intervals"] = sum(row[1] == "hold" for row in tracker.log)
    return report


def apply(source, dest, *, depth=None, home=None, size=266, fog=.18, rays=1.4,
          sun=(.105, -.055), horizon=.52, focus=.8, aperture=8., near_white=False,
          breakdown=False, dust=0., travel=0., flare=0., auto_exposure=False, ev_bias=0.,
          camera_layers=False, track_camera=False, shadows=0., grade=0., optics=0., finish_layers=False):
    from catalog import reader_environment
    from depth import clock, create, locate
    from finish import ffmpeg, local_input, measure, run, timeline
    validate(fog, rays, sun, horizon, focus, aperture, dust, travel, flare, auto_exposure, ev_bias,
             track_camera, shadows, grade, optics)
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
                    aperture=aperture, near_white=near_white, dust=dust, travel=travel,
                    flare=flare, auto_exposure=auto_exposure, ev_bias=ev_bias, track_camera=track_camera,
                    shadows=shadows, grade=grade, optics=optics)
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
                   settings=settings, breakdown=breakdown, camera_layers=camera_layers,
                   finish_layers=finish_layers)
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
            if name not in ("After", "Fog", "Rays", "Focus", "Dust", "Flare", "Exposure", "Tracking", "Shadows", "Grade"):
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
        if auto_exposure:
            (work/"Exposure.csv").rename(output/"Exposure.csv")
        if track_camera:
            (work/"Tracking.csv").rename(output/"Tracking.csv")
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
        parser.add_argument("--dust", type=float, default=0., help="Illuminated particles, 0 to 4")
        parser.add_argument("--travel", type=float, default=0., help="Forward camera motion, 0 to 1 relative units per second")
        parser.add_argument("--flare", type=float, default=0., help="Veiling glare, bloom and lens reflections, 0 to 3")
        parser.add_argument("--auto-exposure", action="store_true", help="Use a time-adaptive exposure meter")
        parser.add_argument("--ev-bias", type=float, default=0., help="Automatic exposure bias in stops, -1 to 1")
        parser.add_argument("--camera-layers", action="store_true", help="Isolate each new camera effect on the atmosphere composite")
        parser.add_argument("--track-camera", action="store_true", help="Estimate relative travel and local pose from the input. Overrides --travel")
        parser.add_argument("--shadows", type=float, default=0., help="Moving soft surface shadows, 0 to 1")
        parser.add_argument("--grade", type=float, default=0., help="Warm sunlight, cool shade and a film curve, 0 to 1")
        parser.add_argument("--optics", type=float, default=0., help="Subtle radial barrel distortion, color separation and edge falloff, 0 to 1")
        parser.add_argument("--finish-layers", action="store_true", help="Export tracking overlay, shadow preview and graded pre-lens stage")
        parser.add_argument("--breakdown", action="store_true", help="Export each enabled effect separately")
        print(json.dumps(apply(**vars(parser.parse_args()))))
