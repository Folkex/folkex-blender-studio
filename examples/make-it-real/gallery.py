# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Build the offline review from the current ledger and four fresh example bundles."""
from base64 import b64decode, b64encode
from concurrent.futures import ThreadPoolExecutor
import zlib
from hashlib import sha256
from pathlib import Path
from io import BytesIO
import json
import re
import subprocess
import sys
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
def successive(entries):
    ids = []
    for n, study in enumerate(entries, 37):
        if (study["id"], study["before"], study["after"]) != (str(n), f"0.{n-1}.0", f"0.{n}.0"):
            raise ValueError(f"Broken comparison chain at {n}")
        ids.append(str(n))
    return tuple(ids)


source = (HERE / "release-ledger.mjs").read_text(encoding="utf-8")
REVISIONS = successive(json.loads(source.split("export const releases=", 1)[1].strip().rstrip(";")))
# Keep the full ledger check, then package just the current volume.
CURRENT = tuple(name for name in REVISIONS if int(name) >= 171)
PAIRS = ("replay", "rally", "harbour", "pursuit", "forest") + CURRENT
DEMOS = ("flight", "rally", "coast", "chase")
BUNDLE = """
const esbuild=require("esbuild"), path=require("node:path"), fs=require("node:fs");
if(esbuild.version!=="0.25.12"||require("three").REVISION!=="180")throw Error("Review dependency versions");
const source=esbuild.buildSync({entryPoints:["gallery.mjs"],write:false,bundle:true,legalComments:"inline"});
fs.copyFileSync(path.resolve(path.dirname(require.resolve("three")),"../LICENSE"),process.argv[1]);
process.stdout.write(source.outputFiles[0].text);
"""


# Classic scripts load beside a file URL without a server. Only the builder
# writes these files. Their payload is one lossless WebP, never user text.
PREFIX = b'document.currentScript.dataset.pair="'
SUFFIX = b'";\n'


def decode_pair(path, raw):
    from PIL import Image, ImageChops
    if not path.endswith(".js"):
        return Image.open(BytesIO(raw)).convert("RGBA")
    if not raw.startswith(PREFIX) or not raw.endswith(SUFFIX):
        raise ValueError("Unexpected gallery payload")
    encoded = b64decode(raw[len(PREFIX):-len(SUFFIX)], validate=True)
    with Image.open(BytesIO(encoded)) as original:
        pair = original.convert("RGB")
    width, h = pair.size
    half = width // 2
    left = pair.crop((0, 0, half, h))
    diff = pair.crop((half, 0, width, h))
    pair.paste(ImageChops.add_modulo(left, diff), (half, 0))
    return pair.convert("RGBA")


def pack_pair(name):
    from PIL import Image, ImageChops
    source = ROOT / "docs" / "preview" / f"mir-{name}.png"
    def webp(im):
        stream = BytesIO()
        im.save(stream, format="WEBP", lossless=True, quality=70, method=3, exact=True)
        return stream.getvalue()
    with Image.open(source) as original:
        full = original.convert("RGBA")
        raw = webp(original)
        ext = "webp"
        if name in REVISIONS and full.getextrema()[3] == (255, 255):
            pair = original.convert("RGB")
            width, h = pair.size
            half = width // 2
            left = pair.crop((0, 0, half, h))
            right = pair.crop((half, 0, width, h))
            pair.paste(ImageChops.subtract_modulo(right, left), (half, 0))
            delta = PREFIX + b64encode(webp(pair)) + SUFFIX
            if len(zlib.compress(delta, 6)) < len(raw):
                ext, raw = "js", delta
        rel = f"preview/mir-{name}.{ext}"
        decoded = decode_pair(rel, raw)
        if full.size != decoded.size or full.tobytes() != decoded.tobytes():
            raise ValueError(f"Changed pixels in {name}")
        return rel, raw, sha256(full.tobytes()).hexdigest()


def build(folder):
    folder.mkdir(parents=True)
    (folder / "preview").mkdir()
    files = ["index.html", "Folkex-MIT.txt", "Three-MIT.txt"]
    license_path = ROOT / "skills/folkex-blender-studio/LICENSES/MIT.txt"
    (folder / files[1]).write_bytes(license_path.read_bytes())
    result = subprocess.run(["node", "-e", BUNDLE, str(folder / files[2])],
                            cwd=HERE, check=True, stdout=subprocess.PIPE)
    code = result.stdout.decode("utf-8").replace("</script", r"<\/script")
    template = (HERE / "gallery.html").read_text(encoding="utf-8")
    deltas = {}
    with ThreadPoolExecutor(max_workers=3) as queue:
        for name, (rel, raw, digest) in zip(PAIRS, queue.map(pack_pair, PAIRS)):
            files.append(rel)
            if rel.endswith(".js"):
                deltas[name] = digest
            (folder / rel).write_bytes(raw)
    template = template.replace("{{deltas}}", json.dumps(deltas, separators=(",", ":")))
    (folder / "index.html").write_text(template.replace("/* bundle */", code).replace("{{current}}", "0." + REVISIONS[-1]), encoding="utf-8", newline="\n")
    for demo in DEMOS:
        files.append(f"{demo}/index.html")
        args = ["flight.cjs"] if demo == "flight" else ["play.cjs", demo]
        # Match the public capture command's working directory so that
        # module paths inside each offline bundle also match byte for byte.
        subprocess.run(["node", str(HERE / args[0]), *args[1:], str(folder / demo)],
                       cwd=HERE if demo == "flight" else ROOT, check=True)
    package = folder.with_name(folder.name + ".zip")
    with zipfile.ZipFile(package, "x") as archive:
        for name in files:
            data = (folder / name).read_bytes()
            if name.endswith(".html"):
                if re.search(rb"(?i)file:///|[a-z]:[\\/](users|documents)[\\/]|/(home|Users)/|sourceMappingURL=", data):
                    raise ValueError(f"Review local paths or embedded sources in {name}")
            info = zipfile.ZipInfo(name, (2026, 12, 29, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
    if package.stat().st_size >= 100 * 1024 * 1024:
        raise ValueError("Split the offline review before publishing")
    print(f"{len(files)} offline files, {package.stat().st_size} bytes")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python gallery.py <fresh-output-directory>")
    build(Path(sys.argv[1]).resolve())
