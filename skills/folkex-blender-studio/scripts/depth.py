# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Generate a time-matched relative depth video with a local Video Depth Anything Small installation."""
import argparse
from fractions import Fraction
from hashlib import sha256
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import tempfile

REVISION = "4f5ae23172ba60fd7bc11ef671cca678842c7072"
MODEL = "video_depth_anything_vits.pth"
WEIGHT_SHA = "13379300b739e659f076a59d52e9801bd8d38c541a7e71f73bbca4dcfb013609"
CODE_SHA = "5dfbe0ee0e5da0057c7bc216f049c140b658932f272f69a07e722c8f21a06ddf"
CONFIG = Path.home()/".config"/"folkex"/"video-depth.json"


def locate(home=None):
    home = home or os.environ.get("FOLKEX_VDA_HOME")
    if not home and CONFIG.is_file():
        home = json.loads(CONFIG.read_text(encoding="utf-8"))["home"]
    if not home or not Path(home).is_absolute():
        raise ValueError("Provide --home or FOLKEX_VDA_HOME pointing to a trusted local installation")
    root = Path(home).resolve(strict=True)
    python = root/"python"/("Scripts/python.exe" if os.name == "nt" else "bin/python")
    if os.name == "nt" and not python.is_file():
        python = root/"python"/"python.exe"
    if not python.is_file():
        raise ValueError("Install the separate VDA Python runtime first")
    return root, python


def verify(root):
    weight = root/"weights"/MODEL
    with weight.open("rb") as file:
        if sha256_stream(file) != WEIGHT_SHA:
            raise ValueError("Unexpected VDA Small weights. Refusing to load this checkpoint.")
    source = root/"source"
    paths = [p for pkg in ("video_depth_anything", "utils") for p in (source/pkg).rglob("*")]
    digest = sha256()
    for p in sorted(paths, key=lambda x: x.relative_to(source).as_posix()):
        if p.is_symlink() or p.suffix.lower() in {".so", ".pyd", ".dll"}:
            raise ValueError("Unexpected native extension or link in the VDA source")
        if p.suffix == ".py":
            digest.update(p.relative_to(source).as_posix().encode()+b"\0")
            digest.update(sha256(p.read_bytes().replace(b"\r\n", b"\n")).digest())
    if digest.hexdigest() != CODE_SHA:
        raise ValueError("Verify the official Video Depth Anything source at "+REVISION)
    return source, weight


def sha256_stream(file):
    digest = sha256()
    for block in iter(lambda: file.read(2**20), b""):
        digest.update(block)
    return digest.hexdigest()


def clock(stamps):
    if not stamps or stamps[0][0] != 0 or any(duration <= 0 for _, duration in stamps):
        raise ValueError("Expected a zero-based clock with positive frame durations")
    unit = 1
    last = -1
    for time, duration in stamps:
        unit = math.lcm(unit, time.denominator, duration.denominator)
        if time <= last or unit > 2**30:
            raise ValueError("Unsupported video time base or non-increasing timestamps")
        last = time
    return unit, [(int(t*unit), int(d*unit)) for t,d in stamps]


def estimate(job, *, guidance=None):
    # This worker runs under an isolated interpreter, without importing the host project.
    import av
    import cv2
    import numpy as np
    import torch
    root = Path(job["home"])
    source, weight = verify(root)
    sys.path.insert(0, str(source))
    from video_depth_anything.video_depth import VideoDepthAnything
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = VideoDepthAnything(encoder="vits", features=64, out_channels=[48,96,192,384])
    model.load_state_dict(torch.load(weight, map_location="cpu", weights_only=True), strict=True)
    model.to(device).eval()
    width, height = job["width"], job["height"]
    w, h = job["work"]
    timings, unit = job["timings"], job["unit"]
    work = Path.cwd()
    count = len(timings)
    fps = Fraction(count*unit, sum(d for _,d in timings)).limit_denominator(100000)
    raw = work/"prediction.bin"
    # Store compact predictions on disk. Keep at most one window plus overlap in host memory.
    blocks, history, anchors, samples = [], [], None, []
    start = 0
    if guidance is not None:
        raw = Path(job["linear_output"])/"Disparity.f32"
    with raw.open("xb") as cache:
        def predict(frames, flush=False):
            nonlocal history, anchors, start, samples
            if frames:
                rgb = np.stack(history+frames)
                with torch.inference_mode():
                    pred, _ = model.infer_video_depth(rgb, float(fps), input_size=job["size"],
                                                      device=device, fp32=device=="cpu")
                if pred.shape != (len(rgb), h, w) or not np.isfinite(pred).all():
                    raise ValueError("Model returned invalid depth values")
                if history:
                    # Align the affine ambiguity between long video batches using shared pictures.
                    x = pred[:len(history), ::8, ::8].reshape(-1).astype(np.float64)
                    y = anchors[:, ::8, ::8].reshape(-1).astype(np.float64)
                    variance = x.var()
                    scale = ((x-x.mean())*(y-y.mean())).mean()/variance if variance>1e-10 else 1.
                    if not math.isfinite(scale) or scale <= 0:
                        raise ValueError("Lost relative depth correspondence. Split the shot at this boundary.")
                    pred = (pred*scale + (y.mean()-scale*x.mean())).astype(np.float32)
                fresh = pred[len(history):]
                fresh.astype("<f4", copy=False).tofile(cache)
                samples.extend(fresh[:,::max(1,h//12),::max(1,w//20)].reshape(-1).tolist())
                history = list(rgb[-10:])
                anchors = pred[-10:].copy()
            if flush and samples:
                lo,hi = np.percentile(samples,[.5,99.5])
                if hi-lo < 1e-6:
                    raise ValueError("No usable depth range. Review the shot.")
                end = cache.tell()//(4*w*h)
                blocks.append((start,end,float(lo),float(hi)))
                start, history, anchors, samples = end, [], None, []

        batch, prev = [], None
        from contextlib import nullcontext
        with (sys.stdin.buffer if guidance is None else nullcontext(guidance)) as stream_in:
            for i in range(count):
                frame = stream_in.read(w*h*3)
                if len(frame) != w*h*3:
                    raise ValueError("Video ended before the last expected frame")
                pic = np.frombuffer(frame, dtype=np.uint8).reshape(h,w,3)
                sample = cv2.resize(pic, (32,18), interpolation=cv2.INTER_AREA)
                if prev is not None and cv2.absdiff(sample,prev).mean() > 61:
                    predict(batch, True)
                    batch = []
                prev = sample
                batch.append(pic)
                if len(batch) == 88:
                    predict(batch)
                    batch = []
            if stream_in.read(1):
                raise ValueError("Decoded frame count changed")
            predict(batch, True)

    if guidance is not None:
        return dict(blocks=blocks, work=[w,h], model=MODEL, revision=REVISION, frames=count, device=device)

    # A single percentile window per continuous shot prevents per-frame exposure pumping.
    rate = Fraction(1,unit)
    with av.open(str(work/"Depth.mp4"),"w",format="mp4") as mux, raw.open("rb") as file:
        stream = mux.add_stream("libx264",rate=fps)
        stream.width,stream.height = width,height
        stream.pix_fmt = "yuv420p" if not (width%2 or height%2) else "yuv444p"
        stream.time_base = stream.codec_context.time_base = rate
        stream.options = {"crf":"0","preset":"veryfast","bf":"0","threads":"2"}
        duration = dict(timings)
        def write(packets):
            for packet in packets:
                packet.duration = duration[packet.pts]
                mux.mux(packet)
        for start,end,lo,hi in blocks:
            for i in range(start,end):
                depth = np.fromfile(file,dtype="<f4",count=w*h).reshape(h,w)
                # VDA Small is relative inverse depth. Deliver black near, white far.
                gray = np.clip((hi-depth)*(255./(hi-lo)),0,255).round().astype(np.uint8)
                if (w,h)!=(width,height):
                    gray = cv2.resize(gray,(width,height),interpolation=cv2.INTER_LINEAR)
                video_frame = av.VideoFrame.from_ndarray(gray,format="gray")
                video_frame.pts,video_frame.time_base = timings[i][0],rate
                write(stream.encode(video_frame))
        write(stream.encode())
    return dict(device=device, frames=count, shot_boundaries=[b[0] for b in blocks], hdr_proxy=job["hdr_proxy"],
                model="Video Depth Anything Small", source_revision=REVISION, input_size=job["size"],
                working_dimensions=[w,h], dimensions=[width,height], convention="relative, black near, white far")


def create(source, destination, *, home=None, size=266, remember=False):
    from finish import ffmpeg, local_input, measure, timeline
    root, python = locate(home)
    inputs, moving = local_input(source)
    if not moving:
        raise ValueError("Choose a local video")
    if destination.exists() or destination.is_symlink():
        raise FileExistsError("Choose an unused destination")
    if not 140 <= size <= 518 or size%14:
        raise ValueError("Use an input size from 140 to 518 in steps of 14")
    binary = ffmpeg()
    info = measure(binary, inputs, True, depth_only=True)
    width,height = info["width"],info["height"]
    stamps = timeline(binary, inputs)
    unit,timings = clock(stamps)
    factor = min(1.,max(672,size*1.8)/max(width,height))
    w,h = [max(2,round(value*factor/2)*2) for value in (width,height)]
    destination = destination.absolute()
    destination.parent.mkdir(parents=True,exist_ok=True)
    if remember and CONFIG.exists():
        raise FileExistsError("A runtime is already registered. Use --home for a one-off selection.")
    import shutil
    if shutil.disk_usage(destination.parent).free < len(timings)*(w*h*4+width*height)+128*2**20:
        raise ValueError("Insufficient space for the working depth cache. Use a larger output volume.")
    with tempfile.TemporaryDirectory(dir=destination.parent) as tmp:
        work = Path(tmp)
        proxy = ("zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,"
                 "tonemap=tonemap=mobius:desat=2,zscale=t=bt709:m=bt709:r=tv,format=yuv444p,"
                 if info["hdr_proxy"] else "")
        cmd = [binary, "-loglevel","error","-xerror","-nostdin",*inputs,"-map","0:V:0",
               "-vf",proxy+f"scale={w}:{h}:flags=area,format=rgb24","-fps_mode","passthrough",
               "-f","rawvideo","pipe:1"]
        job = dict(home=str(root),width=width,height=height,work=[w,h],size=size,hdr_proxy=info["hdr_proxy"],
                   unit=unit,timings=timings)
        (work/"job.json").write_text(json.dumps(job),encoding="utf-8")
        env = {k:os.environ[k] for k in ("SystemRoot","TMP","TEMP","LOCALAPPDATA","HOME","USERPROFILE",
                                           "CUDA_VISIBLE_DEVICES","LANG","LC_ALL") if k in os.environ}
        env["PATH"] = str(python.parent)+os.pathsep+os.defpath
        if os.name=="nt":
            env["PATH"] += os.pathsep+str(Path(env["SystemRoot"])/"System32")
        args = [str(python),"-I","-B","-X","pycache_prefix="+str(work/"bytecode"),
                str(Path(__file__).resolve()),"--worker"]
        from catalog import reader_environment
        with subprocess.Popen(cmd, stdout=subprocess.PIPE, stdin=subprocess.DEVNULL,
                              env=reader_environment()) as decoder:
            try:
                subprocess.run(args,cwd=tmp,env=env,stdin=decoder.stdout,check=True)
                if decoder.wait() != 0:
                    raise ValueError("FFmpeg could not decode the entire video")
            finally:
                if decoder.poll() is None:
                    decoder.kill()
        check = timeline(binary, local_input(work/"Depth.mp4")[0])
        if check != stamps:
            first = next((i for i,(a,b) in enumerate(zip(stamps,check)) if a!=b), min(len(check),len(stamps)))
            raise ValueError(f"Depth clock differs at frame {first}. Expected {stamps[first:first+1]}, got {check[first:first+1]}.")
        destination.mkdir(exist_ok=False)
        for name in ("Depth.mp4","Estimate.json"):
            (work/name).rename(destination/name)
    if remember:
        CONFIG.parent.mkdir(parents=True,exist_ok=True)
        with CONFIG.open("x",encoding="utf-8") as f:
            json.dump({"home":str(root)},f)
    return destination/"Depth.mp4"


if __name__=="__main__":
    if sys.argv[1:]==["--worker"]:
        if not sys.flags.isolated:
            raise RuntimeError("The worker must run under the isolated interpreter")
        spec = json.loads(Path("job.json").read_text(encoding="utf-8"))
        result = estimate(spec)
        Path("Estimate.json").write_text(json.dumps(result,indent=2),encoding="utf-8")
    else:
        parser = argparse.ArgumentParser(description=__doc__)
        parser.add_argument("source",type=Path)
        parser.add_argument("destination",type=Path)
        parser.add_argument("--home",type=Path)
        parser.add_argument("--size",type=int,default=266)
        parser.add_argument("--remember",action="store_true",help="Register the successful local runtime for this user")
        args = parser.parse_args()
        print(create(**vars(args)))
