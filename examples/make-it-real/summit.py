# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later
"""Detail the registered North Passage aircraft and bare rock in a new Blender file."""

import hashlib
import json
import math
import sys
from pathlib import Path

import bpy
import numpy as np
import tomllib

HOME = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(HOME / "skills/folkex-blender-studio/scripts"))
from scene import dependency_audit


def build_mesh(name, points, triangles):
    m = bpy.data.meshes.new(name)
    xyz = np.ascontiguousarray(points, dtype="f4").reshape(-1, 3)
    faces = np.ascontiguousarray(triangles, dtype="i4").reshape(-1, 3)
    m.vertices.add(len(xyz))
    m.vertices.foreach_set("co", xyz.ravel())
    m.loops.add(faces.size)
    m.loops.foreach_set("vertex_index", faces.ravel())
    m.polygons.add(len(faces))
    m.polygons.foreach_set("loop_start", np.arange(0, faces.size, 3, dtype="i4"))
    m.polygons.foreach_set("use_smooth", np.ones(len(faces), dtype=bool))
    m.update()
    return m


def mountain(sc):
    """Split each original triangle into four. Preserve all survey points and planting areas."""
    obj = sc.objects["North Passage | registered terrain"]
    original = obj.data
    points = np.empty((641, 495, 3), dtype="f4")
    original.vertices.foreach_get("co", points.ravel())
    baseline = np.fromfile(HOME / "build/Cinema/terrain.f32", dtype="<f4").reshape(points.shape)
    if not np.array_equal(baseline, points) or len(original.polygons) != 640 * 494 * 2:
        raise ValueError("Unexpected survey")
    refined = np.empty((1281, 989, 3), dtype="f4")
    refined[::2, ::2] = points
    refined[1::2, ::2] = (points[1:] + points[:-1]) * 0.5
    refined[::2, 1::2] = (points[:, 1:] + points[:, :-1]) * 0.5
    refined[1::2, 1::2] = (points[:-1, 1:] + points[1:, :-1]) * 0.5
    x, y, z = refined.transpose(2, 0, 1)
    # Bound displacement by the local cell scale on this nonuniform survey.
    dx = np.gradient(x, axis=1)
    dy = np.gradient(y, axis=0)
    slope = np.hypot(np.gradient(z, axis=1) / dx, np.gradient(z, axis=0) / dy)
    limit = np.minimum(np.minimum(dx, dy) * 0.58, 8.0)
    # The planted valley and all water crossings remain on the original planes.
    exposed = np.maximum(
        np.clip((z - 224) / 68, 0, 1),
        np.clip((np.abs(x) - 975) / 250, 0, 1) * np.clip((z - 92) / 55, 0, 1),
    )
    exposed *= np.clip((slope - 0.24) * 1.9, 0, 1)
    # Intersect several beds with the slope. New edges follow one continuous world-space field.
    stratum = z + 0.21 * x - 0.095 * y + 7 * np.sin(0.027 * x + 0.049 * y)
    ribs = np.abs(np.sin(0.275 * stratum)) ** 0.55
    fractures = np.sin(0.27 * x - 0.19 * y + 0.04 * z) * np.sin(0.061 * y + 0.058 * x)
    delta = (
        limit * exposed * (1.37 * ribs - 0.95 + 0.53 * fractures + 0.17 * np.cos(0.61 * x + 0.78 * y))
    )
    delta[::2, ::2] = 0
    z += delta
    if not np.array_equal(refined[::2, ::2], points):
        raise ValueError("Moved survey anchors")
    w = x.shape[1]
    a = np.arange(x.size, dtype="i4").reshape(x.shape)[:-1, :-1].ravel()
    faces = np.vstack([np.column_stack((a, a + 1, a + w)), np.column_stack((a + w, a + 1, a + w + 1))])
    mesh = build_mesh("Survey | split rock beds", refined, faces)
    for mat in original.materials:
        mesh.materials.append(mat)
    original.use_fake_user = True
    obj.data = mesh
    return [
        len(mesh.vertices),
        len(mesh.polygons),
        int(np.count_nonzero(delta)),
        float(abs(delta).max()),
    ]


def detail(sc):
    parent = sc.objects["N-24 | aircraft trajectory"]
    if len([o for o in parent.children if o.type == "MESH"]) != 162:
        raise ValueError("Aircraft revision")
    group = bpy.data.collections.new("Summit | N-24 exterior")
    sc.collection.children.link(group)
    paints = {}
    for m in bpy.data.materials:
        if m.name.startswith("Jet / "):
            paints[m.name[6:]] = m
    for role, rgb, roughness in [
        ("Gunmetal", (0.088, 0.12, 0.155), 0.31),
        ("Brushed titanium", (0.39, 0.406, 0.40), 0.28),
        ("Hot alloy", (0.24, 0.155, 0.093), 0.33),
        ("Nickel", (0.53, 0.57, 0.63), 0.24),
    ]:
        m = bpy.data.materials.new("N-24 | " + role)
        m.use_nodes = True
        p = m.node_tree.nodes.get("Principled BSDF")
        p.inputs["Base Color"].default_value = (*rgb, 1)
        p.inputs["Metallic"].default_value = 0.89
        p.inputs["Roughness"].default_value = roughness
        paints[role] = m

    def solid(name, mat, pts, faces, bevel=0.0, smooth=False):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(pts, [], faces)
        mesh.update()
        if smooth:
            for p in mesh.polygons:
                p.use_smooth = True
        mesh.materials.append(paints[mat])
        obj = bpy.data.objects.new(name, mesh)
        group.objects.link(obj)
        obj.parent = parent
        if bevel:
            b = obj.modifiers.new("Edge roll", "BEVEL")
            b.width, b.segments, b.harden_normals = bevel, 3, True
            b.limit_method = "ANGLE"
            obj.modifiers.new("Panel normals", "WEIGHTED_NORMAL")
        return obj

    def skin(name, mat, points, offset, bevel=0.008):
        pts = list(points)
        pts.extend([tuple(a + b for a, b in zip(p, offset)) for p in points])
        faces = [(0, 1, 2, 3), (7, 6, 5, 4)] + [
            (i, i + 4, (i + 1) % 4 + 4, (i + 1) % 4) for i in range(4)
        ]
        if np.dot(np.cross(np.subtract(pts[1], pts[0]), np.subtract(pts[3], pts[0])), offset) > 0:
            faces = [tuple(reversed(p)) for p in faces]
        solid(name, mat, pts, faces, bevel)

    def bulb(name, mat, position, dims):
        pts, faces = [], []
        for k in range(13):
            phi = math.pi * k / 12
            for j in range(24):
                a = math.tau * j / 24
                n = (math.cos(a) * math.sin(phi), math.sin(a) * math.sin(phi), math.cos(phi))
                pts.append(tuple(c + d * v for c, d, v in zip(position, dims, n)))
        for k in range(12):
            for j in range(24):
                u = k * 24 + j
                v = k * 24 + (j + 1) % 24
                faces.append((u, u + 24, v + 24, v))
        solid(name, mat, pts, faces, smooth=True)

    for s in (-1, 1):

        def polar(r, a, z):
            return (s * 0.96 + r * math.cos(a), r * math.sin(a), z)

        def ring(name, mat, z, r, width, height):
            pts, faces = [], []
            for j in range(96):
                for d, h in [(0, 0), (0, height), (-width, height), (-width, 0)]:
                    pts.append(polar(r + d, math.tau * j / 96, z + h))
                for k in range(4):
                    f = 4 * j + k
                    g = 4 * j + (k + 1) % 4
                    faces.append((f, (f + 4) % 384, (g + 4) % 384, g))
            solid(name, mat, pts, faces, 0.003, True)

        ring("Nozzle | seat", "Gunmetal", 4.26, 0.681, 0.06, 0.14)
        ring("Nozzle | retention band", "Nickel", 4.31, 0.697, 0.024, 0.036)
        ring("Nozzle | throat", "Hot alloy", 4.92, 0.539, 0.068, 0.094)
        ring("Nozzle | rim", "Brushed titanium", 4.996, 0.535, 0.028, 0.029)
        for i in range(20):
            mid = math.tau * i / 20
            a, b = mid - 0.14, mid + 0.14
            # Individual tapered and crowned nozzle leaves with visible pressure ribs.
            pts = [
                polar(r, angle, z)
                for r, z in [(0.685, 4.355), (0.579, 5.006), (0.548, 5.006), (0.654, 4.355)]
                for angle in [a, b]
            ]
            faces = [
                (0, 1, 3, 2),
                (2, 3, 5, 4),
                (4, 5, 7, 6),
                (6, 7, 1, 0),
                (0, 2, 4, 6),
                (1, 7, 5, 3),
            ]
            solid(
                "Nozzle | overlapping leaf",
                "Brushed titanium" if i % 3 else "Hot alloy",
                pts,
                faces,
                0.009,
            )
            pts = [
                polar(r, angle, z)
                for r, z in [(0.704, 4.38), (0.607, 4.90), (0.575, 4.90), (0.676, 4.38)]
                for angle in [mid - 0.023, mid + 0.023]
            ]
            solid("Nozzle | spine", "Gunmetal", pts, faces, 0.005)
            bulb("Nozzle | pin", "Nickel", polar(0.695, mid, 4.41), (0.032, 0.032, 0.04))

        def wing(t, f, dy=0):
            return (
                s * (0.65 + 6.22 * t),
                0.092 + 0.19 * t + dy,
                (-3 + 4.93 * t) * (1 - f) + (2.92 + 0.12 * t) * f,
            )

        for t0, t1 in [(0.21, 0.38), (0.386, 0.54), (0.546, 0.718), (0.728, 0.774), (0.944, 0.973)]:
            skin(
                "Wing | aileron skin",
                "Brushed titanium",
                [wing(t0, 0.822), wing(t1, 0.822), wing(t1, 1.018), wing(t0, 1.018)],
                (0, -0.113, 0),
                0.013,
            )
            skin(
                "Wing | hinge recess",
                "Gunmetal",
                [wing(t0, 0.781), wing(t1, 0.781), wing(t1, 0.819), wing(t0, 0.819)],
                (0, -0.072, 0),
            )
        for t in [0.32, 0.49, 0.68, 0.935]:
            bulb("Wing | actuator fairing", "Gunmetal", wing(t, 0.967, -0.103), (0.073, 0.085, 0.341))
            bulb("Wing | hinge cap", "Nickel", wing(t, 0.895), (0.041, 0.031, 0.105))
        for a, b in [(0.25, 0.45), (0.46, 0.66), (0.67, 0.755)]:
            skin(
                "Wing | slat",
                "Nickel",
                [wing(a, 0.0), wing(b, 0.0), wing(b, 0.033), wing(a, 0.033)],
                (0, -0.106, 0),
                0.012,
            )
        bulb("Wing | wingtip housing", "Gunmetal", (6.81 * s, 0.235, 3.118), (0.095, 0.102, 0.393))
        bulb("Wing | signal lens", "Enamel signal", (6.81 * s, 0.242, 3.47), (0.057, 0.071, 0.087))

        def fin(t, u, side):
            return (
                s * (1.02 + 0.94 * t - 0.068 + side * 0.092),
                0.42 + 2.54 * t,
                1.11 + 2.14 * t + (3.02 - 2.009 * t) * u,
            )

        for side in [-1, 1]:
            for l, h in [(0.085, 0.515), (0.623, 0.693), (0.95, 0.995)]:
                skin(
                    "Fin | rudder",
                    "Brushed titanium" if l < 0.1 else "Gunmetal",
                    [fin(l, 0.774, side), fin(l, 1.0, side), fin(h, 1.0, side), fin(h, 0.774, side)],
                    (-s * side * 0.049, 0, 0),
                )
            skin(
                "Fin | accent",
                "Enamel signal",
                [
                    fin(0.135, 0.116, side),
                    fin(0.135, 0.722, side),
                    fin(0.176, 0.705, side),
                    fin(0.176, 0.115, side),
                ],
                (-s * side * 0.042, 0, 0),
            )
        bulb("Fin | tip housing", "Gunmetal", (s * 1.887, 2.937, 3.80), (0.095, 0.072, 0.55))
        for j in range(5):
            z = 2.34 + j * 0.157
            y = 0.77 * math.sqrt(max(0.0, 1 - ((z + 0.08) / 4.32) ** 2))
            skin(
                "Nacelle | cooling louvre",
                "Brushed titanium",
                [
                    (s * 0.71, y - 0.014, z),
                    (s * 1.2, y - 0.014, z),
                    (s * 1.17, y + 0.018, z + 0.095),
                    (s * 0.74, y + 0.018, z + 0.095),
                ],
                (0, -0.064, 0),
            )
        skin(
            "Stabilizer | trailing edge",
            "Gunmetal",
            [
                (s * 1.3, 0.24, 4.52),
                (s * 3.84, 0.209, 4.962),
                (s * 3.822, 0.209, 5.126),
                (s * 1.29, 0.24, 4.84),
            ],
            (0, -0.107, 0),
            0.015,
        )
        for j in range(6):
            bulb(
                "Stabilizer | fastener",
                "Nickel",
                (s * (1.6 + j * 0.187), 0.245, 4.64 + j * 0.032),
                (0.021, 0.016, 0.021),
            )
    return len(group.objects)


def main():
    path = Path(bpy.data.filepath).resolve()
    if path.parent.name not in ("Surge", "Prism") or path.parent.parent != HOME / "build":
        raise ValueError("Check study location")
    if bpy.app.online_access or bpy.context.preferences.filepaths.use_scripts_auto_execute:
        raise ValueError("Use offline mode with automatic scripts disabled")
    if dependency_audit(bpy.data)["blocked"]:
        raise ValueError("Unresolved assets")
    module = bpy.context.preferences.addons["bl_ext.user_default.geo_scatter"].module
    manifest = Path(sys.modules[module].__file__).with_name("blender_manifest.toml")
    if tomllib.loads(manifest.read_text(encoding="utf-8-sig"))["version"] != "5.6.4":
        raise ValueError("Use the registered library build")
    sc = bpy.context.scene
    if sc["Project"] != "North Passage | " + path.parent.name or sc.render.fps != 24:
        raise ValueError("Unexpected flight")
    dest = path.with_name("Summit.blend")
    if path == dest:
        assert sc["Summit detail"] == 1
        assert (sc.render.resolution_x, sc.render.resolution_y) == (3840, 2160)
        assert sc.render.use_motion_blur and sc.render.motion_blur_position == "CENTER"
        assert len(sc.objects["North Passage | registered terrain"].data.polygons) == 2529280
        parts = bpy.data.collections["Summit | N-24 exterior"].objects
        assert len(parts) == sc["Summit panels"] and len(parts) > 160
        assert all(o.parent == sc.objects["N-24 | aircraft trajectory"] for o in parts)
        assert all(o.data.materials[0] and o.data.polygons for o in parts)
        for i in [1, 22, 230, 350, 480]:
            sc.frame_set(i)
            assert sc.camera.data.dof.focus_object == sc.objects["N-24 | aircraft trajectory"]
        print("Verified", path.parent.name, sc["Summit panels"], sc["Summit survey"], flush=True)
        return
    if dest.exists() or path.stem != path.parent.name:
        raise FileExistsError("Protect originals and prior revisions")
    sc["Summit panels"] = detail(sc)
    sc["Summit survey"] = json.dumps(mountain(sc))
    sc["Summit detail"] = 1
    sc["Parent digest"] = hashlib.sha256(path.read_bytes()).hexdigest()
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 3840, 2160, 100
    sc.cycles.samples = 16
    sc.cycles.use_adaptive_sampling = False
    sc.render.use_lock_interface = True
    sc.render.filepath = "//Summit-Review/Flight-"
    sc.render.image_settings.file_format = "OPEN_EXR"
    sc.render.image_settings.color_mode = "RGB"
    sc.render.image_settings.color_depth = "32"
    sc.render.image_settings.exr_codec = "ZIP"
    sc.frame_set(22 if path.parent.name == "Prism" else 350)
    print("Updated", sc["Summit panels"], sc["Summit survey"], flush=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(dest), compress=True)


if __name__ == "__main__":
    main()
