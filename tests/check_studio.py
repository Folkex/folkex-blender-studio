# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Reopen a directory of studio outputs and verify what the gallery promises."""
from pathlib import Path
import sys

import bpy


assert bpy.app.background and not bpy.app.online_access
assert not bpy.context.preferences.filepaths.use_scripts_auto_execute
folder = Path(sys.argv[sys.argv.index("--")+1]).resolve(strict=True)


def transform(obj):
    return tuple(obj.location), tuple(obj.rotation_euler), tuple(obj.scale)


def stage_signature(scene):
    lights = []
    for key in ("Silk", "Cool fill", "Edge"):
        light = scene.objects[key]
        lights.append((transform(light), light.data.energy, light.data.size, tuple(light.data.color)))
    floor = scene.objects["Warm studio floor"]
    bsdf = floor.active_material.node_tree.nodes["Principled BSDF"]
    return (transform(scene.camera), scene.camera.data.ortho_scale, lights,
            transform(floor), tuple(bsdf.inputs["Base Color"].default_value),
            tuple(scene.world.color), scene.view_settings.view_transform, scene.view_settings.look)


def check_motion(scene, roots):
    assert scene.frame_start == 1 and scene.frame_end == 32 and scene.render.fps == 24
    camera_inverse = scene.camera.matrix_world.inverted()
    states, heights = [], []
    moving = [o for o in scene.objects if o.animation_data]
    assert len(moving) == 18
    for frame in range(1, 34):
        scene.frame_set(frame)
        states.append([transform(o) for o in moving])
        heights.append([r.location.z - .912*r.scale.z for r in roots])
        for root in roots:
            assert abs(root.scale.x * root.scale.y * root.scale.z - 1) < 1e-5
        for obj in scene.objects:
            if obj.name.startswith(("Outer ear", "Foot", "Mitten")):
                points = (obj.matrix_world @ v.co for v in list(obj.data.vertices)[::12])
                for pt in points:
                    # Orthographic projection varies linearly along both camera axes.
                    v = camera_inverse @ pt
                    assert abs(v.x) < 3.96 and abs(v.y) < 1.54 and v.z < 0, (obj.name, frame, v)
    assert states[0] == states[32] and states[31] != states[0]
    assert heights[0][1] > .39 and max(heights[0][::2]) < .001
    for path in zip(*heights):
        assert min(path) >= -.001 and max(path) > .39


signature = None
for name in ("Form", "Expression", "Motion", "Environment", "Material"):
    path = folder / (name + ".blend")
    bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=False, use_scripts=False)
    scene = bpy.context.scene
    assert not bpy.data.libraries and not bpy.data.texts
    assert not [i for i in bpy.data.images if i.source == "FILE" and not i.packed_file]
    assert scene.render.filepath == f"//{name}.png"
    assert not scene.render.use_stamp_filename
    assert scene.camera.data.type == "ORTHO" and abs(scene.camera.data.ortho_scale - 7.92) < .001
    assert abs(scene.render.resolution_y - scene.render.resolution_x * 7/18) <= .51
    if signature is None:
        signature = stage_signature(scene)
    assert stage_signature(scene) == signature
    roots = [scene.objects[f"Specimen {i}"] for i in (1, 2, 3)]
    assert all(abs(obj.location.x - x) < 1e-5 for obj, x in zip(roots, (-2.48, 0, 2.48)))
    if name in ("Form", "Expression", "Motion"):
        assert sum(len(h.curves) for h in bpy.data.hair_curves) == 92000
        assert len([obj for obj in scene.objects if obj.type == "CURVES"]) == (2 if name == "Form" else 6)
    if name == "Expression":
        assert all(scene.objects.get(n) for n in ("Lid", "Tongue", "Tear", "Frown", "Catchlight"))
    if name == "Motion":
        check_motion(scene, roots)
    if name == "Environment":
        for i, root in enumerate(roots):
            labels = {o.name.split(".")[0] for o in root.children}
            assert "Paver" in labels and ("Pine" in labels) == (i > 0)
            assert ("Cottage" in labels) == ("Petal" in labels) == (i == 2)
    if name == "Material":
        assert len({scene.objects[n].active_material.name for n in ("Clay", "Glaze", "Copper")}) == 3
    print("Verified", name)
