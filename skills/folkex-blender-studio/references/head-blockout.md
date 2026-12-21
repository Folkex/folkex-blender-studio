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

## Does the mouth end too soon?

Use the outer eye corner to estimate the mouth corner only when the reference supports that alignment. In one three-quarter pose they may be almost vertically aligned. The same animal seen in profile can have a different horizontal offset. Match the turn, pitch, image roll and jaw opening first.

1. Pick the end of the upper lid on the ear side. Follow the dark lip seam to where it turns into the cheek. Mark an interval if fur or shadow hides the endpoint. Avoid using the lower edge of the chin.
2. Measure the horizontal offset between these two landmarks. Use the same sign convention in both images. Normalize by a stable projected span such as eye to nose in a matched view. For instance, a 12 px offset over 120 px agrees with an 18 px offset over 180 px. A 36 px offset in the second view deserves investigation.
3. Observe the same head angle through Grab, Draw Sharp and smoothing. A change in where the dark seam ends can come from extending the groove on a stationary cheek. Look for motion of the corner mass as well. An underside view can reveal a thin bright shelf, a step or a cut that runs too deep.
4. Recheck the relationship after the next orbit and any undo. Record seam placement, actual mouth opening and the ability to close the lips as separate findings. A sculpted groove cannot establish the last two.

## Distinguish facial planes from tool marks

Trace the forehead from the crown toward the bridge. A shallow central trough can coexist with fuller sides. Compare the last accepted inverted stroke with the surface after smoothing. At the nose, separate the slight arc along the bridge from the steeper turn into the brow and the short return under the tip. A guide drawn on the coat cannot locate the internal boundary between cartilage and bone.

Below the eye, locate the lower lid first. A short diagonal band below it can describe the lower socket. A broader band running toward the jaw can establish a cheek plane. Clay Strips can leave a bright edge and a dark parallel edge on a single stroke. Check which edges fade during smoothing and which changes of slope remain as the light moves across the turned head. Preserving both raw borders can leave an unintended second lid.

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

## Follow a detached head through a density change

When a dense sculpt resists broad changes, check whether the artist preserves a full animal and works on an overlapping duplicate. Follow the object created by Shift+D through the Outliner, including any renaming and visibility changes. A numeric suffix used earlier by an eye shell can be assigned again after the shell has been joined to another mesh. Verify the silhouette, mode and modifier icon at the edit. A hidden original can still exist in the file.

In a profile cut, check that the through-selection includes the far side of the neck, excludes the ears and leaves room behind the jaw. Distinguish deleting vertices on a copy from separating the selected part. A turn behind the cut after F can show a cap. Verify any additional openings, interior faces and surface continuity independently. A single view of the cap cannot certify a closed mesh.

Compare voxel spacing before and after the preview. A change from 0.65 mm to 2.60 mm gives four times the linear spacing. A 5.2 mm fold would then span about two intervals instead of eight. Its survival depends on shape and grid alignment. Read polygon counts separately. Check the tip of the ear, the inner eye corner and the lower lid after the remesh. A separate eye may still look smooth while the lid becomes faceted. Use [Eye construction and socket fit](eyes.md) to locate the changed surface. Record reconnection to the neck as pending until shown.

When the panel reopens before refinement, read the initial value before the drag. It can confirm a previous preview. Dropping from 2.60 mm to 1.20 mm gives roughly 2.17 times as many sample intervals along a fixed length. Check the same lid before the operation, immediately after it and again after the first smoothing stroke. A smoother edge can still have the wrong corner placement. Finer spacing cannot reconstruct a fold already lost during the coarse pass.
