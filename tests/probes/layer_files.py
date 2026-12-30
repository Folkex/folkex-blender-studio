# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check the produced file grid, layer identities and alpha with a tiny animation."""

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
scene.frame_start = 7
scene.frame_end = 8
colors = {"Zulu": (1, 0, 0), "Alpha": (0, 1, 0), "Delta": (0, 0, 1), "Beta": (1, 1, 0)}
comp = bpy.data.node_groups.new("Channels", "CompositorNodeTree")
scene.compositing_node_group = comp
comp.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
out_image = comp.nodes.new("NodeGroupOutput")
scene.view_layers[0].name = "Zulu"
for name, color in colors.items():
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    copy = card.copy()
    copy.data = card.data.copy()
    copy.data.materials.clear()
    col.objects.link(copy)
    material = mat.copy()
    copy.data.materials.append(material)
    nt = material.node_tree
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    for frame in (7, 8):
        em.inputs["Strength"].default_value = (frame - 6) / 2
        em.inputs["Strength"].keyframe_insert(data_path="default_value", frame=frame)
    nt.links.new(em.outputs[0], nt.nodes.get(out.name).inputs[0])
    if name != "Zulu":
        scene.view_layers.new(name)
bpy.data.objects.remove(card, do_unlink=True)
for layer in scene.view_layers:
    for child in layer.layer_collection.children:
        child.exclude = child.name != layer.name
    assert [c.name for c in layer.layer_collection.children if not c.exclude] == [layer.name]


def capture(temp, single):
    scene.render.use_single_layer = single
    print("Single layer flag", single, bpy.context.view_layer.name)
    root = Path(temp)
    scene.render.filepath = str(root / "Zulu" / "Zulu_")
    for name in colors:
        r = comp.nodes.new("CompositorNodeRLayers")
        r.layer = name
        if name == "Zulu":
            comp.links.new(r.outputs["Image"], out_image.inputs[0])
        else:
            f = comp.nodes.new("CompositorNodeOutputFile")
            f.directory = str(root / name)
            f.file_name = ""
            f.format.media_type = "IMAGE"
            f.format.file_format = "OPEN_EXR"
            f.format.color_mode = "RGBA"
            f.format.color_depth = "32"
            f.file_output_items.new("RGBA", name + "_")
            comp.links.new(r.outputs["Image"], f.inputs[0])
    assert bpy.ops.render.render(animation=True) == {"FINISHED"}
    found = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    print("Produced", sorted(found), flush=True)
    expected = {f"{name}/{name}_{frame:04d}.exr" for name in colors for frame in (7, 8)}
    assert found == expected, found
    for name, color in colors.items():
        for frame in (7, 8):
            image = bpy.data.images.load(
                str(root / name / f"{name}_{frame:04d}.exr"), check_existing=False
            )
            i = 4 * (10 * 20 + 10)
            center = tuple(image.pixels[i : i + 4])
            corner = tuple(image.pixels[:4])
            print(name, frame, center, corner, flush=True)
            assert (
                max(abs(u - v) for u, v in zip(center, (*(x * (frame - 6) / 2 for x in color), 1)))
                < 1.0e-5
            )
            assert max(map(abs, corner)) < 1.0e-5
            bpy.data.images.remove(image)
    for node in list(comp.nodes):
        if node.type in {"R_LAYERS", "OUTPUT_FILE"}:
            comp.nodes.remove(node)


for single in (False, True):
    with TemporaryDirectory(dir=Path.cwd()) as temp:
        capture(temp, single)
print("PASS: four routed layers wrote separate frame pairs with verified color and alpha")
