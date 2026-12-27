<p align="center">
  <img src="docs/preview/cover.png" width="100%" alt="Folkex Studio for Blender. Pip, a violet creature with a flower behind one ear, reaches for a butterfly.">
</p>

<p align="center"><strong>A Blender skill for Claude and Codex</strong><br>
Shape a character, give it a performance and build a world around it.</p>

<p align="center">
  <strong><a href="downloads/folkex-blender-studio.zip?raw=1">Download the skill ZIP</a></strong>
  &nbsp; · &nbsp; <a href="#install">Install</a>
  &nbsp; · &nbsp; <a href="#studio-gallery">Gallery</a>
  &nbsp; · &nbsp; <a href="docs/workflows.md#choose-a-guide">17 field guides</a>
</p>

## Studio gallery

Meet Pip. Can you spot the worried pose before you look at the mouth? Start with the ears, then watch the paws.

<a href="docs/preview/expression.png"><img src="docs/preview/expression.png" width="100%" alt="Three still poses of Pip. A tilted head shows curiosity, raised paws show delight, and folded paws with lowered ears show worry."></a>

<p align="center"><strong>01 &nbsp; Expression</strong> &nbsp; · &nbsp; Curious, delighted, worried<br>
<a href="skills/folkex-blender-studio/references/eyes.md">Check the gaze</a> &nbsp; · &nbsp; <a href="skills/folkex-blender-studio/references/rigging.md">Plan facial controls</a></p>

### Jump timing

<a href="docs/preview/hop.gif"><img src="docs/preview/hop.gif" width="100%" alt="Animated loop. Three versions of Pip crouch, spring and land at different times."></a>

<p align="center"><strong>02 &nbsp; Motion</strong> &nbsp; · &nbsp; 32 frames at 24 fps &nbsp; · &nbsp; <a href="docs/preview/motion.png">Still frame</a></p>

Watch the ears after the feet touch down. The same bounce starts at three different times. Each face holds one expression, so you can judge the weight of the landing from the body alone. [Inspect the loop in Blender](docs/workflows.md#play-the-hop).

<table>
<tr>
<td width="50%" valign="top">
<a href="docs/preview/form.png"><img width="100%" src="docs/preview/form.png" alt="Pip as a clay silhouette, with facial features, and with a groomed coat."></a>
<strong>03 &nbsp; Character form</strong><br>
Check the tilt and ear spacing in clay. Add colour and fur once the silhouette reads.
</td>
<td width="50%" valign="top">
<a href="docs/preview/coat.png"><img width="100%" src="docs/preview/coat.png" alt="Three spheres carry the same markings under bare pigment, short fur and swept guard hairs."></a>
<strong>04 &nbsp; Fur</strong><br>
Follow the colour boundary through the short pile. What changes when 23,000 guard hairs catch the light?
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="docs/preview/material.png"><img width="100%" src="docs/preview/material.png" alt="Three round swatches of speckled clay, glossy teal glaze and hammered copper."></a>
<strong>05 &nbsp; Materials</strong><br>
Keep the light fixed and compare the shape of its reflection on clay, glaze and hammered copper.
</td>
<td width="50%" valign="top">
<a href="docs/preview/environment.png"><img width="100%" src="docs/preview/environment.png" alt="A stepping-stone path through three stages of a miniature island, ending at a red-roofed cottage."></a>
<strong>06 &nbsp; Environment</strong><br>
Trace the path to the teal door as trees, flowers and a cottage fill the little island.
</td>
</tr>
</table>

All six studies share a camera, three lights and a linen floor. The bundled scripts create editable scenes and matching previews in Blender 5.3. [Rebuild the six studies](docs/workflows.md#rebuild-the-gallery) · [Explore the portrait garden](docs/workflows.md#portrait-garden)

### Seasonal landscapes

<a href="docs/preview/seasons.png"><img src="docs/preview/seasons.png" width="100%" alt="Three botanical spheres on linen. A flowering meadow, a bank of autumn leaves and an alpine ridge with pines and snow."></a>

<p align="center"><strong>Geo-Scatter</strong> &nbsp; · &nbsp; 36 models across nine systems &nbsp; · &nbsp; <a href="docs/workflows.md#botanical-environment">How we placed the trees</a></p>

When 21 pines crowded the ridge, we went back to 17 and placed each one by hand. The tallest tree anchors the skyline just left of centre. This gallery image uses 30 models from Scatter Pro and six from Gardener Pro. The finished artwork, Geo-Scatter setup and plant assets stay outside the downloads. [Artwork rights](docs/publishing.md#botanical-render-rights)

## Install

**[Get the skill ZIP](downloads/folkex-blender-studio.zip?raw=1)** or [inspect the source](skills/folkex-blender-studio/SKILL.md). Use the skill ZIP for the three options below. Extract the folder inside it for local installs. Public directory listings for Claude and ChatGPT are pending.

| Host | Setup and first use |
| --- | --- |
| Claude Code | Copy the folder into `~/.claude/skills/` and run `/folkex-blender-studio`. |
| Codex | Copy the folder into `~/.agents/skills/` and use `$folkex-blender-studio`. |
| Claude on the web | Upload the ZIP in the skills manager. Enable it and ask for a Blender critique. |

From a trusted checkout with Python 3.11+, install both local copies in one step.

```sh
python tools/skill.py install both
```

Use `claude` or `codex` in place of `both` for a single host. The installer leaves changed copies untouched. [Windows paths, updates and troubleshooting](docs/install.md)

**For renders**, the host needs access to Blender and a writable output folder. A hosted chat can help plan a shot or critique an image without access to your desktop.

[Support](https://folkex.com/contact) · [Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Safe scene inspection](SECURITY.md)

## Try it with your own work

**Direct a performance**

> My creature has just heard a familiar voice. Plan the ear turn, eye movement and weight shift before it takes a step. How could I test the timing with the sound off?

**Find a missing asset**

> Inspect this exercise archive and its extracted files in study-only mode. Tell me which textures are missing, where I would see the difference and what you could verify. Preserve the originals.

**Build a first scene**

> Make the three expression poses in a new folder. Save the editable Blender scene and a PNG. Reopen the scene and check whether the worried pose reads at phone size.

<details>
<summary><strong>Run the expression study directly in Blender</strong></summary>

Run from the repository root with Blender 5.3 on your path. Choose a fresh output folder.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- expression build/expressions
```

Open `Expression.blend` beside `Expression.png`. The cover is a custom pose. The command creates the three poses in the gallery. [Reopen and verify the studies](docs/workflows.md#verification)

</details>

---

**Folkex** · Public preview 0.1.2 · [Privacy](PRIVACY.md) · [Terms](TERMS.md) · [Support](https://folkex.com/contact) · [Test results](docs/review.md) · [Release review](docs/publishing.md) · [Changelog](CHANGELOG.md) · [Roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md)

Independent project. The Blender scripts and their Blender tests use [GPL-3.0-or-later](skills/folkex-blender-studio/LICENSES/GPL-3.0-or-later.txt). Guides and standalone tools use [MIT](skills/folkex-blender-studio/LICENSES/MIT.txt). See the [license map](LICENSE) for scope and artwork exclusions.
