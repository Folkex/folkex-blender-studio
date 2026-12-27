# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Make It Real. Review a trusted, self-contained .blend in an isolated session."""
import argparse
import importlib.util
import json
import math
from pathlib import Path
import re
import sys

import bpy
from mathutils import Vector

# Metallic, roughness, microtexture frequency, relief as a fraction of local scale.
FINISHES = {
    "aluminum": (1, .23, 180, .00065),
    "metal": (.92, .29, 135, .0006),
    "brass": (1, .20, 180, .00045),
    "leather": (0, .49, 102, .008),
    "rubber": (0, .61, 120, .0015),
    "glass": (0, .09, 0, 0),
    "enamel": (.18, .23, 0, 0),
    "ceramic": (0, .28, 90, .00065),
    "stone": (0, .74, 38, .0035),
    "wood": (0, .48, 54, .001),
    "fabric": (0, .79, 150, .002),
}
KEYS = {"aluminium": "aluminum", "steel": "metal", "iron": "metal", "chrome": "metal",
        "bronze": "brass", "sandstone": "stone", "concrete": "stone", "granite": "stone",
        "linen": "fabric", "cotton": "fabric", "porcelain": "ceramic"}


def audit():
    spec = importlib.util.spec_from_file_location("folkex_scene", Path(__file__).with_name("scene.py"))
    inspector = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(inspector)
    report = inspector.dependency_audit(bpy.data)
    if report["blocked"]:
        raise ValueError("Missing assets. " + json.dumps(report))
    if bpy.data.libraries or bpy.data.filepath.endswith(".blend1"):
        raise ValueError("Review linked projects separately before rendering")
    scene = bpy.context.scene
    if not scene.camera or scene.render.engine != "CYCLES":
        raise ValueError("This pass requires an existing camera and Cycles")
    if (scene.sequence_editor and len(scene.sequence_editor.strips)) or scene.render.use_multiview or scene.render.use_border:
        raise ValueError("Review sequencer, stereo or cropped shots manually")
    trees = list(bpy.data.node_groups)
    for s in bpy.data.scenes:
        if hasattr(s, "compositor_effects"):
            trees.extend(fx.node_group for fx in s.compositor_effects if fx.node_group)
            continue
        tree = getattr(s, "compositing_node_group", None) or getattr(s, "node_tree", None)
        if tree:
            trees.append(tree)
    if any(n.type == "OUTPUT_FILE" for tree in trees for n in tree.nodes):
        raise ValueError("Review compositor file outputs first")
    return scene


def classify(material):
    hint = material.get("folkex_surface")
    if hint is not None:
        return hint if isinstance(hint, str) and hint in FINISHES else None
    words = re.findall("[a-z]+", material.name.lower())
    if set(words) & {"hud", "ui", "decal", "print", "logo", "skin", "eye", "hair", "text"}:
        return None
    return next((KEYS.get(word, word) for word in words if KEYS.get(word, word) in FINISHES), None)


def finish(material, kind, detail):
    tree = material.node_tree
    if not tree or material.library or material.animation_data or tree.animation_data:
        return False
    shaders = [n for n in tree.nodes if n.type == "BSDF_PRINCIPLED"]
    if len(shaders) != 1:
        return False
    shader = shaders[0]
    sockets = shader.inputs
    if (any(sockets[k].is_linked for k in ("Metallic", "Roughness", "Normal", "Alpha"))
            or sockets["Alpha"].default_value != 1 or sockets["Roughness"].default_value != .5
            or sockets["Metallic"].default_value != 0 or not shader.outputs[0].is_linked):
        return False
    metal, rough, scale, height = FINISHES[kind]
    sockets["Metallic"].default_value = metal
    sockets["Roughness"].default_value = rough
    if kind in {"glass", "enamel", "leather"}:
        coat = sockets.get("Coat Weight")
        if coat is not None and not coat.is_linked and coat.default_value == 0:
            coat.default_value = .42 if kind != "leather" else .12
    if detail and scale:
        def node(name, x, y):
            value = tree.nodes.new(name)
            value.location = shader.location + Vector((x, y))
            value.label = "Make It Real / " + kind
            return value
        coords = node("ShaderNodeTexCoord", -870, -100)
        noise = node("ShaderNodeTexNoise", -610, -110)
        noise.inputs["Scale"].default_value = scale
        noise.inputs["Detail"].default_value = 3
        bump = node("ShaderNodeBump", -270, -380)
        bump.inputs["Distance"].default_value = height
        bump.inputs["Strength"].default_value = .68
        ramp = node("ShaderNodeMapRange", -270, 0)
        ramp.inputs["To Min"].default_value = rough - .13
        ramp.inputs["To Max"].default_value = rough + .13
        wire = tree.links.new
        wire(coords.outputs["Generated"], noise.inputs["Vector"])
        wire(noise.outputs["Fac"], ramp.inputs["Value"])
        wire(noise.outputs["Fac"], bump.inputs["Height"])
        wire(bump.outputs["Normal"], sockets["Normal"])
        wire(ramp.outputs["Result"], sockets["Roughness"])
    return True


def plain_world(world):
    if not world:
        return True
    tree = world.node_tree
    if world.animation_data or (tree and tree.animation_data):
        return False
    return not tree or (len(tree.nodes) == 2 and {n.type for n in tree.nodes} == {"BACKGROUND", "OUTPUT_WORLD"})


def studio(scene):
    # Frame-relative lights follow the shot scale without parenting to the camera.
    objects = [o for o in scene.objects if o.type == "MESH" and not o.hide_render
               and not re.search(r"floor|ground|backdrop|plane|sandstone", o.name, re.I)]
    if not objects:
        raise ValueError("No studio subject found")
    points = [o.matrix_world @ Vector(p) for o in objects for p in o.bound_box]
    lo, hi = [Vector([fn(p[i] for p in points) for i in range(3)]) for fn in (min, max)]
    target = (lo + hi) * .5
    span = (hi-lo).length
    if not math.isfinite(span) or span <= 0:
        raise ValueError("Invalid scale")
    front = (scene.camera.matrix_world.translation - target).normalized()
    up = Vector((0, 0, 1))
    right = up.cross(front).normalized()
    if right.length < .01:
        right = Vector((1, 0, 0))
    for name, x, y, z, width, height, power, tint in [
        ("Window", -.93, .55, .98, .81, 1.12, 32, (1, .87, .68)),
        ("Strip",  .76, .51, .16, .19, .94, 7, (.59, .8, 1)),
        ("Edge",    .74, -.85, .72, .97, .27, 28, (1, .83, .62))]:
        lamp = bpy.data.lights.new("Make It Real / " + name, "AREA")
        lamp.shape = "RECTANGLE"
        lamp.energy, lamp.color = power*span*span, tint
        lamp.size, lamp.size_y = width*span, height*span
        ob = bpy.data.objects.new(lamp.name, lamp)
        scene.collection.objects.link(ob)
        ob.location = target + span*(right*x + front*y + up*z)
        ob.rotation_euler = (target-ob.location).to_track_quat("-Z", "Y").to_euler()
    if scene.world and plain_world(scene.world):
        scene.world = scene.world.copy()
        if scene.world.node_tree:
            bg = next(n for n in scene.world.node_tree.nodes if n.type == "BACKGROUND")
            bg.inputs["Strength"].default_value *= .24
        else:
            scene.world.color = tuple(c*.24 for c in scene.world.color)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--lighting", choices=["auto", "keep", "studio"], default="auto")
    parser.add_argument("--no-detail", action="store_true")
    parser.add_argument("--no-surfaces", action="store_true")
    parser.add_argument("--samples", type=int, choices=range(1, 513), metavar="N", default=24)
    parser.add_argument("--gpu", action="store_true", help="Require an available OptiX device")
    args = parser.parse_args(sys.argv[sys.argv.index("--")+1:])
    if not bpy.app.background or bpy.context.preferences.filepaths.use_scripts_auto_execute or bpy.app.online_access:
        raise RuntimeError("Use background, offline mode and disable autoexec")
    source = args.source.resolve(strict=True)
    if source.suffix.lower() != ".blend" or not source.is_file():
        raise ValueError("Expected an ordinary .blend file")
    out = args.destination.absolute()
    if out.exists() or out.is_symlink():
        raise FileExistsError("Use a fresh output path")
    def load(path):
        status = bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
        if "FINISHED" not in status or Path(bpy.data.filepath).resolve() != path.resolve():
            raise ValueError("File did not open")
    load(source)
    scene = audit()
    settings = (scene.cycles.samples, scene.cycles.device, scene.render.image_settings.file_format,
                scene.render.image_settings.color_mode, scene.render.use_stamp)
    if args.gpu:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        devices = prefs.get_devices_for_type("OPTIX")
        if not any(d.type == "OPTIX" for d in devices):
            raise RuntimeError("OptiX device unavailable")
        prefs.compute_device_type = "OPTIX"
        for d in prefs.devices:
            d.use = d.type == "OPTIX"
        scene.cycles.device = "GPU"
    out.mkdir(parents=True, exist_ok=False)
    original = (scene.camera.name, scene.frame_current, scene.render.resolution_x, scene.render.resolution_y)
    def render(name):
        scene.cycles.samples = args.samples
        scene.cycles.device = "GPU" if args.gpu else "CPU"
        scene.render.image_settings.file_format = "PNG"
        scene.render.image_settings.color_mode = "RGBA" if scene.render.film_transparent else "RGB"
        scene.render.use_stamp = False
        bpy.ops.render.render()
        bpy.data.images["Render Result"].save_render(str(out / name), scene=scene)
        (scene.cycles.samples, scene.cycles.device, scene.render.image_settings.file_format,
         scene.render.image_settings.color_mode, scene.render.use_stamp) = settings
    render("Before.png")
    changes = {}
    materials = {slot.material for obj in scene.objects if not obj.hide_render and obj.type == "MESH"
                 for slot in obj.material_slots if slot.material}
    if not args.no_surfaces:
        for mat in sorted(materials, key=lambda m: m.name):
            kind = classify(mat)
            if kind and finish(mat, kind, not args.no_detail):
                changes[mat.name] = kind
    lights = args.lighting == "studio" or (args.lighting == "auto" and
              not any(o.type == "LIGHT" for o in scene.objects) and
              plain_world(scene.world))
    if lights:
        studio(scene)
    if not lights and not changes:
        raise ValueError("No eligible plain surfaces or unlit subject. Review the shot manually.")
    scene.render.filepath = "//frames/"
    copy = out/"Realized.blend"
    if copy.exists() or copy.is_symlink():
        raise FileExistsError(copy)
    if "FINISHED" not in bpy.ops.wm.save_as_mainfile(filepath=str(copy), relative_remap=True):
        raise RuntimeError("Could not save the review copy")
    load(copy)
    scene = audit()
    if original != (scene.camera.name, scene.frame_current, scene.render.resolution_x, scene.render.resolution_y):
        raise ValueError("Shot changed")
    render("After.png")
    (out/"Report.json").write_text(json.dumps(dict(shot=original, materials=changes,
        added_studio=lights, detail=not args.no_detail, samples=args.samples), indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
