# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure the transparent depth budget separately from ordinary and refractive bounces."""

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
scene.cycles.use_denoising = False
scene.cycles.samples = 2
scene.render.resolution_x = 96
scene.render.resolution_y = 16
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "OPEN_EXR"
scene.render.image_settings.color_depth = "32"
scene.render.image_settings.color_mode = "RGBA"
scene.render.film_transparent = False
bpy.ops.object.camera_add(location=(0, 0, 6))
camera = scene.camera = bpy.context.object
camera.data.type = "ORTHO"
camera.data.ortho_scale = 12
target = (0.25, 0.5, 0.75, 1.0)


def material(kind, color):
    mat = bpy.data.materials.new(kind)
    if mat.node_tree is None:
        mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    source = tree.nodes.new(kind)
    source.inputs["Color"].default_value = color
    tree.links.new(source.outputs[0], tree.nodes.new("ShaderNodeOutputMaterial").inputs["Surface"])
    return mat


bpy.ops.mesh.primitive_plane_add(size=14)
bpy.context.object.data.materials.append(material("ShaderNodeEmission", target))
clear = material("ShaderNodeBsdfTransparent", (1.0, 1.0, 1.0, 1.0))
counts = [0, 1, 2, 3, 4, 9]
scene.cycles.min_transparent_bounces = 0
for i, count in enumerate(counts):
    for layer in range(count):
        bpy.ops.mesh.primitive_plane_add(size=1.6, location=(2 * i - 5, 0, 0.25 * (layer + 1)))
        bpy.context.object.data.materials.append(clear)
with TemporaryDirectory() as folder:
    for limit in (0, 1, 2, 3, 4, 7, 8, 9, 12):
        for total in (2, 16):
            scene.cycles.max_bounces = total
            scene.cycles.transmission_bounces = total
            scene.cycles.transparent_max_bounces = limit
            path = Path(folder) / ("cards_%s_%s.exr" % (limit, total))
            bpy.ops.render.render()
            bpy.data.images["Render Result"].save_render(str(path), scene=scene)
            image = bpy.data.images.load(str(path), check_existing=False)
            measured = []
            for i, count in enumerate(counts):
                index = 4 * (8 * 96 + 8 + 16 * i)
                rgba = list(image.pixels[index : index + 4])
                measured.append(rgba)
            bpy.data.images.remove(image)
            print(
                "Transparent depth",
                limit,
                "regular and transmission",
                total,
                "green channel",
                [round(v[1], 4) for v in measured],
            )
            assert scene.cycles.transparent_max_bounces == limit
            for count, rgba in zip(counts, measured):
                # This build passes one completely clear sheet even with the maximum at zero.
                expected = target if count <= max(1, limit) else (0.0, 0.0, 0.0, 1.0)
                assert max(abs(u - v) for u, v in zip(rgba, expected)) < 1e-5, (
                    limit,
                    total,
                    count,
                    rgba,
                    expected,
                )
print("PASS: transparent surfaces consumed their own depth budget")
