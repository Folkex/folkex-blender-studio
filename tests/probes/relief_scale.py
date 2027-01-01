# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure world-space changes after applying object scale with a live relief."""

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


def setup(name, freq):
    tex = bpy.data.textures.new(name, type="IMAGE")
    h = tex.image = bpy.data.images.new(name, 256, 256, float_buffer=True)
    h.colorspace_settings.name = "Non-Color"
    y, x = np.mgrid[0:256, 0:256]
    signal = (
        0.5
        + 0.18 * np.sin(freq * 2 * np.pi * (x + 0.5) / 256)
        + 0.12 * np.cos(2 * np.pi * (y + 0.5) / 256)
    )
    v = np.ones((256, 256, 4), dtype="f")
    v[:, :, :3] = signal[..., None]
    h.pixels.foreach_set(v.ravel())
    h.update()
    tex.extension = "REPEAT"
    return tex


t1 = setup("Single", 1)


def xyz(o):
    bpy.context.view_layer.update()
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    p = np.empty((len(e.vertices), 3), dtype="f")
    e.vertices.foreach_get("co", p.ravel())
    return p


def world(a):
    p = xyz(a)
    m = np.array(a.matrix_world)
    return p @ m[:3, :3].T + m[:3, 3]


def run(mapping, curved, scale, bake=False):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=100, y_subdivisions=100, size=10)
    o = bpy.context.object
    if curved:
        for v in o.data.vertices:
            v.co.z = 0.08 * v.co.x**2 - 0.03 * v.co.y**2
        o.data.update()
    d = o.modifiers.new("Relief", "DISPLACE")
    d.texture = t1
    d.texture_coords = mapping
    d.uv_layer = o.data.uv_layers.active.name
    d.direction = "NORMAL"
    d.strength = 1
    d.mid_level = 0.5
    o.scale = scale
    o.rotation_euler = (1.48, 0.02, 0.03)
    before = world(o)
    if bake:
        assert bpy.ops.object.modifier_apply(modifier=d.name) == {"FINISHED"}
    assert bpy.ops.object.transform_apply(location=False, rotation=False, scale=True) == {
        "FINISHED"
    }
    after = world(o)
    if not bake:
        d.strength = scale[2]
    corrected = world(o)
    axis = np.array(o.rotation_euler.to_matrix())[:, 2]

    def error(p):
        return float(np.linalg.norm(p - before, axis=1).max())

    def span(p):
        return float(np.ptp(p @ axis))

    result = dict(
        mapping=mapping,
        curved=curved,
        scale=scale,
        bake=bake,
        span=list(map(span, (before, after, corrected))),
        error=error(after),
        corrected=error(corrected),
    )
    if not bake:
        d.strength = 0
        rest = world(o)
        a, b = (before - rest).ravel(), (after - rest).ravel()
        g = (b @ a) / (b @ b)
        result.update(bestGain=float(g), bestResidual=error(rest + g * (after - rest)))
    print(result)
    if bake or (mapping == "UV" and len(set(scale)) == 1):
        assert result["corrected"] < 1e-5
    else:
        assert result["bestResidual"] > 0.01
    return result


tests = [
    run("UV", False, (0.4,) * 3),
    run("UV", True, (0.4,) * 3),
    run("LOCAL", False, (0.4,) * 3),
    run("UV", True, (0.3, 0.7, 0.4)),
    run("UV", True, (0.3, 0.7, 0.4), True),
]
assert abs(tests[0]["span"][1] / tests[0]["span"][0] - 2.5) < 1e-5

print("PASS: one gain cannot repair the curved nonuniform case")
