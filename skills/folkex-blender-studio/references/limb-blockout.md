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

## Check a narrower stance

In a frontal view, compare three widths separately. Mark the gap between the feet, the gap between the upper forelegs and the outside of the shoulders. A forward-facing head can sit on a turned torso. Check the chest axis, overlap of the hind feet and relative size of the forepaws before treating a photograph as frontal. A patch of snow can obscure the actual support plane.

For a fixed view, measure both paw silhouettes at the same height on the toe blocks. Record the left edge, right edge and midpoint for each. If the visible gap drops from 50 to 30 pixels while both paw widths stay constant and their common midpoint stays still, each paw has moved about 10 pixels inward in projection. Check the next few rows too. A highlight, a rotating paw or a change of camera can shift an edge. If only the bright region is measurable, label it as such.

### Trace a step below the shoulder

In a recording of a masked adjustment, keep the following states separate. The shortcuts here refer to the observed Blender 3.6 keymap.

1. **Scope of the mask.** A toolbar group labeled Box Mask can open to Lasso Mask. Inspect the selected tool after the menu closes. The apparent straight edge from the pointer to the start can move until the lasso closes. Check the whole toe, opposite leg and belly after release. Read Front Faces Only, then look from the front to see which surfaces were reached.
2. **Direction of the mask.** The dark region is protected. After Ctrl+I, both target legs should be exposed and the trunk protected for this correction. Inspect the rear legs through the gap.
3. **Mask filter.** Smooth Mask spreads the transition in protection. Check the selected filter before interpreting Shift+R as a repeat. The repeat count describes the input history. Compare the shaded band against the intended width of the bend. A soft band can still produce a step after a large displacement.
4. **Movement.** For [Move in All Vertices mode](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tools/transforms.html), follow the exposed geometry, symmetry plane and axis handle. A gizmo near the face can move both feet while the dark head stays still. Compare the settled frame to the initial frame. If undo precedes another attempt, record the new displacement separately.
5. **Surface correction.** After clearing the mask with Alt+M, inspect under the chest and then behind each upper leg. Verify the active sculpt brush and Shift strokes before crediting a change to smoothing. A bright spike can disappear underneath while a ridge is still visible in three-quarter view. Recheck shoulder width, the narrowest gap and toe direction afterward.

A persistent line calls for an inspection of the surface. Check whether the line moves with the lighting, breaks the silhouette or follows the edge of the former mask. To establish a hole, look for an open boundary in the editable mesh. Keep the cause unresolved if the only evidence is shaded footage. If a second attempt changes both filter strength and travel distance, neither can be credited alone.

## Distinguish the raised digit from the wrist

Count the forms separately. A unified paw block hides the toe count. A footprint shows the contacts that registered. A raised digit can be absent from the print even when it is part of the foot.

- **Inner digit.** The gray wolf has five front digits including a reduced first digit. Compare the [California wildlife account](https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=135027&inline=#page=7) with [Washington's four-toed track description](https://wdfw.wa.gov/species-habitats/at-risk/species-recovery/gray-wolf/identification). A front dewclaw also occurs normally in domestic dogs across sizes. It cannot identify a wolf on its own. See the [University of Minnesota veterinary anatomy note](https://vanat.ahc.umn.edu/vetAnomal/sysMS/MS18.html) and [Working Dog Structure](https://pmc.ncbi.nlm.nih.gov/articles/PMC7606876/).
- **Rear of the foreleg.** Check the carpal region in profile. The carpal pad lies above the main paw pad. A small ledge here may describe the wrist contour. A featureless mesh alone cannot distinguish a soft pad from the underlying bony landmark. Compare the forelimb and hind limb in [Washington State University's diagram](https://askdruniverse.wsu.edu/2025/09/04/dogs-pads-feet/).

For a late addition, establish leg direction first. Compare the attachment height and protrusion in two views while the small piece still has its own outline. In wireframe check whether its base actually enters the leg. Confirm the active object at Join and the first surface change after remeshing. Look for a jagged lower fringe, a blocked gap or a missing tip. If only one side was modeled, compare both inside margins after Symmetrize, with the source direction recorded. Mirrored brush strokes alone do not demonstrate that the other piece was created.

### Check a digit sculpted directly on the foreleg

Follow the same leg from behind to the inner side. Keep the earlier rounded wrist projection in frame while looking for a second feature farther down the shaft. In a close side view a triangle may appear to float. Step back through the turn until its base and the leg it belongs to are both visible. Check the other leg independently. A matching pair should face into the space between the legs.

Read the new digit in three parts. A long, low ridge blends into the shaft. A rounded end gives the digit volume. A much shorter taper can suggest the claw. Trace each through the turn. Compare the top of the ridge before and after blending Clay Strips, and the width of the tip before and after Grab. A narrow dark hook with fine lines radiating from its base deserves a close view of the mesh. The shaded point alone cannot establish a separate claw, an open gap or a movable joint.

## Trace the hind leg under a coat

Confirm the limb before copying a label. Follow the leg up to the pelvis or the shoulder when the view crops out the trunk. Between the hock and the hind toes lies the metatarsus. The metacarpus lies between the wrist and the front toes. See the [University of Missouri canine side view](https://extension.missouri.edu/media/wysiwyg/Extensiondata/Pro/4h/Docs/Projects/PlantsAnimals/Dogs/skill-a-thon-dog-parts-id.pdf#page=4).

1. **Locate two turns.** In a side or oblique reference, trace the slope from the forward high point of the pelvis toward the rear hollow near the tail attachment. Mark the thigh as masses between and below them. Check the unmarked photo again. Cross contours drawn over fur suggest volume but cannot determine the depth of a groove.
2. **Follow the light around the leg.** Track a stripe toward the hock through a small orbit. Check for a ridge on one side, a trough on the other and a corresponding turn in silhouette. If only the highlight travels, leave the surface depth open. A pointed turn at the hock and a gradual transition across the upper thigh can coexist.
3. **Check what survives.** Compare the first sharp stroke with the surface after smoothing. A narrow line crossing a paw block can suggest a toe boundary while all toes still share one mass. Verify separate tips and the underside before counting them.
4. **Budget detail by evidence.** Retain the bends that affect the outline and the volume beneath the coat. Record small fur-covered channels as uncertain until a matching groom and view exist. When only the bare sculpt is shown, report what to check later, including whether the leg gap closes under fur or the ridge disappears in motion.

### Match each photo to a specific question

Use a standing side view to judge the long contour of the shin. A second photo may show the inside of the far leg through the gap, even when grass hides both feet. A backlit foot on bare ground can complete the leading outline. Mark the slope of the ground and the side of the paw visible in each. Keep the loaded stance as the basis for proportions. A lifted foot can clarify a hidden edge while giving a poor estimate of the loaded angle.

Use a clear prominence such as the point of the hock as a local reference. Locate the knee and the paw relative to it, then trace the volumes between those points. At the knee compare where the thigh rounds off with where the shin begins to taper. A small change in plane between the two can explain a bend that looks mechanical when drawn as a sharp corner. Check that the change survives a short turn before emphasizing it. The surface marks alone cannot locate a rig pivot or a muscle attachment.

When the legs overlap during a turn, follow the tail root and the two hocks through the intermediate frames. If a ridge disappears behind a nearer limb and returns, compare the same side before and after the occlusion. A switch of the nearest leg can reverse the apparent direction of a correction.

## Check a four-toed hind paw

Use the [gray wolf example](https://nrm.dfg.ca.gov/FileHandler.ashx?DocumentID=135027&inline=#page=7) only for a design with the corresponding hind foot. Keep the intended digit count for the character. If the design calls for the middle pair to sit higher and lead the outer pair, make four independent checks.

| Question | Evidence to compare | Common misread |
| --- | --- | --- |
| Which tips lead? | In a top or sole view, follow the long axis from the back of the paw toward the center of the toe row. Project each tip along that axis. | A turned paw can put an outside toe farthest right on screen. |
| Which crowns rise highest? | In an end view, compare each upper arc above the same support plane. Check the rise in profile. | A tall crown can still have a low contact surface. |
| Where do the forms divide? | From below, follow the boundary between the main pad and the row of smaller forms. Trace each of the three divisions in the row around the front edge to its corresponding valley on top. | A crosswise groove can look like another division. A deep cut in the middle can end before it reaches the tip. |
| Which areas could touch the ground? | Check the underside against the intended ground in side and end views at the same pose. Look for an isolated low point that would lift the rest of the paw. | A dark underside in a tilted view gives no contact measurement. A static sculpt cannot demonstrate a planted step. |

For a clawed design, mark the high point of each toe, the intended claw exit and the front of the contact pad separately. Follow the arc between them in profile. Check the available space in front of each toe from above. A recess between two toes belongs to the division. Placing the claw there would make it straddle the pair. Record the clearance as provisional until the claw itself is visible.

For a mitten-like result, first compare the outline at the intended viewing size. If the tips end in one straight edge, address their reach and crown shapes before deepening the cuts. If the outline already works, inspect the valleys at close range. A row of square steps across the sole calls for a check of mesh density and brush footprint. Recheck the broad pad, tip order and the opposite foot after blending. Grooves can describe distinct toes on a connected surface. Independent movement needs its own evidence.

## Fit a set of claws to a standing paw

Start with one toe whose pad and direction are clear. Shape a small box into a wedge in profile. Narrow it from the front, then lift a middle cross section to form the arch and the hollow under it together. Bevel the long margins lightly, refine the crest and keep the last section tapered. Check the underside. A rounded spike can have a convincing top outline and still fill the space under the hook.

Use the finished claw as a starting shape for each digit in the design. From the sole, run an imaginary line from the center of each pad through the end of its toe. Rotate each copy around its own root to follow that line. Include a raised inner digit only where the anatomy calls for one. Fit its root and angle separately.

Check width from the front and height in profile. A copied set can look aligned from above while its tips sit too low on a hind paw. Check the intended pad contact plane before moving individual claws. Mirror about the recorded body center and compare both sets in stance. For animation, inspect the root at toe lift and the tip during roll onto the ground.

## Diagnose a forepaw before adding detail

**The toes look distinct from above but the sole reads as one block.** Trace a single toe over the front lip and around to its pad. On the underside find the shallow channel that separates the row of toe pads from the larger pad behind them. Follow the junction where a division between neighbors meets that channel. The mark may stop short, cross into the larger pad or leave a pointed sliver at the corner.

Read a recess and its neighboring rise together. Compare the smooth starting surface, the first indentation, the next addition beside it and the result from a grazing angle. A short indentation can establish the margin. Adding volume beside that margin can make the pad legible without cutting a deeper trench. If the corner develops a narrow spike, stop using darkness as a measure of separation. Inspect facets, brush size and connectivity before attributing the spike to a particular mesh fault.

**A fifth lump appears near the wrist.** Identify the side of the limb that faces the other foreleg. Track the lump through a front, inner and rear view. Separate a rear shelf, the side digit and a toe on the opposite paw. If an early digit is smoothed away, leave its placement open unless the instructor explains the correction. Confirm a later replacement independently.

**The feet seem to float.** An orbit under the animal can put a hind foot lower in the picture than either forefoot. Return to a level profile with a visible ground reference. Identify which paws overlap. Pair it with a level end view to distinguish near and far contacts. If a reference hides the toes in snow or vegetation, use it for the leg line above the obstruction. Look for a clearer view for the contact check.

**Decide what can wait.** Review the stance, wrist width, change of direction at the joint, tip order and main pad outline at the current resolution. A crooked wrist still needs a broad correction. A sound outline with steps across a narrow pad margin is a candidate for more resolution. Preserve a view of the same margin for comparison. A plan to subdivide remains pending until the operation and resulting mesh are visible.

### When the front and back feet miss the floor in opposite directions

Start in a level orthographic profile. Establish the intended support plane and confirm which grid line represents it. For each paw, record the main pad and the tips meant to bear weight separately. Mark each as above, touching, below or hidden. Use a second level view to resolve left and right. Recheck the raised digit for clearance.

| Observed relationship | What to inspect next |
| --- | --- |
| Both forepaws sink while both hind paws float | A single vertical translation moves both errors together. Check trunk pitch, relative leg reach and stance before changing the toes. |
| One pad crosses the line but the toe ends stay high | Inspect paw angle and the relative heights of the pad and tips. A broad pull can flatten the arch or shift the wrist. |
| A distant view looks level | Return to the same close scale. Compare the lowest visible edge with the line in that image. A pan changes both screen positions and a zoom changes the size of the discrepancy. |
| A neighboring toe moves with Grab | Check the stroke origin, radius, symmetry and [Topology auto-masking](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/controls.html). In Blender 3.6 Grab can exclude a neighboring surface whose connection lies outside the brush radius. Enlarging the brush may include the bridge. A checked pie item before release tells you the starting state. Verify the state again afterward. |

Review the underside after adjusting the stance. A sharper channel on top can still end in a thin bridge along the front lip. [Pinch](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tools/pinch.html) draws existing geometry inward. Keep actual toe separation pending until the fitted mesh shows the intended boundary or webbing. Record a static contact check separately from a test of the planted foot during motion.

## Distinguish tail length, bend and taper

Compare the bare core separately from the coat. Locate the attachment, the last visible solid tip and the end of any fur. A running animal with a curved tail can have a shorter projected span than a standing animal with the same tail length. Use visible landmarks such as the high point of the rump and the hock as a scale check within each image. Do not infer a universal length ratio from one pose.

In a fixed view, follow the tip relative to the root and a second stationary landmark on the thigh. Restart the comparison after a pan, zoom or orbit unless the views can be aligned. At several stations along the tail, read both edges on a line perpendicular to its local direction.

| What moved? | What to check next |
| --- | --- |
| The two edges shift together by about the same amount. | The centerline has moved in projection. Look for a change in bend before reporting a thinner tail. |
| The edges approach each other while the midpoint stays nearly fixed. | Check for local narrowing and a smooth transition to either side. A highlight can narrow while the silhouette stays fixed. |
| The tip moves toward the root while the thigh stays still. | Compare the curve in a second view. The projected reach shortened. A change of bend can also cause this. |

For a small difference, check several neighboring sections clear of the brush overlay. If only a light band is measurable, repeat at several brightness thresholds and label the result as a screen measurement. A mesh length requires the three-dimensional path.

## Inspect a joined blockout

- **Before Join**, inventory every required copy in each part's stack. [Join](https://docs.blender.org/manual/en/5.2/scene_layout/object/editing/join.html) retains the active object and does not apply the other objects' modifiers. Preserve an editable source before committing a reflection to the mesh. Check both shoulders from above immediately afterward.
- **After Join**, one entry in the Outliner can still contain many overlapping, disconnected islands. [Topology auto-masking](https://docs.blender.org/manual/en/5.4/sculpt_paint/sculpting/controls.html) restricts the stroke by connectivity. To assess isolation, follow the intended segment and an adjacent landmark inside the same brush circle. Inspect the active brush, symmetry and masks again if both move.
- **When reading colors**, [By Loose Parts](https://docs.blender.org/manual/en/latest/sculpt_paint/sculpting/editing/face_sets.html) assigns a Face Set per disconnected part. By Face Set Boundaries uses existing regions. On a simple assembly the results can look similar. Record the narrated method, the last visible menu item and the result separately if they disagree. Colors alone establish neither the command nor protected geometry.
- **Before rebuilding one side**, identify the scope. On a joined body a single missing paw can prompt a full half-body replacement. Compare the far shoulder, flank and hind leg as well as the paw afterward. Protect deliberately unequal ears, scars, pose and inherited traits. Preserve the approved asymmetric source before any such correction.
- **Before remeshing**, compare local thickness to voxel size in matching units. A width of 0.6 at a spacing of 0.1 spans about six voxel widths. A tapered tip can span far fewer. This ratio estimates sampling risk. It cannot predict an exact vertex count. Inspect narrow tips and deliberate air gaps again after any rebuild. Recheck island isolation if connectivity changed.

A successful blockout establishes the distribution of masses for this pose. Look for separate evidence of skin continuity, joint deformation, planted contact over time and [rig behavior](rigging.md).
