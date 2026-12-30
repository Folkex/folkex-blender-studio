# Find where motion changes

Start with one visible symptom, such as a planted toe sliding on the first stride after a cut. Pick a point you can find again on both versions. Record its name or indices, parent space, the intended contact interval, scene rate and playback range. Save the source and work on a copy. Before comparing supplied scenes, verify the original dependencies and versions as described in [Study](study.md).

## Follow one marker through a change

1. Declare what should stay fixed. A toe on a moving platform should stay fixed in platform space. A head turn can be deliberate even when the eyes should stay on target.
2. Capture the source at the start, middle and end of the interval, the neighboring frames and samples inside each fast change. In Blender, set the frame and subframe before reading the evaluated object. A pose bone matrix is in armature space. Transform a bone-local point by the evaluated pose matrix and the evaluated armature world matrix, in that order. For contact with skin, measure the evaluated surface too.
3. Change one thing in the copy. Compare the same phases before and after, including any frame remapping. Check the keyed values, evaluated bones, deformed surface and projected image in turn. Start the repair at the first stage that diverges.
4. Record the largest error and its time, the sampling interval, the units and a tolerance tied to the shot or game. Refine around a narrow peak. Review the actual delivery frames at speed. A finite set of samples can miss a short event.

The names in code below select small experiments in the source repository. Their measurements use generated fixtures in Blender 5.3. Treat the numbers as examples under the stated conditions.

## Feet slide or a hand clips the body

For a traveling walk, label the contact, loading, passing and release poses. Choose separate heel and toe markers. During each support interval, transform the active marker into the support object's space. Compare it to its first planted position. For an in-place walk, include the intended carrier motion before judging drift.

- **Slide between correct endpoints** · A pad moves backward 0.5 units over eight intervals at 24 fps. A carrier moving at 1.5 units per second cancels a linear retreat. With easing, both ends still agree but the pad can drift in the middle (`planted`). The second experiment tracks both heel and toe as the foot rolls on a turning platform. Plot displacement at each sample and adjust the spacing during support.
- **Roll onto a different edge** · Preserve the active edge while rotating. Raising the center can correct depth and leave lateral slip. Tracking the lowest vertex by index alone can report a jump when support changes. Check both candidates across the handoff (`support_change`). For combined pitch and bank, inspect the supporting corner, free corners, pivot order and signs on both sides (`edge_contact`).
- **Wheel slides and then catches up** · On a plane at constant radius, compare signed travel with radius times the unwrapped angle in radians, using one consistent forward sign. Sum the absolute residuals per step. In `roll_distance` the signed errors canceled while absolute error reached 0.5625 units.
- **A fingertip disappears** · Check elbow, wrist and finger arcs from the shot and a second view. Inspect the actual thumb and thigh surfaces near both passes. For a rigid prop, sample the edge interior against the faces. A radius or endpoint test can miss a crossing on a beveled or faceted form (`facets`). Check projection direction, face rejection, distance limit and the offset convention. On a 45-degree incline, an axial gap of 0.2 gives only about 0.1414 along the normal (`surface_ray`).

Compare opposite limbs after the intended phase shift in a shared space. Inspect the endpoint and the intermediate joints. A missed hinge can leave the first two markers aligned and change the final reach (`paired_link`). Compare half-cycle extrema and intermediate paths separately. Preserve intentional asymmetry.

## A held pose floats or a loop catches

- **Read the pose in the camera** · Draw from the point of support through the pelvis and chest toward the leading endpoint. Keep a thumbnail of the first version. Try a second with a clearer line of effort and check the head, free hand and fingers for agreement. Watch the poses leading into and out of it. For a static load, include the prop when projecting a rough mass estimate onto the support polygon. A torso control alone can be misleading. A nearly straight row of contacts needs a separate stability check (`stance`). This estimate excludes acceleration.
- **Find the drift** · Equal heights at two keys can hide an excursion caused by handles. A flat local track can inherit parent motion. Isolate each cause in a copy (`hold`). For a moved take, inspect parent rotation, scale, parent inverse and delta transforms before editing its keys (`placement`).
- **Check timing** · Count intervals between keys and compare successive displacements (`spacing`). A retimed peak at 5.5 reached 6 units while the integer frames reached only 4 (`subframe`). Inspect modifier order and the phase of stepped sampling if a peak vanishes (`stack`).
- **Check the repeat** · When frame 18 repeats frame 0, deliver 0 through 17 for one in-place cycle. Keep 18 for inspection. Compare position at 0 and 18, then incoming and outgoing displacement divided by the same short interval, for example one eighth of a frame. Remove planned travel in a shared frame of reference. A reversal can close in position and jump in velocity (`cycle_seam`). Preserve deliberate holds and impacts.
- **Check the edit** · Copy the action before trimming. Automatic tangents can change after deleting neighboring keys. Preserve handle positions and make them free on the copy when exact interpolation matters. Check the interior in both playback directions (`cut`).
- **Check the bake** · Measure at the source phases and again between baked keys. A one-unit link met its target at every key but dipped by 0.012 units between keys. With sixteen intervals instead of four the worst sampled dip fell to about 0.00118 (`bake_contact`). Choose a rate by the contact tolerance. Verify the resulting interpolation after export.

## A turn flips or the aim drifts

Check a point away from the rotation axis and a second axis across the joint. Matching endpoints can conceal roll differences after successive bends (`roll_parity`). Test the resting pose, an ordinary pose and both sides of a limiting angle.

- Establish the intended winding. A 60-degree turn and a reverse 300-degree turn can end alike. Add intermediate orientations to specify the path (`turn_path`). Sample densely enough for the expected angular speed. Three turns over four intervals looked like one reverse turn at integer frames (`turn_cadence`).
- Compose a complete rotational offset in the intended space. Adding a constant to one quaternion component changed the apparent correction from about 10 to 31 degrees in a test aiming for 24 (`component_shift`). Preserve sign continuity and inspect interpolated orientations too.
- Test intermediate influence around a half turn. A half-weight receiver jumped almost 180 degrees as a full-weight receiver moved 0.2 degree (`partial_turn`). In a simple shared-axis replacement stack the second influence reduces the share left from the first. With influences 0.6 then 0.3, the first share is approximately 0.42 (`two_inputs`). Validate the evaluated directions for the actual rotation modes.
- For gaze, inspect the point being aimed at before changing the eye rotation. Blending two equal-distance targets at right angles by 70 percent produced a turn of about 66.8 degrees. Test the target distance for collapse and evaluate any manual correction separately (`target_blend`).

## Rig changes alter the result

| Symptom | How to isolate it | Experiment |
| --- | --- | --- |
| A panel moves the other actor | Resolve the active instance, nested collection visibility and solo state. Exercise each property twice, restore it and check its neighbor. | `panel_routes`, `route_names` |
| A pose weakens after binding | List enabled deform memberships separately from masks. Compare displacement on a single test point. An isolated 0.2 weight can carry a full translation. | `active_weights` |
| Transferred weights have a hard edge | Compare closest point and interpolated face mappings at known positions. Inspect open edges, donor transforms and live updates before applying on a copy. | `transfer` |
| A corrective changes the neutral pose | Measure the idle child against its parent. If the transforms agree, take the initial share from that parent and check idle and active states under twist. | `idle_corrective` |
| Reducing influences changes a bend | Compare deformed points under relative rotation. Both weight lists can sum to one and produce different positions. | `four_limit` |
| A shape key survives a join but stops responding | Check the active object, mask and driver on a copy. Test manual value and driven response independently. | `join_keys` |
| GLB motion looks right but the rig differs | Inspect the exported joint roots and reimport. Compare surface points on a bend and between joints. Verify extraction in the actual runtime separately. | `root_motion`, `bendy_export` |

## A shot changes after assembly

1. Reopen a saved copy and identify the source action, assigned slot, user count, material slot owner and local overrides. Confirm which linked changes propagate and which local edits survive (`ownership`, `libraries`).
2. Check strip time, blending, extrapolation, repeat and shared action users. Sample before, inside and after the strip (`nla`). For a path, compare the curve clock and offset to fixed progress. With a varying clock rate, subtracting four from the clock can give a different position from sampling four frames earlier (`path_rate`).
3. Compare framing at a fixed camera position before changing the viewpoint. Matching the foreground size by moving the camera can change relative scale (`framing`). Check clipping and occlusion separately. Use rays from the optical center for perspective and parallel rays through image positions for orthographic views (`sightline`). Check transparency, instances and final pixels in the render.
4. In the Sequencer, a strip's right boundary is exclusive. Set the final included delivery frame accordingly. Check the overlap, blend mode and opacity across it, then actual frame contents, file paths and sound (`strip_edges`). The experiment checks timing and properties only.

## Inspect a moving attachment

For a handoff, track the wrist, a point along the handle and a third point off its axis. Compare their positions just before the switch, at the switch and at fractions in between. A wrist can hold its position through an unintended roll. Check both the reference change and the local compensation. See [Scene review](scene-review.md#a-gesture-pops-or-a-held-object-rolls) for the stepped and interpolated cases.

## Reproduce a measurement

From a source checkout with Python and Blender available, run the following in the repository root. The experiments live in the repository, outside the three install archives. Each starts an offline factory session with automatic scripts disabled and creates its own inputs.

```sh
python tests/run_motion.py --list
python tests/run_motion.py --details planted cycle_seam bake_contact
python tests/run_motion.py --blender "/path/to/blender"
```

The last command runs the full set. For further checks see [Movement](movement.md), [Rigging](rigging.md) and [Creature shots](creature-shots.md).
