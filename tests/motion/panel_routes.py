# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Independent tests of collection visibility and panel lifecycle in two local rigs."""

from types import SimpleNamespace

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

bpy.ops.wm.read_factory_settings(use_empty=True)


def fixture(label):
    data = bpy.data.armatures.new(label)
    ob = bpy.data.objects.new(label, data)
    bpy.context.scene.collection.objects.link(ob)
    data["layout"] = "study"
    group = data.collections.new("Controls")
    child = data.collections.new("Tip", parent=group)
    solo = data.collections.new("Root")
    return ob, group, child, solo


first, pa, ca, sa = fixture("Example")
second, pb, cb, sb = fixture("Example")


def route(active, key):
    if not active or active.type != "ARMATURE" or active.data.get("layout") != "study":
        return None
    return active.data.collections_all.get(key)


assert first.name != second.name and first.data != second.data
assert route(None, "Tip") is None
assert route(second, "tip") is None
assert route(first, "Tip") == ca and route(second, "Tip") == cb
assert bpy.data.armatures["Example"].collections_all["Tip"] == ca
assert bpy.data.armatures["Example"].collections_all["Tip"] != cb
assert ca.is_visible_effectively and cb.is_visible_effectively
pb.is_visible = False
assert not cb.is_visible_effectively and cb.is_visible
assert ca.is_visible_effectively
pb.is_visible = True
sb.is_solo = True
assert not cb.is_visible_effectively and cb.is_visible and sb.is_visible_effectively
sb.is_solo = False
assert cb.is_visible_effectively
cb.is_visible = False
assert ca.is_visible_effectively and not cb.is_visible_effectively
second.data["layout"] = "elsewhere"
assert route(second, "Tip") is None
assert route(first, "Tip") == ca


class STUDY_PT_container(bpy.types.Panel):
    bl_idname = "STUDY_PT_container"
    bl_label = "Routing study"
    bl_space_type = "VIEW_3D"
    bl_region_type = "UI"
    bl_category = "Item"

    @classmethod
    def poll(cls, context):
        return route(context.active_object, "Tip") is not None

    def draw(self, context):
        pass


class STUDY_PT_nested(bpy.types.Panel):
    bl_idname = "STUDY_PT_nested"
    bl_parent_id = STUDY_PT_container.bl_idname
    bl_label = "Nested study"
    bl_space_type = "VIEW_3D"
    bl_region_type = "UI"

    def draw(self, context):
        pass


assert STUDY_PT_container.poll(SimpleNamespace(active_object=first))
assert not STUDY_PT_container.poll(SimpleNamespace(active_object=second))
for _ in range(2):
    registration = (STUDY_PT_container, STUDY_PT_nested)
    for cls in registration:
        bpy.utils.register_class(cls)
    assert all(getattr(bpy.types, c.bl_idname, None) is c for c in registration)
    for cls in reversed(registration):
        bpy.utils.unregister_class(cls)
    assert all(not hasattr(bpy.types, c.bl_idname) for c in registration)
print("PASS: isolated visibility controls, hidden parent, solo state, two registration cycles")
