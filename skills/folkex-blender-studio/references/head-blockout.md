# Head and ear blockout

Use these checks to isolate why a head looks wrong before adding detail. In study mode follow the changes in the footage only. The controls refer to Blender 3.6.2 with the demonstrated keymap.

## Establish comparable landmarks

Identify the near ear, nose center, near eye center and the point where the jaw turns into the throat. If eyes have yet to be built, label the proposed socket center as provisional. Match the direction of the muzzle and angle to the camera. A raised head stretches the visible throat. Orbiting under a level head can produce a similar outline without moving the animal.

| Question | Comparison | Failure to watch for |
| --- | --- | --- |
| Is the muzzle too short? | Compare length along its own axis in matched profiles. Mark the endpoints on both images. | Screen horizontal distance contracts as the muzzle rises. |
| Is the face too broad? | Check the span across the cheeks in an aligned front view. Use a high view to see how the bridge tapers. | A line crossing the muzzle in profile measures projected depth. Even if a caption calls it width, it gives no left-to-right dimension. |
| Are the ears too far forward? | Compare near eye to near ear attachment against near eye to nose in the same image. Repeat with both plausible ends of a partly hidden attachment. | The tip swings with ear rotation. A far ear can also project ahead of the near root. |
| Are the ears too close together? | Measure the gap between the roots in front view, then compare the gap between the tips. Check the crown from above. | Splaying the tips can conceal crowded roots. Moving the roots can change the cheek outline. |

For example, with a 100-pixel eye-to-nose span and two plausible root positions 79 and 91 pixels from the eye, report a projected ratio of 0.79–0.91. A candidate at 0.84 gives little reason to move the ear on this evidence. If the root is hidden, request another view or leave its position open. A photo with bright hairs at the edge helps with the contour but may still obscure the attachment.

## Keep one face across conflicting references

Choose a front, three-quarter and side view that define the intended individual. Record the features that must survive a revision, such as a narrow muzzle and a low brow. Give every additional photo a specific question. Match muzzle pitch, the amount of far eye visible and which ear root overlaps the crown. If those cues disagree, a difference in cheek height may come from the camera.

| Additional view | Useful comparison | Leave open |
| --- | --- | --- |
| Head lifted, mouth open | Trace the roof of the nose, the divider and the two sloping returns under the nostrils. | Closed lip contact and chin position at rest |
| Head lowered toward a paw | Follow the taper from cheek to bridge and the outside of the muzzle. | Resting lip line where a tongue changes the contour |
| Another animal at a similar turn | Ask whether the globe looks unusually exposed or whether the cheek crowds the eye. | Exact eye depth, cheek height and individual proportions |

For example, if the eye looks prominent only beside a second animal, locate the forward edge of the globe in the chosen profile and the lid overlap in the chosen oblique view. A full cheek on the second animal may explain the difference. Retain the current face if the intended views agree. If they confirm a problem, state which contour needs to change and which two landmarks should stay fixed. Return to the same three views after the last correction. This gives the comparison a stopping point.

## Correct the seating of a closed eye

Place a mark at each end of the lid in the front view. In a second view, compare the curve from the bridge to the temple. If the span is right but the far corner protrudes on a turn, inspect the socket from above. Isolate the volume with a soft mask, check which side is protected and put the pivot on the mask border. Verify the gizmo before moving, scaling or rotating the region. Recheck symmetry and inspect the other side after a small change.

Restore volume at the outer transition. Flatten the disturbed plane gently. Trace the meeting line only where it was lost. Turn the head under constant light to see whether an eyelid reads as a smooth dome or as a ledge. If the nose moves back, inspect the cheek at nostril height and the outline from nose to upper lip before sharpening either feature. See [Scene review](scene-review.md#a-facial-edit-looks-right-from-just-one-view) for a surface comparison.

## Does the mouth end too soon?

Use the outer eye corner to estimate the mouth corner only when the reference supports that alignment. In one three-quarter pose they may be almost vertically aligned. The same animal seen in profile can have a different horizontal offset. Match the turn, pitch, image roll and jaw opening first.

1. Pick the end of the upper lid on the ear side. Follow the dark lip seam to where it turns into the cheek. Mark an interval if fur or shadow hides the endpoint. Avoid using the lower edge of the chin.
2. Measure the horizontal offset between these two landmarks. Use the same sign convention in both images. Normalize by a stable projected span such as eye to nose in a matched view. For instance, a 12 px offset over 120 px agrees with an 18 px offset over 180 px. A 36 px offset in the second view deserves investigation.
3. Observe the same head angle through Grab, Draw Sharp and smoothing. A change in where the dark seam ends can come from extending the groove on a stationary cheek. Look for motion of the corner mass as well. An underside view can reveal a thin bright shelf, a step or a cut that runs too deep.
4. Recheck the relationship after the next orbit and any undo. Record seam placement, actual mouth opening and the ability to close the lips as separate findings. A sculpted groove cannot establish the last two.

## Did the jaw correction erase the mouth corner?

A line that reaches the cheek can still lack a clear endpoint. Follow the same corner through the unmasked profile, the protected edit and the first view after the mask clears. If the nose tip, angle of the jaw and ear base change their relative positions during an orbit, find a closer view match before measuring.

| Moment | What to trace | What can go wrong |
| --- | --- | --- |
| Before the mask | Trace the edge of the lower lip, the underside of the chin and the sweeping turn toward the throat separately. Check where the lower lip starts relative to the upper tip. | A broad coat or a lifted snout in the photo can make a correct jaw look deep. A panting animal can help with the nose shape but gives poor evidence for closed lip contact. |
| Lasso Mask from the side | Look for a dark upper muzzle with protection extending just beyond the mouth corner. Check the lower lip remains exposed. Record symmetry and Front Faces Only. | A profile can hide unprotected islands between the upper lip and the chin. Examine the underside, both corners and the far side before interpreting a broad pull. |
| Grab with the mask active | Track the chin against the nose tip and the corner against the eye. A large circle can overlap both jaws while the protected region holds. | A pale island can follow the lower lip. A lower edge accidentally included in the mask can stay behind and form a spike. |
| After Alt+M in this keymap | Locate the end of the dark seam again. Check the change of direction of the upper lip and the small supporting rise below it. Compare a low view with the original profile. | The curved end of the painted patch can imitate a finished corner. If the seam simply fades into the cheek after clearing, look for the short return where the margins converge. |

In one closed canine mouth the seam rises gently, turns down a short distance at the corner and blends into the cheek. A local Draw pass can define the turn without lengthening the opening. Compare the face at a distance before accepting the angle. A long upsweep or a deep descending notch may read as a permanent expression. Check the actual reference for the intended resting shape.

**Use the inverted view carefully.** Trace the outline from the tip of the chin to the throat without relying on the familiar appearance of a face. An orbit through the underside can end on the opposite side. Follow the axis widget, nearest ear and visible nostril. A change in apparent curvature between those profiles can reflect asymmetry or a different camera angle. Compare a matched upright view before assigning the change to a stroke.

## Distinguish facial planes from tool marks

Trace the forehead from the crown toward the bridge. A shallow central trough can coexist with fuller sides. Compare the last accepted inverted stroke with the surface after smoothing. At the nose, separate the slight arc along the bridge from the steeper turn into the brow and the short return under the tip. A guide drawn on the coat cannot locate the internal boundary between cartilage and bone.

Below the eye, locate the lower lid first. A short diagonal band below it can describe the lower socket. A broader band running toward the jaw can establish a cheek plane. Clay Strips can leave a bright edge and a dark parallel edge on a single stroke. Check which edges fade during smoothing and which changes of slope remain as the light moves across the turned head. Preserving both raw borders can leave an unintended second lid.

If the forehead looks square, locate the center, the slope above each eye and the transition toward the ear root. Inspect the intervals between those landmarks in three-quarter view. A ridge across the entire brow can turn two soft changes of slope into a shelf. Behind and below the eye, look for the broader cheek turning down toward the jaw. The [University of Minnesota canine section](https://vanat.ahc.umn.edu/carnLabs/Lab23/Img23-10.html) identifies the masseter (4) between the mandible (5) and zygomatic arch (6). A full cheek in a surface view cannot establish bite force.

## Why does the muzzle appear to have two smiles?

Compare a frontal view, an almost level profile and a view looking up under the nose. Track the nose tip, the outer turn of one nostril and the mouth corner. Trace each dark mark until it ends.

| Track | Expected in this type of canine reference | Diagnostic question |
| --- | --- | --- |
| Lower nose edge | A shallow transverse return runs around the sides of the nose. | Does it soften into the side plane, or continue across the muzzle like a second lip seam? |
| Central groove | A short line descends from between the nostrils toward the middle of the upper lip. | Does the groove meet the middle of the mouth cleanly or divide the chin too? |
| Lip contact | The lower line extends back toward the cheek. A low view can reveal a small change of slope near the middle. | Is the corner still identifiable from both profiles? Is a bright ledge underneath making one seam look like two? |

If a nostril looks like a punched circle, follow the turn where the roof, front and side meet. In profile the lateral notch can extend back while the nose tip stays put. Compare the projected distance from the tip to the end of the notch against overall muzzle length. If both spans change together, check for zoom or a change of angle. From below, check that the central divider and the outer return still read independently. A stepped inner surface leaves the depth unresolved.

Record a visible lip boundary separately from the interior. If the workflow postpones the oral cavity to retopology, list the inner lip return, separation at the corner and closure in motion as pending. A deeper cut in the sculpt alone cannot answer these questions.

## Diagnose a pinched throat after tilting the head

1. **Find the pivot.** In a side orthographic view inspect the Edit Mode wireframe. A single selected vertex near the back of the skull can place the 3D cursor via Shift+S, Cursor to Selected. Selection to Cursor moves geometry. Check the active pivot in the header after the menu closes. Median Point changes with the selection.
2. **Identify what turns together.** After placing the cursor, look for a fresh selection across the muzzle, skull and both ears, including the far side. With the 3D Cursor pivot, trace the arc of the nose during rotation. A high point behind the ear and a lower point at the head and neck junction produce different paths for the jaw even at the same angle.
3. **Inspect the transition.** Circle Select can exclude a wedge below the back of the jaw. With proportional editing, some excluded vertices can still move. Look for the Smooth falloff and the check beside Connected Only. On a joined neck this option can still allow influence to reach the back.
4. **Separate angle from radius.** Compare the throat, nape and upper back at a fixed angle. A tight transition can leave a kink. A wide one may lower the shoulders. If both settings changed between previews, leave the cause uncertain. A value in a live transform preview may be canceled.
5. **Return to a common view.** Compare both profiles and the underside of the jaw. Look for a stretched strip under the ear, an abrupt fold at the throat or a change to the muzzle itself. The pivot used for a mesh correction establishes no joint location for a rig.

## Read a thin ear from both sides

Follow mask polarity from the first dark strips through trimming with Ctrl and inversion with Ctrl+I. During mirrored Grab strokes the crown between the ears should remain protected while the exposed strips rise. Compare both bases as well as the tips before the mask clears with Alt+M.

Long faces running up the ear can explain angular bends. Before interpreting a smoother ear, distinguish the voxel preview (R in this sculpt setup) from the remesh operation (Ctrl+R). A finer preview gives relative spacing. Read the committed setting separately if available. An adjacent Dyntopo panel can be visible while disabled.

Compare the ear in a fixed view across undo and redo. Check a distant thin feature such as the hock, a paw gap and the tail tip after the **same** operation. A smaller voxel can retain more detail, but the entire object can change. If the view returns straight to the head, report the remaining body checks as unresolved. See [Sculpting and surface fitting](sculpting.md).

| Visible issue | Inspect in the recording | Independent check |
| --- | --- | --- |
| Flat triangular flap | Inverted Draw pushes in the bowl. Ordinary Draw can raise the lip. | Orbit behind the ear for a dent or bulge and above it for the opening. A dark bowl alone cannot establish wall thickness. |
| Correct rim, misplaced tip | Follow the Grab footprint relative to the root. | Compare the tilt from the side with the gap from the front. |
| Floating attachment | Trace Clay Strips across the base and the subsequent smoothing. | Look for continuity into the skull from behind. Check that the opening survived. |
| Carved line around the entire ear | Identify where a small Draw Sharp stroke starts and ends. | A short fold needs an adjacent lip and a return to the main surface. A uniform trench can obscure the attachment. |

**If the tip suddenly looks sharp**, track both rims through the turn. Two rounded rims can coincide for a few frames in profile. Look for a second contour emerging on the other side of the turn. A genuinely pinched tip remains pinched when viewed alone. For the lower fold, follow the short rise and the hollow just above it, then inspect the back. A rounded back can taper into a thin edge without a deep crease crossing the whole ear.

In a suitable canine reference, a small fold low on the outer margin can correspond to the cutaneous marginal pouch, also called Henry's pocket. Check the [anatomical illustration, figure 1.2](https://catalogimages.wiley.com/images/db/pdf/9781405193269.excerpt.pdf#page=2) and [terminology note](https://blog.vetland.com.au/blog/whats-that-thing-called-henrys-pocket). Treat the depth as an interpretation when fur hides the fold. Verify the feature for the subject before using it.

Finish with the whole animal at intended display size. Compare ear direction, jaw clearance, shoulder silhouette and the front and rear leg gaps. Look for any changed distant landmarks before attributing improved expression to a new fold. Record unresolved eye placement, wall thickness and deformation separately.

## Separate ear length, rim volume and lighting

1. **Short ear.** Compare tip height above the crown against the span between stable roots. Track both tips through the same frontal view before a pull, after it and after any undo. A second pull can be undone while the first lift survives. A changed tilt can also raise a tip. Check the side view before reporting a longer ear.
2. **Thin lower fold.** Locate the opening between the small outer fold and the bowl. Watch for a narrow Inflate pass confined to the fold, followed by a return to Draw on the bowl. [Inflate](https://docs.blender.org/manual/en/5.0/sculpt_paint/sculpting/brushes/inflate.html) moves vertices along their individual normals. On a curved rim the stroke can round several faces at once. Check that the gap remains open and the rear surface has no new bump. Compare radius to fold width at the current zoom.
3. **Featureless bowl.** Trace one shallow rise and the hollow beside it from the base toward the tip. Fur can conceal small variations. A series of equally deep grooves across the bowl can distract from the larger turn, even when the outline is correct.
4. **Bright edge.** A gray viewport can reveal a ridge catching the light. It cannot establish subsurface scattering. If a shaded comparison exists, check lighting, object scale, scattering radius, wall thickness and fur coverage separately. The [Blender scattering reference](https://docs.blender.org/manual/en/5.0/render/shader_nodes/shader/sss.html) also describes why openings and overlapping faces can affect Random Walk. A profile silhouette gives projected width. A section or measurement is needed for a thickness claim.

The linked brush and material references describe mechanisms. Check the demonstrated version for control placement and defaults.

## Are the ears oversized or simply more exposed?

Compare the exposed ear above the crown with the span between the eyes in a matched front view. Then mark the highest plausible hidden root and the lowest one. A thick coat can raise the apparent crown and hide the lower bowl. A wider ruff can also make the same ears look smaller relative to the face.

For example, with 100 px between eye centers, a bare tip 60 px above the crown and a photographed tip 47 px above the coat differ by 13 px. If a second view supports 10–16 px of coat above the crown, the projected heights are compatible. Without that evidence keep the difference open. Check the tip relative to the eyes independently of the fur line, then check ear pitch in profile. A small rim change during this comparison need not imply a decision to shorten the whole ear.

## Follow a detached head through a density change

When a dense sculpt resists broad changes, check whether the artist preserves a full animal and works on an overlapping duplicate. Follow the object created by Shift+D through the Outliner, including any renaming and visibility changes. A numeric suffix used earlier by an eye shell can be assigned again after the shell has been joined to another mesh. Verify the silhouette, mode and modifier icon at the edit. A hidden original can still exist in the file.

In a profile cut, check that the through-selection includes the far side of the neck, excludes the ears and leaves room behind the jaw. Distinguish deleting vertices on a copy from separating the selected part. A turn behind the cut after F can show a cap. Verify any additional openings, interior faces and surface continuity independently. A single view of the cap cannot certify a closed mesh.

Compare voxel spacing before and after the preview. A change from 0.65 mm to 2.60 mm gives four times the linear spacing. A 5.2 mm fold would then span about two intervals instead of eight. Its survival depends on shape and grid alignment. Read polygon counts separately. Check the tip of the ear, the inner eye corner and the lower lid after the remesh. A separate eye may still look smooth while the lid becomes faceted. Use [Eye construction and socket fit](eyes.md) to locate the changed surface. Record reconnection to the neck as pending until shown.

When the panel reopens before refinement, read the initial value before the drag. It can confirm a previous preview. Dropping from 2.60 mm to 1.20 mm gives roughly 2.17 times as many sample intervals along a fixed length. Check the same lid before the operation, immediately after it and again after the first smoothing stroke. A smoother edge can still have the wrong corner placement. Finer spacing cannot reconstruct a fold already lost during the coarse pass.

## The body returns with two heads

Overlapping heads can look like one in profile. Before interpreting a cut, identify the full body with its original head, the refined copy with a short length of neck and the eye object. A visibility change can bring back the old muzzle under the new one.

1. In the side view, identify which object entered Edit Mode. A box behind the ear can select the **old head on the body**. Inspect the selection depth, the far ear and the cut at the throat. The same rectangle on the refined object could select the work intended to survive.
2. Check the deletion choice and the next selection. If selecting everything on the active mesh colors the body up to the cut while the visible head remains unselected, check its separate Outliner entry. A surviving nose alone gives no evidence that deletion failed.
3. Record a subsequent F input separately from its result. An overlapping head can obscure an open boundary or an internal cap. Look for an isolated view of each cut end. Check for a ridge around the neck in the combined view. An apparently continuous silhouette does not establish welded geometry, a clean interior or deformation across the seam.

Reassess proportions with the body visible. A mouth that reads well in a close portrait can look small beside the neck and shoulders. Compare nose projection, lower jaw depth and cheek width before interpreting a comment about scale. A local pull near the muzzle warrants another [check of the eye sockets](eyes.md#recheck-the-eye-after-a-muzzle-change).

## Decide which pass needs attention

Judge the parts being developed together. Within the head, compare the large envelope first, locate the supporting forms next, resolve individual junctions and reserve fine surface detail for last. If the whole face reads incorrectly after a lid adjustment, return to the brow, cheek and globe relationship before judging a wrinkle. A planned separate head pass can leave the body farther along. Record the shared checks that still apply across both pieces, including relative scale, head pitch, throat clearance and continuity behind the jaw. Keep the join open as a review item until a combined view confirms it.
