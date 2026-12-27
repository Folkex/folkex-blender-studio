# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Seek to selected times in a local lesson and prepare frames or short audio excerpts."""
import argparse
import math
import subprocess
from pathlib import Path
from catalog import ffmpeg, reader_environment

def excerpt(video, dest, times, width, seconds):
    binary = ffmpeg()
    dest.mkdir(parents=True, exist_ok=True)
    for t in times:
        ext = "wav" if seconds else "jpg"
        path = dest / f"{video.stem}-{t:g}.{ext}"
        if path.exists() or path.is_symlink():
            raise FileExistsError(f"Use a new review folder for {path.name}")
        cmds = [binary, "-loglevel", "error", "-nostdin", "-ss", str(t), "-protocol_whitelist","file","-i", str(video)]
        if seconds:
            cmds.extend(["-map","0:a:0","-vn","-t",str(seconds),"-ac","1","-ar","16000"])
        else:
            cmds.extend(["-map","0:v:0","-frames:v","1","-vf",f"scale={width}:-2","-q:v","2"])
        subprocess.run([*cmds, "-n", str(path)], check=True, timeout=40,
                       env=reader_environment())
        if not path.is_file() or not path.stat().st_size:
            raise ValueError("No media at requested time")
        print(path)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("video",type=Path)
    ap.add_argument("dest",type=Path)
    ap.add_argument("seconds",type=float,nargs="+")
    ap.add_argument("--width",type=int,default=640)
    ap.add_argument("--audio",type=float,default=0,help="Excerpt length in seconds instead of frames")
    args = ap.parse_args()
    video=args.video.resolve(strict=True)
    if not video.is_file() or not 64 <= args.width <= 4096:
        ap.error("Use a video file and a width between 64 and 4096")
    if (args.dest.resolve() == video.parent or not 0 <= args.audio <= 30
            or any(not math.isfinite(t) or t < 0 for t in args.seconds)):
        ap.error("Use a separate review folder, positive timestamps and excerpts up to 30 seconds")
    excerpt(video,args.dest,args.seconds,args.width,args.audio)
