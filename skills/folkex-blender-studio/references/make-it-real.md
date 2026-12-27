# Make It Real

Make each surface, object and movement agree with the light, scale and camera in the shot. Keep the client's intent. A stylized cabin can have convincing water without becoming a photograph.

## Start with the source

Use this workflow as soon as someone asks for a more convincing image, render, animation, video, composite or interactive view. They can describe the problem in their own words. A request to analyze, teach or critique stays read-only. No background task watches files.

1. Identify the available source, authorized edits and delivery target. Prefer the editable scene, layers or timeline when available. Check originals, licenses, linked assets, cache versions and fonts first. Pause affected work on missing dependencies. Never send a file elsewhere just to get a better result.
2. Find the most visible contradiction at delivery size. A floating object needs contact, a plastic-looking coat needs material variation, a pasted-in element needs perspective, occlusion and light wrap. Select only relevant treatments. Keep intentional shape language and style.
3. Lock the composition, focal length, subject geometry and identity, markings, protected text, aspect, timing, sound and user interaction. Freeze a baseline. For moving work, include a sharp frame, fastest action, occlusion and a cut or loop seam. Preserve the original on disk.
4. Apply changes in a fresh working copy. Compare after each meaningful layer. Switch a layer off if it obscures readability, clips highlights, crawls in motion or exceeds the agreed budget.
5. Reopen the result. Deliver the edit, one matched pair and a short record of what ran, what changed and what still needs inspection. Label generated interpretation, mock footage and measured results accurately.

Commands below run from the skill folder. Replace the example paths with absolute paths when installed. Use a new destination each time. The specific local helpers cover a subset of media. Use the appropriate source editor for everything else.

## Illustration, graphic design and photographs

- Distinguish a request for finished colors from a request to **reimagine** a drawing as a real object. For an authorized reconstruction, use a capable image editor or reconstruct geometry in 3D. Preserve a traceable reference layer, contour, landmarks, perspective, brand colors, text and layout. Protect photographic identity and the factual content of documentary images. Confirm any consequential creative invention.
- Separate foreground, subject, receiving surface and background. Match the horizon, contact line, scale and key direction before adding fine detail. Shadows soften away from contact. Use broad rough highlights on worn materials and narrow reflections on polished edges. Match local noise, lens behavior and edge softness last. Composite protected type from its original layer.
- A single shaded illustration does not disclose hidden geometry or materials. Label an invented view as an interpretation. Avoid claiming recovery of missing information. For plain contrast and texture finishing, use the local still route below.

## Stills and finished video

For a trusted **opaque 8-bit SDR** PNG, JPEG or one progressive video shot, run the measured local finish. Use a current FFmpeg build with curves (PCHIP), CAS, PNG and libx264, available on PATH or via imageio-ffmpeg. The helper accepts MP4, MOV, MKV and WebM with one video stream and optional MP4-compatible audio. Review color tags and source quality first.

```sh
python scripts/finish.py input/packshot.jpg output/still
python scripts/finish.py input/shot.mp4 output/shot
python scripts/finish.py input/shot.mp4 output/tone-only --no-detail
```

The helper measures the 1st, 50th and 99th luma percentiles from one still or at most 40 samples about half a second apart in the first 20 seconds. It locks a bounded RGB curve and contrast-adaptive sharpening for the entire shot. Use `--no-tone` or `--no-detail` to isolate them. Flat fields may have no eligible treatment. It keeps size, requests timestamp passthrough and copies compatible audio streams. Video is re-encoded to H.264 4:2:0. Check actual timing, sound sync, fine lines and color afterward. A new PNG or MP4, a first-frame `Compare.png` and a local `Report.json` go in the destination.

Route alpha, HDR, log, high bit depth, ICC-managed work, odd-sized video, multiple views, chapters, subtitles and multi-shot edits through a color-managed editor. Sampling cannot certify an entire file or identify every transfer function. Never strip creative layers to make the command run. Check the full export for sensitive audio, data and metadata before sharing.

## Film, animation and visual effects

For a new reflection, falling snow, practical light or CG insert in existing footage, use the timeline, compositor or tracked scene. The finishing command alone cannot produce that edit.

1. Split on cuts. Establish lens distortion, frame rate, shutter interval, sensor noise and white balance. Solve camera motion or use a planar track on a rigid receiver. Test a grid for drift.
2. Place the insert in scene units. Reconstruct receiving geometry for occlusion, bounce and shadows. Derive the light direction and apparent size from existing shadows. Keep reflections tied to surface roughness and view angle.
3. Composite in linear light with the correct alpha convention. Use holdouts for foreground crossings. Derive blur from shutter and motion vectors, defocus from lens and depth. Match atmospheric depth, lens distortion, grain and the output transfer once.
4. For a rig or simulation, keep key poses, timing and contacts fixed. Review hair, fabric and particles forward at normal speed, then inspect fast motion frame by frame. Check loop seams, matte chatter, tracking slips, temporal noise, audio and lip sync. Use [shot planning](shot-planning.md) and [physics](physics.md) for detailed checks.

## Products, architecture and editable 3D

For a self-contained, trusted Cycles scene with a camera, verify dependencies first. Run in a separate Blender 5.3 session with scripts disabled and networking off.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python scripts/realize.py -- input/subject.blend output/studio --samples 64
```

- The helper classifies simple, default Principled shaders by name. Set the material custom property `folkex_surface` to aluminum, metal, brass, leather, rubber, glass, enamel, ceramic, stone, wood or fabric. Set it to `skip` to opt out. Check shared materials first. Changes affect all users in the copy. A glass finish gives a glossy coating. Model thickness, refraction and optical internals separately.
- Linked normal, roughness, metal and alpha inputs, animated materials and nondefault roughness or metal values are protected. Eligible materials get new roughness and metal values, with fine generated bump and roughness variation where appropriate. Inspect texel scale, silhouette, bevels, UV seams, edge wear and reflections at the final distance.
- The automatic lighting pass adds three area lights only to a plain world without scene lights. Use `--lighting keep` for authored light and architectural views, or `--lighting studio` for a selected product setup. Check the bounds of large floors and hidden objects. Compare `--no-surfaces` and `--no-detail` independently. Optional `--gpu` requires OptiX.
- Inspect `Before.png`, `After.png`, `Report.json` and the reopened `Realized.blend`. The copy directs future renders into its own frames folder. The helper checks missing images and libraries, linked projects, compositor file outputs and selected shot constraints. Audit caches, add-ons, external fonts, world settings, light animation and nonstandard shaders independently. Use the source editor for linked, sequencer, stereo or cropped work.

## Interactive scenes, games and web graphics

For Three.js WebGL, import the module in the visual component after scene loading. Pass the app's Three.js instance. The following example assumes the skill folder is beside the module importing it. Tune the light bounds and density to scene units. Render the HUD separately, especially with global tone mapping.

```js
import * as THREE from "three";
import {makeReal, frameStats} from "./scripts/make-real.mjs";

const pass = makeReal(THREE, {
  scene, renderer, quality: "high", center: [0, 2, 0], radius: 16,
  haze: {color: 0xb8c9cf, density: 0.015}, effects: {tone: false}
});
// Run the existing render loop and collect intervals in milliseconds.
// const report = frameStats(intervals);
console.log(pass.changes);
// Call pass.restore() after the comparison, before changing quality or leaving the view.
```

In an app keep the pass alive while rendering the enhanced view. Restore before reapplying or unloading. Protect a subtree with `userData.folkexSkip = true`. Exclude animated bindings, custom render hooks and HUD elements explicitly. A named stock MeshStandardMaterial can be cloned with revised surface values. Original textures stay shared. Review shader variants, render targets and memory when toggling. The module never creates a render loop or changes gameplay, camera paths or physics.

| Preset | Added sun shadow | Distance haze | Optional registered layers |
| --- | --- | --- | --- |
| low | Off | Off | Low-cost layers only |
| medium | 512 | If requested | Through medium |
| high | 1024 | If requested | Through high |
| ultra | 2048 | If requested | All eligible layers |

Lighting defaults to `auto`, adding sun and sky only when no light or environment exists. Use `keep` or explicit `add` as appropriate. Independent keys under `effects` include `surfaces`, `lighting`, `shadows`, `haze`, `tone` and registered layer names. Supply existing alternatives as `layers: {reflections: {before: flatWater, after: reflectiveWater, min: "high"}}`. The application owns those objects and their resources. Haze and tone respect existing fog and tone mapping. Other engines should implement equivalent native passes.

### Examples of selecting a treatment

| Shot | First intervention | Add only if the shot supports it | Failure to check |
| --- | --- | --- | --- |
| Winter rally | Separate powder, compacted tracks, tires and ice using height, normals and roughness. Ground the wheels. | Use a licensed winter environment, masked ice reflections, shallow snow scatter, headlight shafts and particles tied to wheel slip. | A mirrored snowbank, floating tires or spray at rest |
| Coastal flight | Separate the hull, glass, water and skyline. Match the sun to reflections and rough waves. | Place buildings by scale, foliage by altitude and slope, then clouds, exhaust shimmer and vapor when justified. | Reflections vanishing at screen edges or a flare behind a building |
| Mountain pass | Build relief at several spatial scales. Use distance extinction to separate ridges. | Test cascaded shadows, cloud volume, GPU particles and velocity-based blur separately. | Popping cascades, noisy skies or a blurred cockpit display |

These are production choices. Implement and verify scene-specific effects in the project before reporting them. The module supplies only the controls and defaults above.

For performance comparisons, lock resolution, weather, seed, renderer, route, inputs and timeline. Warm both paths, then record the same 20-second replay at each stage on target hardware. Report median and p95 frame intervals, device, visible artifacts and cost per added effect. A 60 Hz budget is about 16.67 ms. Reduce the most expensive failing pass first. Browser intervals measure elapsed time between callbacks. Use a separate timer to measure GPU cost. Never claim a mobile frame rate from a desktop preview.
