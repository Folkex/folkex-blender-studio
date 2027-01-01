# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Isolate unselected ambient occluders in a selected-to-active bake."""

import bpy
import numpy as np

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
s = bpy.context.scene
s.render.engine = "CYCLES"
s.cycles.device = "CPU"
s.cycles.use_denoising = False
s.cycles.use_adaptive_sampling = False
s.cycles.seed = 19
bpy.ops.mesh.primitive_plane_add(size=2)
o = bpy.context.object
m = bpy.data.materials.new("Test")
m.use_nodes = True
o.data.materials.append(m)
n = m.node_tree.nodes
link = m.node_tree.links.new
n.clear()
s.cycles.samples = 64
out = n.new("ShaderNodeOutputMaterial")

bpy.ops.mesh.primitive_plane_add(size=2.2, location=(0, 0, 0.1))
high = bpy.context.object
high.data.materials.append(bpy.data.materials.new("Source"))
bpy.ops.mesh.primitive_circle_add(vertices=128, radius=0.5, location=(0, 0, 0.2), fill_type="NGON")
disk = bpy.context.object
disk.select_set(False)
bpy.context.view_layer.objects.active = o
o.select_set(True)
high.select_set(True)
dest = n.new("ShaderNodeTexImage")
n.active = dest


def sample(render, viewport):
    disk.hide_render = not render
    disk.hide_set(not viewport)
    img = bpy.data.images.new("Target", 32, 32, float_buffer=True, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    dest.image = img
    bpy.context.view_layer.update()
    assert set(bpy.context.selected_objects) == {high, o}
    assert bpy.ops.object.bake(
        type="AO",
        use_selected_to_active=True,
        cage_extrusion=0.15,
        max_ray_distance=0.07,
        use_clear=True,
        margin=0,
    ) == {"FINISHED"}
    p = np.empty((32, 32, 4), "f")
    img.pixels.foreach_get(p.ravel())
    dest.image = None
    bpy.data.images.remove(img)
    return [float(p[14:18, 14:18, 0].mean()), float(p[:3, :3, 0].mean())]


rows = [sample(a, b) for a in [True, False] for b in [True, False]]
print(rows)

assert (
    rows[0] == rows[1]
    and rows[2] == rows[3]
    and rows[0][0] < 0.1
    and rows[2][0] > 0.99
    and rows[0][1] > 0.9
)
print("PASS: an unselected renderable object still occludes the bake")
