# Blender field guide

[Gallery](../README.md#studio-gallery) · [Rebuild](#rebuild-the-gallery) · [Inspect](#inspect-a-project) · [Reference guides](#choose-a-guide) · [Verification](#verification)

## Rebuild the gallery

Use an empty working directory for new outputs. The commands below run from the repository root with Blender 5.3. The examples use Cycles and contain their own geometry, lights and materials. No scene download, account or plug-in is required.

| Study | Generator argument | Editable file | What to look for |
| --- | --- | --- | --- |
| [Expression](preview/expression.png) | `expression` | `Expression.blend` | The brows, head angle and paws change together. The poses are static. |
| [Form](preview/form.png) | `form` | `Form.blend` | Compare the head shape before pigment, after detailing and after adding the coat. |
| [Fur](preview/coat.png) | Separate script | `Coat-Study.blend` | Two swatches share 82,000 short fibers. The third adds 23,000 guard hairs. |
| [Environment](preview/environment.png) | `environment` | `Environment.blend` | Compare the same stone path across three stages of planting and construction. |
| [Materials](preview/material.png) | `material` | `Material.blend` | Vary the shader roughness and bump strength on equal-sized spheres. |
| [Motion](preview/motion.png) | `motion` | `Motion.blend` | Inspect the staggered hop and delayed ear rotation. |

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- expression build/studio
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- form build/studio
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- environment build/studio
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- material build/studio
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- motion build/studio
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/coat_test.py -- build/coat
```

Each command writes a Blender source and matching PNG. The five [studio studies](../skills/folkex-blender-studio/scripts/studio.py) also accept `--width 720 --samples 8` for a faster preview or `--build-only` for a source without a render. The [original fur study](../skills/folkex-blender-studio/scripts/coat_test.py) uses its own render settings. Both generators draw from [the same stage](../skills/folkex-blender-studio/scripts/studio_stage.py).

### Play the hop

Open `build/studio/Motion.blend` and play frames 1–32 at 24 fps. The three performers share a bounce with offsets of 0, 13 and 23 frames. The first frame doubles as a pose comparison. Frame 33 repeats frame 1 for editing and stays outside the playback range. The facial poses are fixed. The bodies, heads, ears and paws use transform keyframes. This exercise covers timing and weight, with no skeletal rig or simulation.

[Watch the rendered loop](preview/hop.gif) or export the frame sequence with the following command. The gallery GIF uses 792 × 308 frames with eight samples per frame.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 build/studio/Motion.blend --python-expr "import bpy; s=bpy.context.scene; s.render.resolution_percentage=55; s.cycles.samples=8" -o //frames/hop-#### -a
```

## Portrait garden

[Cloverbank](preview/meadow.png) is a separate 9:16 environment. It has six editable collections, a path and two invisible subject markers. Change the seed in a fresh directory to compare planting under a fixed camera. The scene tests composition. Performance on a phone requires a separate device test.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/meadow.py -- build/garden --width 810 --samples 30 --seed 31
```

## Inspect a project

Use trusted local inputs. Keep the review folder outside the source library and out of Git. The study tools use Python 3.11+, bsdtar for supported archives and FFmpeg or imageio-ffmpeg for video. These are separate from the gallery generators.

```sh
python skills/folkex-blender-studio/scripts/catalog.py local/library review/audit
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/scene.py -- local/library review/audit
```

Read `review/audit/catalog.json` first. Resolve any archive differences or unreadable media before inspecting the affected scenes. Review `review/audit/scenes/` for missing linked data and image files. A missing dependency blocks the affected comparison. Check add-on versions, caches and source provenance separately. Recover originals, relink a copy, reopen it and recheck before rendering. Obtain explicit approval for each substitution.

## Choose a guide

| Guide | What you can verify |
| --- | --- |
| [Reference analysis](../skills/folkex-blender-studio/references/reference-analysis.md) | View selection, endpoint uncertainty, facial planes and negative space |
| [Limb blockout and symmetry](../skills/folkex-blender-studio/references/limb-blockout.md) | Stance, missing paws, mirror planes, transform checks and sculpt isolation after Join |
| [Head blockout](../skills/folkex-blender-studio/references/head-blockout.md) | Ear spacing, muzzle proportions and jaw masks |
| [Eye construction](../skills/folkex-blender-studio/references/eyes.md) | Lid contact, alignment and gaze |
| [Edge flow](../skills/folkex-blender-studio/references/edge-flow.md) | Loop placement, poles and deformation |
| [Sculpting and surface fitting](../skills/folkex-blender-studio/references/sculpting.md) | Brush footprints, protected regions, projection and uneven topology |
| [Anatomy](../skills/folkex-blender-studio/references/anatomy.md) | Skull landmarks, eye closure, silhouette and bending regions |
| [Rigging](../skills/folkex-blender-studio/references/rigging.md) | Control mappings, local axes, facial actions and skinning |
| [Quadruped movement](../skills/folkex-blender-studio/references/movement.md) | Support, toe roll, root travel and action timing |
| [Coat diagnosis](../skills/folkex-blender-studio/references/coat-diagnosis.md) | Guide direction, modifier order, attachment and pigmentation |
| [Surface continuity](../skills/folkex-blender-studio/references/surface.md) | UV distortion, material channels and glTF references |
| [Procedural sets](../skills/folkex-blender-studio/references/procedural-sets.md) | Roofs, walls, ground cover and foliage masks |
| [Physics](../skills/folkex-blender-studio/references/physics.md) | Constraints, deforming surfaces, field response and cache evidence |
| [Shot planning](../skills/folkex-blender-studio/references/shot-planning.md) | Attention across cuts, camera movement, compositing and sound |
| [Portrait environments](../skills/folkex-blender-studio/references/environment.md) | Sight lines, clear approaches and readable architectural silhouettes |
| [Character studies](../skills/folkex-blender-studio/references/character.md) | Anatomy checks, expression clearance, root color and groom direction |
| [Local lesson review](../skills/folkex-blender-studio/references/study.md) | Archive matches, timestamped samples and project structure |

## Verification

Run these checks after building the examples above. The dependency test deliberately breaks and restores links in a temporary fixture. The expected warnings identify a missing library and a missing object. Optional media and archive tests can skip when the tools are unavailable.

```sh
python -m unittest discover -s tests -v
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python tests/check_dependencies.py
blender --background --factory-startup --disable-autoexec --offline-mode build/garden/Meadow.blend --python-exit-code 1 --python tests/check_scene.py
blender --background --factory-startup --disable-autoexec --offline-mode build/coat/Coat-Study.blend --python-exit-code 1 --python tests/check_scene.py
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python tests/check_studio.py -- build/studio
```

The studio check reopens all five new scenes, compares lighting and camera settings, counts shared fibers and checks the hop across its playback boundary. Inspect the images as well, particularly the coat boundary and the distance between the highest ears and the frame edge.
