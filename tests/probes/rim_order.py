# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare final weights and changed coordinates independently on an open pipe."""

import math

import bpy

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_probes.py in an empty offline background session with assertions enabled."
    )


bpy.ops.wm.read_factory_settings(use_empty=True)

segments, rows = 32, 31
ring = [
    (0.08 * math.cos(math.tau * i / segments), 0.08 * math.sin(math.tau * i / segments))
    for i in range(segments)
]
verts = [(x, y, 0.004 * j) for j in range(rows) for x, y in ring]
faces = []
for j in range(rows - 1):
    for i in range(segments):
        a, b = j * segments + i, j * segments + (i + 1) % segments
        faces.append((a, b, b + segments, a + segments))
mesh = bpy.data.meshes.new("Sleeve")
mesh.from_pydata(verts, [], faces)
mesh.update()
obj = bpy.data.objects.new("Sleeve", mesh)
bpy.context.collection.objects.link(obj)
rim = obj.vertex_groups.new(name="Limit")

tree = bpy.data.node_groups.new("Feather", "GeometryNodeTree")
for direction in ("INPUT", "OUTPUT"):
    tree.interface.new_socket(name="Geometry", in_out=direction, socket_type="NodeSocketGeometry")
src = tree.nodes.new("NodeGroupInput")
dst = tree.nodes.new("NodeGroupOutput")
read = tree.nodes.new("GeometryNodeInputNamedAttribute")
read.data_type = "FLOAT"
read.inputs["Name"].default_value = rim.name
blur = tree.nodes.new("GeometryNodeBlurAttribute")
blur.data_type = "FLOAT"
blur.inputs["Iterations"].default_value = 5
power = tree.nodes.new("ShaderNodeMath")
power.operation = "POWER"
power.inputs[1].default_value = 0.1
write = tree.nodes.new("GeometryNodeStoreNamedAttribute")
write.domain = "POINT"
write.data_type = "FLOAT"
write.inputs["Name"].default_value = rim.name
link = tree.links.new
link(src.outputs["Geometry"], write.inputs["Geometry"])
link(read.outputs["Attribute"], blur.inputs["Value"])
link(blur.outputs["Value"], power.inputs[0])
link(power.outputs[0], write.inputs["Value"])
link(write.outputs["Geometry"], dst.inputs["Geometry"])


def sample(order):
    obj.modifiers.clear()
    for kind in order:
        mod = obj.modifiers.new(kind, kind)
        if kind == "SOLIDIFY":
            mod.thickness = 0.003
            mod.offset = -1
            mod.rim_vertex_group = rim.name
        if kind == "NODES":
            mod.node_group = tree
        if kind == "SMOOTH":
            mod.iterations = 4
            mod.factor = 0.5
            mod.vertex_group = rim.name
    bpy.context.view_layer.update()
    result = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    assert len(result.vertices) == 2 * rows * segments
    return (
        [v.co.copy() for v in result.vertices],
        [next((g.weight for g in v.groups if g.group == rim.index), 0.0) for v in result.vertices],
        [tuple(f.vertices) for f in result.polygons],
    )


shell, nodes, smooth = "SOLIDIFY", "NODES", "SMOOTH"
base, raw, top = sample([shell])
plain, w0, t0 = sample([shell, smooth])
late, w1, t1 = sample([shell, smooth, nodes])
early, w2, t2 = sample([shell, nodes, smooth])
assert top == t0 == t1 == t2
assert raw == w0 and w1 == w2 and max(w2) < 1
narrow = {i for i, v in enumerate(raw) if v > 0}
wide = {i for i, v in enumerate(w1) if v > 0}
assert len(narrow) == 4 * segments and narrow < wide
assert not any(v.groups for v in obj.data.vertices)


def moved(points):
    return {i for i, (a, b) in enumerate(zip(points, base, strict=True)) if (a - b).length > 1e-7}


print(
    "positive weights",
    len(narrow),
    len(wide),
    "moved",
    len(moved(late)),
    len(moved(early)),
    "peak",
    max(w2),
)
assert plain == late and moved(late) == narrow
assert moved(early) == wide and len(wide) < len(base)
assert all(abs(base[i].z - 0.06) > 0.025 for i in wide)
print("PASS: identical rim weights can hide an ineffective modifier order")
