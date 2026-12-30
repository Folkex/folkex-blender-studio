# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Compare equally dense final grids with a narrow independent calibration stripe."""

import bpy
from mathutils import Vector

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

# A vertex at x = 0.25 has u = 0.625, near the center of texel 40.
im = bpy.data.images.new("Calibration stripe", width=65, height=4, float_buffer=True)
im.colorspace_settings.name = "Non-Color"
im.pixels.foreach_set(
    [
        v
        for y in range(4)
        for x in range(65)
        for v in ([1.0, 1.0, 1.0, 1.0] if abs(x - 40) < 2 else [0.0, 0.0, 0.0, 1.0])
    ]
)
im.update()
tex = bpy.data.textures.new("Calibration height", type="IMAGE")
tex.image = im
tex.extension = "EXTEND"


def profile(prior, mid):
    mesh = bpy.data.meshes.new("Test strip")
    mesh.from_pydata(
        [(i * 0.5 - 1, j - 0.5, 0) for j in range(2) for i in range(5)],
        [],
        [(i, i + 1, i + 6, i + 5) for i in range(4)],
    )
    mesh.update()
    uv = mesh.uv_layers.new(name="Coordinates")
    for loop in mesh.loops:
        x, y, z = mesh.vertices[loop.vertex_index].co
        uv.data[loop.index].uv = (x * 0.5 + 0.5, y + 0.5)
    obj = bpy.data.objects.new("Sampler", mesh)
    scene.collection.objects.link(obj)

    def sample():
        dis = obj.modifiers.new("Read height", "DISPLACE")
        dis.direction = "Z"
        dis.texture = tex
        dis.texture_coords = "UV"
        dis.uv_layer = uv.name
        dis.mid_level = mid
        dis.strength = 2.0

    if not prior:
        sample()
    sub = obj.modifiers.new("Split first" if prior else "Split last", "SUBSURF")
    sub.subdivision_type = "SIMPLE"
    sub.uv_smooth = "NONE"
    sub.levels = sub.render_levels = 2
    if prior:
        sample()
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    ev = obj.evaluated_get(dg)
    points = [v.co.copy() for v in ev.data.vertices]
    assert len(points) == 85 and len(ev.data.polygons) == 64
    expected = {round(i / 8 - 1, 5) for i in range(17)}
    assert {round(p.x, 5) for p in points} == expected
    height = -mid * 2
    for p in points:
        goal = height + (2 if prior and abs(p.x - 0.25) < 1e-5 else 0)
        assert abs(p.z - goal) < 1e-5, (p, goal)
    hit, pos, normal, idx = ev.ray_cast(Vector((0.25, 0.0625, 4)), Vector((0, 0, -1)))
    assert hit and abs(pos.z - height - 2 * int(prior)) < 1e-5
    assert all(v.co.z == 0 for v in mesh.vertices)
    print(
        "Subdivision first",
        prior,
        "midlevel",
        mid,
        "evaluated vertices",
        len(points),
        "height bounds",
        min(p.z for p in points),
        max(p.z for p in points),
        "probe",
        pos.z,
    )


for level in (0.0, 0.25, 0.5):
    profile(True, level)
    profile(False, level)
print("PASS: matching final vertex counts sampled different ridge heights")
