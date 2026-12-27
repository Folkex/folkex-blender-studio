# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Check the generated scene in a separate background Blender process."""
from pathlib import Path
import bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

scene = bpy.context.scene
name = Path(bpy.data.filepath).name
assert not bpy.data.libraries and not bpy.data.texts
assert not [i for i in bpy.data.images if i.source == "FILE" and not i.packed_file]
assert scene.camera and scene.render.filepath.startswith("//")
if name == "Meadow.blend":
    assert abs(scene.render.resolution_x / scene.render.resolution_y - 9 / 16) < .001
    assert len(scene.collection.children) == 6
    assert all(scene.objects.get(key) for key in ("Door board", "Skylight", "Lantern", "Welcome step"))
    deps = bpy.context.evaluated_depsgraph_get()
    lens = scene.camera.matrix_world.translation
    heights = []
    for key in ("Near mark", "Far mark"):
        mark = scene.objects[key]
        assert mark.hide_render
        bottom = mark.matrix_world.translation
        for offset in ((-.68,0,.1), (.68,0,.1), (0,0,1.65)):
            point = bottom + Vector(offset)
            x, y, depth = world_to_camera_view(scene, scene.camera, point)
            assert .05 < x < .95 and .04 < y < .95 and depth > 0, (key, x, y)
            delta = point - lens
            hit, _, _, _, obj, _ = scene.ray_cast(deps, lens, delta.normalized(), distance=delta.length)
            assert not hit, (key, obj.name if obj else None)
        heights.append(world_to_camera_view(scene, scene.camera, bottom).y)
    assert heights[0] < heights[1]
    print("Camera marks visible", heights)
elif name == "Coat-Study.blend":
    piles = [o for o in scene.objects if o.type == "CURVES"]
    assert len(piles) == 6 and len(bpy.data.hair_curves) == 4
    assert all(o.data.surface and len(o.data.materials) == 1 for o in piles)
    down = [h for h in bpy.data.hair_curves if h.name.startswith("Down")]
    guard = [h for h in bpy.data.hair_curves if h.name.startswith("Guard")]
    assert all(h.users == 2 for h in down)
    assert sum(len(h.curves) for h in down) == 82000
    assert sum(len(h.curves) for h in guard) == 23000
    print("Shared short pile and separate directional layer verified")
else:
    raise ValueError("Expected Meadow.blend or Coat-Study.blend")
