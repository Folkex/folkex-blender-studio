# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure an emitted height field after baking, reloading and sampling a support mesh."""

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
scene.cycles.samples = 2
uv = new("ShaderNodeTexCoord")
sep = new("ShaderNodeSeparateXYZ")
link(uv.outputs["UV"], sep.inputs[0])
levels = new("ShaderNodeMath")
levels.operation = "MULTIPLY"
levels.inputs[1].default_value = 4
link(sep.outputs[0], levels.inputs[0])
band = new("ShaderNodeMath")
band.operation = "FLOOR"
link(levels.outputs[0], band.inputs[0])
height = new("ShaderNodeMath")
height.operation = "MULTIPLY_ADD"
height.inputs[1].default_value = 0.5
height.inputs[2].default_value = -0.25
link(band.outputs[0], height.inputs[0])
em = new("ShaderNodeEmission")
link(height.outputs[0], em.inputs["Color"])
link(em.outputs[0], out.inputs["Surface"])
dest = new("ShaderNodeTexImage")
expected = [-0.25, 0.25, 0.75, 1.25]
with TemporaryDirectory() as folder:
    for hdr in (True, False):
        im = bpy.data.images.new("Baked values", width=64, height=16, float_buffer=hdr)
        im.colorspace_settings.name = "Non-Color"
        dest.image = im
        tree.nodes.active = dest
        dest.select = True
        assert bpy.ops.object.bake(type="EMIT", margin=0, use_clear=True) == {"FINISHED"}
        result = expected if hdr else [0, 64 / 255, 191 / 255, 1]

        def values(image):
            return [image.pixels[4 * (y * 64 + x)] for y in (4, 8, 12) for x in (8, 24, 40, 56)]

        measured = values(im)
        print("Float buffer", hdr, measured, flush=True)
        assert max(abs(a - b) for a, b in zip(measured, result * 3)) < 1e-5
        path = Path(folder) / ("heights_%d.exr" % hdr)
        im.save_render(str(path), scene=scene)
        reload = bpy.data.images.load(str(path), check_existing=False)
        reload.colorspace_settings.name = "Non-Color"
        after = values(reload)
        print("After writing full EXR", after, flush=True)
        assert max(abs(a - b) for a, b in zip(measured, after)) < 1e-5
        tex = bpy.data.textures.new("Reopened", type="IMAGE")
        tex.image = reload
        tex.extension = "EXTEND"
        proxy = card.copy()
        proxy.data = card.data.copy()
        proxy.data.materials.clear()
        scene.collection.objects.link(proxy)
        sub = proxy.modifiers.new("Support grid", "SUBSURF")
        sub.subdivision_type = "SIMPLE"
        sub.uv_smooth = "NONE"
        sub.levels = sub.render_levels = 3
        disp = proxy.modifiers.new("Physical support", "DISPLACE")
        disp.texture = tex
        disp.direction = "Z"
        disp.texture_coords = "UV"
        disp.uv_layer = proxy.data.uv_layers.active.name
        disp.mid_level = 0.5
        disp.strength = 2
        dg = bpy.context.evaluated_depsgraph_get()
        dg.update()
        surface = proxy.evaluated_get(dg)
        z = []
        for y in (-0.5, 0, 0.5):
            for x in (-0.75, -0.25, 0.25, 0.75):
                ok, p, normal, face = surface.ray_cast((x, y, 5), (0, 0, -1))
                assert ok
                z.append(p.z)
        print("Sampled Z", z, flush=True)
        assert max(abs(a - (b - 0.5) * 2) for a, b in zip(z, result * 3)) < 1e-5
        bpy.data.objects.remove(proxy, do_unlink=True)
print("PASS: the bake target fixed the elevation range before EXR export")
