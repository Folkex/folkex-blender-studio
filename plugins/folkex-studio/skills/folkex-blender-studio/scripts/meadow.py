# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Build an original portrait set with a clear approach lane and an editable hill cottage."""
import argparse
import random
import sys
from functools import lru_cache
from pathlib import Path
from math import cos, sin, pi, sqrt

import bmesh
import bpy
from mathutils import Vector

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("directory", type=Path)
parser.add_argument("--width", type=int, default=720)
parser.add_argument("--samples", type=int, default=24)
parser.add_argument("--seed", type=int, default=31)
parser.add_argument("--build-only", action="store_true")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
if not bpy.app.background or bpy.data.filepath:
    raise RuntimeError("Start Blender in the background with an empty factory session")
if not 144 <= args.width <= 2160 or not 1 <= args.samples <= 256:
    parser.error("Choose 144 to 2160 pixels and 1 to 256 samples")
out = args.directory.resolve()
out.mkdir(parents=True, exist_ok=True)
if any((out / f"Meadow.{ext}").exists() for ext in ("blend", "png")):
    raise FileExistsError("Choose a new folder for this variation")
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = random.Random(args.seed)
rand = rng.uniform
pick = rng.choice
tau = pi * 2


def group(name):
    global collection
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)


def color(hexcode):
    return tuple((int(hexcode[i:i+2], 16) / 255) ** 2.2 for i in (0, 2, 4))


def paint(name, code, glow=0, metal=0):
    mat = bpy.data.materials.new(name)
    if mat.node_tree is None:
        mat.use_nodes = True
    node = mat.node_tree.nodes.get("Principled BSDF")
    mat.diffuse_color = (*color(code), 1)
    node.inputs["Base Color"].default_value = mat.diffuse_color
    node.inputs["Roughness"].default_value = 0.72 if not metal else 0.32
    node.inputs["Metallic"].default_value = metal
    if glow:
        node.inputs["Emission Color"].default_value = mat.diffuse_color
        node.inputs["Emission Strength"].default_value = glow
    return mat


def shades(name, codes):
    return [paint(f"{name} {i+1}", code) for i, code in enumerate(codes.split())]


cream = paint("Warm plaster", "F5C986")
wood, oak, bark, mahogany = shades("Timber", "6B3626 AB5932 512C27 8D4326")
sea, jade, pine = shades("Painted door", "227E80 359892 144652")
grass = shades("Meadow", "85B654 699742 ACC85B 5F914F C2CE61")
leaves = shades("Canopy", "528446 679C3D 447951 376D53 9CBA48")
hedge = shades("Hedge", "27634A 528440 5B9737 84AD3D")
terra = shades("Chimney", "AD5031 CB663C DA8654")
stone = shades("Limestone", "B8967B E4BE92 E7CBAB D6AC82 BF9279")
petal = shades("Wildflowers", "FFF2CE FDC237 FF9355 E7839C AC86DF")
far = shades("Distant hills", "6BADA0 549690 8FC8AE")
sun = paint("Sun glass", "FFB33B", 2.5)
pearl = paint("Lantern glass", "FFDA87", 5)
gold = paint("Brass", "F8AC46", metal=0.64)
slate = paint("Lantern hood", "244651")
cloud = paint("Cloud", "FFF3CE", 0.25)


def put(name, data, loc, rot=(0, 0, 0)):
    obj = bpy.data.objects.new(name, data)
    collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    return obj


def mesh(name, verts, faces, mat, loc=(0, 0, 0), bevel=0):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    data.materials.append(mat)
    obj = put(name, data, loc)
    if bevel:
        mod = obj.modifiers.new("Soft edge", "BEVEL")
        mod.width, mod.segments = bevel, 3
    return obj


@lru_cache(None)
def sphere(mat, resolution):
    data = bpy.data.meshes.new(mat.name + " oval")
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=resolution, radius=1)
    bm.to_mesh(data)
    bm.free()
    data.materials.append(mat)
    for face in data.polygons:
        face.use_smooth = True
    return data


def oval(name, loc, scale, mat, rot=(0, 0, 0), res=2):
    obj = put(name, sphere(mat, res), loc, rot)
    obj.scale = scale
    return obj


def block(name, loc, dims, mat, bevel=0.035, rot=(0, 0, 0)):
    x, y, z = (v / 2 for v in dims)
    corners = [(-x,-y), (x,-y), (x,y), (-x,y)]
    verts = [(a,b,h) for h in (-z,z) for a,b in corners]
    faces = [(3,2,1,0), (4,5,6,7)] + [(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
    obj = mesh(name, verts, faces, mat, loc, bevel)
    obj.rotation_euler = rot
    return obj


def line(name, points, radius, mat, closed=False):
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.bevel_depth = radius
    data.bevel_resolution = 2
    data.use_fill_caps = True
    spline = data.splines.new("POLY")
    spline.points.add(len(points)-1)
    for p, v in zip(spline.points, points):
        p.co = (*v,1)
    spline.use_cyclic_u = closed
    data.materials.append(mat)
    return put(name, data, (0,0,0))


def loop(x, y, z, r, radius, mat):
    line("Circular molding", [(x+r*cos(i*tau/64),y,z+r*sin(i*tau/64)) for i in range(64)], radius, mat, True)


def slab(name, path, y, depth, mat, bevel=0.025):
    n = len(path)
    verts = [(x, v, z) for v in (y, y+depth) for x,z in path]
    faces = [tuple(range(n)), tuple(reversed(range(n, 2*n)))]
    faces += [(i,i+n,n+(i+1)%n,(i+1)%n) for i in range(n)]
    return mesh(name, verts, faces, mat, bevel=bevel)


def arch(x, z, w, height, n=48):
    return [(x + w*cos(i*pi/n), z + height*sin(i*pi/n)) for i in range(n+1)]


def light(name, kind, loc, power, code, size):
    data = bpy.data.lights.new(name, kind)
    data.energy, data.color = power, color(code)
    if kind == "POINT":
        data.shadow_soft_size = size
    elif kind == "SUN":
        data.angle = size
    else:
        data.shape, data.size = "DISK", size
    return put(name, data, loc)


def aim(obj, target):
    obj.rotation_euler = (Vector(target)-obj.location).to_track_quat("-Z", "Y").to_euler()


group("01 • Meadow and distant valley")
block("Lawn", (0,2,-0.18), (100,116,0.36), grass[0], 0)
for i in range(12):
    oval("Mist hill", (rand(-23,23),rand(23,34),-1), (rand(5,11),6,rand(2.6,5.6)), pick(far), res=3)
for i in range(3):
    for j in range(6):
        oval("Cloud puff", (-12+12*i+rand(-4,4),38,rand(6.4,7.6)), (rand(1,3),1,rand(0.6,1.2)), cloud)
for side in (-1,1):
    for i in range(6):
        oval("Bank", (side*rand(4,10),rand(6,15),-1), (5,5,rand(2,4)), pick(grass[:3]), res=3)

# Separate distant tree shapes from the open sky.
for i in range(26):
    x, y = rand(-12,12), rand(14,21)
    height = rand(1.6,3.95)
    for j in range(3):
        w = (1-j*.26)*height*.24
        oval("Distant conifer",(x,y,1.7+height*(.36+.18*j)),(w,w,height*.285),far[i%3])
for i in range(3):
    x, z = .62+i*.89, 5.69+.31*sin(i*2)
    line("Swift silhouette",[(x-.31,18,z+.09),(x-.14,18,z+.1),(x,18,z),
                             (x+.12,18,z+.125),(x+.31,18,z+.18)],.024,pine)

group("02 • Cloverbank cottage")
cx = -0.32
oval("Sod roof", (cx,6.05,-0.02), (4.90,3.21,3.9), grass[1], res=4)
profile = arch(cx,0.48,3.2,2.92)
slab("Plaster front", [(cx-3.2,0),(cx+3.2,0)] + profile, 2.6,2.3,cream)
line("Oak fascia", [(x,2.5,z) for x,z in profile],.18,wood)
line("Fascia bead", [(x,2.34,z-.04) for x,z in profile],.045,oak)
for i in range(41):
    t = pi*i/40
    x,z = cx+3.34*cos(t),.51+3.13*sin(t)
    oval("Turf lip",(x,2.84,z),(.42,1.02,rand(.24,.35)),pick(grass[:2]),(0,pi/2-t,0))
    for j in range(3):
        oval("Roof clover",(x+rand(-.14,.14),2.11+rand(-.25,.24),z+rand(-.08,.18)),
             (.12,.13,rand(.1,.29)),pick(grass[:3]),(0,rand(-.6,.6),0))
for i in range(12):
    x = cx-2.93+i*.535
    block("Foundation", (x,2.5,.245),(.52,.29,rand(.44,.58)),pick(stone),.085)
for i in range(8):
    block("Chimney course", (cx-1.79,4.12,2.95+.22*i),(.63,.64,.22),pick(terra),.027)
block("Chimney lip",(cx-1.79,4.12,4.68),(.82,.85,.19),wood,.055)
block("Chimney cap",(cx-1.79,4.12,4.82),(.76,.76,.13),terra[2])
for i in range(3):
    block("Welcome step", (cx,1.22+i*.45,.067+i*.11),(2.25-i*.14,.65,.14),stone[2],.065)
door = [(cx-.85,.32),(cx+.85,.32)] + arch(cx,1.83,.85,.85)
slab("Deep recess",door,2.33,.31, pine)
for i in range(9):
    x = (i-4)*.174
    h = 1.82+sqrt(.785**2-x*x)
    block("Door board",(cx+x,2.28,(h+.35)/2),(.17,.11,h-.35),[sea,jade,sea][i%3],.016)
outline = [(cx+.88,.29)] + arch(cx,1.82,.88,.88) + [(cx-.88,.29)]
line("Door surround",[(x,2.22,z) for x,z in outline],.115,wood)
line("Painted reveal",[(cx+(x-cx)*.91,2.17,z*.967) for x,z in outline],.033,gold)
for i in range(13):
    t = (i+.5)*pi/13
    block("Arch stone",(cx+1.09*cos(t),2.38,1.82+1.09*sin(t)),
          (.30,.35,.245),pick(stone[1:4]),.045,(0,-t,0))
for side in (-1,1):
    for i in range(5):
        block("Jamb", (cx+side*1.08,2.38,.46+i*.303),(.3,.33,.294),pick(stone[1:4]),.04)
    x = cx+side*1.99
    oval("Round window", (x,2.49,1.43),(.57,.15,.57),sun,res=3)
    loop(x,2.39,1.43,.55,.096,wood)
    loop(x,2.29,1.43,.50,.025,oak)
    for a in (0,pi/2):
        line("Muntin",[(x+.51*cos(a)*d,2.30,1.43+.51*sin(a)*d) for d in (-1,1)],.041,wood)
    block("Window box",(x,2.26,.826),(1.29,.43,.19),oak,.045)
    for i in range(11):
        oval("Window herbs",(x+rand(-.56,.56),2.03,rand(.86,1.02)),(.14,.15,.13),pick(hedge))
        oval("Blossom",(x+rand(-.5,.5),1.91,rand(.88,1.08)),(.063,.053,.061),pick(petal))
oval("Skylight",(cx,2.16,2.025),(.32,.06,.32),sun,res=3)
loop(cx,2.105,2.025,.322,.047,gold)
for a in (0,pi/2):
    line("Skylight bars",[(cx+.31*cos(a)*d,2.08,2.025+.31*sin(a)*d) for d in (-1,1)],.025,wood)
for z in (.65,1.53):
    block("Hinge",(cx-.52,2.18,z),(.48,.08,.09),slate)
    oval("Stud",(cx-.32,2.13,z),(.035,.03,.035),gold)
oval("Brass handle",(cx+.52,2.105,1.13),(.093,.105,.093),gold,res=3)

group("03 • Garden and lamps")
for side in (-1,1):
    x = cx+1.5*side
    line("Lamp hanger",[(x,2.6,2.2),(x,2.03,2.2),(x,2.03,2.02)],.035,slate)
    oval("Lantern",(x,2.03,1.91),(.116,.116,.18),pearl)
    for z in (1.755,2.075):
        oval("Lantern cap",(x,2.03,z),(.143,.143,.055),slate)
    light("Lantern pool","POINT",(x,1.79,1.88),12,"FFB94B",.22)
    for i in range(5):
        x = side*(2.6+.88*i)
        block("Fence post",(x,1-i*.37,.42),(.17,.18,.88),oak,.04,(0,rand(-.125,.125),0))
        for z in (.27,.64):
            block("Fence rail",(x+side*.43,1-i*.37-.185,z),(1.01,.115,.14),mahogany,.03,(0,0,-side*.4))
    for x,y,r in [(4.42,1.28,1.12),(5.24,5,.86),(6.82,8,1.05),(8.44,12,1.3)]:
        x *= side
        line("Bent trunk",[(x,y,0),(x-side*.26,y,2),(x+side*.18,y,4.4),(x,y,6.15)],.28*r,bark)
        for i in range(6):
            xx, yy, zz = x+rand(-1.8,1.8), y+rand(-1.1,1.1),rand(4.25,6.56)
            line("Bough",[(x,y,2.65),(xx,yy,zz)],.116*r,wood)
            for j in range(7):
                radius=rand(.4,1.02)*r
                oval("Leaf mass",(xx+rand(-.87,.87),yy+rand(-.9,.9),zz+rand(-.5,.5)),
                     (radius*1.17,radius,radius*.85),pick(leaves))
    for i in range(46):
        x,y = side*rand(2.85,5.42),rand(-3,3.2)
        r = rand(.22,.61)
        oval("Boxwood",(x,y,r*.42),(1.13*r,.92*r,r),pick(hedge))
    for i in range(21):
        y=rand(-7,.8)
        x=side*(2.64+.14*y+rand(.08,.54))
        r=rand(.135,.32)
        oval("Garden stone",(x,y,.055),(r,r*.83,r*.68),pick(stone),(0,0,rand(0,6)))
for i in range(5):
    y = .59-i*.61
    x = cx + .15*i + .039*i*i
    oval("Stepping stone",(x,y,.015),(.65-i*.051,.33,.057),pick(stone[1:4]),(0,0,rand(-.18,.18)))
for i in range(59):
    x,y=rand(-4,4),rand(-7,1)
    if abs(x)<1.55:
        continue
    oval("Clover carpet",(x,y,.009),(rand(.12,.35),rand(.11,.31),.012),pick(grass[:3]))

group("04 • Border flowers")
for side in (-1,1):
    for i in range(92):
        y=rand(-8.2,1.9)
        x=side*(2.34+.132*y+rand(-.19,.86))
        h=rand(.12,.44)
        for j in range(4):
            a=rand(0,tau)
            oval("Leaf",(x+.11*cos(a),y+.11*sin(a),.09),(.055,.078,rand(.14,.27)),
                 pick(grass),(0,rand(.32,1.31),a),1)
        if i%2:
            continue
        line("Stem",[(x,y,0),(x,y,h)],.011,hedge[1])
        pet=pick(petal)
        for j in range(5):
            a=j*tau/5
            oval("Petal",(x+.072*cos(a),y+.04*sin(a),h+.058*sin(a)),
                 (.063,.044,.064),pet,res=1)
        oval("Anther",(x,y-.044,h+.02),(.052,.052,.052),petal[1])
    for i in range(8):
        y=rand(-6.3,1)
        x=side*(2.61+.18*y)
        oval("Mushroom foot",(x,y,.118),(.068,.068,.157),cream)
        oval("Mushroom cap",(x,y,.245),(.169,.169,.111),terra[1])
        for j in range(5):
            a=j*tau/5
            oval("Spot",(x+.099*cos(a),y+.099*sin(a),.326),(.028,.028,.019),cloud,res=1)

# A few glints of grass along the edge keep the center quiet.
for side in (-1,1):
    for i in range(79):
        x,y=side*rand(.97,2.75),rand(-7.6,1.41)
        for j in range(3):
            oval("Grass blade",(x+j*.043,y,.026),(.014,.026,rand(.045,.139)),
                 pick(grass),(rand(-.32,.32),(j-1)*.43,0),1)
for x,y,z in ((-1.65,-2.76,.84),(1.65,-.71,.68)):
    line("Butterfly body",[(x,y,z),(x+.04,y,z+.124)],.015,bark)
    for d in (-1,1):
        oval("Amber wing",(x+d*.087,y,z+.12),(.086,.025,.134),petal[1],(0,.63*d,0))
        oval("Coral wing",(x+d*.063,y-.013,z+.027),(.07,.024,.064),petal[2])
        oval("Wing spot",(x+d*.12,y-.03,z+.16),(.021,.015,.027),cloud)

# A continuous value field breaks up the lawn without introducing texture files.
lawn_tree = grass[0].node_tree
noise = lawn_tree.nodes.new("ShaderNodeTexNoise")
noise.location = (-585, 220)
noise.inputs["Scale"].default_value = .65
noise.inputs["Detail"].default_value = 3
coords = lawn_tree.nodes.new("ShaderNodeTexCoord")
coords.location = (-845, 240)
ramp = lawn_tree.nodes.new("ShaderNodeValToRGB")
ramp.location = (-365, 220)
for point, amount, tint in zip(ramp.color_ramp.elements, (.16,.85), ("64994E","A8C95A")):
    point.position = amount
    point.color = (*color(tint), 1)
lawn_tree.links.new(coords.outputs["Object"], noise.inputs["Vector"])
lawn_tree.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
lawn_tree.links.new(ramp.outputs["Color"], lawn_tree.nodes.get("Principled BSDF").inputs["Base Color"])

group("05 • Portrait layout")
camera = put("Portrait camera",bpy.data.cameras.new("Portrait camera"),(0,-16,5.65))
camera.data.lens=50
aim(camera,(0,1,.65))
scene.camera=camera
for name,y in (("Near mark",-4.1),("Far mark",-.8)):
    obj=put(name,None,(0,y,.075))
    obj.empty_display_type="CIRCLE"
    obj.empty_display_size=.83
    obj.hide_render=True
scene.world=bpy.data.worlds.new("Apricot sky")
if scene.world.node_tree is None:
    scene.world.use_nodes=True
tree=scene.world.node_tree
bg=tree.nodes.get("Background")
bg.inputs["Color"].default_value=(*color("9EDCFD"),1)
bg.inputs["Strength"].default_value=.7
key=light("Sun","SUN",(6,-4,7),4.2,"FFE1AC",.104)
aim(key,(0,0,0))
soft=light("Porch bounce","AREA",(2,-4,7),330,"FFF3D5",6)
aim(soft,(0,1,1))
# Shadow casters stay outside the scenic collections.
group("06 • Dappled shade")
for i in range(38):
    x, y = rand(-6,6), rand(-11,-4.4)
    if abs(x)<1.72 and y>-7.2:
        continue
    o=oval("Canopy shadow",(x+6,y-4,7),(rand(.51,1.49),rand(.4,1.08),.36),leaves[0])
    o.visible_camera=False
    o.visible_diffuse=False
    o.visible_glossy=False
    o.hide_viewport=True
scene.render.engine="CYCLES"
scene.cycles.samples=args.samples
scene.cycles.use_denoising=True
scene.cycles.max_bounces=3
scene.render.resolution_x=args.width
scene.render.resolution_y=round(args.width*16/9)
scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
# Avoid embedding an absolute workstation path in image metadata.
scene.render.use_stamp_filename = False
scene.render.filepath="//Meadow.png"
scene.view_settings.view_transform="AgX"
scene.view_settings.look="AgX - Medium High Contrast"
bpy.context.preferences.filepaths.file_preview_type="NONE"
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=="VIEW_3D":
            area.spaces.active.region_3d.view_perspective="CAMERA"
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Meadow.blend"),compress=True,relative_remap=False)
if not args.build_only:
    bpy.ops.render.render(write_still=True)
