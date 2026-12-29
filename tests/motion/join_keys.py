# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Probe shape-key data, masks, driver ownership and evaluated positions after a mesh join."""

from math import isclose

import bpy

if (
    not __debug__
    or not bpy.app.background
    or bpy.data.filepath
    or bpy.app.online_access
    or bpy.context.preferences.filepaths.use_scripts_auto_execute
):
    raise RuntimeError(
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )


def quad(name, x):
    data = bpy.data.meshes.new(name)
    data.from_pydata([(x, 0, 0), (x + 1, 0, 0), (x + 1, 1, 0), (x, 1, 0)], [], [(0, 1, 2, 3)])
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    return obj


def probe(active_keyed):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    handle = bpy.data.objects.new("Slide", None)
    bpy.context.collection.objects.link(handle)
    handle["amount"] = 0.0
    plain = quad("Base", 0)
    keyed = quad("Tab", 3)
    group = keyed.vertex_groups.new(name="Pair")
    group.add([0, 1], 1.0, "REPLACE")
    keyed.shape_key_add(name="Basis")
    k = keyed.shape_key_add(name="Raise")
    for pt in k.data:
        pt.co.z += 2
    k.vertex_group = group.name
    d = k.driver_add("value").driver
    var = d.variables.new()
    var.name = "slide"
    var.type = "SINGLE_PROP"
    var.targets[0].id = handle
    var.targets[0].data_path = '["amount"]'
    d.expression = "slide"

    def check(o, amount):
        handle["amount"] = amount
        handle.update_tag()
        bpy.context.view_layer.update()
        pts = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.vertices
        changed = [v.co.z for v in pts if v.co.x > 2 and v.co.y == 0]
        assert len(changed) == 2 and isclose(changed[0], changed[1], abs_tol=1e-6)
        assert all(abs(v.co.z) < 1e-6 for v in pts if v.co.x <= 2 or v.co.y > 0)
        return round(changed[0], 6)

    levels = (0.0, 0.25, 1.0, 0.0)
    before = [check(keyed, v) for v in levels]
    assert before == [0.0, 0.5, 2.0, 0.0]
    active = keyed if active_keyed else plain
    for obj in (keyed, plain):
        obj.select_set(True)
    bpy.context.view_layer.objects.active = active
    assert bpy.ops.object.join() == {"FINISHED"}
    keys = active.data.shape_keys
    shape = keys.key_blocks["Raise"]
    assert shape.vertex_group == "Pair" and len(shape.data) == 8
    assert sorted(round(v.co.z, 5) for v in shape.data) == [0.0] * 4 + [2.0] * 4
    count = len(keys.animation_data.drivers) if keys.animation_data else 0
    after = [check(active, v) for v in levels]
    print(
        "Keyed object active",
        active_keyed,
        "before",
        before,
        "after",
        after,
        "drivers",
        count,
        flush=True,
    )
    assert count == int(active_keyed)
    assert after == (before if active_keyed else [0.0] * 4)
    if not active_keyed:
        shape.value = 0.75
        assert check(active, 0.0) == 1.5


for state in (False, True):
    probe(state)
print("PASS: shape key ownership across joins")
