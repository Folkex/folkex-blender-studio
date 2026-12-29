# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Build a reusable tree kit in a blank, offline Blender process. One unit of height."""
import base64
import json
import math
from pathlib import Path
import random
import struct
import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[2]
scene = bpy.data.scenes.new("Ridgeline nursery")
bpy.context.window.scene = scene
encoded = []


def radial(a, radius, height):
    return Vector((radius*math.cos(a), radius*math.sin(a), height))


def tree(kind, name):
    rnd = random.Random(227 + kind*701)
    points, rgb = [], []
    habit = (0, 1, 2, 3, 0, 1, 2, 0)[kind]
    age = (1., 1., 1., 1., .52, 1.31, .66, 1.52)[kind]
    missing = (0., 0., 0., 0., .06, .21, .09, .23)[kind]
    bark = Vector((.155, .069, .026)) * (1.46 - .46*age)
    needles = Vector(((.041, .156, .064), (.033, .093, .078), (.181, .277, .073),
                      (.097, .254, .035))[habit]) * (1.42 - .42*age)

    def triangle(a, b, c, tone):
        points.extend((tuple(a), tuple(b), tuple(c)))
        rgb.extend((tuple(tone*.66), tuple(tone), tuple(tone*1.21)))

    for i in range(7):
        a, b = i*math.tau/7, (i+1)*math.tau/7
        for low, high, bottom, top in ((-.064, .28, .023, .014), (.28, .99, .014, .002)):
            bottom *= age**.48
            top *= age**.48
            u, v = radial(a, bottom, low), radial(b, bottom, low)
            w, h = radial(b, top, high), radial(a, top, high)
            tone = bark*rnd.uniform(.55, 1.45)
            triangle(u, v, w, tone)
            triangle(w, h, u, tone)

    for row in range(10):
        phase = rnd.random()*math.tau
        count = 7 if kind != 3 else 6
        for j in range(count):
            a = j*math.tau/count+phase+rnd.uniform(-.15, .15)
            if missing and row < 9 and rnd.random() < missing:
                continue
            base = (.16, .11, .23, .36, .09, .24, .115, .32)[kind]
            z = base+(row+.43*rnd.random())*(.988-base)/10
            length = rnd.uniform(.73, 1.18)*(.279, .211, .244, .45, .198, .33, .21, .37)[kind]*(1-z)**(.75 if kind != 3 else .48)
            slope = (-.24, -.54, .036, .39, -.13, -.51, .12, -.35)[kind]+rnd.uniform(-.14, .1)
            if kind == 7 and math.cos(a) < -.18:
                length *= .47
            stem, tip = Vector((0, 0, z)), radial(a, length, z+length*slope)
            triangle(stem, tip, stem+Vector((.002, .004, .009)), bark)
            tangent = radial(a+math.pi/2, length, 0)
            for k in range(4):
                side = (-1)**k
                t = .14+.158*k
                start = stem.lerp(tip, t)
                end = stem.lerp(tip, t+.37)+tangent*(side*(.39-.32*t))
                end.z += length*rnd.uniform(-.13, .14)
                middle = start.lerp(end, .51)
                left = middle+tangent*(.156 if kind < 4 else .114+.045*age)
                right = middle-tangent*.16
                left.z += length*rnd.uniform(.076, .29)
                right.z -= length*rnd.uniform(.02, .16)
                tone = needles*rnd.uniform(.61, 1.52)*(.7+.41*z)
                triangle(start, left, end, tone)
                triangle(start, end, right, tone)
            triangle(stem, stem.lerp(tip, .51)+Vector((0, 0, .036)), tip, needles)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], [(i,i+1,i+2) for i in range(0,len(points),3)])
    mesh.update()
    tint = mesh.color_attributes.new(name="Needle", type="FLOAT_COLOR", domain="POINT")
    for i, c in enumerate(rgb):
        tint.data[i].color = (*c, 1.)
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    attr = mat.node_tree.nodes.new("ShaderNodeVertexColor")
    attr.layer_name = "Needle"
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    mat.node_tree.links.new(attr.outputs["Color"], bsdf.inputs["Base Color"])
    mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    obj.location.x = kind*1.2
    scene.collection.objects.link(obj)
    buf = bytearray()
    for i, vertex in enumerate(mesh.vertices):
        x, y, z = vertex.co
        buf += struct.pack("<hhhBBB", *(round(c*24000) for c in (x, z, -y)),
                           *(min(255, round(c*255)) for c in tint.data[i].color[:3]))
    encoded.append(base64.b64encode(buf).decode("ascii"))


for k, title in enumerate(["Mountain fir", "Veil spruce", "Golden larch", "Quay alder",
                          "Fir sapling", "Old spruce", "Young larch", "Storm fir"]):
    tree(k, title)
path = root / "build" / "nursery86.blend"
path.parent.mkdir(exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True)
bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
assert len(bpy.data.scenes["Ridgeline nursery"].objects) == 8
assert not bpy.data.libraries and all(i.source != "FILE" for i in bpy.data.images)
header = ("// SPDX-FileCopyrightText: 2026 Folkex\n// SPDX-License-Identifier: MIT\n"
          "// Blender forest_kit.py. Little-endian XYZ x 24000 and linear RGB8 per vertex.\n")
target = root / "skills/folkex-blender-studio/scripts/crowns.mjs"
target.write_text(header+"export const crowns="+json.dumps(encoded,indent=2)+";\n",encoding="utf-8")
print("Eight original tree meshes reopened", [len(s)//36 for s in encoded])
