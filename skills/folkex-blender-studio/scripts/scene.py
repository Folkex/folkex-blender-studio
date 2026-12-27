# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Read Blender project structure in a factory background session with autoexec off."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import sys
import bpy


def socket_value(value):
    if isinstance(value, (float, int, str, bool)) or value is None:
        return value
    if hasattr(value, "name"):
        return value.name
    try:
        return list(value)[:8]
    except TypeError:
        return str(type(value))


def describe_modifier(mod):
    result = dict(name=mod.name, kind=mod.type, render=mod.show_render, viewport=mod.show_viewport)
    group = getattr(mod, "node_group", None)
    if group:
        result["group"] = group.name
        inputs = result["inputs"] = {}
        for item in group.interface.items_tree:
            if item.item_type != "SOCKET" or item.in_out != "INPUT":
                continue
            key = item.identifier
            if hasattr(mod, "properties") and hasattr(mod.properties, "inputs"):
                entry = mod.properties.inputs.get(key)
                if entry and "value" in entry:
                    inputs[item.name] = socket_value(entry.get("attribute_name") or entry.get("value"))
            elif key in mod.keys():
                inputs[item.name] = socket_value(mod[key])
    return result


def describe_object(obj):
    data = obj.data
    result = dict(name=obj.name, kind=obj.type, modifiers=[describe_modifier(m) for m in obj.modifiers],
                  materials=[slot.material.name for slot in obj.material_slots if slot.material])
    if obj.type == "MESH":
        result.update(vertices=len(data.vertices), polygons=len(data.polygons), uv=[uv.name for uv in data.uv_layers],
                      groups=[g.name for g in obj.vertex_groups])
        if data.shape_keys:
            result["shape_keys"] = [k.name for k in data.shape_keys.key_blocks]
    if obj.type == "CURVES":
        result.update(guides=len(data.curves), points=len(data.points),
                      surface=data.surface.name if data.surface else None, uv=data.surface_uv_map,
                      attributes=[a.name for a in data.attributes])
    if obj.type == "ARMATURE":
        result["bones"] = len(data.bones)
    return result


def material_info(mat):
    tree = mat.node_tree
    if not tree:
        return {}
    return dict(nodes=[n.bl_idname for n in tree.nodes],
                images=[n.image.name for n in tree.nodes if getattr(n, 'image', None)],
                links=[f"{l.from_node.name}.{l.from_socket.name} -> {l.to_node.name}.{l.to_socket.name}"
                       for l in tree.links])


def dependency_audit(data):
    """Record only local report details. Do not relink, modify or fetch anything."""
    missing_libraries = []
    for library in data.libraries:
        missing_ids = [item.name for item in library.users_id if item.is_missing]
        if library.is_missing or missing_ids:
            missing_libraries.append({
                "file": library.filepath,
                "missing_library": bool(library.is_missing),
                "missing_data": sorted(missing_ids),
            })
    missing_images = []
    for image in data.images:
        if image.source not in {"FILE", "TILED", "MOVIE", "SEQUENCE"} or image.packed_file:
            continue
        if not image.users:
            continue
        path = bpy.path.abspath(image.filepath, library=image.library)
        paths = [path]
        if image.source == "TILED" and "<UDIM>" in path:
            paths = [path.replace("<UDIM>", str(tile.number)) for tile in image.tiles]
        for candidate in paths:
            if not candidate or candidate.startswith(("//", "\\\\")) or not Path(candidate).is_file():
                missing_images.append({"image": image.name, "file": candidate})
    return {
        "blocked": bool(missing_libraries or missing_images),
        "libraries": missing_libraries,
        "images": missing_images,
        "missing_data_count": sum(len(item["missing_data"]) for item in missing_libraries),
    }


def inspect(path):
    status = bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
    if "FINISHED" not in status:
        raise ValueError("Cannot load file")
    data = bpy.data
    fields = "name type count hair_length child_type child_percent rendered_child_count hair_step".split()
    return dict(file_version=list(data.version), reader=bpy.app.version_string,
                dependencies=dependency_audit(data),
                objects=dict(Counter(o.type for o in data.objects)),
                modifiers=dict(Counter(m.type for o in data.objects for m in o.modifiers)),
                actions=len(data.actions), texts=len(data.texts), images=len(data.images),
                packed_images=sum(bool(i.packed_file) for i in data.images),
                particles=[{k: getattr(p, k, None) for k in fields} for p in getattr(data, "particles", [])],
                curves_and_rigs=[describe_object(o) for o in data.objects if o.type in {"CURVES","ARMATURE"}],
                meshes=[describe_object(o) for o in sorted((o for o in data.objects if o.type == "MESH"),
                                                           key=lambda o: -len(o.data.vertices))[:60]],
                materials={m.name:material_info(m) for m in list(data.materials)[:100]})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("library",type=Path)
    parser.add_argument("review",type=Path)
    parser.add_argument("--match", default="",help="Only inspect paths with this substring")
    parser.add_argument("--max-mib", type=int, default=1200)
    args = parser.parse_args(sys.argv[sys.argv.index("--")+1:])
    if not bpy.app.background or bpy.app.online_access or bpy.context.preferences.filepaths.use_scripts_auto_execute:
        raise RuntimeError("Use --background --factory-startup --disable-autoexec --offline-mode")
    root = args.library.resolve(strict=True)
    dest = args.review.resolve(strict=True)
    if dest.is_relative_to(root):
        raise ValueError("Keep the review directory outside the course library")
    catalog = json.loads((dest/"catalog.json").read_text(encoding="utf-8"))
    expected = {(Path(a["archive"]).parent/e["name"]).as_posix(): e["sha256"]
                for a in catalog["archives"] for e in a.get("entries", []) if e["comparison"]=="identical"}
    output = dest/"scenes"
    if output.is_symlink():
        raise ValueError("Use a regular review directory")
    output.mkdir(exist_ok=True)
    failed = 0
    inspected = 0
    for name in catalog["projects"]:
        if args.match.casefold() not in name.casefold():
            continue
        path = (root/name).resolve()
        if not path.is_relative_to(root) or path.suffix.lower() != ".blend":
            raise ValueError("Unexpected file path")
        key = hashlib.sha256(name.encode()).hexdigest()[:20]
        inspected += 1
        record = dict(path=name, archive_match=name in expected)
        try:
            if path.stat().st_size > args.max_mib * 1024**2:
                raise ValueError("File exceeds review size limit")
            with path.open("rb") as source:
                record["sha256"] = hashlib.file_digest(source, "sha256").hexdigest()
            if name in expected and expected[name] != record["sha256"]:
                raise ValueError("File changed since the archive audit")
            record.update(inspect(path))
            deps = record["dependencies"]
            if deps["blocked"]:
                failed += 1
                print("BLOCKED", path.name, f"libraries={len(deps['libraries'])}",
                      f"linked_data={deps['missing_data_count']}", f"images={len(deps['images'])}",
                      "Restore originals before rendering.", flush=True)
            else:
                print("READ",path.name,record["objects"],flush=True)
        except Exception as ex:
            record["error"] = str(ex)
            failed += 1
            print("FAILED",path.name,str(ex),flush=True)
        report = output / (key+".json")
        if report.is_symlink():
            raise ValueError("Use a regular output file")
        report.write_text(json.dumps(record, ensure_ascii=False, default=str),encoding="utf-8")
    if args.match and not inspected:
        raise RuntimeError("No cataloged project matched the filter")
    if failed:
        raise RuntimeError(f"{failed} project files need review")


if __name__=="__main__":
    main()
