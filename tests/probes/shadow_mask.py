# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a baked lighting mask against a dark exterior and a sealed interior."""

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
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 8
scene.cycles.seed = 42
scene.cycles.use_adaptive_sampling = False
scene.cycles.use_denoising = False
world = bpy.data.worlds.new("Even lighting")
scene.world = world
world.use_nodes = True
world.node_tree.nodes.get("Background").inputs["Strength"].default_value = 10
bpy.ops.mesh.primitive_cube_add(size=2)
box = bpy.context.object
bpy.ops.mesh.primitive_plane_add(size=0.4)
inner = bpy.context.object
box.select_set(True)
bpy.context.view_layer.objects.active = box
assert bpy.ops.object.join() == {"FINISHED"}
mesh = box.data
assert len(mesh.polygons) == 7
for name, value in [("Light", 1), ("Dark", 0)]:
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    graph = mat.node_tree
    diffuse = graph.nodes.new("ShaderNodeBsdfDiffuse")
    diffuse.inputs["Color"].default_value = (value, value, value, 1)
    graph.links.new(diffuse.outputs[0], graph.nodes.get("Material Output").inputs[0])
    mesh.materials.append(mat)
dark = next(p.index for p in mesh.polygons if p.center.z > 0.9)
inside = next(p.index for p in mesh.polygons if p.center.length < 0.1)
mesh.polygons[dark].material_index = 1
colors = mesh.color_attributes.new(name="Incident", type="BYTE_COLOR", domain="CORNER")
mesh.color_attributes.active_color = colors
assert bpy.ops.object.bake(type="COMBINED", target="VERTEX_COLORS", use_clear=True) == {"FINISHED"}


def red(i):
    return [colors.data[j].color[0] for j in mesh.polygons[i].loop_indices]


print("Red per corner", [(i, red(i)) for i in range(7)])
assert max(red(inside) + red(dark)) == 0
assert all(min(red(i)) > 0.01 for i in range(7) if i not in [inside, dark])
tree = bpy.data.node_groups.new("Inspect candidates", "GeometryNodeTree")
for direction in ["INPUT", "OUTPUT"]:
    tree.interface.new_socket(name="Geometry", in_out=direction, socket_type="NodeSocketGeometry")
add = tree.nodes.new
link = tree.links.new
src = add("NodeGroupInput")
out = add("NodeGroupOutput")
read = add("GeometryNodeInputNamedAttribute")
read.data_type = "FLOAT_COLOR"
compare = add("FunctionNodeCompare")
compare.data_type = "RGBA"
compare.operation = "EQUAL"
compare.inputs["Epsilon"].default_value = 0.001
sockets = [i for i in compare.inputs if i.enabled and i.type == "RGBA"]
assert len(sockets) == 2
link(read.outputs["Attribute"], sockets[0])
sockets[1].default_value = (0, 0, 0, 1)
guard = add("FunctionNodeBooleanMath")
guard.operation = "AND"
link(read.outputs["Exists"], guard.inputs[0])
link(compare.outputs[0], guard.inputs[1])
store = add("GeometryNodeStoreNamedAttribute")
store.domain = "FACE"
store.data_type = "BOOLEAN"
store.inputs["Name"].default_value = "Inspect"
link(src.outputs["Geometry"], store.inputs["Geometry"])
link(guard.outputs[0], store.inputs["Value"])
link(store.outputs["Geometry"], out.inputs["Geometry"])
box.modifiers.new("Flag for review", "NODES").node_group = tree


def marked(layer):
    read.inputs["Name"].default_value = layer
    bpy.context.view_layer.update()
    geo = box.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    assert len(geo.polygons) == 7
    indices = [i for i, x in enumerate(geo.attributes["Inspect"].data) if x.value]
    print(layer, indices)
    return set(indices)


assert marked("Incident") == {dark, inside}
assert not marked("incident")
print("PASS: a black bake flags both an exterior and an interior face")
