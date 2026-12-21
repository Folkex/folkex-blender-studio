# Folkex Blender Studio

A skill for studying Blender projects and making original characters and environments. Build an editable portrait garden, test how fur follows a color boundary, or compare a local tutorial with its exercise files.

**Private preview · Published by Folkex when ready · MIT**

<table>
<tr>
<td width="36%"><img src="docs/preview/meadow.png" alt="A grass-roof cottage with a teal arched door and a clear foreground path"></td>
<td valign="top">
<h3>Cloverbank</h3>
<p>A compact garden set for a portrait screen. Six collections separate the landscape, architecture, lighting and foreground. Two camera marks keep space for a moving subject. Change the seed to vary the planting.</p>
<h3>Coat study</h3>
<img src="docs/preview/coat.png" alt="Bare, short-pile and directional-fur swatches in violet and apricot">
<p>Compare pigment, short pile and directional fibers under one camera. The two furry samples share the same undercoat.</p>
</td>
</tr>
</table>

Both examples are generated from source with Blender alone. The repository includes two original previews. Generate the editable files locally with the commands below. No course, paid add-on, external model or account is needed to run the examples once you have the code.

## Use the skill

Copy [the skill folder](skills/folkex-blender-studio) with its scripts, references and agent metadata into the skills directory of a compatible agent. For a local Codex installation, place the directory at `~/.codex/skills/folkex-blender-studio`. Keep the existing folder intact if you have a modified version. Start a new session and try one of these requests.

- “Use $folkex-blender-studio for study only. Compare the eyelid action in the lesson with the supplied rig. Identify any evidence we are missing.”
- “Use $folkex-blender-studio to build a 9:16 cottage garden and check the view from the entrance to the foreground.”
- “Use $folkex-blender-studio to test whether a two-color marking survives a change in fur length.”
- “Use $folkex-blender-studio to compare my local exercise archives with the extracted files and identify which scenes need a closer look.”

Read the [skill instructions](skills/folkex-blender-studio/SKILL.md) for the full workflow. The scripts also work independently from a shell.

## Generate the examples

Run from the repository root with Blender 5.3 on PATH. On systems without a `blender` command, use the executable's full path. Choose a new output directory for each run.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/meadow.py -- build/garden --width 810 --samples 30
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/coat_test.py -- build/coat
```

Open `build/garden/Meadow.blend` and `build/coat/Coat-Study.blend` in Blender. Each has a matching PNG next to it. Use `--width 405 --samples 8` for a smaller garden preview. The example is a static Cycles set. Mobile performance, rigging and gameplay integration remain separate tests.

## Explore the workflows

For a reference reproduction, missing assets block the comparison. The scene inspector writes the missing items to the local report and exits with an error. Recover the original dependencies before rendering. Obtain explicit approval for any substitution.

| Guide | What you can verify |
| --- | --- |
| [Reference analysis](skills/folkex-blender-studio/references/reference-analysis.md) | View selection, endpoint uncertainty, facial planes and negative space |
| [Limb blockout and symmetry](skills/folkex-blender-studio/references/limb-blockout.md) | Stance, missing paws, mirror planes, transform checks and sculpt isolation after Join |
| [Sculpting and surface fitting](skills/folkex-blender-studio/references/sculpting.md) | Brush footprints, protected regions, projection and uneven topology |
| [Anatomy](skills/folkex-blender-studio/references/anatomy.md) | Skull landmarks, eye closure, silhouette and bending regions |
| [Rigging](skills/folkex-blender-studio/references/rigging.md) | Control mappings, local axes, facial actions and skinning |
| [Quadruped movement](skills/folkex-blender-studio/references/movement.md) | Support, toe roll, root travel and action timing |
| [Coat diagnosis](skills/folkex-blender-studio/references/coat-diagnosis.md) | Guide direction, modifier order, attachment and pigmentation |
| [Surface continuity](skills/folkex-blender-studio/references/surface.md) | UV distortion, material channels and glTF references |
| [Procedural sets](skills/folkex-blender-studio/references/procedural-sets.md) | Roofs, walls, ground cover and foliage masks |
| [Physics](skills/folkex-blender-studio/references/physics.md) | Constraints, deforming surfaces, field response and cache evidence |
| [Shot planning](skills/folkex-blender-studio/references/shot-planning.md) | Attention across cuts, camera movement, compositing and sound |
| [Portrait environments](skills/folkex-blender-studio/references/environment.md) | Sight lines, clear approaches and readable architectural silhouettes |
| [Character studies](skills/folkex-blender-studio/references/character.md) | Anatomy checks, expression clearance, root color and groom direction |
| [Local lesson review](skills/folkex-blender-studio/references/study.md) | Archive matches, timestamped samples and project structure |

The optional study tools use Python 3.11+, FFmpeg or imageio-ffmpeg for video, and bsdtar for supported archive formats. They work with local inputs. Keep study material and reports outside Git. Read only trusted files. Exercise projects can reference missing resources or depend on older versions of Blender.

## Check the work

```sh
python -m unittest discover -s tests -v
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python tests/check_dependencies.py
blender --background --factory-startup --disable-autoexec --offline-mode build/garden/Meadow.blend --python-exit-code 1 --python tests/check_scene.py
blender --background --factory-startup --disable-autoexec --offline-mode build/coat/Coat-Study.blend --python-exit-code 1 --python tests/check_scene.py
```

The first command creates isolated fixtures. Tests for optional tools are skipped when those tools are unavailable. The last two commands reopen the generated sources and check camera coverage, shared fibers and dependencies.

[Roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Copyright © 2026 Folkex. The license covers the original work in this repository. Users supply their own learning material.
