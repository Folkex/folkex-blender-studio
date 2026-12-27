# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Use the coat study's camera, light positions and neutral floor for every specimen."""
import bpy
from mathutils import Vector


def set_stage(scene):
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0))
    ground=bpy.context.object
    ground.name="Warm studio floor"
    linen = bpy.data.materials.new("Linen")
    if linen.node_tree is None:
        linen.use_nodes = True
    node = linen.node_tree.nodes["Principled BSDF"]
    node.inputs["Base Color"].default_value = (.62, .58, .54, 1)
    node.inputs["Roughness"].default_value = .68
    ground.data.materials.append(linen)


    def aim(obj):
        obj.rotation_euler=(Vector((0,0,1.02))-obj.location).to_track_quat("-Z","Y").to_euler()


    for label,where,size,power,color in [
            ("Silk",(-3,-4,7),5,630,(1,.91,.84)),
            ("Cool fill",(4,-3,3),4,220,(.76,.81,1)),
            ("Edge",(1,3.5,4.8),3.5,840,(1,.87,.74))]:
        light=bpy.data.lights.new(label,"AREA")
        light.shape="DISK"
        light.energy,light.size,light.color=power,size,color
        fixture=bpy.data.objects.new(label,light)
        scene.collection.objects.link(fixture)
        fixture.location=where
        aim(fixture)
    bpy.ops.object.camera_add(location=(0,-15,5.2))
    scene.camera=bpy.context.object
    scene.camera.data.type="ORTHO"
    scene.camera.data.ortho_scale=7.92
    aim(scene.camera)
