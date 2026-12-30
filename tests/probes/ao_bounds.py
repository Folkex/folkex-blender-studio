# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Can a separate volume boundary contaminate a material AO mask?"""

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


ao = new("ShaderNodeAmbientOcclusion")
ao.samples = 16
mat.cycles.emission_sampling = "NONE"
scene.cycles.samples = 16
scene.cycles.use_adaptive_sampling = False
scene.cycles.seed = 42
em = new("ShaderNodeEmission")
rgb = new("ShaderNodeCombineXYZ")
link(ao.outputs["AO"], rgb.inputs[0])
link(ao.outputs["Color"], rgb.inputs[1])
rgb.inputs[2].default_value = 1.0
link(rgb.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs["Surface"])
bpy.ops.mesh.primitive_cube_add(size=2.4)
box = bpy.context.object
shell = bpy.data.materials.new("Bounds")
if shell.node_tree is None:
    shell.use_nodes = True
box.data.materials.append(shell)
nodes = shell.node_tree.nodes
nodes.clear()
wire = shell.node_tree.links.new
target = nodes.new("ShaderNodeOutputMaterial")
volume = nodes.new("ShaderNodeVolumeAbsorption")
volume.inputs["Color"].default_value = (0.0, 0.0, 0.0, 1.0)
invisible = nodes.new("ShaderNodeBsdfTransparent")
with TemporaryDirectory() as folder:
    for kind in ("clear", "empty volume", "thin volume", "transparent"):
        box.hide_render = kind == "clear"
        for lk in list(shell.node_tree.links):
            shell.node_tree.links.remove(lk)
        if kind == "transparent":
            wire(invisible.outputs[0], target.inputs["Surface"])
        else:
            volume.inputs["Density"].default_value = 0.01 if kind == "thin volume" else 0.0
            wire(volume.outputs[0], target.inputs["Volume"])
        for distance in (0.25, 4.0):
            ao.inputs["Distance"].default_value = distance
            for local in (False, True):
                ao.only_local = local
                points = probe((8, 8), (10, 10), (12, 12))
                print(
                    "coverage",
                    kind,
                    distance,
                    local,
                    [round(p, 5) for p in points[1]],
                    [round(p[0], 5) for p in points],
                    flush=True,
                )
                for r, g, b, alpha in points:
                    assert abs(alpha - 1.0) < 1.0e-5 and abs(r - g) < 1.0e-5
                    if kind == "thin volume":
                        assert 0.98 < b < 0.995, b
                    else:
                        assert abs(b - 1.0) < 1.0e-5, b
                    if kind != "clear" and not local and distance == 4.0:
                        assert abs(r / b) < 1.0e-5
                    else:
                        assert 0.9 < r / b <= 1.00001
print("PASS: local AO ignored a separate enclosing boundary while absorption remained")
