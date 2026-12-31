# Find the first change in a Blender scene

Choose one visible defect and name a point where it occurs. Keep one nearby point that should stay unchanged. Note the frame, camera, delivery size, active view layer and unit scale. Use a disposable copy with the original dependencies checked. Change one input and return it to its initial value. If the control changes too, look for shared data, a change of space or a different evaluation time.

Measure at the earliest relevant stage. For a displaced hillside, compare the input height, evaluated surface, rendered depth, shadow and composite in that order. A shader preview can show a ridge before the geometry can represent it. A render can contain a shadow that a later mask removes.

The names in backticks below identify independent Blender 5.3 experiments. In a source checkout, try `python tests/run_probes.py --details height_steps height_order height_gain`. Use `--list` for the full set and `--blender` to specify the executable. Each script creates its own data offline. For an installed skill, follow the checks directly on a copy. The experiments ship in the source tree. Their numbers describe those setups.

## A facial edit looks right from just one view

Mark the two lid corners in front view. Check their depth and angle from above. For a closed lid that belongs to the face mesh, isolate the socket, soften the mask boundary and inspect the transform pivot before changing width. Watch how far the temple and cheek travel. Blend the outer corner back into the side of the head before sharpening the meeting line. Inspect the near and far lid in a three-quarter view. A separate eye needs its own clearance check.

Compare the silhouette and a section through the same landmarks. Record whether both meshes represent the same subdivision level. Only compare vertex indices with established correspondence, including edit history and ordered connectivity. A reordered grid in `sculpt_compare` gives 24 apparent moves out of 25 on a stationary surface. After a remesh, measure nearest surface distances in both directions in a common space. The old corners miss a raised center. Samples on the new surface find a 0.25 unit rise. These sampled maxima can miss changes between samples.

If a brush cuts into the flat middle of a stamp, read the numeric midpoint before adjusting strength. The 16-bit PNG in `gray_profile` gives roughly 0.50001 as Non-Color and 0.21404 when interpreted as sRGB. For discrete labels inspect a texel center and a boundary. `discrete_labels` shows intermediate codes with linear filtering. Use nearest sampling when those mixtures have no meaning. A painted reference may already contain mixed values.

For a changing neutral pose or a follower that stops early, see [expression controls](character-and-shot.md#a-feature-slips-during-an-expression).

## A fitted detail disappears or moves away

Check [the inner wall of a garment](character-and-shot.md#a-garment-passes-through-the-body) and [spacing along curved supports](character-and-shot.md#a-repeated-detail-drifts) on the evaluated mesh.

**A strip sinks into a curved surface.** Inspect the center and ends from a grazing angle. Compare the support and the outer skin along the same rays before and after smoothing. In `shell_seating` a band is buried at all 257 samples when both subdivision levels come after projection and thickness. Putting one level before projection and one after thickness exposes the entire sampled row. Quadrupling the thickness also exposes that row, with a much taller profile. Check thickness and edge clearance separately. A row of rays cannot rule out intersections elsewhere.

**A reflected part drifts.** In a front view, measure the current shoulder direction and rotate by the difference to the intended rest angle. Include both ends of each piece that shares the pivot. Inspect a matching point on the far side too. A Mirror modifier can follow a moving object origin or local axis. In `mirror_frame` applying rotation alone keeps the original pieces in place while their copies miss the intended plane of reflection. An explicit fixed mirror reference keeps both sides aligned. Applying location as well as rotation works for these unparented pieces around the world plane. Check parents, keys and rig bindings before changing any transform basis.

**A nail separates from a finger.** Mark the knuckle arc on the back and the web on the palm independently. Check lengths along the finger axes and the arch across the hand from the tips. Fit each lattice in Object Mode and align control rows to the bends. Check the modifier target on both the pad and the plate, then move the distal rows in Edit Mode. Verify the two tips move together and the neighbor stays still. In `cage_pair` a shared mesh edit moves both supports. Editing one cage changes just its pair. A plate assigned to the neighboring cage looks correct at rest and stays behind during the edit. Repeat after reversing and resetting the change. Check clearance through the bend as well as at the tip.

**A supposedly symmetric edit changes only one side.** Pick a reliable side and measure reflected pairs in local space. Check the center row separately. In `snap_pairs` the object is rotated, the mirror flag is on and one side is displaced by 0.003. Moving one corner by 0.07 leaves its mate behind. Snap to Symmetry at 0.0001 leaves the mismatch in place. At 0.012 it restores the pairs in this grid and both corners move together. Check the original half for drift. Choose a tolerance smaller than the distance to an unrelated candidate and preserve intentional asymmetry.

**A fitted panel catches a hidden surface.** Keep the garment out of its projection source. Inspect the evaluated result of combining the support pieces before adjusting offsets. In `proxy_union` two intersecting blocks make two closed shells after Realize Instances. An interior sample finds a buried wall just 0.05 units away. With Separate Children feeding Exact Union and Self Intersection enabled, the nearest surface is an outer edge about 0.602 units away. The combined volume falls from 16 to 13.696 because the overlap counts once. Directly connecting the whole collection to Union with Separate Children off yields zero mesh faces in this Blender 5.3.0 test. Verify a nonempty mesh and probe several points near real joints.

**A copied cuff is too wide or changes the garment color.** Hide two complete face rows and select the linked area between them. Check Reveal Hidden's Select option before duplicating. In `band_selection` the center has 24 faces. Selecting the two revealed rows doubles that count. Duplicate and separate the intended region, then compare the source face count and position of every original point. Check the material user count before changing color. The new mesh still shares its material until given a separate copy.

**The heel floats even though the control points line up.** Check which axis and pivot define the plane. Flattening in global Z places the selection at the pivot height. Measure the lowest world point on each evaluated contact patch at the intended subdivision level. In `contact_plane`, two box bases at zero rise to about 0.040 and 0.120 after two Catmull-Clark levels. Moving the two independent blocks by their measured offsets restores contact. For a connected sole, adjust the local support loops and remeasure both patches together. Inspect the side profile and contact area as well as the minimum height.

## A gesture pops or a held object rolls

- **The toe slips during a turn.** Put a marker at the actual pivot. Track the ankle relative to it. In `toe_pivot` the supported turn needs ankle travel. A straight chord between two correct ankle positions misses contact in the middle. In `contact_slope`, inspect the last three gaps at the toe, the control and the preceding handles. Pitch changes toe speed even with uniform control travel. Near full extension, compare joint spacing in 3D and on screen. `knee_profile` reduces the largest world step while increasing the largest projected step.
- **The accent lasts too long.** Follow each changed channel until its next value. `accent_exposure` holds a vertical offset through several horizontal keys. Key types help mark intent. For uneven timing, preview the effect on one channel and re-evaluate after keying. At one fifth of the interval in `breakdown` a halfway mix lands at 7 and relaxing fully to the line lands at 4.
- **A local correction leaks.** Measure a span on either side of the edit. Automatic smoothing can recalculate tangents through unchanged neighbor values. In `pose_guards` preserving both boundary tangents protects the outside. When a quaternion changes sign, evaluate the turn between keys. In `quat_branch` flipping and keying one orientation moves the long turn into the next interval. Follow the repair to the end of the run.
- **A hand jumps during a switch.** Save the evaluated pose in world space. Express it in the incoming space using the actual armature, parent, inverse and constraint stack. Verify with multiple non-collinear markers. `visual_rebase` uses rigid targets and identity constraint inverses. `parent_handover` compares the influence and offset between two matching positions. `grip_release` finds over 0.3 units of tip drift with a stationary wrist. For an instantaneous switch, try matched steps on both channels. For a gradual transfer, solve and sample the intermediate grip.
- **A rotating shape loses volume.** Check the relative key, its mask and the weights of all active keys. `shape_chord` shows an interpolated point inside the intended arc. Add an intermediate shape or use an articulated control, then measure clearance.

For repeating motion and export, see [Motion review](motion-review.md).

## The subject changes size or direction

1. Confirm the marker is in the evaluated layer. `active_track` tests exclusion and restoration. Drawing in front cannot restore an excluded target.
2. Project the same world samples with the initial, middle and final camera held fixed in turn. In `reference_view` all three projections rise while the moving shot shows a drop. If the shake misses a retimed beat, check keys, modifier limits and phase separately. `aim_noise` matches the shifted beat after moving the limits and the Noise Offset along with the keys.
3. For a frontal span at constant orientation and sensor fit, keep focal length divided by camera-axis depth constant. `dolly_span` changes subject depth during a dolly. Check the background separately. In `eye_pivot` scaling geometry about the perspective camera center preserves the first projection but quadruples foreground parallax after a quarter-scale reduction.
4. Test near and far clipping near the edge of the frame. `clip_depth` distinguishes forward depth from ray length. For a round outline, project a segment midpoint and the intended arc midpoint at delivery size. `projected_outline` compares their pixel gap across lens, distance and resolution changes. Use the closest relevant view and check silhouettes in motion.

## Relief appears flat, terraced or displaced

**Start with the signal.** Record min, midpoint and max before the texture enters the graph. In `height_steps` an 8-bit shallow ramp has only 64 heights in a 257-sample row. Inspect the target type before baking. Saving a clipped byte bake as EXR cannot recover the negative and above-one values preserved by the float target in `emit_height`.

**Test the support.** Shoot a ray through the crest and one through a flat region. With the same final face count, `height_order` loses a narrow ridge when displacement runs before the mesh has a sample there. Use the evaluated modifier mesh for modifier changes. For render displacement use a rendered position or depth pass. Compare a fixed grid with adaptive subdivision in the delivery camera. Check the outline and shadow too.

**Predict the offset.** For unmasked displacement along a fixed axis, compare `scale × (height − midlevel)` with the measured shift. Multiplying height by ten before subtracting 0.5 moves neutral gray to 4.5 at unit scale. Multiplying the final offset by ten keeps neutral gray at zero in `height_gain`. With varying normals or weights, changing the midpoint can also change the profile. Measure the shoulders and apex in `relief_neutral`.

- To mix two heights, write down the branch weights, the order of operations and where neutral is subtracted. `relief_mix` compares the weighted result with an average. `overlay_height` shows what happens at midgray and above one when choosing Overlay or Screen. Inspect the actual numbers before treating a blend factor as a height percentage.
- Check whether a slope used to displace the mesh exists at the time the mask is evaluated. `slope_stage` shows different final shading masks on two slopes receiving the same displacement. Try establishing the large slopes upstream. Test the mask before and after the change.
- For a tilted patch, inspect the geometric orientation, the shader normal and the UV basis separately. In `shader_space` a 45 degree surface gives different Z readings from world, object and perturbed directions. `normal_height` changes illumination without moving the surface in bump-only mode. Check the normal path as well as physical displacement.
- Inspect a flat strip with a known ramp. In `scalar_map` a gray signal in an object-space normal color produces two directions on the test card. Feeding it to Bump Height uses its spatial changes. In `bump_distance` zero Distance cancels the effect even at high Strength. Check a grazing light and the unlit vector output.
- Trace the socket type across each link. `vector_ramp` compares the implicit vector average with an explicit axis. `mask_route` checks vector addition before component separation and the direction of the final mix with two distinct colors.

## The scatter drifts, tips or grows too dense

Draw a small test region across two faces of unequal area. Record roots per face, roots per unit area and the transforms of both source and reader.

- In `gn_area` an Object Info input with As Instance off reads 256 points in Original space. Scaling the source by two and three gives 1,536 in Relative space with the reader unchanged. Scaling the reader too restores 256. In the legacy particle setup, `scatter_area` compares random placement and area weighting. Equal face counts can produce very different densities.
- Track the contact end of a distinct asymmetric instance. `scatter_basis` tests a source tilt and axis options on a slope. Define the source up axis before interpreting menu labels. In `card_tracking` compare each card normal against its own direction to the camera. Rotating all instances together can leave the outer ones oblique.
- Move the emitter through one known offset. Compare root and surface displacement before and after the particle modifier in `scatter_order`. For branches, verify the armature target, influence region and stack order. `crown_binding` moves one group of roots while keeping another still. A visibly bending branch alone cannot confirm root motion.
- When bending many pieces with one cage, evaluate a seam point and a moving tip. In `seam_cage` interpolation moves the first row even with stationary end controls. A zero-weight boundary protects it. In `cage_motion` identical linear input travels along three different curved paths through a shared lattice.
- Before converting paint data, create and activate a separate destination. `weight_paint` compares float and byte storage. In `live_weight` a painted copy stays fixed after editing the source group. Probe a known nonzero region to catch a missing attribute. For color variation, measure both sides of the mask on several users at two frames. `tint_gate` checks whether the protected part stays neutral.
- Before culling, compare shadows and reflections with and without the candidate. `culling_shadows` places every bounding corner outside the frame and still changes a visible shadow. Test camera-ray visibility separately from disabling render evaluation.

## Water reads as a sheet or loses its crests

Check whether Ocean generates a domain or displaces the existing surface. Compare bounds, point counts and two time values. `wave_domain` separates changing the scene frame from changing Ocean Time. With the seed held fixed, inspect lateral travel, vertical height and successive height differences along both axes. In `wave_axes` chop moves points sideways, filtering short waves reduces local curvature and turning aligned wind swaps the dominant slope.

For a bake, read a complete frame in linear float data. Compare the signed displacement at a known vertex with the live mesh relative to the flat grid. Check tile edges and a later time. In `ocean_bake` this Blender Ocean cache maps red, blue and green to local X, Y and Z respectively. Compare all three axes before applying that mapping to another exporter. Keep foam independent. Inspect its exact name, domain and range on the evaluated mesh before raising gain. `foam_attribute` distinguishes a name mismatch from low intensity.

For crossfades, measure troughs through every mix. `signed_waves` checks the floor and the effect of clamping a signed field. When reflection coverage looks wrong, preview the scalar Fresnel output at several known angles. `angular_mask` reaches one at 20 degrees for the test input 0.333, compared with about 0.021 at 1.333. The scalar mask alone does not predict the finished water color.

## Fog changes when the camera moves

- Fix the depth endpoints for the shot. `depth_range` holds the middle surface at depth 5 while the far surface moves from 8 to 14. Per-frame normalization halves the middle value. A fixed 2 to 14 range keeps it at 0.25. Test foreground crossings, empty pixels and the farthest frame.
- Compare a single layer of atmosphere with the combined result. `fog_overlap` shows two half-transmitting layers passing a quarter of the light. Check for repeated coverage in the composite. In `weather_masks` partial inversion leaves an edge floor. Feed near and far from the same base mask if they need independent controls.
- For drifting clouds sample the fine field and the broad falloff separately. Translate the card and camera together in `cloud_motion`. A world field slides through a local outline. In `falloff_scale` applying object scale changes a local gradient. Restore the coordinate mapping when the falloff must stay put.
- Flip the light across a neutral slab before changing anisotropy. In `volume_direction` the brighter sign reverses when the light reverses. For an emitting medium, compare two depths and two angles. `emissive_path` separates longer travel through the medium from higher emission strength.
- A surrounding volume boundary can affect a terrain occlusion mask even with zero density. In `ao_bounds` try a shorter distance and a local-only query independently. Check that a nearby external rock still contributes if it should.

## The final image differs from the passes

Read linear values before the display transform. Save a background pixel, a partially covered edge and an opaque center. Reopen the files and inspect the same points after each operation.

| Symptom | Isolation check |
| --- | --- |
| Dark edge on transparency | For premultiplied foreground over opaque background at full factor, predict `foreground RGB + (1 − alpha) × background RGB`. Check file interpretation with `alpha_over`. In `alpha_factor` reusing alpha as Factor changes 25 percent coverage to about 6 percent. Converting again darkens the foreground further. |
| Mask has no falloff | Compare RGB with the alpha socket. `vignette_channel` uses black RGB with varying opacity. Inverting color cannot recover that variation. |
| Glow vanishes | Verify raw RGB even at alpha zero. `light_alpha` separates a stored signal from how the viewer and the blend treat it. Check file channels before flattening. |
| Reflections or illumination vanish | In `layer_reflection` compare indirect-only, holdout and exclusion using an object behind the foreground and another visible in a mirror. In `world_alpha` transparent film clears background alpha while the world still lights the subject. |
| A background plate gets bright twice | In `card_relight` vary world strength while sampling a flat portion of the plate. Check for both emission and a lit base response. |
| Overlapping cards go black | Count clear surfaces along the failing ray. Compare transparent bounce limits with the count in `transparent_stack`. This case uses Transparent BSDF sheets. Refracting glass needs its own test. |
| A sequence holds or starts late | Use distinct colors for the first two frames and the last frame. Check source mode, start, offset, duration and cycling at the boundary. `frame_mode` tests a shader. In the zero-based compositor sequence `comp_start`, timeline frame 46 reads file 45 with start 1 and offset −1. |
| A render produces unexpected files | Render two frames into an empty directory. In `layer_files` inspect every path, channel and layer identifier. The single-layer toggle alone did not isolate animation output in this setup. |

## Report the finding

State the frame, point, coordinate space and units. Include the baseline, the one changed input, the new value and the restored control. Distinguish a direct scene measurement from an inference based on a generated case. If a required source, cache sequence or add-on version is missing, identify the affected comparison and leave it open. A single embedded volume can establish one state. It cannot demonstrate motion across a missing sequence.
