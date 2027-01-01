# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure normal quantization and coverage of a rotated two-tone grid."""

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
coord = n.new("ShaderNodeTexCoord")
grad = n.new("ShaderNodeTexGradient")
grad.gradient_type = "SPHERICAL"
link(coord.outputs["Object"], grad.inputs[0])
b = n.new("ShaderNodeBump")
link(grad.outputs["Fac"], b.inputs["Height"])
diff = n.new("ShaderNodeBsdfDiffuse")
link(b.outputs[0], diff.inputs["Normal"])
link(diff.outputs[0], n.new("ShaderNodeOutputMaterial").inputs[0])
dest = n.new("ShaderNodeTexImage")
dest.select = True
n.active = dest
res = 192


def bake(kind, samples, floating):
    s.cycles.samples = samples
    img = bpy.data.images.new("Temporary", res, res, float_buffer=floating, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    dest.image = img
    bpy.context.view_layer.update()
    assert bpy.ops.object.bake(
        type=kind,
        pass_filter={"COLOR"},
        normal_space="TANGENT",
        use_selected_to_active=False,
        use_clear=True,
        margin=0,
    ) == {"FINISHED"}
    p = np.empty((res, res, 4), "f")
    img.pixels.foreach_get(p.ravel())
    dest.image = None
    bpy.data.images.remove(img)
    assert np.isfinite(p).all()
    return p[:, :, :3].astype(float)


def unit(x):
    return x / np.linalg.norm(x, axis=-1, keepdims=True)


def angle(x, y):
    return np.degrees(np.arctan2(np.linalg.norm(np.cross(x, y), axis=-1), np.sum(x * y, axis=-1)))


def reflect(a):
    return 2 * a[:, :, 2:] * a - [0, 0, 1]


y, x = ((np.mgrid[:res, :res] + 0.5) / res - 0.5) * 2
radius = np.hypot(x, y)
region = (radius > 0.15) & (radius < 0.85)
rows = []


def stats(v):
    return np.percentile(v[region], [50, 95, 100]).round(6).tolist()


for dist in [0, 0.05, 0.5]:
    b.inputs["Distance"].default_value = dist
    a = unit(2 * bake("NORMAL", 16, False) - 1)
    f = unit(2 * bake("NORMAL", 16, True) - 1)
    statsA = stats(angle(a, f))
    statsR = stats(angle(reflect(a), reflect(f)))
    rows.append(dict(distance=dist, normal=statsA, reflection=statsR))
    print(rows[-1], flush=True)
checker = n.new("ShaderNodeTexChecker")
checker.inputs["Color1"].default_value = (0, 0, 0, 1)
checker.inputs["Color2"].default_value = (1, 1, 1, 1)
checker.inputs["Scale"].default_value = 8
mapping = n.new("ShaderNodeMapping")
link(coord.outputs["UV"], mapping.inputs[0])
link(mapping.outputs[0], checker.inputs[0])
link(checker.outputs["Color"], diff.inputs["Color"])
for cable in list(diff.inputs["Normal"].links):
    m.node_tree.links.remove(cable)
for deg in [0, 30, 45]:
    rad = np.deg2rad(deg)
    mapping.inputs["Rotation"].default_value.z = rad
    reference = np.zeros((res, res))
    for i in range(32):
        for j in range(32):
            u = (x + 1) * 0.5 + ((i + 0.5) / 32 - 0.5) / res
            v = (y + 1) * 0.5 + ((j + 0.5) / 32 - 0.5) / res
            val = np.floor((np.cos(rad) * u - np.sin(rad) * v) * 8) + np.floor(
                (np.sin(rad) * u + np.cos(rad) * v) * 8
            )
            reference += val % 2 / 1024
    for samples in [1, 4, 16, 64]:
        a = bake("DIFFUSE", samples, True)[:, :, 0]
        error = min(np.abs(a - reference).mean(), np.abs(1 - a - reference).mean())
        assert error < 0.1 and np.ptp(a) > 0.995
        row = dict(
            rotation=deg,
            samples=samples,
            intermediate=int(((a > 0.0001) & (a < 0.9999)).sum()),
            mae=round(float(error), 7),
        )
        print(row, flush=True)
        rows.append(row)

assert len(rows) == 15 and rows[-1]["mae"] < rows[-4]["mae"]

assert 0.3 < rows[0]["normal"][0] < 0.33 and 0.6 < rows[0]["reflection"][0] < 0.65
print("PASS: precision and sampling solve different problems")
