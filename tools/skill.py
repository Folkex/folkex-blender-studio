# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Build, check or install the same offline skill in Claude Code and Codex."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import json
import os
import stat

ROOT = Path(__file__).resolve().parents[1]
NAME = "folkex-blender-studio"
SKILL = ROOT / "skills" / NAME
PACKAGE = ROOT / "downloads" / (NAME + ".zip")
PLUGIN = "folkex-studio"
PLUGIN_ZIP = ROOT / "downloads" / (PLUGIN + "-plugin.zip")
OPENAI_ZIP = ROOT / "downloads" / (PLUGIN + "-openai.zip")
BREAKS = {"procedural-sets": "Test a moving cloud shadow on the ground",
          "shot-planning": "A moving shadow can lead into a focus pull"}
HOSTS = {"claude": ".claude", "codex": ".agents"}
GUIDES = """anatomy character coat-diagnosis edge-flow environment eyes head-blockout
limb-blockout movement physics procedural-sets reference-analysis rigging sculpting
shot-planning study surface make-it-real creature-shots motion-review scene-review character-and-shot surface-fit""".split()
SCRIPTS = "atmosphere catalog coat_test depth finish meadow realize sample scene studio studio_stage tracking cfd cfd_view terrain_fields terrain_wind water_response valley_light path_light spray_driver coupled_spray surf shore_flip shot_review entrainment capillary arrivals caustic whitecaps spectrum rafts lens_spray wet_glass lens_optics focus_drive window_dew lens_climate row_scan internal_light film_sensor dual_exposure film_print flight_negative surface_motion light_transport linear_camera summit_camera".split()
FILES = ("SKILL.md", "agents/openai.yaml",
         "LICENSES/MIT.txt", "LICENSES/GPL-3.0-or-later.txt",
         *(f"references/{name}.md" for name in GUIDES),
         "scripts/replay.mjs", "scripts/winter.mjs", "scripts/harbour.mjs",
         "scripts/speed.mjs",
         "scripts/budget.mjs", "scripts/inspect.mjs", "scripts/project.mjs",
         "scripts/comparison.mjs", "scripts/lithology.mjs", "scripts/highlands.mjs", "scripts/crowns.mjs", "scripts/winter-crowns.mjs",
         "scripts/shaped-crowns.mjs", "scripts/woodland.mjs",
         "scripts/trim.mjs", "scripts/patina.mjs", "scripts/alpine-light.mjs",
         "scripts/airlight.mjs", "scripts/mist.mjs", "scripts/swell.mjs",
         "scripts/impressions.mjs", "scripts/vortices.mjs", "scripts/subject-motion.mjs",
         "scripts/waterfront.mjs", "scripts/cinema.mjs", "scripts/realtime.mjs",
         "scripts/make-real.mjs", "scripts/outdoor.mjs", "scripts/physical.mjs",
         "scripts/flight-effects.mjs", "scripts/airflow.mjs", "scripts/valley.mjs",
         "scripts/radiance.mjs", "scripts/ray_water.mjs", "scripts/spray.mjs",
         "scripts/cfd.cu", "scripts/path_light.cu", "scripts/shore_flip.cu", "scripts/caustic.cu", *(f"scripts/{name}.py" for name in SCRIPTS))


def check_entry(path):
    if path.is_symlink() or (getattr(path.lstat(), "st_file_attributes", 0)
                             & stat.FILE_ATTRIBUTE_REPARSE_POINT):
        raise ValueError(f"Use an ordinary file or directory at {path}")


def payload():
    """Use a fixed manifest so local project files cannot enter the ZIP."""
    result = {}
    for name in (*FILES, "LICENSE"):
        path = ROOT / "LICENSE" if name == "LICENSE" else SKILL / name
        check_entry(path)
        if path.resolve() != path or not path.is_file():
            raise ValueError(f"Unexpected source for {name}")
        result[name] = path.read_text(encoding="utf-8").encode("utf-8")
    return result


LINKS = {"websiteURL": "documentationUrl", "privacyPolicyURL": "privacyPolicyUrl",
         "termsOfServiceURL": "termsOfServiceUrl"}


def listing():
    path = ROOT / "directory" / "openai.json"
    check_entry(path)
    if path.resolve() != path or not path.is_file():
        raise ValueError("Unexpected listing source")
    return json.loads(path.read_text(encoding="utf-8"))


def listing_links(interface):
    """Emit the three public pages together. A private preview can omit the set."""
    provided = LINKS.keys() & interface.keys()
    if not provided:
        return {}
    if provided != LINKS.keys():
        raise ValueError("Complete the product, privacy and terms URLs together")
    if any(not interface[k].startswith("https://folkex.com/") or len(interface[k]) > 1024
           or any(c in interface[k] for c in " ?#\\") for k in LINKS):
        raise ValueError("Expected public Folkex pages without query strings or fragments")
    if len({interface[k] for k in LINKS}) != len(LINKS):
        raise ValueError("Provide separate product, privacy and terms pages")
    return {target: interface[key] for key, target in LINKS.items()}


def listing_asset(filename):
    path = ROOT / "directory" / filename
    check_entry(path)
    if path.resolve() != path or not path.is_file():
        raise ValueError(f"Unexpected metadata source for {filename}")
    return path.read_bytes() if filename.endswith(".png") else path.read_text(encoding="utf-8").encode()


def plugin_files(files):
    """Stage the same sources for directory review, separately from personal installs."""
    prefix = f"skills/{NAME}/"
    result = {prefix + key: value for key, value in files.items() if key != "LICENSE"}
    result["LICENSE"] = files["LICENSE"]
    result["README.md"] = listing_asset("README.md")
    result[".claude-plugin/plugin.json"] = listing_asset("plugin.json")
    result[".claude-plugin/icon.png"] = listing_asset("claude-icon.png")
    manifest = json.loads(result[".claude-plugin/plugin.json"])
    if manifest["name"] != PLUGIN or not manifest["description"].strip():
        raise ValueError("Unexpected plugin metadata")
    ui = listing()["interface"]
    if (manifest["displayName"] != ui["displayName"] or manifest["supportUrl"] != ui["supportURL"]
            or manifest["icon"] != "./.claude-plugin/icon.png"):
        raise ValueError("Check directory names, support URL and icon")
    manifest.update(listing_links(ui))
    result[".claude-plugin/plugin.json"] = (json.dumps(manifest, indent=2) + "\n").encode()
    # Keep the original section headings and all content in this two-part edition.
    for stem, heading in BREAKS.items():
        name = prefix + "references/" + stem + ".md"
        link = stem + "-continued.md"
        marker = ("## " + heading + "\n").encode()
        if result[name].count(marker) != 1:
            raise ValueError(f"Review the section boundary in {name}")
        first, rest = result[name].split(marker)
        result[name] = first + f"[Continue this guide]({link})\n".encode()
        result[prefix + "references/" + link] = marker + rest
        entry = prefix + "SKILL.md"
        result[entry] += f"\nSee also [{stem}, part two](references/{link}).\n".encode()
    if len(result) > 512 or any(len(data) >= (2_000_000 if name == ".claude-plugin/icon.png"
                                             else 256 * 1024) for name, data in result.items()):
        raise ValueError("Review the directory file size and count limits")
    return result


def openai_files(plugin):
    """Build a skills-only submission draft from reviewed sources, never account metadata."""
    info = listing()
    result = plugin.copy()
    meta = json.loads(result.pop(".claude-plugin/plugin.json"))
    del result[".claude-plugin/icon.png"]
    result["assets/pip.png"] = listing_asset("icon.png")
    # Each directory reads its own keys. The OpenAI schema forbids Claude-only fields.
    ui = info["interface"]
    for key, expected in {"displayName": ui["displayName"], "icon": "./.claude-plugin/icon.png",
                          "supportUrl": ui["supportURL"], **listing_links(ui)}.items():
        if meta.pop(key, None) != expected:
            raise ValueError(f"Listing mismatch in {key}")
    if (set(meta) != {"name", "version", "author", "description", "keywords", "license"}
            or meta["author"] != {"name": "Folkex"}
            or set(info) != {"interface", "review", "publication"}
            or ui["developerName"] != "Folkex"):
        raise ValueError("Review publisher and skills-only metadata before packaging")
    spec = {"$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
            **meta, "extensions": {"com.openai": info}}
    result["plugin.json"] = (json.dumps(spec, indent=2) + "\n").encode()
    return result


def build(files, folder=NAME):
    data = BytesIO()
    with ZipFile(data, "w") as z:
        for name, body in sorted(files.items()):
            item = ZipInfo(f"{folder}/{name}", (1980, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, body, compress_type=ZIP_DEFLATED, compresslevel=9)
    return data.getvalue()


def verify(data, files, folder=NAME):
    with ZipFile(BytesIO(data)) as z:
        expected = {f"{folder}/{name}": body for name, body in files.items()}
        if sorted(z.namelist()) != sorted(expected):
            raise ValueError("Unexpected or duplicate archive members")
        for name, body in expected.items():
            item = z.getinfo(name)
            if (item.file_size != len(body) or not stat.S_ISREG(item.external_attr >> 16)
                    or z.read(item) != body):
                raise ValueError(f"Archive mismatch in {name}")
    print(f"{len(files)} files verified. SHA-256 {sha256(data).hexdigest()}")


def install(home, hosts, files):
    pending = []
    for host in hosts:
        parent = home / HOSTS[host] / "skills"
        target = parent / NAME
        for folder in (parent.parent, parent, target):
            if os.path.lexists(folder):
                check_entry(folder)
                if not folder.is_dir():
                    raise ValueError(f"Expected a directory at {folder}")
        if target.exists():
            present = {}
            for item in target.rglob("*"):
                check_entry(item)
                if item.is_file():
                    present[item.relative_to(target).as_posix()] = item.read_bytes()
            if present != files:
                raise FileExistsError(f"Keep your existing copy safe. Move {target} aside first.")
            print(f"Already installed at {target}")
        else:
            pending.append(target)
    for target in pending:
        target.parent.mkdir(parents=True, exist_ok=True)
        with TemporaryDirectory(dir=target.parent) as staging:
            source = Path(staging) / NAME
            for name, body in files.items():
                path = source / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(body)
            if os.path.lexists(target):
                raise FileExistsError(target)
            source.rename(target)
        print(f"Installed at {target}")


def main():
    parser = ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("pack", help="Build personal, Claude and OpenAI ZIPs in downloads/")
    commands.add_parser("check", help="Compare all three ZIPs with their source files")
    add = commands.add_parser("install", help="Install from source for the current user")
    add.add_argument("host", choices=(*HOSTS, "both"))
    args = parser.parse_args()
    files = payload()
    if args.command == "install":
        install(Path.home(), list(HOSTS) if args.host == "both" else [args.host], files)
        return
    plugin = plugin_files(files)
    packages = [(PACKAGE, files, NAME), (PLUGIN_ZIP, plugin, PLUGIN),
                (OPENAI_ZIP, openai_files(plugin), PLUGIN)]
    for path, source, folder in packages:
        if args.command == "check":
            verify(path.read_bytes(), source, folder)
            continue
        data = build(source, folder)
        verify(data, source, folder)
        path.parent.mkdir(exist_ok=True)
        check_entry(path.parent)
        with TemporaryDirectory(dir=path.parent) as temp:
            new = Path(temp) / path.name
            new.write_bytes(data)
            new.replace(path)
        print(f"Saved {path}")


if __name__ == "__main__":
    main()
