# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure whether a nearest-surface query can still reach a buried wall."""

import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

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
scene = bpy.context.scene
blocks = bpy.data.collections.new("Parts")
scene.collection.children.link(blocks)
for i, position in enumerate([(0, 0, 0), (1.2, 0.4, 0.2)]):
    mesh = bpy.data.meshes.new(f"Part {i}")
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bm.to_mesh(mesh)
    bm.free()
    part = bpy.data.objects.new(mesh.name, mesh)
    blocks.objects.link(part)
    part.location = position
sample = Vector((0.95, 0, 0))


def evaluate(separate, fuse):
    host = bpy.data.objects.new("Surface", bpy.data.meshes.new("Empty"))
    scene.collection.objects.link(host)
    g = bpy.data.node_groups.new("Combine", "GeometryNodeTree")
    g.interface.new_socket(name="Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")
    out = g.nodes.new("NodeGroupOutput")
    info = g.nodes.new("GeometryNodeCollectionInfo")
    info.inputs["Collection"].default_value = blocks
    info.inputs["Separate Children"].default_value = separate
    info.inputs["Reset Children"].default_value = False
    if fuse:
        node = g.nodes.new("GeometryNodeMeshBoolean")
        node.operation = "UNION"
        node.solver = "EXACT"
        node.inputs["Self Intersection"].default_value = True
        target = next(s for s in node.inputs if s.is_multi_input and s.enabled)
    else:
        node = g.nodes.new("GeometryNodeRealizeInstances")
        target = node.inputs["Geometry"]
    g.links.new(info.outputs["Instances"], target)
    g.links.new(node.outputs[0], out.inputs["Geometry"])
    host.modifiers.new("Combine", "NODES").node_group = g
    dg = bpy.context.evaluated_depsgraph_get()
    bm = bmesh.new()
    bm.from_mesh(host.evaluated_get(dg).data)
    try:
        if fuse and not separate:
            print("Whole collection direct to Union, mesh faces", len(bm.faces))
            if bpy.app.version[:3] == (5, 3, 0):
                assert len(bm.faces) == 0
            return None
        assert len(bm.faces) > 0 and all(e.is_manifold for e in bm.edges)
        unseen = set(bm.verts)
        islands = 0
        while unseen:
            islands += 1
            stack = [unseen.pop()]
            while stack:
                v = stack.pop()
                for e in v.link_edges:
                    w = e.other_vert(v)
                    if w in unseen:
                        unseen.remove(w)
                        stack.append(w)
        volume = bm.calc_volume(signed=True)
        nearest, _, _, distance = BVHTree.FromBMesh(bm).find_nearest(sample)
        print(
            "Separate",
            separate,
            "Union",
            fuse,
            "islands",
            islands,
            "volume",
            round(volume, 6),
            "nearest",
            list(nearest),
            "distance",
            round(distance, 6),
        )
        return islands, volume, nearest, distance
    finally:
        bm.free()


for separate in (False, True):
    for fuse in (False, True):
        result = evaluate(separate, fuse)
        if fuse and not separate:
            continue
        islands, volume, nearest, distance = result
        expected = Vector((1, -0.6 if fuse else 0, 0))
        assert islands == (1 if fuse else 2)
        assert abs(volume - (16 - 0.8 * 1.6 * 1.8 if fuse else 16)) < 1e-5
        assert (nearest - expected).length < 1e-5 and abs(
            distance - (sample - expected).length
        ) < 1e-5
print("PASS: a union removes the nearer internal wall in the overlapping blocks")
