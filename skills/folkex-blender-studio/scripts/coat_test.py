"""Build three original material samples in a new Blender background session. No course assets."""
from array import array
from math import cos, sin, sqrt, pi
from pathlib import Path
from random import Random
import sys
import bpy
from mathutils import Vector

if not bpy.app.background or bpy.data.filepath:
    raise RuntimeError("Start a fresh background session without a project file")
out = Path(sys.argv[sys.argv.index("--")+1]).resolve()
out.mkdir(parents=True, exist_ok=True)
if any((out/f).exists() for f in ("Coat-Study.blend","Coat-Study.png")):
    raise FileExistsError("Choose an empty output folder for a new run")
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 20
scene.cycles.max_bounces = 3
scene.cycles.use_denoising = True
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.05
scene.render.resolution_x, scene.render.resolution_y = 1440, 560
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
# Avoid embedding an absolute workstation path in image metadata.
scene.render.use_stamp_filename = False
scene.render.filepath = '//Coat-Study.png'
scene.world = bpy.data.worlds.new("Soft ambient")
scene.world.color = (.32,.30,.37)
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"


def matte(name, color, sheen=0):
    mat = bpy.data.materials.new(name)
    if mat.node_tree is None:
        mat.use_nodes = True
    node = mat.node_tree.nodes.get("Principled BSDF")
    node.inputs["Base Color"].default_value = (*color,1)
    node.inputs["Roughness"].default_value = .68
    node.inputs["Sheen Weight"].default_value = sheen
    return mat


def field(x, y, z):
    return .08 + .23*sin(3.3*x+.35) + .19*y - z


def patch(x, y, z):
    return int(field(x, y, z) > 0)


palette = [(.215,.078,.42),(.94,.63,.36)]
base = matte("Two-tone clay",palette[0])
tree = base.node_tree
attr=tree.nodes.new("ShaderNodeAttribute")
attr.attribute_name="Boundary"
attr.location=(-820,150)
threshold=tree.nodes.new("ShaderNodeMath")
threshold.operation="GREATER_THAN"
threshold.inputs[1].default_value=0.0
threshold.location=(-580,150)
mix=tree.nodes.new("ShaderNodeMixRGB")
mix.location=(-350,150)
mix.inputs[1].default_value=(*palette[0],1)
mix.inputs[2].default_value=(*palette[1],1)
tree.links.new(attr.outputs["Fac"],threshold.inputs[0])
tree.links.new(threshold.outputs[0],mix.inputs[0])
tree.links.new(mix.outputs[0],tree.nodes.get("Principled BSDF").inputs["Base Color"])
coats = [[matte(title + suffix,tuple(c*gain for c in color),.16) for suffix,color in zip((" violet"," apricot"),palette)]
         for title,gain in (("Down",1.07),("Guard",1.24))]


def surface(label,x):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=112,ring_count=72,radius=1,location=(x,0,.988))
    obj = bpy.context.object
    obj.name = label
    obj.data.materials.append(base)
    obj.data.polygons.foreach_set("use_smooth",[True]*len(obj.data.polygons))
    boundary=obj.data.attributes.new("Boundary","FLOAT","POINT")
    boundary.data.foreach_set("value",array("f",(field(*v.co) for v in obj.data.vertices)))
    return obj


def hair(parent, long_layer):
    # Shared pigment field at each root. The two strand sets get independent lengths and directions.
    random = Random(17+long_layer)
    count=23000 if long_layer else 82000
    steps=6 if long_layer else 4
    parts=[(array("f"),array("f")) for _ in palette]
    for i in range(count):
        z=1-2*(i+random.random())/count
        theta=i*pi*(3-sqrt(5)) + random.uniform(-.006,.006)
        r=sqrt(1-z*z)
        x,y=cos(theta)*r,sin(theta)*r
        n=Vector((x,y,z))
        pos,radii=parts[patch(x,y,z)]
        # Flow away from the central ridge. Vary the angle smoothly across each lock.
        if long_layer:
            flow=Vector((1.8*x+.17*sin(14*z),.14*cos(15*x),.42-.85*abs(x)+.21*sin(x*12)))
            offset=random.uniform(.076,.168)
            tip=random.uniform(.036,.074)
            width=random.uniform(.0022,.0037)
        else:
            flow=Vector((random.uniform(-1,1), random.uniform(-1,1), random.uniform(-1,1)))
            offset=random.uniform(.003,.021)
            tip=random.uniform(.018,.048)
            width=random.uniform(.0032,.005)
        tangent=(flow-flow.dot(n)*n).normalized()
        side=n.cross(tangent)
        bend=random.uniform(-.019,.019) if long_layer else random.uniform(-.006,.006)
        for j in range(steps):
            t=j/(steps-1)
            v=n*(.996+tip*(t+.45*sin(pi*t)))+tangent*offset*t*t+side*(bend*sin(1.3*pi*t))
            pos.extend(v)
            radii.append(width*(1-.96*t**1.5))
    objects=[]
    for index,(pos,radii) in enumerate(parts):
        mat=coats[long_layer][index]
        curves=bpy.data.hair_curves.new(mat.name)
        curves.add_curves([steps]*(len(radii)//steps))
        curves.attributes["position"].data.foreach_set("vector",pos)
        curves.attributes.new("radius","FLOAT","POINT").data.foreach_set("value",radii)
        curves.materials.append(mat)
        curves.surface=parent
        curves.surface_uv_map="UVMap"
        obj=bpy.data.objects.new(parent.name+" / "+curves.name,curves)
        scene.collection.objects.link(obj)
        obj.parent=parent
        objects.append(obj)
    assert sum(len(o.data.curves) for o in objects)==count
    return objects


surface("01  Pigment",-2.48)
short=surface("02  Short pile",0)
layered=surface("03  Pile and groom",2.48)
for under in hair(short,0):
    clone=under.copy()
    clone.parent=layered
    clone.name="03  Shared "+under.data.name
    scene.collection.objects.link(clone)
hair(layered,1)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0))
ground=bpy.context.object
ground.name="Warm studio floor"
ground.data.materials.append(matte("Linen",(.62,.58,.54)))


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
bpy.context.preferences.filepaths.file_preview_type = "NONE"
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Coat-Study.blend"),compress=True, relative_remap=False)
bpy.ops.render.render(write_still=True)
