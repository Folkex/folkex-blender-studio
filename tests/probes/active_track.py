# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Verify camera traces with an excluded witness and a live pose target."""

import bpy
from bpy_extras.object_utils import world_to_camera_view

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


scene = bpy.context.scene
view = bpy.context.view_layer
cam = bpy.data.objects.new("View", bpy.data.cameras.new("View"))
scene.collection.objects.link(cam)
cam.location = (0, 0, 8)
bpy.ops.object.armature_add(location=(-1, 0, 0))
arm = bpy.context.object
bone = arm.pose.bones[0]
for t, x in ((1, 0), (9, 2)):
    bone.location.x = x
    assert bone.keyframe_insert(data_path="location", frame=t)
coll = bpy.data.collections.new("Witnesses")
scene.collection.children.link(coll)
proxy = bpy.data.objects.new("Witness", None)
coll.objects.link(proxy)
proxy.show_in_front = True
con = proxy.constraints.new("COPY_LOCATION")
con.target, con.subtarget = arm, bone.name
con.head_tail = 0.4
view.update()


def measure(active):
    view.layer_collection.children[coll.name].exclude = not active
    out = []
    for frame in range(1, 10):
        scene.frame_set(frame)
        graph = bpy.context.evaluated_depsgraph_get()
        rig = arm.evaluated_get(graph)
        pb = rig.pose.bones[bone.name]
        p = rig.matrix_world @ pb.head.lerp(pb.tail, con.head_tail)
        proj = world_to_camera_view(scene, cam.evaluated_get(graph), p)
        assert 0 < proj.x < 1 and 0 < proj.y < 1 and proj.z > 0
        marker = proxy.evaluated_get(graph)
        assert (proxy.name in view.objects) == active
        if active:
            assert marker.is_evaluated and proxy.visible_get()
            assert (marker.matrix_world.translation - p).length < 1e-5
        else:
            assert not proxy.visible_get() and not marker.is_evaluated
        out.append((p.copy(), proj.copy()))
    return out


first, missing, restored = [measure(active) for active in (True, False, True)]
assert first[-1][1].x - first[0][1].x > 0.2
for states in zip(first, missing, restored):
    for p, uv in states[1:]:
        assert (p - states[0][0]).length < 1e-5
        assert (uv - states[0][1]).length < 1e-5
print("PASS: 9 target samples agree across 3 inclusion states, excluded marker is unevaluated")
