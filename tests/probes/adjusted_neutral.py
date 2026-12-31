# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Separate the contribution of a permanent adjustment from an expression snapshot."""

import bpy
from mathutils import Vector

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
ctx = bpy.context
me = bpy.data.meshes.new("Panel")
me.from_pydata([(-1, 0, 0), (0, 0, 0), (1, 0, 0), (0, 0, 1)], [], [(0, 1, 3), (1, 2, 3)])
me.update()
ob = bpy.data.objects.new("Correction study", me)
ctx.collection.objects.link(ob)
basis = ob.shape_key_add(name="Basis")


def offset(name, idx, delta, value):
    key = ob.shape_key_add(name=name, from_mix=False)
    for i in idx:
        key.data[i].co += Vector(delta)
    key.value = value
    return key


rest = offset("Rest adjustment", [0, 1, 2], (0, 0.2, 0), 0.6)
lift = offset("Corner lift", [0, 2], (0, 0, 0.3), 0.8)
partial = ob.vertex_groups.new(name="Reduced response")
partial.add([2], 0.5, "REPLACE")
partial.add([0], 1.0, "REPLACE")
lift.vertex_group = partial.name
hidden = offset("Inactive", [3], (0, 0, 1), 1)
hidden.mute = True


def sample():
    ctx.view_layer.update()
    live = ob.evaluated_get(ctx.evaluated_depsgraph_get())
    return [v.co.copy() for v in live.data.vertices]


def error(a, b):
    return max((v - w).length for v, w in zip(a, b, strict=True))


wanted = sample()
assert abs(wanted[0].z - 0.24) < 1e-6
assert abs(wanted[2].z - 0.12) < 1e-6 and wanted[3].z == 1
capture = ob.shape_key_add(name="Combined", from_mix=True)
print("Snapshot and inputs", capture.value, rest.value, lift.value, hidden.mute)
assert capture.relative_key == basis and hidden.mute and abs(rest.value - 0.6) < 1e-6
assert abs(lift.value - 0.8) < 1e-6
capture.value = 0
assert error([v.co.copy() for v in capture.data], wanted) < 1e-6
lift.value = 0
capture.value = 1
twice = sample()
assert abs(error(wanted, twice) - 0.12) < 1e-6
rest.value = 0
assert error(wanted, sample()) < 1e-6
capture.value = 0.5
half = sample()
assert abs(half[0].y - 0.06) < 1e-6
capture.value = 0
rest.value = 0.6
lift.value = 0.4
correct = sample()
assert abs(error(correct, half) - 0.06) < 1e-6
capture.value = 0
lift.value = 0
# Sample the original inputs before creating a second copy of the rest adjustment.
targets = {}
for amount in (0, 0.25, 0.5, 0.75, 1):
    lift.value = amount * 0.8
    targets[amount] = sample()
    assert abs(targets[amount][0].y - 0.12) < 1e-6
    assert abs(targets[amount][0].z - 0.24 * amount) < 1e-6
    assert abs(targets[amount][2].z - 0.12 * amount) < 1e-6
lift.value = 0
reference = ob.shape_key_add(name="Adjusted rest", from_mix=True)
print("Reference initial weight", reference.value)
capture.relative_key = reference
# An active reference adds a second static adjustment even at neutral.
reference.value = 1
assert abs(sample()[0].y - 0.24) < 1e-6
reference.value = 0
for amount, target in targets.items():
    capture.value = amount
    clean = sample()
    print("Weight", amount, "rest Y", clean[0].y, "error", error(clean, target))
    assert abs(clean[0].y - 0.12) < 1e-6
    assert error(clean, target) < 1e-6
assert error(clean, wanted) < 1e-6
print("PASS: facial mix and adjusted neutral")
