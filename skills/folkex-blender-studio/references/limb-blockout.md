# Limb blockout and symmetry

Use this when a four-legged character looks balanced in profile but the feet, shoulders or limb widths disagree from other angles. In a study, use the available views. Mark missing views as unknown. The controls were observed in Blender 3.6.2. The linked manual pages explain the concepts in later versions. Verify the actual version and keymap before production.

## Read the chain in three views

1. **Match the pose.** Mark the ground, front, back and near side. A second photo can reveal a landmark under a shorter coat. If it faces the other way, identify the corresponding limb before borrowing its slope. A walking foreleg and a planted foreleg can have different angles even on the same animal.
2. **Check the support.** Trace the back through the waist, pelvis and top of the thigh. If a wedge projects above an already convincing thigh, compare the rear slope of the pelvis before enlarging the leg. In front, check how the shoulder plate wraps around the chest, then follow the upper arm toward the elbow. Inspect the gaps from below.
3. **Check the stance.** Profile gives reach and joint bends. A top view reveals sideways displacement that profile hides. End and oblique views separate the near and far feet. Count shoulder plates, upper and lower segments, short distal pieces and paw blocks independently. For a symmetrical four-paw stance, two front wrists and two hind feet can still conceal one missing front paw.
4. **Hold the support plane.** A copy of a front paw block translated only along the body on level ground preserves its starting height. If it appears detached at the rear, compare the hock height and the length of the segment below it. Check the other view before lengthening anything. A raised paw, sloping ground or an intentional stagger changes the target.
5. **Compare spans within the same projection.** Mark the torso interval between leg attachments, the shoulder blade and the upper foreleg. Use a visible short distal segment as a rough yardstick only if its endpoints are clear. Compare the difference between spans on the image and on the matching model view. A large gap can reflect an undersized shoulder. Recheck the upper foreleg after correcting the shoulder. Record the endpoints and uncertainty with the [reference analysis](reference-analysis.md).

When a whole hindquarter is too large, check which parts moved together. Scaling the pelvis and thighs around a 3D Cursor placed at the waist can hold that attachment fixed. Scaling each around its own origin allows gaps to change. Record the pivot, selected pieces and settled outline. A transient scale factor does not describe an anatomical proportion.

## Diagnose the operation from its result

| Visible symptom | Evidence to inspect | Likely consequence |
| --- | --- | --- |
| A reflected thigh sits beside its source | Local axes, object origin, Mirror Object field and body center plane | A live [Mirror modifier](https://docs.blender.org/manual/en/4.5/modeling/modifiers/generate/mirror.html) uses the object's frame unless another frame is specified. |
| Location becomes zero and scale is unchanged | Object Mode transform menu, source position, evaluated bounds and modifier stack | Applying Location on a simple unparented mesh can relocate its origin. A live reflection can shift while the source stays put. |
| A stretched primitive has unequal scale values | Compare all three Scale fields, location and dimensions before and after [Apply Scale](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/apply.html) | A plain mesh can keep its size while scale returns to one. An oval brush outline on a curved surface alone cannot diagnose scale. |
| A segment tilts while rotation fields remain zero | Check Sculpt Rotate, its pivot and affected vertices, then verify the active mode | Moving vertices can bend a silhouette without object rotation. A posing control or joint is still unverified. |
| Both sides remain after a modifier disappears | Identify the same object, the Apply command and the empty stack | The reflected geometry can now be part of the mesh. Check future stroke symmetry independently. |
| A tip disappears instead of gaining a partner | Inspect local coordinates on each side of the plane and the direction of [Symmetrize](https://docs.blender.org/manual/en/4.4/sculpt_paint/sculpting/tool_settings/symmetry.html) | Copying from an empty half can replace the only existing tip. Restore the prior state and identify the populated source first. |
| Two tips start identical and diverge | Check Mirror X in Sculpt Mode on the active part when the stroke began | Symmetrize copies once. The brush setting affects subsequent strokes. Enabling it later cannot reconstruct a missing paw. |

**Plane check.** Along one axis in a common frame, a fixed source at x reflects across a plane at p to 2p − x. Moving that plane by one unit moves the reflected point by two. For example, x = 3 and p = 2 gives a copy at 1. A centered plane at 0 gives a copy at −3. Diagnose the plane before compensating with a wider pelvis.

Apply Location can align the X plane in a simple, axis-aligned, unparented and unrigged blockout centered on world X = 0 with no separate Mirror Object. It also resets the other location components. For offsets, shared data, parents, constraints, rigs or animation, trace the intended reference frame and dependencies first. Avoid blanket transform changes.

## Recover a body that doubles after scaling

A whole second animal appearing after Symmetrize can be a coordinate problem. First verify the object count. If one mesh contains both silhouettes, inspect where its center plane passes through the original figure. In a recording, find the last good state and the first divergent operation. For authorized edits, recover the original before any further symmetry operation.

1. **Separate contact from centering.** A point on the bottom of one paw can define floor height. Moving the origin to that point and setting its Z location to zero can seat that point in a simple unparented setup. It leaves a lateral offset at the origin. Inspect every intended contact from a low view. Recheck the center plane from above.
2. **Predict the drift.** In one coordinate frame, a point x scaled by s around p moves to p + s(x − p). If the original center is zero, a paw at 0.40 m and a uniform half-scale move the center to 0.20 m. A new half-width of 0.10 m leaves even the near edge on the positive side. A reflection across world X = 0 would copy the whole body. Calculate this only when the displayed pivot is the actual scaling pivot.
3. **Read the fields and the silhouette together.** After Apply Location an unparented object's X field can read zero while every vertex remains on one side of world X = 0. A side view along X hides that displacement. In an orthographic top view compare the shoulder pair midpoint, the pelvic midpoint and the intended plane. A translation along Y cannot correct an X error.
4. **Identify the intended frame.** For a centered, unbound, axis-aligned blockout, the recorded repair finds a reliable midline vertex, uses Cursor to Selected, then Origin to 3D Cursor. Editing Location X to zero translates that landmark onto the plane. Applying Location afterward changes the reference frame. Check the other axes and the paw heights again. Avoid this recipe on a rig or an intentionally offset character. A bent tail, accessory or asymmetric marking can make a bounding box midpoint unreliable.
5. **Check the repair.** Look for a single torso, a single head and the intended number of appendages in top and end views. A correct lateral center still leaves the direction of Symmetrize, intentional asymmetry and future stroke mirroring as separate decisions.

## Read a neutral stance

Check the leg line in the end view and paw heading from above or below. A slight change in toe direction can coexist with a severe inward bend above the paw. Follow the chain from thigh to stifle to hock to planted foot. If a speaker says knee, verify which junction actually moves. Compare the gap between legs before and after repeating a one-sided correction. Inspect the stance again at the intended viewing size.

For several pieces moving together, read all the auto-masking checks. Topology, Face Sets and Face Sets Boundary can be active simultaneously. Turning off one can leave the others in force. A pie menu just before a click shows the old state. Look for the next opening and check whether the same neighboring landmark stayed put. The colored overlay can survive all of these changes.

## Inspect a joined blockout

- **Before Join**, inventory every required copy in each part's stack. [Join](https://docs.blender.org/manual/en/5.2/scene_layout/object/editing/join.html) retains the active object and does not apply the other objects' modifiers. Preserve an editable source before committing a reflection to the mesh. Check both shoulders from above immediately afterward.
- **After Join**, one entry in the Outliner can still contain many overlapping, disconnected islands. [Topology auto-masking](https://docs.blender.org/manual/en/5.4/sculpt_paint/sculpting/controls.html) restricts the stroke by connectivity. To assess isolation, follow the intended segment and an adjacent landmark inside the same brush circle. Inspect the active brush, symmetry and masks again if both move.
- **When reading colors**, [By Loose Parts](https://docs.blender.org/manual/en/latest/sculpt_paint/sculpting/editing/face_sets.html) assigns a Face Set per disconnected part. By Face Set Boundaries uses existing regions. On a simple assembly the results can look similar. Record the narrated method, the last visible menu item and the result separately if they disagree. Colors alone establish neither the command nor protected geometry.
- **Before rebuilding one side**, identify the scope. On a joined body a single missing paw can prompt a full half-body replacement. Compare the far shoulder, flank and hind leg as well as the paw afterward. Protect deliberately unequal ears, scars, pose and inherited traits. Preserve the approved asymmetric source before any such correction.
- **Before remeshing**, compare local thickness to voxel size in matching units. A width of 0.6 at a spacing of 0.1 spans about six voxel widths. A tapered tip can span far fewer. This ratio estimates sampling risk. It cannot predict an exact vertex count. Inspect narrow tips and deliberate air gaps again after any rebuild. Recheck island isolation if connectivity changed.

A successful blockout establishes the distribution of masses for this pose. Look for separate evidence of skin continuity, joint deformation, planted contact over time and [rig behavior](rigging.md).
