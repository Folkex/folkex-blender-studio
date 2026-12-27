# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: GPL-3.0-or-later

"""Exercise the real Blender loader on synthetic files and a broken link."""
from pathlib import Path
import runpy
import tempfile

import bpy

assert bpy.app.background and not bpy.data.filepath and not bpy.app.online_access
assert not bpy.context.preferences.filepaths.use_scripts_auto_execute
source = Path(__file__).resolve().parents[1] / "skills" / "folkex-blender-studio" / "scripts" / "scene.py"
audit = runpy.run_path(str(source))["dependency_audit"]
bpy.context.preferences.filepaths.file_preview_type = "NONE"

with tempfile.TemporaryDirectory() as folder:
    directory = Path(folder)
    lib = directory / "Reference.blend"
    scene = directory / "Fixture.blend"
    texture = directory / "Original.png"
    bpy.data.libraries.write(str(lib), {bpy.context.object})
    bpy.ops.wm.read_factory_settings(use_empty=True)
    with bpy.data.libraries.load(str(lib), link=True) as (available, linked):
        linked.objects = [available.objects[0]]
    bpy.context.scene.collection.objects.link(linked.objects[0])
    image = bpy.data.images.new("Reference image", width=8, height=8)
    image.filepath_raw = str(texture)
    image.file_format = "PNG"
    image.save()
    image.use_fake_user = True
    bpy.ops.wm.save_as_mainfile(filepath=str(scene))
    assert not audit(bpy.data)["blocked"]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    lib.rename(directory / "Relocated.blend")
    texture.rename(directory / "Relocated.png")
    bpy.ops.wm.open_mainfile(filepath=str(scene), use_scripts=False, load_ui=False)
    report = audit(bpy.data)
    assert report["blocked"] and report["missing_data_count"] == 1, report
    assert len(report["libraries"]) == 1 and len(report["images"]) == 1, report
    assert not lib.exists() and not texture.exists()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    (directory / "Relocated.png").rename(texture)
    # The right filename alone is insufficient if the required object is missing.
    unrelated = bpy.data.objects.new("Unrelated", None)
    bpy.data.libraries.write(str(lib), {unrelated})
    bpy.ops.wm.open_mainfile(filepath=str(scene), use_scripts=False, load_ui=False)
    report = audit(bpy.data)
    assert report["blocked"] and report["missing_data_count"] == 1, report
    assert not report["libraries"][0]["missing_library"] and not report["images"], report
    bpy.ops.wm.read_factory_settings(use_empty=True)
    lib.rename(directory / "Unrelated.blend")
    (directory / "Relocated.blend").rename(lib)
    bpy.ops.wm.open_mainfile(filepath=str(scene), use_scripts=False, load_ui=False)
    assert not audit(bpy.data)["blocked"]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    print("PASS: missing references block the check until the original files return.")
