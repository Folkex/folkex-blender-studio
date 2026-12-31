# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Quantify repeat spacing on unequal open paths and a sharp bend."""

from math import dist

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
tree = bpy.data.node_groups.new("Repeat interval", "GeometryNodeTree")
for direction in ("INPUT", "OUTPUT"):
    tree.interface.new_socket(name="Geometry", in_out=direction, socket_type="NodeSocketGeometry")
new = tree.nodes.new
link = tree.links.new
start = new("NodeGroupInput")
shape = new("GeometryNodeResampleCurve")
samples = new("GeometryNodeCurveToPoints")
points = new("GeometryNodePointsToVertices")
end = new("NodeGroupOutput")
for node in [shape, samples]:
    if node.inputs.get("Mode"):
        node.inputs["Mode"].default_value = "Length"
    else:
        node.mode = "LENGTH"
    print(node.name, [(s.name, s.enabled) for s in node.inputs])
link(start.outputs["Geometry"], shape.inputs["Curve"])
link(shape.outputs["Curve"], samples.inputs["Curve"])
link(samples.outputs["Points"], points.inputs["Points"])
link(points.outputs["Mesh"], end.inputs["Geometry"])


def sample(path, pitch, resolution=1.7):
    data = bpy.data.curves.new("Track", "CURVE")
    data.dimensions = "3D"
    line = data.splines.new("POLY")
    line.points.add(len(path) - 1)
    for point, (x, y) in zip(line.points, path):
        point.co = x / 1000, y / 1000, 0, 1
    obj = bpy.data.objects.new("Track", data)
    bpy.context.scene.collection.objects.link(obj)
    obj.modifiers.new("Repeat", "NODES").node_group = tree
    shape.inputs["Length"].default_value = resolution / 1000
    samples.inputs["Length"].default_value = pitch / 1000
    bpy.context.view_layer.update()
    evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    result = evaluated.to_mesh()
    coords = [tuple(1000 * c for c in v.co[:2]) for v in result.vertices]
    evaluated.to_mesh_clear()
    assert dist(coords[0], path[0]) < 0.0001
    assert dist(coords[-1], path[-1]) < 0.0001
    spans = [dist(a, b) for a, b in zip(coords, coords[1:])]
    print(path, pitch, resolution, len(coords), min(spans), max(spans))
    return len(coords), spans


for length, pitch, n in [(103, 10, 11), (107, 10, 11), (111, 10, 12), (103, 20, 6)]:
    count, gaps = sample([(0, 0), (length, 0)], pitch)
    assert count == n and max(abs(x - length / (n - 1)) for x in gaps) < 0.0001
elbow = [(0, 0), (51, 0), (51, 51)]
fine, _ = sample(elbow, 10, 1.7)
coarse, _ = sample(elbow, 10, 19.5)
assert fine == 11 and coarse == 10
print("PASS: repeat counts change in steps and a coarse support curve cuts the corner")
