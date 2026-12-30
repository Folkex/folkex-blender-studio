# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare a deform group, its explicit color copy and an absent shader input."""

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


attr = new("ShaderNodeAttribute")
attr.attribute_type = "GEOMETRY"
em = new("ShaderNodeEmission")
link(attr.outputs["Fac"], em.inputs["Color"])
link(em.outputs["Emission"], out.inputs["Surface"])
group = card.vertex_groups.new(name="Deform")
mesh = card.data
colors = mesh.color_attributes.new(name="Stored", type="FLOAT_COLOR", domain="POINT")
mesh.color_attributes.active_color = colors
columns = ["Deform", "Stored", "Missing"]
rows = []
with TemporaryDirectory() as folder:
    for w in (0.0, 0.25, 0.5, 1.0, 0.125):
        group.add([0, 1, 2, 3], w, "REPLACE")
        if w != 0.125:
            assert bpy.ops.object.mode_set(mode="VERTEX_PAINT") == {"FINISHED"}
            assert bpy.ops.paint.vertex_color_from_weight() == {"FINISHED"}
            assert bpy.ops.object.mode_set(mode="OBJECT") == {"FINISHED"}
        row = []
        for att in columns:
            attr.attribute_name = att
            bpy.context.view_layer.update()
            samples = probe((7, 7), (10, 10), (12, 12))
            assert all(
                abs(p[3] - 1) < 1e-5
                and max(p[:3]) - min(p[:3]) < 1e-5
                and abs(p[0] - samples[0][0]) < 1e-5
                for p in samples
            )
            row.append(samples[0][0])
        rows.append(row)
        print("CHECK", w, row, flush=True)
        assert abs(row[0] - w) < 1e-5
        assert abs(row[1] - (1.0 if w == 0.125 else w)) < 1e-5 and abs(row[2]) < 1e-5
assert len(rows) == 5
print("PASS: named weights followed edits while a color copy stayed fixed")
