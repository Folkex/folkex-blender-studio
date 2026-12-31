# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare replacing a modifier stack and appending just the wall on a half panel."""

import bpy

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
scene = bpy.context.scene
anchor = bpy.data.objects.new("Center plane", None)
scene.collection.objects.link(anchor)
anchor.location.x = -3.0


def panel(name, zscale=1.0):
    data = bpy.data.meshes.new(name)
    data.from_pydata([(-1, 0, 0), (0, 0, 0), (0, 1, 0), (-1, 1, 0)], [], [(0, 1, 2, 3)])
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = (-2, 0, 0)
    obj.scale.z = zscale
    return obj


def mirror(obj):
    md = obj.modifiers.new("Symmetry", "MIRROR")
    md.mirror_object = anchor
    md.use_clip = True
    md.use_mirror_merge = True


def measure(obj):
    bpy.context.view_layer.update()
    ev = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    points = [ev.matrix_world @ v.co for v in ev.data.vertices]
    x = [p.x - anchor.location.x for p in points]
    z = [p.z for p in points]
    out = (round(min(x), 4), round(max(x), 4), round(max(z) - min(z), 4))
    print(obj.name, [m.type for m in obj.modifiers], out)
    return out


source = panel("Swatch")
source.modifiers.new("Shape", "SUBSURF").levels = 1
wall = source.modifiers.new("Wall", "SOLIDIFY")
wall.thickness, wall.offset = 0.04, 0
source.select_set(True)
bpy.context.view_layer.objects.active = source
for mode, scale in [("replace", 1.0), ("append", 1.0), ("append", 0.25)]:
    obj = panel(mode, scale)
    mirror(obj)
    obj.modifiers.new("Shape", "SUBSURF").levels = 1
    obj.select_set(True)
    before = measure(obj)
    if mode == "replace":
        assert bpy.ops.object.make_links_data(type="MODIFIERS") == {"FINISHED"}
    else:
        assert bpy.ops.object.modifier_copy_to_selected(modifier=wall.name) == {"FINISHED"}
    after = measure(obj)
    assert before == (-0.9583, 0.9583, 0.0)
    assert [m.type for m in source.modifiers] == ["SUBSURF", "SOLIDIFY"]
    if mode == "replace":
        assert after == (0.0417, 0.9583, 0.04)
        assert [m.type for m in obj.modifiers] == ["SUBSURF", "SOLIDIFY"]
    else:
        assert after == (-0.9583, 0.9583, 0.04 * scale)
        assert [m.type for m in obj.modifiers] == ["MIRROR", "SUBSURF", "SOLIDIFY"]
        assert obj.modifiers[0].mirror_object == anchor
        if scale != 1.0:
            source.select_set(False)
            bpy.context.view_layer.objects.active = obj
            assert bpy.ops.object.transform_apply(location=False, rotation=False, scale=True) == {
                "FINISHED"
            }
            assert measure(obj) == (-0.9583, 0.9583, 0.04)
    obj.select_set(False)
print(
    "PASS: single modifier copy retains the symmetry reference and local scale still governs wall size"
)
