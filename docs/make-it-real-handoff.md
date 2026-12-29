# Make It Real · development record and restart guide

**Folkex Studio · 0.29.0 Summit · 28 December 2026 · Archived film study**

Make It Real is a workflow within the Folkex Studio skill for Claude and Codex. It covers illustrations, photographs, finished footage, editable Blender scenes, product renders, architecture, animation and interactive graphics. A user can request a realism pass in ordinary language. The available source determines which stages can run. The aircraft is one reference exercise.

**Last complete flight:** Radiance 0.28.0, 20 seconds, 480 frames at 24 fps, 1280 × 720. **Last engineering check:** Summit 0.29.0, native 3840 × 2160 Cycles plates at 16 fixed samples, including an equal-resolution geometry comparison and a one-frame camera and sensor round trip. A UHD flight movie was never completed. Work stopped at the owner's request.

The owner requested retirement of all local experiments, including editable study copies, raw plates, caches, local review pages and final movies. Old local links in conversations are historical. Git retains the source, tests, published example images, release archives and documentation. The repository does not contain the private scenes, purchased assets, software installers, external videos, model weights or the original reference PDF. Resuming the aircraft study requires rebuilding it. The code can also be used on a fresh subject without rebuilding North Passage.

## Find the right entry point

| Need | Start here |
| --- | --- |
| Decide what a request calls for | [Skill instructions](../skills/folkex-blender-studio/SKILL.md) and [Make It Real workflow](../skills/folkex-blender-studio/references/make-it-real.md) |
| Reproduce an individual study | [Recipes and sample commands](../examples/make-it-real/README.md) |
| Inspect implementation | [Skill programs](../skills/folkex-blender-studio/scripts) and [example builders](../examples/make-it-real) |
| Check releases and known limits | [Change history](../CHANGELOG.md), [validation record](review.md) and [license map](../LICENSE) |
| Install or update | [Installation guide](install.md) and [release packages](../downloads) |

## Working principles

1. Identify the original problem. Look for mismatched light direction, missing contact, distracting uniformity, scale, clipped highlights, excessive depth blur, weak materials or temporal instability. Preserve an intentional stylized look.
2. Lock identity, labels, silhouette, lens, timing, sound, framing and interaction unless the request changes one of them. A finished movie cannot provide the original surface geometry or the pre-display dynamic range of a scene.
3. Check scene links, archives, textures, models, add-ons and versions. Stop the affected comparison if an original is missing. Obtain the verified original or explicit approval for a specific substitution. Preserve the original file and reopen a working copy with scene scripts disabled.
4. Change one variable per control test. Match frame, shutter, exposure, seed, colour transform and output scale. Compare both the isolated layer and the full treatment. Review motion, edges, contact and the transition back from a focus pull.
5. Publish code and independently distributable examples only. Preserve provenance and license conditions. Keep local case data, personal paths, reference media and paid content out of packages.

## What was built

The links below lead to the implementation or the relevant recipe. Version 0.26.0 was a separate creature-motion release and remains part of Folkex Studio.

| Release | Capability and test subject |
| --- | --- |
| 0.2 | [Source routing](../skills/folkex-blender-studio/references/make-it-real.md#start-with-the-source), copy-based Cycles material and lighting edits, SDR finishing, reversible web layers, rangefinder turntable and lake-house controls. |
| 0.3 | Outdoor daylight, cloud motion, HDR sky selection, water reflections, wave normals, depth haze, presentation timing and the first North Passage aircraft route. |
| 0.4 | [Video Depth Anything Small](../skills/folkex-blender-studio/references/make-it-real.md#automatic-video-depth). Local inference on real road footage, overlap alignment, cut detection and matching variable-rate timestamps. |
| 0.5 | Depth-dependent extinction, visible sun shafts and separate foreground and background depth-of-field filtering. |
| 0.6 | Illuminated airborne particles, optical flare and temporal exposure adaptation. |
| 0.7 | Relative camera motion, moving occlusion and cloud shadows, colour grading, small lens distortion and colour separation. This is relative image tracking, not a calibrated world-space camera solve. |
| 0.8 | Physical finishes, coated canopy, metal and enamel, volumetric clouds with attenuation, dispersive waves and shore foam. |
| 0.9 | Shutter sampling, bank-sensitive camera vibration, hot-air refraction and short wingtip and engine trails. |
| 0.10 | Wind, gusts, paired vortices, humidity, expansion cooling, condensation, evaporation and advected engine heat. |
| 0.11 | [Aircraft flow](../examples/make-it-real/README.md#local-3d-flow-study). A local GPU finite-volume study, body-frame registration, grid comparisons, gas optical fields and VTI inspection. |
| 0.12 | [Valley wind](../examples/make-it-real/README.md#terrain-wind-clouds-and-water). Registered Gaea terrain, OpenFOAM wind, ParaView sampling, wake mixing through clouds and estimated surface disturbances. |
| 0.13 | Low-altitude path and clearance checks, terrain bounce, moving reflection probe, water absorption, Fresnel response and cloud scattering. |
| 0.14 | Traced indirect light, reflected aircraft and exhaust, terrain reflection and spray bands with drag, wind, gravity and shutter integration. |
| 0.15 | [Cycles and Geo-Scatter](../examples/make-it-real/README.md#cycles-and-geo-scatter). Metric camera and model transfer, three live vegetation systems, coastal rocks, droplet caches and volumetric spray. |
| 0.16 | Local air, water and spray interaction with impulse exchange and mass accounting. Terrain wear and drainage controlled planting. The tree palette expanded to ten models. |
| 0.17 | Breaking wave crests, shore foam persistence, wind-responsive branches and lighting through spray. |
| 0.18 | Local FLIP/PIC liquid around registered rock geometry, splash generation, progressive wetness, reflected roughness and a moving boundary with the larger water surface. |
| 0.19 | Finer contact grid, entrained bubbles and separate rivulets over rocks. |
| 0.20 | Surface tension, contact, droplet merger and shedding, wet trails and refracted foam. |
| 0.21 | Concentrated underwater light, surface rupture events, bubble age and foam creation and decay. |
| 0.22 | Spectral separation, thin-film iridescence and interactions between neighbouring bubble films. |
| 0.23 | Spray travel to the cover, impacts, gravity and air-driven sliding, film memory and refractive water drops. |
| 0.24 | Focus transfer between the aircraft and glass, breathing, humidity, condensation and thermal clearing. |
| 0.25 | Rolling readout, photon and read noise, internal lens reflections and ghost paths. |
| 0.27 | [Latitude](../examples/make-it-real/README.md#linear-hdr-and-dual-exposure). Floating Cycles light, simultaneous simulated 14-bit RGGB readings six stops apart, fusion before demosaicing, film response, SDR and BT.2020 PQ outputs. |
| 0.28 | [Radiance](../examples/make-it-real/README.md#scene-linear-effects-and-changing-water). Cloud and water transport, exhaust, atmospheric layers, wet optics, readout and ghosts applied before the virtual sensor. Velocity-based shutter integration on changing liquid topology. Separate linear and screening edits. |
| 0.29 | [Summit](../examples/make-it-real/README.md#native-uhd-flight-review). Registered aircraft details, terrain refinement, native UHD capture, pixel-pitch-aware wet optics, temporal control recovery and isolated stills with adjacent motion frames. |

## Evidence and limits

- **Radiance.** The active shot used a centred 140° shutter, five Cycles samples, OptiX denoising and an indirect clamp of 4. In the original path the local breaker was visible in the opening. Its entire domain lay over 32 m behind the lens from frame 37. The earlier linear frames were reused only after that visibility check. Recheck any different route.
- **Changing water.** Sample the recorded current near the rock and blend to a density-derived estimate of normal motion outside the recorded crop. Tangential velocity outside the crop is unknown. Compare the fixed 65 mm camera at frame 26 with velocity off and on. The 32-sample inspection plate and the chase shot serve different purposes.
- **Radiance output.** The short response retained 47,181,178 of 47,732,701 long-exposure overflows (98.84%). Both readings saturated at 551,523 sites. The pre-encode peak was 960.37 nits and the maximum frame average was 102.31 nits. Eight 32-bit EXR readbacks reproduced the source pixels. Fifteen sampled frames reproduced both display encodings from the recorded mosaics. These are numerical checks of a simulated camera. No calibrated HDR viewing or physical film-stock calibration was performed.
- **Summit geometry.** At frame 350 the original and revised meshes were compared at 3840 × 2160 and 16 samples. The revision added 216 exterior objects to 162 aircraft parts, including nozzle leaves, rims, hinge fairings, rudders, slats and stabilizer details. Terrain increased from 632,320 to 2,529,280 triangles, preserving 317,295 survey anchors. The separate planting surface and shore registration stayed fixed.
- **Summit capture.** Eleven complete opening EXRs were written before the stop. The 480-frame registration check recovered camera controls, not 480 UHD renders. One optical and dual-exposure frame was developed from existing captures. Replaying its two raw arrays reproduced the merged float image and both display prints exactly. Native 4K describes the light input and output pixel grids. Depth, wave, cloud, rolling-flow and gas controls still have their own sampling limits. There is no completed UHD sequence or UHD motion-quality sign-off.
- **Physical scope.** The fluid studies combine local numerical solvers with secondary particles, reconstructed surface fields, screen-space optics and artistic parameters. They are visual studies. They do not validate aircraft performance, weather prediction, optical instrumentation or engineering safety.

## Rebuild only what the next request needs

1. Start from a clean checkout of the [public project](https://github.com/Folkex/folkex-blender-studio). Record the commit and host versions. Use a new, empty output directory with enough space. The largest working set included several independent copies of the same flight.
2. For a new real-world clip, use the [local depth setup](../skills/folkex-blender-studio/references/make-it-real.md#local-video-depth-setup). Verify the model digest and establish a matched baseline. Recheck cuts and timestamps. No flight cache is needed.
3. For North Passage, start with the [aircraft](../examples/make-it-real/plane.mjs), the [route](../examples/make-it-real/flight.mjs) and the [inlet](../examples/make-it-real/inlet.mjs). Recover the matching approved winter source, linked plant libraries, terrain registration and authored sky. Generate the airframe and terrain fields before the lighting and spray passes. Read the study recipes in dependency order, starting with the oldest layers.
4. Recreate the registered Gaea height, erosion, wear and drainage outputs. The terrain study used a 5,120 m square, a 1,536 m height scale and a −24 m offset. Check units, orientation, origin and sampling positions before importing the wind fields. Preserve the local licensed inputs and original application versions.
5. Build lighting, vegetation and liquid caches before opening the camera workflow. Check the original 24 fps clock, shutter, cache start, motion handles and exact scene dependencies. The example recipes assume intermediate files have been regenerated. A fresh install of the skill alone cannot reopen a retired scene.
6. For a future UHD trial, first compare a locked frame, then a short span including fast water and a focus transition. Keep the 720p control separate. Test dry glass, wet glass, low light, camera return and the last frame. Confirm native dimensions, time base, EXR round trips and HEVC transfer metadata before committing to a longer render.

### Known working toolchain

Blender 5.2.6, Cycles and OptiX, Geo-Scatter 5.6.4 with the licensed Scatter Pro and Gardener Pro libraries, Gaea Enterprise, OpenFOAM v2512, Microsoft MPI x64, ParaView 6.0.1, local CUDA, Video Depth Anything Small, Python with NumPy, OpenCV and PyTorch, FFmpeg, Node.js 22, Three.js 0.180.0, esbuild 0.25.12, Chrome and Playwright. Install only dependencies used by the requested path. Check the current licenses and the source-specific version requirements before distributing any new output.

### Release checks

```sh
python -B tools/skill.py check
python -B -m unittest discover -s tests -p "test_*.py"
node --test tests/make-real.test.mjs
```

For camera-runtime cases, use the verified interpreter with OpenCV and OpenEXR support. Run the Latitude, Radiance and Summit test files there. Set the local Video Depth Anything test home only when that runtime is installed. Rebuild packages with `python -B tools/skill.py pack` after changing the packaged skill, then verify them again. Check the changelog, repository diff, licenses and archive contents. Publication to the public Git repository, local host installation and third-party directory approval are separate operations.

See [interactive graphics](interactive.md) for subsequent work. The archived film remains separate. The first decision is the subject and delivery format. A full native UHD motion review and an HDR display check remain optional future work.
