# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare the depth of an off-axis focus target with actual Cycles edge spread."""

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
scene.cycles.samples = 96
scene.cycles.use_adaptive_sampling = False
scene.cycles.use_denoising = False
scene.render.resolution_x, scene.render.resolution_y = 192, 32
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "32"
scene.render.film_transparent = True
bpy.ops.object.camera_add(location=(0, 0, 0))
cam = scene.camera = bpy.context.object
cam.data.lens = 85
cam.data.sensor_fit = "HORIZONTAL"
cam.data.sensor_width = 36
cam.data.dof.use_dof = True
bpy.ops.object.empty_add(location=(0.40, 0, -0.50))
target = bpy.context.object
bpy.ops.mesh.primitive_plane_add(size=2, calc_uvs=True)
card = bpy.context.object
card.location = (1, 0, -0.5)
mat = bpy.data.materials.new("Calibration")
if mat.node_tree is None:
    mat.use_nodes = True
card.data.materials.append(mat)
tree = mat.node_tree
tree.nodes.clear()
new = tree.nodes.new
link = tree.links.new
out = new("ShaderNodeOutputMaterial")


emission = new("ShaderNodeEmission")
link(emission.outputs[0], out.inputs["Surface"])


def measure(label, focus, stop, scale=1, auto=False):
    cam.scale = (scale,) * 3
    dof = cam.data.dof
    dof.focus_distance = focus
    dof.aperture_fstop = stop
    dof.focus_object = target if auto else None
    bpy.context.view_layer.update()
    local_depth = -(cam.matrix_world.normalized().inverted() @ target.matrix_world.translation).z
    assert abs(local_depth - 0.5) < 1e-6
    path = Path(folder) / "alpha.exr"
    bpy.ops.render.render()
    bpy.data.images["Render Result"].save_render(str(path), scene=scene)
    img = bpy.data.images.load(str(path), check_existing=False)
    alpha = img.pixels[:][3::4]
    bpy.data.images.remove(img)
    row = [sum(alpha[i::192]) / 32 for i in range(192)]
    width = sum(0.1 < value < 0.9 for value in row)
    assert row[0] < 0.01 and row[-1] > 0.99 and abs(sum(row) - 96) < 1
    print("Edge", label, width, round(sum(row), 2), flush=True)
    return width


with TemporaryDirectory() as folder:
    sharp = measure("axial", 0.50, 1.2)
    scaled = measure("scaled", 0.50, 1.2, scale=3)
    tracked = measure("off axis", 0.25, 1.2, scale=3, auto=True)
    radial = measure("radial", target.location.length, 1.2)
    wide = measure("near focus", 0.25, 1.2)
    small = measure("stopped down", 0.25, 6.4)
    assert max(sharp, scaled, tracked) <= 2
    assert radial >= 6 and wide > 4 * small and small >= 5
print("PASS: check axial focus with a rendered edge and a scaled camera")
