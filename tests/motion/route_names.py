# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test independently specified expectations against live custom property writes."""

import bpy

# Expectation supplied independently from the rows being tested.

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

spec = {"Front": "forward_share", "Rear": "aft_share"}
data = bpy.data.armatures.new("Shared")
rigs = [bpy.data.objects.new(name, data) for name in ("First", "Second")]
for rig in rigs:
    bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rigs[0]
rigs[0].select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
data.edit_bones.new("Settings").tail = (0, 1, 0)
bpy.ops.object.mode_set(mode="OBJECT")
controls = [obj.pose.bones["Settings"] for obj in rigs]
initial = {
    (i, k): v
    for i, values in enumerate(((0.125, 0.25), (0.375, 0.5)))
    for k, v in zip(spec.values(), values)
}
for (i, k), v in initial.items():
    controls[i][k] = v


def read():
    bpy.context.view_layer.update()
    return {(i, k): controls[i][k] for i, k in initial}


def exercise(active, rows):
    seen = set()
    errors = set()
    for label, owner, key in rows:
        if label in seen or label not in spec:
            errors.add("label")
            continue
        seen.add(label)
        want = (active, spec[label])
        target = controls[owner]
        path = '["' + key + '"]'
        assert target.path_resolve(path) == initial[owner, key]
        before = read()
        assert before == initial
        for v in (0.625, 0.875, initial[owner, key]):
            target[key] = v
            state = read()
            expect = dict(before)
            if v != initial[owner, key]:
                expect[want] = v
            if state != expect:
                errors.add(label)
        assert read() == initial
    if seen != spec.keys():
        errors.add("missing")
    return errors


count = 0
for i in range(2):
    front = ("Front", i, "forward_share")
    rear = ("Rear", i, "aft_share")
    cases = [
        ([front, rear], set()),
        ([front, ("Rear", i, "forward_share")], {"Rear"}),
        ([("Front", i, "aft_share"), ("Rear", i, "forward_share")], {"Front", "Rear"}),
        ([front, ("Rear", 1 - i, "aft_share")], {"Rear"}),
        ([front], {"missing"}),
        ([front, front, rear], {"label"}),
    ]
    for rows, expected in cases:
        result = exercise(i, rows)
        assert result == expected, (rows, result, expected)
        count += 1
assert read() == initial
print(count, "configurations including two good mappings and ten detected faults")
print("PASS: property routing and instance isolation")
