# Make It Real · three controlled comparisons

[How to use the skill](../../skills/folkex-blender-studio/references/make-it-real.md) · [Download](../../downloads/folkex-blender-studio.zip?raw=1) · [Studio gallery](../../README.md#studio-gallery)

Activate Folkex Studio in Claude Code or Codex. Describe the desired improvement in your own language and provide the source. The assistant selects the workflow. You can also run these examples from the repository root in fresh output folders. The example sources live in this repository. The three processing tools ship in the skill ZIP.

| Available source | Example request | Expected result |
| --- | --- | --- |
| Layered drawing | Give my illustrated bottle a convincing studio reflection. Keep its silhouette and original label. | Work in the source editor or an authorized reconstruction tool. Keep protected artwork separate. |
| Cycles product scene | Make the grip look like leather. Keep the lens markings and turntable. | New scene, two rendered views and a material report |
| Rendered video | Give this one shot more depth in the shadows. Keep the cut and sound. | Graded clip, first-frame pair and a measured curve |
| Architectural viewer | Make the windows reflect in the lake. Keep the camera controls. | Reversible visual changes with quality levels |
| Live footage with a new object | Place this model on the moving desk and match the sunset. | Camera tracking, occlusion and compositing in the appropriate editor. Verify the insert through motion. |

The left image is the baseline in every pair. Every frame here comes from original Folkex scenes. No lesson files, third-party footage or purchased assets are required.

## Product film

![Same camera with simple color swatches and with material response under a three-light setup](../../docs/preview/real-product.png)

The controls and lettering are already modeled in the source. Compare the thin brass ring, the shape of the highlight on the front glass and the irregular reflection on the grip. An area light changes the width of a highlight. A bump map changes how it breaks up.

Run with Blender 5.3. Append `--gpu` after the script arguments on an OptiX workstation. Omit it for CPU rendering.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python examples/make-it-real/camera.py -- build/source
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python skills/folkex-blender-studio/scripts/realize.py -- build/source/Rangefinder.blend build/finish --samples 64
```

Open `build/finish/Realized.blend`. The comparison stills use frame 1 at 960 × 800 with the same camera. Eight simple materials change. The tool reopens the copy and checks its dependencies before rendering the result. Repeat in a new folder with `--lighting keep` to isolate material changes.

![Side-by-side moving camera study](../../docs/preview/real-motion.gif)

The paired animation covers three seconds. Each side renders every other source frame at 480 × 400 and plays at 12 fps. The GIF is a reduced preview.

```sh
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 build/source/Rangefinder.blend --python examples/make-it-real/turntable.py -- build/start
blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 build/finish/Realized.blend --python examples/make-it-real/turntable.py -- build/roll
ffmpeg -n -framerate 12 -i build/start/frame%03d.png -framerate 12 -i build/roll/frame%03d.png -filter_complex "[0:v][1:v]hstack,scale=816:-2:flags=lanczos,split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=3" -loop 0 build/pair.gif
```

## Finished clip

![First frame of a deliberately flattened clip beside the graded encode](../../docs/preview/real-video.png)

This test starts with the enhanced turntable above. Compress its range to 13–87% and add a silent AAC track to make timing and stream-copy checks repeatable. The processing step has access to the resulting MP4 alone. The lighting and materials are already in both frames.

```sh
ffmpeg -n -framerate 12 -i build/roll/frame%03d.png -f lavfi -i anullsrc=r=48000:cl=stereo -t 3 -vf "format=gbrp,curves=master='0/0.13 1/0.87'" -c:a aac -c:v libx264 -crf 13 -pix_fmt yuv420p build/shot.mp4
python skills/folkex-blender-studio/scripts/finish.py build/shot.mp4 build/graded
```

The reference run measured six points in time. Both clips had 36 frames at 12 fps. Their copied audio packet hashes matched. Review `build/graded/Compare.png` and play `After.mp4`. Check the moving lens for shimmer and the lettering for halos. Use `--no-detail` for a second, tone-only run in another folder. To test a standalone picture, pass a compatible PNG or JPEG instead of the MP4.

## Lake house

![An architectural view before and after the high preset, including detailed pines and water](../../docs/preview/real-lake.png)

Run the local example with Node.js 22, Three.js r180 and esbuild 0.25.12. If needed, install those development dependencies in a disposable checkout. Do not replace an existing project's renderer or dependency versions.

```sh
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.25.12
node examples/make-it-real/capture.cjs build/lake
node --test tests/make-real.test.mjs
```

Open `build/lake/index.html` in a WebGL 2 browser. The first view is High. Select Before, Low, Medium, High or Ultra. The scene keeps one seed, a fixed camera path, the same architecture and 550 tree locations. The example authors the pine branches, sky and rippled water layer. The shared module switches those layers, refines standard materials and handles tone, light, shadows, haze and restoration. It does not synthesize trees or reflective lakes from arbitrary inputs.

Select **Replay for 20 s** for each setting. Keep the window visible and warm up each mode first. Compare median and p95 frame intervals on your own device. Results vary with hardware. The still comparison uses time zero. No phone performance claim is implied.

For repeatable WebGL checks, add Playwright and an installed Chrome browser. Run `node examples/make-it-real/capture.cjs build/verified --capture` in a fresh location. The offline harness captures five states, checks for rendering errors and requires an identical restored baseline. It uses a temporary browser for this local demo. Only run it against trusted example code. The generated HTML bundles local development dependencies for inspection. Retain upstream license notices if distributing a build.

## Verify the release

```sh
python tools/skill.py check
python -m unittest discover -s tests -v
```

Use a recent FFmpeg with PCHIP curves, CAS and libx264. The media tests run with FFmpeg on PATH or via imageio-ffmpeg. The [workflow guide](../../skills/folkex-blender-studio/references/make-it-real.md) covers limitations and the separate compositing route for new visual elements.
