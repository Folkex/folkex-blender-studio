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

In a suitable canine reference, a small fold low on the outer margin can correspond to the cutaneous marginal pouch, also called Henry's pocket. Check the [anatomical illustration, figure 1.2](https://catalogimages.wiley.com/images/db/pdf/9781405193269.excerpt.pdf#page=2) and [terminology note](https://blog.vetland.com.au/blog/whats-that-thing-called-henrys-pocket). Treat the depth as an interpretation when fur hides the fold. Verify the feature for the subject before using it.

Finish with the whole animal at intended display size. Compare ear direction, jaw clearance, shoulder silhouette and the front and rear leg gaps. Look for any changed distant landmarks before attributing improved expression to a new fold. Record unresolved eye placement, wall thickness and deformation separately.
