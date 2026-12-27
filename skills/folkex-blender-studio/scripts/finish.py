# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Apply one measured finish to an opaque SDR still or a single video shot."""
import argparse
import json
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


def measure(binary, source, video):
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
    if not raw or not fmt or not fmt <= {"rgb24", "yuv420p", "yuvj420p", "yuv422p", "yuvj422p",
                                       "yuv444p", "yuvj444p", "gbrp", "gray"}:
        raise ValueError("Use an opaque 8-bit still or video. Review alpha and deep color manually.")
    if (not trc <= {"unknown", "bt709", "iec61966-2-1", "smpte170m", "bt470bg"}
            or re.search(r"bt2020|smpte2084|arib-std-b67|dovi|icc profile|\bi:[TB]\b", info, re.I)):
        raise ValueError("Review color-managed, HDR or interlaced sources in their native editor")
    if len(sizes) != 1:
        raise ValueError("Expected one fixed frame size")
    w, h = map(int, sizes.pop())
    if video and (w % 2 or h % 2):
        raise ValueError("Use an even-sized source for 4:2:0 delivery. No automatic crop.")
    if video:
        streams = [s for s in info.split("Stream mapping:")[0].splitlines() if "Stream #" in s]
        if any("Audio:" not in s and "Video:" not in s for s in streams) or sum("Video:" in s for s in streams) != 1:
            raise ValueError("Review captions, embedded data and multiple pictures in an editor")
    values = sorted(raw)
    return dict(width=w, height=h, samples=len(raw)//(96*54),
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


def finish(source, dest, tone=True, detail=True):
    src = source.resolve(strict=True)
    if not src.is_file() or not tone and not detail:
        raise ValueError("Expected a regular input file and an enabled pass")
    if dest.is_symlink() or dest.exists():
        raise FileExistsError("Choose an unused folder")
    ext = src.suffix.lower()
    video = ext in {".mp4", ".mov", ".mkv", ".webm"}
    if not video and ext not in {".png", ".jpg", ".jpeg"}:
        raise ValueError("Supported inputs are PNG, JPEG, MOV, MP4, MKV and WebM")
    demux = ["-f", "mov" if ext in {".mp4", ".mov"} else "matroska"] if video else [
        "-f", "image2", "-pattern_type", "none", "-c:v", "png" if ext == ".png" else "mjpeg"]
    inputs = ["-protocol_whitelist", "file", *demux, "-i", str(src)]
    binary = ffmpeg()
    report = measure(binary, inputs, video)
    vf = grade(report, tone, detail)
    enc = ["-map", "0:a?", "-c:a", "copy", "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p",
           "-fps_mode", "passthrough", "-enc_time_base", "demux", "-movflags", "+faststart"] if video else [
           "-frames:v", "1", "-c:v", "png", "-pix_fmt", "rgb24", "-update", "1"]
    dest.mkdir(exist_ok=False, parents=True)
    output = dest / ("After.mp4" if video else "After.png")
    run(binary, ["-loglevel", "error", "-xerror", *inputs, "-map", "0:V:0", "-map_metadata", "-1",
                 "-map_chapters", "-1", "-vf", vf, *enc, str(output)], 3600)
    # Compare actual encoded output with the same first displayed frame.
    run(binary, ["-loglevel", "error", *inputs, "-protocol_whitelist", "file", "-i", str(output),
                 "-filter_complex", "[0:V:0]format=rgb24[a];[1:V:0]format=rgb24[b];[a][b]hstack=shortest=1",
                 "-frames:v", "1", "-map_metadata", "-1", "-update", "1", str(dest/"Compare.png")], 120)
    report.update(output=output.name, filters=vf, audio="copy if present" if video else "none")
    (dest/"Report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--no-tone", action="store_true")
    parser.add_argument("--no-detail", action="store_true")
    args = parser.parse_args()
    print(json.dumps(finish(args.source, args.destination, not args.no_tone, not args.no_detail)))
