# Quadruped movement and acting

Read a reference in two coordinate systems. World space reveals slipping and support. Body space reveals the swing arc and local joint timing. Record the reference frame rate, camera direction and any cuts before measuring. Save observations separately from proposed timing.

## Read the pose before the curves

Keep the shot camera beside the working view. In a spare solid viewport, use flat lighting, a uniform color and a contrasting background. Read the figure at delivery size. Look for an accidental tangent between the jaw and a paw, a lost thumb or a tail that continues the outline of a leg. Leave a small opening where the shape should be identifiable. Check the lit version again after each change.

For a walk, follow the displacement of the chest relative to the body across the descent. A change in the spacing between poses can suggest a delayed response even when both minima share a frame. Track the elbow, wrist and closest part of the paw separately. Test both passes near the flank, including the inner digits. Compare left and right with the expected phase offset. [Measure contact and the repeat](motion-review.md) before changing the cycle length.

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

### When a scale key appears after moving a control

In the Blender 3.6 setup shown, **Add & Replace** and **Only Active Keying Set** answer different questions. The former allows a new key at the current frame. The latter restricts which properties the active set requests. A Location & Rotation set still includes rotation during a vertical move. With an active set, the viewport insertion shortcut may immediately apply it without presenting the property list.

Compare the actual scale curves before and after the move on a copy. A key at the old scale value can still interrupt interpolation between two deliberate stretch poses. If the new key causes a pause, undo the test, narrow the scope and repeat. Keep any existing authored scale keys. Jump to the next keyed time and verify the specific channel in the Graph Editor.

### Find a missed plant in a saved preview

If the live viewport skips the instant a toe touches down, open the matching preview with **Render → View Animation**. In the demonstrated built-in viewer, left-drag to scrub and read the frame indicator. Check the output path, first frame and range before using that number in the scene. Confirm the pose on both sides of contact in the source. A stale movie, a trimmed file or a player counting from zero can send you to the wrong frame. If the crop hides the foot, leave the contact uncertain.

## Check curve edits against motion paths

Isolate the intended channel in the Graph Editor. Hiding a curve changes the editor display. Muting it changes the evaluated motion. Record both states. Graph X measures time and graph Y measures the selected property, even when that property moves a limb horizontally.

- For a timing change, scale along X around a known contact using the 2D Cursor. For amplitude, put the cursor value at the intended baseline before scaling along Y. Zero may be inappropriate for a raised platform. Use Individual Centers for separate handle adjustments at fixed event frames.
- With the path step set to one, update the cached motion path after changing interpolation. If a stepped pose still shows evenly spaced intermediate positions, check for an old path. Compare consecutive evaluated frames in a fixed view. Linear interpolation on one axis can compensate for constant root travel only when its direction and rate match.
- Inspect short rebounds separately. Free handles can separate the approach and departure at an impact. Long handles copied from a large arc can create two peaks and a dip on a smaller arc. Count reversals between contacts, reduce the offending handles and recheck the floor height. A loaded paw may need a sustained contact interval instead of an immediate reversal.

### When a held pose moves between matching keys

Check the **outgoing** segment on the first key of the hold. In the demonstrated Graph Editor, **T** sets interpolation for segments starting at selected keys. Selecting just the right endpoint can change the release while leaving the unwanted motion in the hold. **V** changes the handle type. Even with equal endpoint values, rotating handles about Individual Centers can introduce a small dip and recovery between keys.

- Compare the start, interior minimum and end on the evaluated channel. For a deliberate hold, inspect both inner handles or try Constant on the first key in a working copy. Keep the next key's release intact. If the property stays fixed and the pad moves, inspect parent transforms and constraints.
- On an isolated translation in an orthographic view, a straight spatial path can have irregular spacing. Check equal time samples away from the initial hold. Use a freshly calculated path and actual per-frame changes. Graph zoom and normalization can change the apparent angle without changing speed.
- On a diminishing series, compare the smallest contacts with Noise off and on. If the tallest motion looks fine but the last landing crosses the floor, inspect the evaluated minimum and any extra extrema before changing the base keys. Check the first and last repeat with all intended modifiers enabled. In Repeat Motion, the Before and After counts can differ and zero allows indefinite repetition in that direction.

### When the last small rebound becomes a large one

A Cycles modifier set to Repeat Motion can repeat a diminishing bounce indefinitely. Inspect the **heights of successive peaks** across the boundary as well as the end poses. A tail settling after a single turn can appear to receive a fresh impulse each stride, even if the base pose closes.

Mark each new load or change of direction in the reference. If a large peak returns at the repeat boundary with no corresponding event, isolate the suspected channel in a working copy. Compare the same three peaks with repetition enabled and temporarily muted on that curve. If the restart disappears, keep the settling action on its own time span and cycle only the recurring gait. If it persists, inspect the parent motion and the keys inside the span. Preserve a deliberate renewed bounce when a fresh impact explains it.

## Transfer a limb and check the loop

Separate three decisions. Identify the paired controls, choose which keys to transfer and measure the phase of the opposite contact.

1. **One pose.** At the intended frame, copy the source controls in Pose Mode and use Paste Pose Flipped. Inspect the operator's selection restriction. Verify the destination controls actually have keys before scrubbing away. A visible pose is insufficient evidence that it was recorded.
2. **A sequence.** Check mirrored bone names, corresponding spaces, rotation modes and control dependencies. In the Graph Editor, filter to the intended source controls, reveal any required hidden channels and select the keys in the desired interval. Copy, select the receiving controls, then use the flipped paste in the Graph Editor. In the demonstrated keymap this is Ctrl Shift V. Check the destination channel names, first and last key times, and whether existing curves were affected. A successful single pose test does not guarantee the whole range transferred.
3. **Phase.** Compare both feet at their first load-bearing contacts. If both extend at once, check whether the paste retained the same times. Apply the offset measured from the reference and wrap the crossing keys by one period. Recheck the toe releases and poles.

For an in-place Repeat Motion loop, compare values and incoming and outgoing slopes across the seam. A matching height can still hide a sudden acceleration into the first pose. Check the intended displacement separately on traveling roots. Compare the evaluated curve with and without any Noise modifier on a working copy. Scale affects the spacing of the variation and Strength affects its size. Inspect repeated periods, including foot plants, after all modifiers. A repeatable base curve alone cannot establish that the added variation loops.

### When a mirrored paw changes behavior at contact

Read the keying set in the insertion report. **Location & Rotation** can populate every intended transform curve while leaving an animated IK switch, space selector or toe spread property outside the selection. A large count of inserted keys cannot tell you which properties were covered.

On a copy, compare the source and destination by control, property path and component. For each switch that actually changes during the source stride, inspect the value just before and just after the transition at the matching phase on the receiving side. Check whether the property belongs to the limb, a shared controller or a driver. Preserve shared inputs and verify the mapping before transferring any side-specific values.

If the foot target follows the expected arc but the mesh snaps away at load, check the evaluated constraint influence and parent space at that instant. If those agree too, inspect the pole and the leg's reach before adding more foot keys.

### The loop repeats on time but every mirrored contact is early

Check the first **copied** key across the selection, the source contact and the destination contact. With a paste that aligns the earliest copied key to the playhead, the playhead sets the start of the copied selection. The contact keeps its offset from that start.

For example, a 40-interval cycle can have contact at 6 and a desired opposite contact at 26. If the selection starts at 0, paste at 20. If a filter leaves the first copied key at 3 and contact still occurs at 6, pasting at 20 places contact at 23. The period can still be correct. Inspect the source filter and missing boundary keys before shifting the receiving leg. An unintended lead-in key causes the opposite error.

On a copy, reveal the intended limb curves, select a complete closed interval and confirm the paste offset mode. Check the mapped times of two distinct events such as contact and first free curl. Equal errors suggest a common time offset. A mismatch confined to the curl calls for a check of toe channels, pivots and interpolation. Use the reference to establish the intended phase for an asymmetric gait.

## When the mirrored foot moves but the hip freezes

Consider a hypothetical 40-interval stride keyed from 0 to 40. A flipped paste that aligns the first key with frame 20 places the opposite side at 20 through 60. The first 20 frames of the shot now depend on evaluation before the new keys. With plain repetition, frame 6 on that side should agree with 46. A flat hip at 6 while the foot swings is a reason to inspect the hip's extrapolation before changing its poses.

- **Before replacing a pass**, preserve the receiving action. Limit the selection to the receiving limb. Reveal hidden curves in the Graph Editor and check the actual key centres, including keys outside the preview range. A merge can leave an old breakdown between incoming keys. If the rig needs destination curves first, key the intended channels at the paste anchor and verify them. Remove only confirmed obsolete keys in the working action. Keep unrelated acting offsets.
- **After pasting**, check the actual first and last key time for each component, its repeat settings in both directions and any earlier keys extending its period. Compare equivalent samples one period apart in the incoming limb's own space. A flipped pose alone establishes neither the phase nor the extrapolation.
- **Repair only the affected tracks.** For a closed local curve missing repetition, the demonstrated Graph Editor command is **Shift E → Make Cyclic (F-Modifier)**. Inspect existing modifiers and confirm the repeated values and slopes around both ends. Leave traveling roots and one-time corrections outside this selection. If the hip now cycles but the foot crosses the midline, verify the mirrored axes, rest transforms and control pairs from behind. Replay with travel and inspect the planted toe.

## Test a mirrored stride beyond its last key

Extend playback on a working copy far enough to see contacts before, inside and after the shifted keys. Keep the original delivery range on record. With a 40-interval period and the receiving side keyed from 20 to 60, inspect the same phase at 6, 46 and 86. Then step across both ends of the keyed span.

- Compare the shoulder, wrist, individual toe angles and contact order in body space. If the early sample alone freezes, inspect backward repetition. If the late one freezes, check forward repetition. If the relative pose drifts farther on each stride, compare the actual period of each channel, including old breakdowns outside the shot.
- With root travel enabled, mark the planted pad against the ground during each stance. A repeating body-space pose can still slide. On level ground with constant speed, successive plants of the same foot should advance by the stride distance while each supported pad stays in place.
- A long preview may stop partway through a stride. Keep its jump back to the beginning out of the motion diagnosis. Check a complete cycle across its intended seam separately and restore the delivery range.

## Read weight transfer from a walk reference

Choose a steady shot with visible feet on terrain comparable to the intended walk. In the Movie Clip Editor, give the contact, back and neck drawings their own annotation layers on the clip. Check the current drawing frame against the playhead. A stroke from an earlier frame can remain visible over a later pose. Toggle the layer off to confirm the landmark. Keep a separate time base for each clip.

1. **Separate touchdown from compression.** Log first touch, first sustained support and the subsequent low point of the adjacent body mass. Score the diagonally opposite paw's departure independently. When a step looks weightless, compare the next few poses above the stationary toes. The lower limb can yield while the chest or pelvis continues to descend. Retain the measured delay as a fraction of the stride. Soft ground and hidden toes widen the uncertainty.
2. **Distinguish tilt from rise.** In a steady rear view, mark the two hips at the same instant. Compare their mean height with the difference between them. A rising loaded side and a falling centre can coexist. If a roll edit lifts both sides equally, check the control space and the parent translation. Check yaw from above when possible. A turn seen only from behind leaves the yaw estimate uncertain.
3. **Check local bending.** In profile, join the withers and rump again on each pose. Measure the signed distance from a consistent middle landmark to that line and divide by the visible trunk span. If the line tilts while this ratio barely changes, start with pitch. If the middle changes sides, inspect the existing deformation from both end controls before adding a bend. Reject measurements across a camera turn or a changing coat silhouette.
4. **Find both neck reversals.** Mark the chest crest and trough, then step through each until the neck angle reverses. In a quiet walk the neck may still be rising at the crest and stay level at the trough before dipping. Compare the two delays independently. Check the muzzle and eye line at playback speed. An active glance can override this passive response.

## Keep a planted paw still across the loop

**Align the movie at two events.** In the Image Editor, confirm the movie, frame range, Start, Offset and Auto Refresh. With one source frame per scene frame, source numbering starting at one, no wrapping and no retiming, the source index is `scene frame - Start + 1 + Offset` within the available range. If source frame 61 should appear at scene frame 5 with zero offset, set Start to -55. Step forward and check a second contact. A fixed error at both events suggests an origin error. A growing error calls for a frame rate, speed or edit check. Frame Dropping can conceal the actual contact during playback.

**Unwrap a stance before editing.** For a hypothetical 40-frame stride with contact at 34 and release at 9, read the release as frame 49. Support lasts 15 intervals. Work with a temporary contact at -6 and release at 9. Evaluate the pose at 0, carry the required local values to 40, and compare both sides of the seam before removing temporary keys in the working copy. Keep the toe roll near release. A short neutral-to-roll-to-neutral arc needs the surrounding quiet part of the stride or a Cycles modifier will repeat the roll early. Check each channel's actual key span. A control keyed from 20 to 60 has the same period as one keyed from 0 to 40. Move the foot, ankle, toe and any associated shoulder keys together when changing that limb's phase. Leave shared trunk motion on its own timing.

**Measure travel on the loaded ramp.** For straight steady travel with matching control axes, scales and fixed parent orientation, take two points on the linear part of a stable plant. If the paw moves back 0.30 m in 15 intervals relative to the root, the root should advance 0.02 m per interval, or 0.80 m per stride in this example. Linear interpolation controls the segment between the root keys. Linear Extrapolation continues that speed beyond them. Limit the travel to the intended shot and check the start position after flipping a slope. For a turning or accelerating root, solve the contact in world space at each frame.

**Diagnose a rear-only slide.** If the forepaws hold, compare the hind support rates before changing root speed. For a rigid flat plant with a stable IK pivot, place the viewport's 3D Cursor at the selected target at 34 and match the target to that world marker at 40. Verify the intended keys were recorded. Copy the corrected local foot value to 0, reset the marker from the target there, and check the continuation through 9. Retaining the old world marker across the reset would introduce a whole stride of error. During roll, track the loaded toe directly. A fixed ankle target can still produce a sliding toe.

**Separate reach from speed.** In a fixed view compare the limb angles at touchdown and departure. A correct range displaced forward calls for translating the whole longitudinal curve in value. Scaling the range changes the stance speed and requires another travel check. When adjusting chest rise, isolate the height channel, scale its values around Bounding Box Center and shift the baseline separately. Check the silhouette, joint limits, clearance between passing paws and the world position of each support point on consecutive frames over two strides.

### The paw moves in the middle of a plant but returns to its mark

Check the interior of both halves of a plant that crosses the loop boundary. For example, a 40-frame stride may have the same contact keyed at -6 and 34 while blocking. A copy of the right pose at 34 can still have a different outgoing interpolation from the key at -6. In Blender, inspect the interpolation on the key that starts each segment. Changing the last key alone will not straighten the approach to it.

Before removing the temporary range, record the longitudinal target values from -6 through 0. Compare them with 34 through 40 after wrapping. For a steady, straight root and a fixed aligned IK space, a change of -0.12 m in six intervals should give -0.02 m each time. A midpoint check alone can miss symmetric easing. Check at least the first and penultimate intervals as well. If the ramp should be straight, set Linear on the outgoing contact segment and check the continuation from 0. Leave the airborne return free to curve.

Verify the loaded pad against a fixed world marker after the edit. If the local samples already match and the pad still wanders, inspect the pivot, parent motion and constraints before changing interpolation. A rolling paw or turning body can require a curved target path.

## Fix a hitch as the hind paw leaves the ground

Start with three consecutive poses around the last loaded toe. Include the first airborne pose and the approach to the next plant. In a steady side view track the contact patch, the hock and the line from the pad to the claw. Compare the same landmarks on each side at matching phases. Slow footage helps establish the order. Use an aligned shot at the intended gait speed for timing. Slowing playback alone cannot change an angle in a given frame.

| Visible fault | Check | Adjustment to test in a working copy |
| --- | --- | --- |
| The toe creeps forward during roll | With root travel enabled, mark the final loaded pad on the ground. Check horizontal drift and vertical separation independently until release. | Correct the boot's travel and height on the affected poses. As pressure moves toward the toes, update which part of the sole bears weight. Check the lowest claw separately. |
| The toe holds but the hock catches | Calculate a motion path on the endpoint that follows the hock. Enable **Motion Paths** in Viewport Overlays. Look for a small reversal or a sudden change in point spacing at the hitch. | Check reverse toe rotation, ankle yield and the foot target in turn. Refresh the same path after each change. A path calculated in place needs a separate world-space plant check after restoring travel. |
| The path looks smooth but the paw snaps | Compare the change in angle over each interval. A large rotation can occur around a nearly stationary point. | If the reference shows the roll starting sooner, distribute some rotation into the previous pose while keeping the loaded toe stable. Check clearance through the whole turn. |
| The unloaded toes look rigid | Compare the direction of the toe with the lower limb just after departure and before landing. | Bracket the extra curl with neutral poses on its own control. Verify the actual keys. Clearing rotation can erase an existing offset if this control also drives stance. |
| The foot arrives on time but passes the support leg early | Compare the gap between the feet and the order of the passing hocks midway through swing. | Reshape the forward speed during swing while preserving both contacts. Check for a compensating rush into the next plant. |

**Check the landing as a chain.** Mark contact, deepest yield and recovery separately. Compare the angle of the segment below the hock to the local ground. The hock can settle while the hip on that side rises relative to the pelvis. Examine the motion already provided by the spine before adding a local hip adjustment. If support crosses the loop boundary, carry the loaded pose through the seam and release it at the measured event. Review again with travel, in profile and from behind, watching both pairs of paws.

### Compare the passing feet when the camera moves

Mark release and the next plant of the same hind foot in each side view. Compare matching fractions of swing. Measure the horizontal distance from the supporting toe to the swinging toe, positive along travel. Divide by the length of a flat paw in that shot. Keep this scale fixed during the roll. A camera pan moves both toes together, so the signed gap can reveal an early crossing even when the framing changes.

- If the contacts agree and the gap changes sign too soon, test a slower first part of the swing. Check the last few intervals for a sudden catch-up.
- If the gap is already wrong at release, inspect support drift, stride length and the identity of the planted toe before retiming. A rolling support paw, a turn or changing zoom can invalidate the comparison.

Check first contact and peak compression separately. Mark the paw, then follow the hock relative to that mark until it starts to recover. A stable pad with a brief decrease in hock height gives a timing target for the weight control. If the whole foot sinks, inspect the foot target and floor first. Use the observed delay at the working frame rate. A low hock in a single frame cannot establish the timing.

## Diagnose a pause at the top of a stride

In a working copy record the root travel channel's evaluation state. Mute just that channel for a stationary profile check, then restore it for the final plant check. A collapsed group may also contain lateral or vertical motion. Isolate the pelvic height curve and compare a visible landmark in the reference and the posed body at equal time intervals.

- **Check speed between the extremes.** Divide the height change by the number of frame intervals. Look for a short, faster drop around loading, a slowdown into the trough and a separately timed recovery. The reference determines where the steepest part belongs. A uniform increase in amplitude cannot move it later in the step.
- **Count frames near the crest.** A horizontal tangent at the turn is normal. Several nearly identical heights can look like an accidental hold. Check the neighboring values, adjust a crest or shorten its approach, and watch the profile at delivery speed. When moving a repeated crest include its matching boundary copy. Check the Active Keyframe time for fractional offsets introduced by clicking near an integer frame. Keep deliberate subframe timing.
- **Review pitch separately.** Mark the inclination of the rump at hind contact and release. Compare its reversal with the lowest height. Offset the pitch only if those events differ in the reference. A quaternion component has no direct degree scale. Check the evaluated rotation across the whole curve and inspect the other components. Restore travel and verify that the foot and knee still behave through the load.

## Check for a repeated lean on alternate steps

Mark each hind contact and the first clearly loaded pose that follows it. Compare the line between the hips from above for yaw and from behind for roll. Follow its midpoint from behind for lateral travel. The midpoint is a visible landmark. Estimating the whole animal's centre of mass would require additional data.

1. **Inspect the sign at equivalent events.** In a symmetric straight walk the height can repeat every step while the signed lean repeats only after both steps. If the same hip stays high on both loads, inspect the span of the repeating rotation curve. If its repeat ends at the other foot's contact, extend it to the next contact of the original foot. Check that the active property is a rotation and verify its effect on the posed rig.
2. **Verify the reflection centre.** For an isolated scalar with a known neutral value `b`, scaling by -1 along graph Y around a 2D Cursor at that value maps `v` to `2b - v`. A cursor error of 0.02 introduces a 0.04 bias. Check the editor's value display and normalization, the selected keys and both seam slopes. This operation only reflects scalar values. For coupled rotations or asymmetric controls, establish the intended opposite pose on the rig and inspect all quaternion components together. Restore the pivot after the edit.
3. **Time the transfer independently.** Track how long the pelvis stays over the departing side and where the fastest sideways travel occurs relative to touchdown. A brisk transfer may follow a quiet approach. Check both directions before changing the range. A sideways jump exactly at the loop boundary warrants a seam check first.
4. **Recheck the support width.** If the stance is wide throughout, compare the lateral paths of both paw targets at matched phases. In aligned, stable control spaces, translating a complete track in graph Y shifts its baseline while retaining its rate of change. Inspect the knee line, passing clearance and loaded toes after moving either foot. A narrower stance can make the original sway look excessive. Reassess its amplitude with the new base and replay with root travel restored.

### The walk closes cleanly but one hip moves faster

Inspect the time of each extremum on a signed lateral track. In a hypothetical 40-frame stride, left at 3, right at 22 and left at 43 close perfectly. The two transfers take 19 and 21 intervals. For the same displacement the shorter transfer has about 11 percent higher average speed. A value reflection cannot fix that timing difference.

Mark touchdown and the first loaded pose on both sides. For each side record the delay to the fastest lateral change and the delay to the extreme. Measure the first from differences of consecutive evaluated positions at a fixed frame rate. Use the same rear view and a stable frame of reference. A broad top may make the apparent peak ambiguous. Compare the times when the midpoint between the hips crosses the body centerline as a second check.

If matched supports and equal transfer times are intended, test the middle extreme at 23 and compare the spacing through both transfers. Recheck the planted pads and the hip line after restoring root travel. If the reference shows unequal support times, preserve that timing. Verify roll in the rear view and yaw from above separately. A clean loop and equal peak heights alone cannot establish symmetry.

### Split the drop from the turn of the pelvis

Choose two landmarks that move with the same part of the pelvis in a stable side view. Compare their midpoint height above the support surface and the angle between them at equal time intervals. Use the same ground reference throughout. If the line turns while its midpoint barely rises, inspect pitch before adding lift. A moving tail base or sliding fur can spoil this test. Confirm with the evaluated rig.

- **Height.** If both highs and lows miss by a similar amount in the same direction, offset the height curve first. Check the transition to standing. If the excursions are too small, scale values around the intended center of the walk and check that it stayed in place.
- **Rhythm.** For a delayed drop, identify the last slow interval and the first rapid one. Hold the measured height near their boundary and shape the descent toward the established low. Check the spacing of evaluated positions. Lowering an intermediate key speeds the approach to it but can slow the remainder or create a new dip.
- **Recovery.** Compare the last stride with the first sustained stance. Keep a smaller return when the animal absorbs the stop. Check the hind feet for drift and the knees for a sudden lock before approving the change.

### When the chest sinks too soon but reaches the right low

Pick two equal time intervals between the start of loading and the low. From a steady side view, measure withers height above the support surface at all three boundaries. Use a landmark on the trunk that the moving shoulder blade does not obscure.

Suppose the reference drops one unit and then three. The animation drops two and then two. Both arrive four units lower at the right time. Raise the intermediate pose one unit while preserving the endpoints. If the intervals have different lengths, compare distance per frame instead. Confirm the actual heights on the mesh, especially if the rig adds motion from a parent.

Step through the recovery separately. If the rise now looks abrupt, check the spacing around its fastest interval before reducing the whole excursion. Replay with the feet visible and compare the next contact independently, especially when a walk is ending.

### Check which end of the spine is moving

When the controls overlap in front view, switch to profile and locate the selected outline on the rig. Compare the viewport's active bone, the Graph Editor's action group and the full property path for the selected curve. A previously active bone can remain named while a different selection supplies the displayed curves. Check pinning and filters. On a working copy, test a small displacement on one channel at a time and undo it. Verify the response at both ends of the trunk before editing the stride.

From behind, mark the pelvis center and each upper thigh as a hind paw touches, takes weight and releases. Compare a pass with local hip motion held neutral to the combined motion. If a restrained pelvis roll becomes a sharp side tilt only in the combined pass, check how much of the rise is already supplied by the parent. Adjust the overlapping contribution while preserving the movement seen at the opposite hip. In profile, verify which part comes from the local turn and which from the lift. A short final support can require a different delay from the preceding stride. Check the planted paw and hock again.

### When the highs and lows match but the walk still floats

In a steady side view, track the height of the withers and the rump above the same ground line. For each landmark, choose three equally spaced poses on one descent. Keep the supporting paws and the start of the descent aligned with the reference. Compare how much height is lost before and after the middle pose.

For example, suppose the withers drop 1 unit and then 5 in the reference. A rig that drops 3 and then 3 reaches the same final height but loses the slow start. On a copy, raise the middle pose by 2 units in the measured view. Check the interpolated frames for a stall at the top or a new dip below the final height. A local control value may move the landmark by a different amount.

Repeat the measurement on the way up and at the other end of the trunk. The rump may already be recovering while the chest is still sinking. Replay the next support at normal speed. If one foreleg straightens on contact while the chest rhythm matches, test the blade on that side and check how it yields through the rest of support. Check both hind reaches from above after changing pelvic rotation.

## Separate shoulder movement from chest roll

In front view, mark both shoulder contours, two stable points on the rib cage and a point low on the sternum. Log the last pose before the incoming paw touches, the first sustained contact and the last pose before the outgoing paw lifts. Use anatomical left and right throughout.

- If one shoulder rises while the line across the ribs stays level, inspect the shoulder blade and upper leg first. Increasing chest roll here can make the opposite leg buckle. When fur hides the ribs, leave the amount of roll uncertain and check a second view.
- Follow the sternum across the space between the planted paws. It can still be nearer the outgoing side at touchdown. Compare its lateral excursion with the distance between the two paw tracks. Narrower tracks can turn a previously restrained shift into a lurch. Check each paw for drift and replay the passing pose for collisions before changing the sway. Avoid this ratio when tracks overlap in projection.
- Record the first visible response and the eventual peak separately. Scrub again after editing handles. A key just after contact can start a tilt that peaks considerably later. Read the evaluated rib line, especially with quaternion interpolation.

In profile, compare the back at maximum reach and again as the forepaw and hind paw pass. With the middle correction temporarily muted on a working copy, measure the remaining bend relative to the withers and rump. A similar error in both poses calls for a baseline adjustment. Errors of opposite sign suggest an amplitude or phase problem. Check the reversal times before scaling. Retain the existing motion when both poses already match within the uncertainty of the reference.

### Measure the bend in the middle of the back

In a stable side view, mark a point on the withers, one on the rump and one on the back between them. Use the same anatomical points on every pose. Draw a straight line between the two outside marks. At the middle mark's horizontal position, measure its height above that line, using a negative value below it. Divide by projected trunk length when comparing shots at different scales. The middle mark need not be halfway along the trunk.

Compare an extended stride with the pose where the near forepaw and hind paw approach each other. If the whole back rises but the gap stays steady, the end controls may already provide the lift. If the gap changes most during the passing pose, check when the middle control reaches its high relative to the feet and the turn of the pelvis. Compare both steps before repeating one correction.

On a working copy, reduce only the local middle correction and measure again. If the profile now agrees through both poses, the original correction was doubling motion supplied elsewhere. Check the loaded paws after restoring travel. A turn, an obscured landmark or fur sliding over the shoulder can change the apparent gap. Use another view before drawing a conclusion in those cases.

## The paw snaps forward just before landing

Restore forward travel. Mark the intended contact point at first touch and step back through the last three airborne poses. Measure the remaining horizontal distance from the same point on the paw to the mark in each pose. Compare these gaps with the footage. Check height separately. A paw can be nearly over its footprint while still descending.

For a fixed orientation and scale, measure both displacements along one forward axis. World advance equals root advance plus the change of the paw's position relative to that root. If the root advances 2 cm per frame and the paw should advance only 0.5 cm over the last interval, the paw must already move back 1.5 cm relative to the root. A stationary plant then needs 2 cm of relative retreat per interval. The furthest forward reach relative to the body can occur **before** contact, as the paw slows below the speed of the body.

If the last gap is too large, inspect the timing and tangent of the reach extremum before adding another landing key. Preserve the footprint and verify the first loaded intervals. When the paw rolls, a parent turns or a constraint changes space, sample the evaluated contact point in world space. A boot control's local curve alone cannot predict the path of the claw.

### Test a later landing without losing the last airborne pose

On a copy, mark the last clear gap, first touch and full load. Suppose they occur at 11, 12 and 15. If the paw rushes forward, try moving **both** 11 and 12 one frame later. Select the paired columns together or move 12 first into an empty slot. Include the foot target, pivot and relevant toe channels. Check hidden channels and destination keys before moving anything. An unchanged timeline marker can now name the wrong contact.

This trial gives one more interval to the approach **before** the last airborne pose. The gap from that pose to touch still takes one frame. If that last displacement alone was excessive, inspect the reach and height there. With full load still at 15 the paw now has two intervals to settle instead of three. Step through the evaluated wrist, pads and shoulder with root travel enabled. Reject a smoother swing that produces a hard catch, early pad flattening or a different footprint.

### Check for a sideways slip before the next lift

In front view, compare the center of support against a fixed floor mark through the entire plant. If an IK location curve links two slightly different levels, the paw can start drifting well before the first key on the second level. For a fixed control space, test moving that later level by the difference. Preserve the change needed for the next step. Shifting all later keys also moves the next footprint, so check that destination separately and preserve it if it was already correct. With a moving parent, derive the required local values from the floor mark at each sample.

### When one foreleg locks as it takes weight

In profile, mark the shoulder joint, elbow, wrist and supporting pad. Compare the last reach, first compression and the instant the opposite paw lifts. Watch the angle **at the elbow**. A planted pad can stay on its mark while a change of pastern pitch moves the wrist far enough to straighten the rest of the leg.

If the chest arc and opposite step already work, keep them as controls. On a copy, try a slight lowering of the affected shoulder at the load. Follow the elbow until the other paw lands. If the lock simply moves to the next pose, spread the correction over the loaded interval. Let the elbow open again as the limb unloads. Verify from an oblique view that the bend stays in the intended plane. Recheck this angle after edits to either end of the chain.

During a long standing gesture, compare the wrist tilt with the moment the chest actually drops. A slow drift across the entire hold can spend most of the available rotation before weight returns. If the reference sustains the tilt, carry it to the last supported pose, then time the return against the descent. Inspect the pads and the entry into the hold again at speed.

## Check the wrist through forepaw release

A trailing foreleg that looks too long can be a timing problem. Restore root travel and locate the last loaded pad, the last toe pivot and the first unobstructed gap under the paw. Compare the slope of the entire leg at each event. An extra interval of support can pull the shoulder far past a fixed toe. Verify the release timing before changing reach or stretch.

1. **Track two points.** Follow the tip against a ground mark. Separately calculate a motion path for a bone endpoint that follows the wrist. Confirm that the tracked endpoint coincides with the joint through flexion. A toe that stays put can coexist with an advancing wrist. A kink in the wrist path warrants a check of the load and toe controls together. Refresh the path after edits.
2. **Separate support from curl.** Check whether the paw starts rolling while the reference still shows a broad contact patch. Where the rig separates a ground pivot from free toe articulation, inspect both controls on each side of release. Preserve the loaded shape until the pivot takes over. Remove residual pivot influence in flight when appropriate for the rig, then check the claw arc again. A neutral local rotation can still inherit rotation from a parent.
3. **Measure two angles in profile.** Draw the forearm and pastern through the wrist. Compare their included angle and then the inclination of the pastern to the ground. A pastern can hang vertically well after the tightest fold. If the first angle matches and the second misses, check the direction of the whole limb before curling the toes further.
4. **Check the front view.** Mark the wrist and paw relative to the animal's midline. If the wrist arcs outward as the paw turns inward, shifting the entire leg sideways loses this change of direction. Separate lateral travel from rotation and verify toe clearance on the return. A different animal or camera angle can suggest a motion to investigate. Use the original stride for timing.

### When the wrist moves early and the toes still look stuck

Mark four events on the **same** short step. Record the first sustained wrist rise, the last grounded toe, the first clear gap and the next plant. Compare both the times and the intervals with the reference. If the wrist starts rising early but the gap appears on time, the paw spends too long peeling off the ground. Advancing the entire step would move a good landing.

On a copy, keep the gap and landing fixed. Reduce the first one or two changes of the foot control and let the wrist start later. Check the toe pivot at normal speed. If the first gap is itself late, address release timing separately. Refresh the elbow path over the same frames. A sharp change above a smooth wrist warrants checking the shoulder during the lead-in. Preserve a deliberate push and confirm that the supporting leg still takes the load.

### Align a separate frontal recording

Keep the main clip's contact times. In the Image Editor select the second movie and enable Auto Refresh. Pick a visible event such as the last supporting toe leaving the ground. Record the anatomical side, scene frame and displayed movie frame. Adjust the movie's Start until the same event appears at the chosen scene frame. Record Offset as well. Scrub away and back to check that the image updates.

Check the same paw at its next contact. If release matches but landing drifts, a constant start shift cannot align both. Check frame rates and stride duration. Compare poses at equivalent parts of the swing and retain separate timings for the clips. Confirm limb identity against a second landmark such as the other paw in support. Opposite forelegs can overlap in a frontal view.

Use the frontal movie to trace the forearm and the shorter line from wrist toward paw. Resolve forefoot tilt and lateral clearance there, then return to profile to verify lift height and the last gap before landing. Treat apparent angles from separate performances as evidence of direction. A precise 3D reconstruction would require synchronized, calibrated views.

### Find where a change in forepaw clearance comes from

At the same part of two swings, draw a ground line and mark the shoulder joint, elbow, wrist and lowest claw in profile. Compare their heights above the ground and the vertical drop from each point to the next. Use signed distances if a segment turns upward. Keep the scale and viewpoint fixed.

Suppose the claw clears by two fewer grid divisions in the second swing. If the shoulder also drops two divisions and the other drops along the chain match, check chest height and blade travel before changing the wrist fold. If the shoulder and elbow agree, check the drop from elbow to wrist and from wrist to claw separately. A change in toe angle alone can cost the last part of the clearance.

Trace the upper arm only where both ends are visible. Its angle alone cannot give paw height. Mark a range where the coat obscures the shoulder and use the rig joint on the model. For a shorter step into a stop, preserve the intended footprint and verify clearance from the front as the paws pass. Repeat the measurement after refining the chest.

### Check the last step into a stop

When the final footprint sits closer to the body than in the footage, keep a ground mark for the intended plant. Check whether the model can reach it with some elbow bend. Use the footage to assess the order of events. A longer reach copied from another stop can force the paw to slide back into position.

1. Identify the last gap, first touch and first broad support. If the toes arrive first, work backward from the supported pose. Keep the toe near its mark while raising the back of the paw. Check the toe pivot and any compensating toe rotation together. Look for a claw passing through the floor before the pad arrives.
2. Measure the pastern's inclination to the floor at touch and at each of the next few frames. Compare the change over each interval with the total bend. For example, successive inclinations of 50, 42, 40 and 39 degrees show the quickest yield in the first interval and the deepest bend in the last pose. Read the evaluated limb in a stable profile. A minimum on one quaternion curve cannot establish either event on its own.
3. If the foot looks rigid, inspect how much it yields immediately after touch. If it appears to collapse, check the total bend and sole depth separately. Play through the supported hold and verify the footprint again after refining the chest and shoulder.

### Trace a hitch at lift-off through the foreleg

Mark the last broad contact, toe pivot and first free pose. Plot the elbow and wrist over the same range in profile. A stair step in the elbow path can persist after the blade moves smoothly.

1. Compare the shoulder blade against the ribs. If it pauses then rushes backward over a few frames while the torso continues forward, check the intermediate rotation keys. Spread the retreat over the intended interval. Preserve the turn into the next reach and confirm the result after the chest pass.
2. Check shoulder height, fore-and-aft travel and rotation independently. Identify the local channels from the evaluated motion. Graph Editor locks protect curves during editing. They do not remove their animation. Leave unrelated channels intact, especially quaternion components and lateral adjustments used to clear the rib cage.
3. If the blade tracks smoothly, keep its curves fixed on a working copy. Reduce the change of pastern angle over the suspect interval, recheck the toe pivot, then adjust the airborne IK target only as needed. Compare the last supporting claw against its floor mark each time. A motion path can locate a jump, but several controls can produce it.
4. Refresh both paths after each test. If correcting the wrist recreates the elbow hitch, return to the last good pose and divide the change across adjacent poses. Keep the distinct rise at takeoff. Check for a claw entering the floor or an early sideways slip when viewed from the front.

### If the wrist jumps sideways just after contact

In front view, mark the center of the loaded pad and the wrist at first touch, one frame later and after the paw settles. Measure the wrist's lateral distance from that pad at each pose. Use a fixed ground point to check the pad itself. Toe spreading can move an outer claw without moving the center of support.

If the pad holds and the wrist briefly swerves, test a small change of lower leg rotation on a copy. Check where the active pivot lies. A pivot away from the contact can pull the toes off their mark. Refresh the path and check the elbow, inside edge of the pad and claw clearance in profile and from above. Keep a sustained lean into the new support when the body shifts that way. Recheck once chest and shoulder timing are settled.

## Diagnose an elbow pop at touchdown

A convincing wrist response can expose a sudden change of bend farther up the same leg. Step from the last airborne pose through first contact and the next two loaded poses. Include the end of the previous cycle if contact falls on the loop seam.

1. Locate points that follow the actual elbow and wrist. For auxiliary bones, verify which head or tail stays on the joint as the limb folds. Calculate both motion paths over the same interval. Compare the changes in dot spacing within each trace at the same instant. The two joints cover different distances.
2. If the paw snaps flat while airborne, inspect the final tilted pose and the next key that returns it to neutral. On a copy, test easing the turn toward the established landing. Preserve the plant and evaluate the complete rotation, including every quaternion component. Check the innermost toe from the front and the lowest claw in profile.
3. If the wrist moves smoothly but the elbow jumps near full reach, inspect the distance between shoulder and foot target. A small change near extension can consume the remaining bend. While airborne, test a slightly shorter reach. Once the pad is planted, keep it fixed and test a small shoulder adjustment that leaves room for the elbow to flex. Use the rig's actual axes and check the chest silhouette.
4. Refresh both paths. Carry the corrected local contact pose through the loop and watch the first loaded interval again with travel enabled. Reject any fix that moves the supporting pad, shifts the hitch by one frame or produces a shoulder surge. Confirm at playback speed with controls hidden.

A straight line in one camera view gives no reliable joint limit. Compare the projected bend from a second view before changing a rig constraint.

### Separate the last paw adjustment from the next gesture

Follow the sternum through the first apparent stop. Mark the final paw release, replant and transfer of weight. If the animal takes a small extra step as it lifts its head, check for a brief rise and settle of the chest inside the longer climb of the muzzle. From the front, verify that the sternum moves toward the supporting side before the other paw leaves. A camera cut or a rise confined to the neck gives insufficient evidence for an extra bounce.

After deepening a settle, measure the return to the next established pose. A rise of 2 cm over four frames becomes 3 cm over the same four frames if the low drops 1 cm. Average speed increases by half. Softening the first handle alone can concentrate that extra travel just before the next pose. Compare the largest single interval before and after the edit. If the gesture must start on the same beat, test a shallower settle first. Keep the paw timing fixed and check the supporting elbow through the whole return.

### Check for overreach after changing the chest

A shoulder that rises with the chest can pull a planted foreleg straight several frames after a good landing. In profile mark first contact, the peak of chest lift and the moment the other paw clears the ground. Track the blade relative to the ribs, then the elbow relative to a fixed pad. Check the bend from an oblique view as well.

1. Keep the intended chest gesture and support point. On a copy, lower the local blade slightly at the first pose that loses bend. Check the neighboring poses. Preserve the earlier blade rise that accompanies loading if it still reads well. Inspect the withers for a new dent.
2. If the elbow hesitates during the next reach, plot a verified elbow endpoint. Compare the blade's backward turn during stance with its forward return. A flat local curve at the tracked joint can coexist with a kink inherited from the shoulder.
3. When several small corrections compete, preserve the two sound poses bracketing the hitch. Test removing only the intermediate corrections on a duplicate action. Check affected channels, neighboring handles and the complete rotation. Restore an intermediate pose only when a specific contact, silhouette or change of direction is lost. Refresh the path and compare at speed from both sides.

## Check head height against support

Start with footage where the camera holds still. In the Movie Clip Editor choose a contrasting skull feature that stays visible, such as the fur just outside the eye. Display both tracking boxes. Fit the pattern tightly to a distinctive patch and give the search region room for the largest displacement between adjacent images. Step through the worst turn, a blink and both height extremes. Split the track where it slips. A smooth line on a moving eyelid is poor evidence of skull height.

- Mark first visible forepaw contact, the nearest crest and the following low point on each side. Divide each signed interval by the time between contacts of the same paw. Use that fraction of the target stride when frame rates or speeds differ. Give a range when snow, fur or occlusion hides the first touch.
- Compare a second point along the skull. Similar vertical motion suggests a common lift. A change in the angle between the points suggests pitch in a side view. Perspective, turning toward the camera and camera motion can all distort this inference. Check a static background feature and use another view when uncertain.
- Set the neck base rhythm first. Fit the middle and head resting angles separately before tuning their excursions. Write down each peak relative to the base. Two successive small delays add up. Recheck the evaluated eye path against paw contact after changing the chest, neck or head. If the nose dives while the eye timing is good, reduce the distal pitch before shifting the whole rhythm.
- Inspect the muzzle direction and ear line from the front. A turn and a following tilt may read at different times. Confirm anatomical left in profile, check the local axes and inspect the actual pose after a mirrored paste. A locked channel can leave a partial pose.

### Read the eye track in time

Save the walk range before fitting the scene to a reference clip. Record the clip frame at a forepaw contact and the frame on each side of the nearest vertical reversal. Step in increasing time even if the animal crosses the screen from right to left. A marker path plots two image coordinates. Its horizontal spacing shrinks as the animal slows or turns toward the camera. Counting pixels along that line can give the wrong delay. Use the numbered images and check the marker against the same background landmark. If several images share a flat top, keep that range for the crest.

For example, suppose support alternates every 12 intervals. An eye high one interval before contact and a low four after it leave five intervals to fall and seven to rise to the next high, provided the other side repeats that pattern. In a slower version with 24 intervals between supports, try ten down and fourteen up. Centering the low halfway between highs would push it two intervals late. If the two sides differ, map each against its own contacts. Restore the walk range and check the visible eye on the complete rig through the first and last step. The neck control can reach its low before the eye does.

### Check whether two neck controls follow the same beat

Record the frame of one recognizable low on the neck base, middle and head tracks. Measure each delay from the same event. Suppose the base reaches its low at 8. Pasting that group twice at the same time and moving both copies two frames later puts both lows at 10. The middle follows the base by two frames and the head follows the middle by zero. A sequence of 8, 10, 12 requires another two frames on the head. Check the actual key times after paste because its time offset can change the starting point.

Both patterns can work. Watch the eye relative to the shoulder and the nose relative to the eye at delivery speed. Parent motion may already carry the head through the turn. If trying the longer delay, preserve the upcoming look and compare how far the nose moves in each remaining interval. Revert the extra delay if it adds a second nod or forces the nose to catch up in a single frame.

### When the walk flows into a deliberate look

Preserve the last walking low and the first intended look pose before delaying any keys. On a duplicate action, test the walking rhythm on the middle neck and skull separately. Confirm that their local axes and rotation modes agree with the source. Set each resting angle and excursion independently. A matching quaternion component alone cannot transfer the full orientation.

After each delay, count the intervals from the last low to the first look pose. Moving a low two frames later while keeping a six-frame rise's destination fixed leaves four intervals. The same angular change now requires fifty percent more average speed. If the muzzle jumps, start the deliberate turn earlier or reduce the last dip where the reference supports it. Check the chest, neck base and head in sequence. Preserve any independent gaze change, check the throat outline and replay through the join with the feet visible.

### When the face turns before the animal takes weight

Watch the approach from the front with both paws visible. Mark contact, the chest moving over that paw, the nose crossing the chest centerline and the widest turn. Label left and right from the animal's perspective. A glance at a target can lead the chest. If this turn is a passive response, match its delay to the transfer of weight you see in the footage.

If the face still catches during the lift, calculate the skull control's motion path. Follow the numbered points around the catch. A small loop from the front can be a smooth path through depth. Check the same frames from above and in profile. If the muzzle actually reverses without a matching change of intent, try delaying just the turn at the neck base. Refresh the skull path, then check the nose and eyes on the mesh. Keep the adjustment only if the turn reads more clearly and the final walking nod still leads naturally into the lift.

## Let one look last across several strides

Keep a reusable walk and a separate editable copy or masked attention layer. For a phase-shifted action, record evaluated poses around both ends before trimming. Capture boundary values, wrap overflow by a whole period and compare samples on either side of the join. Check location and all rotation channels. A quaternion scalar near one can be outside the graph view when the other components are near zero. Check sign continuity and compare normalized orientations and angular speed. Repeating curves can change period when the outermost keys move.

Choose a reason to turn and a target. Anchor the moving walk at departure and at the intended return phase. Ease into the look, let the target move relative to the advancing animal and allow a small correction during the hold. Keep the support rhythm underneath. Check the following failure cases in playback.

- A one-frame snap after the turn can come from an old stride key just beyond the new pose. Inspect the neighboring keys and automatic keying on hidden tracks. Remove only conflicts in the working copy.
- A frozen muzzle between two matching turns can survive perfectly smooth handles. Follow the target through the hold while retaining the inherited nod.
- A twitch on return can come from restoring a neutral pose at the wrong gait phase. Compare with the unmodified walk at that instant, including the next sample. Play several strides with the gesture enabled and disabled. The paws should keep their contacts and the look should occur only when motivated.

### When a single look reads as two glances

Mark arrival, the middle of the hold and release. Watch the muzzle from above with the chest and target in view. If it turns toward the target twice and faces forward in between, check the copied walking keys inside the hold. Two matching poses can bracket a whole unedited stride. Clamping the endpoint handles will still take the head through those interior poses.

On a copy, protect the entry and return, then isolate the lateral shift, turn and tilt involved in the look. Inspect each key between arrival and release. Remove only the competing walk accents. Recheck the complete rotation, including any keys created on hidden channels. Preserve the nod when it still fits the reference.

Restore travel before judging a hold. For a stationary target beside the path, compare the direction from the head to the target at all three instants. As the animal draws level, a fixed turn relative to the chest can let the target slip behind the muzzle. Adjust the follow or release the look earlier. The muzzle shows head direction. Verify the actual eye aim separately, especially when the eyes lead the turn.

### Review the stride and the longer action together

Before applying Cycles, sort tracks by what should repeat. For example, a 24-interval walk with one glance in four strides has two useful boundaries. Step across 24 to check the paws and across 96 to check the whole pose. Count the glances over the full interval. If the head turns four times, inspect the actual key range of the head, neck, ears and face. If the gaze is a one-time response to the player, keep that action outside the repeating set.

Check the advancing root separately. An ordinary repeat on a sloping travel curve can produce a sawtooth and pull the whole animal back at each stride. Undo that repeat on the travel channel and restore the intended displacement. Verify that a planted toe stays over the same ground landmark across a stride boundary. At the longer boundary compare the pose and the change in orientation on either side, allowing for accumulated travel. A viewport rewind at the end of the preview is a separate event.

## Distinguish ear carriage, flexion and listening

For mobile ears, check three things on the same stride. Compare the opening and rim relative to the skull at rest, the tip response after weight transfer and the change of aim toward a stimulus. A swept ear in one clip may supply good timing for a dip while expressing a different attitude. Record which observation informed each choice.

1. Check the resting angle in profile and the opening from the front. Copy a timing pattern to a second joint only after accounting for inherited rotation. If the rim folds or the opening pinches in a three-quarter view, inspect the child's resting twist before reducing the swing.
2. On a working copy, compare a normal step with the child held at its reference pose. Check the base separately. Record and restore any temporary mute states. Hiding a curve changes visibility. Muting it changes evaluation, and isolating one quaternion component can change the effective pose. Verify the complete rotation with all intended channels restored.
3. If the ears bounce too far, narrow the passive beats about each side's own resting level. Exclude the intentional turn and its entry and exit keys. If the excursion reads well but the entire silhouette leans forward, correct carriage separately. Recheck the joins in profile.
4. For a listening reaction, let the nearer ear orient before the head completes its look. Check when the movement actually starts. Allow a small continuation into the hold and time the return independently. If the ear snaps back, inspect the first surviving stride key after the hold. Widen the interval before changing the handle type. A clamped curve alone cannot add time.
5. Mirror shared mechanics before adding asymmetric gestures. A second full mirrored paste can erase the other ear's response. Check both ears at the intended viewing distance with the head moving and verify that attention reads without overwhelming the walk.

### When two different ear gestures still end together

Play through the release with both ears visible. For each side mark the first change in the opening relative to the brow, the fastest part of the turn and the first ordinary dip after recovery. Different end keys can still put both fast turns on the same beat. Check from above if the muzzle sweeps past the camera.

- **Both rims turn together.** If the reference calls for independent attention, delay the departure of one ear and check how much time remains before its next step key. If the fast sections still coincide, compare the intermediate poses and the tip control. Retiming the base alone can kink the rim. Preserve a deliberate paired response to a common sound.
- **The delayed return lands on the wrong beat.** Compare the opening to an ordinary step at the same support phase. A key copied from the earlier release can put the tip high when it should be dipping. Restore the receiving step's pose and direction of travel, then blend the release into it. Keep the subsequent steps in place.
- **The turn barely registers.** Compare the starting attitude to the strongest listening pose. If the latter already reaches the intended silhouette, adjust the earlier carriage. When that earlier pose crosses the loop boundary, check both ends and their adjacent samples. Preserve any small variation under the hold.

If the rebound remains hard to place, compare four versions of one ordinary step on a copy. Play both controls, hold only the tip at its local rest pose, hold only the base, then hold both. A tip held locally still follows its parent. If the rim keeps moving relative to the skull with both held, inspect other influences such as constraints and skin weights before editing either curve. Restore the action and verify the entry, release and next step at shot size.

### When a pasted pose lands late

On a copy, compare the intended hold boundary with the frame of each pasted key center. Zoom in until you can distinguish centers from handles. The playhead can sit on the target while several centers lie one frame farther along.

If the whole group is late, shift only the new centers by the measured difference. If one chain is late, inspect its source timing and selection first. Keep intentional offsets. Compare the pose one frame before the boundary, on it and one frame after it. Then check the interval to the next fixed pose. Delaying two recovery keys together gives the approach more time and takes time away from the exit. Watch for a new snap there.

### When folded ears open during a held call

Watch the rim against the back of the skull through the lift, sustained call and descent. If the rim opens during the hold, compare the base and tip against the same skull landmarks from behind. A turning head can change the visible opening even when all the local rotations agree.

1. On a working copy, reveal hidden curves and clear selection filters for both ear chains. Count the controls from base to tip on each side. Check which rotation channels actually received a key at both ends of the hold. A flat root curve can hide a tip still interpolating toward its recovery pose.
2. If a transfer was incomplete, preserve the two entry poses and the later recovery before editing. Restore the intended hold on the affected channels from the same side. Check the middle for intervening keys and handle overshoot. Replay with all channels active and view the far ear from the opposite side.
3. Once the fold stays in place, compare the first rise of the rim with the first drop of the muzzle. They can happen at different times. Keep the ear swept back through the early descent if the reference supports it. Add any deliberate shift during the call separately and check it at normal speed.

## Recover a blink that disappears during a turn

A sharp dip in the lid curve can put the lids together for a single sample. At the viewing size and frame rate of the shot, that closure may read as a shimmer.

1. Mark the last open pose, first complete seal, last complete seal and recovered gaze. Watch the lid margins with the face controls hidden. If a sliver of eye stays visible at maximum closure, inspect aim, deformation and the lid controls before changing timing.
2. For a seal that vanishes too quickly, keep the approach intact. Move the recovery later and copy the sealed pose to the new end of the hold on both eyes. Inspect the interpolation inside the hold. Compare the **same frame** just after first closure in both versions, then watch the turn at delivery speed. Stop extending the hold if it conceals the change of gaze.
3. When placing another blink near a change of attention, copy only the intended lid channels with their open boundaries. A copied head or aim key can interrupt the turn. Check the new open pose against the gaze at that instant.
4. Watch several strides and a full wrap. If the blink announces a particular footfall every time, review the placement in the longer action. Where a runtime system also triggers blinks, give the event one owner and test overlapping requests. A recorded viewport cannot establish runtime behavior.

### Keep a hind paw loaded until the intended release

When the paw peels off too early, mark the last fully supported pose, first roll over the toe and first airborne pose. Check the actual pad against a floor mark with travel enabled. In the Graph Editor, find the preceding key on the foot target itself. Other controls may already have keys between these events.

1. If the preceding foot key is far back, changing the roll pose can move the foot through much of the hold. Before editing, key the existing evaluated target pose at the intended start of the roll. Inspect the channels included in the insertion. Recheck the hold between keys for unwanted curvature.
2. Try the rig's toe pivot first. If the hock still changes direction abruptly, adjust the foot target in small steps. Compare the hock path and the last loaded toe together. A smoother hock arc that lifts the toe early needs another pass.
3. Check the next landing separately. If contact reads clearly but the lower leg snaps into full compression, preserve the initial touch. Let the load rotation continue into the following support pose and reduce the amount already spent at the intermediate key. Verify the actual hock angle and pad height. A quaternion component alone cannot show the direction of the joint.

Compare at delivery speed. The duration of load transfer depends on the step and on the deceleration into a stop. Check each placement individually.

## Keep paw response tied to load

Mark first contact, full support, unloading and the last toe leaving the ground. In a fixed front view compare the outer toes with the middle pair. From the side follow the pad and claw tips against a ground line. A paw approaching the lens grows even when its toes stay together. Check the gap relative to paw width at comparable angles. Record uncertainty when fur or loose ground conceals the pads.

| Symptom | Inspect | First change to test |
| --- | --- | --- |
| The paw looks hard despite a planted leg | Pad height between first touch and full load | Compress the sole locally through loading and release it as support ends. Recheck claw clearance. |
| The paw fans open in the air | Spread against first contact and the pad curve | Delay the intermediate spread pose while retaining the contact and loaded endpoints. The two sliders may move in opposite directions. |
| The response arrives late although the poses are right | Distance traveled in the first interval | In the Graph Editor use Individual Centers to shorten a long horizontal departure handle. Verify the key center stayed fixed and inspect the tangent across the wrap. |
| The digits seem to drum throughout stance | Each toe in isolation, then the combined silhouette | Reduce the late rebound first. Bring the digits back to neutral and bound the quiet section with matching keys. Keep any contact variations small and independent. |

Filter by property and control. A search for an axis can show location and rotation together. A quaternion component is not an angle. Check the resulting orientation of each toe when editing it. Restore hidden channels before checking the loop.

### A paw can react late and still open too early

Watch the same landing at first touch, one sample later, halfway into loading and at full support. Record pad depth and outer claw spacing separately. If the pad barely responds on the first sample and the digits reach full spread before the leg settles, the two observations call for different edits.

1. With the first touch and loaded poses fixed, shorten the outgoing horizontal handle on the sluggish channel in small steps. Check how far the first sample moved. Restore the graph pivot afterwards.
2. On the spread curve, keep some opening in reserve at the intermediate pose. Check that the digits continue to separate as weight arrives. If the paw looked wider only because it moved toward the lens, repeat the comparison in a fixed orthographic view before editing.
3. Check the next three contacts of this same paw. Write down the delay from each touch to a clearly identifiable point in the opening. A constant delay suggests placement or easing. An increasing delay suggests different periods. For example, keys at 5 and 29 span 24 intervals even though there are 25 numbered poses including both ends. A second run spanning 5 to 30 falls one more frame behind on each repeat.

Compare actual key times, including the first and last keys outside the cropped view. This period test assumes a steady repeating stride and matching playback rates. During a deliberate stop, compare load transfer at each placement instead.

### Measure how much of the paw response has already happened

At first touch, partway through loading and at steady support, measure outer claw spacing from the front and pad thickness in profile. Keep the view and scale fixed for each set. For each measurement use `(current - touch) / (loaded - touch)`. This lets you compare the timing even when one distance grows while the other shrinks.

For example, a width of 20, 26 and 28 units gives 75% of the spread at the middle sample. A thickness of 10, 9 and 6 gives 25% of the compression there. If the reference shows the opposite order, check the intermediate poses before changing the endpoints. Test less spread and more compression at that instant, then inspect clearance at the claws and replay through the next release.

Keep the absolute measurements as well. A deeper final press can reduce the fraction without changing the early pose at all. Skip this calculation if the endpoints are nearly equal, the paw turns out of view or fur obscures the sole. Check an overshoot against the footage before correcting it. These fractions measure changes in shape. They cannot establish contact force.

### Transfer a paw response in two passes

1. **Check the destination property.** Keep a copy of the receiving action. Match the sole, spread and each digit by function, local axes, rotation mode and neutral pose. Use flipped paste only across verified side pairs. A forefoot and a hindfoot can have different names or axes on the same rig. If a fan control inherits the sole curve on a dormant axis, undo the paste. Transfer the matching property separately and inspect its evaluated motion. Keep quaternion components together for a matched rotation. Repose when bases differ.
2. **Check the destination time.** Give each source curve the same period and both boundary poses. Locate first contact on the destination leg. Shift the entire response by the difference between the two contacts, including the end keys. For example, if contact moves from 4 to 13, a response spanning 4 through 28 now spans 13 through 37. Both periods are 24 frames. If support duration differs, also retime the loaded hold and release.

Watch through the wrap and another full stride with root travel restored. A correct shape on the wrong beat points to timing. A slider moving sideways while the fan stays narrow points to channel mapping. If the whole paw travels over the ground during support, check the leg target and root before refining the digits.

### Recheck the paw after moving a landing

A marker can still point to the old contact. Find the last visible gap and the first stable contact in the evaluated pose. If both poses need to land one frame later, move the pair together or move the later keys first to free their old time. Check the foot and toe controls for an accidental collision of keys. Follow the approach into the flat part of the travel curve for a hitch introduced by the new spacing.

- In front view, compare the distance between the outer claws at touch and during full support. If the toes spring apart, let the opening continue farther into support. Inspect closing on release as a separate movement.
- In profile, follow the pad thickness and the floor contact. If the pad collapses too deeply, reduce compression at the loaded poses and check the keys that follow. A retained neutral key can briefly release the pad while the body still bears weight.
- Verify the sole control's stored channel on this rig. A vertical move constrained to global Z in the viewport can change a local Y location curve. On a working copy, compare the evaluated channels before and after a small move, undo the probe and select the property that drove the pad. Confirm that the leg target stayed planted.

Replay once close and once at the intended viewing size. The toes can continue spreading after the pads have begun to compress. Use the load and release to time each response.

### Check the direction of each toe spread control

A mirrored control can close the toes as its partner opens them, even when both channels have the same axis label. Test a narrow airborne paw and a weight-bearing paw on each side. Match the viewing angle and compare each outer claw to its nearest middle claw. Note the channel value for each pose. A foot already on the ground at the start of the shot may need the open pose immediately.

- If both feet open under load but one opens too soon, adjust the timing against that foot's contact.
- If one foot closes as it takes weight, test a small change to its spread control in both directions on a copy. Map the narrow and loaded poses to the values that work on that side. Negating the whole curve assumes a zero center and equal travel in both directions.
- Inspect the sole separately in profile. Both pads may compress in the same channel direction while the two fans use opposite directions. Verify that the heel, toe contact and leg target stayed put during the spread test.

Check the first and last loaded poses and one frame of release. Stop if the outer toes cross, curl under or slide along the ground.

### Diagnose a delayed pad response

Step through the last visible gap, first touch, first visible compression and full support. Log the first frame of each. Keep the foot target fixed while testing the sole control. A long horizontal handle can leave the pad apparently rigid for several frames even when the start key sits on contact.

- If both the onset and full depth arrive late, test moving the two keys that bound the compression ramp earlier by the same amount. Preserve the time of the next release.
- If full depth already lands on time, keep the key centers and shorten the departure handle or adjust an intermediate value. Recheck the neighboring hold.
- Compare the last airborne pad thickness to the relaxed shape in a matched view. A shifted ramp can compress the foot in the air. Undo the shift if the pad visibly flattens before touch. Verify the second landing separately when the animal is braking.

Replay close and at delivery size. If the sole responds on time but the limb still looks stiff, check the wrist and pastern settling before increasing pad depth.

### Check the key after a sideways slide

A paw can start drifting midway through support even if the key at first touch is correct. Follow the pad center and a second point on the paw against a fixed floor mark. If the toes alone move, inspect the fan or pivot. If both landmarks slide together, check the lateral position of the foot target through the first key after the drift.

- On a copy, identify the local channel that drives travel across the body. Look for two level holds joined by an unintended ramp while the pad stays loaded. Verify the parent space is stable and the surface is stationary.
- Decide where the next footprint belongs. If all later poses share the same wrong offset, select the later group on that one channel. Shift its values together until the two loaded holds agree. Inspect the join magnified and make sure the next swing retained its relative travel.
- If the next footprint was already correct, limit the correction to stance and restore the original target during flight. Check the curve on both sides of the corrected keys for overshoot. For a turning foot or moving platform, follow the contact patch relative to its support.

Replay past the next landing from the front and above. Check the lateral gap to the other leg, the elbow bend and the new footprint. A flat local curve alone cannot prove ground contact.

## Check why a walk feels sluggish

Play the whole animal small enough to see the legs, spine and head at once. Ask a fresh viewer when the movement changes character. Keep the cadence fixed for the first comparison.

- **The rump stops abruptly.** In top view mark the midpoint of the hips at equal intervals. Find the last large sideways step before a cluster of almost stationary points. If it occurs before the true reversal, inspect that intermediate key on the lateral track. On a copy, move its value slightly toward the preceding pose and try Auto Clamped handles. Keep the reversal time and position. Confirm a gradual reduction in spacing on both sides of the stride.
- **The paws skim the surface.** Compare the lowest toe at the last two airborne poses and at first touch. A high swing peak can still end in a long low glide. If the reference carries the paw higher into the approach, lift only the airborne segment, keeping contact time and position. Inspect the pasted curve at both joins and check each paw against its own ground plane. Stop if a new vertical snap appears.
- **Both forelegs stretch at reach.** Compare equivalent points half a stride apart in a symmetric walk. If both legs run out of bend and both paws land correctly, test a small downward offset of the chest height curve on a copy. Keep its timing and range. Recheck shoulder shape, elbow bend under load, the lowest chest position and world contact. If the problem occurs on one side only, inspect that limb and its target first.

### When a shuffle turns into a stomp

A higher approach and a deeper bend under load can each help in isolation. Together they can turn a light step into a stomp. Save the original curves and compare four versions of the same contact on a copy. Keep speed, ground, travel and camera fixed. Use complete poses if the controls are coupled.

| Version | What to compare |
|---|---|
| Original | Mark the last two airborne poses, first pad contact, lowest joint position and start of recovery. |
| Higher approach only | Track the lowest toe. If most of its descent now happens in the last interval, reduce the late lift and keep the intended swing peak. |
| Deeper yield only | Follow the joint above the planted pad. If it keeps dropping after the body has begun to unload that side, check the timing of recovery before deepening the bend. |
| Both changes | Watch the full silhouette at speed. If the hard impact appears only here, try a smaller change on one side of contact at a time. |

Confirm that the contact frame and ground point stayed fixed in all four versions. If the pad slips, the comparison cannot isolate impact. Check the support first. Before transferring the revision, compare the opposite limb at its own landing and inspect the next repeat. A visible bend is evidence of a pose change. It does not measure force.

### When a smooth swing still feels slow

Compare the last loaded toe, the passing pose and the next contact in a fixed view at matched speed. If the foot leaves earlier than the reference but lands on time, it may be spending too long in the air. Pushing it farther forward halfway through the swing can make the approach look better while the early departure remains.

Mark the toe against the floor. On a working copy, preserve contact and keep the first free poses a little farther back. Let the distance between successive positions grow into the reach, then decrease into the plant. If the claw rises vertically and seems stuck, allow a small forward component immediately after release. Check for an isolated jump between two path dots before accepting the faster middle.

Trace a point near the paw and one at the hock over the same frames. Fix the roll and lift at the paw, then check the joint above again. Adjusting a reverse toe pivot can alter both arcs. Watch the toe against its mark through the loaded frames and replay the entire body at the original speed.

### Locate a corner in the hind leg path

Display the hock and a point near the base of the digits over the same short span. Verify where the chosen bone heads actually lie. A control drawn over the joint can have its origin elsewhere. Mark both positions at every frame around release in a fixed side view. Follow the lowest claw separately.

- Draw the line from the lower point to the hock at each frame. If both points advance by the same additional distance and their separation and angle stay steady, inspect the shared travel and its timing first.
- If the lower point follows an even arc while the upper path makes a corner, compare how far that line turns in each interval. For example, a change from two degrees per interval to nine and back to two identifies one interval to check against the footage. A burst of rotation may be intended as the leg unloads.
- On a copy, vary the reverse toe rotation slightly at that interval. Refresh both paths and inspect the planted tip. Reject an edit that shifts the hitch to the lower point or sends a claw through the ground. If the apparent length of the line also jumps, inspect the leg from behind for a turn out of the viewing plane before attributing it to stretch.

## Isolate a bump above a loaded shoulder

With the camera fixed in profile, follow three nearby points along the surface above the shoulder blade. At contact, maximum load and recovery, draw a line through the outer two and compare the middle point's distance above it. A smooth distance through a large rise suggests the whole area is moving together. A sudden change on only one side calls for a closer look at the local deformation. Check from above for a turn that could change which vertices form the outline.

On a duplicate, test the smallest correction available at the blade and compare the wire spacing on either side. Keep the existing paw plant. Recheck the elbow angle and wrist roll after each chest adjustment, then replay with the coat visible. A change that fixes one outline by straightening the loaded leg needs another pass.

## Test shot timing without moving every key

1. Record the action name, frame range and two visible events, such as the last paw plant and the start of a call. Check the evaluated pose at each end. In a working copy, push the action down to an NLA strip. Replay at its original scale to catch unexpected contributions from other tracks.
2. To change just the call, split at its boundaries. Scale that strip in time about its start. A 24-frame interval stretched to 30 frames takes 1.25 times as long and plays at 80% speed. Move the following material six frames later if the preceding timing must stay fixed. Check any separately timed face, root, audio and event tracks.
3. Step across each join. A held pose can conceal a gap between strips. Check displacement on both sides of the cut, then watch the whole shot for a speed jump or a sliding paw. Compare the same two events with the original and clear the trial scale or restore the working copy if the test fails.

Select the strip to adjust its timing. Enter **Tweak Mode** to change keys in its action. Check the action name and users first. Two strips with different names can still share the same action. Make a separate action copy before a pose edit intended for only one use. Exit Tweak Mode and verify the evaluated shot again.

## Check the chest and belly through a stride

Use a wire overlay in profile to follow a row of edges from behind the foreleg to the belly. Compare each maximum reach with the passing poses. Check the underside for lateral drift. A chest pulled tight only at extension and an abdomen that stays rigid relative to the ribs can share a cause. Rule out excessive limb reach first.

On a working copy with a suitable belly control, test a small displacement toward the reaching side and a slight forward turn. Compare with the original wire spacing. Check the opposite reach separately and close the cycle at the first pose. Set the intervening poses near the original resting shape. If the belly now pumps with every step, move only the intervening values closer to the reach values on the responsible channel. Scaling the entire curve can undo the correction at both reaches. Confirm the actual direction in the viewport and recheck the outline with the wire hidden.

### When the flank edit disappears on playback

On a working copy, pick a pose where the change should be easiest to see. Mark a cross section just ahead of the thigh. Keep the same pose and compare the width and depth of that section from two angles.

- **The value changes but the surface stays still.** Confirm the visible mesh owns the relative shape. Check the enable box beside its name. A muted key can still display a value of one. With the key enabled, compare zero and one against its reference shape. Check any vertex group limiting its effect.
- **The width changes until you scrub.** Look for a scale curve on the control that widens that section. A keyed lift can coexist with an unkeyed scale change. Check the keying set, key the intended scale at rest and at expansion, then leave and revisit both frames. Verify which axis changes width on this rig.
- **The edit reads only on the unposed mesh.** Restore the intended armature and subdivision evaluation. Compare the same section again through the last step and the held pose. Check the fold against the moving thigh from an oblique view before increasing the shape value.

### When the belly snaps back after a call

Follow the back, the lower abdominal outline and the hollow immediately ahead of the hind leg. If the back and underside rise together, inspect the middle spine first. Check the change in depth relative to that spine before adding belly travel. A profile can show a higher underside while hiding a wider flank. Use a second view to check width. Confirm which local axis changes it and whether the keying set includes scale.

If a small hollow still needs to fill independently, compare a relative shape key at zero and one on a working copy. Keep the Basis intact and topology fixed. Restrict the change to the flank and check the crease beside the thigh in the actual poses with the full modifier stack restored. Scrub an earlier stride as well. A single full-strength key can carry backward through the approach.

Check the release in three passes on the same frames. Watch the belly control alone, then the shape alone, then both together. If the combined motion collapses too quickly, check the frame span in both the rig action and the mesh's shape key action. Widen the transition around the observed release and replay against the head settling. Increasing a ten-interval fall to fifteen intervals reduces its mean rate by one third for the same endpoints. Verify the peak speed separately and retain any observed delay between the two contours.

## Check the order of a reaction after revising a turn

Mark the first change in direction, target acquisition, first visible facial change and return to travel. For a pet that notices someone and then reacts, check whether the expression gives away recognition before the head presents the target. If it does, move the related face keys together in time. Inspect the selection for unrelated blinks. Preserve the intervals between lip, jaw and nose changes. Check the release against the new return.

If the head bobs through an attentive look, inspect the neck base and head separately. Compare the walking oscillation before and after the look with the smaller motion around its raised posture. Limit proportional edits to the intended interval, then disable the falloff and inspect both joins. Check the sideways shift from above, the ear line from the front and the muzzle pitch from the side. Replay at shot size with travel restored.

## Choose the view for each walk pass

Keep one phase marker visible across the reference, viewport and curve editor. Use a known contact as the marker when comparing different frame rates. A tutorial montage may change reference clips, magnification or time offsets between cuts. Take measurements only inside a continuous shot.

1. **Read the silhouette at full size.** Watch the rib cage and pelvis over the stance legs from the side. Trace a stable landmark on each mass. A moving coat outline can exaggerate a shallow back bend.
2. **Inspect a single plant.** In side view, plot the ankle control path and track a point on the supporting pad or toe against a ground line for the same frames. During roll the control can follow a smooth arc while the toe holds. If the toe slides, inspect the foot pivot and parent motion before smoothing the control path. Recalculate paths after changing keys.
3. **Check the other axes.** Use a rear view to compare the tail with both hocks through the weight shift. From the front, inspect head drift and toe spacing. A front close-up cannot establish forward slip. Return to the side view for that question.
4. **Replay the whole stride.** Compare the same plant and the cycle boundary at normal speed after each local adjustment. If a toe change improves the close-up and introduces a hitch in the body, revisit the support timing before adding another detail pass.

## Shape a tail that follows the stride

Mark the hind reaches, pelvic rises and tail reversals on the same time base. From behind, follow the tip relative to the pelvis as weight changes sides. In profile, track the height of the attachment, middle and end. A slow clip can clarify which part turns first. Use footage with known speed to estimate the delay.

### Choose how to control the bend

- **Offset the links** for a quick comparison on a copy. Shift the complete repeating keys progressively later toward the tip. Keep the length of each period and inspect the first and last visible intervals. Adding another link with the same delay increases the total lag. Measure the end response again when the number of links changes.
- **Keep shared pose times** when the animator needs to revise an entire silhouette together. Block the two broad opposing arcs. During each change of direction, let the base turn first while the free end retains some of its earlier bend. Scrub on both sides of the intermediate S. If the tip already turns into the next swing while the base still heads out, the free end is leading. Revise the bend or its timing and check the reverse pass too.

A tip that holds its local angle for most of a swing and then snaps across may need a little more continued rotation in the old direction as the base reverses. Look for a long shallow stretch followed by a short steep change. Inspect the actual joint motion, since a single quaternion component does not measure angular velocity.

### Transfer a tail sweep to a longer chain

Measure the delay from the first control's local turn to the last control's local turn as a fraction of the repeating motion. With four evenly spaced controls in a 48-interval loop, offsets of 0, 2, 4 and 6 put the last turn an eighth of a cycle behind the first. Seven controls with the same two-interval increment would double that delay. To keep the original fraction in the same loop, try offsets of 0 through 6 in steps of one. For uneven spacing, distribute the total by distance from the attachment along the resting chain.

Keep a separate measurement for the visible tip. Each control inherits motion, so a six-interval shift of the last control does not guarantee that the tip reverses six intervals after the base. Mark both reversals relative to the pelvis and replay through the seam. Test each branch of a divided tail from its own junction. Include the lag already present on the common stem when comparing the full path from pelvis to tip.

For a chain keyed at shared times, keep the two broad swings fixed. Examine the bend just after the base turns and again as the middle crosses the centerline. Soften the gesture by letting the end continue a little farther in the departing direction and retaining some of that bend at the crossing. To stiffen it, reduce both bends. Check the return sweep as well. If the tip hangs still and then flicks across, compare the spacing of the final approach before increasing the bend again.

### When the tip still swings too far

Pause at the widest swing in rear view. Mark the tip relative to the hocks and note which way the middle bends. A small change higher in the chain can move the tip farther than a large local change at the end.

1. On a disposable action copy with Auto Keying off, test one link at a time at that same frame. Compare its animated rotation with the rig's neutral rotation and restore it immediately before testing the next link. Use Clear Rotation only if identity is an appropriate test pose for that control. Confirm the original pose returns. A large displacement identifies leverage. Check the direction against the reference before choosing what to edit.
2. If the middle contributes too much travel while the end bends correctly, narrow the lateral excursion there first. Constrain graph scaling to values around the intended center. Verify that the times of both reversals stay fixed. A graph axis label alone cannot tell you which way a bone moves.
3. Replay from behind and check the side at the hock crossing. If the centerline looks right but the surface twists or pinches, inspect roll through adjacent links with the complete rotation evaluated. Check the shape on either side of the reversal before changing the tip delay.

### Separate the movement passes

1. In back view, set the lateral extremes against the hind reaches observed in the reference. Keep the attachment quiet if the pelvis already provides much of the sweep. Check the middle before enlarging the end response.
2. In profile, compare the vertical rhythm with the pelvis. A walk with two pelvic rises per stride can have two height responses during one lateral cycle. As the attachment rises, a slight downward bend relative to the parent can let the tip rise later in world space. Verify both steps before repeating that bend.
3. For excessive travel, reduce the range about a verified baseline. For a tail that rides too high throughout, adjust its resting angle separately. If a kink persists at every phase, check the underlying shape controls before adding more timed keys.
4. Check twist around the local length axis with a visible orientation marker. A change in the silhouette of a tapered tip is weak evidence for roll. Record graph locks and visibility before isolating tracks, restore them afterward and inspect the complete orientation again.

With travel restored, follow the gap to each hock in two views. Check each branch of a divided tail against its neighbor. For a plain repeat, compare the poses one period apart, including the portion before the first visible key. If simplifying keys leaves a repeating ramp with a sudden reset, check for a missing matching endpoint before changing the handles.

### When a copied tail dip misses the second step

In profile, mark each high and low of the tail attachment relative to the ground. Then mark the corresponding turn of the visible end. Check how long each descent takes and how far the end trails at each turn. One lateral cycle can contain two descents of different lengths.

For example, suppose the attachment drops from frame 10 to 15 and again from 26 to 34. Moving both keys of the first descent forward by 16 frames puts the second low at 31, three frames early. If the first drop looks right and the second feels rushed, line up the two highs, then time the second low against its own step. Allow for the intended delay at the free end. Check the slope into the following rise.

Scrub the last segment against the hock and compare the same frames from behind. A sideways sweep can move the end out of profile without a dip. If the height and timing match but the end still hooks sharply, examine the curl on the last controls before changing the root lift.

### When the tail catches on the first sweep after a walk

A sharp turn in a world-space path can come from the animal slowing down. Before changing the tail, mark the last step, the first change of direction at the base and the first reversal of the visible tip. Calculate a motion path through that interval. Check how far the tracked point sits from the end of the mesh.

1. From above, follow the numbered dots into the first sweep. Check the same frames from behind against the hips. If the tip travels smoothly relative to the rump while the world path turns, inspect the stop first. Use profile to tell whether a shorter projected tail is lifting.
2. If the end hangs behind and then rushes to catch up, trace the local rotations from the base outward. Look for an extra dip just before the first large swing. A short reversal on one link can extend the delay already produced by the other links.
3. On an action copy, isolate the suspect rotation curve and try removing just the redundant intermediate key. Keep the surrounding extremes and compare the complete evaluated pose with the original. Refresh the path. Keep the edit if the end still trails the base, crosses once without a hitch and clears the legs. If the chain now swings as one piece, restore the key and reduce the bend instead.

Check the vertical curl separately in profile. When using proportional editing in the Graph Editor, constrain the move to values and limit the falloff to the intended interval. Recheck the nearest untouched poses and replay without overlays.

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

## Separate lip lift from compression during a head turn

Compare a relaxed face, the first visible change and the strongest pose at similar head angles. Describe the visible action before inferring the character's intent. A pale strip of teeth can mean several things.

- **Jaw opening** changes the distance between the upper and lower tooth rows. Track the chin in profile.
- **Lip lift** exposes a longer section of the upper canine even when the jaw gap barely changes. Follow the lip edge from center to corner, then check the other side from below for a tooth piercing the rim.
- **Corner retraction** pulls into the cheek. Check the cheek volume from three quarters. If the mouth reads as a smile, compare backward travel with upward travel and inspect the upper muzzle and eyes together.
- **Compression** gathers the muzzle behind the nose. Check fold onset against the lip movement. If the bridge creases before the lip rises, inspect the wrinkle control and any corrective driven by the same pose. Changing the last key alone can leave the first crease too early.

Block the strongest pose on the intended turn, then bracket it with the actual resting face from this shot. Preserve existing gaze and blink keys. Use pose mirroring only for verified pairs. For a biased muzzle, check head perspective first, then adjust tip angle and individual nostrils with mirroring off. Restore the previous mirror setting. Inspect the bridge from above and the rim in profile at the intended subdivision level.

### Find a pause inside the lift

Compare lip displacement over adjacent intervals of equal length. If the first shows little change and the next shows a clear lift, insert a key for the partial pose. Sample a slightly more advanced pose and move that key later to let a little movement continue through the quiet interval. Bring a near-peak sample earlier to shorten the accent. Inspect the handles for a dip or an unintended second peak.

Keep a fixed head view for diagnosis. If the turn masks the timing, record the current mute states and temporarily mute only the relevant head movement on a working copy. Restore those states and replay the approach, turn, blink and release at shot size. Check when the last tooth disappears and whether the folds soften with it. Keep verification pending if the combined view is missing.

### Keep tension through a moving hold

Track the gap between the tooth rows, exposed canine length and fold depth on the bridge separately. If the reference has a small tremor, mark the low points as well as the peaks. Check how much tension remains at the lowest point. A complete reset on each pulse can read as chewing. Vary the spacing and height of the jaw accents only as far as the reference supports.

Follow one point on the upper lip and its two neighbors. Watch for a single point that dips as the surrounding rim rises. Inspect its local channels and handles at that instant and check the opposite side separately. Mirrored control axes can have different signs. Match the visible direction of travel while retaining any intended difference between the nostrils. Let a bridge fold relax partway if the lip remains raised between accents.

Time the first softening and the final return to rest independently. When moving several Graph Editor keys in time, constrain the move to X. A small vertical shift across channels with different units can produce a large deformation. If the muzzle suddenly stretches, cancel the move and compare the values with the saved pose. Restore the original head, neck and spine channel states and check the release at playback speed. If the expression disappears on the walk, check how long the turn presents it to the viewer before increasing the deformation.

### Diagnose a tremor that grows after a second control pass

On a copy, hold the skull still and preserve the underlying expression. Pick a high and a low point of one pulse, then check the frames between them. Compare the same opposing teeth in profile, the chin relative to the skull and the lip edge against the upper canine. Keep the viewing scale fixed.

1. Hold both added pulses at their underlying values. If the gap still changes, inspect parent motion, constraints and driven corrections before editing either pulse.
2. Restore the jaw pulse alone, then the upper muzzle pulse alone. Record which landmarks actually move. An upper muzzle control can drive soft tissue, teeth or both. Its name says little about the deformation.
3. Restore both. If each pass looks small but the opening doubles, check whether the rows travel apart at the same instant. Reduce the secondary excursion around the held pose and recheck the smallest gap. If only the amount of visible tooth doubles, inspect shared and individual lip controls for overlapping lift.
4. Replay with the walk and turn restored. Keep the pulse subordinate to the main reveal. If the mouth peaks before the intended accent, compare how much lift remains at the end of the quiet interval. Lower an early overshoot and check the transition again before pushing the strongest pose further.

### Did the reaction start before the animal noticed its target?

For a shot where the animal should look first and then react, mark the first readable change of gaze, the arrival of the head and the first visible change at the lip. Record these again after refining the turn. Slowing the arrival can reverse the intended order even when the facial animation was untouched.

Compare a view fixed to the skull with the intended camera. If the canine appears early only from the camera, check which part of the turn uncovers it. Retiming the face may do little for a visibility change caused by the view. If the lip rises early in both views, try delaying the reaction as a unit on a copy. Include its lead-in, correlated folds and return to rest. Check the channel list for blink, gaze and head controls before moving keys. Keep independent events on their own marks.

Replay through the next step. A delayed onset can leave teeth showing after the animal looks away. If the exit was already right, keep its endpoint and shorten the moving hold first. Recheck the last tremor and the time available for the lip to settle. A reaction that anticipates the turn may be intentional in a different performance.

### Plan one stop and one call

Choose a continuous wide shot for the order of steps. Mark the last moving paw, its first contact, the end of its slide if any, the end of forward travel and the onset of the head lift. The animal may already be lifting its muzzle while a paw is still in flight. A cut from a walk to a standing pose leaves that order unresolved.

Use another view to answer a specific question such as how far the jaw opens, which ear turns or how the chest changes. Record what each view hides. If the close view comes from another performance, use it for shape and relative sequence. Keep the timing of the approach tied to the continuous view. A shared frame number in an edited comparison does not establish synchronization.

Review the final step as a single transition. A repeated walk curve can launch another step after the intended stop. Inspect the paw paths across the last contact and into the raised pose. Check the torso over those supports before refining the face. After each separate pass, replay from before the last step through the beginning of the call to catch a changed plant or a premature lift.

### Stagger the change of reference

Write down when the incoming head pose becomes useful and when the incoming body becomes useful. These can be different moments. Look for a shared muzzle direction and an upward trend in both clips. Compare the angle to the upper chest just before and after the proposed join. If the nose jumps, first check whether one clip has been flipped, enlarged or cropped. Keep the approach in charge of the trunk until its forward spacing dwindles and the supports settle. A close shot can then guide breathing without moving those supports.

Judge the held call in three ways. In profile, measure the jaw gap relative to the upper muzzle so that pitching the whole skull cannot imitate a change of gape. From above, check the route of the nose relative to the base of the neck. In the final view, check whether the tail draws attention away from the face. If the footage hides the tail or the muzzle barely moves, label a proposed sweep, head turn or small jaw accent as a design choice. Compare each addition separately with the quiet hold. Reduce it if a single call turns into repeated bites or the animal seems to change intent.

### When the inset covers the landing

A comparison edit can solve the head timing while hiding the foot that determines the stop. Check the two original views separately before tagging the rig.

1. Find an asymmetric background feature in the close view. If it trades sides with the subject in the edit, check for a horizontal flip. Reidentify the animal's left and right from the original before assigning an ear flick or a turn. Two noses facing screen right can show opposite sides of the face.
2. Match the approach to its uncut source using a visible event on either side of the overlap. Step through the interval to check for a speed change or a missing frame. If the mapping holds, read the landing from the uncovered source. Otherwise record the last visible airborne paw and first visible support as bounds. If a second step could fit inside that gap, leave the number of contacts open.
3. Replay the stop with the close view hidden. Follow the planted paw against a nearby rock or other fixed detail as the nose rises. A drifting background warrants a camera check. A paw separating from the rock after the join warrants a check of contact timing and travel. Only then bring back the face comparison.

### Check the last shortened steps

- Mark where the trunk will finish. Check the remaining forward distance each time another paw leaves the ground. A shorter reach or one small extra placement may be needed to finish over the supports. If a foreleg ends far ahead of the shoulder, inspect the last swing and body spacing before moving any planted keys.
- For each pair of legs, check the angle just above the planted paw, the low point of the nearby body mass and the release of the other paw. A chest can still sink while the shoulder blade rides up and back. On a final step with no opposite release, find the actual settling pose before adding another rise.
- Draw a line from pelvis to withers and compare the arch above it at wide and narrow hind stances. This separates changing curvature from the tilt of the entire trunk. A side view leaves lateral displacement uncertain.

### Let the head take the lead

Track the muzzle relative to the chest. During travel it may follow the chest. Mark the first lift independent of that rhythm, the interval of fastest upward rotation and the slower arrival. Forward braking and upward acceleration can overlap. Check that the neck base and forequarters contribute and that the animal can lower and turn its head with a small response farther back along the spine.

Watch the underside of the abdomen during effort and then the flank just ahead of the hip during release. The belly can rise, soften and drop while a smaller hollow appears at the side. Check both contours against the ribcage before changing body height. Compare at speed with fixed feet and stable framing.

Measure the ears against the skull and the lid gap against the visible eye. A narrowed eye during effort can reopen before a separate blink on the recovery turn. Check the order at viewing size. If the entire face appears to shut down at once, revisit the first sign of release on each feature.

### Block the approach without moving a planted paw twice

Decide which control carries travel for this shot. Some rigs allow the global control to stay still while body and independent limb targets travel. Check which foot targets and bend guides already inherit that motion. On a working copy, compare the displacement of the floor control, torso and a planted paw against one fixed world mark. An elbow flip with a stable paw warrants checking whether its pole was left behind. Excess travel warrants checking inherited and keyed motion together.

Mark the shot boundaries, contacts and releases, extremes of individual parts and changes of action. A single marker can cover two feet changing support in different ways. A long neck, highest nose and last step can occur at three separate times. Bracket the hold with the arrival and the start of lowering, then mark the change from lowering to turning. Check the actual marker row against the working list. The current playhead may already have moved a frame past a marker.

Timeline markers are timing notes. At each one, pose the largest controlling mass first, then the load-bearing targets and the limbs in flight. Verify the keyed channels for the intended controls. If a later adjustment reaches back through a support interval, look for a missing boundary key on that control. Keep the root strategy consistent until any required export conversion can be checked against world contacts.

### A late key can preserve the wrong pose

Suppose a paw is flat at the first marker, is meant to start rolling at the second and is in flight at the third. Only the ankle rotation got a key at the second marker. After you pose the swing, the foot target may already be rising at the intended start of the roll. Inserting the whole pose there now can record that unwanted lift.

1. Before advancing, record which pad or toe still carries weight and where it meets the floor. Save a view or a world position for that point. Check the target, roll and parent channels separately at the marker.
2. If you discover the gap later, compare the current result at the marker with that record. On an action copy, restore the confirmed contact first. Copy only channels that really stayed fixed in the same control space. If the pivot changed, recover the toe position with the new roll applied. Keep the swing pose intact.
3. Key the corrected controls. Step through both adjacent intervals and check the last stationary toe and the first clear frame. A new key can change the approach as well as the lift. When the original contact is uncertain, document the reconstruction and the range of plausible release times.

### When the trailing leg is too upright

Check the gap between the two pads in profile, then the slope from each pad towards its shoulder or hip. If the feet are too close, revisit where the incoming foot lands. If the gap looks right but both limbs lean the wrong way, look at the mass between them. When only one limb disagrees, also check shoulder or hip orientation. Compare at a similar camera angle before inferring a distance.

A bad trailing angle just before lift can expose an error several poses earlier. Find the first pose that shares that plant. Mark the last flat support and the first roll. Correct the landing and carry only the unchanged target channels through the flat interval. In the Graph Editor, isolate that foot and inspect the selected curves before copying. Preserve the later roll, toe bend and release.

Equal values only hold the paw still if its control space stays fixed and the curves stay flat between keys. Step through the interval against a floor mark, including the frame before departure. During a roll, check the last supporting toe while the wrist advances. If the paw slides, inspect the handles and parent motion before adding more keys.

### Find a pause in the last stride

If the animal seems to hesitate, flip between three neighboring poses from a fixed view. Check all four paws in each pose. A key for the landing hind leg may still contain the previous toe position on a foreleg that should already be swinging. Look for clearance in profile and check the path past the opposite limb end on. Correct the swing in isolation and watch again.

Track one point on the trunk against a fixed floor mark. Divide forward displacement by elapsed frames for each interval at a constant frame rate. For example, 3 cm over 3 frames followed by 6 cm over 8 frames already shows slowing. A smaller step in less time can still be faster. If the body barely moves and then surges, advance the middle pose or bring the late pose back a little. Check both neighboring intervals and the intended stop before touching the timing.

When a reach now looks strained, identify which support actually needs moving. Test a small value change on one location curve and observe the direction in world space. Revert the test. Move the relevant support keys together vertically in the graph, keeping their frame positions. Recheck the incoming arc and the opposite pair of feet. An adjustment that shortens a trailing reach can lengthen a leading one.

Revisit the chest pitch across the earlier steps when the head starts its independent rise. Inspect the neck base and the angle of the forelegs after changing the chest. With the body in balance, check the upper muzzle against the reference before refining the jaw opening.

### When two forelegs read as one at the stop

Hide the controls and check the last two landings in the shot camera, in profile and from above. If the paws already have depth and width between them, the overlap may be specific to the camera. If the pose is meant to be square, keep it. Otherwise compare the positions of the toes, wrists and elbows to see where the silhouettes merge.

Suppose the near forepaw lands first and stays down while the far paw takes one last short step outwards. If that step matches the reference, test moving the earlier landing slightly back on a copy. Carry the revised footprint through its support. Keep the later paw's outward step and check that the swinging toes can pass the planted wrist. Repose the near shoulder over its support and check the elbow from the camera again.

Reject the change if it creates a new collision on approach or shifts the chest outside the intended support. When the toes are already distinct but the elbows merge, inspect the shoulder and bend direction before changing either landing.

### Check a plant through the end of the action

A paw can jump during a head turn long after the last step. Frame the entire action in the Graph Editor. Start at touchdown and follow each planted location channel through the hold, the turn and the last pose before release. Later full poses may have captured an old value outside the range of an earlier edit. Look for a step back towards the old placement. Confirm the foot is still meant to bear weight there. Correct only the affected channels in the appropriate space and inspect the world contact again.

On a duplicate action, compare the same interval three ways. Use Constant on the relevant transform keys to check silhouettes and unintended changes during holds. Use Linear to expose unequal travel per frame. Include the interacting limbs when testing the body. In the intended interpolation, check for drift between matching endpoints and abrupt bends in the swing. Keep switches and deliberate holds intact. A clean stepped pass can still produce an awkward walk after smoothing.

### Separate first touch, loading and turning

Use the animal's own left and right. Record the supporting forepaw, supporting hind paw, chest offset and pelvic offset separately. A new paw may have reached the floor while weight remains on the other side. The chest and pelvis can favor opposite sides. Check both from an end view. If widening a landing, inspect the last airborne pose for a sideways snap and verify that the following hold keeps its width.

For a turn out of a raised pose, compare the projected gap between the ear bases for a clue to yaw and the eye to nose slope for pitch. Use comparable views and check the nose path from above. Ear motion, muzzle proportions and camera elevation limit both estimates. Check the chin separately. A small sideways shift of the chest can oppose the head turn while the back rotates. Watch for a paw drifting when the spine responds.

### When a walk starts in the middle of a step

Compare the first outgoing travel tangent with the next few frames of travel. A horizontal tangent at the cut can make an animal with a paw already in flight appear to start from rest. On a working copy, adjust the outgoing handle to continue the incoming pace, using earlier footage if available. Keep the existing pose times while checking the adjacent tangents. Replay from the cut through the first support change. Compare displacement per frame in world space and preserve the later braking. A deliberate launch from rest has a different starting slope.

For lateral balance, isolate the location channel that moves the hips across the path. In an unnormalized graph set the 2D cursor's vertical value to the verified neutral value of that channel. This gives a horizontal guide even when the displayed channel is X. Compare the excursions on either side during straight travel and inspect from behind. A turn, a displaced parent or a change of support can justify asymmetry. Keep the landing and weight transfer times independent of this visual guide.

### Check pelvic pitch independently of height

From the side, mark two points fixed to the pelvis, one near the tail root and one farther forward. Compare the inclination of the line through them with the height of its midpoint. Step from the widest hind stance through release of the trailing toe. In some walks the pelvis starts rotating back up while the midpoint is still descending. Locking the pitch reversal to the lowest point can hide this overlap.

If the rear looks rigid, compare the angle at contact, just before release and just after. Check the existing rotation keys with the height curve unchanged. Then verify the midpoint again because the control pivot can move it. Check the next step separately, especially if the animal is coming to a stop. A swinging tail, loose fur or a turn away from the camera makes the projected slope uncertain.

### Separate hip range from bias on the last step

At the widest hind stance, identify the leading paw in profile, check the direction of the pelvis from above and compare the heights of the hips from behind. The pelvis can turn towards the reaching side while the opposite hip stays higher. If it looks as if the body changes support too soon, check the relative timing of yaw, roll and lateral transfer before reducing all three.

For a straight section with comparable loads, check the spread of the roll and its offset from neutral separately. Reducing a large swing can still leave one hip consistently higher. Correct the range first and reassess the midpoint against the neutral pose. Inspect the evaluated line between the hips through both contacts, especially with coupled quaternion channels. Recheck the resting pose if it shared any of those keys.

At the last hind step, compare the shortened reach with the preceding full stride. Look for a smaller turn and a final descent into support. The chest may have another step to finish. If the rear bobs again while both hind paws are planted, check whether the earlier walking pattern continued into the hold. Keep deliberate breathing or acting motion separate.

### Follow the withers while the muzzle rises

A forepaw can still be finding its place while the animal looks up. Scrub the last two contacts from the side. Compare the height of the withers above the floor with the slope of the upper back and the direction of the muzzle. A sustained change in chest pitch can coexist with a short drop in height. If the head nods at each impact, check for the same bounce keyed in both pitch and vertical travel. Preserve a nod that is visible in the reference.

At each landing, mark the desired frame of deepest compression. With a key at contact and another on recovery, the low can lie between them. Set the outgoing slope at contact and the incoming slope on recovery, then sample the evaluated height just before, at and after the target. The handle tip only sets the tangent. If the low moves off target or the previous rise develops a kink, check both neighboring spans. Add a breakdown when the timing needs independent control.

Look for a small final adjustment from the far forepaw in an oblique view. If it bears weight, follow the remaining rise and fall into the stance. Check the next long hold at normal speed. A handle that works at contact can produce a slow drift well after the feet settle.

### Diagnose a notch that appears as the head lifts

Step through the raised pose and its neighbors with the coat out of the way on a review copy. Inspect the outline where the back runs into the neck. If a hollow appears for a few frames, compare the location channels of the neck base with its pitch and the moving chest underneath. Look for a small offset that abruptly returns to the rest value and then reappears. A flat section in local space can coincide with a sharp change in the outline.

On a rig that allows translation here, test carrying the preceding offset through the suspect span. Keep the rest of the chain unchanged for this test. Check the throat volume, muzzle trajectory and shoulder clearance through both joins. If the same crease persists at other heights, investigate the weights, constraints and corrective shapes before adding more offsets.

To check the timing, draw one line from the neck base to the skull and another along the upper muzzle. Compare the changes in each over equal intervals from a consistent side view. The neck can already be climbing while the muzzle is almost level. Fit the faster rise and the slower approach to the hold at the base and middle, then correct the remaining skull angle. Recheck the combined motion in the full shot. A camera turn can shorten either projected line.

### When the muzzle stalls halfway up

Judge the angle of the upper muzzle and the travel of the nose separately. In a fixed side view, track the nose tip and a point near the base of the skull at equal intervals. If the skull keeps turning but the tip stalls, check whether motion from the neck cancels the rise. A smooth pitch curve alone cannot establish a clean arc.

Use a bone endpoint that stays on the tip through the lift. Verify it against the mesh with any facial motion active. Follow the frame numbers to separate the ascent from the return. Closely spaced dots suggest a slowdown. A corner indicates a change of direction. A clean curve can have uneven spacing. Check for a turn in depth before treating either as an error.

If the pitch already agrees with the reference, try a small change at the neck base over the approach to the corner on a duplicate action. Refresh the path and check the frames on both sides. Preserve an intentional hesitation and the final pointing direction. Reject the change if the throat pinches, the withers pop or the jaw now appears to bite during the lift. Replay without paths from the last moving step.

### Check a sustained call against the last planted paw

In a fixed side view, mark the last settled forepaw, the withers and the nose. At each reversal of the body, measure the horizontal distance from paw to withers and from withers to nose. Keep the signs. If the withers retreat two grid divisions while the nose advances two relative to the withers, the nose holds its screen position. Check the upper muzzle angle and throat outline before adding more motion to the head.

If both distances and the angle stay fixed through a visible weight shift in the reference, try the smallest supported shift on the body control first. Follow the jaw and upper muzzle separately. The head may still tip up as the body starts to rock back. Derive each reversal from the performance. An evenly repeated forward and backward beat can look mechanical.

Play from the last moving step. Compare the spacing just before the stop with the first drift into the call. If the animal brakes twice, inspect the incoming travel curve for a flat section followed by a surge. Preserve a deliberate pause. Check loaded pads in world space and watch for straightening elbows. When the camera moves or the feet are cropped out, use the wider shot for the support check.

### Spread a late head turn across the lift

When the final pose reads well but the nose darts sideways at the top, check the last key that still holds the earlier direction. Mark the intended onset of the turn and its arrival. Compare those times with the lift. A side view may show a convincing lift while concealing the entire lateral snap. Use a front view with the chest centerline visible.

- **Pose the arrival.** On a compatible rig, distribute the turn between neck base and skull. Verify the local axes in the viewport and inspect the ear line and nose from front and above. With Individual Origins, selected controls rotate about their own pivots. A child can still inherit a parent's rotation. Compare the final orientation after constraints.
- **Extend the transition.** In the Graph Editor, isolate the relevant curve and note the frame numbers. Place the 2D Cursor at the intended start time and starting value. On a working copy, try tilting just the intervening keys about that pivot toward the protected arrival. A graph rotation changes time as well as value. If frame positions must stay fixed, edit values vertically at the marked times.
- **Check the result.** Compare key times with the markers, especially around closely spaced contacts. Correct any time drift. Try Auto Clamped handles at an unwanted overshoot, then inspect both sides of each join and the return from the pose. Check all quaternion components together and replay the evaluated head path. Restore each editor's pivot separately.

### Let a held gesture release at different speeds

In profile, mark the end of the call, the fastest part of the drop and the first settled look. Compare the angle of the upper muzzle and the height of the eye relative to the chest at equal time intervals. If the animal drops too early, hold more of the raised pose at the first intermediate frame. If it seems to pause twice, check for an unintended flat tangent during the drop.

1. At the chosen frame, select just the controls that participate in the gesture. In Pose Mode with the pointer over the 3D Viewport, use Pose Breakdowner (Shift E in the demonstrated keymap). The same shortcut over the Graph Editor can open extrapolation options.
2. Preview the two ends of the blend. Zero percent favors the preceding key and one hundred percent the following key. These percentages describe pose influence. They say little about elapsed time or the distance the nose will travel. Different controls can have different neighboring keys. If an endpoint surprises you, check each selected track.
3. Confirm and verify the new keys. Set a pose near the lower angle at the exit of the fast section. Go back to its entrance and keep more lift there. Recheck which endpoints the tool uses after each insertion. Watch the evaluated arc through both joins, including the turn that follows the drop.

For a head that stops rising too soon, preserve the intended high angle and try reducing the preceding lift across the neck and head. This leaves room for the last small change while the feet stay planted. Check the silhouette from the front as well. A copied lateral pose can create an abrupt reversal even when the pitch reads well.

### Separate the tail lift from the first sweep

A tail can rise smoothly, seem to wait for a cue and then start wagging. In profile, mark the start of the lift and the return to rest. From above, mark the first departure from the midline of the rump and the first reversal. If an unintended pause separates them, check whether the sideways bend stays at its resting value until the lift is already over. A channel search by axis can include translation as well as rotation. Confirm the property and control before editing.

- Try starting the bend during the lift. If you move the first rightward extreme earlier and leave another rightward extreme at its old time, the tail may stall again. Follow each turn in sequence, including the last swing as the tail lowers. Keep the original rhythm wherever the change still connects cleanly.
- If the rump looks rigid, test a small pelvic turn during the sweep. Compare the tip relative to the hips and against the background. On a rig that inherits the turn, unchanged tail keys can now send the tip too far. Recheck the planted paws and the space between the tail and each hock before keeping the change.
- When the reference shows a hanging tail, record a raised sweep as an acting choice. Compare the quiet and active versions at the intended screen size to see which keeps attention on the face.

### Check the height of a sweep and the release of the chest

Inspect a held call in profile and from above. Mark the last weight transfer, the sustained effort, the fastest part of the head drop and the final look. Use the same times for both views.

- **Chest.** Track the withers above the paws and the muzzle above the withers. If the animal looks as if it takes a second breath during the release, check whether the front of the spine dips and rebounds while the muzzle keeps descending. On a copy, bring the final chest height closer to the low point and replay from the last footfall. Preserve a recovery that belongs to the performance. Watch the elbows for a sudden buckle.
- **Tail.** An alternating sweep can look lively from above and rigid in profile. Compare tip height relative to the rump at successive side extremes and at the crossings. If the tip travels at one height, try a small change in pitch at the base across several swings. An arc inherited from the pelvis may already supply that variation. Check the evaluated tip path, including the last swing as the tail drops past the hocks. A shorter projected tail can simply be pointing toward the camera.

### When a small jaw movement still looks wrong

Compare two walking poses in profile. Measure the gap at the same pair of teeth relative to muzzle length. Check the narrowest and widest openings before the deliberate call begins.

- If the jaw appears to chew, reduce the spread between those openings. In the Graph Editor isolate the walking jaw keys and scale their values around the intended resting opening. Confirm the gap on the mesh because a rotation value may have a nonlinear effect.
- If both openings are too wide, move the walking values toward closure. Check both extremes again for teeth passing through the lips. Preserve the separate opening into the call and inspect the tangent that joins them.

### When fixing the first gape overstates the second

In a steady profile, measure tooth separation perpendicular to the upper muzzle at the first peak, the narrow pose between calls and the second peak. Express all three as fractions of visible muzzle length. If the head turns away, check a matching side view before comparing distances.

Suppose those gaps are 12%, 5% and 9%. The first opening exceeds the narrow pose by seven percentage points and the second by four. Increasing all three by two points keeps both differences unchanged and leaves the second opening wider. If only the first accent needs more contrast, preserve the 5% and 9% poses. Adjust the first peak and check both slopes into the narrow pose for a hitch.

These numbers illustrate a measurement. A uniform offset in jaw rotation need not produce a uniform change in the gap. Recheck the teeth on the mesh, then compare corner travel and lip coverage at playback speed.

### When the mouth looks narrow or the chin looks thin

In profile, mark the largest tooth gap, the next local minimum and any second opening. The head can keep rising while the gap shrinks. Track three distances at those poses using the muzzle as a ruler. Compare the same teeth, the corner relative to the nose and the lower lip margin relative to the underside of the chin.

- **The gap is too small.** Identify the opening axis on the rig and change the value at the open pose. If the peak matches but comes on too slowly, check the frames leading into it. Adjust the approach and replay the recovery. Preserve the smaller gap between calls if the teeth never meet there.
- **The gap matches but the mouth looks short.** Check whether the reference draws the corners back as the jaw drops and brings them forward during narrowing. Mark the corner reversals independently. Inspect the far cheek and the inside of the mouth for stretching before increasing the travel.
- **The chin loses volume.** Compare the lip over the lower canine with the contour halfway back to the throat. Adjust coverage and the underside separately if the rig allows. Check the in-between where the teeth pass the lip, then the neutral return. Fur can change the apparent thickness in the reference.

Play the opening again at shot scale with the lip edits active. If a small second opening disappears, compare the tooth gap at its onset and peak before adding more keys. A long blink, a changing head angle and the return of the ears can each draw attention away from it.

### When a turn snaps as the call ends

Mark the start of the drop, the frame where the upper muzzle approaches level and the resting pose. Compare pitch over each interval in profile. Check ear base separation against the eye and nose before interpreting a moving ear tip as a skull turn. From the front, distinguish the head shifting across the chest from a change in its tilt.

If the lowering speed now matches but the head still snaps, step through the last few frames from above. Check how far the nose travels between successive frames. For a soft arrival, try completing more of the turn before the last interval and leave a small diminishing motion into rest. Verify that the neck contributes to the descent and the head has no unwanted second glance at the end.

### When the head settles and the body lurches

With the paws in view, compare the horizontal spacing of the pelvis and withers against the ground over successive frames. If both surge and then freeze, inspect the shared forward translation. A middle key that already reaches the resting position can spend the entire advance too soon. Move part of that travel into the remaining interval, then replay before adding a recoil. If only the chest veers, isolate its lateral shift in front view and compare shoulder orientation from above.

Check chest height and pitch separately in profile. A quicker first drop can suggest weight even with less total downward travel. Check the frames immediately after the steepest drop for an unintended rebound. Revisit both shoulders for foreleg overextension after shifting the trunk. Keep the paw contacts visible during this check.

### Check both edges of a Noise modifier on a hold

On a review copy, isolate one channel after the weight transfer reads clearly. Compare the base motion with the evaluated curve. Restrict Noise to the intended interval. Start with a small Strength relative to the movement on that channel, then tune Scale while watching at shot speed. A value that suits one location channel can overwhelm another. For quaternion rotation judge the whole orientation after evaluation.

Step across the start and end with the modifier enabled and muted. A hard cutoff two frames beyond the playback end can disappear from the preview and still affect a longer action. Inspect the full restriction range and blend in and out where continuity is needed. Compare the chest at close range and the full stance at viewing size. If the added movement changes a turn, causes a second weight shift or disturbs a plant, remove it from that channel.

## Move from a cycle into an action

Break a walk-to-call reference into the last travel step, transfer of weight, stable support, preparation, sustained action and release. Track which paw takes the braking load. Follow the chest and abdomen while the head rises. Compare the moment the jaw opens with ear rotation and lid closure. Preserve a recovery interval before resuming locomotion.

For a companion approaching a camera, annotate the first recognition glance, the leg that initiates the turn, the final plant, the nearest eye line and the settling tail. A companion's intent can change with care history. Keep the intent decision separate from the animation clip and the rig-specific control names.

When adapting to multiple body plans, record which parts actually exist and which control spaces they use. Transfer timing relationships first. Recheck contact points on short legs, tail clearance on a split tail and the silhouette on animals with wings. These adaptations are design proposals until tested on each rig.
