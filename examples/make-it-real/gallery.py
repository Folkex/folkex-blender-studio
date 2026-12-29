# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Build the offline review from the current ledger and four fresh example bundles."""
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
PAIRS = ("replay", "rally", "harbour", "pursuit", "forest") + REVISIONS
DEMOS = ("flight", "rally", "coast", "chase")
BUNDLE = """
const esbuild=require("esbuild"), path=require("node:path"), fs=require("node:fs");
if(esbuild.version!=="0.25.12"||require("three").REVISION!=="180")throw Error("Review dependency versions");
const source=esbuild.buildSync({entryPoints:["gallery.mjs"],write:false,bundle:true,legalComments:"inline"});
fs.copyFileSync(path.resolve(path.dirname(require.resolve("three")),"../LICENSE"),process.argv[1]);
process.stdout.write(source.outputFiles[0].text);
"""


def build(folder):
    from PIL import Image
    folder.mkdir(parents=True)
    (folder / "preview").mkdir()
    files = ["index.html", "Folkex-MIT.txt", "Three-MIT.txt"]
    license_path = ROOT / "skills/folkex-blender-studio/LICENSES/MIT.txt"
    (folder / files[1]).write_bytes(license_path.read_bytes())
    result = subprocess.run(["node", "-e", BUNDLE, str(folder / files[2])],
                            cwd=HERE, check=True, stdout=subprocess.PIPE)
    code = result.stdout.decode("utf-8").replace("</script", r"<\/script")
    template = (HERE / "gallery.html").read_text(encoding="utf-8")
    (folder / "index.html").write_text(template.replace("/* bundle */", code).replace("{{current}}", "0." + REVISIONS[-1]), encoding="utf-8", newline="\n")
    for name in PAIRS:
        rel = f"preview/mir-{name}.webp"
        files.append(rel)
        source = ROOT / "docs" / "preview" / f"mir-{name}.png"
        with Image.open(source) as original:
            packed = BytesIO()
            original.save(packed, format="WEBP", lossless=True, quality=70, method=3, exact=True)
            with Image.open(packed) as result:
                if original.size != result.size or original.convert("RGBA").tobytes() != result.convert("RGBA").tobytes():
                    raise ValueError(f"Changed pixels in {name}")
            (folder / rel).write_bytes(packed.getvalue())
    for demo in DEMOS:
        files.append(f"{demo}/index.html")
        args = ["flight.cjs"] if demo == "flight" else ["play.cjs", demo]
        subprocess.run(["node", *args, str(folder / demo)], cwd=HERE, check=True)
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
