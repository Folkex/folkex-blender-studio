# Quadruped movement and acting

Read a reference in two coordinate systems. World space reveals slipping and support. Body space reveals the swing arc and local joint timing. Record the reference frame rate, camera direction and any cuts before measuring. Save observations separately from proposed timing.

## Recover the walk

1. Mark the first load-bearing contact, full support, toe roll, last contact and swing apex for each paw. A lifted heel does not mean the toe has left the ground. Mark an occluded event as uncertain.
2. Pick one limb and measure the interval to its next equivalent contact. Express the other events as fractions of this period. Check whether fore and hind pairs actually alternate at equal offsets. Do not assume an exact mirror on a turn or a stop.
3. Follow the pelvis and shoulder mass separately. In the side view, mark the high and low points relative to contact. In the front view, check the shift toward the loaded paw. Connect the rib cage and pelvis through the spine before adding head motion.
4. Compare the trajectory of the supporting point on the ground with the forward travel of the body. If the planted toe drifts forward, inspect the root displacement and the opposing paw translation together. During a toe roll, measure the toe instead of the ankle.
5. Inspect the contact sequence across the cycle seam. A repeated boundary pose can be useful for editing. Playing both copies of that pose can insert a visible pause.

For a later in-place conversion, record the root transform for each contact. If the body travels forward at constant speed v for a contact time t, the support point moves about −v × t along the travel axis in root space. This estimate assumes a straight path, a stable ground point and no change in scale. For turns, transform the observed world-space plant point by the inverse root transform at each frame.

## Verify keying scope and playback speed

Before timing a walk, check the active object or pose control, rotation mode, keying set and Auto Keying options. In a disposable copy, test a vertical move on one control and inspect the resulting curves. The transform operation alone does not determine which channels receive keys.

- To store only height, use **Insert Single Keyframe** on the intended location component when the control's axes permit it. Inserting keys for the entire property can also record the other components.
- For a pose pass that needs translation and rotation together, select **Location & Rotation** and check **Only Active Keying Set** in the demonstrated Blender 3.6 Auto Keying options. Confirm the new keys exclude scale. Plan a separate pass for deliberate stretch or custom properties excluded from that set.
- Scrub away and back. In the standard theme shown, yellow marks a current key and green indicates animation without a key here. Orange after a move can indicate a pending change that disappears on evaluation. Confirm the channel and frame in the editor before adding more poses. Restore the original keying options after the check.

Compare the scene frame rate with the actual playback rate shown by the viewport's Text Info overlay. If a 30 fps scene plays at 15 fps with **Play Every Frame**, one second of motion can take two seconds to watch. Retiming the animation to compensate will change its delivered speed. Use **Frame Dropping** for a first impression of tempo and step through consecutive frames around each plant, toe release and loop boundary. A short fault can fall entirely between displayed frames.

For an authorized viewport preview, record the output settings and use a separate destination. Verify the intended view, frame range, rate and overlays. **View → Viewport Render Animation** can output a PNG sequence or an FFmpeg movie with the selected container. Check the first and last frames, play at the intended rate and restore the original settings. This preview checks motion and framing. Final fur and lighting need their own evaluation.

## Check curve edits against motion paths

Isolate the intended channel in the Graph Editor. Hiding a curve changes the editor display. Muting it changes the evaluated motion. Record both states. Graph X measures time and graph Y measures the selected property, even when that property moves a limb horizontally.

- For a timing change, scale along X around a known contact using the 2D Cursor. For amplitude, put the cursor value at the intended baseline before scaling along Y. Zero may be inappropriate for a raised platform. Use Individual Centers for separate handle adjustments at fixed event frames.
- With the path step set to one, update the cached motion path after changing interpolation. If a stepped pose still shows evenly spaced intermediate positions, check for an old path. Compare consecutive evaluated frames in a fixed view. Linear interpolation on one axis can compensate for constant root travel only when its direction and rate match.
- Inspect short rebounds separately. Free handles can separate the approach and departure at an impact. Long handles copied from a large arc can create two peaks and a dip on a smaller arc. Count reversals between contacts, reduce the offending handles and recheck the floor height. A loaded paw may need a sustained contact interval instead of an immediate reversal.

## Transfer a limb and check the loop

Separate three decisions. Identify the paired controls, choose which keys to transfer and measure the phase of the opposite contact.

1. **One pose.** At the intended frame, copy the source controls in Pose Mode and use Paste Pose Flipped. Inspect the operator's selection restriction. Verify the destination controls actually have keys before scrubbing away. A visible pose is insufficient evidence that it was recorded.
2. **A sequence.** Check mirrored bone names, corresponding spaces, rotation modes and control dependencies. In the Graph Editor, filter to the intended source controls, reveal any required hidden channels and select the keys in the desired interval. Copy, select the receiving controls, then use the flipped paste in the Graph Editor. In the demonstrated keymap this is Ctrl Shift V. Check the destination channel names, first and last key times, and whether existing curves were affected. A successful single pose test does not guarantee the whole range transferred.
3. **Phase.** Compare both feet at their first load-bearing contacts. If both extend at once, check whether the paste retained the same times. Apply the offset measured from the reference and wrap the crossing keys by one period. Recheck the toe releases and poles.

For an in-place Repeat Motion loop, compare values and incoming and outgoing slopes across the seam. A matching height can still hide a sudden acceleration into the first pose. Check the intended displacement separately on traveling roots. Compare the evaluated curve with and without any Noise modifier on a working copy. Scale affects the spacing of the variation and Strength affects its size. Inspect repeated periods, including foot plants, after all modifiers. A repeatable base curve alone cannot establish that the added variation loops.

## Read weight transfer from a walk reference

Choose a steady shot with visible feet on terrain comparable to the intended walk. In the Movie Clip Editor, give the contact, back and neck drawings their own annotation layers on the clip. Check the current drawing frame against the playhead. A stroke from an earlier frame can remain visible over a later pose. Toggle the layer off to confirm the landmark. Keep a separate time base for each clip.

1. **Separate touchdown from compression.** Log first touch, first sustained support and the subsequent low point of the adjacent body mass. Score the diagonally opposite paw's departure independently. When a step looks weightless, compare the next few poses above the stationary toes. The lower limb can yield while the chest or pelvis continues to descend. Retain the measured delay as a fraction of the stride. Soft ground and hidden toes widen the uncertainty.
2. **Distinguish tilt from rise.** In a steady rear view, mark the two hips at the same instant. Compare their mean height with the difference between them. A rising loaded side and a falling centre can coexist. If a roll edit lifts both sides equally, check the control space and the parent translation. Check yaw from above when possible. A turn seen only from behind leaves the yaw estimate uncertain.
3. **Check local bending.** In profile, join the withers and rump again on each pose. Measure the signed distance from a consistent middle landmark to that line and divide by the visible trunk span. If the line tilts while this ratio barely changes, start with pitch. If the middle changes sides, inspect the existing deformation from both end controls before adding a bend. Reject measurements across a camera turn or a changing coat silhouette.
4. **Find both neck reversals.** Mark the chest crest and trough, then step through each until the neck angle reverses. In a quiet walk the neck may still be rising at the crest and stay level at the trough before dipping. Compare the two delays independently. Check the muzzle and eye line at playback speed. An active glance can override this passive response.

## Choose the view for each walk pass

Keep one phase marker visible across the reference, viewport and curve editor. Use a known contact as the marker when comparing different frame rates. A tutorial montage may change reference clips, magnification or time offsets between cuts. Take measurements only inside a continuous shot.

1. **Read the silhouette at full size.** Watch the rib cage and pelvis over the stance legs from the side. Trace a stable landmark on each mass. A moving coat outline can exaggerate a shallow back bend.
2. **Inspect a single plant.** In side view, plot the ankle control path and track a point on the supporting pad or toe against a ground line for the same frames. During roll the control can follow a smooth arc while the toe holds. If the toe slides, inspect the foot pivot and parent motion before smoothing the control path. Recalculate paths after changing keys.
3. **Check the other axes.** Use a rear view to compare the tail with both hocks through the weight shift. From the front, inspect head drift and toe spacing. A front close-up cannot establish forward slip. Return to the side view for that question.
4. **Replay the whole stride.** Compare the same plant and the cycle boundary at normal speed after each local adjustment. If a toe change improves the close-up and introduces a hitch in the body, revisit the support timing before adding another detail pass.

## Diagnose what feels wrong

| Symptom | First evidence | Separate cause |
| --- | --- | --- |
| Paws skate at the same time | Compare body travel and stride distance. | Playback speed or a second root translation may affect every limb. |
| Only the final toe slips | Inspect the foot pivot and toe curve at release. | A stationary ankle can still rotate a toe through the floor. |
| Hindquarters float | Compare the hip high point, leg compression and loaded side. | Easing every channel identically removes the shift of weight. |
| Head bobs mechanically | Compare skull orientation with neck movement. | Neck motion can carry the head while gaze remains fixed. |
| Tail looks like a rod | Mark the reversal at the root, middle and tip. | The tip may continue in the old direction while the base reverses, briefly forming an S curve. |
| Expression vanishes during motion | Separate gaze, lids, ear bases, jaw and cheek. | Fur or a turn can conceal the same cue that read in a close-up. |

## Measure a reaction without copying the frame numbers

Record the last neutral sample, first visible change, maximum change, last held sample and return to neutral. If a recording only shows the editor cursor and a graph, use the scene's frame numbers. A minute in the tutorial might cover a few frames of action. Mark an event as a range if a cut hides its exact timing.

For example, a hypothetical blink begins at frame 30, reaches closure at 33, stays closed through 35 and reopens at 40. That gives 3 intervals closing, 2 holding and 5 opening. The elapsed duration is 10 intervals even though there are 11 frame labels. At 25 fps it is 0.4 seconds. The timing fractions are 0.30, 0.20 and 0.50. Keep the hold separate when comparing a tired blink with a quick flinch.

For a moving tail, follow the base and tip through one reversal. Record the first frame each changes direction, their positions relative to the pelvis and the peak angle of each. Divide the delay by the length of one cycle for a phase measurement. Compare angular range independently. A tail can lag by the right amount but still swing too far. For a split tail, examine each tip in the same body space.

If a pasted hold unexpectedly drifts, compare the channels included in the copy with the channels influencing the pose. Hidden curves, unselected controls and a moving parent can all affect the result. A repeated value at two keys does not guarantee constant interpolation between them. Read the handles and any modifiers as well.

## Move from a cycle into an action

Break a walk-to-call reference into the last travel step, transfer of weight, stable support, preparation, sustained action and release. Track which paw takes the braking load. Follow the chest and abdomen while the head rises. Compare the moment the jaw opens with ear rotation and lid closure. Preserve a recovery interval before resuming locomotion.

For a companion approaching a camera, annotate the first recognition glance, the leg that initiates the turn, the final plant, the nearest eye line and the settling tail. A companion's intent can change with care history. Keep the intent decision separate from the animation clip and the rig-specific control names.

When adapting to multiple body plans, record which parts actually exist and which control spaces they use. Transfer timing relationships first. Recheck contact points on short legs, tail clearance on a split tail and the silhouette on animals with wings. These adaptations are design proposals until tested on each rig.
