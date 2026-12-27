# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Render original three-part studies on the same stage as the coat swatches."""
import argparse
from array import array
from functools import lru_cache
from math import cos, sin, pi, sqrt, tau
from pathlib import Path
from random import Random
import runpy
import sys

import bpy
from mathutils import Vector


def arguments():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("study", choices=("form", "expression", "motion", "environment", "material"))
    p.add_argument("directory", type=Path)
    p.add_argument("--width", type=int, default=1440)
    p.add_argument("--samples", type=int, default=28)
    p.add_argument("--build-only", action="store_true")
    opt = p.parse_args(sys.argv[sys.argv.index("--")+1:])
    if not 320 <= opt.width <= 2880 or not 1 <= opt.samples <= 256:
        p.error("Use a width of 320 to 2880 and 1 to 256 samples")
    return opt


@lru_cache(None)
def paint(code, rough=.58, metal=0., glow=0.):
    mat = bpy.data.materials.new("Finish " + code)
    if mat.node_tree is None:
        mat.use_nodes = True
    rgb = tuple((int(code[i:i+2], 16) / 255) ** 2.2 for i in (0, 2, 4))
    mat.diffuse_color = (*rgb, 1)
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*rgb, 1)
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Metallic"].default_value = metal
    if glow:
        shader.inputs["Emission Color"].default_value = (*rgb, 1)
        shader.inputs["Emission Strength"].default_value = glow
    return mat


def add(name, data, parent, at):
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    obj.parent = parent
    obj.location = at
    if data is None:
        obj.empty_display_size = .12
    return obj


@lru_cache(None)
def sphere(mat, taper, steps):
    # Smoothly taper the top of a round form for ears and conifers.
    verts, faces = [(0, 0, -1)], []
    n = steps * 2
    for j in range(1, steps):
        z = -cos(pi * j / steps)
        r = sin(pi * j / steps) * (1 - taper*z)
        for i in range(n):
            verts.append((r*cos(tau*i/n), r*sin(tau*i/n), z))
    verts.append((0, 0, 1))
    for i in range(n):
        a, b = i+1, (i+1)%n+1
        faces.append((0, b, a))
        for _ in range(steps-2):
            faces.append((a, b, b+n, a+n))
            a, b = a+n, b+n
        faces.append((a, b, len(verts)-1))
    data = bpy.data.meshes.new("Soft form")
    data.from_pydata(verts, [], faces)
    data.polygons.foreach_set("use_smooth", [True]*len(faces))
    data.materials.append(mat)
    return data


def oval(parent, name, at, size, finish, tilt=0., taper=0., steps=25):
    mat = paint(finish) if isinstance(finish, str) else finish
    obj = add(name, sphere(mat, taper, steps), parent, at)
    obj.scale = size
    obj.rotation_euler.y = tilt
    return obj


def stroke(parent, name, path, thick, finish, closed=False):
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.bevel_depth, data.bevel_resolution = thick, 4
    data.use_fill_caps = True
    line = data.splines.new("POLY")
    line.points.add(len(path)-1)
    for p, v in zip(line.points, path):
        p.co = (*v, 1)
    line.use_cyclic_u = closed
    data.materials.append(paint(finish) if isinstance(finish, str) else finish)
    return add(name, data, parent, (0, 0, 0))


def arc(parent, name, x, y, z, width, height, thick, color, slope=0.):
    points = [(x+width*t, y+.014*t*t, z+height*(1-t*t)+slope*t)
              for t in (i/12 for i in range(-12, 13))]
    stroke(parent, name, points, thick, color)
    for pt in (points[0], points[-1]):
        oval(parent, name, pt, (thick,)*3, color, steps=9)


VIOLET, CREAM, INK = "9162BE", "FFDBAC", "331934"
BODY = (.88, .755, .80)


@lru_cache(None)
def down():
    """Build one deterministic plush coat. All poses share the same curve data."""
    rng = Random(39)
    count = 92000
    parts = [(array("f"), array("f")) for _ in range(2)]
    for i in range(count):
        z = 1 - 2*(i + rng.random())/count
        a = i*pi*(3-sqrt(5)) + rng.uniform(-.009, .009)
        x, y = sqrt(1-z*z)*cos(a), sqrt(1-z*z)*sin(a)
        # The bib rises at the center of the face and curves down around the sides.
        bib = ground_color(x, y, z) > 0
        pos, radii = parts[int(bib)]
        n = Vector((x, y, z))
        guide = Vector((x*.86 + .16*sin(9*z), .15, -.65+.37*sin(6*x)))
        tangent = (guide - guide.dot(n)*n).normalized()
        spread = n.cross(tangent)
        length = rng.uniform(.021, .056)
        sweep = rng.uniform(.016, .059)
        wisp = rng.uniform(-.018, .018)
        radius = rng.uniform(.0022, .0043)
        for j in range(4):
            t = j/3
            p = n*(.997 + length*(t+.24*sin(pi*t))) + tangent*(sweep*t*t) + spread*(wisp*t)
            pos.extend(p)
            radii.append(radius*(1-.96*t*t))
    result = []
    for (pos, radii), color in zip(parts, ("A579D5", "FFDBAC")):
        data = bpy.data.hair_curves.new("Pip / " + color)
        data.add_curves([4]*(len(radii)//4))
        data.attributes["position"].data.foreach_set("vector", pos)
        data.attributes.new("radius", "FLOAT", "POINT").data.foreach_set("value", radii)
        data.materials.append(paint(color, .74))
        result.append(data)
    return result


def face(head, mood):
    happy = mood == "Delighted"
    low = mood in ("Worried", "Landing")
    for s in (-1, 1):
        eye = add("Eye socket", None, head, (.34*s, -.707, .058))
        eye.rotation_euler.z = .31*s
        if happy or mood == "Landing":
            arc(eye, "Lid", 0, -.063, -.007, .127, .077 if happy else -.029, .027, INK)
        else:
            oval(eye, "Limbal ring", (0, -.017, 0), (.163, .094, .183), INK)
            oval(eye, "Chestnut iris", (0, -.046, -.004), (.149, .085, .164), paint("9A4F32", .26))
            oval(eye, "Pupil", (0, -.077, .021), (.133, .072, .141), paint("1D1024", .19))
            gleam = paint("FFF9EC", .2, 0, .75)
            oval(eye, "Catchlight", (-.054, -.145, .080), (.039, .017, .039), gleam)
            oval(eye, "Pin light", (.051, -.15, .015), (.015, .009, .015), gleam)
        arc(eye, "Brow", -.012*s, .007 if low else .022, .256 if low else .276,
            .078, .018, .018, "4A285D", -.05*s if low else .014*s)
        oval(eye, "Blush", (.068*s, -.032, -.187), (.098, .037, .049), "FF8F8A")
        if mood == "Worried" and s == 1:
            oval(eye, "Tear", (.03, -.077, -.192), (.039, .033, .063),
                 paint("92E0F2", .15), taper=.53)
    oval(head, "Nose", (0, -.8, -.032), (.059, .04, .041), paint("592E42", .32), taper=-.36)
    if happy:
        oval(head, "Smile", (0, -.785, -.157), (.13, .04, .102), INK, taper=-.26)
        oval(head, "Tongue", (0, -.817, -.199), (.077, .016, .044), "FF8492")
    elif low:
        arc(head, "Frown", 0, -.786, -.163, .078, .044, .014, INK)
    else:
        for s in (-1, 1):
            arc(head, "Smile", .053*s, -.799, -.095, .053, -.036, .013, INK)


def pip(root, mood, level=2):
    gray = "C6AB9E"
    head = add("Tilt", None, root, (0, 0, 0))
    head.rotation_euler.x = -.245
    if mood == "Curious":
        head.rotation_euler.y = -.13
    if mood == "Worried":
        head.rotation_euler.x = -.10
    body = oval(head, "Velvet body", (0, 0, 0), BODY, pigment() if level else gray, steps=52)
    if level == 2:
        for layer in down():
            add(layer.name, layer, body, (0, 0, 0))
    for s in (-1, 1):
        droop = mood in ("Worried", "Landing")
        ear = add("Ear hinge", None, head, (s*.46, .01, .54))
        ear.rotation_euler.y = s*(1.26 if droop else .39)
        oval(ear, "Outer ear", (0, 0, .236), (.211, .18, .398), VIOLET if level else gray, taper=.32)
        if level:
            oval(ear, "Inner ear", (0, -.092, .269), (.143, .109, .30), "F69D9E", taper=.32)
        reach = mood == "Delighted"
        hug = mood == "Worried"
        oval(head, "Mitten", (s*(.28 if hug else .818 if reach else .668),
             -.64 if hug else -.39, -.30 if hug else .05 if reach else -.344),
             (.142, .163, .245), CREAM if level else gray, s*(1.08 if reach else .47 if hug else -.52))
        oval(root, "Foot", (.35*s, -.26, -.772),
             (.21, .247, .138), CREAM if level else gray, .14*s)
    if level:
        face(head, mood)


def ground_color(x, y, z):
    return -.18 + .23*cos(3.45*x) - .48*(1+y) - z


@lru_cache(None)
def pigment():
    # Use the same field on the mesh and the hair roots, even at grazing angles.
    mat = paint("8959BD")
    tree = mat.node_tree
    attr = tree.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "Chest"
    attr.location = (-740, 230)
    test = tree.nodes.new("ShaderNodeMath")
    test.operation = "GREATER_THAN"
    test.inputs[1].default_value = 0
    test.location = (-510, 230)
    mix = tree.nodes.new("ShaderNodeMixRGB")
    mix.location = (-300, 230)
    mix.inputs[1].default_value = mat.diffuse_color
    mix.inputs[2].default_value = paint(CREAM).diffuse_color
    tree.links.new(attr.outputs["Fac"], test.inputs[0])
    tree.links.new(test.outputs[0], mix.inputs[0])
    tree.links.new(mix.outputs[0], tree.nodes["Principled BSDF"].inputs["Base Color"])
    data = sphere(mat, 0., 52)
    field = data.attributes.new("Chest", "FLOAT", "POINT")
    field.data.foreach_set("value", array("f", (ground_color(*v.co) for v in data.vertices)))
    return mat


def garden(root, stage):
    """Grow a small diorama in three passes. All three use the same ground plan."""
    rng = Random(75)
    root.location.z = 0
    root.scale = (.942, .942, .968)
    oval(root, "Earth", (0, 0, .419), (1.04, 1.04, .42), "935238", steps=48)
    oval(root, "Turf", (0, 0, .61), (1.077, 1.077, .276), "91BA57", steps=48)
    oval(root, "Rise", (-.2, .35, .81), (.76, .65, .42), "609955")
    for side in (-1, 1):
        for i in range(8):
            angle = side*(.34+.34*i)
            r = rng.uniform(.085, .18)
            oval(root, "Boulder", (.97*sin(angle), -.97*cos(angle), .563),
                 (r*1.4, r, .82*r), rng.choice(["94674F", "CB9575", "E2B686"]), steps=12)
        for i in range(9):
            x, y = side*rng.uniform(.4, .86), rng.uniform(-.4, .38)
            oval(root, "Knoll", (x, y, .80), (.225, .24, rng.uniform(.13, .33)),
                 rng.choice(["8ABA49", "75AC47", "458C64"]), steps=15)
    for i in range(6):
        y = -.99+i*.137
        z = .61+.276*sqrt(1-(y/1.077)**2)
        oval(root, "Paver", (.075*sin(i*1.25), y, z+.016),
             (.136, .081, .045), "FBD9A4", .05, steps=14)
    if stage:
        for x, y, height in [(-.62, .36, 1.44), (.55, .45, 1.16), (-.82, -.04, .79), (.80, -.1, .63)]:
            stroke(root, "Trunk", [(x,y,.84), (x,y,.84+.63*height)], .055, "87462D")
            for j, tint in enumerate(("195849", "258164", "50A679")):
                w = .244-.042*j
                oval(root, "Pine", (x, y, .86+height*(.38+.191*j)),
                     (w, w, height*.245), tint, taper=.59)
    if stage == 2:
        # The wall, roof, door, and brass trim remain separate editable objects.
        oval(root, "Cottage", (0, .008, 1.21), (.568, .45, .55), "FFD18D")
        oval(root, "Roof", (0, .055, 1.565), (.68, .55, .40), "BB4F33", taper=.36)
        for j in range(14):
            a = tau*j/14
            oval(root, "Shingle", (.56*sin(a), .05-.46*cos(a), 1.57),
                 (.124, .135, .107), "D96A3A")
        stroke(root, "Chimney", [(.34,.12,1.72), (.34,.12,2.044)], .078, "8E4637")
        stroke(root, "Cap", [(.34,.12,2.015), (.34,.12,2.08)], .102, "6D3935")
        oval(root, "Arch", (0, -.434, 1.108), (.216, .069, .297), "7C402C")
        oval(root, "Door", (0, -.479, 1.09), (.173, .044, .255), "187E7F")
        oval(root, "Handle", (.099, -.527, 1.092), (.026,)*3, paint("E6A44C",.27,.63))
        for s in (-1, 1):
            glass = paint("FFAD38", .28, 0, 2.6)
            oval(root, "Surround", (.352*s, -.329, 1.26), (.121, .049, .12), "763B28")
            oval(root, "Window", (.352*s, -.363, 1.26), (.092, .032, .092), glass)
            for a in (0, pi/2):
                stroke(root, "Glazing bar", [(.352*s+cos(a)*t, -.389, 1.26+sin(a)*t)
                       for t in (-.092,.092)], .009, "763B28")
    if stage:
        blooms = Random(128)
        for _ in range(150):
            a, r = rng.uniform(.25, tau-.25), rng.uniform(.81, 1.04)
            x, y = r*sin(a), -r*cos(a)
            z = .61+.276*sqrt(1-(r/1.077)**2)
            size = rng.uniform(.056, .128)
            oval(root, "Leaf", (x,y,z), (.038,.03,size), rng.choice(
                ("6D9D38", "508349", "C4D64F")), rng.uniform(-.94,.94), taper=.35, steps=7)
            if stage == 2 and blooms.random()<.26:
                tint = blooms.choice(("FD9585", "FFC337", "FFEDD0", "CD8CE9"))
                for j in range(5):
                    a = tau*j/5
                    oval(root, "Petal", (x+.038*cos(a),y,z+size+.038*sin(a)),
                         (.031,.03,.031), tint, steps=6)
                oval(root, "Pollen", (x,y-.026,z+size), (.024,)*3, "FC9A2D", steps=7)


def finishes(root, index):
    root.location.z = .988
    mat = (paint("EAB085", .84), paint("248F89", .17), paint("E9955B", .29, 1.))[index]
    tree = mat.node_tree
    shader = tree.nodes["Principled BSDF"]
    noise = tree.nodes.new("ShaderNodeTexNoise")
    noise.location = (-690, 50)
    noise.inputs["Scale"].default_value = (142, 9, 37)[index]
    noise.inputs["Detail"].default_value = (2, 2, 1)[index]
    bump = tree.nodes.new("ShaderNodeBump")
    bump.location = (-310, -90)
    bump.inputs["Strength"].default_value = (.43, .025, .31)[index]
    bump.inputs["Distance"].default_value = (.03, .035, .037)[index]
    tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    if index < 2:
        tone = tree.nodes.new("ShaderNodeValToRGB")
        tone.location = (-401, 244)
        colors = (("93502F","EEB383"),("13475D","43BFA2"))[index]
        for stop, position, code in zip(tone.color_ramp.elements, ((.29,.4),(.28,.7))[index], colors):
            stop.position = position
            stop.color = paint(code).diffuse_color
        tree.links.new(noise.outputs["Fac"], tone.inputs[0])
        tree.links.new(tone.outputs["Color"], shader.inputs["Base Color"])
    if index == 1:
        shader.inputs["Coat Weight"].default_value = .64
        shader.inputs["Coat Roughness"].default_value = .12
    oval(root, ("Clay", "Glaze", "Copper")[index], (0,0,0), (1,1,1), mat, steps=72)


def motion(root, phase):
    """Offset a looping jump at the three marks. The feet touch down at z=0."""
    root.rotation_mode = "XYZ"
    x = root.location.x
    head = next(obj for obj in root.children if obj.name.startswith("Tilt"))
    details = [(o, o.rotation_euler.y) for o in head.children
               if o.name.startswith(("Ear hinge", "Mitten"))]
    for frame in range(1, 34):
        tick = (frame - 1 + phase) % 32
        air = min(1., max(0., (tick-5)/16))
        height = .41*4*air*(1-air)
        squash = {0:.78, 1:.78, 2:.81, 3:.88, 4:.96, 5:1.035,
                  21:1.025, 22:.91, 23:.78, 24:.75, 25:.81,
                  26:.91, 27:.96, 28:.95, 29:.92, 30:.87, 31:.82}
        sz = squash.get(tick, 1.035-.063*sin(pi*air))
        # Both feet have the same lowest point on every grounded frame.
        root.scale = (1/sqrt(sz), 1/sqrt(sz), sz)
        root.location = (x, 0, .912*sz + height)
        root.keyframe_insert(data_path="scale", frame=frame)
        root.keyframe_insert(data_path="location", frame=frame)
        # The ears trail the body on takeoff and settle after the feet land.
        follow = .22*cos(tau*(tick-4)/32) + .12*sin(tau*(tick-1)/16)
        head.rotation_euler.x = -.245 + .15*cos(tau*(tick-1)/32)
        head.keyframe_insert(data_path="rotation_euler", index=0, frame=frame)
        for part, rest in details:
            swing = follow if part.name.startswith("Ear") else .28*sin(pi*air)
            part.rotation_euler.y = rest + swing*(1 if part.location.x > 0 else -1)
            part.keyframe_insert(data_path="rotation_euler", index=1, frame=frame)


def run():
    args = arguments()
    if not bpy.app.background or bpy.data.filepath:
        raise RuntimeError("Start a fresh Blender background session")
    out = args.directory.resolve()
    name = args.study.title()
    out.mkdir(parents=True, exist_ok=True)
    if any((out / (name + ext)).exists() for ext in (".blend", ".png")):
        raise FileExistsError("Choose a fresh output directory")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = args.samples
    scene.cycles.max_bounces = 3
    scene.cycles.use_denoising = True
    scene.cycles.adaptive_threshold = .05
    scene.render.resolution_x = args.width
    scene.render.resolution_y = round(args.width * 560/1440)
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.use_stamp_filename = False
    scene.render.filepath = "//" + name + ".png"
    scene.world = bpy.data.worlds.new("Soft ambient")
    scene.world.color = (.32, .30, .37)
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    runpy.run_path(str(Path(__file__).with_name("studio_stage.py")))["set_stage"](scene)
    for i, x in enumerate((-2.48, 0, 2.48)):
        root = add("Specimen " + str(i+1), None, None, (x, 0, .912))
        if args.study == "expression":
            pip(root, ("Curious", "Delighted", "Worried")[i])
        elif args.study == "form":
            pip(root, "Curious", i)
        elif args.study == "motion":
            scene.frame_end, scene.render.fps = 32, 24
            pip(root, ("Ready", "Delighted", "Landing")[i])
            motion(root, (0, 13, 23)[i])
        elif args.study == "environment":
            garden(root, i)
        elif args.study == "material":
            finishes(root, i)
    scene.frame_set(1)
    bpy.context.preferences.filepaths.file_preview_type = "NONE"
    bpy.ops.wm.save_as_mainfile(filepath=str(out / f"{name}.blend"), compress=True, relative_remap=False)
    if not args.build_only:
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    run()
