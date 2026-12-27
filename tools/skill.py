"""Build, check or install the same offline skill in Claude Code and Codex."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import os
import stat

ROOT = Path(__file__).resolve().parents[1]
NAME = "folkex-blender-studio"
SKILL = ROOT / "skills" / NAME
PACKAGE = ROOT / "downloads" / (NAME + ".zip")
HOSTS = {"claude": ".claude", "codex": ".agents"}
GUIDES = """anatomy character coat-diagnosis edge-flow environment eyes head-blockout
limb-blockout movement physics procedural-sets reference-analysis rigging sculpting
shot-planning study surface""".split()
SCRIPTS = "catalog coat_test meadow sample scene studio studio_stage".split()
FILES = ("SKILL.md", "agents/openai.yaml",
         *(f"references/{name}.md" for name in GUIDES),
         *(f"scripts/{name}.py" for name in SCRIPTS))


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


def build(files):
    data = BytesIO()
    with ZipFile(data, "w") as z:
        for name, body in sorted(files.items()):
            item = ZipInfo(f"{NAME}/{name}", (1980, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, body, compress_type=ZIP_DEFLATED, compresslevel=9)
    return data.getvalue()


def verify(data, files):
    with ZipFile(BytesIO(data)) as z:
        expected = {f"{NAME}/{name}": body for name, body in files.items()}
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
    commands.add_parser("pack", help="Rebuild the reviewed ZIP in downloads/")
    commands.add_parser("check", help="Compare the ZIP with all source files")
    add = commands.add_parser("install", help="Install from source for the current user")
    add.add_argument("host", choices=(*HOSTS, "both"))
    args = parser.parse_args()
    files = payload()
    if args.command == "install":
        install(Path.home(), list(HOSTS) if args.host == "both" else [args.host], files)
    elif args.command == "pack":
        data = build(files)
        verify(data, files)
        PACKAGE.parent.mkdir(exist_ok=True)
        check_entry(PACKAGE.parent)
        with TemporaryDirectory(dir=PACKAGE.parent) as temp:
            new = Path(temp) / PACKAGE.name
            new.write_bytes(data)
            new.replace(PACKAGE)
        print(f"Saved {PACKAGE}")
    else:
        verify(PACKAGE.read_bytes(), files)


if __name__ == "__main__":
    main()
