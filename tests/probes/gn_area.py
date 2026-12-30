# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Distinguish local and relative area with a separate Geometry Nodes reader."""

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
bpy.ops.mesh.primitive_plane_add(size=2)
source = bpy.context.object
source.name = "Quadrat"
bpy.ops.mesh.primitive_plane_add(size=1)
reader = bpy.context.object
reader.name = "Reader"
group = bpy.data.node_groups.new("Area probe", "GeometryNodeTree")
group.interface.new_socket(name="Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")
reader.modifiers.new("Measure", "NODES").node_group = group
new, link = group.nodes.new, group.links.new
info = new("GeometryNodeObjectInfo")
info.inputs["Object"].default_value = source
info.inputs["As Instance"].default_value = False
scatter = new("GeometryNodeDistributePointsOnFaces")
scatter.distribute_method = "RANDOM"
scatter.inputs["Density"].default_value = 64
scatter.inputs["Seed"].default_value = 5
points = new("GeometryNodePointsToVertices")
sink = new("NodeGroupOutput")
link(info.outputs["Geometry"], scatter.inputs["Mesh"])
link(scatter.outputs["Points"], points.inputs["Points"])
link(points.outputs["Mesh"], sink.inputs["Geometry"])


def read(space, extent, expected):
    info.transform_space = space
    bpy.context.view_layer.update()
    graph = bpy.context.evaluated_depsgraph_get()
    evaluated = reader.evaluated_get(graph)
    coords = [tuple(v.co) for v in evaluated.data.vertices]
    print(space, len(coords), tuple(round(max(abs(v[i]) for v in coords), 3) for i in (0, 1)))
    assert len(coords) == expected
    for j, bound in enumerate(extent):
        assert 0.94 * bound < max(abs(v[j]) for v in coords) <= bound + 1e-6
    return coords


initial = read("ORIGINAL", (1, 1), 256)
source.scale = (2, 3, 1)
assert read("ORIGINAL", (1, 1), 256) == initial
wide = read("RELATIVE", (2, 3), 1536)
reader.scale = (2, 3, 1)
assert read("RELATIVE", (1, 1), 256) == initial
reader.scale = source.scale = (1, 1, 1)
for vertex in source.data.vertices:
    vertex.co.x *= 2
    vertex.co.y *= 3
source.data.update()
assert read("ORIGINAL", (2, 3), 1536) == wide
assert read("RELATIVE", (2, 3), 1536) == wide
print("PASS: distribution follows the area delivered to the node in reader space")
