# SPDX-FileCopyrightText: 2027 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare scalar, closure roughness and diffuse color on an isolated UV plane."""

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
s.cycles.samples = 8
out = n.new("ShaderNodeOutputMaterial")
a, b = [n.new("ShaderNodeBsdfPrincipled") for _ in range(2)]
mix = n.new("ShaderNodeMixShader")
link(a.outputs[0], mix.inputs[1])
link(b.outputs[0], mix.inputs[2])
emit = n.new("ShaderNodeEmission")
dest = n.new("ShaderNodeTexImage")
n.active = dest
base = (0.22, 0.41, 0.67, 1)
for node in (a, b):
    node.inputs["Base Color"].default_value = base
obs = {}


def measure(key, root, kind="ROUGHNESS"):
    link(root.outputs[0], out.inputs[0])
    img = bpy.data.images.new("Temporary", 32, 32, float_buffer=True, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    dest.image = img
    bpy.context.view_layer.update()
    kw = {"pass_filter": {"COLOR"}} if kind == "DIFFUSE" else {}
    assert bpy.ops.object.bake(
        type=kind, use_selected_to_active=False, use_clear=True, margin=0, **kw
    ) == {"FINISHED"}
    p = np.empty((32, 32, 4), "f")
    img.pixels.foreach_get(p.ravel())
    dest.image = None
    bpy.data.images.remove(img)
    assert np.isfinite(p).all()
    x = p[3:-3, 3:-3, :3].astype(float)
    obs[key] = [x.mean((0, 1)).round(7).tolist(), float(x.std((0, 1)).max())]
    return x


def setp(node, r, spec=0.5, ior=1.5, metal=0):
    for name, val in [
        ("Roughness", r),
        ("Specular IOR Level", spec),
        ("IOR", ior),
        ("Metallic", metal),
    ]:
        node.inputs[name].default_value = val


for r in [0.2, 0.7]:
    for spec, ior, metal in [
        (0, 1.5, 0),
        (0.25, 1.5, 0),
        (0.5, 1.5, 0),
        (1, 1.5, 0),
        (0.5, 1, 0),
        (0.5, 1.5, 1),
    ]:
        setp(a, r, spec, ior, metal)
        measure(f"R {r} {spec} {ior} {metal}", a)
    emit.inputs["Color"].default_value = (r, r, r, 1)
    assert np.allclose(measure(f"emit {r}", emit, "EMIT"), r, atol=1e-5)
for spec in (0, 0.5, 1):
    setp(a, 0.2, spec)
    setp(b, 0.8)
    for f in (0, 0.35, 1):
        mix.inputs[0].default_value = f
        measure(f"mix {spec} {f}", mix)
for metal in (0, 0.5, 1):
    setp(a, 0.35, metal=metal)
    measure(f"base {metal}", a, "DIFFUSE")
emit.inputs["Color"].default_value = base
assert np.allclose(measure("base emit", emit, "EMIT"), base[:3], atol=1e-5)
blend = n.new("ShaderNodeMixRGB")
blend.inputs[0].default_value = 0.35
blend.inputs[1].default_value = (0.2, 0.2, 0.2, 1)
blend.inputs[2].default_value = (0.8, 0.8, 0.8, 1)
link(blend.outputs[0], emit.inputs[0])
n.active = dest
assert np.allclose(measure("mix math", emit, "EMIT"), 0.41, atol=1e-5)


def check(k, t):
    assert np.allclose(obs[k][0], t, atol=1e-5) and obs[k][1] < 1e-5


for r in (0.2, 0.7):
    for spec in [0, 0.25, 0.5, 1]:
        check(f"R {r} {spec} 1.5 0", r if spec else 1)
    check(f"R {r} 0.5 1 0", 1)
    check(f"R {r} 0.5 1.5 1", r)
check("mix 0 0.35", 0.8)
assert 0.33 < obs["mix 0.5 0.35"][0][0] < 0.36
check("base 1", 0)
check("base 0.5", np.array(obs["base 0"][0]) * 0.5)


print("Measured channels", obs)
print("PASS: closure roughness and scalar mixing differ")
