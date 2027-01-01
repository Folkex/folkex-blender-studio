# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Color-code known distances to test where selected-to-active rays begin and end."""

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
s.cycles.samples = 1
s.cycles.use_denoising = False


def tile(x, z, color):
    bpy.ops.mesh.primitive_plane_add(size=0.45, location=(x, 0, z))
    o = bpy.context.object
    m = bpy.data.materials.new("Signal")
    o.data.materials.append(m)
    m.use_nodes = True
    t = m.node_tree
    t.nodes.clear()
    src = t.nodes.new("ShaderNodeEmission")
    src.inputs["Color"].default_value = (*color, 1)
    t.links.new(src.outputs[0], t.nodes.new("ShaderNodeOutputMaterial").inputs[0])
    return o


sources = [
    tile(-0.625, 0.8, (1, 0, 0)),
    tile(-0.625, 0.3, (0, 1, 0)),
    tile(0, 0.3, (0, 1, 0)),
    tile(0.625, -0.2, (0, 0, 1)),
]
bpy.ops.mesh.primitive_grid_add(x_subdivisions=8, y_subdivisions=2, size=2)
lo = bpy.context.object
cage = lo.copy()
cage.data = lo.data.copy()
bpy.context.collection.objects.link(cage)
cage.hide_render = True
cage.hide_set(True)
m = bpy.data.materials.new("Receiver")
m.use_nodes = True
lo.data.materials.append(m)
n = m.node_tree.nodes
dest = n.new("ShaderNodeTexImage")
dest.image = bpy.data.images.new("Buffer", 128, 128, alpha=True, float_buffer=True)
dest.image.colorspace_settings.name = "Non-Color"
dest.select = True
n.active = dest
bpy.ops.object.select_all(action="DESELECT")
for o in sources + [lo]:
    o.select_set(True)
bpy.context.view_layer.objects.active = lo
rows = []
for start, limit, kind in [
    (1, 0.15, None),
    (1, 0.35, None),
    (1, 0.85, None),
    (1, 1.0, None),
    (1, 1.25, None),
    (1, 0, None),
    (0.6, 0.5, None),
    (0.6, 0, None),
    (0, 0, None),
    (0.0, 0.35, "flat"),
    (0.45, 0.85, "flat"),
    (0.45, 0, "flat"),
    (0.45, 0, "dip"),
    (0.05, 0, "dip"),
]:
    if kind:
        for v in cage.data.vertices:
            v.co.z = 0.1 if kind == "dip" and abs(v.co.x) < 0.4 else 1.0
        cage.data.update()
    bpy.context.view_layer.update()
    assert bpy.ops.object.bake(
        type="EMIT",
        use_selected_to_active=True,
        use_cage=bool(kind),
        cage_object=cage.name if kind else "",
        cage_extrusion=start,
        max_ray_distance=limit,
        margin=0,
        use_clear=True,
    ) == {"FINISHED"}
    a = np.empty((128, 128, 4), "f")
    dest.image.pixels.foreach_get(a.ravel())
    result = ""
    for x in [24, 64, 104]:
        sample = a[62:66, x - 2 : x + 2, :3]
        assert np.max(np.ptp(sample, axis=(0, 1))) < 0.001
        pixel = sample[0, 0]
        result += "-" if pixel.max() < 0.001 else "RGB"[int(pixel.argmax())]
    rows.append(dict(offset=start, limit=limit, shell=kind, hits=result))
    print(rows[-1], flush=True)

assert [r["hits"] for r in rows] == [
    "---",
    "R--",
    "RG-",
    "RG-",
    "RGB",
    "RGB",
    "GG-",
    "GGB",
    "--B",
    "R--",
    "RG-",
    "RGB",
    "R-B",
    "R-B",
]
print("PASS: the local cage controls which surface is reached")
