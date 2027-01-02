# Make It Real · controlled comparisons

[How to use the skill](../../skills/folkex-blender-studio/references/make-it-real.md) · [Download](../../downloads/folkex-blender-studio.zip?raw=1) · [Studio gallery](../../README.md#studio-gallery)

Activate Folkex Studio in Claude Code or Codex. Describe the desired improvement in your own language and provide the source. The assistant selects the workflow. You can also run these examples from the repository root in fresh output folders. The example sources live in this repository. The processing tools ship in the skill ZIP.

| Available source | Example request | Expected result |
| --- | --- | --- |
| Layered drawing | Give my illustrated bottle a convincing studio reflection. Keep its silhouette and original label. | Work in the source editor or an authorized reconstruction tool. Keep protected artwork separate. |
| Cycles product scene | Make the grip look like leather. Keep the lens markings and turntable. | New scene, two rendered views and a material report |
| Rendered video | Give this one shot more depth in the shadows. Keep the cut and sound. | Graded clip, first-frame pair and a measured curve |
| Architectural viewer | Make the windows reflect in the lake. Keep the camera controls. | Reversible visual changes with quality levels |
| Live footage with a new object | Place this model on the moving desk and match the sunset. | Camera tracking, occlusion and compositing in the appropriate editor. Verify the insert through motion. |

The left image is the baseline in every pair. Every frame here comes from original Folkex scenes. The public gallery pairs original models with the [CC0 rock scan](#calibrated-outdoor-materials). The optional Cycles study below has separate local requirements.

## North Passage

![The same jet and inlet before and after additional surface, light, reflection and distance layers](../../docs/preview/real-flight.png)

The aircraft, ridges, camera path and flight speed are the same on both sides. The right view uses the packaged daylight and reflection layers, plus example-specific terrain shading, instanced vegetation, an environment probe and engine glow. The procedural example needs no paid assets. It illustrates a working real-time treatment. It does not simulate atmospheric physics or estimate depth from an arbitrary recording.

Use Node.js 22 and the dependencies listed under [Lake house](#lake-house). The local page opens in Airflow at 2.8 seconds. Switch between Original, High, Studio, Flight and Airflow, drag the time slider and play the same 20-second route. The helper checks daylight direction, water parameters and the required Reflector.

```sh
node examples/make-it-real/flight.cjs build/flight
```

Open `build/flight/index.html`. The flight is an independent example. For an existing project, follow the [outdoor integration](../../skills/folkex-blender-studio/references/make-it-real.md#outdoor-daylight-and-water). Use the application's own time, light scale and camera.

### Native UHD flight review

> Use the original low flight. Compare the airframe and rock geometry at equal resolution, then show what survives the full camera pass.

Use the exact registered [Radiance](#scene-linear-effects-and-changing-water) sources, its uncompressed control fields, the two original Blender scenes, the approved vegetation profile and the full camera ledger. The example targets the North Passage survey grid, N-24 mesh revision and 24 fps camera only. Keep source files intact. Open the two new Summit copies with automatic execution off to inspect the geometry. Use the capture script for shutter velocities.

The geometry test compares two 3840 × 2160 captures at 16 fixed samples with the same shutter. Crop both at the same pixel coordinates. The viewing test compares the earlier 1280 × 720, five-sample finish against a native UHD print. A viewing comparison changes several variables. Use the equal-resolution plates to isolate the mesh revision.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$env:FOLKEX_CAPTURE = (New-Item -ItemType Directory -Path "build/Summit" -ErrorAction Stop).FullName
$track = "$env:FOLKEX_CAPTURE/Camera.json"
# Point $radianceCapture to the previous camera output if it used a separate disk.
$radianceCapture = "build/Radiance"
foreach ($layer in "Prism","Surge") {
    foreach ($file in $layer,"Summit") {
        & $blender -b --disable-autoexec --offline-mode "build/$layer/$file.blend" --python-exit-code 2 -P "$e/summit.py"
        if ($LASTEXITCODE) { throw "Check scene and originals" }
    }
}
& $blender -b --disable-autoexec --offline-mode build/Prism/Summit.blend --python-exit-code 2 -P "$e/cinema_render.py" -- Summit 16 100 1 36
& $blender -b --disable-autoexec --offline-mode build/Surge/Surge.blend --python-exit-code 2 -P "$e/cinema_render.py" -- SurveyTail 16 100 350 350
& $blender -b --disable-autoexec --offline-mode build/Surge/Summit.blend --python-exit-code 2 -P "$e/cinema_render.py" -- SummitTail 16 100 349 351
& $gpuPython -B -I "$s/summit_camera.py" build/Radiance $track --recover $radianceCapture
& $gpuPython -B -I "$s/summit_camera.py" build/Radiance $track --master $env:FOLKEX_CAPTURE --range 1 36
& $gpuPython -B -I "$s/summit_camera.py" build/Radiance $track --master $env:FOLKEX_CAPTURE --range 349 351 --keep 350
```

Keep a motion handle on either side of isolated frames unless they are at a shot boundary. At the start or end, the scan holds the missing neighbour. Confirm 3840 × 2160 EXR inputs before evaluating lighting. Optical and Merged are linear EXR stages. Mosaic holds two simulated sensor readings. Print is SDR. PQ is 16-bit RGB for a BT.2020 ST 2084 encode. All examples use locally licensed inputs. The downloadable skill contains the workflow code only.

### Scene-linear effects and changing water

> Keep the previous low flight, move all image effects before display encoding and solve deformation blur on the breaking waves. Compare a zero-velocity control and the finished HDR take.

Use the [linear workflow](../../skills/folkex-blender-studio/references/make-it-real.md#scene-linear-effects-and-changing-water) after the [Latitude capture](#linear-hdr-and-dual-exposure). Verify the original Prism master, weather bundle, fine liquid grids, current packets, camera poses, tracking configuration, licensed vegetation and camera histories. Use the approved offline Blender profile, local Chrome with Playwright and the verified GPU Python environment with Video Depth Anything Small. Set the local CUDA paths as for the CFD study. The solver folder below is the registered low pass.

```powershell
$d = "build/Radiance"
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
New-Item -ItemType Directory "$d/Final" -ErrorAction Stop
Copy-Item "build/Latitude/Final/After.mp4" "$d/Final/Previous-After.mp4" -ErrorAction Stop
& $blender -b --disable-autoexec --offline-mode build/Prism/Prism.blend --python-exit-code 2 -P "$e/cinema_render.py" -- Water 5 100 1 36
& $blender -b --disable-autoexec --offline-mode build/Prism/Prism.blend --python-exit-code 2 -P "$e/cinema_render.py" -- Still 5 100 10 10
foreach ($mode in "ShoreStill","ShoreMotion") {
    & $blender -b --disable-autoexec --offline-mode build/Prism/Prism.blend --python-exit-code 2 -P "$e/cinema_render.py" -- $mode 32 100 26 26
}
node "$e/radiance_clouds.cjs" 1 480
& $gpuPython -I -B "$s/cfd_view.py" build/Skim-Jet build/Prism/Clouds "$d/Exhaust" --fields-only
& $gpuPython -I -B "$s/light_transport.py" $d --home $vdaHome
& $gpuPython -I -B "$s/linear_camera.py" $d
& $blender -b --disable-autoexec --offline-mode build/Latitude/Latitude.blend --python-exit-code 2 -P "$e/radiance_edit.py"
# For a separate capture disk, pass --output $capture to linear_camera.py
# and append -- --capture $capture to the Blender edit command. Keep that disk mounted.
```

The flight uses the fine simulation for the visible opening. For this exact path all corners of its domain are more than 32 m behind the lens from frame 37 on. Check the poses and SHA-256 of every inherited linear plate. Changing the domain, camera or lighting requires a fresh visibility check and matching captures. The fixed 65 mm view at frame 26 isolates water deformation on a 140° shutter. Keep that inspection view out of the flight.

The cloud extractor reads the original generated valley bundle and runs its registered shader offline. It checks each pose and writes two half-float targets without loading a beauty plate. The CFD pass stores floating displacements and opacity. Compare its ledger to Prism/Optics/optical.json. Use the original air solution, wave fields and camera droplets. VDA receives a separate unencoded guide. The output edit retains both pre-sensor and merged EXR sequences alongside the SDR screening edit.

The PQ PNGs contain full-range BT.2020 ST 2084 signals. Convert to limited-range BT.2020 non-constant luminance at 10 bits. Tag the stream and container, preserve the source clock and verify the decoded pixels. Compare against Latitude's clean PQ on an HDR display and against its finished SDR on an ordinary display. All scene inputs and outputs stay local.

### Linear HDR and dual exposure

> Use scene-linear Cycles values for two simultaneous exposures. Show the normalized highlight recovery, the film print and a comparison with the previous wet flight.

Follow the [capture guide](../../skills/folkex-blender-studio/references/make-it-real.md#linear-hdr-and-dual-exposure). Preserve the entire [Readout](#sensor-and-internal-reflections) edit. Verify its master, libraries, plate hashes and all 480 camera samples. Use the approved offline Blender profile and OptiX settings. This local shot uses the original five samples per pixel and retains the indirect clamp of four. The direct clamp is disabled.

```powershell
$d = "build/Latitude"
New-Item -ItemType Directory "$d/Final" -ErrorAction Stop
Copy-Item build/Readout/Final/After.mp4 "$d/Final/Previous-After.mp4" -ErrorAction Stop
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
& $blender -b --disable-autoexec --offline-mode build/Prism/Prism.blend --python-exit-code 2 -P "$e/cinema_render.py" -- Latitude 5 100 1 36
& $blender -b --disable-autoexec --offline-mode build/Surge/Surge.blend --python-exit-code 2 -P "$e/cinema_render.py" -- Latitude 5 100 37 480
& $python -I -B "$s/flight_negative.py" $d
& $python -I -B "$e/latitude_view.py" "$d/Mosaic/Mosaic-0001.npz" "$d/Final/Exposure.html"
& $blender -b --disable-autoexec --offline-mode build/Readout/Readout.blend --python-exit-code 2 -P "$e/latitude.py"
```

The second command for Cycles applies only to this locked flight. All 444 source plates from frame 37 on matched the inherited Littoral tail byte for byte. Recheck against Prism/Plates.json before reuse. A changed scene needs its own matching capture and registered effects. Never reuse the old tail for new camera motion.

Open Exposure.html locally. Each slider position develops both embedded RGGB arrays again in the browser. Keep the page private when the frame is restricted. Supply a different Mosaic.npz file to inspect another frame.

Use `--first 1 --last 36` for the opening. Optional `--follow` waits for the next EXR during an ongoing render. For a single original render without the previous camera layers, use the standalone command in the capture guide. The five edit channels show the Readout reference, long exposure, short exposure, clean film and complete SDR composite. Mute from the top down. The final overlay uses screen-space registration. Use the clean Merged and PQ sequences for HDR inspection. The licensed study files and captures remain local.

### Sensor and internal reflections

> Keep the complete wet flight. Let the camera read the water line by line, trace additional internal reflections and show how the sensor texture changes with exposure. Include isolated controls.

Start with the [Dewpoint](#focus-and-condensation) master and its verified 1280 × 720 silent movie at 24 fps. Preserve the original 480-frame timing and full Blender dependency tree. Retain `build/prism-film/Report.json`, `Tracking.csv`, `Exposure.csv` and `build/Dewpoint/Focus.json`. These local flight records and licensed assets are excluded from the packages. Use NumPy, OpenCV and the original offline Blender 5.2.6 and Geo-Scatter 5.6.4 profile. Consult the [method guide](../../skills/folkex-blender-studio/references/make-it-real.md#sensor-and-internal-reflections) before transferring the effect.

```powershell
$s = "skills/folkex-blender-studio/scripts"
$d = "build/Readout"
if (Test-Path $d) { throw "Use a new destination" }
New-Item -ItemType Directory "$d/Final" -Force
Copy-Item "build/Dewpoint/Final/After.mp4" "$d/Final/Previous-After.mp4" -ErrorAction Stop
python -I -B "$s/row_scan.py" build $d
if ($LASTEXITCODE) { throw "Inspect the registered parent and motion" }
python -I -B "$s/film_sensor.py" build $d
if ($LASTEXITCODE) { throw "Inspect light, focus and sensor records" }
blender -b --disable-autoexec --offline-mode "build/Dewpoint/Dewpoint.blend" --python-exit-code 2 -P examples/make-it-real/readout.py
```

After the scan, append specific frame numbers to the sensor command for a preview. When overlapping stages in separate terminals, start the scan first in a fresh folder and pass `--follow` to the sensor stage. It waits up to 150 seconds per missing plate marker. Keep one writer per sequence. The Blender edit expects a complete render and both JSON ledgers.

In the Video Sequencer mute layers from the top down. Channel 4 is the final image, 3 retains the optics and camera response without noise, 2 shows the row scan alone and 1 contains the exact parent movie. Compare frame 131 at the reflected engines and frame 350 on the aircraft at 6×. The first 96 frames additionally include `Bare` for the same clean response without new ghosts. Compare this control with `Optics` at frame 22. The shot, optics and sensor calibration are illustrative.

### Focus and condensation

> Keep the same wet flight. Pull focus to a passing drop and back to the aircraft. Show the slight breathing of the frame. Let moisture condense and clear across the cover.

Use the [method guide](../../skills/folkex-blender-studio/references/make-it-real.md#focus-and-condensation). Start from the verified [Slipstream scene](#wet-camera-cover) and keep all its dependencies. You need its final and dry movies, Checks.json with both SHA-256 digests, Wet.npz, Wet.json, Hits.json and the original registered path and flow data. Use Python with NumPy and OpenCV. The shot's inputs, licensed Blender assets and renders stay local.

```powershell
$s = "skills/folkex-blender-studio/scripts"
$d = "build/Dewpoint"
if (Test-Path $d) { throw "Use a fresh build directory" }
New-Item -ItemType Directory "$d/Final" -Force
Copy-Item "build/Slipstream/Final/After.mp4" "$d/Final/Previous-After.mp4" -ErrorAction Stop
foreach ($script in "focus_drive","window_dew","lens_climate") {
    python -I -B "$s/$script.py" build $d
    if ($LASTEXITCODE) { throw "Inspect $script inputs" }
}
python -I -B "$s/lens_climate.py" build $d --framing-test
if ($LASTEXITCODE) { throw "Inspect the fixed framing comparison" }
blender -b --disable-autoexec --offline-mode "build/Slipstream/Slipstream.blend" --python-exit-code 2 -P examples/make-it-real/dewpoint.py
```

Use the original offline Blender 5.2.6 profile with Geo-Scatter 5.6.4. The added scene contains the registered control movie, focus image sequence and straight-alpha condensation. Mute channel 3 to isolate the optical pass. Mute both upper channels to recover the parent. The animated custom properties report measured frame values. Regenerate the image sequences to change the treatment.

Compare `Output/Output-%04d.png` against the parent at 24 fps. The framing test in `Fixed` covers 201–272. The `NoHeat` and `NoFlow` sequences start on the shared peak and span 96 frames. Inspect the JSON ledgers to distinguish camera targets from the smoothed focus movement. The thermal experiment changes evaporation and condensation without moving the aircraft or altering the droplet cache.

### Wet camera cover

> Keep the full Prism flight and its timing. Show water striking the camera, bending the horizon and draining under gravity and moving air. Compare a second run with only the airflow term removed.

Use the [wet cover guide](../../skills/folkex-blender-studio/references/make-it-real.md#wet-camera-cover). Start from the audited [Prism master](#dispersion-and-foam-interactions) with all of its original dependencies. Check the hash of the finished 1280 × 720 flight and wake cache against the registered build. The example requires Python with NumPy and OpenCV and the original offline Blender 5.2.6 profile. The private caches, films, Blender files and licensed assets are excluded from this repository. Run from the repository root with the original environment active.

```powershell
$s = "skills/folkex-blender-studio/scripts"
$d = "build/Slipstream"
if (Test-Path $d) { throw "Use a fresh build directory" }
New-Item -ItemType Directory "$d/Final" -Force
$plate = "$d/Final/Previous-After.mp4"
Copy-Item "build/Prism/Final/After.mp4" $plate -ErrorAction Stop
python -I -B "$s/lens_spray.py" build $d 1190
if ($LASTEXITCODE) { throw "Check the registered trajectory, spray and contact data" }
python -I -B "$s/wet_glass.py" build $d
if ($LASTEXITCODE) { throw "Check the water balance" }
python -I -B "$s/lens_optics.py" $plate $d Wet 1 480
if ($LASTEXITCODE) { throw "Check wet plates and RGBA layers" }
python -I -B "$s/lens_optics.py" $plate $d NoAir 182 277
if ($LASTEXITCODE) { throw "Check the airflow comparison" }
blender -b --disable-autoexec --offline-mode "build/Prism/Prism.blend" --python-exit-code 2 -P examples/make-it-real/slipstream.py
```

Review `Hits.json` before interpreting coverage. The original spray misses the cover. The new sampled mist is an explicit art-directed addition. The final number controls samples per rising wake emitter and affects the resulting dose. Each mode has a JSON budget and NumPy frame cache. Use `NoGravity` to remove weight alone or `Gravity` to remove both airflow and translation-induced acceleration. Impact velocities remain identical across runs.

The edit opens on frame 230. In the Video Sequencer, channel 1 is the previous finished film and channel 2 is a straight-alpha image sequence. Mute channel 2 to inspect registration. Switch to the master scene for the original 3D environment. Keep the folder hierarchy intact. The finished shot uses `Wet/Wet-%04d.png` at 24 fps. Inspect the right-hand bead at 206–230 and the moving horizon on the left at 219–243. The optical layer depends on the source video and cannot be reused unchanged over a different plate.

### Dispersion and foam interactions

> Keep the flight unchanged. Show the moving refracted bands on the submerged bank, catch the changing colour of a single film, then follow two neighbouring foam cells as they press together and fuse.

Start with the full [Littoral](#sunlight-and-bursting-bubbles) build beside its Capillary and Spindrift parents. Its saved heights, bed, original light metadata, event packets, geometry and camera must still be available. The temporary triangle exports are unnecessary. Retain Blender 5.2.6, Geo-Scatter 5.6.4, the linked originals and the CUDA Python environment described below. Check the dependencies offline before assembly. Use the [method guide](../../skills/folkex-blender-studio/references/make-it-real.md#dispersion-and-foam-interactions) when adapting the preset.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$p = "build/Littoral"
$d = "build/Prism"
if (Test-Path $d) { throw "Choose a fresh destination" }
New-Item -ItemType Directory $d
foreach ($item in "SkyMaps","Spray.mdd") {
    Copy-Item "$p/$item" $d -Recurse -ErrorAction Stop
}
foreach ($stage in "spectrum","rafts") {
    & $python -B -I "$s/$stage.py" $p $d
    if ($LASTEXITCODE) { throw "Check $stage" }
}
& $python -B -I "$s/rafts.py" --verify $p $d
if ($LASTEXITCODE) { throw "Inspect contacts and light maps" }
& $blender -b --disable-autoexec --offline-mode "$p/Littoral.blend" --python-exit-code 2 -P "$e/prism.py"
if ($LASTEXITCODE) { throw "Check registered originals and all input streams" }
```

Reopen `build/Prism/Prism.blend` with auto-execution off. Check the Bands sequence and the four MDD blocks for position, scale, normal and tangent. The length of the stored tangent carries film thickness in nanometres. Validate dome flags separately from the drops. Use the [flight recipe](#flip-around-rocks) with Prism as the destination and `--prism` for the cloud pass. For this exact registered camera, pass `--reuse-littoral-tail` with `--prism` to read frames 37–480 directly from the verified parent after the local bank leaves the view. Render all plates for a changed trajectory, region or lighting setup.

The underwater camera uses a 17 mm lens at (63.68, 141.06, 1.33) m looking at (63.85, 140.59, 0.855) m for frames 9–24. The earlier bubble shot follows event 1544972. For a paired contact study, follow event 11508116 over frames 357–372 with a 47 mm lens, a 36 mm sensor and an offset of (0.039, −0.084, 0.113) m. Aim 3 mm above the cell centre on both sides. Check the ledger for its contact with 11732487 and the change in the surviving cap at frame 363.

See the [Blender manual on film thickness and IOR](https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/principled.html) and the [IAPWS reference for water](https://iapws.org/technical-guidance/release/Rindex) for background. The scene uses fixed representative indices and artistic extinction values.

### Sunlight and bursting bubbles

> Keep the same North Passage flight. Focus sunlight onto the underwater rock, follow a bubble until its cap breaks and let the resulting foam drain with age.

Start with [Capillary](#capillary-contact-and-refraction) and the neighbouring Spindrift source caches. Retain all linked libraries, the original Blender 5.2.6 and Geo-Scatter 5.6.4 profile, and an offline CUDA Python environment with NumPy, PyTorch, NVRTC and OpenCV. Set `$blender` and `$python` to those executables. Work from the repository root. Allow space for 480 evaluated triangle sets, height grids, light sequences, event samples and animation streams. Review the [method and limitations](../../skills/folkex-blender-studio/references/make-it-real.md#sunlight-and-bursting-bubbles) before integrating a different scene.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$p = "build/Capillary"
$d = "build/Littoral"
if (Test-Path $d) { throw "Choose a fresh destination" }
New-Item -ItemType Directory $d
foreach ($item in "SkyMaps","Spray.mdd") {
    Copy-Item "$p/$item" $d -Recurse -ErrorAction Stop
}
& $blender -b --disable-autoexec --offline-mode "$p/Capillary.blend" --python-exit-code 2 -P "$e/light_surface.py"
if ($LASTEXITCODE) { throw "Check evaluated surfaces" }
& $python -B -I "$s/arrivals.py" build/Spindrift "$d/Exits"
if ($LASTEXITCODE) { throw "Air replay failed" }
foreach ($stage in "caustic","whitecaps") {
    & $python -B -I "$s/$stage.py" build/Spindrift $d
    if ($LASTEXITCODE) { throw "Check $stage" }
}
& $python -B -I "$s/whitecaps.py" --verify $d
if ($LASTEXITCODE) { throw "Check the event ledger" }
& $blender -b --disable-autoexec --offline-mode "$p/Capillary.blend" --python-exit-code 2 -P "$e/littoral.py"
if ($LASTEXITCODE) { throw "Check the parent scene and new streams" }
```

Reopen `build/Littoral/Littoral.blend` offline with file scripts disabled. Check the 480-frame Focus and Froth sequences, the Receiver map, both MDD streams and inherited libraries before rendering. Use the [flight recipe](#flip-around-rocks) with the Littoral destination and `--littoral` for cinema_clouds.cjs. The wake still comes from Spindrift. Only reuse a plate after the affected bank has passed out of shot and its reflections no longer contribute.

For an inspection shot, find event 1544972 in `Events/Frame-0047.npz` and follow its XYZ coordinates with the same camera on both sides. The 52 mm lens sits at an offset of (0.056, −0.116, 0.093) m from the contact and aims 3 mm above it. Inspect rupture at frame 49 and the declining footprint before frame 71. The wide flight alone cannot resolve a millimetre-scale jet.

### Capillary contact and refraction

> Show how water beads merge and shed smaller drops, let them draw a thin receding trail, and compare refraction through foam and submerged bubbles. Keep the original flight.

Begin with [Spindrift](#bubbles-and-runoff). Keep its complete 480-frame build, the same .blend, linked originals, camera path, Geo-Scatter 5.6.4 and Blender 5.2.6 profile. The [method](../../skills/folkex-blender-studio/references/make-it-real.md#capillary-contact-and-refraction) describes assumptions and scope. Use extra disk space for the new MDD streams, per-frame track samples and renders. This example uses the existing fine bank and remains dependent on the neighbouring Spindrift folder.

```powershell
$e = "examples/make-it-real"
$src = "build/Spindrift"
$dst = "build/Capillary"
if (Test-Path $dst) { throw "Choose a clean build" }
New-Item -ItemType Directory $dst
foreach ($item in "SkyMaps","Spray.mdd") {
    Copy-Item "$src/$item" $dst -Recurse -ErrorAction Stop
}
& $blender -b --disable-autoexec --offline-mode "$src/Spindrift.blend" --python-exit-code 2 -P "$e/meniscus.py"
if ($LASTEXITCODE) { throw "Check the contact bake" }
& $blender -b --disable-autoexec --offline-mode "$src/Spindrift.blend" --python-exit-code 2 -P "$e/capillary_shot.py"
if ($LASTEXITCODE) { throw "Inspect the preset and original inputs" }
```

Reopen Capillary.blend offline with file scripts disabled. Inspect the Deposition directory. Drops.json records the mass ledger and pool counts. Events.json identifies the continuing bead and partner for each contact. Drops.mdd keeps centre, scale and normal in separate blocks. Trails.mdd uses six vertices per strip. Keep all of these paths and the earlier caches with the editable file. Reject pool overflow, unmatched frame counts or missing materials.

For a macro check, use a 41 mm camera with a 36 mm sensor at (68.55231, 142.88630, 1.90396) m aimed at (68.803, 143.040, 1.781) m. Inspect frames 76 through 85. Follow a single event ID from approach to release and confirm two independent trajectories after separation. The underwater check uses a 65 mm lens near (60.943, 136.326, −0.920) m at frame 26. Underwater light rigs and extra fine rock grain belong only to paired inspection cameras.

Use the [flight render recipe](#flip-around-rocks) with Capillary.blend and the Capillary destination, then pass `--capillary` to cinema_clouds.cjs. It reads the registered wave slopes from Spindrift. Reuse prior plates only if the patch is outside the camera and no reflection changes the shot. Rerun the optical and tracked finish on the whole sequence.

### Bubbles and runoff

> Resolve finer waves around the same bank, entrain bubbles under a crest and let the returning spray roll down the rocks. Keep the original flight and show synchronized controls.

Start with the verified [Inlet build](#flip-around-rocks) and the same Blender profile, licensed libraries, volume Python, GPU Python and registered fields. The original camera, weather, momentum exchange in the wake, shore foam and maximum age of the water film stay registered. The detail solve uses 10 cm cells. A fresh folder needs space for the density, contacts, projected velocity crop, VDB frames, film maps, point streams and renders. The supplied scripts are specific to North Passage. Review the [method and limits](../../skills/folkex-blender-studio/references/make-it-real.md#bubbles-and-runoff) first.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$dest = "build/Spindrift"
$source = "build/Surge/Inlet.blend"
if (Test-Path $dest) { throw "Use a clean build folder" }
New-Item -ItemType Directory $dest
foreach ($name in "Stones.json","Stone01.npz","Stone03.npz","Bed.npy","Beach.npz","Surf.mdd","Spray.mdd","SkyMaps","Coupled") {
    Copy-Item "build/Surge/$name" $dest -Recurse -ErrorAction Stop
}
$env:FOLKEX_VDB_BIN = Split-Path $blender
& $volumePython -I -B "$e/bank_sdf.py" $dest --fine
if ($LASTEXITCODE) { throw "Verify the fine bank" }
& $gpuPython -I -B "$s/shore_flip.py" "$dest/Bank.npz" "$dest/FLIP" --fine --steps 6 --iterations 60 --warm 152 --blend .9695
if ($LASTEXITCODE) { throw "Inspect the projection" }
& $gpuPython -I -B "$s/entrainment.py" $dest
if ($LASTEXITCODE) { throw "Inspect the current field" }
& $volumePython -I -B "$e/bank_cache.py" $dest "$dest/Surface" 480 --fine
if ($LASTEXITCODE) { throw "Inspect the impact records" }
& $blender -b --disable-autoexec --offline-mode $source --python-exit-code 2 -P "$e/runoff.py" -- $dest
if ($LASTEXITCODE) { throw "Inspect visible tracks" }
& $blender -b --disable-autoexec --offline-mode $source --python-exit-code 2 -P "$e/spindrift.py"
if ($LASTEXITCODE) { throw "Review dependencies and caches" }
```

Reopen `Spindrift.blend` offline with automatic execution off. Match the live counts in `Air.json` and `Drops.json` to the nonzero scale vectors in the corresponding MDD frame. The node graph discards fading instances at or below a scale-vector length of 0.000001 m. Compare the evaluated geometry count to the number above that threshold. Zero droplets are expected before spray first lands. Confirm the moving liquid, refractive instances, changing depth field, spray counts and the original ten tree models at both ends of the shot. The new point caches store positions, scale and, for the beads, normals in separate blocks per frame. Keep them beside the file. The surf and wet mask sequences remain under Surface.

Render the full range using the same [Inlet camera recipe](#flip-around-rocks), with `Spindrift.blend`, the new destination and `--spindrift` on the cloud step. Keep the previous optical passes. Check the full flight, the low camera and a fixed bank camera. A submerged lens and a separate macro view are useful because millimetre-scale bubbles and beads are smaller than a pixel in the chase shot. Apply the same test lights and any inspection detail to both sides of a close comparison. Keep the original scene file and the two local libraries intact.

### FLIP around rocks

> Keep the flight and the existing shore. Resolve the first impact in three dimensions. Show the waterline before, during and after the crest. Compare wet reflections separately at the same instant.

Use the [Breakers build](#breakers-branches-and-light), its licensed original rock groups, the exact sky, prior wave and wake caches, and the registered terrain and wind arrays. Work offline from the repository root. This local example uses Blender 5.2.6 with Geo-Scatter 5.6.4 and its original libraries. Set `$blender` to the checked executable, `$volumePython` to its bundled Python with NumPy and OpenVDB, and `$gpuPython` to the local NumPy, PyTorch CUDA and NVRTC environment used for the flight. No third-party liquid add-on is required. The survey and cache bridge live in this repository. The solver ships in both skill packages.

```powershell
$dest = "build/Surge"
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$scene = "build/Breakers/Breakers.blend"
if (Test-Path $dest) { throw "Use a clean destination" }
& $blender -b --disable-autoexec --offline-mode $scene --python-exit-code 2 -P "$e/surge.py" -- export
if ($LASTEXITCODE) { throw "Review the scene survey" }
foreach ($name in "SkyMaps","Spray.mdd","Surf.mdd","Beach.npz","Coupled") {
    Copy-Item "build/Breakers/$name" "$dest/$name" -Recurse -ErrorAction Stop
}
$env:FOLKEX_VDB_BIN = Split-Path $blender
& $volumePython -I -B "$e/bank_sdf.py" $dest
if ($LASTEXITCODE) { throw "Check rock bounds and the registered bed" }
& $gpuPython -I -B "$s/shore_flip.py" "$dest/Bank.npz" "$dest/FLIP" --warm 152 --iterations 34
if ($LASTEXITCODE) { throw "Inspect pressure and particle transfer" }
& $volumePython -I -B "$e/bank_cache.py" $dest "$dest/Surface" 480
if ($LASTEXITCODE) { throw "Inspect the liquid, film, foam and parcel sequences" }
& $blender -b --disable-autoexec --offline-mode $scene --python-exit-code 2 -P "$e/surge.py" -- attach
if ($LASTEXITCODE) { throw "Review the cache bindings and linked models" }
```

Reopen `Surge.blend` offline with automatic execution disabled. Verify the original dependencies. Check `Surface/Liquid`, `White`, `Film` and `Tide` at frames 1, 26, 88 and 480. Inspect `Surface/Impact.mdd` against the active counts in `Surface/Shore.json`. Keep the entire Surface directory beside the scene, along with the copied files and external libraries. Check the contact line across the density blend region. Keep the control scene intact.

```powershell
& $blender -b --disable-autoexec --offline-mode "$dest/Surge.blend" --python-exit-code 2 -P "$e/surge.py" -- refine
if ($LASTEXITCODE) { throw "Inspect the sea height and depth bindings" }
& $blender -b --disable-autoexec --offline-mode "$dest/Inlet.blend" --python-exit-code 2 -P "$e/cinema_render.py" -- Frames 5 100 1 480
if ($LASTEXITCODE) { throw "Check the render and missing data report" }
node "$e/cinema_clouds.cjs" --surge
if ($LASTEXITCODE) { throw "Review plate registration" }
& $gpuPython -I -B "$s/cfd_view.py" build/jet-low "$dest/Clouds" "$dest/Optics"
```

The refine step uses a hidden copy of the original swell with the local recess removed. Vertical rays sample the displaced triangles and transfer their Water depth field. A smooth band brings the reconstructed surface to the measured height before it sinks below the sea. Check that the output mesh has a nonconstant Water depth attribute, then inspect the reflection through the boundary at grazing incidence. A missing field makes the entire insert look shallow.

Use the registered gas solution from the same low flight. The commands above follow the example's `build/jet-low` naming. Finish with the existing [encoding and lens pass](#cycles-and-geo-scatter). Compare to the 0.17.0 flight at 24 fps. For a clearer test, place a 41 mm lens on a 36 mm sensor at (56, 125, 6.25) m looking at (65, 136.5, 2.01) m. Render the first 120 frames in both scenes, with the camera fixed and shutter blur off. Inspect the contact spray at frame 26. At frame 88 use 55 mm and restore only the materials from each rock's `Linked original` mesh in a temporary shot to isolate the film. Review [scope and checks](../../skills/folkex-blender-studio/references/make-it-real.md#flip-around-rocks) before using the result.

### Breakers, branches and light

> Keep the same flight and its effects. Make the water break beside the rocks, let foam linger and move the branches in gusts. Show how the spray catches light.

Use the [reciprocal wake build](#air-and-water-at-the-inlet) with its existing camera path, licensed assets and the registered OpenFOAM grid and sampled weather. Preserve the original film and scene. This is a rig-specific recipe. Only the code is distributed. Stop on missing resources or an incomplete frame sequence. For another location, register its original terrain, coast, transforms, time base and wind axes first.

Run from the repository root. Keep the checked Blender 5.2.6 profile, Geo-Scatter 5.6.4, FFmpeg, Playwright and the dedicated GPU Python environment used above. Use a fresh destination.

```powershell
$dest = "build/Breakers"
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
if (Test-Path $dest) { throw "Choose a clean project copy" }
New-Item -Type Directory $dest
foreach ($name in "SkyMaps","Spray.mdd","Coupled") {
    Copy-Item "build/Estuary/$name" "$dest/$name" -Recurse
}
& $blender -b --disable-autoexec --offline-mode build/Estuary/Tide.blend --python-exit-code 2 -P "$e/breakers.py"
if ($LASTEXITCODE) { throw "Inspect the dependency and bake reports" }
& $blender -b --disable-autoexec --offline-mode "$dest/Breakers.blend" --python-exit-code 2 -P "$e/cinema_render.py" -- Frames 5 100 1 480
if ($LASTEXITCODE) { throw "Check the registered flight" }
node "$e/cinema_clouds.cjs" --breakers
if ($LASTEXITCODE) { throw "Review the plate and camera logs" }
python "$s/cfd_view.py" build/jet-low "$dest/Clouds" "$dest/Optics"
```

Finish with the original encoding and lens commands under [Cycles and Geo-Scatter](#cycles-and-geo-scatter), retaining the new destination. Use the old 0.16.0 film as the left half. Match all 480 times at 24 fps. For the native still, use the same render command with `-- Poster 40 200 132 132`. Keep the matching low shore camera at frame 26 for the foam comparison. Inspect a fixed treetop view without a moving camera. Use [the production checks](../../skills/folkex-blender-studio/references/make-it-real.md#breakers-branches-and-light) to separate the local wave model, shared branch flex, instanced wind response and traced spray lighting.

Keep `Breakers.blend`, `Surf.mdd`, `Spray.mdd`, `SkyMaps`, `Coupled/Interface` and the source libraries together. The shot is linked locally. `Surf.json` reports the extra heave, coverage above 40 percent and stored fraction in each frame. `Beach.npz` preserves the water vertex map and the horizontal shore normals. None of these files is needed to run the numerical unit tests.

### Air and water at the inlet

> Match the previous Cycles flight. Add more tree forms, seat the rocks on the bank and show how the air and water change each other.

Start with the [Cycles scene](#cycles-and-geo-scatter) and registered low-pass inputs. Keep the previous finished and native clips as the visual baseline. The commands below use the same Blender profile, local library folder, NumPy, GPU tools, frame numbering and output sizes. The specific input rig, source terrain, libraries and footage remain local. The [production notes](../../skills/folkex-blender-studio/references/make-it-real.md#air-and-water-at-the-inlet) explain the model and its limits.

1. In a separate copy of the registered North Passage terrain, export **Out**, **Flow** and **Wear** from the same erosion node at 2048 × 2048. Keep the original erosion seed, metric extent, axes and crop. Write three different PNGs in `build/Estuary/Relief` named `NorthPassage.png`, `Drainage.png` and `Wear.png`. Check that all three files actually exist. A successful graph evaluation can still produce zero exports.
2. Keep the old 1024² registration in `build/low-fields/relief.u8`. The terrain geometry stays fixed. Erosion, drainage and elevation weight the planting triangles. Keep the original Scatter Pro objects and verify the additional conifer names in [estuary.py](estuary.py). The tree count refers to instances. A model variation need not represent a separate species.
3. Set `$env:FOLKEX_BOT` and `$blender` as in the original scene. Run the following from the repository root and stop on errors. Keep the same trajectory, frame 1 at 0 s, 140° shutter and 44° vertical lens.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$dest = "build/Estuary"
python "$s/coupled_spray.py" build/paths/spray.f32 build/Cinema/film.json build/low-fields/waves "$dest/Coupled"
python "$s/coupled_spray.py" build/paths/spray.f32 build/Cinema/film.json build/low-fields/waves "$dest/Control" --open-loop
node "$e/feedback.cjs" "$dest/Control" "$dest/Coupled" "$dest/Feedback.html"
Copy-Item build/Cinema/SkyMaps "$dest/SkyMaps" -Recurse
Copy-Item "$dest/Coupled/Spray.mdd" "$dest/Spray.mdd"
& $blender -b --disable-autoexec --offline-mode build/Cinema/North-Passage.blend --python-exit-code 2 -P "$e/estuary.py"
& $blender -b --disable-autoexec --offline-mode "$dest/Tide.blend" --python-exit-code 2 -P "$e/cinema_render.py" -- Frames 5 100 1 480
node "$e/cinema_clouds.cjs" --estuary
python "$s/cfd_view.py" build/jet-low "$dest/Clouds" "$dest/Optics"
```

With `$dest` still set to `build/Estuary`, run the last two encoding and lens commands in the Cycles section. Inspect both scene pairs at 0, 5.5, 10 and 13 seconds. The two-way calculation feeds the particle cache, water color and roughness, plus screen-space reflected slope offsets. The height channel records an additional local deflection measured relative to the original swell. The bulk mesh retains the previous low-frequency motion. The wake packet has an 8-bit slope range. Compare the clipping count in the report with the 2,949,120 local slope components before using it on a different shot.

To isolate feedback, open the standalone `Feedback.html` chart or compare the two `exchange.json` files. Inspect the individual frame values as well as the averages. A controlled comparison measures the effect of air reaction within this model. A comparison against the earlier film also includes the forest, stones and spray method changes.

### Cycles and Geo-Scatter

> Rebuild the same flight in Blender. Let me compare coastal rock, conifers, wet sand and the volume of the spray at matching times. Keep the aircraft and camera paths and the weather fields unchanged.

This optional scene bridge lives in the repository. The download includes the mist and wave compositor. Start with [Light over water](#light-over-water) and [Traced light and spray](#traced-light-and-spray) through their field, path, sky and spray exports. Keep the C film as the baseline. Use the same Node.js, Three.js, Playwright, Chrome, FFmpeg, NumPy and local GPU tools.

The study also requires Blender 5.2.6 LTS, an OptiX device, Geo-Scatter 5.6.4, two licensed botanical libraries and a specific editable scatter rig. The rig, paid assets, terrain, case data and renders are **external inputs**. The code checks this project layout.

| Relative to the licensed project folder | Content |
| --- | --- |
| `comparison/Winter.blend` | Source emitter `03 / Alpine snow / Ground` with the three original Geo-Scatter systems |
| `scatter_pro_library.blend` | Linked `Sc conifer 01.001`, `Sc conifer 03.001`, `Sc Rockplain rocks 03` and `Sc Rockplain rocks 01` |
| `gardener.blend` | Original library for the winter rig and its ground cover |

The emitter must have **Pines**, **Snow and rocks** and **Frozen ground cover** with two, two and four object entries respectively. Preserve its generated objects, instancing lists, single-surface inputs, original paths and field units. A fresh add-on installation alone will not supply the rig. Stop on a missing library or changed socket layout. Never point the scene builder at an unrelated working file.

From the repository root, set `$blender` to the Blender executable and `$env:FOLKEX_BOT` to the licensed project folder. Use an isolated profile with the verified extension enabled. Run the following in new output folders. Check each command before continuing.

```powershell
$e = "examples/make-it-real"
$s = "skills/folkex-blender-studio/scripts"
$dest = "build/Cinema"
New-Item -ItemType Directory -Path $dest
node "$e/cinema.mjs" build/low-fields $dest
python "$e/cinema_spray.py" $dest build/paths/spray.f32
node "$e/flight.cjs" "$dest/Atmosphere" --valley build/low-fields --skim --radiance build/paths/light.rgba --trace build/low-surface.f32 --spray build/paths/spray.f32
node "$e/cinema_sky.cjs"
& $blender -b --disable-autoexec --offline-mode "$env:FOLKEX_BOT/comparison/Winter.blend" --python-exit-code 2 -P "$e/cinema_build.py"
& $blender -b --disable-autoexec --offline-mode "$dest/North-Passage.blend" --python-exit-code 2 -P "$e/cinema_render.py" -- Frames 5 100 1 480
node "$e/cinema_clouds.cjs"
python "$s/cfd_view.py" build/jet-low "$dest/Clouds" "$dest/Optics"
ffmpeg -v error -n -framerate 24 -i "$dest/Optics/flow-%03d.png" -frames:v 480 -an -c:v libx264 -crf 13 -preset fast -pix_fmt yuv420p -movflags +faststart "$dest/Native.mp4"
python "$s/atmosphere.py" "$dest/Native.mp4" "$dest/Finish" --size 322 --fog .12 --rays .95 --focus .09 --aperture 2.8 --sun .275 .134 --horizon .39 --dust 1.55 --flare 1.45 --auto-exposure --ev-bias .12 --track-camera --shadows .50 --grade .78 --optics .68
```

The five render arguments select the output folder, maximum Cycles samples, resolution percentage, first frame and last frame. Start with `-- Proof 32 100 1 1` for one frame. The full pass uses five denoised samples per frame for a motion preview. Increase samples for final production. Keep the 1280 × 720 registration for the downstream programs. Blender frame 1 maps to optical frame 000. Retain `SkyMaps` and `Spray.mdd` alongside the saved scene, with access to the licensed libraries.

Check the near shore at 0 s, the stand against the light at 5.5 s, the two spray trails at 10 s and the water at 13 s. Compare native clips before inspecting finished clips. Cycles uses a 140° shutter with focus on the aircraft. The original web renderer used 195°. The finishing aperture drops from 6 to 2.8 because Cycles already models depth of field. This is a whole-shot comparison. For an isolated material test, hold the renderer, lens and all other treatments fixed.

**Check stone contact.** A cluster resting on a steep slope can overhang its contact point. Inspect from a low side camera as well as the flight camera. For a separate local detail study we enabled normal alignment for **Snow and rocks**, reduced random tilt to 0.032 radians and lowered only its scatter surface by 0.46 m. Review these distances at your scene scale. This variation stays outside the matched flight.

### Traced light and spray

> Hold the last low pass. Trace sunlight bouncing between the ridges, follow the jet's reflection through the waves, then add spray below each wing.

Complete [Light over water](#light-over-water) first. Keep `build/lake-b` as the control. Use its registered surface, valley, flight and full 480-frame jet solution. The commands below assume the same local NVIDIA GPU environment and Three.js 0.180.0. They do not require new add-ons. Use fresh output directories.

```powershell
$s = "skills/folkex-blender-studio/scripts"
$e = "examples/make-it-real"
python "$s/path_light.py" build/low-surface.f32 build/paths --samples 256 --bounces 4
python "$s/spray_driver.py" build/jet-low build/low-fields build/low-path.json build/paths/spray.f32
node "$e/flight.cjs" build/spray-plate --capture --movie --cfd --valley build/low-fields --skim --radiance build/paths/light.rgba --trace build/low-surface.f32 --spray build/paths/spray.f32
python "$s/cfd_view.py" build/jet-low build/spray-plate build/view-c
```

Use `$v = "c"` with the two encoding and finishing commands below. Compare the finished B and C films. For a closer look at reflections and spray, also compare their native films before depth of field and grading. Each film runs 20 seconds at 24 fps. Keep locally restricted terrain and media off public repositories.

| Stage | Render options after the common low flight flags | What to inspect |
| --- | --- | --- |
| Original | Original `--radiance build/low-light.rgba` | Preserve the baseline and register the camera |
| Diffuse paths | `--radiance build/paths/light.rgba` | Valley shadow detail and aircraft fill |
| Reflections | Add `--trace build/low-surface.f32` | Engine discs breaking up across moving wave facets |
| Spray | Also add `--spray build/paths/spray.f32` | Side-dependent mist and individual droplets during a bank |

Use a distinct plate folder for each stage. Check frames 48, 240 and 310. The light bake uses a sampled terrain surface and analytic sky. The aircraft intersection is geometric. Distant reflected shading still uses a mirrored render. Spray is a visual estimate from the local fields. Read the [method and limits](../../skills/folkex-blender-studio/references/make-it-real.md#traced-light-and-spray) before reusing the example.

### Light over water

> Bring the aircraft down near the surface. Show the same 20 seconds twice so I can judge reflected light, ripples and cloud depth.

Use the [terrain wind setup](#terrain-wind-clouds-and-water) below through the ParaView extraction. Keep the matching `build/plate/aircraft.json` from the [local flow study](#local-3d-flow-study). Run from the repository root in new output folders with the verified local GPU Python environment for the two CFD programs. Use one registered valley throughout. Terrain, solver software and rendered plates are separate local inputs.

```powershell
$s = "skills/folkex-blender-studio/scripts"
$e = "examples/make-it-real"
node "$e/check-skim.mjs" build/plate/aircraft.json build/low-path.json
python "$e/skim_fields.py" build/wind build/weather build/low-path.json build/low-fields
node "$e/surface.mjs" build/low-fields build/low-surface.f32
python "$s/valley_light.py" build/low-surface.f32 build/low-light.rgba
python "$s/water_response.py" build/low-path.json build/low-fields/waves --low
python "$s/cfd.py" build/plate/aircraft.json build/low-path.json build/jet-low --scale 6 --warm 10 --frames 480 --route build/low-fields/track.json
node "$e/flight.cjs" build/lake-a --capture --movie --cfd --valley build/low-fields --skim
node "$e/flight.cjs" build/lake-b --capture --movie --cfd --valley build/low-fields --skim --radiance build/low-light.rgba
python "$s/cfd_view.py" build/jet-low build/lake-a build/view-a
python "$s/cfd_view.py" build/jet-low build/lake-b build/view-b
```

Encode the two `flow-%03d.png` sequences at 24 fps. The optional final pass needs the [video depth setup](#automatic-video-depth). Use a separate output per take.

```powershell
foreach ($v in "a","b") {
  ffmpeg -v error -n -framerate 24 -i "build/view-$v/flow-%03d.png" -frames:v 480 -an -c:v libx264 -crf 13 -preset fast -pix_fmt yuv420p -movflags +faststart "build/lake-$v.mp4"
  python "$s/atmosphere.py" "build/lake-$v.mp4" "build/finish-$v" --size 322 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .275 .134 --horizon .39 --dust 1.55 --flare 1.45 --auto-exposure --ev-bias .12 --track-camera --shadows .50 --grade .78 --optics .68
}
```

Compare both `After.mp4` files at the same times. At 2 seconds follow the engine reflections. Around 13 seconds look across the shaded bank at the bright cloud edges. Inspect the untreated plates too. Adaptive exposure, optical tracking and estimated depth may respond differently to the lighting change.

Both takes include the low weather and wake. Only B enables terrain irradiance, moving environment capture, revised water optics and directional cloud scattering. The three-order cloud model and diffuse terrain transfers are approximations. The 10 m lighting grid uses the sampled surface and the example's fixed sun. Rebuild it for changed terrain and recalculate visibility for changed sunlight. Keep the model limits in the [production notes](../../skills/folkex-blender-studio/references/make-it-real.md#light-over-water) with the comparison.

### Terrain wind, clouds and water

> Keep the last CFD flight. Run OpenFOAM over the same inlet after Gaea erosion. Compare the low cloud with and without wake mixing. Show the estimated water displacement in micrometres.

**Local tools.** Use the same environment as the [aircraft CFD study](#local-3d-flow-study), plus [Gaea](https://www.quadspinner.com/FAQ), [OpenFOAM MinGW](https://www.openfoam.com/openfoam-mingw-cross-compilation) v2512 with its matching Microsoft MPI x64 runtime, and [ParaView](https://www.paraview.org/download/) 6.0.1 with pvpython. Verify the installed versions, free space and output rights first. Allow at least 20 GB for the two field sequences, plates and films. Solver packages, proprietary graphs and third-party terrain outputs are excluded from these downloads.

1. Run `node examples/make-it-real/export-channel.mjs build/Channel.png` in an existing build folder. This exports the original 1,024-square height field. The sample centre at column i, row j has scene coordinates x = 5i − 2,560 m and z = 5j − 3,800 m. Decode height as the normalized gray value × 1,536 m − 24 m.
2. Create a separate 5,120 × 5,120 m Gaea project with a height range of 1,536 m. Import as height, connect Erosion2 and use duration 9, scale 135, seed 352 and downcutting 0.25. Mark Out for export and build a single 1,024-square grayscale PNG. Verify the water channel, orientation and actual bit depth. The local cached export used eight-bit equal RGB channels. The adapter accepts eight- or sixteen-bit gray and packs an eight-bit display texture. Keep the original bathymetry at the coast. Review the [publisher's usage terms](https://www.quadspinner.com/FAQ) before sharing.
3. Set `$root` to the OpenFOAM project directory containing etc and platforms, `$mpi` to the directory with the supported 64-bit msmpi.dll and `$pv` to the absolute path of pvpython.exe. Use trusted local executables. Run in PowerShell with fresh folders.

```powershell
$s = "skills/folkex-blender-studio/scripts"
python "$s/terrain_wind.py" build/NorthPassage_Out.png build/wind $root $mpi --pvpython $pv --weather build/weather
& $pv --force-offscreen-rendering examples/make-it-real/wind_view.py build/wind build/wind-view
python "$s/water_response.py" build/plate/verified.json build/weather/waves
node examples/make-it-real/flight.cjs build/valley --capture --movie --cfd --valley build/weather
python "$s/cfd.py" build/plate/aircraft.json build/valley/verified.json build/valley-grid --scale 6 --warm 10 --frames 480 --route build/weather/track.json
python "$s/cfd_view.py" build/valley-grid build/valley build/valley-image
python examples/make-it-real/valley_fields.py build/wind build/weather build/weather/waves build/Channel.png build/plots-valley fonts/Regular.ttf fonts/Bold.ttf
```

Use the [previous plate and mesh](#local-3d-flow-study) for the initial flight poses. Encode the new sequence and finish it with the previous command settings. For the isolated cloud control, load the same wave frame and call `window.interaction(false)` followed by `window.draw(105/24)`. Repeat with interaction enabled. This toggle affects the low cloud only. The still preview uses neutral water response until a packet has been applied. Use the full capture to see the moving pressure load.

**What changes.** The solver uses a 96 × 108 × 22 terrain-following grid, 40 m horizontal spacing, a graded vertical axis and 1,740 m top. Gaea heights are filtered for this coarser mesh. A steady 9 m/s west-to-east inlet feeds a neutral k-epsilon model with slip sides and roof, no-slip ground and a pressure outlet. The velocity components in east, north, up convert to scene x, y, z as east, up, negative north. Sampled wind drives the jet inlet, surface ripples and cloud advection. The shot keeps the previous synthetic gusts. View the editable ParaView state beside its original case or reopen NorthPassage.foam. State files can contain absolute paths. Keep them private.

**Limits.** A low, patchy cloud layer near the route uses depth-clipped volume integration and a prescribed vortex pair. The upper deck stays near 920 m. The aircraft flies at 86–122 m. The water calculation advances linear gravity waves with a prescribed 98 kN pressure footprint, 16 m depth, a periodic domain and five seconds of pre-roll. It omits breaking waves, reflected shoreline waves and two-way feedback. The sea shader receives the small forced slope in physical units. Existing wind-driven waves dominate the beauty pass. Use the separate map for the much smaller pressure response. This is a visualization exercise for the sample geometry.

### Local 3D flow study

> Use the same flight and camera. Show how the hot exhaust distorts the water behind the jet. Explain which results come from the solver and which are artistic choices.

![Earlier film and the matched 3D flow pass during the same turn](../../docs/preview/flow-flight.png)

Look at the reflection between the engines around 4.8 seconds and the wing roots during the turn near 7.7 seconds. The older model emits trails at the tips. Here, local pressure and temperature determine where moisture can appear. The sunlight, wave motion, camera vibration, shutter blur, clouds and original terrain are preserved. Both films receive the same finishing settings and separate depth estimates.

![Air speed in the flight plane, exhaust temperature and streamwise vorticity](../../docs/preview/flow-fields.png)

**Reproduce the take.** Use a local NVIDIA GPU, a compatible driver and CUDA Toolkit with NVRTC, Python with CUDA-enabled PyTorch, NumPy and OpenCV. The plots also use Pillow, imageio-ffmpeg and two local fonts. The tested Windows setup used a GeForce RTX 2080 SUPER, CUDA Toolkit 11.7 and PyTorch 2.1.1+cu121. Set `CUDA_PATH` to the trusted Toolkit directory on Windows. Only the adjacent, included CUDA source is compiled. No additional model weights are needed for the flow. The optional final grade uses the separate [video depth installation](#automatic-video-depth).

Use the Three.js dependencies described above, Playwright, Chrome and FFmpeg. Start in the repository root, use new output folders and reserve 12 GB or more for the medium grid, image sequences and movies. The field snapshots alone occupy about 6.2 GB. Capture [Airflow](#airflow-condensation-and-exhaust) for the reference film.

```sh
node examples/make-it-real/flight.cjs build/plate --capture --movie --cfd
node examples/make-it-real/export-airframe.mjs build/plate/aircraft.json
python skills/folkex-blender-studio/scripts/cfd.py build/plate/aircraft.json build/plate/verified.json build/control --control --frames 2 --scale 4 --warm 1
python skills/folkex-blender-studio/scripts/cfd.py build/plate/aircraft.json build/plate/verified.json build/grid --scale 6 --warm 10 --frames 480
python skills/folkex-blender-studio/scripts/cfd_view.py build/grid build/plate build/optical --humidity 0.964 --gain 14 --extinction 450
ffmpeg -n -framerate 24 -i build/optical/flow-%03d.png -frames:v 480 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/flow.mp4
python skills/folkex-blender-studio/scripts/atmosphere.py build/flow.mp4 build/flow-film --size 322 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .302 -.035 --horizon .39 --dust 1.55 --flare 1.45 --auto-exposure --ev-bias .12 --track-camera --shadows .50 --grade .78 --optics .68
```

The capture bypasses the earlier heat and vapor effects to avoid counting them twice. The flight and camera matrices are recorded at each frame centre. Inspect `control/report.json` for drift, then `grid/report.json` for pressure, temperature and stability bounds. Test a short dry bypass with `--first 185 --frames 2 --humidity 0 --gain 0` on the optical command in another folder. Compare these two frames with the matching clean plates. Starting mid-shot uses a short moisture history, so start at frame zero for a final take.

**Inspect the flow.** Replace the font paths with your own regular and bold TrueType fonts. Open the optional VTI in ParaView, apply a slice and select a cell field. Region 0 is fluid, 1 marks the airframe and 2 and 3 identify prescribed exhaust cells. Exclude solids from measurements. Velocity is in aircraft axes, with positive z pointing aft. The saved temperature is reconstructed from pressure and density.

```sh
python examples/make-it-real/flow_fields.py build/grid build/plots fonts/Regular.ttf fonts/Bold.ttf
python examples/make-it-real/export_volume.py build/grid 67 build/plots/frame-0067.vti
```

**Scope.** A cell-centred finite-volume solver advances compressible mass, three momentum components and total energy, with HLLC face fluxes, viscous stresses, thermal diffusion and a Smagorinsky eddy viscosity. The 20 × 10 × 30 m domain follows the aircraft. Inflow uses its animated velocity and orientation plus synthetic gusts. The far field damps waves. At six cells per metre, 720 steps separate displayed snapshots. Computation uses single precision and the snapshots store half-precision density, velocity and pressure relative to ambient.

The demonstration assumes 100 kPa, 4 °C ambient air, 9 m/s mean crosswind and two 315 m/s, 780 °C jet exits with small speed fluctuations. The film estimates liquid in a separate transport pass, using a humidity assumption and finite formation and evaporation times. It amplifies the density-gradient deflection by 14 and applies a chosen optical extinction of 450 m²/kg. Those two controls affect the image only. They are not measured properties of this scene.

This exercise is specific to the supplied twin-engine geometry and chase lens. The grid approximates solid boundaries with stair steps and slip walls. It omits rotating-frame inertia, engine internals, coupled water thermodynamics, terrain interaction and resolved near-wall turbulence. See the [grid sensitivity measurements](../../docs/review.md#north-passage-cfd-verification--0110) before interpreting any number. For general background, see [NASA's equations for viscous flow](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/navier-strokes-equation/).

### Airflow, condensation and exhaust

![The previous chase film at left and the same instant with wind, wingtip vortices and exhaust refraction at right](../../docs/preview/flight-airflow.png)

> Use the previous 20-second take. Keep the exact camera vibration and aircraft motion. Show me where moisture forms at the wing tips, then reverse the wind.

Pause at 2.80 seconds. Switch between **Flight** and **Airflow**. Flight reproduces the previous wake. Airflow carries condensed water away from each wing tip and refracts the water and terrain behind the hot nozzles. Watch the turn again near 14 seconds. Surface ripples respond to the gust field. The camera path, aircraft animation, clouds and longer waves stay on the original clock.

![A matched crop of the wing tip at 2.80 seconds in dry air, in moist air and with a reversed crosswind](../../docs/preview/flight-wind.png)

The crops above use the same camera. The first two change humidity alone. The last two change the wind direction at fixed humidity.

| Try this control | What to look for |
| --- | --- |
| Crosswind from +9 to −9 m/s | The older part of each trail drifts across the inlet. Each tip stays attached to the aircraft. |
| Relative humidity from 96.4% to 55% | Short liquid trails dissipate in the dry example. Heat shimmer remains. |
| Exhaust from 780 °C down to the ambient 4 °C | The local heat distortion vanishes. The previous glowing nozzle material stays visible. |
| Turbulence down to 0% | The gusts subside. Mean flow and the two rotating cores remain. |

These are chosen demonstration conditions for a fictional inlet. See [airflow inputs, assumptions and limits](../../skills/folkex-blender-studio/references/make-it-real.md#airflow-and-condensation). The interactive preview uses three shutter samples and the exported film uses five.

```sh
node examples/make-it-real/flight.cjs build/previous-flight --capture --movie --tour --flight
node examples/make-it-real/flight.cjs build/airflow --capture --movie --tour --airflow
ffmpeg -n -framerate 24 -i build/previous-flight/flight-%03d.png -frames:v 480 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/previous-flight.mp4
ffmpeg -n -framerate 24 -i build/airflow/airflow-%03d.png -frames:v 480 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/airflow.mp4
```

Use fresh folders. Follow the [finishing recipe](#physical-materials-clouds-and-water) for each film with its own depth estimate and the same camera treatment.

### Motion and wake

![The previous chase view and the flight with camera vibration, motion blur, exhaust shimmer and short condensation trails](../../docs/preview/flight-motion.png)

> Keep the same jet, sky and flight path. Follow the wingtips around the turn and show me how the exhaust distorts the reflected light.

Pause at 2.80 seconds, then at 14 seconds. Choose **Studio** for the previous scene and **Flight** for the new one. Leave the three physical layers on. Toggle **Motion blur**, **Camera shake**, **Heat shimmer** and **Condensation** separately. Watch the nozzle rims, the water immediately below them and both wing tips. The shake changes orientation only. The camera centre and aircraft path stay fixed.

The interactive view uses three shutter samples. Export uses five at 195 degrees and 24 fps. The two engine plumes bend the image locally. The wing and exhaust trails use recent aircraft positions, so seeking rebuilds the wake without a warm-up. The low flight uses short stylized condensation. This is a visual treatment for the chase view. See the [reusable pass and limits](../../skills/folkex-blender-studio/references/make-it-real.md#aircraft-motion-and-wake).

For a matched 20-second comparison, use fresh output paths. The physical settings, sky and trajectory are shared. The offline finish uses a new relative depth estimate for each film.

```sh
node examples/make-it-real/flight.cjs build/baseline --capture --movie --tour --studio
node examples/make-it-real/flight.cjs build/motion --capture --movie --tour --flight
ffmpeg -n -framerate 24 -i build/baseline/studio-%03d.png -frames:v 480 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/baseline.mp4
ffmpeg -n -framerate 24 -i build/motion/flight-%03d.png -frames:v 480 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/motion.mp4
```

Use the camera finish below on each MP4 with a different output folder. For a shorter check, omit `--tour` and encode 96 frames. Run the motion pass only on a seekable visual timeline. Enabling blur draws the full view several times per frame.

### Physical materials, clouds and water

![High and Studio at the same instant. The sun breaks into glints on the water and the aircraft reflects a thicker sky.](../../docs/preview/physical-flight.png)

> Show the previous flight and a version with physical paint, moving clouds and waves. Keep the same path, camera and time. Let me review each change in isolation.

Open the local page above. Pause at 2.80 s and choose **High**, then **Studio**. Disable all three physical layers to recover High. Enable one at a time. Try 8, 14 and 19 seconds to see the reflection move as the jet banks.

| Control | What to inspect |
| --- | --- |
| Materials | Painted panels, seams, metal rims and the canopy react differently as the aircraft rotates. Wet rock and snow also have different highlights. |
| Cloud volume | A moving 3D density field attenuates sunlight within the layer. Check overlap against the ridges and the reflection on the inlet. |
| Waves | Five long waves move the mesh. Shorter waves change surface normals. Depth sampled from this terrain controls shallow color and a narrow foam band. |

The Studio preset uses 64 cloud steps and a 512 × 512 water grid. These settings require WebGL 2. The demo does not require an external terrain generator. The weather model and deep-water wave approximation are designed for this view. They do not solve fluid collisions, wakes or coastal currents. The cloud lighting models internal shade. A moving shadow in the finished film is a separate screen-space effect.

To export the Studio frames for the same excerpt as the High sequence below, run these commands from the repository root with unused output paths. The last step needs the separately installed [video depth runtime](#automatic-video-depth). Generate a fresh estimate for the changed water and sky. Use the same finishing values for both films.

```sh
node examples/make-it-real/flight.cjs build/studio --capture --studio --movie
ffmpeg -n -framerate 24 -i build/studio/studio-%03d.png -frames:v 96 -c:v libx264 -crf 13 -pix_fmt yuv420p -movflags +faststart build/studio.mp4
python skills/folkex-blender-studio/scripts/atmosphere.py build/studio.mp4 build/studio-film --size 322 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .302 -.035 --horizon .39 --dust 1.55 --flare 1.45 --auto-exposure --ev-bias .12 --track-camera --shadows .50 --grade .78 --optics .68 --finish-layers
```

Compare the two native movies first. In the finished versions, lens blur softens reflections in the distance. The interactive page shows the native layers. The tracking, depth estimates and camera treatment run offline.

For the full 20-second comparison, capture both views in fresh folders. Allow 2 GB for the PNGs. The first command writes High frames only, the second writes Studio frames. Use 480 frames per movie instead of 96 in the encoding command above. Finish each file separately so the depth estimate follows its own surface.

```sh
node examples/make-it-real/flight.cjs build/previous-tour --capture --movie --tour
node examples/make-it-real/flight.cjs build/studio-tour --capture --movie --tour --studio
```

### Capture a moving pair

With Playwright and Chrome installed, the command below first verifies that returning to Before restores the exact starting image. It then saves a four-second excerpt from 1 second onward at 24 fps. The output contains 96 frames each for Before, High and the original distance plate. Use a fresh folder and allow room for the PNG sequences.

```sh
node examples/make-it-real/flight.cjs build/capture --capture --movie
ffmpeg -n -framerate 24 -i build/capture/before-%03d.png -framerate 24 -i build/capture/high-%03d.png -filter_complex "[0:v][1:v]hstack" -c:v libx264 -crf 15 -pix_fmt yuv420p -movflags +faststart build/flight-pair.mp4
```

### Compare an optional photographic sky

Use an authorized 2:1 Radiance HDR panorama with one clear sun above the horizon. The example finds the brightest upper-hemisphere pixel, sets the key elevation, rotates the sun to the shot's azimuth and estimates exposure from the median sky brightness. This heuristic needs visual confirmation. A lamp, cloud or lens flare can be the brightest pixel.

```sh
node examples/make-it-real/flight.cjs build/sunset --sky input/sky.hdr
```

For this route, [Qwantani Sunset Pure Sky](https://polyhaven.com/a/qwantani_sunset_puresky) gave a clear horizon. With [Snowy Field](https://polyhaven.com/a/snowy_field), nearby photographed trees appeared above distant ridges. Both are optional [CC0 assets](https://polyhaven.com/license) and stay outside this repository. A supplied HDR is embedded in the generated HTML. Use a local file up to 16 MB and keep the build private unless you have distribution rights.

## Depth in a finished shot

![From left to right, original frame, view-space distance, and the finished frame with distance-dependent haze](../../docs/preview/real-depth.png)

Here only the exported picture and registered depth enter the compositor. Dark pixels in the middle plate are near the camera. The aircraft retains its contrast while the ridges separate. This example defines near as 35 scene units and far as 3435. The pictured still uses density 1.1 and the default color. The movie below uses a stronger setting to test the moving silhouette.

```sh
ffmpeg -n -framerate 24 -i build/capture/before-%03d.png -c:v libx264 -crf 13 -pix_fmt yuv420p build/shot-base.mp4
ffmpeg -n -framerate 24 -i build/capture/depth-%03d.png -c:v libx264 -crf 13 -pix_fmt yuv420p build/distance.mp4
python skills/folkex-blender-studio/scripts/finish.py build/shot-base.mp4 build/air --depth build/distance.mp4 --no-tone --no-detail --density 1.65 --air C0D2E0
```

Inspect `build/air/After.mp4` and `Report.json`. The local reference run matched all 96 frame times before and after compositing. A depth plate exported with white near requires `--near-white`. Use the [shot checklist](../../skills/folkex-blender-studio/references/make-it-real.md#atmospheric-depth-in-finished-footage) when working with another source.

## Automatic video depth

![The North Passage movie and the depth inferred from its RGB pixels](../../docs/preview/estimated-depth.png)

The model sees the encoded flight only. Compare the jet, shoreline and far ridges in frame 44. The bright sky and distant terrain nearly merge. Preserve a real render pass when the source scene is available.

After [local setup](../../skills/folkex-blender-studio/references/make-it-real.md#local-video-depth-setup), run from the repository root with the movie from the capture exercise or a video you own. Use fresh folders.

```sh
ffmpeg -n -framerate 24 -i build/capture/high-%03d.png -c:v libx264 -crf 13 -pix_fmt yuv420p build/flight-high.mp4
python skills/folkex-blender-studio/scripts/depth.py build/flight-high.mp4 build/inferred --size 322
python skills/folkex-blender-studio/scripts/finish.py build/flight-high.mp4 build/mist --depth build/inferred/Depth.mp4 --density 0.30 --air A9C8E2 --no-tone --no-detail
```

For a road shot, ask the assistant to extract a synchronized plate and give the distant hills a little haze. The one-step command below keeps the plate for reuse.

```sh
python skills/folkex-blender-studio/scripts/finish.py input/road.mp4 build/road --auto-depth --size 350 --density 0.30 --air A9C8E2
```

Inspect the grayscale movie next to the original and the finished picture. Check dark foreground objects, pale hills and any sudden change at a cut. [Local test results](../../docs/review.md#automatic-video-depth-verification--040) cover road footage and a fast-moving coaster. The recordings are outside the repository.

## Fog, sun shafts and depth of field

![North Passage before and after atmospheric scattering and a foreground focus setting](../../docs/preview/atmosphere.png)

The left frame comes from the High capture above. The right frame uses a new estimate from the same movie. To reproduce it, [configure the local model](../../skills/folkex-blender-studio/references/make-it-real.md#local-video-depth-setup) and run the following command. Read the [controls and limits](../../skills/folkex-blender-studio/references/make-it-real.md#fog-sun-shafts-and-focus).

```sh
python skills/folkex-blender-studio/scripts/atmosphere.py build/flight-high.mp4 build/light --size 322 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .302 -.035 --horizon .39
```

For a road shot with a registered depth movie, skip estimation and keep the focus farther away. In our test the horizon sat just below the center and the virtual sun sat above the upper left. Adapt both to your camera.

```sh
python skills/folkex-blender-studio/scripts/atmosphere.py input/road.mp4 build/drive --depth input/Depth.mp4 --fog .18 --rays 1.55 --sun .105 -.055 --horizon .52 --focus .8 --aperture 8 --breakdown
```

Compare the individual movies against the original before approving the combined picture. Scrub past fast-moving roadside vegetation. Look for light leaking across a foreground silhouette or far blur creeping onto the subject. The source footage remains local.

## Dust, lens flare and adaptive exposure

![North Passage with the previous atmosphere on the left and the additional camera effects on the right](../../docs/preview/camera-light.png)

Use the High capture and the depth movie from the previous example. Keep the light and focus unchanged. The second render uses the original input and applies the full stack once.

```sh
python skills/folkex-blender-studio/scripts/atmosphere.py build/flight-high.mp4 build/camera --depth build/light/Depth.mp4 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .302 -.035 --horizon .39 --dust 1.55 --travel .1 --flare 1.45 --auto-exposure --ev-bias .12
```

Inspect `build/camera/After.mp4` next to `build/light/After.mp4`. Watch the jet silhouette and the bright sky. Open `Exposure.csv` to see adaptation over time. For isolated camera layers and a road-shot example see the [camera controls](../../skills/folkex-blender-studio/references/make-it-real.md#dust-lens-flare-and-automatic-exposure).

## Tracked light, shadows and color

![North Passage before and after relative tracking, shadows, grading and optical distortion](../../docs/preview/tracked-grade.png)

Use the same source movie and registered distance estimate as in the previous example. Let measured motion drive forward travel. The original camera path remains intact.

```sh
python skills/folkex-blender-studio/scripts/atmosphere.py build/flight-high.mp4 build/track --depth build/light/Depth.mp4 --fog .12 --rays .95 --focus .09 --aperture 6 --sun .302 -.035 --horizon .39 --dust 1.55 --flare 1.45 --auto-exposure --ev-bias .12 --track-camera --shadows .50 --grade .78 --optics .68 --finish-layers
```

Compare `build/camera/After.mp4` with `build/track/After.mp4`. Check highlights, the aircraft silhouette and the horizon. Look at the feature overlay and any held intervals in `Tracking.csv`. For camera footage, see the [road-shot settings and limitations](../../skills/folkex-blender-studio/references/make-it-real.md#tracking-and-finishing).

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

## Interactive review

Use Node 22, Three.js 0.180.0 and esbuild 0.25.12. For automated capture add Playwright with local Chrome. From the repository root choose an unused folder.

```sh
node examples/make-it-real/flight.cjs build/flight30
node examples/make-it-real/verify-web.cjs build/flight30 --measure
node --test tests/*.test.mjs
```

Or open the local index, press **Compare Studio** and save the JSON. The optional automation checks a matched pair and exact restoration. Keep the page in front during all five replays. A hidden tab invalidates the run. The flight uses its own clock and approximates layer costs by omission. [Results](../../docs/interactive.md#v30).

### Juniper · Ice Run

```sh
node examples/make-it-real/play.cjs rally build/juniper
node examples/make-it-real/verify-web.cjs build/juniper --measure
```

Open the generated index. Select Drive and use arrows or the on-screen keys to steer, accelerate and brake for 20 seconds. End drive to seek the fixed 60 Hz tape. B changes the treatment at any time. Check the forest at 6 s and the frozen crossing at 10 s. Select Measure for two runs, or Isolate each layer for fourteen. The same instructions apply to the other play examples. [Results and limits](../../docs/interactive.md#v31).

### Sundown · Port flight

Build with `node examples/make-it-real/play.cjs coast build/port` and check with `node examples/make-it-real/verify-web.cjs build/port --measure`. Use Fly to bank and change speed. Compare the channel at 6 s, the last bridge at 10 s and the open sea at 17 s. Windows require tower blocks. The deck and foundations use a straight local channel. [Results](../../docs/interactive.md#v32).

### Kestrel · Mountain pursuit

Run `node examples/make-it-real/play.cjs chase build/chase` followed by `node examples/make-it-real/verify-web.cjs build/chase --measure`. Inspect the right bank at 6 s and the near wing at 10 s. Check the sky, rock, forest, river, GPU exhaust and depth reprojection separately. [Results](../../docs/interactive.md#v33).

### Adaptive detail and phone checks

Build a fresh rally. Select **High** and **Compare with Ultra** for the two locked treatments. Run `node examples/make-it-real/verify-web.cjs build/rally --tune --measure` and `node examples/make-it-real/verify-touch.cjs build/rally` separately. The second command emulates held touch and release in Chromium at three viewport sizes. It makes no phone performance measurement. For the device check, open the offline build in a WebGL 2 browser on the handset. Repeat the comparison at least twice, save reports and check the controls after rotating the phone. [Results](../../docs/interactive.md#v34).

### Review another project

Run `node skills/folkex-blender-studio/scripts/project.mjs examples/make-it-real` or specify a local source folder. In a current rally, coast or chase build pause at a reference time, choose **Inspect scene**, then **Save inspection**. Switch views and repeat. The snapshot includes no frame capture, filenames, URLs or object names. [Before and after](../../docs/interactive.md#v35).

### Offline gallery

Download the [current gallery from 0.171](../../downloads/make-it-real-gallery.zip?raw=1) or the [archive through 0.170](../../downloads/make-it-real-archive.zip?raw=1), extract it and open `index.html`. Keep the preview and demo folders beside it. File previews inside a ZIP may not run scripts. Use a WebGL 2 browser for the demos.

To rebuild from the repository, use the Node dependencies above and Python 3.11+ and Pillow with WebP support (tested with Pillow 13.0.0). Pick new output folders. The builder includes the 74 release pairs and five earlier studies, the gallery, four fresh demo pages and the two MIT notices. Test an extracted copy separately because the verifier writes local screenshots.

```sh
python examples/make-it-real/gallery.py build/gallery
python -m zipfile -e build/gallery.zip build/review-gallery
node examples/make-it-real/verify-gallery.cjs build/review-gallery
node examples/make-it-real/verify-scenes.cjs build/review-gallery
```

[Archived validation](../../docs/interactive.md#v36) · [Current comparisons](../../docs/interactive.md#release-comparisons).

### Before and after for each release

Start the [Make It Real section](../../README.md#make-it-real) with the original game beside the full upgrade. Use one linked still and one short portrait film per game. Keep only **Before** and **After** on screen. Put the individual release studies and performance tables in the expandable section. Keep the original game intact.

| Game | Replay interval | Still | What to check |
| --- | --- | --- | --- |
| Snow rally | 6.4 to 14.4 s | 11.7 s | The rear wing stays in frame as the car leaves the ice. |
| Mountain pursuit | 3 to 11 s | 7.6 s | Both jets, the cliff and the bend are visible. |
| Coastal flight | 0 to 8 s | 2.7 s | The bridge, skyline and wing tips stay legible. |

Use trusted standalone demos from the current build. To repeat this presentation patch, extract the [0.170 gallery](../../downloads/make-it-real-archive.zip?raw=1) locally. The source directory must contain <code>rally/index.html</code>, <code>chase/index.html</code> and <code>coast/index.html</code>. Use Node, Playwright with Chrome, Sharp and FFmpeg with libx264. Set <code>FFMPEG</code> to the executable path if needed. The output directory must be new. Allow about 1.2 GB of free temporary space.

```sh
python -m zipfile -e downloads/make-it-real-archive.zip build/review-gallery
node examples/make-it-real/showcase.cjs build/review-gallery build/player-review --gallery
```

Use <code>--gallery</code> for the distributed ZIP. The tests will match each demo to the packaged HTML. Omit that flag for a newer game build.

The [capture script](showcase.cjs) runs offline, waits for the assets and uses the demo's original switch and Ultra preset at each time. It checks the camera, vehicles, controls, simulation clock and HUD across 240 paired states per game. The portrait crop follows the projected aircraft wings or stays centered on the car. Both sides always receive the same crop. The labels and divider are presentation elements. The gameplay canvas is captured without the separate control panel.

The 1080 × 720 still shows two 540 × 720 crops. The 810 × 1080 film runs for eight seconds at 30 fps. A wipe from 1.3 to 2.5 seconds reveals the enhanced game without changing the replay time. Capture speed does not measure gameplay performance. Continue the independent tests below.

1. Review the still and the entire film at playback speed. Inspect the turn, both ends of the wipe and the midpoint. If the subject clips, fix the shared crop and rerun. To inspect a single route, append <code>chase</code>, <code>coast</code> or <code>rally</code> to the command with a new output folder.
2. For every release, regenerate the changed routes. Carry forward an unchanged route only after matching its demo digest and checking the still and film. Use the current demos even when the downloadable engineering gallery follows a separate schedule.
3. After review, copy each approved PNG into <code>docs/preview/</code> and MP4 into <code>docs/video/</code> under its existing name. A complete run produces a new [showcase.json](showcase.json) in the output folder. Copy it beside the script after checking the three comparison records and package version. Keep intermediate frames, local paths and encoder logs out of Git.
4. Run <code>python -m unittest discover -s tests -p "test_gallery.py"</code>. Confirm all three links in the rendered README. Preserve the original evidence and technical timings for each release.

### Choosing the public reveal

For a single game, pass an optional focus time in seconds to the capture script. For example, run `node examples/make-it-real/showcase.cjs build/game build/reveal187 chase 14.25` with the matching game in the source directory and a new output folder. The eight-second reveal centres that pose when possible, stays inside the 20-second route and keeps the same crop for both looks. The default three-route gallery keeps its editorial poses. The sustained measurement file also records p95Raw in milliseconds for comparisons before rounding.

## Release comparisons

Use the dependencies under Interactive review plus an FFmpeg build with libx264 and MJPEG decoding on PATH or in `FFMPEG`. From the root run the command below against a trusted local checkout with the earlier commit in its history. Replace the arguments after the script name with those supplied for each [release](../../docs/interactive.md#release-comparisons). The earlier scene and its local imports are read from Git. Both views share the same installed Three.js version. Always use an unused output folder.

```sh
node examples/make-it-real/compare-release.cjs chase build/check37 2cbcdfcf8284 0.37.0 6 ridges
```

Check out the target revision to reproduce an earlier release. Arguments select the scene, output folder, previous commit, current label, still time and comma-separated switch names. Only the generated comparison PNG and MP4 belong in the evidence folders. Keep raw reports local. Inspect transitions and the full frame on a target device in addition to automated equality checks.

## Vehicle authoring

Run `blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python examples/make-it-real/coachwork.py` in a scratch checkout with Blender 5.3. This regenerates `trim-data.mjs` and an editable `build/coachwork.blend`. The separated parts use metres. Only the local mesh vertices are exported. Check `tests/trim.test.mjs` before bundling.

## Apply the 0.50 workflow

1. Run the read-only project scan and inspect a trusted scene in the browser. Record a 20-second input tape. Pin the same simulation and camera state for original and enhanced rendering.
2. Pick the closest demo as a starting point. Use **Quality** to lock Low, Medium, High or Ultra. **Scale effects** applies the per-scene limits. Choose Auto to let the live controller respond to sustained frame pressure. Auto starts at High. It cannot exceed High.
3. **Show original** bypasses the visual switches. **Compare with Ultra** uses the enhanced settings at both quality levels. Clear that option for the original comparison. Use **Isolate each layer** to measure each disabled effect. A manual effect change returns to enhanced mode.
4. Test in a foreground tab on the intended hardware. Save the performance report and inspect the draw counts. Keep the HUD readable and repeat the same turn by touch and keyboard. Record a real phone separately from any emulated viewport.
5. For a custom game, pass the host renderer and a draw callback to the [runtime](../../skills/folkex-blender-studio/scripts/realtime.mjs). Use the [pursuit](chase.mjs), [rally](rally.mjs) and [port](coast.mjs) for the metre and axis conventions. The runtime never writes to physics, controls or the camera. Retain a bypass in the host and dispose owned layers when unloading.

| Tier | Pine distance multiplier | Valley fog samples | Wing particles | Ocean grid |
| --- | ---: | ---: | ---: | ---: |
| Low | 0.32 | 0 | 23% | 54 × 136 |
| Medium | 0.56 | 4 | 50% | 96 × 256 |
| High | 0.88 | 8 | 80% | 192 × 448 |
| Ultra | 1.24 | 18 | 100% | 240 × 560 |

These settings target the three interactive routes. The original glacial demo retains its existing controls. The 0.110 gallery stores 79 lossless WebP comparison images and reports offline. Each release video is available separately from GitHub.

For a summary still, run the comparison with a trusted base commit and append `--still`. Example command for the pursuit from 0.36 to 0.50 is `node examples/make-it-real/compare-release.cjs chase build/overall-chase 2cbcdfcf8284 0.50.0 10 balance --still`. This mode checks the matched state and switches, then exits before timing and movie export. Use `coast` at 6 seconds with `life` or `rally` at 5 seconds with `ruts` in separate folders.

### Quality sweep

From the repository root, run `node examples/make-it-real/measure-quality.cjs build/review-gallery/chase build/chase-quality.json` on the extracted archive. Choose a new output file. The order is High, Low, Ultra and Medium. Close other benchmarks before comparing these whole-system measurements. Run `node examples/make-it-real/verify-touch.cjs build/review-gallery/chase` separately, repeating with `rally` and `coast` for the other interactive routes.

## Environment workflow

Open the [offline gallery](../../downloads/make-it-real-gallery.zip?raw=1) after extracting the whole archive. Choose a build to inspect its published comparison, then open a current demo. For a source integration follow the [environment modules](../../skills/folkex-blender-studio/references/make-it-real.md#environment-workflow). All study geometry is original. No private reference files are needed.

1. **Valley.** At 6 s inspect the wall, water and lead aircraft. Turn off mist and velocity blur for a geometry check. Use Alpine ridges with Jointed cliffs before enabling Mineral relief, Bank boulders, Wet rock and snow, and Grass and shrubs. Compare the 3 s bend and 16.7 s riverbank. Inspect transitions at full speed.
2. **Winter.** Use Snow relief and Surface planting together. Use Snowy escarpments for the enclosing range and rock clusters. Check tree bases with `node examples/make-it-real/verify-roots.mjs` and inspect the winter scene at 5 s. Use Conifer varieties for the weather and transition layers. Compare near and far silhouettes at 8 s. Frosted sprays reduce Ultra detail beyond 112 metres, with a blended handoff.
3. **Port.** Use Tower blocks with Quay districts for parcel changes. Compare Distinct buildings at 5 s and Glass and rooms with Window lights at 6 s. Promenade detail needs Waterfront life. Compare the bridge at 6.5 s. Keep the old city under the bypass.
4. **Recheck.** Inspect each level on the real target. If a route misses its budget, reduce the costly layer and measure again. Low also suppresses the lower-bank plants, deep windows and detailed promenade. Vehicle motion, steering and timing stay in the host.

To regenerate the [cumulative stills](../../docs/interactive.md#from-050-to-065), run `compare-release.cjs` from the 0.65 checkout using base `fa41777b93cc`, label `0.65.0` and `--still`. Use a new output folder for each of `chase 6 definition`, `rally 5 boughs`, and `coast 6.5 rooms`. Use the [argument order](#release-comparisons) above.

## Calibrated outdoor materials

Use the same Three.js r180 and local dependencies as the release comparisons. The gallery embeds compressed copies. No network is needed for playback. The skill accepts maps from the host, independent of the example.

The valley and port also use [Rocky Terrain 02](https://polyhaven.com/a/rocky_terrain_02) by Amal Kumar and [Sandy Gravel 02](https://polyhaven.com/a/sandy_gravel_02) by Dario Barresi under [CC0](https://polyhaven.com/license). Source repeats are 90 m and 2.53 m. The embedded WebPs in `sediment.mjs` keep 1K sRGB colour, linear OpenGL normals and a 512-square linear occlusion, roughness and displacement mask. Get the original 1K JPEGs from the [rock](https://api.polyhaven.com/files/rocky_terrain_02) and [gravel](https://api.polyhaven.com/files/sandy_gravel_02) manifests. Save each as `<asset_id>-<key>.jpg` in build using keys Diffuse, nor_gl, AO, Rough and Displacement. Run `node examples/make-it-real/pack-sediment.cjs build` with sharp. This checks all ten source hashes before writing the example. Keep the scans outside the skill package and pass the maps from the host.

[Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers is [CC0](https://polyhaven.com/license). To repack, save the 1K JPEG files named in the [published manifest](https://api.polyhaven.com/files/rock_face_03) under build as stone66-Diffuse.jpg, stone66-nor_gl.jpg, stone66-AO.jpg, stone66-Rough.jpg and stone66-Displacement.jpg. With sharp available, run `node examples/make-it-real/pack-stone.cjs build`. The packer checks the five publisher checksums before converting to WebP. Colour (sRGB) and OpenGL normals use 1024 square pixels. AO, roughness and height share a 512 square linear RGB map. Uncompressed RGBA8 with mipmaps costs about 12 MiB. The unscaled scan covers 2.7 metres. The right wall is visible in side light at 0.4 s and during the bank at 6 s.

From 0.66 the release runner also samples Low, Medium and Ultra after the High pair, one second of warm-up and four seconds accelerated per secondary setting. Compare like with like. The accelerated observations screen for tier failures. Use the full normal-speed quality sweep for planning.

## Branch library

Run `blender --background --factory-startup --disable-autoexec --offline-mode --python-exit-code 1 --python examples/make-it-real/forest_kit.py` in a clean checkout to rebuild the 14 previous meshes and eight wind-shaped trees. The current script writes `build/nursery160.blend` and adds `shaped-crowns.mjs`. At revision 0.120 the source is written to `build/nursery120.blend` and reopened with scripts off. It keeps the earlier eleven streams in their original order. Version 0.103 writes `build/nursery103.blend` separately from `build/nursery86.blend`. The original eight packed vertex streams match 0.102 byte for byte. The generator writes a local editable nursery into build, reopens it with scripts off, checks external links and stores the normalized +Y meshes as `crowns.mjs` and `winter-crowns.mjs`. The browser reads packed positions and linear vertex colours, with no Blender dependency. Each pointed spray consists of multiple angled faces. These are flight-distance proxies, without individual botanical needles. Do not export third-party plants with the kit.

## Outdoor materials and visibility

The archived 0.80 gallery includes the full sequence from 0.65. Use the 0.80 checkout to reproduce that study. Reproduce the [three summary stills](../../docs/interactive.md#from-065-to-080) at the repository root with the same review dependencies as the per-release comparisons. Select a fresh folder for each capture.

```powershell
node examples/make-it-real/compare-release.cjs chase build/all80chase 88299ec0b782 0.80.0 6 depthSun --still
node examples/make-it-real/compare-release.cjs rally build/all80rally 88299ec0b782 0.80.0 5 powder --still
node examples/make-it-real/compare-release.cjs coast build/all80coast 88299ec0b782 0.80.0 6.5 portLight --still
```

1. In pursuit, switch off Valley sun and depth to isolate the near mist. Inspect the right wall at 0.4 s, then the planted slopes at 4.9 s. Keep Scanned stone on for Stone scale blend.
2. In Ice Run, compare Granular snow with Snow relief active at 5 s. Inspect Frosted sprays at 8.1 s with the conifer, wind and transition layers on. Check roots and steering after switching tiers.
3. On the coast, use the district, shape and room layers with District finishes and Neighbour reflections. At 5.8 s inspect Window surrounds. At 6.5 s compare the alder foliage, bridge deck and afternoon shadow. Higher tiers add local shadows to the harbour.
4. Run the quality sweep alone. Use a warm device, note the display refresh and renderer, and repeat any outlier. Retain the timestamp, tier, camera, HUD and overlay state for every comparison. A simulated touch layout cannot establish mobile GPU, battery or thermal performance.

The extracted scene verification opens a new offline browser per route. It reads the default WebGL framebuffer and PNG for exact comparisons after layer changes and repeated seeks. These synchronous readbacks run outside the performance tests. Treat a changed channel as a failure and retain the failing route, timestamp, first byte and peak difference when investigating.

### Repeated timing from 0.81

Capture High in order AB, BA, AB with two seconds of warm-up for each 20 second run. The ledger uses the observation with the middle p95 on each side. Inspect all six rows in the release details. The browser hook totals live immutable 2D texture levels, assuming four bytes per pixel for unknown formats. Mutable allocations, cubes, multisampling, buffers, driver overhead and decoded source images are outside that estimate. Timing excludes encoding. The runner writes additional route stills locally and compares the return to seven seconds from three other poses. State mismatches fail. Record pixel-only drift separately. Append `--still` for checks without timing or film, or `--motion` to include the film without timing.

For a second changed route, `--secondary` records the matched stills and four accelerated tier checks, without encoding or the six normal-speed runs. From 0.84 the accelerated sweep includes High so it can be compared across routes under that protocol.

## Surface scale, vegetation and architecture

To reproduce the [0.80 to 0.95 comparison](../../docs/interactive.md#from-080-to-095), use the 0.95 checkout and preserve the earlier commit in its local history. Use the same tools and clean output paths as the release procedure. Each command captures a 20 second film with a still and extra checkpoints. The movie pass verifies each side against the same simulation time. The playback rate is 24 fps.

```sh
node examples/make-it-real/compare-release.cjs chase build/compare95-chase 83652155b054 0.95.0 6 slabs --motion
node examples/make-it-real/compare-release.cjs rally build/compare95-rally 83652155b054 0.95.0 8.1 spindrift --motion
node examples/make-it-real/compare-release.cjs coast build/compare95-coast 83652155b054 0.95.0 6.5 quarters --motion
```

For individual changes, use the source revision and arguments in the [comparison ledger](../../docs/interactive.md#release-comparisons). The benches and quarters cases also produce clay and outline pairs. The spindrift and windDetail cases add shutter-off samples. Keep the test copies local. The six primary timing runs and estimated immutable 2D storage are also in each 0.81–0.95 gallery report.

After rebuilding, run the fresh scene checks above followed by a shared-context pass. Use one directory per extracted archive. The normal-speed sweep samples all presets, then lets the live governor choose its tier for a separate run. Repeat touch and timing commands with `rally` and `coast` as well.

```sh
node examples/make-it-real/verify-scenes.cjs build/review-gallery --shared
node examples/make-it-real/verify-touch.cjs build/review-gallery/chase
node examples/make-it-real/measure-quality.cjs build/review-gallery/chase build/chase-quality.json --auto
```

For a pixel discrepancy, run `node examples/make-it-real/diagnose-pixels.cjs build/review-gallery chase`. This separate report compares raw channels at seven seconds on three static frames, every layer disabled and restored individually, and nine returns. The first changed byte is zero-based in the WebGL buffer. Bounds are inclusive pixel coordinates from the top left. Review `changedFrames` and `differences` even when the command completes. Any game state drift or capture error stops the command. Keep `verify-scenes.cjs` as the strict equality test.

## Terrain, habitats and the working port

At 0.110.0, reproduce the [three cumulative pairs](../../docs/interactive.md#from-095-to-0110) using the same offline procedure and a checkout with 0.95.0 in its history. Leave each destination absent until the command creates it.

```sh
node examples/make-it-real/compare-release.cjs chase build/all110chase c0ee9280730a 0.110.0 6 profile --motion
node examples/make-it-real/compare-release.cjs rally build/all110rally c0ee9280730a 0.110.0 10.4 glaze --motion
node examples/make-it-real/compare-release.cjs coast build/all110coast c0ee9280730a 0.110.0 6.5 districtForm --motion
```

Omit `--motion` for paired performance testing. The primary study measures each version three times on High, in AB, BA, AB order. Per-route preset checks seek the whole route in four seconds per tier. The independent Auto run uses normal playback with a two-second warm-up. The `--secondary` option skips the six primary samples. From 0.99 onward it also records a 480-frame comparison. All video capture is separate from measurement.

For an uninterrupted two-minute Auto session on the pursuit route, run `node examples/make-it-real/measure-quality.cjs build/play110/chase build/soak110.json --sustained` on the extracted gallery. The report uses six consecutive 20 s windows after warm-up. Instance storage counts the backing arrays for transforms and colours, including inactive pools. Renderer texture and geometry counts exclude browser overhead. They do not estimate total GPU memory.

The offline builder verifies the decoded dimensions and RGBA bytes of every WebP against the tracked PNG. It stores four local scenes, the ledger and all 79 pairs without the video files. The archive needs no network connection to open. Use the separate film links when online. Presets, state comparisons and touch checks use the same commands as in the previous section.

### Cold and warmed pixel checks

Keep the initial-frame tests and the warmed tests separate. These commands use the same 0.110 gallery extracted to `build/play110`. Each verifier starts its own browser process. The shared mode keeps one context across the three routes. The default runs retain their strict failure status even if a subsequent warm-up passes.

```sh
node examples/make-it-real/verify-scenes.cjs build/play110
node examples/make-it-real/verify-scenes.cjs build/play110 --shared
node examples/make-it-real/diagnose-pixels.cjs build/play110 chase --static
node examples/make-it-real/diagnose-pixels.cjs build/play110 chase
node examples/make-it-real/verify-scenes.cjs build/play110 --warmup
node examples/make-it-real/verify-scenes.cjs build/play110 --shared --warmup
```

The static diagnostic compares 64 redraws with the initial High framebuffer at 7 s, without changing any controls. A peak of one means one step in an 8-bit colour channel. The optional warm-up renders and reads 40 frames at that same pose before establishing its own reference and testing a further static redraw. Both verifiers still require identical RGBA bytes and PNG data on return. The diagnostic reports changed values without certifying a pass. Run these checks outside timing and video capture.

## Using Make It Real 0.125 in a host

Freeze a deterministic route before enabling a layer. Preserve the original controller, vehicle transforms, camera, HUD, collision surface and locale. The examples use metres, seconds and a route that advances along negative Z. Measure the drawing buffer height after resolution scaling and use the effective vertical field of view in degrees. Keep a projection switch fixed during a timed comparison.

| Layer | Host input | Example switches and fallback |
| --- | --- | --- |
| Ridge relief and stone | Seeded banks, clearance envelope, slope, water level and exposure | Start with `crests`, then `faults` and `footprints`. Inspect the silhouette before enabling `substrate`, `runoff`, `polish`, `iron` or `growth`. Use `inletShape` for the coast. |
| Trees | Surface triangles, planting masks and the simulation clock | Compare `treeline`, `screenTrees` and `skirts` separately. Fall back to the existing distant crown. Match the shadow deformation and colour pass. |
| Snow | Track station, wheel poses and previous wheel contacts | `blackIce` changes the visible surface. `throwSnow` changes spray. Keep wheel forces and the contact mesh in the host. |
| Waterfront | District plan, building use, pier positions and traffic lanes | Compare `beacon` before switching on `wraps` and `movingGlass`. Local reflections use bounded silhouettes, including doors and sills in the visible geometry only. |
| Sun | Receiver positions in world space, sky field and clock | `lightBalance` requires the cloud sheet. Disable the grade and shutter for the first comparison. |
| Detail | Tier, buffer height and field of view | `pixels` operates with `balance`, `compact` and `range`. Switch it off to return to the earlier fixed radii. Ultra retains its previous policy. |

The portable projection calculation is independent of the demo scene policy. For an object width in metres and a minimum visible width in pixels, `featureReach` returns distance in host units. For example, a 19 cm window part at 720 rows and 49° reaches 0.88 px at about 171 m. A centimetre host receives about 17,100 units. The supplied `policy` returns distances in metres and a relative tree factor. Convert once in the draw callback.

```js
import {featureReach, realTime} from "../../skills/folkex-blender-studio/scripts/realtime.mjs";

const reach = featureReach(.19, .88, {
  height: renderer.domElement.height,
  fov: camera.getEffectiveFOV(),
  unitsPerMetre: 100
});
const runtime = realTime({scene: "coast", world, renderer, camera, draw: drawHost});
runtime.render(frozenPose, flags, false, "high");
runtime.render(frozenPose, flags, true, "high");
runtime.dispose();
```

Supply the original-render branch in `drawHost(pose, effects, original, tier, quality)`. Register only layers owned by the adapter with `runtime.own`. Keep shared textures, controls and the simulation outside that ownership. Exercise reverse seeks and return to the same pose after every toggle. For complete rollback, use the original-render branch and release the owned layers.

The web studies use the embedded [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers. The mountain and coastal banks add [Rocky Terrain 02](https://polyhaven.com/a/rocky_terrain_02) by Amal Kumar and [Sandy Gravel 02](https://polyhaven.com/a/sandy_gravel_02) by Dario Barresi. All three are [CC0](https://polyhaven.com/license). Check the recorded versions and hashes before rebuilding. An absent original blocks the affected comparison.

### Rebuild the 0.125 evidence

Run from the source root with the dependencies listed above, the offline browser and fresh output paths. The root check decodes the embedded WebPs with sharp 0.35.5. Browser checks used Playwright 1.62.1 with local Chrome. Use the same time, switch and predecessor from the release record when checking an individual change. Each comparison outputs a PNG pair and a 20 s silent movie, including the cumulative runs below. The following commands create the [three complete comparisons](../../docs/interactive.md#from-0110-to-0125) and exercise the offline archive.

```sh
node examples/make-it-real/compare-release.cjs chase build/all125chase 9a163e005f66 0.125.0 6 crests --motion
node examples/make-it-real/compare-release.cjs coast build/all125coast 9a163e005f66 0.125.0 0.6 screenTrees --motion
node examples/make-it-real/compare-release.cjs rally build/all125rally 9a163e005f66 0.125.0 10.4 blackIce --motion
node examples/make-it-real/verify-roots.mjs
node examples/make-it-real/verify-channel.mjs
python -B examples/make-it-real/gallery.py build/distribution125
python -B -m zipfile -e build/distribution125.zip build/play125
node examples/make-it-real/verify-gallery.cjs build/play125
node examples/make-it-real/verify-scenes.cjs build/play125 --route=chase
node examples/make-it-real/verify-scenes.cjs build/play125 --warmup
node examples/make-it-real/verify-scenes.cjs build/play125 --shared --warmup
node examples/make-it-real/diagnose-pixels.cjs build/play125 chase --static
node examples/make-it-real/diagnose-pixels.cjs build/play125 chase
node examples/make-it-real/verify-touch.cjs build/play125/chase
node examples/make-it-real/measure-quality.cjs build/play125/chase build/tier125-chase.json
node examples/make-it-real/measure-quality.cjs build/play125/chase build/auto125-chase.json --auto-only
node examples/make-it-real/measure-quality.cjs build/play125/chase build/soak125.json --sustained
node examples/make-it-real/verify-resources.cjs build/play125/chase
```

To reproduce the glass trace, use the 0.123 source and compare it with 0.122. Keep the image, `glass.json` and `index.html` together. The planar check follows car 14 across the left face of business block 8. Diagnostic view 3 suppresses only local proxies while keeping room groups intact.

```sh
node examples/make-it-real/compare-release.cjs coast build/glass123 5d618902f5fd 0.123.0 6.5 movingGlass
node examples/make-it-real/verify-glass.mjs build/glass123/glass.json
```

Repeat the route-specific checks on `coast` and `rally`. Keep cold results separate from tests that warm the renderer with 40 redraws. Compare [device results](../../docs/interactive.md#0125-desktop-and-input-checks) at the same buffer size. Emulated input does not establish a phone frame budget or thermal margin.

## Using Make It Real 0.140 in a host

Start from the [host setup and rollback checklist](#using-make-it-real-0125-in-a-host). Work on separate visual meshes. Keep the camera, simulation clock, road, collisions and input state in the host. Check [the paired films and timings](../../docs/interactive.md#from-0125-to-0140) on the intended display. The installed skill contains the reusable modules. The following switches use the repository demos to show how the modules fit together.

| Route | Controls in build order | Host data and checks |
| --- | --- | --- |
| Mountain pursuit | `ribs`, `fans` | Give bedding the signed centre function and the indexed banks before reducing detail. Check the ridge gap, terrain attachment and the protected bend radius. The feet check samples two levels of detail. |
| Mountain pursuit | `fabric`, `chutes` | Provide calibrated color, OpenGL normal and packed surface plates. Keep texture width and world units consistent. Compare the channels separately. Enable runoff for snow and damp seams. |
| Mountain pursuit | `succession` | Plant from the final full resolution banks. Check root distances before switching to the distant mesh. The age variants depend on the ribbed surface and the treeline layer. |
| Coastal flight | `tideline`, `hamlet` | Identify the water plane, usable shore and end of the sidewalk. Keep the flight lane and the bridge clear. Change the sample coordinates to match the host survey. |
| Coastal flight | `parcels`, `frontFinish`, `shops` | Carry the same plot geometry into the skyline, reveals, reflectors and street fittings. Check the original landmarks, street widths and the window grid in motion. |
| Coastal flight | `fetchWaves` | Set the inlet limits in metres and retain the screen edge fallback. Validate the wave scale near boats and offshore. |
| Ice Run | `snowLoad`, `pressedIce`, `contactWake` | Bind the depth pass to the same bough animation, use measured wheel offsets and reuse the actual contact history for ice and spray. Only open the reflector inside its physical bounds. |
| All three | `reach` | Use the drawing buffer height and effective vertical field of view. Apply a positive mip bias only to the fine cliff normal plates when projected below a pixel. Keep the earlier receiver range on trees. The projected limits require `pixels`, `compact`, `range` and `balance`. Check Ultra separately. Turn off reach to recover the previous limits. |

### Rebuild the 0.140 evidence

Use the [dependencies and timing protocol](#release-comparisons) above. Each release record gives the exact parent, time and switch. Rebuild an individual pair from its own source revision. Run from the source root in fresh folders. Quoted revisions must resolve in the local Git history.

```sh
node examples/make-it-real/verify-bank.mjs
node examples/make-it-real/verify-stands.mjs
node examples/make-it-real/verify-inlet.mjs
node examples/make-it-real/verify-channel.mjs
node examples/make-it-real/verify-roots.mjs
node examples/make-it-real/compare-release.cjs chase build/env140 97bee628e84d 0.140.0 6 reach
node examples/make-it-real/compare-release.cjs coast build/step140coast 97bee628e84d 0.140.0 6.5 reach
node examples/make-it-real/compare-release.cjs rally build/step140rally 97bee628e84d 0.140.0 8.1 reach
node examples/make-it-real/compare-release.cjs chase build/all140chase 876e87405afd 0.140.0 6 ribs --motion
node examples/make-it-real/compare-release.cjs coast build/all140coast 876e87405afd 0.140.0 3.9 frontFinish --motion
node examples/make-it-real/compare-release.cjs rally build/all140rally 876e87405afd 0.140.0 9.5 pressedIce --motion
python -B examples/make-it-real/gallery.py build/distribution140
python -B -m zipfile -e build/distribution140.zip build/play140
node examples/make-it-real/verify-gallery.cjs build/play140
node examples/make-it-real/verify-scenes.cjs build/play140 --route=chase
node examples/make-it-real/verify-scenes.cjs build/play140 --warmup
node examples/make-it-real/verify-scenes.cjs build/play140 --shared --warmup
node examples/make-it-real/diagnose-pixels.cjs build/play140 rally --ice
node examples/make-it-real/diagnose-pixels.cjs build/play140 chase --static
node examples/make-it-real/diagnose-pixels.cjs build/play140 chase
node examples/make-it-real/verify-touch.cjs build/play140/chase
node examples/make-it-real/verify-resources.cjs build/play140/chase
node examples/make-it-real/measure-quality.cjs build/play140/chase build/tier140-chase.json
node examples/make-it-real/measure-quality.cjs build/play140/chase build/auto140-chase.json --auto-only
node examples/make-it-real/measure-quality.cjs build/play140/chase build/soak140-chase.json --sustained
```

Repeat the route checks for `coast` and `rally` with distinct output files. For sustained tests, measure-quality.cjs samples whole-system busy time every 20 s. The source comparison predates those counters. The comparison runs check both the retained original and the immediate predecessor. The film alone cannot establish 60 Hz performance. Time a fresh browser without capture. Report cold and warm returns separately even when they differ by only one channel step.

## Using Make It Real 0.155 in a host

Use [the host setup](#using-make-it-real-0140-in-a-host) and the [matched route films](../../docs/interactive.md#from-0140-to-0155). Start with an editable copy of the environment. Keep the simulation, input, collision queries, actor poses, field of view, exposure, render size and HUD fixed. Bind the following visual layers in order. The switches are names in the runnable examples. Supply your own terrain, survey coordinates, source maps and wheel history when adapting them.

| Versions | Switches | Connect and verify |
| --- | --- | --- |
| 0.141–0.143 | `riverScarps`, `bankJoints`, `riverFinish` | Use the signed centreline and measured bank sections. Tie rubble to specific faces and the same geological bedding. Include instancing transforms in depth checks. Inspect the waterline, reflection and target at 0.4, 4.9, 6 and 16.7 s. |
| 0.144–0.145 | `sprayDepth`, `forestEdge` | Match the wind and branch cuts in the colour and depth passes. Sample roots on the final rendered surface. Check crown gaps and saturation at 16.7 s. |
| 0.146–0.148 | `seaSteps`, `ridgeWalk`, `yards` | Use one shore for both water views. Survey the boardwalk along its length, including the door and gable heights. Feed the finished plot sections to the skyline and both reflection profiles. |
| 0.149–0.151 | `skinWear`, `suiteLights`, `quayPaving` | Carry window coordinates across material, room and reflection views. Use the same lots and planting points for footings, doors, paths and shadow strips. Recheck the traffic lanes. |
| 0.152–0.153 | `cutBanks`, `treadBreak` | Account for every selectable trunk position before placing rocks. Bind four wheel trails in road coordinates. Compare the roughness at 10.4 s and check each plume with live steering and braking. |
| 0.154–0.155 | `bankBudget`, `routeFit` | Supply bank station in metres and the actual projection. Pass signed world Z and `quality.quayBack` to the quay update. Set `wholeFront` on the active district when this range is present. Select an entire lot at its near edge so the window grid stays intact. Use `balance`, `range`, `compact`, `pixels` and `reach` for route limits. Keep Ultra as the full reference. |

Check the [measured costs](../../docs/interactive.md#0155-desktop-and-input-checks) on each target display. Select Auto for measured adaptation or lock High for paired tests. If a layer breaks the approach, disable it, restore the preceding settings and replay the whole route. Disable `routeFit` to recover the 0.154 distances and `bankBudget` to recover the complete fragment batch. Return to the original with B. Dispose owned meshes before their shared materials.

### Rebuild the 0.155 evidence

Use the [dependencies and timing protocol](#release-comparisons). Run from a 0.155 checkout in fresh folders. Individual earlier pair commands require that release's checkout and the base listed in its record. A historical still can also specify both trusted Git revisions. The corrected 0.142 depth check below reads both versions from Git.

```sh
node examples/make-it-real/verify-bank.mjs
node examples/make-it-real/verify-stands.mjs
node examples/make-it-real/verify-channel.mjs
node examples/make-it-real/verify-inlet.mjs
node examples/make-it-real/verify-roots.mjs
node examples/make-it-real/compare-release.cjs chase build/river142 539ac14a7f6d 0.142.0 9.8 bankJoints --still afe6c4f7038e
node examples/make-it-real/compare-release.cjs chase build/p155 9212c3be44ca 0.155.0 6 routeFit
node examples/make-it-real/compare-release.cjs coast build/step155coast 9212c3be44ca 0.155.0 6.5 routeFit
node examples/make-it-real/compare-release.cjs rally build/step155rally 9212c3be44ca 0.155.0 8.1 routeFit
node examples/make-it-real/compare-release.cjs chase build/all155chase d84fb9d48d16 0.155.0 0.4 riverScarps --motion
node examples/make-it-real/compare-release.cjs coast build/all155coast d84fb9d48d16 0.155.0 3.9 yards --motion
node examples/make-it-real/compare-release.cjs rally build/all155rally d84fb9d48d16 0.155.0 8.1 cutBanks --motion
python -B examples/make-it-real/gallery.py build/distribution155
python -B -m zipfile -e build/distribution155.zip build/play155
node examples/make-it-real/verify-gallery.cjs build/play155
node examples/make-it-real/verify-resources.cjs build/play155/chase
node examples/make-it-real/verify-scenes.cjs build/play155 --route=chase
node examples/make-it-real/verify-scenes.cjs build/play155 --warmup
node examples/make-it-real/verify-scenes.cjs build/play155 --shared --warmup
node examples/make-it-real/diagnose-pixels.cjs build/play155 chase --static
node examples/make-it-real/diagnose-pixels.cjs build/play155 chase --isolate
node examples/make-it-real/diagnose-pixels.cjs build/play155 rally --isolate
node examples/make-it-real/diagnose-pixels.cjs build/play155 rally --ice
node examples/make-it-real/verify-touch.cjs build/play155/chase
node examples/make-it-real/measure-quality.cjs build/play155/chase build/tier155-chase.json
node examples/make-it-real/measure-quality.cjs build/play155/chase build/auto155-chase.json --auto-only
node examples/make-it-real/measure-quality.cjs build/play155/chase build/soak155-chase.json --sustained
```

Repeat the per-route cold, touch and timing checks on coast and rally. Extract the [0.140 archive](https://github.com/Folkex/folkex-blender-studio/blob/d84fb9d48d165d4e2abb929f7980aa4fffa8e661/downloads/make-it-real-gallery.zip) separately to `build/play140`. Run `node examples/make-it-real/verify-inputs.cjs build/play140 build/play155` for a 1,200-step live input comparison per route. The demo's boundary contacts and 20 s cap are local to this controller. Repeat collisions, timing and steering in the target game. Keep phone performance, thermals and input latency open until measured on physical hardware.

Keep the first cold result even if a subsequent run passes. The isolation command reads the perspective colour target and the final screen independently. It does not read the depth buffer. A clean sample cannot guarantee bitwise stability across drivers. Keep these readbacks outside timing runs.

## Using Make It Real 0.170 in a host

Start with [the 0.155 integration](#using-make-it-real-0155-in-a-host). Compare [three fixed input runs](../../docs/interactive.md#from-0155-to-0170) and inspect the [frame budget](../../docs/interactive.md#0170-desktop-and-input-checks) before picking a default. Keep your camera, simulation, collisions, clock, steering and HUD in the host. The renderer consumes the current pose. Pass the entire original flag set as the baseline and switch each added layer off and on at the same time and pose.

### A mountain route

1. Keep the actual scan width. For the included stone plate, one repeat covers 2.7 m. Supply the same two amplitude and frequency pairs in `bendWaves` to both `outcrop` calls. In the example the pair list is `[20,.011,32,.0052]`. For another centreline, derive the dip from that route. Leave `dipGrain` off if the two-wave model is inappropriate.
2. Build `riverScarps` with jointed, formed and fractured sections. Inspect the fin, shelf and fan profiles on **both** sides. Keep the plain wall as a fallback. Fit the entire fragment mesh to the swept corridor. Use grades 0, 1 and 2 of `bankFragments` for gravel, plates and wedges. The geometry and wet edge share one material scale.
3. Use `shelfRoots(T, wall, centre)` after the final shape and before instancing trees. The included route uses Y up and negative Z forward. Reject unsupported roots and sample the highest intersected face. Keep the chute open. Thin lower plants by a deterministic subset of the accepted sites when required. Maintain identical roots, branch motion and depth geometry in each render pass.
4. Rebuild the editable nursery with the offline command above. It opens `build/nursery160.blend` with scripts disabled, verifies the 22 original objects and exports three packed streams. Regenerate on a separate build path if you have edited the local source. The small crown hull is shared at distance.
5. Choose the `crownBudget` and `detailScale` controls independently. `wall.history(station,215)` assumes the camera and reflections do not look far back along the route. Call `wall.history(station)` for a reverse view. Keep the full reference on Ultra.

### A second route on the coast

Use [the coastal host](coast.mjs) with the same runtime. Place the apron from the actual sea-plane intersections, then sample the final bank for the canopy. Enable `surgePools` after the inlet controls. Keep the sheltered forest denser than the outer headland. Use `shorelineCanopy(T,banks,711)` to reproduce the planted slope, or keep the earlier slope trees by disabling `screenTrees`. Set the street plan from occupied lots only. Use the `blocks` mode for both the visible skyline and the reflection profile.

```js
import {realTime} from "../../skills/folkex-blender-studio/scripts/realtime.mjs";
import {districtPlan, skyline, bankProfile} from "../../skills/folkex-blender-studio/scripts/harbour.mjs";

export function coastalReview(world, renderer, camera, draw) {
  const {lots, squares} = districtPlan(73, 54, 18);
  const roofs = lots.map(lot => skyline(lot, "blocks"));
  const reflected = bankProfile(lots, 18, 54, "blocks", 5);
  const runtime = realTime({
    scene: "coast", world, renderer, camera, draw,
    features: {frameMetres: .173}
  });
  return {runtime, roofs, squares, reflected};
}
```

The example was checked with a 720 px drawing-buffer height and a 49 degree field of view on High. It produced 169 lots, 11 squares and three landmarks. The facade reach was 125.38 m. The draw callback received the same pose object.

Call `runtime.render(pose, flags, original, tier)` from the existing draw loop. Pass the host drawing buffer height and effective field of view through the renderer and camera. The supplied widths are in metres. The included mountain example uses 0.142 m foliage sprays and 0.136 m stone plates. The winter example uses 0.074 m boughs. Set the optional `features` fields `sprayMetres`, `plateMetres`, `frameMetres` and `boughMetres` to the measured detail in the new scene. Do not rescale the world or camera to tune visibility.

| Study | Controls in dependency order | Check when changing a host |
| --- | --- | --- |
| Pursuit | `bankForms`, `cleavage`, `dipGrain`, `sortedFoot`, `ridgeCrowns`, `ledgeGrowth` | Match normals and wet seams across the lip and root contacts at 4.9 and 16.7 s. |
| Coast | `surgePools`, `gableYards`, `skyBlocks`, `baySections`, `streetLinks` | Preserve the three landmarks and open squares. Keep room light attached to the window. Test the 12 m steps in both directions. |
| Ice Run | `frostShelves`, `floeRelief` | Sample the original bank heights and both sets of trunk locations. Reproject the ice field onto the actual reflector plane. Reuse the contact history and slip without modifying grip. |
| All | `balance`, `compact`, `range`, `pixels`, `reach`, `routeFit`, `detailScale` | Use a lower fixed tier or Auto for expensive frames. Keep user-disabled effects off. Compare a 120 s loop and a fresh browser. |

On the coast, keep `yards`, `parcels` and the district layers on when comparing `skyBlocks`. With `streetLinks` on, the selection uploads one station per part. Coverage follows the station of the whole building. The diagnostic moves the selection without moving the camera. Always restore the sample override afterwards. Use the room and reflection isolations from 0.165 to check windows. For the original thresholds disable `streetLinks` and `detailScale`.

### Rebuild the 0.170 evidence

Use the [release dependencies](#release-comparisons) and empty output paths. Run from the 0.170 checkout. Use the revision for 0.169 below for immediate comparisons and the revision for 0.155 for the cumulative films. Capture never runs inside a timed interval.

```sh
node examples/make-it-real/compare-release.cjs coast build/p170 dee52542e6c1 0.170.0 11.5 detailScale
node examples/make-it-real/compare-release.cjs chase build/step170chase dee52542e6c1 0.170.0 6 detailScale
node examples/make-it-real/compare-release.cjs rally build/step170rally dee52542e6c1 0.170.0 8.1 detailScale
node examples/make-it-real/compare-release.cjs chase build/all170chase cdb27def74a0 0.170.0 0.4 bankForms --motion
node examples/make-it-real/compare-release.cjs coast build/all170coast cdb27def74a0 0.170.0 3.9 skyBlocks --motion
node examples/make-it-real/compare-release.cjs rally build/all170rally cdb27def74a0 0.170.0 8.1 frostShelves --motion
python -B examples/make-it-real/gallery.py build/distribution170
python -B -m zipfile -e build/distribution170.zip build/play170
node examples/make-it-real/verify-gallery.cjs build/play170
node examples/make-it-real/verify-inputs.cjs build/play155 build/play170
node examples/make-it-real/verify-resources.cjs build/play170/chase
node examples/make-it-real/verify-scenes.cjs build/play170 --warmup
node examples/make-it-real/diagnose-pixels.cjs build/play170 chase --groups
node examples/make-it-real/diagnose-pixels.cjs build/play170 coast --isolate
node examples/make-it-real/diagnose-pixels.cjs build/play170 rally --ice
node examples/make-it-real/measure-quality.cjs build/play170/coast build/soak170-coast.json --sustained
```

### Offline gallery storage

Extract the complete ZIP before opening the gallery. Keep the preview directory and its local scripts together. The builder compares an ordinary lossless WebP with a lossless before panel and a per-channel difference panel. For the latter it subtracts the left RGB bytes from the right modulo 256, then stores the WebP as data in a local script. The viewer adds the panels at native resolution before resizing. Only fully opaque release pairs are eligible. The build checks every reconstructed channel against the source PNG. The browser test also compares a fingerprint of the decoded pixels for each difference pair. Keep the original PNGs for direct use outside the viewer.

For the input test, extract the earlier archive from the 0.155 revision into `build/play155`. Repeat the isolation, group, touch and sustained checks for each current route. Record first draw, warmed draw, source colour, final colour and step counts separately. A matching pose does not guarantee identical pixels. A desktop viewport test cannot measure phone heat or end-to-end touch latency.

## Using Make It Real 0.185 in a host

Start with [the original and upgraded routes](../../README.md#make-it-real), then [compare the revisions](../../docs/interactive.md#from-0170-to-0185) and [check the desktop measurements](../../docs/interactive.md#0185-desktop-and-input-checks). Keep the host's simulation, input tape, camera, HUD, collision world and clocks. Use the [0.170 adapter](#using-make-it-real-0170-in-a-host) with the new drawing settings below. Enable the matching layers separately. Changing a size does not load any objects.

```js
const runtime = realTime({
  scene: "chase", world, renderer, camera, draw,
  features: { formationMetres: 34, seamMetres: 3.2, plantCover: 0.94,
              facadeMetres: 1.32, detailPixels: 1.22 }
})
const flags = { ...sceneLayers, siteScale: true }
runtime.render(pose, flags, true, "high")   // original
runtime.render(pose, flags, false, "high")  // upgraded
// When the host unloads this scene
runtime.dispose()
```

Use metres for formation and seam spacing on exposed rock and for the width of concrete panels. Convert host units once before drawing. The cover fraction is a deterministic threshold on tree roots from zero through one, so a tree and its shadow have the same selection. Actual area coverage depends on the stand. Detail size is a positive projected filter scale for fine rock lines, masonry and snow. Keep all sizes positive and finite. Read the validated controls from `flags.surfaceProfile` inside the draw callback. Disable `siteScale` to return to the preceding size rules. Each release in the [layer guide](../../skills/folkex-blender-studio/references/make-it-real.md) has its own switch.

Rebuild the gallery in a new directory. Use the existing local toolchain for the demos. The films remain separate from the ZIP.

```sh
python examples/make-it-real/gallery.py build/current185
python -m zipfile -e build/current185.zip build/play185
python -m zipfile -e downloads/make-it-real-archive.zip build/play170
node examples/make-it-real/verify-gallery.cjs build/play185
node examples/make-it-real/verify-gallery.cjs build/play170
node examples/make-it-real/verify-inputs.cjs build/play170 build/play185
node examples/make-it-real/verify-host.cjs build/play185
node tests/coast-resources.cjs build/play170 build/play185
```

The 0.185 port retained two extra wear-size textures. See the [0.197 repair](../../docs/interactive.md#v197). The current resource check requires constant texture counts through all 36 cycles, a single shared wear allocation and its release at teardown.

The independent North Passage example checks the callback, camera and plane state across five settings. Run the same input tape in the actual host and measure sustained frame times, response and thermal limits on each target phone before claiming device support.

## Using Make It Real 0.200 in a host

Start with the [matched route views](../../docs/interactive.md#from-0185-to-0200) and [desktop measurements](../../docs/interactive.md#0200-desktop-and-input-checks). The application owns the simulation and camera. Supply the same pose to both draws, including vehicle transforms, contact state, weather time and the HUD. Keep separately authored geometry outside collision queries. Preserve each original material, geometry, event binding and transform before installing an optional layer.

~~~js
import { realTime } from "../../skills/folkex-blender-studio/scripts/realtime.mjs"

const runtime = realTime({
  scene: "chase", world, renderer, camera, draw,
  features: { seamMetres: 2.73, plantCover: 0.91 }
})
const flags = { ...hostLayers, balance: true, siteScale: true, sceneDetail: true }
runtime.render(pose, flags, true, "high")
runtime.render(pose, flags, false, "high")
// Once per displayed interval during Auto playback, in milliseconds
runtime.sample(frameMs)
// On scene teardown, after stopping input, timers and the draw loop
runtime.dispose()
~~~

The draw callback receives the pose, the selected flags, the original switch, the tier and the quality settings. Use runtime.own for layers the adapter should release. Register a shared owner once. Pass no overrides to accept the defaults. Setting sceneDetail to false returns to the 0.185 physical profile. Setting siteScale to false removes that profile. A host can disable each feature independently. The example applications enable their matching switches for the enhanced view.

| Profile | Formation (m) | Seam (m) | Plant fraction | Facade pitch (m) |
| --- | ---: | ---: | ---: | ---: |
| chase | 38 | 2.73 | 0.91 | 1.47 |
| coast | 29 | 2.64 | 0.97 | 1.47 |
| rally | 32 | 3.35 | 0.97 | 1.47 |

The default minimum resolved feature is 2.30 px in Low, 1.82 in Medium, 1.38 in High and 1.03 in Ultra. Host values take precedence. A change of tier leaves the physical dimensions and the deterministic plant selection intact. Auto starts in High and uses measured frame intervals. Explicit Low and Medium reduce distant work, lighting or reflections according to policy. The original view receives no enhancement flags.

| Release and switch | Host operation and rollback |
| --- | --- |
| 0.186 splitSpur | Select the upper shoulder at station 1103. Keep the lower planted surface and route fixed. Retain the uncut variant. |
| 0.187 plateScars | Select the refined wall and its own debris anchors together. Restore the lower-resolution draw offsets together with the old anchors. |
| 0.188 drainage | Use distance, lateral position and height in metres. Keep all three corners of a support face fixed. Restore the source position and colour arrays together. |
| 0.189 rind | Reuse the registered surface and relief scans. Reset the surface option on the existing outcrop material. |
| 0.190 heatFinish | Pass the seventh patina.update argument for fitted aircraft and use the same flag for both nozzle discs. |
| 0.191 forestPatches | Keep a stable seed and a separate root for each stand. Hide the inactive group. Rebuild support from actual triangles if their positions change. |
| 0.192 boughTips | Use the final fork argument of sprays or nursery.update. Reuse fine meshes per species and share time in seconds across colour and caster passes. |
| 0.193 shelfLife | Set the soil argument of understory.update. Release its contact meshes with the ground cover. |
| 0.194 districtRise | Use the districts edition in both skyline and bankProfile. The lower slabs, crossings and three markers stay fixed. |
| 0.195 bayDepth | Stage the complete frontage group in metres with its colour and depth materials. Disable its returns and shader option together. |
| 0.196 quayFinish | Use surveyed access routes and highest slabs. Hide the tide marks, entrances and rooftop groups together. |
| 0.197 waveFetch | In the valley reuse nine river samples 32 m apart. For paint swaps detach lighting, call patina.unbind, swap, call patina.bind and restore lighting. Dispose the shared owner at scene teardown. |
| 0.198 iceVeil | Supply the same road coordinates and pressure field to the snow and mirror. Pass the eighth patina.update argument on the car. |
| 0.199 sunAir | Use the current projection and depth buffer for mist. Supply signed slip for spray. Restore the previous shadow settings with the switch off. |
| 0.200 sceneDetail | Select a surface profile per scene. Override measured sizes through features and route a single simulation snapshot to both passes. |

### Rebuild the current volume

Build into empty paths using the local dependencies. Keep the 0.185 volume from commit 2c6068a6db3d as the earlier input. Extract it to build/play185 before running the last two comparisons.

~~~text
python examples/make-it-real/gallery.py build/current200
python -m zipfile -e build/current200.zip build/play200
node examples/make-it-real/verify-gallery.cjs build/play200
node examples/make-it-real/verify-host.cjs build/play200
node examples/make-it-real/verify-resources.cjs build/play200/coast
node examples/make-it-real/verify-inputs.cjs build/play185 build/play200
node tests/coast-resources.cjs build/play185 build/play200
~~~

Open index.html locally. The stills and four demos work offline. Movie links require network access. The first image and eight-second clip show the original and upgraded game. Expand the engineering comparison to inspect the previous release at the same pose. Keep both outputs when publishing further revisions.

## Using Make It Real 0.215 in a host

Keep the [0.200 host contract](#using-make-it-real-0200-in-a-host). Pass the same pose, camera, contact samples, lighting and replay time to both draws. Add each control to the host adapter only after installing its corresponding scene layer. The gallery starts with all enhanced controls on. An unregistered layer in a separate game has no effect until its adapter handles the flag.

| Scene | Controls | Binding and rollback |
| --- | --- | --- |
| River | spurReturn, fallAprons | Use a bank station and a lateral offset in metres. Preserve toe, seat and flight envelope. Select the uncut mesh and hide the additional fans on rollback. |
| Terrain | rearRange, faultFaces, splashBand | Keep ridge units and wet height in metres. Pass the last two controls through outcrop. Disable overlays before restoring the source material. |
| Vehicles | wearZones | Use the existing wear tile, pressure and exhaust clock. Restore the material binding before releasing the shared texture. |
| Vegetation | forestBelt, openFir, shoreSeason | Select one rooted population. Keep branch pivots, shadow geometry, wind time and the control population. Dispose inactive geometry on exit. |
| Buildings | portCrests, cornerBays, portWork | Use the same occupied parcels for roofs, reflection and shade. Keep door axes, streets and clearance queries unchanged. |
| Water | crossSwell, calmIce | Use the channel tangent and time, or the wheel pressure field in road coordinates. Restore the original water samples when off. |
| All routes | routeFootprint | Use siteScale and sceneDetail. Only the projected cutoff changes. The river example also uses lower triangle counts on the same deposit anchors below Ultra. |

~~~js
import { routeFootprint } from "../../skills/folkex-blender-studio/scripts/realtime.mjs"
const detail = routeFootprint("chase", "high", { formationMetres: 38 })
adapter.render(pose, { balance: true, siteScale: true, sceneDetail: true,
  routeFootprint: true, spurReturn: true }, false, "high")
~~~

The returned detailPixels value is a minimum projected size in render pixels. An explicit host value overrides each default. At High the defaults are 1.65 for pursuit, 1.54 for coast and 1.73 for ice. Publish captures at one fixed tier. Use the original branch for recovery and compare steering, HUD and contact state. Call adapter.dispose() once at shutdown. Keep ownership of host geometry and externally supplied maps.

[Original and upgraded films](../../docs/make-it-real-215.md) · [Tests and desktop measurements](../../docs/interactive.md#0215-desktop-and-input-checks)

## Using Make It Real 0.230 in a host

Keep the [0.215 adapter](#using-make-it-real-0215-in-a-host). Share the host clock, input, camera, lighting and seed between both draws. Register only the layers that the host uses. The following controls are independent switches inside the named parent layers.

| Scene | Controls | Setup and rollback |
| --- | --- | --- |
| Pursuit | bendWall, spurLedges | Choose the two visible apron sites in the host and pass a bank-relative cut in metres. Use the same final shelf for root samples and culling. Restore the original mesh and plant set together. |
| Both mountains | snowCatchment | Give the refined plane the original centreline and scale. Keep the unchanged contact surface for the vehicle. Dispose both geometry variants. |
| Rock and snow | mineralStrike, brokenGlaze | Keep fixed world coordinates on the rock scans. Supply one road-space crust mask to the actual wheel path and reflection. Disable the respective material switch to compare. |
| Vehicles | runoffWear | Pass body-local wear after the age flag. Keep lighting and tire grip independent. |
| Habitat | apronRoots, fineFir, shorePockets | Reassign distant plants to tested support points. Couple the near branch geometry to its shadow caster. Use a common selection of quay beds in the reflection table and street. |
| Harbour | blockShape, roomGroups, entranceWalk | Apply the same lot transform to spans, roofs, shadow proxies and water. Keep the existing street axes and switch the original profiles back as a group. |
| Weather | bankCurrent, linkedSun | Restore the base lighting before sampling solar elevation. Use the same bank stations for the water and the current. Keep offscreen reflection fallback active. |
| Frame budget | steadyPass | Enable with balance on an adaptive host. Feed actual frame intervals in milliseconds to sample. Resize only owned reflection targets at a tier change. The Ultra target and explicit detailPixels are preserved. |

Deliver the original and Ultra pair first with only BEFORE and AFTER. Keep separate 20-second High replays for the preceding build and the cumulative baseline. Record the exact renderer, viewport, time, cold and warm results. Do not infer phone performance from the desktop tests.

To measure a specific GPU with measure-quality.cjs, set MIR_EXPECT_RENDERER to a distinctive part of its WebGL renderer name. On Windows, MIR_GPU_LUID optionally selects an adapter using its high and low words separated by a comma. Measure with the same viewport, without encoding. The script prints the actual WebGL renderer, rejects mismatched adapters and rejects an empty Auto window. Keep the machine-specific identifier outside the project.

[Release comparisons](../../docs/make-it-real-230.md) · [Measurements](../../docs/interactive.md#0230-desktop-and-input-checks)

## Using Make It Real 0.245 in a host

Start by recording the unmodified scene. Save the input, simulation state, lens, transforms, lights, time of day and render dimensions for each test. Give the presentation adapter the original pose. Keep collisions, steering, timing and HUD text in the host.

| Surface | Integration | Inspection |
| --- | --- | --- |
| River rock | Use splitCrown and rearSaddle as local fallAprons callbacks on two host-selected stations. Pass the surface and its new triangle anchors to the rock and tree builders. | Check the lower perimeter, supported blocks and the gap in silhouette from both sides. The sample station numbers are specific to Mountain pursuit. |
| River material | Enable jointGrain on shared scan projections. Feed bankContour the active bank triangles and the still-water level. Update the 65 sample pairs for footSilt as the near section changes. | Check the stone and water together, then inspect albedo, normals, roughness and the bank with the river hidden. |
| Vegetation | Bind gullyShelter to active valley triangles and inletShelter to the shore. Use needleFans for the winter crown. | Inspect roots, high branches, approach clearance and the shadow transition. |
| Snow and wear | Enable buriedStone on the winter bank, icePores on exposed ice and finishWear on vehicle panels. | Review the snow edge at 12.8 s and the tire paths at 10.4 s. Inspect glass, numbers and engine rings under a second sun direction. |
| Waterfront | Use districtCuts with blockShape. Set floorLife on occupied bays, quaySteps under portWork and channelReturn on reflected water. | Preserve the landmark lots, all crossings and both views of the bridge. Check reflection and room masks independently. |

Enable fastStart with balance to limit Low scene colour and depth to half width and half height. Pass quality.sceneScale to velocityPass.draw or roadFinish.render as the last argument. Apply the same scale to the coastal scene target. The final canvas, interface and High and Ultra scene buffers retain the host dimensions. Forward reflectionScale separately. The maximum reflection size is unchanged on Ultra. Keep manual levels fixed.

Feed only visible playback intervals to realTime.sample. Reset after a pause. Nine of twelve intervals over 1.8 times the budget trigger an early drop of one tier. Nine over three times the budget allow two steps. Normal recovery still uses the longer observation windows. Disable fastStart to recover the preceding budget. Switch off individual effects in reverse order to isolate a change and retain the unmodified scene for the public Before view.

Run verify-scenes.cjs on an extracted gallery and repeat with --warmup. Use verify-water-return.cjs on the same directory for a separate coast depth and colour probe. Readbacks and video recording stay out of timing trials. Use a physical phone before making mobile performance claims.

[Original and upgraded views](../../docs/make-it-real-245.md) · [Hardware and replay results](../../docs/interactive.md#0245-desktop-and-input-checks)
