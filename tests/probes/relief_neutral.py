# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Measure local crest geometry with different neutral values, directions and masks."""

import math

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
base = [(-2, 0), (-1, 0.6), (0, 1.0), (1, 0.6), (2, 0)]
mesh = bpy.data.meshes.new("Calibration arch")
mesh.from_pydata(
    [(x, y, z) for y in (-1, 0, 1) for x, z in base],
    [],
    [(i, i + 1, i + 6, i + 5) for i in range(10) if i % 5 != 4],
)
mesh.update()
obj = bpy.data.objects.new("Profile", mesh)
scene.collection.objects.link(obj)
directions = [v.normal.copy() for v in mesh.vertices]
initial = [v.co.copy() for v in mesh.vertices]
assert directions[7].z > 0.999 and directions[6].x < -0.25
weights = obj.vertex_groups.new(name="Fade towards top")
for i in range(15):
    weights.add([i], min(1.0, abs(i % 5 - 2) * 0.75 + 0.25), "REPLACE")

# Equal values along each column. Sample well inside the constant regions.
uv = mesh.uv_layers.new(name="Profile samples")
for loop in mesh.loops:
    uv.data[loop.index].uv = ((loop.vertex_index % 5 + 0.5) / 5, 0.5)
samples = [0.25, 0.5, 0.875, 0.5, 0.25]
im = bpy.data.images.new("Calibrated heights", width=25, height=4, float_buffer=True)
im.colorspace_settings.name = "Non-Color"
im.pixels.foreach_set(
    [f for y in range(4) for x in range(25) for f in [samples[x // 5]] * 3 + [1.0]]
)
im.update()
tex = bpy.data.textures.new("Height", type="IMAGE")
tex.image = im
tex.extension = "EXTEND"
mod = obj.modifiers.new("Probe", "DISPLACE")
mod.texture = tex
mod.texture_coords = "UV"
mod.uv_layer = uv.name
mod.strength = 0.4


def measure(axis, masked, mid):
    mod.direction = axis
    mod.vertex_group = weights.name if masked else ""
    mod.invert_vertex_group = masked == "inverse"
    mod.mid_level = mid
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    points = [v.co.copy() for v in obj.evaluated_get(dg).data.vertices]
    for i, p in enumerate(points):
        direction = directions[i] if axis == "NORMAL" else Vector((0, 0, 1))
        w = weights.weight(i) if masked else 1.0
        if masked == "inverse":
            w = 1.0 - w
        goal = initial[i] + direction * (0.4 * w * (samples[i % 5] - mid))
        assert (p - goal).length < 2e-5, (axis, masked, i, p, goal)
    left, peak, right = points[6:9]
    angle = math.degrees((left - peak).angle(right - peak))
    width = (right - left).length
    relief = peak.z - (left.z + right.z) * 0.5
    print(
        axis,
        "masked",
        masked,
        "neutral",
        mid,
        "peak",
        round(peak.z, 6),
        "shoulder span",
        round(width, 6),
        "rise",
        round(relief, 6),
        "angle",
        round(angle, 5),
    )
    return points, angle, relief


for axis in ("Z", "NORMAL"):
    for masked in (False, True, "inverse"):
        a, aa, ar = measure(axis, masked, 0.5)
        b, ba, br = measure(axis, masked, 0.8)
        assert b[7].z < a[7].z
        if axis == "Z" and not masked:
            assert all((q - p - Vector((0, 0, -0.12))).length < 2e-5 for p, q in zip(a, b))
            assert abs(aa - ba) < 1e-4 and abs(ar - br) < 2e-5
        elif masked == "inverse":
            assert ba > aa + 1 and br < ar - 0.05
        elif masked:
            assert ba < aa - 1 and br > ar + 0.05
        else:
            assert ba < aa - 0.1 and br < ar
assert [v.co.copy() for v in mesh.vertices] == initial
print("PASS: shifting the neutral level preserved one angle, narrowed three and widened two")
