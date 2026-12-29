# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Prove ownership across separate file reloads using a temporary point and a local take."""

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


def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def save(path):
    assert "FINISHED" in bpy.ops.wm.save_as_mainfile(filepath=str(path), copy=True)


def source(path, height):
    clear()
    col = bpy.data.collections.new("MarkerSet")
    bpy.context.scene.collection.children.link(col)
    mesh = bpy.data.meshes.new("Datum")
    mesh.from_pydata([(0, 0, height)], [], [])
    mesh.update()
    ob = bpy.data.objects.new("Probe", mesh)
    col.objects.link(ob)
    for t, val in [(0, 0), (6, height)]:
        ob.location.x = val
        ob.keyframe_insert(data_path="location", index=0, frame=t)
    a = ob.animation_data.action
    a.name = "Slide"
    other = a.copy()
    other.name = "Reserve"
    other.use_fake_user = True
    save(path)


def shot(path, out, link):
    clear()
    scene = bpy.context.scene
    with bpy.data.libraries.load(str(path), link=link) as (available, want):
        assert set(available.actions) == {"Slide", "Reserve"}
        want.collections = ["MarkerSet"]
    (col,) = want.collections
    scene.collection.children.link(col)
    (ob,) = col.objects
    assert set(bpy.data.actions.keys()) == {"Slide"}
    assert all(bool(item.library) == link for item in (col, ob, ob.data, ob.animation_data.action))
    if link:
        edit = col.override_hierarchy_create(scene, bpy.context.view_layer, do_fully_editable=True)
        assert edit.override_library.reference == col
        if col.name in scene.collection.children and col in list(scene.collection.children):
            scene.collection.children.unlink(col)
        (local,) = edit.objects
        assert local.override_library.reference == ob and local.data == ob.data
        a = local.animation_data.action.copy()
        a.name = "Local travel"
        assert not a.library
        local.animation_data.action = a
        local.animation_data.action_slot = a.slots[0]
        (f,) = a.layers[0].strips[0].channelbags[0].fcurves
        f.keyframe_points[-1].co.y = 7
        f.update()
        a.update_tag()
    save(out)


def result(path, link):
    clear()
    assert "FINISHED" in bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    scene.frame_set(6)
    print("Scene", [(o.name, bool(o.library), bool(o.override_library)) for o in scene.objects])
    (ob,) = scene.objects
    assert bool(ob.override_library) == link and bool(ob.data.library) == link
    assert not ob.animation_data.action.library
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get())
    x, y, z = e.matrix_world @ e.data.vertices[0].co
    print(path.name, ob.animation_data.action.name, x, z)
    return x, z


with TemporaryDirectory() as td:
    lib, local, connected = (Path(td) / n for n in ("source.blend", "local.blend", "connected.blend"))
    source(lib, 2)
    shot(lib, local, False)
    shot(lib, connected, True)
    assert result(local, False) == (2, 2)
    assert result(connected, True) == (7, 2)
    source(lib, 5)
    assert result(local, False) == (2, 2)
    assert result(connected, True) == (7, 5)
    clear()
print("PASS: local action over linked point")
