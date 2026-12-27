# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Build an original unlit camera study with simple color swatches and a turntable."""
import sys
from math import cos, sin, pi, radians
from pathlib import Path

import bpy
from mathutils import Vector

out = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
out.mkdir(parents=True, exist_ok=False)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 16
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
scene.render.resolution_x, scene.render.resolution_y = 960, 800
scene.render.resolution_percentage = 100
scene.render.fps = 24
scene.frame_start, scene.frame_end = 1, 72
scene.view_settings.view_transform = "AgX"
scene.world = bpy.data.worlds.new("Overcast")
scene.world.color = (.68, .71, .75)
if scene.world.node_tree:
    scene.world.node_tree.nodes["Background"].inputs["Color"].default_value = (.68, .71, .75, 1)
body = bpy.data.objects.new("Turntable", None)
scene.collection.objects.link(body)


def swatch(name, color):
    m = bpy.data.materials.new(name)
    if not m.node_tree:
        m.use_nodes = True
    m.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (*color, 1)
    return m


silver = swatch("Aluminum satin", (.64, .66, .68))
teal = swatch("Leather / deep lagoon", (.016, .126, .122))
black = swatch("Rubber grip", (.013, .02, .024))
dark = swatch("Graphite metal", (.047, .062, .071))
red = swatch("Vermilion enamel", (.95, .086, .019))
gold = swatch("Champagne brass", (.84, .48, .20))
glass = swatch("Lens glass", (.009, .025, .049))
ink = swatch("Ivory print", (.95, .87, .67))
label = swatch("Black ink", (.01, .015, .016))
floor = swatch("Sandstone", (.51, .413, .32))


def finish(ob, mat, edge=0, name=None):
    ob.name = name or mat.name
    ob.data.materials.append(mat)
    if mat != floor:
        ob.parent = body
    if edge:
        bevel = ob.modifiers.new("Edge radius", "BEVEL")
        bevel.width, bevel.segments = edge, 5
        bevel.harden_normals = True
        ob.modifiers.new("Weighted face normals", "WEIGHTED_NORMAL")
    return ob


def box(mat, pos, size, edge=.01):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
    ob = bpy.context.object
    ob.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(ob, mat, edge)


def dial(mat, pos, radius, depth, front=False, edge=.008, sides=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides, radius=radius, depth=depth,
                                      location=pos, rotation=(pi/2 if front else 0, 0, 0))
    ob = bpy.context.object
    for p in ob.data.polygons:
        p.use_smooth = len(p.vertices) == 4
    return finish(ob, mat, edge)


def print_text(mat, text, x, y, z, size, angle=0):
    bpy.ops.object.text_add(location=(x, y, z), rotation=(pi/2, -angle, 0))
    ob = bpy.context.object
    font = ob.data
    font.body, font.size, font.extrude = text, size, .001
    font.align_x, font.align_y = "CENTER", "CENTER"
    finish(ob, mat, name="Engraving")


box(floor, (0, 0, -.08), (200, 200, .16), 0)
box(black, (0, 0, .046), (3.08, .96, .092), .04)
box(silver, (0, 0, .15), (3.75, 1.21, .22), .10)
box(dark, (0, 0, .26), (3.72, 1.17, .12), .045)
box(teal, (0, 0, .965), (3.76, 1.225, 1.47), .122)
box(black, (0, 0, 1.665), (3.74, 1.20, .14), .05)
box(silver, (0, 0, 1.98), (3.78, 1.235, .575), .105)
box(teal, (-1.46, -.575, .972), (.767, .354, 1.46), .156)
for i in range(8):
    box(teal, (-1.69 + i*.061, -.75, .96), (.032, .018, 1.16), .009)
for x in (-1.93, 1.93):
    box(dark, (x, 0, 1.69), (.17, .25, .16), .05)
    dial(silver, (x, 0, 1.72), .079, .16)
for x, z, rad, h in [(-1.29, 2.365, .31, .228), (1.27, 2.34, .335, .19), (-.57, 2.337, .176, .17)]:
    dial(dark, (x, 0, z), rad, h)
    dial(silver, (x, 0, z+h/2), rad*.99, .057)
    dial(red if rad < .2 else dark, (x, 0, z+h/2+.035), rad*.78, .032)
    for i in range(44):
        a = 2*pi*i/44
        dial(silver, (x+rad*.999*cos(a), rad*.999*sin(a), z+.01), .009, h*.79, edge=0, sides=6)
box(black, (.915, -.614, 1.995), (.82, .093, .349), .045)
box(glass, (.915, -.666, 1.995), (.655, .028, .22), .013)
for x in (-.53, -.17):
    dial(dark, (x, -.619, 1.99), .122, .067, True)
    dial(glass, (x, -.657, 1.99), .088, .025, True)
print_text(label, "F O L K E X", -1.271, -.62, 1.998, .16)
print_text(ink, "R  /  01", 1.432, -.616, .48, .105)
dial(silver, (1.49, -.613, 1.417), .155, .075, True)
dial(red, (1.49, -.667, 1.417), .13, .063, True)
cx, cz = .122, .978
for mat, r, y, d in [
    (black, .904, .63, .11), (silver, .856, .703, .115), (dark, .817, .829, .19),
    (gold, .82, .927, .046), (black, .796, 1.158, .424), (dark, .828, 1.377, .056),
    (silver, .782, 1.415, .03), (dark, .754, 1.438, .035), (black, .588, 1.471, .022),
    (dark, .547, 1.49, .022), (gold, .521, 1.5, .013), (black, .505, 1.51, .024)]:
    dial(mat, (cx, -y, cz), r, d, True, .006)
for i in range(108):
    a = 2*pi*i/108
    dial(dark, (cx+.798*cos(a), -1.162, cz+.798*sin(a)), .014, .364, True, 0, 6)
for i in range(5):
    dial(dark if i%2 else black, (cx, -1.523-.008*i, cz), .479-.018*i, .012, True, .003)
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, location=(cx, -1.55, cz))
ob = bpy.context.object
ob.scale = (.393, .13, .393)
for p in ob.data.polygons:
    p.use_smooth = True
finish(ob, glass)
for words, mid, sign in [("F O L K E X    /    O P T I C S", pi/2, 1), ("35 mm    1 : 1.8", -pi/2, -1)]:
    for i, ch in enumerate(words):
        a = mid-sign*(i-(len(words)-1)/2)*.085
        if ch != " ":
            print_text(ink, ch, cx+.669*cos(a), -1.459, cz+.669*sin(a), .089, a-mid)
for side in (-1, 1):
    dial(red, (cx+side*.675, -1.455, cz), .022, .01, True, .002)
for i in (1, 37, 73):
    body.rotation_euler.z = radians(0 if i!=37 else 35)
    body.keyframe_insert("rotation_euler", frame=i)
scene.frame_set(1)
bpy.ops.object.camera_add(location=(4.75, -10.5, 4.82))
cam = scene.camera = bpy.context.object
cam.rotation_euler = (Vector((0, -.19, 1.25))-cam.location).to_track_quat("-Z", "Y").to_euler()
cam.data.lens = 84
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Rangefinder.blend"))
