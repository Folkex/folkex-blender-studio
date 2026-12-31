# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Test protection across a shared edge when shifting paint by half a hue turn."""

import colorsys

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
m = bpy.data.meshes.new("Two swatches")
m.from_pydata(
    [(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0), (2, 0, 0), (2, 1, 0)],
    [],
    [(0, 1, 2, 3), (1, 4, 5, 2)],
)
ob = bpy.data.objects.new("Card", m)
bpy.context.collection.objects.link(ob)
bpy.context.view_layer.objects.active = ob
ob.select_set(True)

for where in ("CORNER", "POINT"):
    for storage in ("BYTE_COLOR", "FLOAT_COLOR"):
        for masked in (True, False):
            a = m.color_attributes.new(name="Pigment", type=storage, domain=where)
            m.color_attributes.active_color_index = 0
            for i, c in enumerate(a.data):
                c.color_srgb = (0.20, 0.40, 0.80, 0.60)
            m.use_paint_mask = masked
            for f in m.polygons:
                f.select = f.index == 0
            m.update()

            def values():
                return [
                    tuple(round(k, 5) for k in e.color_srgb)
                    for e in m.color_attributes["Pigment"].data
                ]

            x = values()
            assert bpy.ops.object.mode_set(mode="VERTEX_PAINT") == {"FINISHED"}
            assert bpy.ops.paint.vertex_color_hsv(h=1.0, s=1.0, v=1.0) == {"FINISHED"}
            bpy.ops.object.mode_set(mode="OBJECT")
            y = values()
            assert [f.select for f in m.polygons] == [True, False]
            src = (0.2, 0.4, 0.8)
            lin = tuple(((k + 0.055) / 1.055) ** 2.4 for k in src)
            h, s, v = colorsys.rgb_to_hsv(*lin)
            dst = tuple(
                1.055 * k ** (1 / 2.4) - 0.055 for k in colorsys.hsv_to_rgb((h + 0.5) % 1, s, v)
            )

            def error(u, v):
                return max(abs(a - b) for a, b in zip(u, v))

            assert all(error(c, src + (0.60,)) < 0.0001 for c in x)
            assert all(
                error(c, dst + (0.60,)) < 0.0021 if (i < 4 or not masked) else c == x[i]
                for i, c in enumerate(y)
            )
            assert all(a[3] == b[3] for a, b in zip(x, y))
            changed = []
            for f in m.polygons:
                indices = list(f.loop_indices if where == "CORNER" else f.vertices)
                changed.append(sum(x[i] != y[i] for i in indices))
            print(where, storage, masked, changed, y[0])
            assert changed == [4, 4 if not masked else (0 if where == "CORNER" else 2)]
            m.color_attributes.remove(m.color_attributes["Pigment"])
print("PASS: masked HSV paint")
