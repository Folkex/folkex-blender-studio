# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test bone envelopes at the instancing stage and keep a control patch still."""

import bpy
from mathutils import Matrix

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
sc = bpy.context.scene
bpy.ops.object.armature_add(enter_editmode=True)
rig = bpy.context.object
bone = rig.data.edit_bones[0]
bone.head = (0, 0, 0)
bone.tail = (0, 2, 0)
bone.head_radius = bone.tail_radius = 0.42
bone.envelope_distance = 0.25
bone.envelope_weight = 1.0
bpy.ops.object.mode_set(mode="OBJECT")
control = rig.pose.bones[0]
control.rotation_mode = "XYZ"
bpy.ops.mesh.primitive_plane_add(size=0.05, location=(0, 0, -12))
marker = bpy.context.object
mesh = bpy.data.meshes.new("Sites")
verts = [(x + u, v, 0) for x in (0, 3) for u, v in ((-0.2, 1), (0.2, 1), (0.2, 1.5), (-0.2, 1.5))]
mesh.from_pydata(verts, [], [(0, 1, 2, 3), (4, 5, 6, 7)])
mesh.update()
obj = bpy.data.objects.new("Two independent patches", mesh)
sc.collection.objects.link(obj)
bpy.ops.object.select_all(action="DESELECT")
bpy.context.view_layer.objects.active = obj
obj.select_set(True)
deform = obj.modifiers.new("Pose", "ARMATURE")
deform.object = rig
deform.use_vertex_groups = False
deform.use_bone_envelopes = True
bpy.ops.object.particle_system_add()
ps = obj.particle_systems[0]
s = ps.settings
s.type = "HAIR"
s.count = 64
s.hair_length = 1
s.render_type = "OBJECT"
s.instance_object = marker
s.child_type = "NONE"
s.display_percentage = 100
s.particle_size = 0.1


def sample(angle):
    control.rotation_euler.z = angle
    sc.frame_set(1)
    dg = bpy.context.evaluated_depsgraph_get()
    grid = [v.co.copy() for v in obj.evaluated_get(dg).data.vertices]
    roots = {
        tuple(i.persistent_id): i.matrix_world.translation.copy()
        for i in dg.object_instances
        if i.is_instance and i.object.original == marker
    }
    assert len(roots) == 64 and len(grid) == 8
    return grid, roots


base, rest = sample(0)
assert 16 < sum(pt.x < 1 for pt in rest.values()) < 48
for order, use, assigned in [
    (0, True, True),
    (1, True, True),
    (0, False, True),
    (0, True, False),
    (0, True, True),
]:
    bpy.ops.object.modifier_move_to_index(modifier=deform.name, index=order)
    assert obj.modifiers[order] == deform
    deform.use_bone_envelopes = use
    deform.object = rig if assigned else None
    for angle in (0.35, -0.26, 0.0):
        coords, actual = sample(angle)
        assert rest.keys() == actual.keys()
        rot = Matrix.Rotation(angle, 3, "Z")

        def error(src, dst, live):
            expected = rot @ src if live and src.x < 1 else src
            return (dst - expected).length

        mesh_err = max(error(a, b, use and assigned) for a, b in zip(base, coords))
        root_err = max(
            error(a, actual[k], order == 0 and use and assigned) for k, a in rest.items()
        )
        print(order, use, assigned, angle, mesh_err, root_err)
        assert max(mesh_err, root_err) < 2e-5
print("PASS: an assigned envelope upstream of instancing moves just the bound roots")
