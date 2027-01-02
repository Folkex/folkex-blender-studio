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

### Automatic video depth

When asked for depth from a video, use the registered local installation. Begin with a trusted source and a fresh output directory. Run one of these commands from the skill folder.

```sh
python scripts/depth.py input/shot.mov output/plate
python scripts/finish.py input/shot.mov output/air --auto-depth --density 0.30 --air A9C8E2
```

The first command produces a silent grayscale `Depth.mp4` and `Estimate.json`. The second also delivers `After.mp4`, a matched first frame in `Compare.png` and a finishing report. Add `--no-tone --no-detail` to isolate atmospheric perspective. Use `--depth output/plate/Depth.mp4` for later adjustments without re-running inference. Preserve original audio when supported and verify it after encoding.

- Dark means near. Light means far. The map is an 8-bit relative estimate for compositing. It cannot measure metres or recover hidden surfaces. Use the same convention throughout the composite.
- Check an early, middle and late frame. Inspect fine edges, wheels, hair, glass, motion blur and occlusion at playback speed. Review each reported cut and any flash. Prefer separate shots. The detector can miss cuts or mistake a flash for one.
- The worker aligns overlapping batches against ten shared pictures and uses one percentile range per detected shot. The output has the displayed source dimensions. Inference uses a smaller image. Try `--size 322` for more detail or `--size 196` for less GPU memory. Valid sizes are multiples of 14 from 140 through 518. Default 266.
- Choose one progressive, opaque, fixed-size video with a supported zero-based clock, up to 36,000 frames. Use square pixels. Split long or edited media first. The reader accepts local MP4, MOV, M4V, MKV, WebM, AVI, TS, MTS, M2TS, MPEG, MPG, FLV and WMV containers when the installed decoder supports the stream. It compares all output times and durations, including variable frame rates. A matching clock alone cannot verify registration.
- Depth-only inference accepts certain high-bit-depth sources. Tagged BT.2020 PQ and HLG need FFmpeg with zscale and tonemap to prepare a temporary inference view. Keep the original color-managed master. For delivery use the native editor for HDR, log, alpha, interlacing, embedded captions or complex audio. Automatic finishing requires even-sized 8-bit SDR footage.

### Local video depth setup

Use a trusted local directory outside the repository. Obtain the following separately with the owner's authorization. The integration does not download weights or send frames over the network.

1. Use Python 3.11+ for the host with a recent FFmpeg on PATH or via imageio-ffmpeg. FFmpeg must support `framecrc`, `-enc_time_base demux` and the filters above. Use the host for all commands in this guide.
2. In the installation root put the official [Video Depth Anything source](https://github.com/DepthAnything/Video-Depth-Anything/tree/4f5ae23172ba60fd7bc11ef671cca678842c7072) at `source/`. Check out revision `4f5ae23172ba60fd7bc11ef671cca678842c7072`. Keep the Python sources intact.
3. Place [the official Small checkpoint](https://huggingface.co/depth-anything/Video-Depth-Anything-Small/blob/256875362cff76724b920335dfb4b29dd611f66e/video_depth_anything_vits.pth) at `weights/video_depth_anything_vits.pth`. SHA-256 must be `13379300b739e659f076a59d52e9801bd8d38c541a7e71f73bbca4dcfb013609`. The worker checks the source modules and weights before inference. Trust the interpreter and packages independently. [Upstream licensing](https://github.com/DepthAnything/Video-Depth-Anything#license) covers code and Small under Apache-2.0. Other checkpoints have separate terms and are unsupported here.
4. Create a separate Python 3.11 environment at `python/` under the root. Use its own pip for `source/requirements.txt` and `av==14.2.0` with libx264. Choose matching trusted PyTorch wheels for your platform. The tested Windows runtime uses torch 2.1.1+cu121, torchvision 0.16.1+cu121, xformers 0.0.23 and NumPy 1.24.0. Run that interpreter's `-m pip check`. Keep the model environment separate from Blender and the host FFmpeg.
5. From the skill folder run `python scripts/depth.py input/shot.mp4 output/check --home "/absolute/path/to/installation" --remember`. This saves the root after a successful run. Omit `--remember` for one-time use. Lookup order is `--home`, `FOLKEX_VDA_HOME`, then `~/.config/folkex/video-depth.json`. Both desktop hosts can read the same user setting.

Allow scratch space for one 32-bit float per working pixel per frame plus the output. Verify the reported device, working dimensions, boundaries and frame count. If the runtime is missing, provide the setup steps. Never invent a depth map from the image brightness.

### Fog, sun shafts and focus

For a single progressive 8-bit SDR clip, use the [local video depth runtime](#local-video-depth-setup) for both estimation and compositing. Supply a matching plate if available. Omitting `--depth` estimates one from the source and retains it in the result. Never replace a missing required pass in a reference job. The existing FFmpeg haze pass below remains available independently.

```sh
python scripts/atmosphere.py input/road.mp4 output/day --depth input/Depth.mp4 --fog .18 --rays 1.55 --sun .105 -.055 --horizon .52 --focus .8 --aperture 8 --breakdown
python scripts/atmosphere.py input/shot.mp4 output/focus --fog 0 --rays 0 --focus .24 --aperture 6
```

1. Match the horizon to its fraction of frame height. Set `--sun X Y` in frame fractions from the top left. Values outside 0 to 1 place the light offscreen. Use the direction of visible light and shadows, and identify a creative guess. The light stays fixed in frame. Split shots or use a tracked composite for substantial camera turns.
2. `--fog` and `--rays` range from 0 to 3. Use zero for any effect outside scope. The compositor integrates 16 samples through a moving, height-dependent medium in approximate linear light. Five projected visibility checks per sample estimate occlusion. The shaft pattern simulates openings outside the shot. It cannot reconstruct unseen blockers or physically measured weather.
3. Read the depth at the subject. Set `--focus` from 0 near to 1 far. For a reversed external plate use `--near-white`. Focus stays fixed. `--aperture` sets the maximum disk radius at 1080p, from 0 to 24 pixels, scaled with image height and capped at 22 working pixels. Zero disables defocus. Separate near and far filters reduce bleeding. Check foliage, glass and subject boundaries. This is an artistic blur control rather than an f-number.
4. Inspect `After.mp4`, `Compare.png` and `Report.json`. The optional `--breakdown` exports each active pass on the original picture as `Fog.mp4`, `Rays.mp4` and `Focus.mp4`. Compare the same frames while moving, especially at occlusions. Every movie must match the input clock. Audio is stream copied when present and compatible with MP4.

### Dust, lens flare and automatic exposure

Use the same original movie and registered depth plate as the previous pass. Reuse the previous fog, sun, horizon, focus and aperture settings from its report. Applying those again to an already graded movie would double the effects. Use `--fog 0 --rays 0 --aperture 0` when only camera effects are requested. The three new effects start disabled.

```sh
python scripts/atmosphere.py input/road.mp4 output/camera --depth input/Depth.mp4 --fog .18 --rays 1.55 --sun .105 -.055 --horizon .52 --focus .8 --aperture 8 --dust 1.95 --travel .14 --flare 1.85 --auto-exposure --camera-layers
```

- Start with low `--dust` (0 to 4). A persistent cloud moves through gaps in the light, with occlusion checked against the visible surface. `--travel` adds forward motion from 0 to 1 relative units per second. Use zero for a locked camera. Check the brightest particles at playback speed and again after compression. A moving subject or a camera turn may require a tracked 3D pass.
- Set `--flare` (0 to 3) to taste. Source highlights contribute bloom. The chosen sun position sets the axis of the simulated lens reflections. An offscreen source uses visibility at the nearest frame edge. Keep glare off text and important detail. These are artistic optics for an SDR picture.
- `--auto-exposure` meters the atmospheric composite before particle glints and flare. Log-average luminance favors the center. Adaptation darkens faster than it brightens and uses actual frame intervals. `--ev-bias` offsets the target by up to one stop in either direction. Total gain is limited to ±1.5 stops. Check `Exposure.csv` for time, luminance and target versus applied stops. Treat each cut separately.
- `--camera-layers` saves each active camera effect on the same atmospheric base. Compare `Dust.mp4`, `Flare.mp4` and `Exposure.mp4` against that base. `After.mp4` combines everything. Use `--breakdown` to include the individual atmosphere passes too.

### Tracking and finishing

Use the original SDR shot, its own registered depth movie and the [local video depth environment](#local-video-depth-setup) including OpenCV. Split edits first. Use separate source renders for editable 3D scenes. The following command extends the preceding road settings. Remove any unwanted effects and explicitly zero the earlier default fog, rays and aperture for a finishing-only request.

```sh
python scripts/atmosphere.py input/road.mp4 output/track --depth input/Depth.mp4 --fog .18 --rays 1.55 --sun .105 -.055 --horizon .52 --focus .8 --aperture 8 --dust 1.95 --flare 1.85 --auto-exposure --track-camera --shadows .73 --grade .94 --optics .86 --finish-layers
```

- `--track-camera` replaces manual travel with an estimate. Forward and backward flow reject inconsistent points. A robust fit uses relative disparity to separate radial expansion from lateral movement and roll. Orientation offsets re-anchor during forward travel to contain drift. Light, flare and particle placement follow these local estimates. This does not stabilize the source or recover metric speed, focal length or a global 3D camera path.
- Inspect `Tracking.csv`. The first observation initializes the tracker. Later rows show tracked or held intervals, accepted feature counts, median model residual in source pixels, normalized local offsets, roll in radians and relative travel. Low support holds pose and stops forward advance. Review these intervals and flag drift, independently moving objects and scene cuts. Use a dedicated matchmove for camera reconstruction.
- `--shadows` combines soft occlusion from depth samples toward the light with a simulated moving cloud shadow. It protects the far sky and existing dark regions. Check passing foliage, moving vehicles and the horizon. Hidden geometry and actual cloud cover are unknown.
- `--grade` adds contrast, cooler shadows and warm highlights. `--optics` applies gentle barrel distortion, RGB separation and falloff near the edges. All three sliders run from 0 to 1 and default to zero. Keep optics off for pixel registration or composite protected titles and instruments afterward.
- `--finish-layers` saves `Tracking.mp4` with fourfold flow vectors, `Shadows.mp4` on the ungraded source and `Grade.mp4` immediately before lens distortion when those effects are active. Compare the last file with `After.mp4` at the same timestamp. The overlay is diagnostic only. Use a matching before-and-after view, inspect motion at speed and report what remains untested. Offline processing time is independent of game frame rate.

### Atmospheric depth in finished footage

When distance separation is the problem and a registered depth plate is available, use the distance pass. Read the plate convention first. Black near and white far is the default. With a white-near matte add `--near-white`. Prefer a rendered distance pass for editable scenes. Use automatic video depth for original footage without a plate. For a missing required original, request the matching export. Review hair, glass, reflections, cuts and fast occlusions manually.

```sh
python scripts/finish.py input/shot.mp4 output/haze --depth input/distance.mp4 --density 1.1 --air B6CEE3 --no-tone --no-detail
```

Use a registered, opaque grayscale plate in an accepted SDR format. Supply a still for a still or a video for a video. Bake rotation and square pixels, use a consistent distance range and keep the same start, time base and frame count. Prefer a lossless matte for edges. The helper checks displayed dimensions and compares all decoded frame times and durations up to 36,000 frames. It rechecks encoded timing and maps audio only from the source picture. Review content alignment separately. A wrong camera can still have the right timestamps.

The pass blends toward the six-digit RGB air color by `1 - exp(-density * distance)` in approximate linear light using a fixed gamma of 2.2. Distance ranges from zero to one. At density 1, the farthest pixels receive about 63 percent of the air color. Start near 0.3 when haze already exists and check near blacks before increasing it. Compare a measured frame, an occlusion and the end of the shot. The two disabled switches isolate depth. Enable detail or tone separately if needed. This approximation does not solve volumetric lighting, cast shadows, or recover an unseen background.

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

### Present the complete change

For each game release, show the original game beside the fully enhanced result first. Use a clear matched still and a short, silent clip that reveals the upgrade during continuous motion. Show only Before and After on the artwork. Keep the input, simulation time, camera, vehicle pose and crop identical. Preserve gameplay and the live HUD. Check its state separately when capturing the game canvas.

Use footage from the actual game with permission. Never weaken the original or add effects solely to the enhanced recording. If the original is missing, flag the missing source before comparing. Check all frames through the reveal, including rapid turns. Keep timings, diagnostic views and previous releases in the technical review. See the [three published examples](https://github.com/Folkex/folkex-blender-studio#make-it-real).

### Moving scene procedure

1. Establish metres per unit and preserve the collision sampler. Shape one visual bank. Check wing clearance, its neutral silhouette and the water boundary before adding surface detail.
2. Sample the final triangles for planting and slab supports. Separate overhangs from unsupported rocks. Check colour, normals and roughness on the same patch. Attach moving wear in the vehicle frame.
3. Group native vegetation by slope and shelter. Count active instances separately from projected roots. Use an occluded mask to estimate canopy coverage. Keep identical depth and colour deformation.
4. Plan building footprints, useful voids and heights before setting the bay count. Derive both the wall returns and the reflection profile from the same masses. Check room light and reflected light separately. Share lane positions with wakes and glass.
5. Project cloud attenuation in world coordinates. Combine batches only when mesh, material, depth and shadow state agree. Exercise the budget policy at full speed without recording. Measure sustained performance again on every target platform.

Keep the cold return test. On an exact-image mismatch, report the affected channel count, peak delta and pose equality. Use a stationary redraw series before blaming a feature switch. Compare with a separate warmed run at the same pose. See the [reproduction commands](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#cold-and-warmed-pixel-checks).

[Review the three cumulative comparisons and per-version switches](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-095-to-0110). The [editable examples](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real) include the Blender generator and the offline reproduction commands.

### Route review

Ask which camera, gameplay state and display budget define a successful upgrade. Keep one input tape with identical weather, seed, colour transform and UI. Run an untouched original and a reference build with separate, disposable visual layers. The [three 0.80 to 0.95 studies](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-080-to-095) illustrate this workflow.

| Concern | Start with | Verify before moving on |
| --- | --- | --- |
| Material scale | [Stone projections](../scripts/lithology.mjs) and [vehicle panels](../scripts/patina.mjs) | Use measured repeats in the terrain frame and a rigid local frame on moving panels. Check one doubled instance, one banked subject, the roughness channel and the wet line. |
| Cliffs and talus | [Bank geometry](../scripts/highlands.mjs) | Inspect a neutral outline from the near turn and a far bend. Check burial, edge contacts and flight clearance separately. Keep surface queries authoritative. |
| Vegetation | [Root selection and crowns](../scripts/woodland.mjs) | Anchor on the actual triangles. Group by root and moisture, screen out road and water, then check projected-size transitions and depth motion. The Blender source bakes eleven original crowns, including three wind-damaged variants. |
| Buildings | [Wall grids and rooms](../scripts/harbour.mjs) and [quay fixtures](../scripts/waterfront.mjs) | Measure width and depth separately. Check actual arc lengths, canopy seats, door heights, interior stability, glass beyond the image edge and reflected pier contact. |
| Light and route cost | [Shared daylight](../scripts/alpine-light.mjs), [winter response](../scripts/winter.mjs) and [distance controls](../scripts/realtime.mjs) | Align environment and shadow directions. Check fog and blur separately. Compare High in AB, BA, AB order with warm-up, then test manual presets, Auto and real devices. |

Report p95, median, late intervals, passes, triangles and texture estimates alongside the device. Keep all three timing pairs. Record pixel differences separately from state drift. A narrow timing difference on one desktop is weak evidence of a speed gain. Capture comparison films separately. Use host-owned or licensed maps and keep the private references outside published reports.

### Materials and visibility

For Three.js, identify a host surface and one repeatable pose. Use the [0.80 scene checks](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#outdoor-materials-and-visibility) for an example. Check resource provenance, scale and dependencies before changing a scene. Keep an original bypass and a release-to-release comparison.

| Subject | Start with | Review in motion |
| --- | --- | --- |
| Valley walls | [lithology](../scripts/lithology.mjs) and [highlands](../scripts/highlands.mjs) | Check metre scale, joint direction, coarse silhouette and broken banks before adding micro detail. Preserve collision geometry. |
| Paint and snow | [patina](../scripts/patina.mjs) and [winter](../scripts/winter.mjs) | Follow the canopy highlight through a turn. Inspect track adhesion at the tyre exit and during slip. |
| Vegetation | [woodland](../scripts/woodland.mjs) | Fit roots to triangles. Check thinning, sun-facing snow and the depth pass through the moving detail band. |
| Port | [harbour](../scripts/harbour.mjs) and [waterfront](../scripts/waterfront.mjs) | Match bays to openings and reflected heights to opposing lots. Verify deck and wing clearance. |
| Lighting and cost | [alpine-light](../scripts/alpine-light.mjs) and [realtime](../scripts/realtime.mjs) | Set the same sun direction across passes. Budget camera-visible detail by distance and run every tier on target hardware. |

The skill ships original tree meshes. Host stone maps are supplied separately. The offline example includes [Rock Face 03](https://polyhaven.com/a/rock_face_03) under [CC0](https://polyhaven.com/license). Retain an asset record and avoid copying private source media into reports.

### Environment workflow

Work in metres in the examples. Route station increases along negative Z. Supply a surface query when using a different terrain. Keep ownership of shared textures and simulation data in the host. Check each feature with an independent switch, then replay the combined view.

**Terrain distance bands.** Use [highlands.mjs](../scripts/highlands.mjs) with your route centre function. Call `update(station,tier,enabled)` before drawing. Shared rows retain all bank vertices at transitions. Inspect the far skyline while crossing a 200 m boundary. Widen the rear margin for reverse views. [See 0.51.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v51).

**Jointed valley cliffs.** Choose `highlands(THREE,bend,{scarps:true})` for a steep pass. Use its returned planting sites on the displaced surface. Recheck wing clearance in turns before accepting a different bend. Compare cliff shadows and the bare ridge with mist disabled. [See 0.52.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v52).

**Triplanar mineral relief.** Attach `mineralFinish(THREE, material)` to a shared, static, world-aligned MeshStandardMaterial after installing its existing material hooks. Use `update(true)` to enable the tile. Its mipmaps and distance fade limit shimmer. Dispose it before releasing the material. [See 0.53.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v53).

**Riverbank boulders and scree.** Use `scree(THREE, valley)` with the escarpment variant. Parent the returned root beside the banks, call `update(station, enabled)` and dispose the layer before the source valley. Pick barycentric surface points and bury each pivot slightly. Inspect steep faces in side light. Match the draw ranges to the route speed and sight distance. [See 0.54.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v54).

**Wet stone and alpine deposits.** Use the second argument of `mineralFinish.update(relief, deposits)` and the third argument of `scree.update(station, enabled, deposits)` together. Recalibrate the height bands for the local water datum, climate and model scale. The masks describe static accumulation and wear. [See 0.55.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v55).

**Surface planting.** Call `planting(trunks, position, center, columns)` in [woodland.mjs](../scripts/woodland.mjs) for the one-metre rally grid starting at station −30. Move every detail level with the same offsets. For another mesh use its own triangle diagonal and transform to terrain space before querying height. [See 0.56.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v56).

**Alpine conifer varieties.** Use `conifer(kind, young, simple)` to obtain triangle positions and vertex colours. Supply the actual tree rows and shared surface offsets to `nursery(THREE, trunks, offsets, detail)`. Change the clustering seed independently of the route. Test the canopy at both driving distance and full stop. [See 0.57.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v57).

**Riparian shrubs and grasses.** Build `understory(THREE, banks)` with the two full resolution indexed meshes before reducing terrain detail. Update it after lighting with station, switch and view range. Exclude water and cliff faces using `habitat`. Check for ground contact before extending the planting radius. [See 0.58.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v58).

**Snow-laden branches.** Feed `nursery.update` the replay seconds and snow switch after the surface-binding flag. Pass the same deformation to the cascaded shadow material. Use the world normal and local fan coordinates to separate exposed snow from dark foliage. Recheck branch bases after wind changes. [See 0.59.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v59).

**Continuous tree transitions.** Use `treeDistances(tier)` from [budget.mjs](../scripts/budget.mjs) and pass the final fade flag to the nursery. Keep enough overlap for both representations throughout each cache cell. Check the distant canopy while steering. Screen-door dithering can shimmer at low resolution. Ultra retains all full crowns. [See 0.60.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v60).

**Waterfront districts.** Use `districtPlan(seed,half,blocks)` in [harbour.mjs](../scripts/harbour.mjs). With `harbour(THREE,{districts:true})`, pass its lots to the waterfront module so roofs and street fronts follow the same plan. Preserve the flight channel, traffic lanes and cross-street clearances. This example uses straight banks. [See 0.61.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v61).

**Five architectural profiles.** Use `skyline(lot)` on the district plan. Preserve local heights and lot boundaries as you fit profiles. Keep round bands separate from box ledges and suppress the old hull trim while the replacement is visible. Verify bridge approach clearance, roof overlap and the reflection pass. [See 0.62.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v62).

**Parallax rooms and glazing.** Enable `rooms` and `windows` on the district harbour. The fragment shader projects into one box per pane, locking light choices to tower and cell. Use wall-local UVs with integer horizontal repeats on round walls. Measure window shimmer from a grazing view. [See 0.63.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v63).

**Bridge spans and promenades.** Use `streetPlan(side)` with the default 54 m half-channel in [waterfront.mjs](../scripts/waterfront.mjs). Enable streets with the district and waterfront layers. Recompute approach exclusions and kerb positions before changing the bridge spacing. Keep moving traffic in its reserved lanes. [See 0.64.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v64).

**Valley clarity and environment gallery.** Use `rigidBatches(THREE, root, accept)` from [trim.mjs](../scripts/trim.mjs) only for static, opaque, UV-mapped parts with matching draw state and a shared local pivot. Exclude animation, negative scales, skinning, morphs, custom attributes and interactions. Call `update(true)` before drawing, bypass before editing and dispose before removing source geometry. Batching changes the coordinates of object-space textures. Tune the [exposure cap](../scripts/speed.mjs) against the next visible turn. Compare fixed levels before enabling adaptive changes. [See 0.65.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v65).

**Winter ridges.** Create `winterRange(THREE, center, heightAt)` on a 790 m course using the actual terrain query for the roadside stones. Move the closing ridge beyond the finish for longer routes. Keep clearance behind the treeline and check the side view for clipping. [Ice Run](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#snowy-escarpments).

### Surface and habitat checks

The worked routes use metres. Keep effect state independent of the input tape. Compare a sharp close view, a bank or turn and a distant shot. Treat scans as assets with their own permissions. The host supplies texture maps and retains ownership unless the loader below created them. Record source, nominal width, resampling, working colour space and memory cost.

**Scanned stone at metre scale.** Use [stoneSet and outcrop](../scripts/lithology.mjs) with your authorized colour, OpenGL normal and packed linear AO / roughness / height textures. Await the loader, attach to the final static material once and supply width in metres. Dispose the hook before its textures. Packed examples are separate from the installed skill. [See 0.66.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v66).

**Fractured valley ridges.** Use `fractureBelts(THREE, valley, bend)` in [highlands.mjs](../scripts/highlands.mjs) with a static, metre-scale escarpment. Update from the same station as the camera. Include the group in the shadow pass. Check corridor clearance on the actual turns and keep the shared wall material alive until disposal. [See 0.67.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v67).

**Cross-grain mineral layers.** Set the second argument of `outcrop.update(scan, blend)` to enable the relief mix. Preserve world coordinates. The 2.7 m photograph supplies native grain. Two enlarged samples at approximately 29 and 84 m are artistic variation, so avoid using those bands as measured geology. [See 0.68.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v68).

**Broken stone and snow caps.** Generate `talusMesh(THREE, family)` from [highlands.mjs](../scripts/highlands.mjs) for 0 loose fragments, 1 exfoliation, 2 broken granite or 3 winter caps. Retain the original buried instance transforms. Probe the visible foot at the coarsest terrain level. Set the fourth `scree.update` argument or call `winterRange.update(true)`. [See 0.69.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v69).

**Enamel, glazing and exposed alloy.** In [patina.mjs](../scripts/patina.mjs) bind explicitly named materials. Pass `weather.update(wear, roadSalt, lacquer)` after any host material swap. Set salt to zero for flight. Verify painted graphics independently, then inspect enamel at two banking angles. Restore hooks before replacing source materials. [See 0.70.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v70).

**Granular snow and compacted ruts.** Use `pressureSnow` from [winter.mjs](../scripts/winter.mjs) with metre-scale road coordinates and a wheel history mask. Combine `compaction(slip, load)` with current impressions. Calculate the height gradient before divergent fragment discards. Retain the host ice mask and test near a bend. [See 0.71.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v71).

**Blender branch library.** Use `branchMesh(THREE, kind)` in [woodland.mjs](../scripts/woodland.mjs) for fir, spruce, larch and alder (0 to 3). Scale the one-unit crown to real height. Keep the root collar buried and check branches against the sky. Pass the fifth argument to `woodland.update` for near trees. [See 0.72.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v72).

**Slope and moisture stands.** Pass `[x, heightAboveWater, station, metresTall, normalY]` to `woodland` and enable the sixth `update` argument. Use `stand` in [woodland.mjs](../scripts/woodland.mjs) to thin a fixed terrain sample. Use coherent patches for moisture and an independent draw per root. [See 0.73.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v73).

**Frosted branches and winter light.** Pass the final `canopy` switch to `nursery.update` in [woodland.mjs](../scripts/woodland.mjs). Keep bough motion and dither enabled. Use the same wind time for colour and depth and transition detail at 148 m on Ultra, with a 640 m outer range. [See 0.74.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v74).

**District facade materials.** Enable `districts`, `shapes`, `windows`, `rooms` and `cladding` in [harbour.mjs](../scripts/harbour.mjs). Assign `finishId(zone, tone)` once per lot. Scale modules in metres and keep the finish constant across setbacks. [See 0.75.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v75).

**Window surrounds and roof plant.** Pair `reveals` with `shapes` on district buildings. [harbour.mjs](../scripts/harbour.mjs) sizes `envelope(lot)` to the same bay and storey count as the box shader. Batch by finish, retire the old generic bands and keep the central flyway clear. [See 0.76.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v76).

**Reflected banks and room blinds.** Enable `glints` with `rooms` in [harbour.mjs](../scripts/harbour.mjs). Rebuild `bankProfile` only when the parcels change. Use linear data and the same negative-Z coordinate system for the atlas and reflected ray. Dispose of the texture with the harbour. [See 0.77.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v77).

**Quay trees and bridge decks.** Use `quays` with `streets`, `life`, `districts`, `roads` and `bridges`. Reuse the fourth crown from [woodland.mjs](../scripts/woodland.mjs) and `bridgeDeck` from [waterfront.mjs](../scripts/waterfront.mjs). Check bridge clearance before publishing a new flight path. [See 0.78.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v78).

**Depth separation and steady sunlight.** In [alpine-light.mjs](../scripts/alpine-light.mjs) pass `true` for the third `update` parameter to snap the target in light space. Match sky and bounce to the key direction. Enable `longView` in [airlight.mjs](../scripts/airlight.mjs) and reduce the near mist independently of distant attenuation. [See 0.79.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v79).

**Harbour sunlight and route budgets.** Apply [realtime.mjs](../scripts/realtime.mjs) before drawing each state. Pass `stoneReach` to `scree.update`. Winter Ultra now blends full crowns at 112 m and culls around 545 m when frosted sprays are on. For the port, `balance` enables rigid batching. Pass `singlePass:true` to `alpineLight` and update once before both renders. The High and Ultra tiers use a 1536 px shadow map. Keep physics, the HUD and time outside these passes. Pass the flight Z and `frontage` to district `update` to compact nearby surrounds, while keeping the main buildings visible. [See 0.80.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v80).

**Metric stone across both banks.** Apply `outcrop` from `scripts/lithology.mjs` to static instanced stone with `{bank:true}`. Supply the actual scan width and host units per metre. Share the colour, normal and linear property maps with the cliff. Apply the damp layer first and release shared maps once. [See 0.81.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v81).

**Continuous cliff beds and notched crests.** Use `bedding(walls,bend)` on flat-shaded `highlands` scarps. Leave support normals and gameplay queries on the source mesh. Update only on a switch. Run the clay and outline probes in the release runner before tuning light. [See 0.82.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v82).

**Jointed slabs and river sediment.** Pass the final sorted-bank switch to `scree.update`. Inspect `support` for pivot burial, gaps and transform error. The staggered 60 m batches replace simultaneous changes at 180 m intervals. Apply the shore mask to both outcrop materials. [See 0.83.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v83).

**Coastal rock and winter caps.** Load the shared `stoneSet` once per scene. Use `inlet` on static coastal meshes and `outcrop` with the winter climate on capped roadside stones. Exclude the low-cost distant range. Wait for the plates before capturing. [See 0.84.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v84).

**Fitted airframe and rally finishes.** Use `panelCoordinates` through `patina` on named rigid shells. Supply local panel stations for the host craft. The example uses 6.22 m of exposed wing and axles at −1.35 and 1.32 m. Keep identification marks, lamps and exhaust outside the selection. Restore before releasing batches. [See 0.85.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v85).

**Mixed ages in the mountain forest.** Regenerate the eight embedded trees in `examples/make-it-real/forest_kit.py` with Blender scripts disabled. Reserve index 3 for the quay alder. Pass the families option after habitat in `woodland.update`. Assign each crown from its root, height and moisture, independent of camera distance. [See 0.86.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v86).

**Sheltered brush and tidal grass.** Use `understory` with the river or coast option on full-resolution terrain triangles. In the inlet sample the carved surface before distance reduction. Keep quay lots, roads and water excluded from the source. Audit accepted roots with the returned counters. [See 0.87.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v87).

**Windward snow and a shorter shutter.** Enable the transition option on a mixed woodland and the final drift option on a winter nursery. Keep the same clock for depth and colour. Reduce the shutter near distant trees, reject depth breaks and restrict the reflector to the 260–370 m reach. [See 0.88.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v88).

**Window bays by actual wall span.** Call `wallGrid` with width and depth in metres. Send its front and flank counts to the vertex shader and `envelope` with measured frames. For curves store cumulative segment lengths in one floating point strip. A tapered shell uses its middle perimeter so columns stay vertical. [See 0.89.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v89).

**District rooflines and three crossings.** Use the regional option on `skyline` and `envelope` together. Derive shadow casters and the reflection profile from the same version. Use `crossing` at the existing deck stations. Hide the old trusses when activating the local spans. [See 0.90.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v90).

**Construction courses and service roofs.** Activate modules with measured bays and cladding. Keep a whole number of construction courses per bay. Use `plantRoom` on flat roof sections. Pass the real cap elevation and exclude pitched roofs and landmarks. [See 0.91.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v91).

**Glazing and occupied rooms.** Enable interiors with regional districts, rooms and neighbour glints. Select the reflected parcel in world space. Fall back to sky when a ray clears the skyline. The 1152 × 10 RGBA8 lookup needs 45 KiB without mipmaps and adds no scene render pass. [See 0.92.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v92).

**Doorsteps and quay waterlines.** Generate `quayKit` from district lots. Tie entry sills to the quay datum, mooring heads to existing landings and footings to the crossing axis. Apply the same wet colour and roughness response above and below reflected views. [See 0.93.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v93).

**Shared sky light and snow in the beams.** Call `daylight` after resetting light and fog values for each new frame. Use the same sun, clock, density field and cloud altitude as `outdoorLayers`. `snowBeams` takes route distance and time. The four cloud samples estimate local direct-light loss. They do not create a full terrain shadow texture. [See 0.94.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v94).

**Distance budgets and the 64-pair gallery.** Use `range` with `balance` in the example policy. Pool only visible groups with the same geometry and detail. Keep the family and distance boundaries independent. Reserve the close scan for higher tiers and test the original, fixed and automatic modes. [See 0.95.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v95).

**Side valleys and broken mountain profiles.** Use `highlands(T,bend,{scarps:true,profile:true})` and keep the host collision sampler unchanged. Build the grove and debris from that bank. The demonstration retains both bank sets for a reversible switch, increasing setup memory. [See 0.96.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v96).

**Bedding, fresh faces and sediment.** Pass a fourth true argument to `outcrop.update` for the valley. Reuse Rock Face 03 at 2.7 m, sRGB colour, linear normal and packed AO, roughness and height. At 1K the three RGBA8 chains need about 16 MiB with mipmaps. No extra sampler. Call `inspect(1|2|3)` for colour, world normals or roughness and reset to 0. [See 0.97.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v97).

**Slab footprints and sheltered gravel.** Supply the same centreline to `scree(T,valley,519,bend)` as to the bed cut. Enable its last update argument when bedding and sorted debris are active. Sample the transformed underside against the final bank triangle. Check for missing support separately from edge overhangs. [See 0.98.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v98).

**Sea ledges and wind-cut snow caps.** Use `inlet.update(true,true)` with `inlet.reef` as the planting surface. Hold all triangles intersecting sea level. Call `winterRange.update(true,true)` to select wind-cut blocks and retain the low-cost far ridge. Check the road margin with the host centreline. [See 0.99.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v99).

**Aircraft paint, glazing and exhaust collars.** Pass a fifth true argument to `patina.update` on the fitted aircraft. Match the example collar radius, 0.16 pitch and paired centres to the host mesh. Local panel coordinates hold the wear in place during banking. The sky tint remains an approximation. [See 0.100.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v100).

**Grass, brush and low moss.** Pass `true` as the last argument of `understory(T,banks,seed,habitat,true)` after all terrain cuts. Instanced shapes share a material and darken towards the soil. Call `census(camera)` after drawing to count active instances and projected roots. [See 0.101.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v101).

**Sheltered groves and saplings.** Call `copses(T,banks,{centre})` on the final bank mesh, or set `coast:true` for a port approach. Keep the same seeded blend through LOD changes. Give the port clear parcel and channel limits. Preserve the original host forest. [See 0.102.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v102).

**Forked winter crowns and snow load.** Build `forest_kit.py` in a blank Blender session with auto-execution disabled. Reopen the self-contained nursery before packing. Use the eleventh `nursery.update` argument for the three winter forms. Colour and depth share the wind, load and size-dependent fade. Keep the low-detail mesh beyond the transition. [See 0.103.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v103).

**Glaze, tread and rear deposits.** Use the third `wheelSnow.update` argument and pass its returned load to `patina.update`. Supply four wheel offsets and a 2.25 s contact history. The sample assumes four grounded wheels, a 260–370 m ice patch and route distance in metres. Filter airborne contacts in hosts with suspension. [See 0.104.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v104).

**Three distinct waterfront profiles.** Use the signature option of `skyline`, `envelope` and `bankProfile` together. Allow for all retained comparison variants during setup. Recheck the lowest flight, open parcels and the original three bridge decks before drawing. [See 0.105.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v105).

**Deep window returns and service floors.** Use `revealSet` for straight fronts beside the channel. Match the wall grid and the signed view ray to the frame width. Curved glass uses the measured arc and a shader recess. Skip extra hardware beyond the frontage radius. [See 0.106.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v106).

**Rooms by floor and moving reflections.** Advance `harbour.update` with replay seconds as the fourth argument. Feed the same 46 vehicle positions to the glass and street. The 46 vec4 values add 736 bytes of uniform payload and no new texture or render pass. The local contribution fades between 92 and 213 m. Inspect 1 for interior fill, 2 for reflection and 0 for both. [See 0.107.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v107).

**Street contact and launch wakes.** Use `quayFeet` with the same lots as the waterfront. Run `channelWater.prepare` with the same replay seconds and six launch lanes. Set the contact flag independently of the water and glazing reflection flags. Retain the sky fallback when the ray leaves the frame. [See 0.108.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v108).

**Sun transmission across the landscape.** Use `cloudBanks` on a fixed sun direction. The 96 × 192 R8 sheet takes 18 KiB and scrolls with replay seconds. Pass the current daylight gain to avoid double attenuation. The reflected view uses world coordinates. Keep emissive lamps and display overlays independent. Rebuild the sheet when changing the light direction or cloud density. Call `unbind(vehicle)` before replacing its material and `bind(vehicle)` after the new finish is ready. [See 0.109.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v109).

**Visible detail budgets and the 79-pair gallery.** Enable `compact` with the tier policy to group tree batches by geometry, material and shadow state. Change the distance scales only for visual objects. Read live texture and buffer usage again after exercising the comparison switches. Time each target device separately. The sample batches coloured trees in a common local space after each source has updated its visibility and instance attributes. [See 0.110.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v110).

**Overlapping ridges at the river bend.** Use ridgeline({height,setback,protectedWidth,seed}) in highlands with the profile enabled. Distances are in metres. Build surface samples after shaping and compare the depth sequence with the flat silhouette. The replay test checks a lateral envelope for both aircraft at 480 poses, not collisions in a host game. [See 0.111.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v111).

**Cross joints and ledge breaks.** Pass true as the third argument of bedding on a steep bank and use update(active, faults). Keep root-bearing faces and the lowest 23 m protected. Use woodland sideLimit in host units only on a route whose lateral origin follows the valley. The example boundary is 174 m from world X zero. Check both sides of the transition. [See 0.112.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v112).

**Rocky ground and gravel on the banks.** Call strataSet(T, face, scans) with the host colour, OpenGL normal and linear masks. Pass the returned maps into outcrop. Await ready before capture and dispose once per library. Supply scan widths in metres. Use the independent substrate control to judge the change at both banks. The ten original 1K JPEGs are verified by the example packer. [See 0.113.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v113).

**Runoff, mineral stains and lichen.** Pass a surface settings object as the last argument to outcrop.update. Toggle runoff for the field, iron for pigment, polish for wet roughness and growth for lichen. The field is anchored in metres. It estimates drainage from relief and exposure without running a fluid simulation. Verify the waterline with each response isolated. [See 0.114.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v114).

**Contrasting headlands and coves.** Use inletBanks on the indexed shore, retain the original survey mesh and place roots on the returned geometry. Shared midpoints divide each triangle into four. Water-crossing triangles retain their plane. Verify longitudinal limits in the host and use the inletShape switch to return to the old shore. Use areaFraction 0.25 on the four children of a uniformly divided triangle to keep planting density independent of tessellation. [See 0.115.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v115).

**Frost breaks on clear ice.** Share iceCoverageGLSL between the planar opening, colour, roughness and normal strength. Supply filtered grain and the pressure pair in road space. Keep the finite reflector inside the road surface. The glassFraction helper tests the same transition. Leave grip and braking with the host. [See 0.116.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v116).

**Wheel spray and rear snow pickup.** Supply the two side loads from wheelSnow to patina.update. Feed throwSnow a wheel-local position, a deterministic life fraction, speed, slip, contact load and lateral wind in metres per second. Render outside the body pass and preserve lamp materials. [See 0.117.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v117).

**Wooded gullies and exposed chutes.** Pass the final banks and the route centre function to montaneStands. The replacement grove layer follows local slope, exposure and root elevation. Keep exposed channels open. Compare occluded masks by root height and include the host visibility range in the test. [See 0.118.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v118).

**A wooded approach to the port.** Use shorelineCanopy on indexed port banks with negative X as the sheltered side. Sample density from triangle area and reduce tree height toward the quay. Verify the nearest branch envelope as well as root positions before adapting the channel to other hosts. [See 0.119.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v119).

**Lower snow-laden boughs.** Rebuild the fourteen-tree nursery with forest_kit.py. Keep the three extra meshes on the near winter tier and give depth and colour the same vertex deformation. Inspect the low spray in a shutter-off pass and check the handoff to the simple crown. [See 0.120.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v120).

**Quay setbacks and a signal gallery.** Use skyline(lot, 'beacon') with the matching bankProfile and setback calculations. Keep the gallery ribs on the tower and measure their envelope before a flight. Use the shuffled sheet to check recognition before reading the key. [See 0.121.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v121).

**Physical reveals around curved windows.** Use roundReveals on round sections built from the same twenty-sided mesh as wallGrid. The calculated arc locations keep jambs at integer bay edges. Cull them by station and dispose the instanced hardware with the building layer. Preserve the original optical recess behind the new outer frame. Use marinaEntry on the box podium under an oval terrace. [See 0.122.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v122).

**Reflected traffic and grouped rooms.** Use reflectedTrees with the same streetPlan and sample lane at the host replay time for both launches and vehicles. Keep water reflections independent. Limit proxy rays to the local street and fade into the off-screen skyline. The approximations omit occluders outside that set. [See 0.123.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v123).

**Cloud shade and surface highlights.** Use the last cloudBanks.update flag for lightBalance with the spatial sheet enabled. Check the direct and transmission passes before grading. Keep the reflected environment in the water pass and attenuate its local highlight once. River shelter is estimated from the local field and port shelter from channel position. [See 0.124.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v124).

**Projected detail and the 94-pair gallery.** Measure the rendered height in physical pixels and the vertical field of view. Use featureReach for a given feature width and minimum pixel size in the host unit system. Apply the result to both the geometry and its depth pass. Use the same policy during replays. Ultra retains the longer range. [See 0.125.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v125).

[Host setup, layer switches, rollback and 0.140 reproduction](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0140-in-a-host) · [Three route comparisons](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-0125-to-0140) · [Desktop and input checks](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0140-desktop-and-input-checks).

**Recessed walls above the river.** Pass a third boolean to bedding.update after enabling the beds and joints. The optional ribs deform the existing indexed surface in valley coordinates. The demo keeps the first 48 m above the river fixed and protects the corners of potentially plantable triangles below 111 m. Preserve the original collision mesh. Toggle ribs off to recover jointed positions and colors. Check the upper opening from more than one pose. [See 0.126.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v126).

**Rockfall fans along the banks.** Pass a centreline and true as the fifth argument of scree to prepare a second matrix set. Enable the final fans argument of update with sorted deposits and footprints. The shapes share the current bank anchors and the pool key includes the selected set. The sample envelope assumes a maximum horizontal bend rate of 0.39. Check clearance on your own route and leave collision geometry unchanged. [See 0.127.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v127).

**Aligned cliff and gravel materials.** Set fabric on the surface options of outcrop.update. Pass unitsPerMetre to outcrop and the measured width in metres for each scan. Use the same coordinates for color, normal and packed properties. Transform the sampled slopes back into world axes before combining them with the surface normal. Disable fabric to restore the original mapping without reloading textures. [See 0.128.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v128).

**Snow chutes and damp seams.** Pass chutes and runoff together to the surface options of outcrop.update for a valley wall. The field uses altitude, mapped cavities, the existing drainage path and the surface slope. It retains the parent normal on the softest snow. Keep this layer disabled on loose stones. Toggle chutes off to isolate the earlier wetness treatment. [See 0.129.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v129).

**Mixed-age stands and clearings.** Set the fifth argument of montaneStands to true on the finished, jointed banks. The age field and the color field share stable world positions. Retain the earlier stand for instant rollback or dispose it when no longer needed. In the sample the succession switch requires ribs and treeline. Inspect the root mask at the bend and check shadows in motion. [See 0.130.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v130).

**Weathered rock at the tide line.** Enable tideline together with the local stone and shaped inlet on the surface options passed to inlet.update. The example intersects the indexed bank with sea level at zero and reserves 43 m either side of the flight axis. Use tideSites only after calibrating those dimensions. The instanced rocks share the existing material and dispose with the inlet. [See 0.131.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v131).

**A sheltered landing before the city.** Enable hamlet on the shaped inlet and the district waterfront. The sample uses two instanced batches from landingPlan. Fit their elevations and the end of the walk to the local tidal datum and pavement before reuse. The route and road lanes remain separate. Hide the landing to restore the previous harbour approach. [See 0.132.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v132).

**Distinct plots and podiums by district.** Use plotProfile on a copy of each planned lot. Select the plots option in skyline and match the quay kit, window reveals and reflection map to those same plots. The sample selects that edition with parcels and beacon. Switching parcels off restores the previous street and building layout. [See 0.133.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v133).

**Blue glass, warm masonry and metal.** Turn on frontFinish after the cladding, room and window layers. The finish responds to the parcel skin and use code. It changes the reflection tint, grazing reflectance, frame width and weathering with no extra texture set. Toggle it off to recover the earlier finish. Use the room and reflection inspections separately. [See 0.134.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v134).

**Shop thresholds, awnings and service bays.** Use shopRows with the same measured waterfront lots as the district. The shops switch replaces the previous strips under the street layer. Leave the central entrance open, shorten canopies as the road approaches and verify both directions of traffic on the host street. [See 0.135.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v135).

**Sheltered waves and reflected sunlight.** Enable fetchWaves with surf for both displacement and shading. Use negative Z down the inlet, in metres. Adapt the entrance and breakwater distances in shelterFactor and the CPU check fetchScale together. Keep the sky fallback when a screen-space ray misses. Turning the feature off restores the previous wave trains. [See 0.136.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v136).

**Asymmetric snow loads on conifers.** Pass the final load switch to nursery.update along with the seasonal bough controls. The visible and shadow shaders share the vertex displacement. It vanishes at the root. The snow mass is a repeatable function of branch position, shelter and tree location. Disable snowLoad to use the original crowns. [See 0.137.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v137).

**Compressed tracks and broken ice.** Enable pressedIce with blackIce, ruts, reflection and roughness. The reflection cutout and road shading share pressureGlass. Use rutFraction to verify the normalized inputs. The finite planar reflector still ends at the ice boundary. Disable pressedIce to restore the previous frost rule. [See 0.138.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v138).

**Wheel shadows and separate powder plumes.** Use wheelAt with host wheel offsets to set the contact positions in road coordinates. Enable contactWake, the throwSnow layer, wheel histories and the spray switch together. Pass the last boolean of throwSnow for the two particle classes and use the same option in sprayProfile.update. The existing load history continues to drive rear pickup. [See 0.139.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v139).

**Projected detail and the 109-pair gallery.** Pass the drawing buffer height and effective vertical field of view to the policy. Use reach with pixels, balance, range and compact. Feed the rock filter and cast distance to the material and forest updates. Leave the tree receiver distance at 110 m. Ultra keeps its previous reach. Disable reach to restore the earlier policy. [See 0.140.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v140).

**Undercut walls at river level.** Use riverScarps in highlands.mjs with the channel centre, a shared double-sided stone finish and surveyed station, side, half length, toe radius and relief in metres. Parent the wall to the enhanced valley, register it with the light and retain the original support surfaces. Test clearance over the whole triangle including channel curvature. Dispose the wall separately from the shared finish. [See 0.141.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v141).

**Oblique fractures and anchored rubble.** Enable the jointed variant of riverScarps and pass it to bankFragments. Bind each fragment centre inside a specific triangle with barycentric weights. Use the dip and the signed joint at that station to orient each fragment, then constrain its size to the remaining channel clearance. The source surface stays fixed across detail levels. Check the separate debris depth view as the main clay comparison omits instances. [See 0.142.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v142).

**Shared mineral beds and damp edges.** Toggle riverFinish on the valley outcrop surfaces, including the bank material. Reuse calibrated pigment, height and roughness in world metres. Compare the stone channels at fixed exposure before editing the vegetation. A bright patch that survives removal of the cover belongs to another layer. [See 0.143.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v143).

**Uneven branch tips and crown gaps.** Use woodland.sprays with the original Blender crown kit and detailed branches enabled. Keep displacement zero around the trunk and fade it before the distant crown. The same local coordinates guide silhouette cuts in the color and shadow passes. Suppress tiny holes under minification to limit flicker. [See 0.144.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v144).

**Broken moss cushions and sheltered ground cover.** Create a separate fringe understory against the finished, planted bank. Sample each root on an indexed triangle and keep the slope-aligned moss close to the surface. Use the forestEdge control for both the floor tint and the new plant set. Check all three plant types and the open lanes in a clear frame before adjusting saturation. [See 0.145.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v145).

**Wave-cut steps at the harbour mouth.** Use waveCuts with the original shore triangles and local sea datum. Keep the exposed lip outside the protected inlet and take both ends below sea level. Bind the geometry to the parent cliff so the second camera sees the same ledge. Inspect the clay view from both banks before tuning the wet finish. [See 0.146.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v146).

**Woodland walk and three stepped workshops.** Use woodlandWalk in waterfront.mjs with the matching inlet. Check the door, dock surface and whole gable against the surveyed rock. Measure both sides of every bend in the walkway. Enable sprays on the coastal stand for the close approach. Keep the channel and traffic lanes unchanged. [See 0.147.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v147).

**Working roofs, stepped towers and open courts.** Choose the yards edition of skyline alongside the parcel layout. Derive the measured bays, trim, setbacks and two bank reflection profiles from the same sections. Check support against the section below and constrain upper footprints to the podium. Keep a silhouette comparison across the arrival and the harbour exit. [See 0.148.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v148).

**Metal edges and weathered facade materials.** Enable skinWear with cladding and frontFinish on the district material. Use measured bay coordinates to place jambs and sill stains. Compare windowView modes 4 and 5 for facade roughness and world normals at the same angle. Revert to mode 0 before playing the route. [See 0.149.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v149).

**Recessed suites and moving reflections.** Use suiteLights with depthBays, reveals and movingGlass. Group occupied panes by building and floor. Match the grid to the rooms, then compare windowView 1, 2 and 0 at one pose. Run verify-glass.mjs with the glass.json from this comparison and --yards to use the current massing. [See 0.150.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v150).

**Quay paving and shop thresholds.** Enable quayPaving with life, quays, streets, quay and shops. Use publicRealm on the same lots as the active frontage. Place the slab bottoms at or below the 2.6 m quay and seat the four planter edges on each 3.02 m tree base. Keep paths and surrounds outside both traffic lanes. [See 0.151.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v151).

**Rooted winter cuts and uneven snow loads.** Enable cutBanks with localStone, drifts, talus and alpine. Use the active road height query. Pass both original and replanted trunk rows to snowCut when the roots control can change. Pair snowLoad and tips with the planted conifers to see their exposed branches. The road mesh and marker locations remain fixed. [See 0.152.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v152).

**Broken tread edges and canopy shade.** Use treadBreak with ruts, powder, shadows, blackIce and pressedIce. Stamp the same four wheel histories into the existing strip. Share pressure between the vertex and fragment stages and shade from incident light. Keep the two contact plumes, steering and surface physics unchanged. [See 0.153.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v153).

**River fragment budgets and repeatability probes.** Use bankBudget with range, balance and compact. Supply the distance travelled in valley metres and quality.stoneReach to bankFragments.update. Pass zero reach for the full batch. Run diagnose-pixels.cjs on a separate browser with --isolate to compare perspective colour and the final screen. Keep cold results and time without readback. [See 0.154.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v154).

### River, coast and winter integration

[0.245 host setup and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0245-in-a-host) · [15 releases in pictures and video](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/make-it-real-245.md) · [Two desktop adapters and input checks](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0245-desktop-and-input-checks)

[0.230 terrain, material, habitat and building controls](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0230-in-a-host) · [15 releases with stills and films](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/make-it-real-230.md) · [Measured performance](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0230-desktop-and-input-checks)

[0.215 controls, dimensions and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0215-in-a-host) · [15 before and after comparisons](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/make-it-real-215.md) · [Matched trials and device limits](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0215-desktop-and-input-checks)

[0.200 host controls, units and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0200-in-a-host) · [Three visual comparisons and all 15 releases](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/make-it-real-200.md) · [Measured desktop results](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0200-desktop-and-input-checks)

When a user requests a Make It Real demonstration, show the original game and the full upgrade first. Put differences between successive releases in a separate technical comparison. For a release series, link the original and upgraded still and film for each entry from a short visual index. Check the same inputs and camera across every pair. Preserve the test results and indicate the route, tier and hardware with any timing.

[0.185 host controls and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0185-in-a-host) · [Three route comparisons](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-0170-to-0185) · [Desktop and input checks](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0185-desktop-and-input-checks)

[0.170 host setup and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0170-in-a-host) · [Three route films](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-0155-to-0170) · [Performance and input checks](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0170-desktop-and-input-checks).

Before changing a new route, record the original input tape, drawing buffer, camera and controller outputs. Start with the rock silhouette, then match stone scale. Fit vegetation to the final triangles and check every bank in depth. Carry the same lot layout through the wall grid, shadow selection and reflection profile. Preserve the user's disabled effects at every tier. Check the direct frame, full replay, warm returns, cold returns and the worst sustained window separately. Use the 139-pair gallery for visual review. Test phone heat and input latency on physical hardware before claiming mobile readiness.

[0.155 setup and rollback](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#using-make-it-real-0155-in-a-host) · [Matched films and images](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#from-0140-to-0155) · [Device and input checks](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#0155-desktop-and-input-checks).

Start at a problem the player can see. Inspect the near wall in unlit geometry, test the curved channel along whole faces and include the instance matrix when checking debris depth. Use the same indexed surface to place plants. Verify every root state that a player can select. In towns, derive room grids, roof sections and reflection profiles from the same lot plan. Carry each tyre history into the snow shader without modifying the controller.

Compare locked High on one route with capture off. Log a first reference and a separate warmed reference. If screen pixels drift, read the scene colour before post-processing in a separate test and repeat with one layer disabled per fresh browser. Report the full-scene repeat alongside the isolated tests. Verify the pose, HUD, contact events and finish time independently. Test the target host and phone before claiming production performance.

**Route detail limits and the 124-pair gallery.** Enable routeFit with reach, balance, range, pixels and compact. Supply the drawing buffer height and effective field of view. Pass the signed world Z and quality.quayBack to waterfront.update. Enable wholeFront on the active yards district when quality.quayBack is set to retain complete window grids. Ultra retains the full reference. Keep simulation, controls and HUD independent of the projection and restore the preceding settings to compare. [See 0.155.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v155).

**Fins, shelves and fans on both banks.** Enable `bankForms` with river scarps and joints. Pass `true` as the sixth argument of `riverScarps` and attach debris to that same wall. Each range supplies its own stride and toe and lip rows. Compare the left bank at 7.7 and 12 s with the right below the pine. Turn the switch off to restore the previous joints and anchors. [See 0.156.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v156).

**Fractures across the river ledges.** Turn on `cleavage` after `bankForms` or pass a seventh true argument to `riverScarps`. Sample the longer faces more densely. Use the section stride for anchors and the measured bed width for cuts. Check the lit wall against the clay and depth passes. Disable cleavage to restore the three unsplit profiles. [See 0.157.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v157).

**Mineral grain follows the river dip.** Pass the two amplitude and frequency pairs of the channel as `bendWaves` to `outcrop` on wall and fragments. Enable `dipGrain` with `riverFinish`. The integrated phase is continuous along the station and differentiates to the tilt used by `rockUnit`. Keep the 2.7 m plate repeat. Inspect channels 1 to 3 before changing the direct light. [See 0.158.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v158).

**Broken rock at the waterline.** Use `bankFragments(T,wall,bend,material,grade)` for grades 0 through 2 on the fractured bank. Enable `sortedFoot` with `cleavage`, `scree` and `talus`. Use one shared reach for all grades and the parent. Omit the grade to keep the previous stones. [See 0.159.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v159).

**Wind-shaped tree crowns.** Regenerate the nursery with `forest_kit.py` in offline Blender. Use `branchData(kind,true)` for the exposed kit or enable `ridgeCrowns` with `needles`. `woodland.sprays(enabled,true)` picks the same meshes for foliage and shadow. Keep the second argument false for the earlier kit. [See 0.160.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v160).

**Sheltered groves above the channel.** Run `shelfRoots(T,wall,centre)` after finalizing the wall geometry in route coordinates. Feed the returned points to `woodland` and use `ledgeGrowth` with `forest` and `cleavage`. Rebuild the sites when the mesh changes. Keep the channel and steep overhangs bare. [See 0.161.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v161).

**Eroded headland and sheltered tide pools.** Enable `surgePools` with `seaSteps`, `tideline` and `inletShape`. `waveCuts(T,bank,true)` reuses the real bank intersections. Keep the craft corridor fixed. Salt roughness and wet tint vary with exposure. The water surface stays shared. [See 0.162.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v162).

**Terraces and workshop access.** Pass the result of `woodlandWalk()` into `workshopYards` for beds, support rows, timber and low crowns. Enable `gableYards` with `ridgeWalk`, `hamlet` and `screenTrees`. Preserve the original centre line and all door openings. [See 0.163.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v163).

**District rooflines and open courts.** Use `skyline(lot,"blocks")` and the matching `bankProfile` mode. Enable `skyBlocks` with `yards` and `parcels`. Keep original landmark lots and the surveyed public squares. A floor must rest on the slab below it. [See 0.164.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v164).

**Window returns and paired floors.** Use `baySections` with `suiteLights`, `depthBays`, `reveals`, and active interiors. Use `windowView(1)` for rooms, `windowView(2)` for reflections and `windowView(0)` to restore the composite. Disable `baySections` for the earlier single return. [See 0.165.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v165).

**Shaded shopfronts and a gradual detail transition.** Enable `streetLinks` with `skyBlocks`, `quayPaving` and `routeFit`. Use the same building station for all details. The material and shadow use the same coverage rule, with a spare interval around each snapped range. Keep the former whole-building threshold by disabling `streetLinks`. [See 0.166.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v166).

**Loaded winter branches and broken shelves.** Construct `frostShelves` on the final bank using the same height sampler, pole corridor and both trunk placements as `snowCut`. Enable `frostShelves` with `cutBanks`, `snowLoad` and `boughs`. The colour and shadow passes share the branch deformation. [See 0.167.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v167).

**Ice between the wheel tracks.** Use `iceReliefGLSL` in road space in both the road and planar reflection. Transform the plane back to the same route coordinates. Enable `floeRelief` with `pressedIce`, `blackIce` and `treadBreak`. Turning off reflection preserves the surface response. [See 0.168.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v168).

**Projected near branches and repeatable frame probes.** Enable `crownBudget` with `routeFit`, `pixels`, `compact`, `balance`, `reach` and `range`. Feed `quality.crownReach` into `woodland.update` as the final argument. Use `history(station,guard)` only on a forward route. Omit the guard for a full view. Run `diagnose-pixels.cjs` with `--groups` separately from timings and `--isolate` on all three routes. [See 0.169.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v169).

**Projected feature widths and host integration.** Enable `detailScale` with `routeFit`, `reach`, `pixels`, `compact`, `range` and `balance`. Pass a `features` object to `realTime` in metres. The host supplies the actual camera. The projection controls detail only and leaves simulation units unchanged. [See 0.170.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v170).

**A lower spur at the left bend.** Seat the back of the fin on the final triangles after bedding. Preserve the shared crest, toe and lip indices. Use joinFin to compare the lower spur with the previous shoulder. [See 0.171.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v171).

**Cross fractures and broken returns.** Use blockBreak with or without joinFin. Keep the toe, lip and outer seating row fixed and rebuild the root set on the selected triangles. [See 0.172.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v172).

**Fault offsets and mineral beds.** Enable driftBeds on the bank and attached stone together. Keep the 2.7 m rock scan at its measured pitch. Change the metre-based bed field independently of the near normal map. [See 0.173.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v173).

**Runoff channels and supported river debris.** Use seepFoot for the shared exposure field and the three sediment grades. Keep the barycentric centres fixed when changing the exposed edge or darkening a pocket. [See 0.174.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v174).

**Open branch ends through the flight pass.** Use frayedTips with ridgeCrowns and sprayDepth. Keep the 22 nursery sources and duplicate neither the wind phase nor the root matrix. The shared hull costs the same 37 triangles per distant tree. [See 0.175.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v175).

**Sheltered stands and litter along the slopes.** Switch shelter with succession and the ribbed surface. Evaluate root triangles on the active hillside. Tune projected crown area per 24 m cell before adding trees. [See 0.176.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v176).

**Connected gullies and sheltered snow.** Enable alpineFlow on the ribbed hillside. Keep the two paths in upperChannels aligned with the cliff shader in world metres. Protect every planted triangle before changing relief. [See 0.177.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v177).

**Broken salt benches and a sheltered inlet.** Use splitTide and windEdge independently. Keep the scan at 2.7 m. Compare vertical differences at fixed image positions before changing the amount of filtering. [See 0.178.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v178).

**Warehouse runs, office atria and open courts.** Set courtyards and skyBlocks to use the courts edition. Build the two-row and five-row water profiles from the active skyline. Keep the original plinth and every public square. [See 0.179.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v179).

**Brick courses, concrete slabs and rooftop services.** Enable wallFinish with frontFinish and cladding. Typical modules are 0.285 m brick, 1.45 m concrete and 3.6 by 1.2 m roof strips. Round courses to a whole floor and fade the unresolved joints. [See 0.180.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v180).

**Interior returns behind moving glass.** Enable recessView with baySections and suiteLights. Use windowView modes 1 and 2 for interior and sky. The optional offset rotates only the reflected ray during diagnostics. [See 0.181.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v181).

**From each entrance to the quay.** Enable quayDoors with streetLinks. Generate the plan from the active plot profile, reserve tree and bridge clearances, then lower only the selected curb instances. Draw painted lines as top faces and trim all three new batches behind the viewer with the existing quay distance. [See 0.182.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v182).

**Broken winter shelves and branch snow.** Use leeCaps for the snow lip and firGaps for nursery branches. Keep their switches separate and inspect sharp and normal views around the bend. [See 0.183.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v183).

**Powder, compacted tracks and clear ice.** Use rutGlaze with floeRelief and the wheel strip. Keep tyre history and braking untouched. Share rutState between the road and the reflector and filter fine detail in projected metres per pixel. [See 0.184.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v184).

**Physical surface sizes across three routes.** Enable siteScale and pass features to realTime. formationMetres (34), seamMetres (3.2) and facadeMetres (1.32) control shader wavelength and module width. plantCover (0.94) is a deterministic fraction of candidate crowns. detailPixels (1.22) filters unresolved seams and ice grain. Disable siteScale to restore the prior controls. [See 0.185.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v185).

**A divided crest at the left bend.** Call splitSpur(wall, bend, source, station, side) on the joined, fractured geometry. The returned clone owns its buffers. Resample shelfRoots on this surface and carry the current draw range when switching. Dispose the clone with the scene. [See 0.186.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v186).

**Dipping fracture planes on both banks.** Use plateScars on a complete indexed wall and select site stations. Reuse edge midpoints on adjacent faces. Translate the source draw range with range(first), then update shelfRoots from the refined mesh. Retain the original lip triangles for the debris anchors. [See 0.187.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v187).

**Ridges cut by branching snow gullies.** Sample drainage(distance, crossSlope, height, scale) in consistent units. Use channel to recess the surface and hold snow, and rib for the exposed shoulder. Reserve planting triangles and the low coast before deformation. Set the drainage layer on a profiled bank. [See 0.188.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v188).

**Fracture patina and moisture at the inlet.** Enable rind in the outcrop surface options. Keep real-world metres and the original scan pitch. Wetness falls with height and avoids exposed upward surfaces. Filter the extra normal slope by projected footprint. Inspect channels 1, 2 and 3 separately. [See 0.189.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v189).

**Heat tint, painted wings and canopy reflections.** Pass heatFinish as the seventh argument to patina.update on fitted aircraft with flight optics. The six-ring shader uses body coordinates. The demo also grades both emissive discs from one shared uniform. Disable both treatments on the original draw. [See 0.190.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v190).

**Forest openings along drainage lines.** Enable forestPatches on the linked stand. The last argument of montaneStands uses forestPatch with bank-relative x, height, route distance and the seeded field. Keep the active bed triangles fixed across the visibility switch. [See 0.191.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v191).

**Forked boughs and snow pockets.** Append the fork boolean to sprays or nursery.update. Use branchMesh(T, kind, shaped, true) for a static crown. Widths in forkBoughs are fractions of tree height. Reuse the returned mesh across instances. [See 0.192.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v192).

**Lichen and litter on supported ledges.** The soil argument of understory.update enables a depth-tested fringe for linked river or coastal planting. Set rootFringe radius in metres. Its three falloff corners interpolate toward the support vertices without projecting onto nearby cliffs. Dispose the understory when removing the bank. [See 0.193.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v193).

**A low working harbour and two groups of towers.** Pass districts to skyline and bankProfile, then set districtRise on the occupied courtyard edition. districtUse assigns each upper block by row and bank. All positions use metres and the existing three markers retain their sections. [See 0.194.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v194).

**Brick piers, balcony slabs and inset glass.** Enable bayDepth with districtRise, deep bays, lit windows and measured walls. bayReturns outputs boxes in metres relative to the same waterfront setback. Stage a complete building at each transition and include the depth pass. [See 0.195.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v195).

**Rooftop services, door shadows and a tidal edge.** Enable quayFinish with districtRise and quayDoors. roofServices uses the highest occupied slab. Pass the existing quayAccess result into quayWear, in metres, to retain the road and berth clearances. [See 0.196.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v196).

**Crosswind on the open sea and rough river margins.** Enable waveFetch on the coastal surface. For a detailed Reflector mesh set uRiverChop and update the nine uRiverCenters using riverStations with the centreline and the distance in metres. Store its return in uRiverStart. Reuse the same buffer each frame. For material swaps detach patina with unbind, replace the finish, then call bind. This keeps one wear map and one set of uniforms. Dispose the owner once on teardown. [See 0.197.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v197).

**Wheel contact across the frozen stream.** Use iceWindow in the snow sheet and the planar reflector. Both inputs use road-relative metres. Enable iceVeil with rutGlaze and pass dirtySnow as the final patina option. Keep the pressure map shared across passes. [See 0.198.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v198).

**Sun across fir shadows and airborne snow.** Use sunAir with the direct key. The fifth mist.update argument accepts the current world-to-clip matrix when a zMap is available. Supply signed slip to sprayProfile.update or null to restore neutral particles. Neither option advances the clock. [See 0.199.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v199).

**Surface scale across three routes.** Enable siteScale and sceneDetail to select physical wavelengths per route. Pass host measurements in features. A lower render tier increases the minimum resolved feature size in pixels while preserving the physical dimensions and plant selection. Keep pose and HUD under the game clock. [See 0.200.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v200).

**A deep joint behind the left spur.** Pass a sculpt callback to plateScars after splitSpur. Select the desired station and pass along, radius, height and weight to spurReturn in metres. Reuse the wall index order for culling and sample shelfRoots from the result before switching. [See 0.201.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v201).

**Paired gullies on the right bank.** Use fallAprons with a regular right-bank grid, bend sampler and shared rock material in metres. Shape the drain and deposits together. Keep the rock centres on the same triangles. Dispose only the owned meshes. [See 0.202.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v202).

**A second ridge behind the pass.** Place rearRange(T, center, climate) behind the main terrain. Use snow, valley or coast for the worked scales. Keep the crest independent of detail tier. With winterRange enable overlap in the fourth update argument. Dispose both surfaces with their owners. [See 0.203.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v203).

**Stone beds that end at a fault.** Enable faultFaces with rind on the outcrop surface. Keep site coordinates in metres. The cut uses the geometric normal before relief. Inspect the three material outputs separately at the same pose. [See 0.204.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v204).

**Stone and silt at the waterline.** Use splashBand with rind in outcrop. Set worldMetre to the host scale and measure height above the local water plane. Keep the moisture mask in world space for both the camera and reflection pass. [See 0.205.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v205).

**Dark nozzle collars and weathered paint.** Pass age as the last weather.update argument with fitted panels. For aircraft, use the same flag as the fourth exhaust argument. Plume visibility remains independent. Keep car residue driven by the existing wheel samples. [See 0.206.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v206).

**Wooded benches and open chutes.** Use the belt argument on montaneStands with linked and patches active. Evaluate forestBelt in bank-relative metres. Exclude steep normals and channels at both triangle selection and final root placement. Measure visible coverage separately from tree count. [See 0.207.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v207).

**Snow pockets on split fir sprays.** Enable fork and feather at the end of nursery.update. Keep the same trunk transform and customDepthMaterial for the near mesh. Check both sides of the range boundary. Cache each shape separately and discard the caches on disposal. [See 0.208.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v208).

**Sheltered groves and seasonal quay trees.** Use the season argument of shorelineCanopy and set shoreSeason in waterfront. Keep all entrance exclusions in the street plan. Vary tree selection at the source, leaving each retained bed at its original coordinates. Pass the same switch to the district. The atlas reuses one texture. [See 0.209.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v209).

**The port skyline by district.** Apply portCrests to district lots, skipping the three landmarks. Use the same spans in bankProfile and the sun occlusion query. The last bankProfile argument enables the additional parts. [See 0.210.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v210).

**Window returns around the corner.** Enable cornerBays on the district elevation with bayDepth. Keep cornerReturns within the same lot transition as the original facades. Use local wall cells for occupancy, world direction for reflection and projected size for filtering. [See 0.211.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v211).

**Canopies, service bays and drain runs.** Use portWork with quayDoors and districtRise. Feed quayAccess into serviceApron. Check the ramp width, nearest road markings, berths and bridge passage before enabling roofPlant. The additional elements are fixed. [See 0.212.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v212).

**Long swell, crossing ripples and eddies.** Enable crossSwell with waveFetch and waves on channelWater. Bind uCrossSwell alongside the sampled uRiverCenters in the valley. Retain projected filtering and the edge fallback where no reflection is available. [See 0.213.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v213).

**Clear central ice and pressure ridges.** Enable calmIce with iceVeil in both road and mirror. Keep the road-relative coordinates and pressure sampler shared across passes. Use the live slip magnitude only for spray opacity. [See 0.214.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v214).

**Projected detail across three games.** Enable routeFootprint with sceneDetail and siteScale. Preserve world scale, seed and geometry anchors. Supply detailPixels when a host has its own display budget. Verify per-tier rendering and dispose the adapter with its registered layers. [See 0.215.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v215).

**An oblique recess in the right bank.** Supply a station callback to fallAprons. Return bendWall(along, radius, height, phase) in local metres on the exposed bank. Preserve the base strip for rollback and share the stone material. Switch both draw and shadow geometry together. [See 0.216.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v216).

**Two cross joints in the left spur.** Pass spurLedges to plateScars for a selected return. It includes spurReturn. Cache the original and ledged surfaces separately, update the draw range on both and bind shelfRoots to the active geometry. [See 0.217.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v217).

**Branching gullies and sheltered snow.** Use snowCatchment with an indexed terrain grid, a centreline and a world scale. Store both geometries for rollback. On a winterRange host pass the final scour switch with erosion and overlap enabled. Preserve the tire surface and packed stone transforms. [See 0.218.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v218).

**Mineral fronts across wet rock.** Pass mineralStrike to outcrop with rind enabled and a measured worldMetre. Keep source coordinates shared by colour, packed roughness and normal scans. The broad mineral front uses the existing three-axis projections. [See 0.219.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v219).

**Snow islands in the wheel tracks.** Share brokenGlaze with calmIce on the road and the mirror. Evaluate packedCrust from the same road coordinates, rutState and floeSample. Keep all relief in the material so steering and tire grip stay fixed. [See 0.220.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v220).

**Patchy slush and brushed exhaust panels.** Pass runoff as the final patina update flag with fitted panels and live left and right wheel pickup. Reuse bodyLocal coordinates across batches and exclude lights. Restore tire colour and roughness on rollback. [See 0.221.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v221).

**Saplings rooted in the new rock shelves.** Pass an apron to montaneStands after selecting the final rock mesh. apronRoots rejects steep and buried faces by casting down on each candidate and spacing by crown size. Switch back to the original stand when disabling the rock layer. [See 0.222.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v222).

**Drooping branch tips on winter firs.** Pass the last sprigs flag to nursery.update with fork and feather active. Limit the detailed mesh to the near groups. Colour and shadow must use the same vertices, stem and wind phase. [See 0.223.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v223).

**Salt exposure from inlet to quay.** Use shorePockets with shoreSeason in the inlet and waterfront. Cache the third reflectedTrees table and select it with the same controls as the visible beds. Keep landing paths and crossings open. [See 0.224.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v224).

**Open courts and offset towers along the canal.** Use blockShape on district lots after plotProfile selection. Reuse those lots in skyline, roof services, window returns, bank profiles and the sun visibility query. Retain the original lot ID, foundation and street access. [See 0.225.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v225).

**Room-scale blinds and inset window heads.** Keep roomGroups with cornerBays, reveal geometry and bayDepth enabled. Use insetRooms on the measured ground row. Bind occupancy to the lot and cell and move the reflected sky with the view direction. [See 0.226.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v226).

**Sheltered shop walks and loading platforms.** Call entranceWalk with the current quayAccess plan. Use the original door axes, keep the centre ramp and traffic lanes open, and attach the result to the portWork group. [See 0.227.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v227).

**Broken reflections at the river edge.** Bind uBankCurrent alongside uRiverCenters, uRiverChop and uCrossSwell. Set bankCurrent on channelWater with waveFetch and the crossing swell. Keep the offscreen blend and suppress short waves at coarse pixel footprints. [See 0.228.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v228).

**Sunlit tips and cool shadows under the canopy.** Use lightBalance on the restored sun and hemisphere intensities. Link the sun to the shadow cascades and sample the camera direction for powder light before postprocessing. Keep the HUD outside the pass. [See 0.229.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v229).

**Reflection budgets and adaptive hold.** Enable steadyPass with balance in realTime. Forward the tier reflectionScale to host-owned reflection targets without resizing the primary canvas. Keep the original pass available. Reset timing samples after a pause. [See 0.230.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v230).

**A cleft through the right crest.** Pass splitCrown as the final surface callback of fallAprons at a host-selected site. Feed the resulting apron to montaneStands. Preserve the buried perimeter, lower bank and flight path. Prebuild both variants and dispose its plants with the parent scene. [See 0.231.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v231).

**A recessed saddle beyond the foreground scarp.** Select a rear station in fallAprons and apply rearSaddle in bank coordinates. Refine only that strip and recompute stone and plant support from its displaced vertices. Keep neighbouring stations and the foreground scarp fixed. [See 0.232.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v232).

**Broken grain along displaced rock joints.** Enable jointGrain with the river material, rock fabric and mineral strike. Set worldMetre from the host scale. Shift the shared projection before all three reads and filter the offset by its screen footprint. Use the existing calibrated maps. [See 0.233.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v233).

**Wet stone at the measured river edge.** Map the still water plane to the same local frame as the indexed banks. Rebuild bankContour when the active geometry changes. Supply its 65 width pairs from the camera window to uToeWidths. Enable footSilt on the rock and river passes together. [See 0.234.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v234).

**Sheltered groves and open drainage channels.** Enable gullyShelter on the fully sculpted bank. Use the clumps option on montaneStands with the local centreline and seeded noise. Check supports on the active triangles before reducing the distance bands. Keep the total instance budget fixed. [See 0.235.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v235).

**Sheltered autumn crowns at the inlet.** Use inletShelter with the seeded shorelineCanopy strips option after shorePockets. Vary tree height, width and hue from the same shelter field. Keep each accepted trunk at its surveyed triangle and remove the most exposed candidates. [See 0.236.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v236).

**Daylight through the winter firs.** Enable needleFans with the forked, feathered winter branch option. Use the final openings argument on nursery.update for the near representations. Keep the original stem and reuse the same mesh in the colour and depth passes. [See 0.237.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v237).

**Wind-blown snow around buried stones.** Pass buriedStone through winterRange and snowCut. Lower the instance in world height and preserve its horizontal support and projected road clearance. Bake the soft cap in object space and share the packed positions with the shadow pass. [See 0.238.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v238).

**Short glints between compacted tire tracks.** Share icePores and bareIce between the road surface and the planar reflector. Use the existing pressure, raised rim and polish channels in road space. Keep the reflector gated by the host ice stretch and preserve the underlying tire grip. [See 0.239.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v239).

**Wet bumper streaks and heat-stained jet panels.** Use localWear on the patina update after runoff and fitted panels. Keep wheel deposits in vehicle coordinates and filter the band width against the projected footprint. Leave lights and glass in their own materials. [See 0.240.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v240).

**Rounded office wings and split towers.** Use districtCuts on blockShape lots. Generate visible masses, roof details, bank reflections and sun occluders from the same lot set. Retain the address and base rectangle when changing a tower section. [See 0.241.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v241).

**Occupied floors and dark service belts.** Enable floorLife on top of roomGroups, cornerBays and bayDepth. Key each floor from the lot and row. Keep the sky on the view vector. Reuse the existing window mesh and room shader without spawning light objects. [See 0.242.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v242).

**Stepped terraces and stone quay caps.** Feed quayAccess into quaySteps. Attach two instanced batches under portWork so each bank culls separately. Keep the existing inclined slabs and test the approach at both the curb and the doorway. [See 0.243.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v243).

**Depth support for channel reflections.** Enable channelReturn on the coastal water pass with a depth texture and SSR. Keep its depth and base colour at the same dimensions. Run verify-water-return.cjs on an extracted gallery and again with --warmup. Never perform the readbacks in the live rendering loop. [See 0.244.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v244).

**Earlier fallback on slow starts.** Use fastStart with balance. Forward the scene and reflection scales independently and sample only visible playback. Keep the final interface at host resolution and leave manual presets under player control. [See 0.245.0](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v245).

<!-- environment-layers -->

### Adaptive scene controls

Use [realtime.mjs](../scripts/realtime.mjs). Create `realTime({scene, world, renderer, draw})` with `scene` set to `chase`, `rally` or `coast`. The adapter supplies `draw(pose, flags, original, tier, quality)` with a fresh set of flags. Read `quality` for the tree range, vapour budget, mist, bloom and ocean grid. Use `render(pose, { ...effects, balance: true })`, and pass `true` as the third argument for the original. Only feed `sample(ms)` while the page is visible and playing. Lock a tier for matched timing. `inspect(p95Ms)` produces a scene report without copying scene content. Register only layers the adapter owns via `own(layer)` and call `dispose()` on shutdown. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v50).

### Filmic highlights

Use [cinema.mjs](../scripts/cinema.mjs). Add the `cinema()` filter last in `velocityPass` and pass its `grade` uniform as the `grade` option. Call `update(enabled, exposureEV, bloom)` before drawing. The exposure range is ±3 stops. Apply display conversion once and draw the UI separately. The renderer falls back to an 8-bit target without float render support. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v49).

### Port traffic and skyline

Use [waterfront.mjs](../scripts/waterfront.mjs). Call `waterfront(T, city.lots)` on the default quay layout. Add `root` to the world and update it with absolute seconds and the `life`, `city` and `roads` flags before preparing reflections. `dispose()` releases the instanced geometry. For another layout, adapt lane widths, span and berth offsets first. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v48).

### Moving aircraft exposure

Use [subject-motion.mjs](../scripts/subject-motion.mjs). Attach `subjectMotion(T, halfExtents)` to `velocityPass` as `subject`. Before drawing, call `update(current, prior, priorCamera, enabled)`. Supply a tight box in local space isolated from other geometry. In a crowded scene use an object ID surface. The near vehicle and HUD stay protected. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v47).

### Wingtip vapour

Use [vortices.mjs](../scripts/vortices.mjs). Provide `vortices(T, sample)` with a function that places a scratch model at a requested age. Feed it history via `flightHistory(driver)` and forward live step and reset calls. Add `points` to the world and call `update(pose, enabled, budget)`. The budget scales particle count from zero to one. Call `dispose()` on exit. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v46).

### Fresh snow tracks

Use [impressions.mjs](../scripts/impressions.mjs). Use `wheelSnow(T, driver, offsets, center, slope)` with the four wheel centres in vehicle space. Forward `step` and `reset` through this wrapper and pass the original pose to `update`. Bind the uniforms and `trackGLSL` to the road. The strip follows 28 metres behind the player. Dispose the data texture when unloading. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v45).

### Coastal swell

Use [swell.mjs](../scripts/swell.mjs). The `channelWater` layer uses `surfGrid`, `swell` and `crest` with the `surf` flag. Keep `waves` for smaller ripples and `reflections` for screen-space tracing. Match the foam mask to the quay location in metres. Reuse the existing reflection pass and dispose the water layer when unloading the port. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v44).

### Low valley clouds

Use [mist.mjs](../scripts/mist.mjs). Share the outdoor sky’s `uVolume.value` with `mist(field)` and place the filter after `airlight`. Supply replay time, the switch, quality tier and optional density from zero to one. The filter reads 4 to 18 positions per ray and estimates light attenuation at a second point in each occupied region. Keep ownership of the texture with the sky. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v43).

### Atmospheric perspective

Use [airlight.mjs](../scripts/airlight.mjs). Pass the object returned by `airlight(T, direction)` in the `filters` array of `velocityPass`. Call its `update(enabled)` before drawing. Reduce existing fog to avoid doubling the effect. The pass expects a perspective camera, a linear render target and metre units. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v42).

### Valley lighting

Use [alpine-light.mjs](../scripts/alpine-light.mjs). Use `alpineLight(T, renderer, world, sun, fill, roots)` on a directional light and hemisphere fill dedicated to the scene. Update with the subject position and enabled flag. Install after assigning the sky, keep the shadow radius close to the action and call `dispose()` before releasing the scene. The moving light target leaves the camera and vehicle untouched. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v41).

### Weathered vehicle finishes

Use [patina.mjs](../scripts/patina.mjs). After any material replacement, use `patina(T, root, names)` on explicitly named standard or physical materials. Call `update(enabled, residue)` with residue between zero and one. `dispose()` restores the original compiler hooks. The tile uses object-space coordinates in metres. Use separate material instances if only one of several shared objects should change. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v40).

### Blender vehicle details

Use [trim.mjs](../scripts/trim.mjs). Pass indexed local meshes to `trim(T, parent, parts)` with `[finish, color, metalness, roughness, xyz, indices]` rows. Toggle `root.visible` or call `dispose()` to remove the kit. The parts share the vehicle pivot. Keep the source model and collision shapes intact. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v39).

### Wind in the pines

Use [woodland.mjs](../scripts/woodland.mjs). Call `woodland(T, points)` with `[x, groundY, distance, height]` rows. Attach `root` and call `update(seconds, cameraDistance, enabled, range)` each frame with a positive range multiplier. The reference route follows negative Z. Branch tips respond to a shared world-space wind field. `dispose()` releases the owned meshes, geometry and material. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v38).

### Alpine terrain

Use [highlands.mjs](../scripts/highlands.mjs). Call highlands(THREE, centreAtDistance) with the original route in metres along negative Z. Add its root and use its slope-filtered point list for trees. Keep collision data unchanged. The sampler combines six scales of ridged noise, channel cuts, rock benches and a slope-dependent snow line. Keep the bank outside the largest swept wing and review the full route before increasing amplitude. Call dispose on removal. [Release evidence](https://github.com/Folkex/folkex-blender-studio/blob/main/docs/interactive.md#v37).

### Offline comparison gallery

[Download the gallery](https://github.com/Folkex/folkex-blender-studio/raw/refs/heads/main/downloads/make-it-real-gallery.zip). Extract all files together and open the top-level index.html in a browser. Choose a version pair from 0.171 onward in the menu or one of the five earlier studies. Use the [archive through 0.170](https://github.com/Folkex/folkex-blender-studio/raw/refs/heads/main/downloads/make-it-real-archive.zip) to inspect earlier builds. Drag the divider or focus the range with Tab and use the arrow keys. The end buttons isolate each view. Save desktop report exports recorded data. Open demo launches the current version of the matching scene. Videos are online, and the stills and reports open offline. Use Measure or Compare Studio to record a new run. Keep local device reports private until reviewed.

For an approved comparison in another app, align two images of the same pose and dimensions in a fixed stage. Clip the before layer with `clip-path: inset(0 calc(100% - var(--split)) 0 0)`. Use a labelled range input. Call compare(stage,input,{initial:50}) from [comparison.mjs](../scripts/comparison.mjs), set(0) for after, set(100) for before and dispose() on removal. Keep the stage free of other interactive controls. See the [implementation](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/gallery.mjs).

### Three.js project inspection

From the skill folder run `node scripts/project.mjs /path/to/project`. This local text scan reads JS, TS, JSX, TSX, Vue, Svelte and HTML sources. It skips links, hidden entries and common generated folders. Limits are 1 MiB per file, 24 MiB total, 1,500 files, 20,000 entries and 20 nested levels. Review partial results accordingly. Matches can include comments and miss aliases. It never imports project code, installs packages or prints source text. Check linked assets and their versions separately.

In a trusted app import inspectScene from [inspect.mjs](../scripts/inspect.mjs). Call inspectScene(scene,{renderer,p95Ms,budgetMs}) just after drawing. Omit p95Ms if unknown. The traversal follows visibility flags, including off-camera meshes. Counters reflect the renderer’s reset policy. For multi-pass measurements reset once per complete frame. Validate UV and asset problems first. Check recommendations against intentional unlit surfaces, baked lighting, custom LOD and picking. Make one authorized change on a copy, replay and export the matched pair. See [browser integration](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/play.mjs).

### Adaptive forest detail

Use governor({target:60,start:"high",ceiling:"high"}) from [budget.mjs](../scripts/budget.mjs). Feed sample(ms) positive animation intervals only during visible playback. Use get() for the current tier. After a pause or mode change call reset() to discard the window history. The default window spans 60 callbacks. Reduce one step after two windows with p95 over 108% of the target interval. Allow five below 80% for recovery, with a two-window hold after a change. A display refresh limit can prevent promotion.

Use detail(tier,metres) on clusters of distant scenery, keeping control surfaces, colliders, the road, players and HUD in the original simulation. Repack instances when membership changes. Check for popping at every transition. The distances in this module suit the [rally](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/rally.mjs). Calibrate them to the camera and scene scale. Lock both passes to named tiers before timing. Test a real handset separately with the same route, resolution, charge state, browser and warm-up. Save the JSON locally, check heat after repeated runs and record input and HUD legibility in portrait and landscape.

### Mountain pursuit

Attach wake(THREE, {count,seed,spacing}) from [speed.mjs](../scripts/speed.mjs) to an exhaust frame pointing down local +Z. Set points.position at the nozzles, spacing to half their separation in metres and call update(seconds,metresPerSecond). Each particle follows an analytical path in the vertex shader. There is no simulation history or CPU particle upload per frame. Use another approach for a lingering world-space wake.

Create velocityPass(THREE,width,height,{protectedMetres,maxPixels}) at the output resolution. Call draw(renderer,scene,camera,earlierCamera) with a standard perspective depth buffer. Supply a second camera at the start of the exposure, or null on cuts. Each pixel reprojects through the inverse current and earlier view-projection matrices. Reject distant depth samples across silhouettes. Set the protected distance beyond the player and composite the HUD last. Rebuild on resize and dispose both helpers. Independently moving bodies need object motion vectors for accurate blur. See [Kestrel](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/chase.mjs).

### Coastal city

Use [harbour.mjs](../scripts/harbour.mjs) for a new straight channel in metres. Call harbour(THREE, {seed,half,blocks}), add its root once and update the city, roads, bridges and windows flags without moving the banks. Keep flight above the deck and pylons. Author a new placement transform for curved shores. Check street crossings at a grazing angle.

Add the plane from channelWater(THREE,renderer,width,height). Call prepare(scene,camera,seconds,{waves,reflections}) before drawing the visible view. Use a perspective camera with a fixed clipping range. Thirty increasing depth probes trace visible features. Missing hits and the outer screen band use an analytical sky. Look for disocclusion, clipped silhouettes and disconnected reflections. Dispose both helpers after use. [Example](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/coast.mjs).

### Snow rally

Start with the vehicle and the original steering clock. Inspect [Juniper](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/rally.mjs) and [winter.mjs](../scripts/winter.mjs). Use treadMap with a lateral 0–1 UV across four metres, longitudinal repeats every four metres and verified axle spacing. Sample sprayRate per wheel with speed and normalized slip. A stationary wheel contributes zero spray. The generated floating winter sky is for new studies only. Preserve any assigned environment. Use roadFinish on a private fixed-size target with matched near and far planes. Dispose the pass and owned textures afterwards.

Use the original camera and collision mesh. First isolate drifts and the two track materials. Then check contact shading, environment and cascades. Mask snow out of the ice reflector. Test backlight, slip, shafts and grading separately, and place the UI after the lens pass. Input events, tire contact and clock must match on both sides.

### Matched replay

Use [replay.mjs](../scripts/replay.mjs) with a cached simulation. Supply a descriptive device label and route including resolution, seed, inputs and weather. Call `replay({device,route,cases:controls(["clouds","waves"]),select,draw,snapshot,restore})`. In select, apply the original view for `original`, otherwise apply the effects dictionary. In draw, seek to seconds without stepping physics. Return only comparable, deterministic data from snapshot such as camera and player matrices, collision events, race clock and HUD values. Restore the paused state even on cancellation. Pass an AbortSignal as signal.

Keep the tab visible. Each variant warms for two seconds then runs for 20 seconds. Compare median, p95 and missed intervals. Marginal cost is the complete interval statistic minus its value with one layer removed. Negative deltas are possible. Repeat noisy runs before tuning. Use separate GPU timers for shader diagnosis. [Run the reference flight](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#interactive-review).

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

### Outdoor daylight and water

If an editable outdoor shot needs a new sky or a large horizontal reflective surface, check the active environment, scale, clipping planes and existing water first. Protect authored maps and keep any requested physical reference in its own comparison. When appropriate, add [outdoor layers](../scripts/outdoor.mjs) to the application's scene. The caller provides its own matching Three.js Reflector. Keep lighting and visibility changes scoped to the visual view.

```js
import {Reflector} from "three/addons/objects/Reflector.js";
import {outdoorLayers} from "./scripts/outdoor.mjs";

const direction = [-0.27, 0.155, -1];
const weather = outdoorLayers(THREE, {
  direction, cover: 0.47, altitude: 2580, Reflector,
  water: {height: 0, span: 6000, resolution: 512, chop: 0.9}
});
scene.add(weather.sky, weather.lake);
const outdoorPass = makeReal(THREE, {
  scene, renderer, quality: "high", direction,
  layers: {
    sky: {after: weather.sky, min: "low"},
    water: {before: existingWater, after: weather.lake, min: "high"}
  }
});
// In the render loop, immediately before rendering the existing scene
// weather.update(shotSeconds);
// On exit or before changing the quality setting
// outdoorPass.restore();
// weather.dispose();
```

Pick a positive cloud altitude above the camera. The moving cloud deck and water share the timeline, sun direction and seed. Supply elapsed seconds from the existing clock. The reflection renders another camera view. Reduce resolution from 1024 to 512 or disable the water pass on a constrained device. Check shoreline intersections, glints under occlusion, transparent receivers and mirror recursion. Use one reflective plane in a view. Omit water and Reflector for a sky-only shot, add only the sky object and leave the water layer out.

For a specifically selected equirectangular HDR sky, pass `panorama: {texture, rotation, brightness}` instead of using generated clouds. Use a loaded linear texture, yaw in radians and a positive linear brightness. The module samples a static panorama and leaves the caller's texture intact on disposal. Match the key direction to the sun and check the horizon at the shot's opening and closing frames. Keep the camera and exposure fixed when comparing skies. A field-level panorama containing nearby trees can break the scale of an aerial shot. A sky-only panorama avoids that issue. Do not replace an unavailable selected file.

### Physical materials, cloud volume and water motion

For editable outdoor WebGL 2 scenes, inspect material names, world scale, UVs and water level first. Prefer existing authored maps. Confirm one scene unit represents one metre for the supplied wave spectrum. Select only named, untextured standard materials. Use the following additions with the outdoor example above. Replace the weather declaration and keep its layer registration, shared clock and restoration calls.

```js
import {surfacePass} from "./scripts/physical.mjs";

const weather = outdoorLayers(THREE, {
  direction, cover: 0.49, altitude: 920, cloudSteps: 32, Reflector,
  water: {span: 6000, height: 0, resolution: 512, chop: 0.9,
          segments: 256, focus: [0, 0]}
});
// Apply after makeReal and restore before outdoorPass.restore().
const surfaces = surfacePass(THREE, modelRoot, {
  "Panel paint": "enamel", "Accent": "signal", "Rim": "alloy",
  "Housing": "graphite", "Cockpit": "canopy"
});
// Check surfaces.count against the intended meshes.
// surfaces.restore();
```

- The names on the left must match the supplied model. Enamel uses panel lines, height and roughness on UV-mapped meshes. Check tiling, seams and highlights at glancing angles. The canopy is a coated, opaque finish. Leave real transmission, transparency, custom shaders and textured materials under the artist's control. Exclude a mesh using `mesh.userData.folkexSkip = true`.
- Use 18, 32, 48, 64 or 80 steps for the moving density volume. Zero keeps the earlier sky. The volume samples sunlight through the cloud at four distances. Evaluate sunlight, silhouette and reflections together. Check a known HDR for baked clouds before adding a second layer. A ground shadow needs its own pass.
- Set water grid segments to 128, 256, 384 or 512. Zero keeps the planar surface. Place the high-density part of the grid near the camera path with `focus: [worldX, worldZ]`, within 10% of span on each axis. Choose a grid fine enough to resolve the longer waves. Use a single horizontal reflector. Keep this visual surface separate from gameplay collision.
- Optional `water.bed` takes `{texture, bounds: [minX, minZ, width, length], range}`. The linear red channel stores still-water depth divided by range with V increasing along world Z. Use the actual terrain. The caller owns the texture. Without a bed, there is no shoreline foam. Review water level and coverage for the entire route.
- Compare the existing view, one layer at a time and all layers together. Match pose, time and seed. Measure frame time on the target device after warm-up. For a finished movie, estimate depth from the upgraded shot or export matching geometry depth. A flattened video alone cannot recover the original surface materials or water geometry.

### Aircraft motion and wake

Use [flight-effects.mjs](../scripts/flight-effects.mjs) on a rigid twin-engine aircraft in an editable Three.js scene. This pass expects an unparented perspective camera, an identity scene root, a full-size sRGB WebGL 2 canvas and metres with local +Z pointing aft. Supply the actual exit centres and wingtips. Each flight needs its own anchor measurements. The numbers below describe North Passage.

```js
import {flightEffects} from "./scripts/flight-effects.mjs";

const flight = flightEffects(THREE, {
  renderer, scene, camera,
  nozzles: [-1, 1].map(s => new THREE.Vector3(.96*s, 0, 4.974)),
  tips: [-1, 1].map(s => new THREE.Vector3(6.81*s, .255, 3.39)),
  poseAt: (t, matrix) => matrix.copy(aircraftWorldMatrixAt(t)),
  trailSeconds: .16
});
flight.render(seconds, t => {
  // Rebuild the unshaken camera and all moving layers from this absolute time.
  const bankFraction = placeSceneAt(t);
  return Math.min(1, Math.abs(bankFraction));
}, {fps: 24, angle: 195, samples: 5, shake: 1, heat: 1.45, vapor: 1});
// On teardown call flight.dispose().
```

The caller implements `aircraftWorldMatrixAt` and `placeSceneAt` from the same path, rig and clock. Support a short pre-roll before frame zero and shutter samples beyond the final frame. The centre sample runs last. A simulation or a live game needs cached visual poses. Never advance gameplay, sound, physics or input once per shutter sample.

- **Motion blur.** Average 1, 3, 5 or 7 complete views over a symmetric shutter interval in display-linear light. Set the angle to zero for a single sharp exposure. Check the wings, silhouette and glints for repeated edges.
- **Camera vibration.** Reset camera orientation on each call. Scale the bounded rotations with a normalized turn or load cue. Keep translation fixed. Compare after a seek and through a full turn. Set `shake: 0` for a stable camera.
- **Engine heat.** Project the two local +Z axes and refract pixels downstream of the exits. Protect both rims when their projections overlap. This screen effect is designed for a rear chase camera. Check any foreground crossings. Use `heat: 0` if the exhaust is hidden.
- **Condensation.** Evaluate four tapered ribbons from the last 49 sampled poses. A short wing vortex reads differently from a persistent high-altitude contrail. Choose the length and strength for the shot. This is an art-directed wake without a humidity, combustion or pressure model. Set `vapor: 0` to remove it.

The three strength parameters accept 0 to 2. Compare against a clean frame at the same time. Re-estimate depth for finished footage and hold earlier finishing settings constant. A plate-only project requires separate tracking and masks for the moving sources.

### Airflow and condensation

When the shot calls for a weather-dependent near wake, use the anchors and absolute timeline above. Save the original take. Add the optional `airflow` object to the render settings. Omitting it preserves the earlier Flight pass. The following numbers are illustrative scene inputs. Ask for recorded weather and aircraft parameters if a specific event must be reproduced.

```js
const airflow = {
  temperature: 4, humidity: .964, pressure: 100000,
  crosswind: 9, headwind: 1.4, turbulence: 1,
  exhaust: 780, exitSpeed: 315, mass: 8700, core: .192
};
flight.render(seconds, placeSceneAt, {
  fps: 24, angle: 195, samples: 5, shake: 1, heat: 1.45, vapor: 1, airflow
});
```

- **Coordinates and units.** Use metres and seconds. The example flies mainly toward −Z with Y up. Wind components point along world +X and +Z in m/s. Turbulence is a dimensionless gust multiplier from 0 to 2. Temperatures use °C, pressure Pa, relative humidity a fraction, mass kg and initial core radius m. Verify the frame and scale before adapting the example. The pose callback needs at least 0.225 s of prior motion plus half a shutter interval.
- **Liquid wake.** The [airflow module](../scripts/airflow.mjs) samples 65 recent poses and estimates relative speed, lift, circulation and the pressure deficit of a widening vortex. The dry expansion step estimates cooling. A [liquid saturation fit](https://preview.weather.gov/media/epz/wxcalc/rhTdFromWetBulb.pdf) controls droplet onset. Five relaxation steps approximate condensation and evaporation. Three strips per tip follow rotating filaments and midpoint wind advection. This treatment targets [short liquid trails over the wings](https://prod.satcorps.smce.nasa.gov/site/doc-library/208-Minnis.CONTRAILS.Ed2.pdf#page=3). It does not model persistent high-altitude ice contrails.
- **Heat.** Each nozzle contributes 18 widening, cooling slices. The view accumulates projected gradients of a density-dependent refractive index, motivated by [density-gradient imaging](https://ntrs.nasa.gov/citations/20190000775). A display gain and procedural small eddies keep the effect legible. This is a reduced optical model for an unobstructed rear view. Check the rims and foreground crossings.
- **Wind.** Gusts vary with position and time. The same field at water level can modulate the detail grid's small ripples. Update `weather.lake.material.uniforms.uBreeze.value.set(airflow.crosswind, airflow.headwind, airflow.turbulence)` when using that grid. Reset to zero on bypass. The model leaves the flight trajectory untouched.
- **Checks.** Seek to a banked frame. Compare dry and moist air, opposite crosswinds, calm and turbulent flow, and exhaust at ambient temperature. Confirm that only the intended local effects disappear. Keep any estimated video depth and final grading downstream of the 3D pass. Avoid claiming measured temperatures, aerodynamic accuracy or full computational fluid dynamics.

### Native UHD flight review

For a [registered UHD comparison](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#native-uhd-flight-review), separate geometric changes from sampling and grading. Render the original and revised mesh at the same native resolution and sample count, with the same camera pose, material settings and shutter. Inspect a crop at 1:1. Then compare the two delivered camera treatments. Use the original lower-resolution frame solely on the comparison side.

- Preserve each survey vertex and the triangular interpolation in planted areas and at the waterline. Detail exposed faces. Verify the registered terrain, scatter distribution, trajectory and focus target after reopening.
- Resolve light at the target resolution. Calibrate pixel pitch, focal distance in pixels, rolling-shutter offsets and droplet thickness filters. Unitless transmission stays unchanged. Multiply pixel offsets by the resolution ratio only once.
- Retain the shot's registered atmospheric, wave, gas, depth and motion controls when testing the same path. They have their own spatial limits. Recompute fields if a new silhouette invalidates their registration. Never use a resized display frame to generate scene light.
- Preserve exposure and wet histories across omitted frames. Use adjacent frames for rolling readout and ghosts. Verify the assembled clip's frame count, transfer metadata and time base. Identify retimed inspection copies separately.

### Scene-linear effects and changing water

For a finished HDR shot, use floating RGB from the renderer for every colour sample. A timing ledger may drive an effect but a display plate cannot supply lighting. Keep the original working space, shutter, registered assets, frame rate and output dimensions. Check the source and inherited assets before running the [North Passage recipe](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#scene-linear-effects-and-changing-water).

1. For a remeshed water surface, evaluate the original density, modifiers, materials and attributes at the centre of the shutter. Use a temporary mesh for that exposure only. Give each point a float vector named `velocity` in local metres per second for this world-aligned, metre-scale study. Enable object and deformation motion in Cycles. The [Cycles implementation](https://github.com/blender/blender/blob/main/intern/cycles/blender/mesh.cpp) supports motion from this attribute. Never match vertex indices across different topology. Recompute at every film frame. The original solver and Blender source stay intact.
2. Use the measured fine-grid MAC velocities inside the contact region. Feather three cells into the normal speed derived from the temporal mass change at the margins. This estimate cannot recover tangential currents outside the recorded region. Check a constant-speed plane, verify a zero-velocity control with the same seed and shutter, and inspect both a stationary camera and the actual take. A missing warning alone is insufficient.
3. Accumulate cloud light and transmission in one floating attachment and water ray offsets in another. Refract the original light along those rays, add the atmospheric source, then integrate gas refraction and condensation. Transfer a linear fraction of hot light into glare. Keep optical masks bounded while leaving radiance free to exceed one.
4. Recompute the VDA depth guide and track using unencoded images. Bounded RGB and grayscale projections are for computer vision only. Never feed them into the colour path. Preserve the focus pull, breathing and physical water and condensation histories. Filter premultiplied wet coverage in linear light. Remap the full floating plate using the estimated row delay. Use positive interpolation weights around hot pixels.
5. Record the light arriving at the virtual sensor before either exposure. Store both raw arrays and merge before colour interpolation. Grade the floating reconstruction. Derive the SDR print and the wider PQ rendering from the same layer densities. Keep the unclamped EXRs, code-value previews and encoded files separate.
6. Inspect the sun, wet glass, moving engine rims, waterline and dark rock detail. Check the PQ metadata, range, frame count and a decoded sample. A numerical check cannot certify an HDR master on a calibrated display.

This study uses local scene units, an estimated rolling scan and a simulated dual-exposure camera. Its shader lights and film densities are artistic controls. The original Cycles indirect clamp and finite sample count remain in force.

### Linear HDR and dual exposure

Start with a fresh RGB OpenEXR from the Cycles scene. In the default Blender working space use scene-linear Rec.709 primaries, 32-bit float and lossless ZIP. Keep the original exposure, motion blur and camera transform. Check the active view layer, linked assets, fluid caches, scan timing and original sampling settings. Disable the display transform on file export by selecting a scene-linear EXR output. Record any renderer clamp. A display PNG, camera movie or sky dome cannot supply the original scene radiance. Check project color management separately, since an EXR extension alone does not identify the primaries or transfer function.

For a trusted local render use a Python environment with NumPy and OpenCV built with OpenEXR. Run from the installed skill folder.

```sh
python -I -B scripts/dual_exposure.py render.exr out --ev 0 --stops 6 --frame 1
```

Use a new destination and even dimensions. Supply only three floating colour channels. A co-timed pair shares one motion integration. The shorter path collects less light without inventing motion at another time. Set the effective long exposure in stops relative to the input. Set the gap between one and nine stops. Use the same frame ID to replay photon, read and row noise. Changing the ID creates another draw while the pixel and column pattern stays fixed.

- Each RGGB branch has a 24,000 electron well, a 512 code black pedestal and a 14-bit digital ceiling. The capture model includes fixed response, Poisson noise, line and column offsets and read noise. Negative radiance contributes zero charge. The source is preserved.
- The knee moves from the long reading to the normalized short reading between 71% and 95% of range. Merge before colour interpolation. Inspect `long_over`, `recovered` and `both_over` in Capture.json. They count nominal well overflows before noise. Actual ADC maxima are separate. Sites beyond both wells have no recoverable detail in the merged measurement.
- Mosaic.npz contains unsigned integer planes, exposure metadata and the RGGB layout. Merged.exr is a floating estimate in source exposure units. This synthetic pair cannot stand in for a manufacturer's camera file. No camera-specific spectral calibration or second time sample is implied.
- Long.png and Short.png use their own exposure levels. Film.png develops the merged exposure through three smooth log-exposure density curves with a toe, unequal layer slopes and a shoulder. This is an original print simulation. Compare against the same curve on the long exposure alone. Test clipped reflections with a common four-stop pull before printing.
- PQ.png contains full-range 16-bit BT.2020 PQ code values for a dedicated encoder. It uses a separate hue-preserving display transform with 203 nit diffuse white and a 1,000 nit asymptote. Tag the converted video for BT.2020 non-constant luminance and ST 2084 and review on a suitable display. Keep an SDR comparison for ordinary players.

The North Passage example keeps its atmospheric and wet camera overlays separate. It registers a filtered print difference to the original rolling scan, follows focus and breathing, attenuates the difference behind droplets and mist, then reapplies the internal reflections and prior noise texture. This is a display composite. Only the Cycles plates, mosaics and merged HDR supply linear capture measurements. Never describe the older effects as native HDR.

### Sensor and internal reflections

Preserve the master and check the source frame times, colour encoding, existing flare, shutter blur, grain and exposure. Work from linear passes when supplied. If only the finished image is available, identify the estimated response explicitly. A display plate cannot restore clipped highlights, occluded geometry or the original raw photocharge.

1. Register row timing against the sensor orientation and frame timestamps. For a centred top-to-bottom read, the top and bottom rows sample half a scan before and after the frame centre. Use render velocities or neighbouring views when available. With estimated flow, compare forward and backward correspondences. Suppress disocclusions, prevent border streaks and inspect a fast edge at enlargement. Avoid adding another full exposure interval to baked motion blur.
2. Track the key and strong highlights through the same optical centre, camera roll and focus history. Propagate ray height and slope through refractive and reflecting interfaces. Compare the primary focal plane against the ghost footprints. Check reflection parity, coating losses and the aperture stop. Keep broad glare and the source flare fixed across the internal-reflection comparison.
3. Sample relative light on the selected filter mosaic. Separate the stable response map from the frame-specific shot, read and row terms. Tie the electronic gain to the exposure record. Quantize, demosaic and apply the response curve in the same order on the clean and noisy branches. Inspect both smooth sky and shaded detail. Display the true noise level at an integer enlargement before considering an amplified diagnostic.
4. Reopen the edit. Compare simultaneous versus rolling, reflected versus unreflected and clean versus noisy, changing one variable per pair. Keep the source frame number beside every crop. Recheck the compressed video since delivery encoding can remove subtle noise.

The North Passage preset follows [Dewpoint](#focus-and-condensation) with `row_scan.py`, `internal_light.py` and `film_sensor.py`. NumPy and OpenCV are required. It uses a 17.6 ms readout, a virtual four-element paraxial lens, a nine-blade stop, a 24,000-electron full well and a 14-bit converter. The scan estimates a centre-time warp from finished frames. The lens computes footprint position, size and throughput with illustrative coatings and a soft pupil. It omits full off-axis aberrations and ray clipping by a physical barrel. Exposure, analogue gain and radiance are synthetic. Exported images are 8-bit and the shot is silent.

### Focus and condensation

Separate acquisition, optical response and the thermal state. Keep the source camera, exposure, shot length, colour treatment and the [wet cover](#wet-camera-cover) cache registered. Recover the camera and subject transforms from the original scene. If only a flat movie exists, identify which subject and cover depths have to be estimated before proposing a focus pull.

1. Meter projected bead area near the subject. Require a persistent candidate, allow brief occlusions and use separate release thresholds. Move the actuator in reciprocal metres. Record the commanded target and the actual actuator position independently. A rapid target switch must not cause a framing jump.
2. Apply depth blur to the far scene in linear light. Resolve near refraction from the clean plate and the existing water height field. Decrease the effective cover blur as the lens approaches its near stop. Apply the same principal-point magnification to the entire stack. For a breathing check, freeze only magnification. Keep blur radius, focus path, timing and humidity identical.
3. Estimate dew point from the local vapour pressure. Track the glass temperature, condensed water, ventilation and heater feedback in window coordinates. Deposit when vapour pressure exceeds saturation at the glass. Cap drying by the available mass. Let moving beads sweep away moisture. Keep nucleation sites fixed on the glass between frames and scale their scattering by the condensate field.
4. Fork the same peak state into separate heater-off and ventilation-off runs. These switches affect the thermal model. All three take the same external wake, droplet positions, timing and optical controls. Compare remaining film mass and the same full-size crops. Check the dry start, acquisition, return to the far target, peak moisture and clearing at normal speed.

The North Passage preset uses `focus_drive.py`, `window_dew.py` and `lens_climate.py`. It requires NumPy and OpenCV, the registered 480-frame flight, both Slipstream movies with their checksums, and the saved particle and force data. The first stage reads projected area from stored geometry. It does not infer depth from arbitrary footage. The effective 2.12 mm pupil, 2.3% maximum inward breathing, heat transfer rates and weather are adjustable shot assumptions. The rig models two optical planes and a thin surface. It cannot establish a real lens's minimum focus distance, measure humidity or recover missing background detail.

### Wet camera cover

Establish which surface is exposed to water. Register the view transform, cover offset, field of view, timing and gravity. For a chase shot the airplane and camera can have different velocities. Keep the shot's existing grade and lens processing in both versions.

1. Intersect live world-space particles with the moving rectangle between frames. Reject back-face crossings, discontinuous cache slots and off-window points. Count direct hits separately. A near miss cannot wet the cover. If the shot calls for *new* spray, sample an explicit secondary distribution from the parent flow. Preserve its seed, launch velocity, particle ID and impact time. Never describe those contacts as observations from the original cache.
2. Project airflow, gravity and camera acceleration onto the tilted cover. Pin small beads, allow larger beads to slide, and conserve the radius-cubed budget through breakup and coalescence. Record water lost to the film, drying and departures. Keep streaks in window coordinates. To inspect causality, replay the same hit ledger with one force disabled at a time.
3. Build a thickness field from the caps and residual streaks. Bend source rays at a flat entrance and a curved water surface. Check that a flat parallel slab has zero directional offset. Examine highlights, menisci, motion softness and refraction across a straight background edge. Keep the dry image exactly intact away from the matte.
4. Check a pre-impact frame, first contact, maximum load and runoff at delivery size. Mute the upper layer in the edit to recover the parent. Recompute refraction after changing the underlying pixels or framing.

The North Passage preset uses `lens_spray.py`, `wet_glass.py` and `lens_optics.py` in order. The first two use NumPy. The third also needs OpenCV. It expects the registered 480-frame Prism take at 24 fps, its original three transforms per frame, the wake MDD and eight-channel flight measurements. Use a fresh output folder. Do not point the preset at unrelated videos or silently fill absent caches.

The sampled ejection envelope, retention, effective defocus, cover shear and streak decay are shot controls. The mass audit covers the bead solver. The optical film is a decaying reconstruction with a screen-space reflection estimate and reflected image borders. It cannot recover a hidden background or reproduce a calibrated multi-element lens. A full free-surface or compressible flow calculation would require different measurements and a coupled solver.

### Dispersion and foam interactions

Use [Littoral](#sunlight-and-bursting-bubbles) as the reference. Keep the original light, cache timing, geometry, camera and exposure. Three observations are useful.

1. **Underwater rock.** Run [spectrum.py](../scripts/spectrum.py) with the [CUDA kernel](../scripts/caustic.cu) on the same upper envelope. Use separate Fresnel factors, refracted directions, first hits and extinction for 650, 550 and 450 nm. Decode each non-color channel by squaring its value. Inspect the ungraded map as well as the image seen through water. The existing height gate keeps the light on the registered receiver. Reject illumination on dry cells.
2. **Film.** Track the scale and identity of each dome. Vary the optical thickness with drainage, compression and position on the cap. The relative phase uses twice the optical path through the film, including the angle inside the water. Mix a restrained reflected lobe with the Cycles thin-film BSDF. The model uses an air-like substrate. A matching substrate and film index would eliminate one of the reflections. Preserve the original water shader on airborne jet drops.
3. **Neighbour contact.** [rafts.py](../scripts/rafts.py) follows the previous surface ledger. The broad phase bins XY coordinates and the narrow phase uses XYZ separation. The offline mesh covers only histories that have at least one neighbour contact. Isolated residues keep the original whitewater mask. Compression changes the cap axes. A smaller cell can transfer at most 7 percent of its volume proxy in one step. Only sustained contact can trigger a merge and a cell can merge only once per frame. The larger cell inherits the combined proxy and keeps its original remaining lifetime. Check the event history and the animation attributes across the full shot.

Three representative bands approximate visible dispersion. The underwater loss coefficients and highlight gain are artistic controls. The contact model conserves the radius-cubed proxy during redistribution, while the earlier film and breaker masks keep draining independently. It does not solve pressure feedback, diffusion of gas or an evolving surfactant concentration. The portable skill contains the numerical tools. Blender assembly is in the repository examples.

### Sunlight and bursting bubbles

Decide which side of the surface the camera sees. In a wide shot keep the sun, water depth, lens, grading and wave timing fixed. Add a matched underwater detail and track one surface bubble. The North Passage preset expects the complete [Capillary](#capillary-contact-and-refraction) and Spindrift inputs. Use the source repository examples for Blender assembly. The portable skill contains the numerical tools only.

- Measure the illuminated surface, the real receiver and the direction of the sun. [Project light](../scripts/caustic.py) through the evaluated interface with the [CUDA kernel](../scripts/caustic.cu). Four rays per 2 cm source texel sample a finite sun. Use Snell refraction at 1.333, Fresnel transmission, local crest shadows, foam attenuation and underwater extinction. Deposit the surviving power on the first terrain or rock hit. Reject dry or mismatched receivers. Decode the non-color sequence as twice the squared signal.
- [Replay the air parcels](../scripts/arrivals.py) against the original cache. Fail on any different frame. Identify each event by exit frame and prior air slot. Reject expiry, solid contact, domain escape and buried or steep sheets. A bubble can wash out before its film ruptures.
- [Track surface foam](../scripts/whitecaps.py) at 24 fps. Give the dome one or two frames, then retract its broken rim and launch droplets ballistically. Transport the residue in the measured horizontal flow. Give each patch a seeded, radius-dependent lifetime from 0.34 to 2.4 seconds. Its initial 90 ms spread and power-law drainage affect the additional mask only. The earlier whitewater layer has its own history.
- Verify the identity and MDD counts for every frame, including the final survivors. Inspect the cap, first open frame, returning drops and late decay at the same time on both sides. Look for rings that float, slide on rock, or glow in a dry patch.

These are local secondary effects. The height field sees only the upper sheet. The small optical ripples, scattering gain, foam drainage, breakup and jet sizes are appearance models. They do not resolve overhangs, all light paths, gas pressure, surfactants or feedback into the main FLIP solve.

### Capillary contact and refraction

Preserve the measured bank, parent liquid, spray landings, air trajectories and camera. The [contact equations](../scripts/capillary.py) are usable without Blender. The [worked inlet](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#capillary-contact-and-refraction) adds the Blender surface solver and optical materials.

1. Work in metres. For a bead of equivalent radius r, compare projected weight with the pinning force 2 σ r Δcosθ. Relax the tangent speed with contact drag. Use the capillary time √(ρr³/σ) for shape recovery. The sample uses water density 998 kg/m³ and surface tension 0.072 N/m. Its unresolved relief and hysteresis are artistic parameters. Keep the bead on the original triangles. Test pinned, sliding and shedding cases separately.
2. Search neighbouring contact points after every substep. Check compatible normals and height before joining droplets. Combine volumes and weight velocity by volume before projecting onto the next tangent plane. Reserve a free slot and verify both contacts before releasing a satellite behind a stretched moving drop. Use the local Weber and Bond numbers to drive stretch and the release condition. Record IDs, radii, positions and substeps. A sphere count alone cannot prove a merge or split.
3. Remove the transferred volume from moving beads. Sweep narrow sections between consecutive contacts. Taper the deposit with age and leave the original broad wet material underneath. Check the budget against emitted, retired, transferred and remaining bead water. The old liquid solve is the driver. No secondary pressure or mass returns to that grid. A thinning strip represents wetness rather than a resolved micrometre-thick film.
4. Keep clear cell centres inside the existing whitewater mask, with scattered light around the edges. Compare more than one cell size in motion. At a submerged air pocket, use the index of air relative to water. Check total internal reflection with a moving close camera. The example uses three RGB indices and perturbs real bubble geometry. This is a dispersion approximation with finite path samples.
5. Match the same camera, shutter, image transform and lights on both sides. Include the chase shot for context and a fixed macro crop spanning a real collision and detachment. Inspect saturation of every pool and measure the contact error. Parent FLIP settings and particle counts do not measure optical quality.

### Bubbles and runoff

When a wide shot hides small features, preserve the camera and add matched detail cameras. Measure the air and solid interfaces before changing the lighting. Inspect at projected pixel size, then step through a plunge, a rise, a receding crest and the wet face that remains. Compare with the same glass, sky, exposure and camera aids in each pair. The [inlet example](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#bubbles-and-runoff) includes the Blender bridge and local requirements.

1. Preserve the registered domain, phase and bed. Use the fine option of the [GPU solver](../scripts/shore_flip.py) to halve the spacing in all three dimensions. Rebuild the solids from the original mesh triangles. Check cell count, particle count, outer wall closure, divergence, velocity limits and last-frame containment. Allow room for detached particles above the crest. Treat near-wall samples and any limited steps as diagnostics.
2. Use [entrainment.py](../scripts/entrainment.py) to seed air beneath steep or plunging crests. The current crop stores cell-centred projected velocities at 0.1 m/s precision. It starts at (55, 126.2, −2.4) m and covers 18 × 24 × 6 m. Interpolate at the current position, apply a delayed drag response and size-dependent upward slip, and retire parcels at the air interface or rock. Render the air pockets with the refractive index of air relative to water. Drive absorption and scattering with the same liquid density grid.
3. Use actual spray landings to seed surface beads. Return each centre to the nearest rock triangle every step, project gravity into the tangent plane, and use a size-dependent pinning threshold. Align elongated beads to the surface normal and downhill direction. Remove beads when submerged, detached or expired. Record the distance from each contact point to the source surface separately from the visible cap height.
4. Keep the previous film, foam and wake. Compare live instanced counts with the baked records after a clean reopen. Diagnose glints with an identical macro fill on each side. Keep any additional inspection lighting out of the flight.

The liquid uses a 3D FLIP/PIC solver. Entrained air and runoff are secondary animation models. Buoyant slip, adhesion, microscale streaks, finite pool sizes, drag, thinning and lifetime are shot controls. Neither secondary layer solves a coupled air–water pressure system or changes the resolved liquid mass. The film atlas keeps the original sample spacing and filters the finer deposition field.

### FLIP around rocks

For water that climbs a boulder, separates or falls back into the pool, inspect two cameras. A fixed waterline shot shows the moving contact line. The original camera shows whether the change fits the rest of the shot. Keep the same timing, optics and light rig. Render the film pass a second time with only the original stone materials restored.

**Register.** Check linked rocks, evaluated instance transforms, terrain, water clock, units, source wind and intended impact time. Use a separate writable copy. In the [North Passage example](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#flip-around-rocks), the signed rock field and bed occupy a 32 × 38.4 × 8 m box. XYZ starts at (48, 119.2, −3.2) m. Arrays are ZYX, ordered upwards from the bed. The mask uses 0 for open cells, 1 for the terrain and closed boundary, and 2 for stone. This registration is specific to the shot. Require a new survey, boundary model and tuned scale before adapting it.

**Solve.** Run the [FLIP driver](../scripts/shore_flip.py) with the packaged [CUDA source](../scripts/shore_flip.cu) and the existing local GPU runtime. Seed eight particles per wet cell. Transfer to staggered faces, apply gravity and a phased wave paddle, project velocity with a pressure solve and blend 94% FLIP velocity updates with 6% PIC. Advance at three substeps per 24 fps frame. Check mass transfer, finite values, speed limits, projected divergence, event capacity and final solid occupancy. The 0.20 m grid, forcing, damping, velocity cap and closed edges are shot settings. Review the seam where the reconstructed volume returns to the original swell. Count separated vertical spans as a diagnostic only. They can include detached water.

**Shade.** Reconstruct the free surface from the density sequence. Keep the previous foam outside the patch. Emit a finite pool of visual parcels from fast, exposed contacts, then integrate gravity and wind drag. Retire them on re-entry or landing. Deposit a bounded film near the rock, drain downward and retain moisture longer in selected pores. Interpolate adjacent atlas slices at the shading point. Reduce diffuse reflectance and roughness, then increase a water coat with IOR 1.333. Look for sky highlights after a crest retreats. On the distant bank use a slowly receding high-water mark.

**Limits.** Secondary spray does not feed momentum back into this patch. The aircraft wake retains its own two-way local model. Surface retention, streaks and droplet size are visual controls. The patch is a local graphics simulation, unsuitable for safety or coastal engineering. Changing mesh topology prevents within-frame deformation blur on this water in Cycles. Inspect shutter edges, storage and field orientation before committing to a full render.

### Breakers, branches and light

For a coastal animation, start with the registered water, terrain, wave clock, wind grid, light rig and a writable shot copy. Compare full frames and a fixed bank view. Watch the passage of at least one crest. Keep timing and focal length locked. Inspect in motion before judging a single frame. [The repository example](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#breakers-branches-and-light) requires the licensed local North Passage rig.

**Spilling water.** The [surf module](../scripts/surf.py) is specific to the study grid. Sample elevations in metres. Include actual rock transforms and reject vertices outside the waterline band. Use anisotropic distance to the shore to turn the incoming crests. Breakage drives a bounded foam fraction. Backtrace its incoming fraction from neighbours, decay the old layer and add new foam only to the remaining capacity. Warm the shore for eight seconds before the shot. Read shift, fraction and vertical displacement from the cache in the water modifier. Confirm that deep-water vertices use zero offsets. Check the new height relative to the old animated surface. Closed islands and thin projections can be smaller than the grid. Use a mesh or particle liquid solve for an overturning lip. This model represents spilling breakers with additive displacement and a transported scalar.

**Canopy.** Use the first layer of the registered OpenFOAM wind field. Convert east and north velocities into rotation axes. Hold each instance at its own root in world space. Add a travelling gust, then deform the original source branches in local space. Scale motion by distance from the trunk, pin the root collar and change phase with branch position. Test all ten sources at more than one instant and compare instance roots by identity. The wind sample is spatial. The gust frequencies, tip flex and damping are art direction. Source instances of a given model share a local flex pattern. This study uses per-frame branch geometry without within-shutter branch deformation blur.

**Light in spray.** Verify a nonempty density grid on the original two-way wake. Remove self-emission from the medium and the drops. Use a water IOR of 1.333, low roughness, partial transmission, scattering, absorption, shadows and a forward phase bias. Keep a direct sun, wide fill, the animated HDR sky and warm engine lights. Compare against the old luminous wake, then compare the same frame with a light switched off in a separate test. In the local study, the mist uses 0.104 m voxels and up to four volume bounces in Cycles, with six total bounces. The finite path budget, particle radii, color and light intensities are shot settings. The terrain mist, refracted exhaust and lens passes remain separate. Do not describe those external passes as participating in the same light transport.

Reopen the saved project offline with automatic execution disabled. Check mesh cache sizes and values against the bake, linked materials and evaluated motion. Keep private scene data, linked sources and footage local.

### Air and water at the inlet

For a request to couple a low flight, separate the prescribed upstream flow from the **local** two-way calculation. Keep the previous film, drone or aircraft clearance and measured camera matrices. Use [the inlet study](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#air-and-water-at-the-inlet) with the licensed rig and authorized maps. Verify the three independent exports, dimensions, orientation and cross-correlation with the registered height map before using the new masks. Keep the existing inlet mesh in a comparison about forest, shore and spray.

Use [coupled_spray.py](../scripts/coupled_spray.py) for this scene's 480 × 8 underwing signal, wave spectrum and 480 pressure packets. It writes a Blender MDD, 480 interface textures, updated optical slopes and an exchange report. Use a fresh output directory per run. Generate a control with `--open-loop` to withhold contact and drop reactions from the local air. Keep the source, driver, spectrum, camera, frames and random seed identical. Check the two air velocity histories and water heights, accumulated impact counts, per-step impulse residuals, parcel budget and visible wake. The earlier cinematic flight and this control answer different questions.

The local model advances four times per frame. It represents horizontal transport and vertical motion in a shallow air layer, gravity waves with an effective water inertia, and parcels with wind, drag and gravity. It applies equal and opposite contact impulses and returns drag impulses to the air. Ejection and return alter the sheet momentum. Foam and shading use the local response. The larger terrain wind and upstream gas volumes stay prescribed. Ambient forcing, damping, gravity, the open moving boundary and the lifetime cutoff exchange momentum or mass with the surroundings. Report exits separately. The effective column depths, ejection law and visual density are artistic parameters. The result is unsuitable for engineering predictions.

### Cycles and Geo-Scatter

When a matched flight needs an editable Cycles scene, use the [repository study](https://github.com/Folkex/folkex-blender-studio/tree/main/examples/make-it-real#cycles-and-geo-scatter). It requires a specific local Geo-Scatter source rig and licensed linked assets. Confirm the source, Blender build, extension version, system names, instancing layout and asset IDs first. Ask for missing originals. Keep restricted projects and their output local.

- **Register the shot.** Convert the original camera and vehicle matrices together into Z-up coordinates. Keep the 44° vertical lens, timing, bank and shake. Compare evaluated transforms to the original on every frame. Validate the reopened scene with scripts disabled.
- **Separate the banks.** Use elevation, slope and stand density on the same sampled surface to drive distinct live Geo-Scatter systems for trees, rock and ground cover. Check the evaluated instance counts and inspect for detached or submerged objects. Preserve the originals and store the new scene separately.
- **Set the light.** Sample the existing sky in linear HDR once per second and interpolate the environment. Keep the solar direction, water wave spectrum, terrain footprint and aircraft geometry registered. Check for missing probes, clipped highlights and silent black captures.
- **Review the wake.** Cache positions from the local gas and surface response with wind, gravity and drag. In Blender, filter inactive droplets and build a volume grid plus suspended points. The model estimates one-way spray. It does not solve two-phase feedback or conserve the water displaced by each droplet.
- **Finish the film.** Render the sun, water, reflections, spray, motion blur and focus in Cycles. Reapply wind-driven low clouds and water slope offsets using the original scene depth proxy, then heat and condensation from the local flow field. The proxy can disagree with individual new trees, rocks or waves. Estimate depth again for the lens and color pass. Inspect the native and finished pairs for shimmer and double blur. Record any shutter or aperture change.

### Traced light and spray

Use the [source example](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#traced-light-and-spray) with the verified low flight, local CUDA runtime and matching wind and wave data. Start with [Light over water](#light-over-water) to establish a reproducible control. Preserve the plate, poses and field data. Rebuild the bake if the terrain or sun changes.

- [Path light](../scripts/path_light.py) compiles [the transport kernels](../scripts/path_light.cu) through the existing local solver runtime. It follows cosine-weighted random paths, samples a finite solar disc at surface hits, and uses probabilistic path termination. Use 256 samples per point and up to four diffuse bounces for the comparison. The result is diffuse light on a static, triangulated 10 m surface with approximate reflectances and a sky model. The final frames combine this bake with the existing moving probe, explicit clouds and raster materials.
- [Water rays](../scripts/ray_water.mjs) use a rigid local hierarchy, wave normals and triangle intersections with the aircraft and luminous discs. The shader limits hierarchy traversal to 640 visits per ray. It ray marches the registered terrain and uses the mirrored pass to recover distant radiance. Narrow ridges, screen edges and fine ripples can show aliasing. Rebuild the tree after mesh changes.
- [Spray drivers](../scripts/spray_driver.py) measure velocity and pressure fluctuations in two fixed underside volumes in the original local gas solve. [Spray particles](../scripts/spray.mjs) use these values, pressure footprint, wave height, gravity, wind and linear drag. Birth strength, particle size and emission are art directed. This one-way effect cannot predict actual water entrainment or aerodynamic loads.
- Compare the original low flight, path light, traced reflection and spray in sequence. Keep the underlying camera path, shutter, scene, weather and post settings fixed. Use frames before depth processing to judge individual additions. Verify output permissions before sharing.

### Light over water

Use the [North Passage recipe](https://github.com/Folkex/folkex-blender-studio/blob/main/examples/make-it-real/README.md#light-over-water) from the source checkout. If using an installed copy, get the matching example files from the repository. Stop when the original airframe, input grid, weather data or rights to the export cannot be verified. Do not offer this height map as a generic lighting filter for unrelated videos.

1. Check every airframe vertex at every shutter tap against a conservative sum of wave amplitudes. Inspect the inlet and banks along the path. Keep a separate route file. The camera trails the jet by 37.5 m on both sides of the comparison.
2. Reuse the registered valley flow. Estimate the wind below the first cell centre using a logarithmic horizontal profile with 1 mm roughness and a linear vertical profile. The subgrid profile, assumed 98 kN pressure load and constant 16 m water depth are artistic inputs. The moving pressure model uses a 2 m spectral grid with four updates per frame and a moving output crop. Apply only slopes to the visible water. The separate local gas solve has no water boundary or ground effect. Keep these one-way estimates out of engineering and flight decisions.
3. Use [the light bake](../scripts/valley_light.py) with the 512 × 512 surface sampled from the example coordinates. Each 10 m texel integrates visible sky and terrain over 16 directions. One representative horizon patch per sector transfers diffuse light for three bounces. Rock, snow and water use approximate reflectances. RGB stores half the incident diffuse term. Alpha stores solar visibility. The finite footprint excludes remote occluders.
4. Apply [radiance](../scripts/radiance.mjs) after [the weather fields](../scripts/valley.mjs). The moving probe sees the terrain and sky with a simple water plane to avoid recursion. The main water view uses a planar reflection, dielectric Fresnel, roughness filtering, directional glints, masking and depth attenuation. Volumetric clouds use sun-path attenuation and progressively broader scattering lobes. The lower mist is a separate depth-clipped composite. These methods estimate light transport with a limited number of samples.
5. Check view matrices, shutter settings, route, weather, grade and timing before comparing. Review near and far ripples in motion. Inspect cloud shadows for stepping, avoid clipped glints and keep the original high flight separate. Share only outputs cleared for the intended use.

### Valley wind and wake

Use this mode with the matching North Passage source release. Verify Node.js 22, Three.js 0.180.0, esbuild 0.25.12, Chrome, Playwright, NumPy and Pillow. The field workflow uses local OpenFOAM v2512 for Windows, its Microsoft MPI x64 runtime and ParaView 6.0.1 with pvpython. Resolve the trusted runtime folder supplied by the owner. A portable installation can keep OpenFOAM-v2512, MPI64 and ParaView-6.0.1-Windows-Python3.12-msvc2017-AMD64 side by side under Blender/Folkex-CFD. Check versions and available space before a full capture. Never download, start or replace a solver as a silent fallback.

1. Export Channel.png with the example's export-channel.mjs. Open that 16-bit grayscale map in Gaea. Keep the 5,120 m span, 1,536 m height scale and -24 m offset. Use a new graph with Import and Erosion2, enable the primary output and verify the exported file. The coordinates are fixed. A different source requires registration and a new domain. Check usage rights before distributing any output.
2. Run [terrain_wind.py](../scripts/terrain_wind.py) with the grayscale export, fresh case folder, trusted OpenFOAM project folder, MPI directory, --pvpython and --weather. It runs blockMesh, deforms the grid, requires a clean checkMesh and runs steady simpleFoam. [terrain_fields.py](../scripts/terrain_fields.py) uses ParaView to read the final field and sample all 480 flight positions. Confirm the shape, coordinate conversion and sampled velocities. Zero-valued or uniform data require investigation.
3. Run [water_response.py](../scripts/water_response.py) on verified poses into the weather folder's waves directory. Capture the matching clean plate with --valley and --cfd, using [valley.mjs](../scripts/valley.mjs). Pass the sampled track.json to cfd.py using --route. Compare with the previous CFD take on identical camera matrices, finishing settings and timestamps.
4. Distinguish the steady air solution, unsteady near-field jet calculation, one-way visual cloud model and separate linear water estimate. The low cloud and pressure load are assumptions. The upper cloud deck is well above this flight. Preserve displacement units, isolate changes with the wake toggle and label diagnostic amplification. Never describe this workflow as a validated two-way simulation.

### Local aircraft CFD study

For a request to simulate flow around the editable North Passage aircraft, use [cfd.py](../scripts/cfd.py) with its adjacent [CUDA source](../scripts/cfd.cu), then [cfd_view.py](../scripts/cfd_view.py). Obtain the example from the matching source release. This workflow expects metres, two sealed rear outlets, a 44-degree vertical field of view, body and camera poses at 24 Hz and matching clean 1280 × 720 chase frames. A finished video, a height map or a depth pass alone cannot supply these inputs. For a different aircraft, first adapt and verify its solids, outlet shape, projection, motion and units. No automatic fallback to the analytic wake.

1. Check the local NVIDIA driver, CUDA Toolkit with NVRTC, GPU-enabled PyTorch and NumPy. The plate pass also needs OpenCV. Review the packaged source before running. Use trusted local libraries. The solver compiles its adjacent kernel in memory. It needs no network or credentials. Allow at least 6.3 GB for the full medium grid alone, plus the plates and video.
2. Capture the original route with the two analytical wake layers bypassed. Keep the camera vibration, shutter, surfacing and weather. Export the exact solid components. Start with a short control in a new directory. Verify uniform flow, outlet area, pressure, temperature, the Courant bound and a finer grid before a long run.
3. Use the saved fields for refraction and transient liquid. Declare the assumed air, wind and jet conditions and the optical gain. Run dry air and zero gain together as a bypass. Verify poses against the reference and use identical finish settings on both films. Save a synchronized field view with fixed units and scales.
4. Separate the calculated fluid fields from the display treatment. The model uses a coarse Cartesian grid, slip walls, prescribed exhaust, a changing body-frame inflow and one-way condensation. It omits resolved boundary layers, combustion, rotating-frame inertial forces, terrain coupling and water feedback. Report sensitivity and any clipping. Do not infer real performance, safety margins or validation from this artwork.

### Examples of selecting a treatment

| Shot | First intervention | Add only if the shot supports it | Failure to check |
| --- | --- | --- | --- |
| Winter rally | Separate powder, compacted tracks, tires and ice using height, normals and roughness. Ground the wheels. | Use a licensed winter environment, masked ice reflections, shallow snow scatter, headlight shafts and particles tied to wheel slip. | A mirrored snowbank, floating tires or spray at rest |
| Coastal flight | Separate the hull, glass, water and skyline. Match the sun to reflections and rough waves. | Place buildings by scale, foliage by altitude and slope, then clouds, exhaust shimmer and vapor when justified. | Reflections vanishing at screen edges or a flare behind a building |
| Mountain pass | Build relief at several spatial scales. Use distance extinction to separate ridges. | Test cascaded shadows, cloud volume, GPU particles and velocity-based blur separately. | Popping cascades, noisy skies or a blurred cockpit display |

These are production choices. Implement and verify scene-specific effects in the project before reporting them. The module supplies only the controls and defaults above.

For performance comparisons, lock resolution, weather, seed, renderer, route, inputs and timeline. Warm both paths, then record the same 20-second replay at each stage on target hardware. Report median and p95 frame intervals, device, visible artifacts and cost per added effect. A 60 Hz budget is about 16.67 ms. Reduce the most expensive failing pass first. Browser intervals measure elapsed time between callbacks. Use a separate timer to measure GPU cost. Never claim a mobile frame rate from a desktop preview.
