# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check a face control and three independently sculpted attachments."""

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
b = bpy.context


def piece(name, full=False):
    me = bpy.data.meshes.new(name)
    me.from_pydata([(0, 0, 0), (1, 0, 0), (0, 1, 0)], [], [(0, 1, 2)])
    me.update()
    ob = bpy.data.objects.new(name, me)
    b.collection.objects.link(ob)
    ob.shape_key_add(name="Basis")
    key = ob.shape_key_add(name='Drop "A"', from_mix=False)
    for p in key.data:
        p.co.z -= 0.4
    if full:
        key.slider_min = -0.5
        key.slider_max = 1.5
    return ob, key


face, src = piece("Control", True)
followers = [
    piece(n, True if i != 0 else False) for i, n in enumerate(("Standard", "Extended", "Biased"))
]
for i, (o, k) in enumerate(followers):
    f = k.driver_add("value")
    d = f.driver
    d.type = "SCRIPTED"
    var = d.variables.new()
    var.name = "amount"
    var.type = "SINGLE_PROP"
    t = var.targets[0]
    t.id_type = "KEY"
    t.id = face.data.shape_keys
    t.data_path = src.path_from_id("value")
    d.expression = "amount+1" if i == 2 else "amount"


def sample(control):
    src.value = control
    face.data.shape_keys.update_tag()
    b.view_layer.update()
    dg = b.evaluated_depsgraph_get()
    result = []
    for ob, key in [(face, src), *followers]:
        live = ob.evaluated_get(dg)
        val = ob.data.shape_keys.evaluated_get(dg).key_blocks[key.name].value
        z = live.data.vertices[0].co.z
        result.append((round(val, 6), round(z, 6)))
        assert abs(z + 0.4 * val) < 1e-5
    print(control, result)
    return result


for control in (-0.25, 0, 0.5, 1, 1.25, 0):
    a, short, full, biased = sample(control)
    assert a == full and a[0] == control
    assert short[0] == min(max(0, control), 1)
    assert biased[0] == min(control + 1, 1.5)
    assert abs(a[1] - short[1]) == 0 if 0 <= control <= 1 else abs(a[1] - short[1]) > 0.09999
print("PASS: driven key ranges and offsets")
