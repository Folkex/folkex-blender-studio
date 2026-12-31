# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare spatial contrast with identical global luminance distributions."""

from pathlib import Path
from statistics import median, pvariance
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
scene.render.resolution_x = scene.render.resolution_y = 100
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = True
bpy.ops.object.camera_add(location=(0, 0, 6))
cam = scene.camera = bpy.context.object
cam.data.type = "ORTHO"
cam.data.ortho_scale = 10
bpy.ops.mesh.primitive_plane_add(size=12, calc_uvs=True)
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


scene.render.filter_size = 0.01
background = new("ShaderNodeEmission")
link(background.outputs[0], out.inputs["Surface"])
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.1))
patch = bpy.context.object
ink = mat.copy()
patch.data.materials.append(ink)
spot = ink.node_tree.nodes[background.name]


def read_case(x, width, base, level):
    patch.location.x = x
    patch.scale = (width, width, 1)
    for shader, value in ((background, base), (spot, level)):
        shader.inputs["Color"].default_value = (value, value, value, 1)
    bpy.context.view_layer.update()
    path = Path(folder) / "measure.exr"
    assert bpy.ops.render.render() == {"FINISHED"}
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    image = bpy.data.images.load(str(path), check_existing=False)
    px = tuple(image.pixels)
    bpy.data.images.remove(image)
    assert min(px[3::4]) > 0.999
    grid = [round(z, 5) for z in px[0::4]]
    assert set(grid) == {base, level}
    assert grid.count(level) == (10 * width) ** 2
    ordered = sorted(grid)
    middle = [grid[100 * j + i] for j in range(40, 60) for i in range(40, 60)]
    result = (
        median(grid),
        max(grid) - min(grid),
        ordered[9499] - ordered[499],
        round(pvariance(grid), 8),
        max(middle) - min(middle),
    )
    print(x, width, base, level, result, flush=True)
    return result


with TemporaryDirectory() as folder:
    focus = read_case(0, 1, 0.03125, 0.78125)
    edge = read_case(3, 1, 0.03125, 0.78125)
    inverse = read_case(0, 1, 0.78125, 0.03125)
    large = read_case(0, 5, 0.03125, 0.78125)
    soft = read_case(0, 1, 0.03125, 0.0625)
    assert focus[:4] == edge[:4] and focus[4] == 0.75 and edge[4] == 0
    assert focus[2] == 0 and focus[1] == inverse[1] == large[1] == 0.75
    assert inverse[0] > focus[0] and inverse[3] == focus[3]
    assert large[3] > focus[3] and soft[1] == 0.03125
print("PASS: read subject contrast alongside tonal range and dominant value")
