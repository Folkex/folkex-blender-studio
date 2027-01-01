# Character fit and shot continuity

A cuff looks fine in a turntable and cuts into the wrist in a close shot. First identify the frame actually on screen. Revisit it from the opposite playback direction, isolate the camera and compare the fitted surfaces there. A stale hidden mesh, an unexpected source frame and a real intersection call for different fixes.

Use the sections below as independent checks. Work on a copy. Keep the source scene, reference files, dependencies, unit scale and approved camera intact. Record one failing frame and a nearby good frame at the same evaluation level. State what you measured, which coordinate system you used and what remained untested. Numbers here describe small, generated Blender 5.3 cases. Choose tolerances for the actual model and delivery size.

| What changed? | First comparison |
| --- | --- |
| Blink, smile or brow | [Neutral shape, attachment and swept clearance](#a-feature-slips-during-an-expression) |
| A garment after extraction or joining | [Evaluated layers and modifier order](#a-garment-passes-through-the-body) |
| Fasteners, trims and repeated pieces | [Reference frame, pitch and free space](#a-repeated-detail-drifts) |
| Shot size, screen direction or focus | [Camera projection over time](#the-camera-loses-the-subject) |
| A highlight, cast shadow or flat-looking frame | [Localized linear samples](#a-lighting-change-hides-the-action) |
| Wrong take, repeated motion or a pop at the cut | [Source times and shared data](#the-edit-shows-the-wrong-frame) |

## A feature slips during an expression

Start with neutral, half travel, full travel and the most extreme approved pose. Show the bare head, the attachment alone and both together. Track the contour in front, profile and the actual delivery view.

**Plan the contact.** Trace the margins that meet during a blink or lip seal. Mark corresponding corners and the middle of each moving span. Reserve rows beside each mark for the change of curvature. The upper and lower arcs may need different spacing even with equal counts. Test the closed profile for flat spots. Leave room for a smile fold to compress from a smooth cheek. Keep a permanent rim supported at rest. Route a change of density away from the sharpest part of the fold.

**Check the path of a cut.** On a construction copy, a temporary bridge through the middle of a closed opening lets a new cut reach both margins. Trace it before confirming. A quad at the corner can send it out into the cheek. Leave that corner open and match the cuts by hand, or connect the two side tips of the corner quad and split that diagonal once. The temporary midpoint has only two incident edges. Check that each path turns back to its partner. Remove the temporary junction and bridge as the opening and interior are built. Inspect vertex fans, free edges, gaps and surface curvature at full motion. A surface made entirely of quads can still pinch. Match rows beneath a separate brow to its bending points.

**Check both surfaces.** A sliding iris ring on a faceted globe can sink below the intended radius. After radial correction check the width in camera again (`iris_loop`). For a lid with thickness, rotate about the globe center and record the smallest inner clearance throughout the blink. A median pivot can look correct in the rest pose and fail on every rotated sample (`split_shell`). On paired rows near a narrow gap, show the hit point and the miss for each projection. In `facing_rows` two distinct rows hit one wall. A shorter limit left one row behind. Verify normals and ray directions on each side before applying the fit.

**Capture the expression delta.** Write down the adjusted rest shape and every active mask before making a snapshot. If a neutral adjustment stays active while a full snapshot is added relative to the original basis, the adjustment can be counted twice. With a static lift of 0.12, fading the whole snapshot from the original basis instead loses 0.06 at half travel. In `adjusted_neutral`, capture the adjusted rest without the expression. Use that copy as the snapshot's relative key and set the copy's own weight to zero. Keep the original rest adjustment active and fade in only the expression snapshot. Leaving both sources of the adjustment active doubled the neutral displacement from 0.12 to 0.24. Compare all five weights against positions saved before creating the extra reference. Check the absolute rest position even when two versions agree.

Follow the motion through the driver and the output geometry. Inspect the input range, mapping, rest offset, destination limits and the position of the teeth or other follower. An otherwise valid driver clamped to 0–1 lost 0.1 units at both ends of a 0.4-unit stroke driven to −0.25 and 1.25 (`follower_range`). Check missing targets before changing ranges.

**Keep detail where it belongs.**

- Sample the first subdivided points beyond a protected row. In `protected_rim` the cage boundary stayed fixed while the next fine point took a quarter of the projection. A wider ramp halved that movement. An extra protected row removed it there.
- Test voxel separation at several offsets within a cell. A gap of 0.065 survived three of four placements at pitch 0.025 and all four at 0.0125 in `voxel_channel`. Inspect the thinnest channel and count separate components again after each rebuild.
- Measure a hair lock's center and thickness independently. Smoothing the guide before Skin changes the path. Smoothing the formed shell can round and shrink its section (`strand`). Compare the root and silhouette after both stages.
- For adjacent painted faces, inspect the values on both sides of a shared vertex. A face mask still allowed changes across the shared points in `hsv_mask`. A round trip through point storage lost four of eight original values in `corner_paint`. Preserve face-corner data where colors must diverge. Check alpha and color space separately.

## A garment passes through the body

If the fold reverses direction, [measure its inner and outer paths](surface-fit.md#a-fold-closes-on-itself) through the bend. Check the body ring separately to isolate a loss of section area.

1. **Confirm the visible version.** Revisit a visible frame from either end of the shot. A hidden object returned different evaluated face counts depending on seek order in `wardrobe_visibility`. Record hidden samples as unavailable. Check the render switches and view layer separately. One surviving collection path kept a card in the image in `collection_routes`.
2. **Inspect the extracted boundary.** Count collapsed faces as well as open edges. A closed sleeve in `sleeve_extract` still had 144 collapsed faces with an unsmoothed border. Four passes cleared them on that cylinder. Recheck hem shape and radius after smoothing and again after projection. For region selection, a gap in the nearest seam doubled the selected area in `seam_selection`.
3. **Find which support owns each row.** Show the raw positions and the evaluated hits from the side with display overrides off. Test a front hit, a reverse hit and a deliberate miss through an opening. A projection limit that works at unit scale can catch the rear wall after scaling (`open_projection`). Reverse two projection steps on a copy. In `two_supports` a shared row jumped between 2 and 22 mm. Assign the free bridge separately when it should follow neither anchor.
4. **Measure the inner wall.** In `panel_gap`, an apparent offset of 0.04 with a 0.05 inward wall left 0.01 of penetration. Moving out to 0.07 cleared the flat region. Repeat near curved edges where a normal offset projects to less height. In `band_clearance` the center cleared by 4 mm but a ridge 5 mm away crossed by 1 mm. Record the worst signed gap, its location and the connected region. Many intersecting triangle pairs can describe one crossing.
5. **Measure between vertices.** After refitting a curved strip, the largest sampled vertex error was below 0.001 mm but the middle of an edge still missed by 0.188 mm (`refit_span`). Increase sampling density and compare the surface again. Check the outside crest and inside of a fold independently (`strap_lift`).

Before joining, save the two evaluated profiles. Try each active object on disposable copies. In `tab_walls`, two live thicknesses became one and baking only one piece could leave open edges or a third shell. In `join_angles`, different bevel angle thresholds changed the donor's profile. Resolve the two surfaces separately and test their connectivity after the join. Use `trim_copy` to compare copying a single modifier with replacing the stack, including its mirror plane. In `mirror_bake` moving subdivision ahead of a mirror at a tapered seam shifted the shape despite matching counts.

For a softened edge on a raised fold, sample the protected peak, two points near the rim and one point far away. Compare unrestricted smoothing with a boundary output group (`output_rim`). A weight operation after smoothing cannot affect that earlier step. In `rim_order` changing the order changed the number of moved points from 128 to 768 with identical final weights.

## A repeated detail drifts

Mark the fastener center, a local direction and a point on the support. Keep these measurements while varying size. A symmetric pair can be equally far from its support.

| Symptom | Test on a copy |
| --- | --- |
| The two parts coincide | Display the actual plane and its axes. Scaling the mesh alone leaves an offset local mirror plane in place. Compare a separate reference and a deliberate small tilt (`reflection_reference`). |
| The clasp moves during resizing | Separate the display size of an Empty, its transform and the mesh radius. Move the support and check both reflected centers again (`clasp_frame`). With Copy Transforms, compare how each mix mode combines scale with target translation at two distances (`anchored_resize`). |
| Ends separate along a bend | Check tilt and scale at both ends. Weld the adjacent sections while they still line up, then deform. Inspect islands and end boundaries after subdivision (`fitted_cord`). A large merge distance can remove rows without changing total length (`merge_scale`). |
| The first band fits and the last floats | Compare projection before and after duplication. On a shrinking support, the six errors grew from 0 to 10 mm when only the first profile was fitted (`taper_order`). |
| A repeat count jumps | Measure curve length before and after each resample, and count both endpoints on open paths. A 103 mm path and a 107 mm path both yielded 11 sites at a requested 10 mm in `pitch_budget`. For boards, project both neighboring extents onto the repeat direction. Negative free space means overlap along that axis (`array_opening`). |
| A pin or coil catches | A through-hole test only checks the sampled ray. Measure the narrow section after smoothing. A 10 mm opening fell to 9.78 mm at mid-depth in `slot_fit`. For a coil, check bore, nonadjacent self-contact and strap clearance independently (`coil_fit`). |
| Stitches deepen at intersections | Compare one isolated impression on each arm and the overlap before increasing global strength. Correcting an isolated arm doubled the depth at the crossing in `crossing_impressions`. |

For height maps, test a known neutral patch in the actual displacement path. In `height_bias`, changing the color-space tag had no effect on the tested byte buffer. The equivalent 16-bit input produced a floating-point buffer and moved the same patch from about +0.01 mm to −1.42 mm when decoded as sRGB. Recheck the buffer, sampler and midpoint before changing the mesh.

## The camera loses the subject

Trace the action from the viewer's side. Before cutting, mark who looks where, what crosses the silhouette and where the next action begins. At the cut, compare the last readable pose with the first readable pose in the next shot. If a deliberate reversal is needed, show its cause or provide a neutral view first.

**Check the whole move.** Record the active camera object at each marker and on both adjacent frames. A marker named after a camera can be unbound. Project two identifiable points into the image and retain their signed horizontal separation. A view down their axis can collapse it. A half roll can reverse it without crossing to the other side (`camera_marker`). Measure projected outlines as well. In `silhouette_gap`, the start and end both had more than 26 pixels of clearance at 1920 wide. The edges touched at frames 7 and 19 and overlapped between them.

**Reframe for delivery.** A center crop of a landscape master and a new portrait render can put the same point on opposite sides of the frame edge. In `composition_crop` its horizontal coordinate changed from 1.027 to 0.796 in normalized image units. Check sensor fit, resolution and shift against a second anchor. For a horizon outside the image, project two ground directions or independent points at eye level. Measure its height and pixel slope independently. Raising a level camera alone left it at mid-frame in `horizon_roll`.

**Separate travel, aim and focus.** Log origin, aim error in pixels and target depth along the optical axis. In `path_aim`, reversing Follow Path and Track To kept the same positions while the target fell behind the camera in 24 of 49 samples. With a sideways focus target, measuring radial distance widened a test edge from two to ten columns in `focus_edge`. Inspect a defocused point before adding glow. Aperture rotation changes polygon orientation and aperture ratio changes the two spreads (`dof_blades`).

**Test the exposure interval.** Render a moving feature, then a stationary control with identical framing. Compare both center and spread. At 32 pixels per frame, a centered half-frame exposure spanned about 16 pixels. Shifting the same shutter to start or end moved the center about eight pixels in opposite directions (`camera_shutter`). Check available motion on each side of an edit. Sample a point away from the pivot after the final key. In `motion_tail` that point drifted under rotation noise while the pivot stayed still.

If a light misses a traveling performer, first measure a planted foot against the floor and the beam against the torso. At 60% travel the two errors were each 0.4 per unit in `group_travel`. Matching light travel fixed the beam. The planted interval needed its own compensation.

## A lighting change hides the action

Take one reading inside the subject, one immediately across its contour and one in the background. Keep the exposure, view transform and camera fixed. Compare scene-linear values before inspecting the display image. Record which channels still carry signal.

- A small bright accent can move out of the intended area without changing a global histogram. Inspect a local crop and a thumbnail as well as percentiles (`value_distribution`). Holding the largest RGB component fixed through a hue change shifted a grayscale reading from 0.205 to 0.393 in `hsv_meter`.
- Put an unpainted control beside a colored surface under the same light. Compare per-channel ratios where the control has signal. With blue-only illumination neither card could reveal its red response (`illuminant`). Doubling the distance of a point source quartered one reading. Translating a Sun did not change it (`light_direction`).
- For two speakers, isolate each source. Look for a readable face on one and separation on the other's outer edge. Recombine and check each side of the cut (`crosslight`). When a shadow seems inconsistent, inventory direct receivers and blockers for each light separately, including camera-invisible blockers (`light_links`).
- Divide a shadow profile by an unobstructed exposure with the same light settings. Vary spot blend and emitter radius independently. One softened the beam boundary while the other also widened the cast edge in `shadow_blend`.
- Inspect the raw distance pass at the near edge, midpoint and far edge. The midpoint in `mist_curve` was 0.25, 0.50 or about 0.71 depending on falloff. At full mist the tested Screen and Add mixes yielded 0.92 and 1.40. Decide where contrast should remain before grading.
- For a slope color that changes after applying rotation, compare identical world positions and normals in the space the mask reads. In `up_mask`, Geometry Normal kept the measured color stable where the texture-coordinate normal changed it.

## The edit shows the wrong frame

Build a small table of output frame, owning strip, source scene, source time, camera and measured result. Include the frame before entry, both visible ends, the first frame after exit and every later use of the same source. Check the output in sequential order and after a backward seek.

1. **Locate the cut.** Compare the strip's source start with its trimmed visible start. In `scene_strip`, trimming six frames from a shifted strip exposed source frame 16 where frame 10 had appeared. Read source time explicitly when the scene and edit have different frame rates.
2. **Test speed separately.** Use a known changing source value. Extending an end handle can hold the last value. For a fourfold stretch check the intervening quarter steps and the clamped end. In `vse_speed`, the raw cache changed 30 of 40 samples in the tested configuration. Compare a clean evaluation on a copy and reopen both sequences before reporting a timing error.
3. **Find shared inputs.** A linked copy can have its own camera markers while retaining a shared animated world. In `linked_cuts`, 21 output frames visited 11 distinct source times. Changing only source frame 8 affected output frames 7, 11 and 20. Check all three uses and at least one unchanged neighbor.
4. **Report the boundary.** Identify the last stage with the expected frame and the first stage with the wrong one. A missing strip source, driver target or dependency prevents a matching playback comparison. Keep independent timing tests separate from that claim.

## Reproduce a check

The case names above belong to the source checkout. Run from the repository root with Blender 5.3 available. Use `--blender` with an explicit path when needed. Each case starts in a fresh offline background process with automatic scripts disabled. Some cases render temporary images or write test data to a temporary directory.

```sh
python tests/run_probes.py --details adjusted_neutral follower_range
python tests/run_probes.py --details panel_gap band_clearance refit_span
python tests/run_probes.py --details silhouette_gap path_aim linked_cuts
```

For earlier stages see [Scene review](scene-review.md) and [Motion review](motion-review.md). Report a measured example, the change made on a duplicate and the remaining limits of the comparison.
