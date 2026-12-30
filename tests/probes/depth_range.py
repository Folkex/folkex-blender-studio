# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a fixed depth against a changing visible range across two frames."""

from pathlib import Path
from tempfile import TemporaryDirectory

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
scene.cycles.samples = 1
scene.cycles.use_denoising = False
scene.render.resolution_x = scene.render.resolution_y = 20
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = True
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 3
bpy.ops.mesh.primitive_plane_add(size=2, calc_uvs=True)
card = bpy.context.object
mat = bpy.data.materials.new("Calibration")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
out = new("ShaderNodeOutputMaterial")


def probe(*points):
    path = Path(folder) / "linear.exr"
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    values = []
    for x, y in points:
        i = 4 * (20 * y + x)
        values.append(tuple(image.pixels[i : i + 4]))
    bpy.data.images.remove(image)
    return values


bpy.data.objects.remove(card, do_unlink=True)
scene.view_layers[0].use_pass_z = True
cam.data.ortho_scale = 3.0
for x, height in ((-1, 4), (0, 1), (1, -2)):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x, 0, height))
    plane = bpy.context.object
    plane.scale.y = 4
    if x == 1:
        for frame, z in [(1, -2), (2, -8)]:
            plane.location.z = z
            plane.keyframe_insert(data_path="location", frame=frame)
comp = bpy.data.node_groups.new("Depth monitors", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
new = comp.nodes.new
wire = comp.links.new
output = new("NodeGroupOutput")
r = new("CompositorNodeRLayers")
norm = new("CompositorNodeNormalize")
wire(r.outputs["Depth"], norm.inputs[0])
sub = new("ShaderNodeMath")
sub.operation = "SUBTRACT"
wire(r.outputs["Depth"], sub.inputs[0])
sub.inputs[1].default_value = 2.0
div = new("ShaderNodeMath")
div.operation = "DIVIDE"
wire(sub.outputs[0], div.inputs[0])
div.inputs[1].default_value = 12.0
join = new("ShaderNodeCombineXYZ")
for i, socket in enumerate((r.outputs["Depth"], norm.outputs[0], div.outputs[0])):
    wire(socket, join.inputs[i])
wire(join.outputs[0], output.inputs[0])
with TemporaryDirectory() as folder:
    for frame, far in ((1, 8), (2, 14)):
        scene.frame_set(frame)
        result = probe((3, 9), (10, 9), (16, 9))
        print(frame, result, flush=True)
        for (raw, auto, locked, a), depth in zip(result, (2, 5, far)):
            assert abs(raw - depth) < 1e-4
            assert abs(auto - (depth - 2) / (far - 2)) < 1e-4
            assert abs(locked - (depth - 2) / 12) < 1e-4
print("PASS: the same middle depth changed only under per-frame normalization")
