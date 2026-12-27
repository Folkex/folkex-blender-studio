# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Apply one measured finish to an opaque SDR still or a single video shot."""
import argparse
import json
from fractions import Fraction
from pathlib import Path
import re
import subprocess

from catalog import ffmpeg, reader_environment


def run(binary, args, timeout):
    proc = subprocess.run([binary, "-hide_banner", "-nostdin", "-nostats", "-n", *args],
                          env=reader_environment(), timeout=timeout, capture_output=True)
    log = proc.stderr.decode(errors="replace")
    if proc.returncode:
        raise RuntimeError(log[-1600:])
    return proc.stdout, log


def measure(binary, source, video, depth_only=False):
    # Sampling follows timestamps. The grade remains fixed across the full shot.
    vf = "showinfo,scale=96:54:flags=area,format=gray"
    if video:
        vf = r"select=isnan(prev_selected_t)+gte(t-prev_selected_t\,0.5)," + vf
    raw, info = run(binary, [*source, "-map", "0:V:0", "-t", "20", "-vf", vf,
                             "-frames:v", "40" if video else "1", "-fps_mode", "passthrough",
                             "-f", "rawvideo", "pipe:1"], 120)
    fmt = set(re.findall(r"\bfmt:(\w+)", info))
    sizes = set(re.findall(r"\bs:(\d+)x(\d+)", info))
    trc = set(re.findall(r"color_trc:([\w-]+)", info))
    base_formats = {"rgb24", "yuv420p", "yuvj420p", "yuv422p", "yuvj422p", "yuv444p", "yuvj444p", "gbrp", "gray"}
    high_precision = depth_only and all(re.fullmatch(
        r"(?:yuv(?:420|422|444)p|gbrp|gray)(?:10|12|16)(?:le|be)", name) for name in fmt)
    if not raw or not fmt or not (fmt <= base_formats or high_precision):
        raise ValueError("Use an opaque 8-bit still or video. Review alpha and deep color manually.")
    hdr = depth_only and len(trc)==1 and trc <= {"smpte2084","arib-std-b67"} and "bt2020" in info
    if (re.search(r"dovi|dolby vision|icc profile|\bi:[TB]\b", info, re.I)
            or (not hdr and ("bt2020" in info or not trc <= {"unknown", "bt709", "iec61966-2-1", "smpte170m", "bt470bg"}))):
        raise ValueError("Review color-managed, HDR or interlaced sources in their native editor")
    if len(sizes) != 1:
        raise ValueError("Expected one fixed frame size")
    w, h = map(int, sizes.pop())
    if video and not depth_only and (w % 2 or h % 2):
        raise ValueError("Use an even-sized source for 4:2:0 delivery. No automatic crop.")
    if video and not depth_only:
        streams = [s for s in info.split("Stream mapping:")[0].splitlines() if "Stream #" in s]
        if any("Audio:" not in s and "Video:" not in s for s in streams) or sum("Video:" in s for s in streams) != 1:
            raise ValueError("Review captions, embedded data and multiple pictures in an editor")
    values = sorted(raw)
    return dict(width=w, height=h, samples=len(raw)//(96*54), hdr_proxy=bool(hdr),
                luma=[values[round((len(raw)-1)*p)] for p in (.01, .5, .99)])


def grade(report, tone=True, detail=True):
    low, mid, high = report["luma"]
    # Leave clipping endpoints anchored. Protect high-key and low-key work.
    gain = min(1, max(0, (239-high+low)/84)) if 50 < mid < 205 else .18
    if high-low < 22:
        gain = 0
    filters = ["format=gbrp"]
    if tone and gain:
        shadow = min(.079, low/410)*gain
        light = min(.061, (255-high)/530)*gain
        filters.append(f"curves=master='0/0 0.19/{.19-shadow:.5f} 0.5/0.5 0.81/{.81+light:.5f} 1/1':interp=pchip")
    if detail and high-low >= 22:
        filters.append(f"cas=strength={.17+.17*gain:.3f}")
    if len(filters) == 1:
        raise ValueError("No suitable change. Review the image or enable another pass.")
    return ",".join(filters)


def local_input(source):
    src = source.resolve(strict=True)
    if not src.is_file():
        raise ValueError("Expected a regular input file")
    ext = src.suffix.lower()
    formats = {".mp4":"mov", ".mov":"mov", ".m4v":"mov", ".mkv":"matroska", ".webm":"matroska",
               ".avi":"avi", ".ts":"mpegts", ".mts":"mpegts", ".m2ts":"mpegts",
               ".mpg":"mpeg", ".mpeg":"mpeg", ".flv":"flv", ".wmv":"asf"}
    video = ext in formats
    if not video and ext not in {".png", ".jpg", ".jpeg"}:
        raise ValueError("Use PNG, JPEG or a supported local video container")
    demux = ["-f", formats[ext]] if video else [
        "-f", "image2", "-pattern_type", "none", "-c:v", "png" if ext == ".png" else "mjpeg"]
    inputs = ["-protocol_whitelist", "file", *demux, "-i", str(src)]
    return inputs, video


def timeline(binary, inputs):
    # Compare all frame timestamps in seconds, including sources with different time bases.
    raw, _ = run(binary, ["-loglevel", "error", "-xerror", *inputs, "-map", "0:V:0",
                           "-vf", "scale=2:2:flags=neighbor,format=gray", "-fps_mode", "passthrough",
                           "-enc_time_base", "demux", "-frames:v", "36001", "-f", "framecrc", "-"], 600)
    rows = raw.decode("ascii").splitlines()
    unit = Fraction(next(line.split(":")[1].strip() for line in rows if line.startswith("#tb 0:")))
    frames = [row.split(",") for row in rows if row.startswith("0,")]
    if not frames or len(frames) > 36000:
        raise ValueError("Use a single shot with 1 to 36000 frames")
    # Presentation order determines how long an image stays on screen. With B-frames
    # a packet duration can refer to decode order rather than the display interval.
    pts = [int(f[2])*unit for f in frames]
    durations = [b-a for a,b in zip(pts,pts[1:])] + [int(frames[-1][3])*unit]
    return list(zip(pts, durations))


def air_graph(vf, density, color, near_white):
    """Mix distance-dependent airlight in approximate linear light, then apply the shot finish."""
    if not 0 < density <= 5 or not re.fullmatch("[0-9a-fA-F]{6}", color):
        raise ValueError("Use density in (0,5] and six RGB hex digits")
    def lut(expr):
        return "lutrgb="+":".join(f"{ch}='{expr}'" for ch in "rgb")
    # Restrict interpolation to an explicit grayscale matte. No per-frame normalization.
    z = "(1-val/maxval)" if near_white else "(val/maxval)"
    mask = lut(f"maxval*(1-exp(-{density:.7f}*{z}))")
    linear = lut("maxval*pow(val/maxval,2.2)")
    encode = lut("maxval*pow(val/maxval,1/2.2)")
    rgb = [round((n/255)**2.2*65535) for n in bytes.fromhex(color)]
    tint = "lutrgb="+":".join(f"{ch}={n}" for ch,n in zip("rgb",rgb))
    return (f"[0:V:0]format=gbrp16le,{linear},split[base][copy];"
            f"[copy]{tint}[air];[1:V:0]format=gray,format=gbrp16le,{mask}[weight];"
            f"[base][air][weight]maskedmerge,{encode},{vf}[picture]")


def finish(source, dest, tone=True, detail=True, *, depth=None, density=1.1,
           air="B6CEE3", near_white=False):
    if not (tone or detail or depth):
        raise ValueError("Enable a finish or provide a depth plate")
    if depth is None and (near_white or density != 1.1 or air != "B6CEE3"):
        raise ValueError("Air settings require a depth plate")
    if dest.is_symlink() or dest.exists():
        raise FileExistsError("Choose an unused folder")
    inputs, video = local_input(source)
    binary = ffmpeg()
    report = measure(binary, inputs, video)
    vf = grade(report, tone, detail) if tone or detail else "format=gbrp"
    compose = ["-map", "0:V:0", "-vf", vf]
    if depth is not None:
        plate, moving = local_input(depth)
        if video != moving or source.samefile(depth):
            raise ValueError("Use a separate synchronized depth plate of the same media type")
        meta = measure(binary, plate, moving)
        if (meta["width"],meta["height"]) != (report["width"],report["height"]):
            raise ValueError("Depth dimensions must match the displayed picture")
        if video:
            stamps = timeline(binary, inputs)
            if stamps != timeline(binary, plate):
                raise ValueError("Depth frame count, timestamps and durations must match the shot")
            report["matched_frames"] = len(stamps)
        compose = [*plate, "-filter_complex", air_graph(vf, density, air, near_white), "-map", "[picture]"]
        report["airlight"] = dict(density=density, rgb=air, near_white=near_white)
    enc = ["-map", "0:a?", "-c:a", "copy", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p",
           "-fps_mode", "passthrough", "-enc_time_base", "demux", "-movflags", "+faststart"] if video else [
           "-frames:v", "1", "-c:v", "png", "-pix_fmt", "rgb24", "-update", "1"]
    dest.mkdir(exist_ok=False, parents=True)
    output = dest / ("After.mp4" if video else "After.png")
    run(binary, ["-loglevel", "error", "-xerror", *inputs, *compose, "-map_metadata", "-1",
                 "-map_chapters", "-1", *enc, str(output)], 3600)
    if depth is not None and video and timeline(binary, local_input(output)[0]) != stamps:
        raise ValueError("Export timing changed. Hold delivery for timeline review.")
    # Compare actual encoded output with the same first displayed frame.
    run(binary, ["-loglevel", "error", *inputs, "-protocol_whitelist", "file", "-i", str(output),
                 "-filter_complex", "[0:V:0]format=rgb24[a];[1:V:0]format=rgb24[b];[a][b]hstack=shortest=1",
                 "-frames:v", "1", "-map_metadata", "-1", "-update", "1", str(dest/"Compare.png")], 120)
    report.update(output=output.name, filters=vf, audio="copy if present" if video else "none")
    (dest/"Report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def with_auto_depth(source, dest, tone=True, detail=True, *, home=None, size=266,
                    density=.38, air="B6CEE3"):
    """Only publish a matched set after both the depth and finish checks."""
    import tempfile
    from depth import create
    if dest.exists() or dest.is_symlink():
        raise FileExistsError("Choose an unused folder")
    dest.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
        out = Path(tmp)/"finish"
        plate = create(source, Path(tmp)/"inference", home=home, size=size)
        result = finish(source, out, tone, detail, depth=plate, density=density, air=air)
        for name in ("Depth.mp4", "Estimate.json"):
            (plate.parent/name).rename(out/name)
        if dest.exists() or dest.is_symlink():
            raise FileExistsError("Choose an unused folder")
        out.rename(dest)
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--no-tone", action="store_true")
    parser.add_argument("--no-detail", action="store_true")
    plates = parser.add_mutually_exclusive_group()
    plates.add_argument("--depth", type=Path, help="Aligned grayscale distance plate, black near by default")
    plates.add_argument("--auto-depth", action="store_true", help="Infer relative depth with local VDA Small")
    parser.add_argument("--home", type=Path, help="Trusted Video Depth Anything installation")
    parser.add_argument("--size", type=int, default=266)
    parser.add_argument("--near-white", action="store_true", help="Invert a white-near plate")
    parser.add_argument("--density", type=float)
    parser.add_argument("--air", default="B6CEE3", help="Airlight color in RRGGBB")
    args = parser.parse_args()
    if args.auto_depth:
        if args.near_white:
            parser.error("Automatic depth already uses black near and white far")
        report = with_auto_depth(args.source, args.destination, not args.no_tone, not args.no_detail,
                                 home=args.home, size=args.size, air=args.air,
                                 density=.38 if args.density is None else args.density)
    else:
        report = finish(args.source, args.destination, not args.no_tone, not args.no_detail,
                        depth=args.depth, density=1.1 if args.density is None else args.density,
                        air=args.air, near_white=args.near_white)
    print(json.dumps(report))
