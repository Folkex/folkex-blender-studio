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

One camera, three soft lights and a warm linen floor tie the gallery together. Six editable studies run in Blender 5.3 alone. The [seasonal landscapes](#seasonal-landscapes) bring Geo-Scatter and two licensed plant libraries to the same stage.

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
<a href="docs/preview/material.png"><img width="100%" src="docs/preview/material.png" alt="Speckled clay, glazed teal ceramic and hammered copper on three equal spheres."></a>
<p><strong>04 &nbsp; Materials</strong><br>Compare reflections on speckled clay, teal glaze and hammered copper.</p>
</td>
<td width="50%" valign="top">
<a href="docs/preview/environment.png"><img width="100%" src="docs/preview/environment.png" alt="Three miniature islands show a stone path, layered pines and a cottage with a teal door and a flower border."></a>
<p><strong>05A &nbsp; Stylized environment</strong><br>Build an island from simple shapes. The included script keeps the path visible as the garden fills in.</p>
</td>
</tr>
</table>

### Seasonal landscapes

<a href="docs/preview/seasons.png"><img src="docs/preview/seasons.png" width="100%" alt="Three spheres on linen. Lavender, hydrangeas and poppies rise above a green meadow. Rust and amber leaves blanket the second sphere. Pines step down a snowy slope on the third."></a>

<p align="center"><strong>05B &nbsp; Geo-Scatter</strong> &nbsp; / &nbsp; Meadow, autumn, snow<br>
36 models &nbsp; · &nbsp; 9 systems &nbsp; · &nbsp; <a href="docs/workflows.md#botanical-environment">How it was made</a></p>

The meadow leaves room between flower clusters. Autumn closes those gaps with overlapping leaves. In winter, one tall pine anchors the ridge and smaller trees lead the eye down the slope. We used Geo-Scatter’s manual placement tools to preserve that silhouette across all 17 pines.

This study is available as a render only. The linked scene and the licensed <strong>Scatter Pro</strong> and <strong>Gardener Pro</strong> libraries stay private.

### Jump timing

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

The MIT license covers the original code and documentation. The botanical preview illustrates a project made with separately licensed assets. Those assets remain subject to their owners’ terms.
