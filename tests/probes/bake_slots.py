# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Audit per-material image destinations with three separately measurable UV regions."""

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
s.cycles.samples = 2
s.cycles.use_denoising = False
s.cycles.use_adaptive_sampling = False


def plane(name, z):
    m = bpy.data.meshes.new(name)
    m.from_pydata(
        [(x, y, z) for x in range(4) for y in (0, 1)],
        [],
        [(x, x + 2, x + 3, x + 1) for x in [0, 2, 4]],
    )
    m.update()
    o = bpy.data.objects.new(name, m)
    s.collection.objects.link(o)
    o.select_set(True)
    u = m.uv_layers.new()
    for i, loop in enumerate(m.loops):
        v = m.vertices[loop.vertex_index].co
        u.data[i].uv = (v.x / 3, v.y)
    for i, p in enumerate(m.polygons):
        a = bpy.data.materials.new(name + str(i))
        a.use_nodes = True
        m.materials.append(a)
        p.material_index = i
        if z:
            t = a.node_tree
            e = t.nodes.new("ShaderNodeEmission")
            e.inputs[0].default_value = (*np.eye(3)[i], 1)
            t.links.new(e.outputs[0], t.nodes["Material Output"].inputs[0])
    return o


src = plane("Source", 0.1)
low = plane("Receiver", 0)
bpy.context.view_layer.objects.active = low


def target(name):
    im = bpy.data.images.new(name, 96, 32, float_buffer=True, alpha=False)
    im.colorspace_settings.name = "Non-Color"
    return im


atlas = target("Common")
other = target("Unintended")


def add(index, im):
    nodes = low.data.materials[index].node_tree.nodes
    n = nodes.new("ShaderNodeTexImage")
    n.image = im
    nodes.active = n
    return n


def read(im):
    a = np.array(im.pixels[:]).reshape(32, 96, 4)
    return np.array([a[6:-6, x + 6 : x + 26, :3].mean((0, 1)) for x in [0, 32, 64]])


def bake():
    bpy.context.view_layer.update()
    res = bpy.ops.object.bake(
        type="EMIT",
        use_selected_to_active=True,
        cage_extrusion=0.15,
        max_ray_distance=0.08,
        use_clear=True,
        margin=0,
    )
    print(res, read(atlas), read(other))
    assert res == {"FINISHED"}
    return [read(atlas).tolist(), read(other).tolist()]


add(0, atlas)
partial = bake()
add(1, atlas)
correct = add(2, atlas)
wrong = add(2, other)
redirect = bake()
low.data.materials[2].node_tree.nodes.active = correct
full = bake()

assert np.allclose(partial[0], np.diag([1, 0, 0]))
assert np.allclose(redirect[0], np.diag([1, 1, 0]))
assert np.allclose(redirect[1], np.diag([0, 0, 1]))
assert np.allclose(full[0], np.eye(3))
print("PASS: a finished operation can miss two target regions")
