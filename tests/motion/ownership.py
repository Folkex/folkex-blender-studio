# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check shared face vertices, material slots and action users after a scratch save."""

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
        "Use tests/run_motion.py in an empty offline background session with assertions enabled."
    )

scene = bpy.context.scene
mesh = bpy.data.meshes.new("Tiles")
mesh.from_pydata([(0, 0, 0), (1, 0, 0), (0, 1, 0), (1, 1, 0)], [], [(0, 1, 2), (2, 1, 3)])
for n in ("First", "Second"):
    mesh.materials.append(bpy.data.materials.new(n))
mesh.polygons[1].material_index = 1
mesh.update()
left, right = [bpy.data.objects.new(name, mesh) for name in ("Left", "Right")]
for ob in (left, right):
    scene.collection.objects.link(ob)
right.material_slots[1].link = "OBJECT"
right.material_slots[1].material = bpy.data.materials.new("Override")


def assignments(a, b):
    assert a.data == b.data
    first, second = a.data.polygons
    assert set(first.vertices) & set(second.vertices) == {1, 2}
    slots = [
        [ob.material_slots[p.material_index].material.name for p in ob.data.polygons] for ob in (a, b)
    ]
    print("Faces", slots)
    assert slots == [["First", "Second"], ["First", "Override"]]


assignments(left, right)
for frame, h in [(1, 1), (6, 2)]:
    left.location.z = h
    left.keyframe_insert(data_path="location", index=2, frame=frame)
act = left.animation_data.action
act.name = "Shared"
right.animation_data_create()
right.animation_data.action = act
right.animation_data.action_slot = left.animation_data.action_slot
assert act.users == 2


def sample(a, b):
    bpy.context.scene.frame_set(6)
    dg = bpy.context.evaluated_depsgraph_get()
    return tuple(o.evaluated_get(dg).matrix_world.translation.z for o in (a, b))


def edit(action, h):
    (curve,) = action.layers[0].strips[0].channelbags[0].fcurves
    curve.keyframe_points[-1].co.y = h
    curve.update()
    action.update_tag()


assert sample(left, right) == (2, 2)
edit(act, 3)
assert sample(left, right) == (3, 3)
take = act.copy()
take.name = "Variation"
right.animation_data.action = take
right.animation_data.action_slot = take.slots[0]
edit(take, 7)
assert sample(left, right) == (3, 7)
unused = act.copy()
unused.name = "Unassigned"
protected = act.copy()
protected.name = "Protected"
protected.use_fake_user = True
assert unused.users == 0 and protected.users == 1
with TemporaryDirectory() as path:
    fn = str(Path(path) / "users.blend")
    assert "FINISHED" in bpy.ops.wm.save_as_mainfile(filepath=fn, copy=True)
    assert "FINISHED" in bpy.ops.wm.open_mainfile(filepath=fn, load_ui=False, use_scripts=False)
    assert "Protected" in bpy.data.actions and "Unassigned" not in bpy.data.actions
    saved = bpy.data.actions["Protected"]
    assert saved.use_fake_user
    assert saved.layers[0].strips[0].channelbags[0].fcurves[0].evaluate(6) == 3
    a, b = [bpy.data.objects[n] for n in ("Left", "Right")]
    assert sample(a, b) == (3, 7)
    assignments(a, b)
    print("Saved", sample(a, b), list(bpy.data.actions.keys()))
    bpy.ops.wm.read_factory_settings(use_empty=True)
print("PASS: face slots and retained action users")
