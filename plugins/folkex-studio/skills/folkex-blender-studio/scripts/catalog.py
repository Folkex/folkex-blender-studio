# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Inventory local classes and stream 7z, ZIP and RAR payloads to check for missing project files."""
import argparse, collections, hashlib, json, os, re, shutil, subprocess
from pathlib import Path, PurePosixPath
from concurrent.futures import ThreadPoolExecutor

def reader_environment():
    """Keep unrelated account, proxy and logging settings out of local readers."""
    env = {"LC_ALL": "C"}
    if os.name == "nt":
        # Windows needs the system directory for side-by-side assemblies.
        env["SystemRoot"] = os.environ["SystemRoot"]
    return env

def ffmpeg():
    if binary := shutil.which("ffmpeg"):
        return binary
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()

def metadata(video, root, binary):
    proc = subprocess.run([binary, "-nostdin", "-hide_banner", "-protocol_whitelist", "file",
                           "-i", str(video)], capture_output=True, timeout=40,
                          env=reader_environment())
    info = proc.stderr.decode(errors="replace")
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", info)
    size = re.search(r"Video: .+? (\d{2,5}x\d{2,5})[,\s]", info)
    return dict(path=video.relative_to(root).as_posix(), audio="Audio: " in info,
                duration=round(3600*int(m[1])+60*int(m[2])+float(m[3]), 3) if m else None,
                resolution=size[1] if size else None, review="metadata only")

def file_hash(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

def audit(archive, root):
    # bsdtar reads each solid archive once, sending regular files only to stdout.
    tar = shutil.which("bsdtar") or shutil.which("tar")
    env = reader_environment()
    if not tar or b"bsdtar" not in subprocess.check_output(
            [tar, "--version"], env=env, stdin=subprocess.DEVNULL, timeout=15).lower():
        raise RuntimeError("Install bsdtar with archive format support")
    rows = subprocess.check_output([tar, "-tvf", str(archive)], env=env, stdin=subprocess.DEVNULL)
    entries = []
    for line in rows.decode("utf-8").splitlines():
        if line.startswith("d"):
            continue
        fields = line.split(None, 8)
        if not line.startswith("-") or len(fields) != 9:
            raise ValueError("Unexpected archive entry type or list format")
        name, size = fields[8], int(fields[4])
        if size < 0 or not name.strip():
            raise ValueError("Invalid archive entry")
        path = PurePosixPath(name)
        if not path.parts or path.is_absolute() or ".." in path.parts or ":" in name or "\\" in name:
            raise ValueError("Unsafe archive path")
        entries.append(dict(name=name, bytes=size))
    if sum(e["bytes"] for e in entries) > 20 * 1024**3:
        raise ValueError("Check decompression size before processing")
    with subprocess.Popen([tar, "-xOf", str(archive)], env=env, stdout=subprocess.PIPE,
                          stdin=subprocess.DEVNULL) as proc:
        try:
            for entry in entries:
                name, remaining = entry["name"], entry["bytes"]
                checksum = hashlib.sha256()
                while remaining:
                    chunk = proc.stdout.read(min(remaining, 1024**2))
                    if not chunk:
                        raise ValueError("Incomplete stream at " + name)
                    checksum.update(chunk)
                    remaining -= len(chunk)
                entry["sha256"] = checksum.hexdigest()
                loose = (archive.parent / name).resolve()
                if not loose.is_relative_to(root):
                    raise ValueError("Archive member resolves outside the library")
                if not loose.is_file():
                    status = "archive only"
                elif loose.stat().st_size == entry["bytes"] and file_hash(loose) == entry["sha256"]:
                    status = "identical"
                else:
                    status = "different"
                entry["comparison"] = status
                if status != "identical" and Path(name).suffix.lower() in {".blend",".pdf",".mp4",".mov",".mkv",".srt",".vtt",".png",".jpg",".jpeg"}:
                    entry["review"] = "Inspect separately before use"
            if proc.stdout.read(1) or proc.wait():
                raise ValueError("Unexpected data or decompression error")
        except BaseException:
            proc.kill()
            raise
    return entries

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("library", type=Path)
    ap.add_argument("output", type=Path)
    args = ap.parse_args()
    root = args.library.resolve(strict=True)
    dest = args.output.resolve()
    if dest.is_relative_to(root):
        raise SystemExit("Choose a separate output directory")
    if not root.is_dir():
        raise SystemExit("Choose a library folder")
    dest.mkdir(parents=True, exist_ok=True)
    if (dest / "catalog.json").is_symlink():
        raise SystemExit("Choose a regular output file")
    files = sorted(p for p in root.rglob("*") if p.is_file() and p.resolve().is_relative_to(root))
    video_files = [p for p in files if p.suffix.lower() in {".mp4", ".mkv", ".mov", ".avi", ".webm"}]
    binary = ffmpeg() if video_files else None
    with ThreadPoolExecutor(max_workers=4) as pool:
        videos = list(pool.map(lambda p: metadata(p, root, binary), video_files))
    print("Videos",len(videos),"seconds",round(sum(v["duration"] or 0 for v in videos)),
          "unreadable",sum(v["duration"] is None for v in videos),flush=True)
    data = dict(videos=videos, projects=[p.relative_to(root).as_posix() for p in files if p.suffix.lower()==".blend"], archives=[])
    for p in files:
        if p.suffix.lower() not in {".7z", ".zip", ".rar"}:
            continue
        row = {"archive":p.relative_to(root).as_posix()}
        try:
            row["entries"] = audit(p, root)
            print(p.name, dict(collections.Counter(e["comparison"] for e in row["entries"])),flush=True)
        except Exception as ex:
            row["error"] = str(ex)
            print("FAILED",p.name,row["error"],flush=True)
        data["archives"].append(row)
        (dest/"catalog.json").write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding="utf-8")
    (dest/"catalog.json").write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding="utf-8")
    if any("error" in a or any(e["comparison"] != "identical" for e in a.get("entries", [])) for a in data["archives"]) or any(v["duration"] is None for v in videos):
        raise SystemExit(1)
