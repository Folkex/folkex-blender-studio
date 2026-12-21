<h1 align="center">Folkex Blender Studio</h1>

<p align="center">A Codex skill for character acting, fur and environments in Blender.</p>

<p align="center">
  <a href="#studio-gallery">Gallery</a> &nbsp; · &nbsp;
  <a href="#use-with-codex">Install</a> &nbsp; · &nbsp;
  <a href="#render-a-study">Render</a> &nbsp; · &nbsp;
  <a href="docs/workflows.md">Field guide</a>
</p>

<a href="docs/preview/expression.png"><img src="docs/preview/expression.png" width="100%" alt="Pip, a round violet creature with an apricot bib, tilts its head, grins with raised paws, then lowers its ears in worry."></a>

<p align="center"><strong>01 &nbsp; Expression</strong> &nbsp; / &nbsp; Curious, delighted, worried<br>
Watch how Pip’s ears and paws change the mood before you look at the mouth.</p>

## Studio gallery

One camera, three soft lights and a warm linen floor tie these six studies together. Each comes with a script that builds an editable scene in Blender 5.3. No external assets or paid add-ons are required.

<table>
<tr>
<td width="50%" valign="top">
<a href="docs/preview/form.png"><img width="100%" src="docs/preview/form.png" alt="Three stages of Pip, from a clay silhouette through painted features to a finished plush coat."></a>
<p><strong>02 &nbsp; Character form</strong><br>Follow Pip from a clay silhouette to painted features and a plush coat.</p>
</td>
<td width="50%" valign="top">
<a href="docs/preview/coat.png"><img width="100%" src="docs/preview/coat.png" alt="Three violet and apricot spheres with bare pigment, short pile and longer swept fibers."></a>
<p><strong>03 &nbsp; Fur</strong><br>Trace the same two colors through bare pigment, short pile and swept guard hairs.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="docs/preview/environment.png"><img width="100%" src="docs/preview/environment.png" alt="Three miniature islands show a stone path, layered pines and a cottage with a teal door and a flower border."></a>
<p><strong>04 &nbsp; Environment</strong><br>Keep the path in view as pines, a cottage and flowers fill the island.</p>
</td>
<td width="50%" valign="top">
<a href="docs/preview/material.png"><img width="100%" src="docs/preview/material.png" alt="Speckled clay, glazed teal ceramic and hammered copper on three equal spheres."></a>
<p><strong>05 &nbsp; Materials</strong><br>Compare reflections on speckled clay, teal glaze and hammered copper.</p>
</td>
</tr>
</table>

<a href="docs/preview/hop.gif"><img src="docs/preview/motion.png" width="100%" alt="Three phases of a hop. Pip compresses, lifts clear of the floor, then lands with ears out to the sides. Open to watch the loop."></a>

<p align="center"><strong>06 &nbsp; Motion</strong> &nbsp; / &nbsp; Anticipation, flight, landing<br>
<a href="docs/preview/hop.gif"><strong>Watch the 32-frame loop</strong></a> &nbsp; · &nbsp; 24 fps &nbsp; · &nbsp; 2.8 MB</p>

The three performers jump at different times. In Blender, scrub the middle character through landing and watch the ears settle after the feet touch down. Each performer keeps its own facial pose.

## Use with Codex

Copy the entire [skill folder](skills/folkex-blender-studio) to `~/.codex/skills/folkex-blender-studio`. On Windows, use `%USERPROFILE%\.codex\skills\folkex-blender-studio`. Keep the scripts, references and agent metadata together. Start a new session and try one of these requests.

**Build a study**

> Use $folkex-blender-studio to make the three expression poses. Save the Blender file and preview, then tell me which features make the worried pose readable at phone size.

**Inspect a scene**

> Use $folkex-blender-studio in study-only mode. Compare my exercise archive with the extracted files. List missing plants and textures by name and explain which parts of the shot they affect.

For a reference match, unresolved dependencies block the affected render. The skill preserves the source and asks before making any substitution. [See the inspection workflow](docs/workflows.md#inspect-a-project).

## Render a study

Run this from the repository root with Blender 5.3 on your path. You can also use the full path to the Blender executable. Choose a fresh output folder for each run.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/studio.py -- expression build/expressions
```

Open `build/expressions/Expression.blend` to edit the poses. Compare your render with `Expression.png` in the same folder. Change `expression` to `form`, `environment`, `material` or `motion` for the other studies. The [coat generator](skills/folkex-blender-studio/scripts/coat_test.py) builds the original swatches.

[All render commands](docs/workflows.md#rebuild-the-gallery) · [Full garden scene](docs/workflows.md#portrait-garden) · [Skill instructions](skills/folkex-blender-studio/SKILL.md)

## Check the work

Run the [reopening and dependency checks](docs/workflows.md#verification) to verify the saved scenes, hair counts, framing and loop boundary. The [field guide](docs/workflows.md#choose-a-guide) also covers anatomy, rigging, shot planning and physics.

---

**Folkex** &nbsp; · &nbsp; Private preview &nbsp; · &nbsp; [MIT license](LICENSE) &nbsp; · &nbsp; [Roadmap](docs/roadmap.md) &nbsp; · &nbsp; [Contributing](CONTRIBUTING.md) &nbsp; · &nbsp; [Changelog](CHANGELOG.md)

The license covers the original work in this repository. Lesson files, third-party libraries and private reports stay local.
