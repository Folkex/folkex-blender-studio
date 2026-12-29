# Reading an animal rig

When a control appears to work but the surface does something else, trace a single landmark from input to deformation. Document the chain in evaluation order. Start with one side of the animal and one pose. Recheck mirrored limbs independently.

## Explain a joint that turns the wrong way

Identify what is being edited. Object Mode moves the armature object. Edit Mode changes its rest skeleton. Pose Mode shows the evaluated pose. A custom widget disappearing on entry to Edit Mode can simply mean that the underlying rest bones are now visible. On a bound rig, preserve a copy before changing rest data. In a recording, document the visible evidence and mark unshown tests as pending.

| Observation | Discriminating check | What to inspect next |
| --- | --- | --- |
| A new ear bone appears to be missing | Check the cursor, bone count and which endpoint is selected. Two newly added bones can occupy the same line. | An added bone uses the cursor. Extending a tail creates a child. A duplicate can retain a parent even when placed far away. Read the Parent field. |
| The shaft points the wrong way | Identify the head and tail. Positive local Y runs from head to tail. | Switching direction exchanges the ends. Align Bones uses a reference direction. Recheck connected neighbors and hinge location after either edit. |
| A correctly placed leg twists sideways | Display bone axes and compare X and Z on either side of the joint. Roll can change with both endpoints fixed. | For comparable shafts, select a verified reference last and inspect Recalculate Roll with Active Bone. Zero roll is a different target. Alt+R clears roll in Edit Mode and pose rotation in Pose Mode. |
| A paw or tail appears detached | In Pose Mode follow a small parent rotation and inspect the child's head against the parent's tail. | Keep Offset preserves a gap and Connected shares the joint. Disconnect Bone releases the joint while keeping the parent. Clear Parent removes that link. If the child still follows, trace constraints. |
| A shortened chain loses a bend | Record the junctions before and after the edit. Subdivision with two cuts creates three spans on one shaft. | Dissolving an interior shaft on a connected run can remove both adjacent bends. Inspect side branches, targets and weighted names before accepting the change. |

### When the second side lands in the wrong place

Compare the armature origin with a fixed world landmark. Auto-Name Left/Right and Symmetrize use the armature's local X plane. For an off-center head with its tail on the plane, positive X gives `.L` and negative X gives `.R`. An unsuffixed bone centered at both ends can stay unsuffixed. Check bones crossing the plane individually. Verify the source side, destination names and any existing asymmetric parts before reflecting. Check X Mirror in the current mode before a one-sided edit. Even a deletion can propagate.

In a simple unparented setup, zeroing object location moves the skeleton. Applying location can leave the joints in world space and change where the origin falls relative to them. Compare both the location fields and a joint against the grid. Avoid applying transforms as a general fix on an animated, parented or constrained rig.

### When a group of controls fans out or orbits

Use two freely translating pose bones pointing in different directions. Compare the guides for the same Y movement. Local can spread the heads along their individual axes. Normal can carry the group together along a shared direction. Global follows the scene axes. A single bone can hide this distinction. In Edit Mode, Normal on one whole shaft follows its axes.

For a rotation error, track which points stay fixed. On two separate, fully selected edit bones, Individual Origins keeps each head in place. Bounding Box Center turns the pair around their shared bounds. A 3D Cursor pivot gives both the same external center. Check that point against the intended hinge and restore the previous cursor, pivot and orientation after testing.

## Fit a quadruped in three views

Use an unbound working copy. Mark the shoulder blade, elbow, wrist, hip, knee, hock and paw on a skeletal reference scaled to the character. A stylized silhouette can conceal a high joint. In profile, follow the bends through the spine and neck. Place the root and tip of a tapering tail before dividing the span. Increase joint density only where the intended motion and mesh can support the curvature. Stick display exposes the outline. Use visible axes for twist.

1. Branch toward the shoulder or hip in plan view to establish the correct side. In profile place the joint centers and keep a slight bend in the intended flexion plane. Inspect the parent after removing any temporary construction link.
2. For a limb drawn in one plane, establish a consistent roll reference before fitting depth. Inspect the local axes, move individual joints transversely in front or rear view and inspect again. If recalculating on the offset chain flips an axis, undo that recalculation and compare the same small local bend along the chain. A reference nearly parallel to a shaft needs an independent check. World X placement and twist about local Y solve different problems.
3. Isolate one paw with a viewport clipping region when the opposite leg obscures it. Fit digit spread under the pads, then check heights and claw directions in profile. For a flat sole, level only the intended contact endpoints with a shared pivot and an axis perpendicular to the ground. Preserve the other joint heights. Clear clipping and check all feet together.

### A copied hind paw pulls the front toes

Inspect the copied bones alone before binding. Count the digit segments, tips and pads. Refit the copy to the rear footprint. In Batch Rename choose Selected and Bones. Change a delimited region token such as `_front_` to `_hind_` and remove only confirmed duplicate suffixes. Check for collisions and preserve the side ending. Compare one inner digit, one outer digit and the central pad against their originals. Verify each parent, constraint target and intended group independently.

On a bound copy, move the hind paw alone. If the original bones follow, trace the links. If only the front surface moves, inspect the weights and group names. A clean list of names cannot prove either result. For a belly helper, check the centerline from the front and watch for movement in the spine and planted paws during an isolated breath.

## Find the part of an expression that is missing

Compare a relaxed face, an open jaw and a raised lip from similar angles. Stabilize the head against skull landmarks. Mark the corners, changes in the lip tangent, whisker roots, nose tip, cheek hollow, lower lid and brow. Track the gaps between them. A different subject or head angle can suggest a bend but cannot establish travel, timing or a fixed bone count.

| Symptom | Isolated check | Combined check |
| --- | --- | --- |
| Every open mouth looks angry | Open the jaw with the upper lip at rest. Follow the corner into the cheek hollow and check clearance around the lower teeth. | Hold the jaw angle and add a lip curl. Look for a local change above the canine and compare the nose-to-lip gap. |
| A lip lifts like a loose flap | Inspect the pad carrying the whisker roots above the lip. Trace a second path from the corner along the outer jaw. | Check the turn of the nose bridge and the compression above the pad. Watch the whisker roots from the front for sliding or a double transform. |
| A cheek rise closes the eye | Freeze the gaze. Test brow tilt, soft tissue under the eye and lid closure separately. | Blink halfway through the cheek rise and inspect both lid margins against the globe. Reopen to the narrowed expression, then release the face to neutral. |

Place candidate joints where neighboring regions change direction or move independently. A drawn path establishes landmarks only. Decide hierarchy and weighting from the isolated and combined poses, including an asymmetric version with the opposite corner at rest.

## Place facial joints without losing depth

Use a solid view with a wire overlay to follow the skin loops. Temporarily hide the armature's In Front overlay and orbit to see what the surface conceals. Full wireframe helps distinguish the mouth interior from the outer shell. Restore display and snap settings afterward.

| Intended result | Placement | Verification |
| --- | --- | --- |
| A point on a visible lip | Use Face Project during the move where available. | Check the corner from below. A ray can land on the other lip or teeth. Projection does not bind a point to the skin. |
| Two paths meeting at a landmark | Snap the cursor to one endpoint and snap only the other endpoint to the cursor. | Compare all three coordinates. Check parenting and Connected separately. Never close a circular path by creating an evaluation cycle. |
| A centered chin or lower lip | Disable projection and set only the relevant head or tail X to zero on a centered, X-symmetric armature. | Confirm the local plane first. Preserve height and depth so the lip keeps its own profile. |

### An eye travels when it should turn in place

On one globe, isolate a complete, uniformly sampled equatorial edge loop and use Cursor to Selected. Check the proposed center in two orthogonal views. An iris ring sits forward of the center. Uneven sampling can bias the result. Use the intended anatomical pivot for a stylized or asymmetric globe.

Add the eye shaft at the verified cursor in armature Edit Mode. With the whole shaft selected, Individual Origins can keep its head fixed while shortening and aiming it through the pupil. Confirm the head still matches the original point. Inspect roll separately. In a diagnostic pose, check left, right and up with the lids fixed. Track a center marker against the skull. If the head stays put but the globe drifts, check inherited transforms, weighting and constraints. Test blinking separately from the surrounding brow and cheek paths.

### The tongue bends but cannot cup

Inspect lengthwise and end-on. A central run with shorter links toward the tip can follow the lengthwise bend. Lateral branches support a raised edge or shallow trough. Fit them to the narrowing tip and retain only the side spans needed at the base. Check the first surviving parent on each branch. Test a tip lift with level edges, then an edge lift with the center held steady. Restore the teeth, palate and jaw for a clearance check through closure. The rest silhouette alone cannot establish contact or the quality of the weights.

## Separate a moving back from a bending back

In a fixed side view track the withers, mid-back and rump at two foot contacts and between them. Draw a line between the end landmarks on each frame. Compare the signed distance of the middle landmark from that line. Equal vertical travel of all three points can leave the bend unchanged. A turning animal, a moving coat or a changing camera angle makes this a qualitative check.

On a diagnostic rig translate the rear control while keeping its orientation fixed, then rotate it in place. Compare midpoint travel, curvature and segment lengths. Repeat from the front. Trace position following through Copy Location, rotation-driven translation through Transformation, and length changes through Stretch To if present. Inspect inherited controller motion for a second contribution. Confirm each mapping in the actual stack before tuning a gain. A walking reference alone cannot specify one.

### A kink appears next to a moving end

Identify the controls by name and relation. Five anchors can have three primary handles with shorter controls at the same positions and two more between them. For each span verify that Copy Transforms starts it at the matching anchor and Stretch To aims at the next one. Check the terminal attachment separately. It may have no following anchor.

Move only one end by a small distance. Measure changes from rest along the same axis, starting at the moving end. With equal spacing, aligned axes and straight interpolation, a 4 cm input gives an illustrative sequence of 4, 3, 2, 1 and 0 cm. If the nearer intermediate point moves just 1 cm, look for a half copy of the midpoint's 2 cm. A separate additive half copy of the moving end supplies the missing 2 cm. Check for inherited motion first. For uneven spacing use the fraction of distance along each span. Move both ends equally as a second test. A pure translation should preserve the rest curve if that is the intended behavior.

### The bend is right but the twist jumps

- Pitch one end, then turn it sideways. Inspect the source selector on each destination row of Transformation. For example, local X rotation can drive Z lift while Z rotation drives X travel. Choose an excursion by inspecting the skin at a trial pose. Verify zero input, both signs and the bounds. Reverse only the incorrect output interval. Opposite ends can require opposite slopes. A single output row cannot read two source axes at once.
- If the center moves correctly but a span folds, check the adjacent anchor. It may already receive part of the mapped displacement through the center. Preview the missing correction there and check both profile and top view before adding any more response.
- Roll one end and sight along the chain. Compare the change in each transverse axis from rest. For a smooth falloff, a helper beside the input should usually turn more than the center. Check every Copy Rotation feeding it, including direct and indirect paths. When local Y alone should pass, test X and Z separately. The intended bend can move the control without copying the driving bone's pitch or yaw.
- Check the common body parent and the FK branch after restoring neutral. A duplicated helper may retain constraints, a parent or Deform. Trace the center through its existing handle before reparenting anything. Moving the body should carry the controls once. Confirm that the middle still accepts a local adjustment.

## The neck bends but the muzzle drifts

Trace one attachment at a time on a working copy. Identify the free goal, the curved guide, the intermediate followers and the short controls feeding the skin. Several can occupy the same point. Move the chest, reach with the head, then tip the nose without translating the goal. Reset between tests.

| Observation | What to inspect |
| --- | --- |
| A connected tip turns but cannot reach a translated target | Its head is fixed to the parent tail. In a stretch setup, aim the long parent at the free goal with Stretch To and let the short tip copy the goal transform to steer the tangent. If the base separates, inspect bone direction. Two coincident heads do not form a head-to-tail connection. |
| A follower passes the reach test but cuts across a bend | Rotate the middle handle, then twist it about local Y and inspect transverse axes obliquely. A rigid parent can carry the follower without sampling the curved B-Bone. Check the Armature constraint's actual bone target and weight. Remove any duplicate motion path on the test copy before comparing. |
| The curve responds but the skull or throat stays behind | Follow the endpoint goal to both its guide driver and the separate control driving that deform joint. Check which local handles are intended only to steer tangents before adding parents. |
| Raising the nose produces too much bow near the skull | If the guide tail ends there, compare Ease Out at a fixed pose. Inspect the full-length guide first when it carries a middle control that in turn steers two shorter spans. Hold follow settings fixed. |

### Check two follow controls independently

For a rig with a root reference, insert a helper between each rotating parent and its child control. Match the reference axes in rest position. A world-space Copy Rotation from the root can then override inherited rotation while the joint travels. Turning the root also turns that reference. Check the intended reference before calling the result a locked gaze.

Define follow as a float from zero to one on the animator's pose bone. If full constraint influence cancels inherited rotation, drive influence with `1 - var`. A direct mapping reverses the slider. Copy the pose property data path into a Single Property variable on the armature object. After copying a driver, replace its path and test unequal settings.

1. Hold the root still. Pitch the chest with neck follow at zero and then one. Check the attachment travels both times and only the latter inherits the pitch.
2. Leave neck follow at one, pitch the neck and set head follow to zero. Check the muzzle stays aligned to the reference. Raise head follow to one and check it turns with the neck.
3. Inspect each midpoint separately. Two identical midpoint values can hide a duplicated binding. Intermediate influence blends rotations at the current time. It does not add a delayed reaction or guarantee half the final muzzle angle through two joints.

## Shape a tail with local offsets and grouped curls

Start with three tests. Lift the base while holding the tip's local pose, curl only the last section, then move a single point sideways. Each test isolates a different path.

1. **Local offset.** For a chain of N spans, put an independent short control at each head and one more at the last tail. Each deform first copies its matching control in World Space with Replace, then stretches to the next control's head. Verify each original length in neutral. Parent each offset under its own FK handle. Keep the extra tip under the final FK with its offset intact. A missing last target leaves the tip behaving differently from every other span.
2. **Direct FK.** On a clean duplicate, clear any inherited constraints that read the offsets before parenting the offsets to it. Confirm a middle FK rotation carries all downstream points. Check the last endpoint through a large arc.
3. **Grouped rotation.** Insert a separate curl control between successive FK handles. The upstream FK parents the next curl control, which parents the FK at its own pivot. For a group of three, let the second curl control copy the first and the third copy the second. Use Copy Rotation with both spaces Local and mix Add on aligned axes. Start the next group without a copy from the previous group. It inherits the upstream pose through parenting but should acquire no extra local curl at the boundary. Test a small lead turn, a follower correction and a bend across two groups. Check for excessive accumulated twist.

**A smooth control arc still shows corners.** Hold the tightest useful curl and compare the mesh loops against the deform segments in wireframe. Changing the armature display to B-Bone exposes the divisions. Change Segments on one deform and compare the silhouette at the identical pose. If it helps, box-select comparable deforms while keeping the tested one active, then copy only Segments. Recheck taper and inside compression. Check the actual exported motion separately before relying on this deformation in a game.

**A spine correction drags the entire tail.** Trace the base to the main rear torso control. Let a coincident secondary move just its local attachment. For adjustable body follow, place an orientation helper between the last hip parent and first curl control. Check its up axis and neutral orientation against the root. With a world-space root Copy Rotation in Replace and influence `1 - follow`, zero follow takes the root orientation and one follows the hip. Turn hip and root independently and check halfway. Move the attachment as well. This control changes the orientation reference and introduces no time delay.

Use offset octagons for curl followers, shallow boxes for group leads and circles for direct FK. Keep separate source meshes when changing outlines. Inspect all layers together at the intended viewing distance and try picking adjacent controls in a bent pose.

## Before an automatic bind

Check the mesh before diagnosing the rig. Keep an untouched source and record the rest pose, object transforms, modifiers and any existing weights. On a rigged asset, changing the rest basis or welding vertices can invalidate animation, shape keys or bindings.

1. **Read scale first.** Inspect object and parent transforms. One reflected axis can make a blue exterior misleading. On an unbound diagnostic copy, compare the same view before and after applying just the intended scale. Confirm the dimensions and inspect face direction again. Applying every transform also changes other reference data.
2. **Check the intended outside.** With Face Orientation enabled, orbit under the jaw, between the legs and around the ears. For a closed shell with reversed faces, compare Recalculate Outside on the selected component and inspect again without the selection tint. Inside deliberately reverses the chosen side. Inspect open rims, internal faces and separate linings before using it.
3. **Distinguish a split seam from poor influence.** Inspect matching vertices on each side of a suspected crack. On a disposable copy use Merge by Distance only for the intended weld, recording the selection, threshold and removal count. Zero removals covers just that test. Preserve independent lids, lips, teeth and overlapping attachments.
4. **Compare the same motion.** Hold the armature, bind settings and view fixed. Move one paw by a known amount, inspect its neighbor and return to rest. If the other limb follows, compare group weights at both landmarks. An orientation overlay cannot certify a bind, and changing normals alone does not recompute weights already stored.

## A component follows the wrong bone after binding

Use a disposable copy and list the intended direct influences for each mesh. Preserve original groups, including masks and hand-painted work. Record the Deform flag per bone, the modifier stack, the object parent and the rest transforms. The flag belongs to the bone and affects every mesh using it. Hiding a bone or moving it to another collection does not isolate its influence.

| Evidence | Next check |
| --- | --- |
| Bone Heat Weighting reports a failed solution | Read the full report in Info. A parent, modifier and named groups can exist after a failed solve. Check actual membership and values in each suspect group. Inspect scale and mesh integrity before retrying. |
| A globe shaft tugs the socket | Inspect its group on the body as well as on the eye mesh. With Zero Weights set to Active, look for a low positive fringe against black. Confirm a vertex value and repeat the same pose after correction. |
| The shaft moves but a rigid tooth stays behind | Check the exact group, the modifier target and the shaft's Deform flag. For separate rigid arches, assign each complete connected island at weight one to its intended arch and zero to competing deformers. Invert a selection only if all geometry is visible and exactly two sets exhaust the mesh. |
| A shoulder carries a rear paw pad | Watch the pad bone itself. Trace pad to digit, digit to limb and limb to torso. Check copied parents and constraint targets on both sides. If the bone follows correctly but the surface lags, inspect the groups instead. |

For a fresh bind, restricting the enabled deformers per mesh can prevent stray assignments. Preserve intentional overlap such as a tongue root following the mouth floor. Restore the intended flag set before testing every component together. Keep controls and helpers that should never deform disabled. A motion test with a suspect bone switched off cannot prove that its unwanted weights are gone.

### If a heat solve only succeeds at a larger scale

Treat a uniform temporary scale change as a controlled comparison on an isolated copy. Record the original world transforms and parent inverses. Verify the mesh follows the rig to the same effective scale and stays aligned. Reparenting can change that relationship. A modifier target and object parenting are independent links. Compare their states, world dimensions and rest landmarks after restoring the original scale. Reject a displaced result even if the warning disappears. There is no universal multiplier.

Finally move the head with gaze fixed relative to it, open each arch alone, curl the tongue, then flex each limb and one digit at a time. Verify both a moving landmark and a stationary neighbor in every test. An eye should travel with the head while turning about its own center. A digital pad should travel with its own toe while the opposite limb stays still.

## When the belly follows a front paw

Hold the torso controls fixed. Mark a rib, the armpit fold and a belly loop behind the foreleg. Sweep the foot goal forward and back, then raise it. Watch the evaluated spine bones. If they travel, trace the solver and parenting first. If they stay put while the belly follows, hold the revealing pose and inspect the skin.

1. **Find the overlap.** View the wire and inspect each upper leg deform group separately, including successive segments. Orbit underneath. A faint band can reach around the rib cage. Compare the same vertices in the supporting spine group and record which groups are locked and whether Auto Normalize is on.
2. **Control the boundary.** On a working copy use Draw in Mix mode. Weight sets the target. Strength, pressure and falloff govern how closely a stroke approaches it. A low positive target can add influence to clean vertices. Restrict the stroke to the intended region. Check the far side and keep the load-bearing part of the fold.
3. **Limit smoothing.** Compare one Blur pass with a held stroke that repeatedly crosses the same edge. With Accumulate enabled, repeated dabs can flatten the peak. Check each brush's own pressure and face settings. A flat curve reaches the rim at full effect. Return to a tapered curve for the outer transition and check for a new fringe.
4. **Retest the pose.** Confirm the supporting torso groups still carry the belly, inspect the total deform weight at the marked vertices and repeat the foot sweep. A smooth map can still pull too far. Check the unshaded loops and the solid silhouette at contact and extension.

### When only one side has stray weights

Check the group pair, mirror plane and real vertex correspondence on the rest mesh. Mark one known zero on the clean side, its unwanted positive counterpart and a neighboring pair outside the brush. Test only a region intended to match.

In some Weight Paint setups, X symmetry with mirrored vertex groups and Topology Mirror can propagate existing values during a **zero-strength Blur** stroke. On a copy, stroke over the clean source and reselect the opposite group. Compare all four numeric samples before and after. The source and outside controls should stay unchanged and the stray value should clear. Moving wire alone cannot confirm success. If pairing fails or values stay unchanged, undo and diagnose correspondence before trying a wider transfer. Preserve intentional asymmetry and restore strength before ordinary smoothing.

## Check a weight correction against a second movement

Retain the pose that revealed the flaw and one other action using the same vertices. Record the two silhouettes before changing any field. If Blur repeatedly rounds a boundary while the wrong surface still travels, inspect support on both sides of the boundary. Restore missing support with a localized Draw pass. Check the same samples after smoothing and replay both actions.

| Region | First check | Second check and correction |
| --- | --- | --- |
| Throat | Pitch the closed muzzle down. Look just behind the jaw for a notch. A narrow increase in head support there may steady the outline. | Level the head and open the jaw wide. If the throat now stays pinned, reduce head influence only along the underside and extend the appropriate chin field into the gap. Soften both edges. Inspect solid profile without overlays, then open with the head lowered. |
| Ear socket | Fold the base back. If the crown travels, trim the base group's reach onto the skull and check the ring of head support around the socket. | Raise the ear. If it hinges above a stationary root, restore a small amount of base follow along the lower rim. Test the second and tip controls separately. Clear the base rotation for access to the back, then reproduce the fold. |
| Tongue | Hold the jaw open. Curl a middle segment, then lift from the first FK. An apparently good tip can hide stretch at the floor. | Hold the tongue controls neutral and move the jaw. The attached underside should travel with its mouth support. On the tongue mesh inspect that support and every central and lateral group reaching the attachment. Keep the upper blade mobile. Recheck under lift with the body and lining visible. |
| Paw | Press one digit and compare the pad center, front and rear rim against the floor. Check the larger central pad independently. | Release the press and curl the toe. If the rim sinks on press, inspect excess toe influence on the contact patch. If the pad collapses as a unit after removal, restore some toe support at the sides. Check between digits and repeat from below on each foot. |

When moving from a body to an insert, recheck the active mesh, group pair and mirror axis. Group mirroring can be checked while the X axis is off. Verify a fresh stroke on the opposite group. For precise zeroing with Mix, inspect strength, pen modulation and a flat falloff within a restricted selection. Confirm the value numerically before softening adjacent rows. A contact hidden by another surface warrants a close perspective view and a check from the opposite side.

## From the control to a vertex

| Stage | Evidence to record | A failure this can expose |
| --- | --- | --- |
| Input | Animator-facing channel, limits, neutral value, units, keyed range, visible widget | A slider moves while its property stays constant. A custom shape can be offset from its bone. |
| Mapping | Driver variable path, target, interpolation, clamping, sign, mix and influence | A mirrored control uses the correct path but the wrong sign. An influence clamps before full closure. |
| Mechanism | Rest axes, parent space, constraint stack, helper bones, IK chain length, pole and stretch | A child inherits an angle and also copies it from the same parent. A pole crosses the chain at extension. |
| Deformation | Deform flags, weights, corrective shapes, evaluation order, neighboring groups | A working helper never reaches the deform bone. A lip corner follows the jaw twice. |
| Surface | Eyeball clearance, gum contact, pad footprint, hair attachment | A valid bare pose can still bury the eye or allow a fringe to penetrate the lid. |

A mesh named for anatomy can be a sculpting reference. Confirm armature objects, deform modifiers, bone names, constraints, actions and any external links before calling a file a usable rig. A recording can establish motion without supplying any of those controls.

## When a bone follows the wrong part of a control

In Pose Mode identify the owner by its constraint stack. Record the target object and bone separately. For Add with Targets, select the target first and the owner last. Check the active name before using Ctrl+Shift+C in the default keymap. Overlapping heads can hide the second shaft. Compare outlines in wireframe with different B-Bone display widths.

| Symptom | Test on a diagnostic copy | Interpretation |
| --- | --- | --- |
| An ear tip can turn and scale but refuses to translate | Check whether its head shares the parent tail. Compare a small target translation on a free base. | A connected head stays anchored even with all axes enabled and full influence. Copy Transforms can still pass rotation and scale. Preserve the joint when the intended movement is a hinge. |
| Two controls snap together | Isolate Copy Location with all axes, full influence, Head/Tail zero and Offset off. Compare World on both sides with Local on both at zero pose translation. | World aligns the heads here. Local can preserve rest spacing. Different rest axes can send the same local X along different paths. Compare Target set to Local Space (Owner Orientation) with Owner still Local. |
| A marker travels when its target only rotates | Keep the target head fixed and compare Head/Tail at zero and one in world space. | The tip sweeps an arc. Copy Location can follow that arc while the marker stays upright. Check a disabled or inverted axis separately. |
| An independent pose edit disappears | Compare Offset for Copy Location and Add versus Replace for Copy Rotation. | Check a second rotation axis and a turned parent before accepting an additive mix. A single hinge cannot establish the result of combined rotations. |

Record the evaluated pose and the stored channels before releasing a constraint. Setting Influence to zero can reveal the old input. Disable and Keep Transform beside Influence attempts to hold the current pose with the entry still present. Apply removes the entry. Check the resulting world transform and neighboring frames. One unchanged pose does not establish a baked clip.

### Check a slider from neutral through overtravel

1. Inspect each limit in its own owner space. For a single local translation axis, enable both bounds on each unwanted axis and set them to zero. Drag diagonally. If the visible control stops but the input keeps accumulating, compare the field during a second drag with Affect Transform enabled. Check keyed values separately. For scale the neutral factor is one. Zero along local Y can collapse the shaft.
2. For a slider driving ear pitch, read the target distance under Map From and the owner angle under Map To in Transformation. If local Y drives local Z rotation, set the Z row's Source Axis to Y. Record units, mix and the actual rest angle. Derive travel from the rig.
3. Test the two ends, midpoint and return to rest. A symmetric range should map zero to its center. For a one-sided rise from zero, set both lower endpoints to zero. Swapping the output ends reverses travel. Beyond the range a clamped output holds its angle. Extrapolate allows further travel, so check clearance at the ear and coat.

### Distribute a verified constraint stack

Select recipients first and the configured source last. Inspect existing entries before using Pose > Constraints > Copy Constraints to Selected Bones for the full stack. In setups with the verified Copy Attributes Menu add-on, Ctrl+C > Copy Selected Constraints can choose individual entries. Confirm the installed version and keymap. Ctrl+Alt+C can clear the selected bones' existing constraints. Avoid using it as preparation on a working rig.

Compare the target names, stack order, spaces and influence on each recipient. Two ears that tilt together may still point to the same side's control. Test each side alone and then check neutral again.

## When the chain bends and the skin stays behind

Pick a hinge, one nearby vertex and one vertex that should stay still. Compare the same pose, frame and viewing angle at each check. On a supplied reference, inspect settings without changing the original.

1. **Check evaluation.** Rest Position can show a straight skeleton with nonzero pose channels still stored. Return to Pose Position to inspect the evaluated bend. Clearing pose channels changes the input. Merely changing the display state preserves it.
2. **Trace the modifier on the affected mesh.** Confirm the intended Armature object, viewport evaluation and binding method. With vertex group binding, match the exact bone name to the mesh group. Check the optional modifier mask separately. A group can survive a missing target or a disabled Deform flag. A control without direct influence can still drive a deforming child.
3. **Measure the boundary.** With the relevant group active, inspect Weight Paint overlays. In the standard color ramp, Zero Weights set to Active separates black zero regions from a blue fringe of small positive weights. Check a suspect vertex numerically and inspect adjacent groups at that same vertex. Black for this group says nothing about its influence from other bones. Orbit to see the inside and back of the fold.
4. **Isolate curvature.** If both ends follow but the middle looks angular, compare a single B-Bone segment with a segmented span on a diagnostic copy. Hold the pose, weights and topology fixed. Inspect the outer contour and the compression inside the bend with overlays hidden. B-Bone display width changes the drawing. Segments can change actual deformation. Check mesh density and playback in the target runtime independently.

### Transfer a foreleg mechanism to a hind limb

Start with an anatomical map. Identify the pelvic attachment, knee, hock, toe base and pad contacts on the existing rear deform chain. Keep these references intact. Similar segment counts can conceal different bend directions and a missing auxiliary stretch link.

1. Isolate one side's controls and helpers. Hide the deform set temporarily, turn off widget display and inspect in Stick mode from two angles. Exclude the global root, spine and opposite limb. Preview and cancel a small grab to reveal anything left behind. Duplicate the working set only after verifying selection.
2. Register the hip, knee, hock and toe base in order. A translated paw can fit while every upper joint is misplaced. For coincident heads, snap to a single known cursor position. For repeated joint edits, hide competing surfaces and use Vertex snapping. Check the snap base. If a short helper pulls the snap off target, cancel, align the main joint and position the helper's free end separately.
3. Reveal connected parents before diagnosing an immovable endpoint. Compare both ends of each pastern link. Check the sole in bottom view and pad height in profile. If a control was shortened for display, establish the original length and pivot before recovering it. Two successive halvings leave a quarter length. Do not apply the same correction across different sets.
4. Locate the pole on the intended side of the knee bend. Check the guide end against the pole head and the handle spacing against the foreleg pole. In a Y-aligned limb, matching X and Z can preserve the guide line while spacing the handles along Y. Derive the plane again for angled limbs.
5. Check roll after fitting endpoints. For parallel overlapping links, select the copied helper first and the matching hind deform last in Edit Mode. Verify the active name, then use Recalculate Roll with Active Bone. Confirm the local axes and bend direction. Matching roll cannot repair a wrong parent, inverted link or stale driver target.

Before accepting the transfer, inspect every copied constraint target, settings path, chain length and stretch endpoint. Move one goal at a time. Watch for an unrelated foreleg response, a knee flip, or a pad that slides while the claws hold still.

### Diagnose a copied hind limb in neutral

Compare the fitted bones in Edit Mode with the evaluated chain in Pose Mode at a known neutral pose. Check the first joint that moves, then its inputs. Preserve the original rig and record the old targets and stack order before changing a solver.

| Symptom | Check | Confirmation |
| --- | --- | --- |
| The reach helper pulls back toward the old ankle | If the hock belongs inside a three-link solve, locate the old goal and pole before retiring the two-link solver. Put the goal at the third tail and the solver on link three. Check Use Tail, chain count and pole side. Aim and stretch the reach helper toward the intended toe endpoint. Inspect Head/Tail on both constraints. | Recalculate Stretch To rest length in neutral after retargeting. Align the pole angle against the intended bend plane at close range. Recalculate the pole guide's own rest length separately at its chosen pole endpoint. Move foot and pole independently. |
| All toes swivel together | Inspect the common parent before editing individual digits. A Track To with Target Z enabled uses the target's orientation as well as its position. Find the exact target by name and reveal hidden controls, including the next link. | Compare local up axes and the tracking direction. Align roll against the intended reference where the projection is well defined. Repeat the mode change, then rotate and spread the toes. |
| A shin twists after Copy Transforms | Compare local frames with neighboring segments. For a confirmed half-turn around an unchanged longitudinal axis, add 180 degrees to the existing roll on the reference. A generic global-axis reset can lose the original tilt. | Match only aligned counterparts using Active Bone. Reveal each overlapping set and repeat the neutral and bent checks with the skin visible. |
| A pad drifts on secondary stretch | Inspect the parent of the pad and its private helper. For a pad that travels with the toe, verify the toe control is the intended parent of both. Separate the shared local press input from the individual Stretch To targets. | Hold press neutral and move the toe, then leave the toe still and vary press. Check the contact end and each helper in profile. A stable endpoint alone says nothing about force. |

For a middle helper between two controls, inspect the upper world-space Replace copy at full influence, then the lower copy at half influence, then the aiming constraint. A half influence acts on the preceding result. Test each end separately and check scale inheritance on the terminal helper. Clear inherited Custom Object drawings from mechanical copies only.

A static zero and a driven zero can look identical in a neutral pose. Trace the copied variable to the rear settings before distributing the driver. Sweep the front and rear switches independently. If the hock responds in IK but its arrow points backwards, correct the custom shape rotation and offset. Reserve roll edits for a verified frame error. Inspect from two angles, rename only the selected functional set, and recheck the pelvic exception, driver paths and foot response after renaming.

### Audit a limb switch with two different poses

Place the FK paw visibly away from the IK goal for diagnosis. Keep the settings handle accessible. Record the evaluated pose and display at both ends and halfway. In the following layout the property `s` runs from zero for IK to one for FK. Check the actual polarity before copying a driver.

| Receiver | Input | Failure to look for |
| --- | --- | --- |
| Each upper, lower and ankle helper | First a full IK Copy Transforms, then a matching FK Copy Transforms at influence `s`, both World Space and Replace | Only the upper link switches if the other two later rows stay fixed. Each row needs its own bone target. |
| Toe links with absolute IK orientation | Give each IK Copy Rotation influence `1 - s`. Keep separate manual or additive corrections intact. | A turning FK ankle leaves the toes pointing in world space. |
| Shared shoulder and paw master | Check the parent of each proximal chain and the offset parents of the loose foot handles. | The shoulder moves only one chain, or the foot leaves controls behind. Trace any obsolete target, its keys and downstream stretch inputs before removing a control. |
| Rear pad | Follow both ends through shared toe rotation, press and spread. | A tracked tip can move correctly while the pad root stays fixed under the wrong parent. |
| Custom shape display | Multiply each fitted component by `s` for FK or `1 - s` for IK. Leave shared controls available. | A hidden handle can still drive the pose. Both sets may shrink during a gradual blend. |

Use the armature object and the exact copied pose property path for a Single Property driver. Check input and result numerically. Copy only the driver after verifying one receiver. An expression of `s + 1` cannot reverse the response. Repeat with matched world poses to check continuity at a switch. Identifying the two source poses alone does not establish a seamless transition.

### Isolate reach, paw size and ankle follow

- Move the IK goal just inside reach and then well outside it. If the paw inflates, trace the active transform source upstream. For a foot intended to retain master scale, inspect a full world-space Copy Scale from the master after ankle tracking, without offset. Check that body scaling and the FK pose still behave as intended.
- On a stretching link, calibrate a local Y Limit Scale after Stretch To at the onset of bending. A maximum above one still allows some extension. If a property of one permits stretch, the *limit* influence is its complement. Test both values at the same unreachable target.
- A float labeled chain length can blend two existing solutions. For endpoints two and three, `value - 2` maps to zero and one on a follow helper's Track To influence. Check for half influence at 2.5 and an in-range reset. The actual IK chain counts can remain fixed.

### Fit the drawing to the gesture

On a generated Rigify armature, inspect the widget collection's viewport restriction in the Outliner. Identify the required source objects separately from the generated rig. Check mesh sharing before changing a loop diameter. Independently fitted rings can use distinct mesh data and retain unit display scales. Keep side-specific offsets out of shared bilateral geometry.

- Inspect the local extent of each drawing. A flat XZ ring can collapse on X and Z, a sphere needs all three axes, and a single Y edge needs only Y. Apply display drivers to custom shape scale. Leave pose scale unchanged.
- Reuse an arrow with a quarter turn in the second control's display rotation to distinguish press from spread. Verify local travel against the skin, enable Affect Transform on the local limit where appropriate, lock unrelated channels and try a free drag.
- For ambiguous poles, trace a guide from the bending joint to the pole. A separate helper can stretch to the pole and draw a Y edge sized to bone length. Keep the guide out of the solver inputs and skin weights. Orbit and move the pole to check both ends and the clearance around its handle.

### Read a custom control without changing its motion

Toggle Shapes in Armature Data to compare the widget and the underlying bone at one pose. Record the custom object, transform override, length scaling and local offsets. For one hard-to-read control, inspect its custom shape rotation or scale. For a whole family of rings, check which bones share the source mesh. Editing its vertices changes those drawings together. Rotating the source object in Object Mode can leave the drawings unchanged. Verify the joint center and skin in the original pose after any display edit.

Older rigs may show layer buttons for visibility and Bone Groups for selection and color. Check hidden bones and group membership independently. A gap in the visible chain can be a filtered layer. Use the Outliner and Relations to confirm actual parentage. Colors and numeric suffix order alone cannot identify a deform bone.

## Read the torso and limbs together

- Track the center of mass control, rib cage, pelvis and spine controls. Determine which chain inherits travel. A smooth spine arc can coexist with a second unintended translation on the shoulders.
- At the neck, record the head's reference space, which part follows the chest and which property changes the follow amount. If the gaze jumps during a space change, compare the world matrices on either side of the change.
- For a foreleg, track the shoulder blade against the rib cage before blaming the elbow. For the bent hind leg, locate the knee, hock and actual toe contact. A mirrored control shape provides no evidence about local bone roll.
- Read the heel, ball and toe pivots as a sequence. Identify when load leaves the pad. If a toe rises correctly and the pad stretches, inspect the bridge from the stretch helper to the pad deform group.
- For a tail, distinguish a broad curve shared along the chain from a local correction at the tip. Check whether the base already inherits pelvic rotation. Two tails can use one action with separate rest directions and clearance checks.

### Select a control by what needs to stay fixed

| Shot requirement | First control to inspect | How to judge it |
| --- | --- | --- |
| Lower the chest with a planted paw | IK goal and pole | Track a pad against a floor mark while the shoulder descends. Check the elbow plane and the load on the toes. |
| Swing a paw freely or paddle | FK from the shoulder through the wrist | Trace the paw arc and the timing of each joint. The same limb can need a fixed goal again at landing. |
| Turn the muzzle toward a sound | Head goal with neck support | Compare the direction from above and the silhouette in profile. For a passive head bob, inspect how motion travels from the chest through the neck in FK. |
| Lift the chest while keeping the pelvis low | Separate front, middle and rear spine controls | Watch rib cage spacing and the belly contour. For a long twisting arc compare rotations along the spine. |

**If a leg jumps during a switch**, find the bone receiving both chains. Follow its output through any stretch helper to the weighted bone. On an ordinary stack with full IK Copy Transforms above a driven FK Replace, a lower influence of zero leaves IK in control. At one the later FK result wins. One driver can perform this handoff. Verify the actual target names, spaces, input property and driver expression.

Before switching, match the incoming controls to the outgoing evaluated pose. For IK check the paw transform and bend plane. For FK compare rotations down the parent chain. Step across the change and compare the elbow or hock, pad and toe in world space. A matched ankle can hide a paw twist. A colored influence field alone cannot show whether a matching operation exists.

### When several toes turn toward the same claw

Inspect a single paw from above and in profile. Mark the shared lift pivot and each digit's own hinges. A central reverse chain can move several toes together while separate FK controls allow individual bends. Check one digit with a different offset from its neighbors. Equal poses can conceal a duplicated target.

1. Select the deform and verify which FK segment supplies its final transform. Rotate that FK alone, reset it, then reveal the forward and reversed helpers for that same digit.
2. Where a reversed root carries the corresponding forward root, inspect the next two joints. Reparenting every forward segment to its reversed mate breaks the forward hierarchy used for local rotations. One option is to preserve the forward chain and aim its downstream segments at their individual reversed counterparts. Check which endpoint is now the head after reversing direction.
3. Copying a Track To row can send every selected segment toward one original tip. Keep the verified axis settings where the rest frames match. Check the target object, side, digit, segment and endpoint on **each** owner. Recheck in top view for diagonals crossing into another digit.
4. Turn the shared lift, then the tip pivot, then one manual FK control. If only the center moves, inspect the offset parents of the individual reversed roots and tips. If the shared motion erases a manual curl, inspect the FK rotation mix and spaces. An additive local rotation is one option for matching forward and FK frames.

Judge final pad contact on the posed surface. Correctly paired shafts alone cannot show whether the paw slips or individual pads penetrate the floor.

### When the group curl looks right but the toe tips fold twice

A control can face the right way while sending the wrong local rotation to its readers. Rotate only the shared proximal FK and watch one off-center hinge. If it orbits the central hinge, restore its own parent. If it stays attached but overcurls, trace both paths from the shared proximal turn.

1. Let a common proximal control carry the individual digit bases. Keep each distal link in its own chain. For matching rest frames, add the common distal curl to each local rotation. Keep the per-digit targets intact.
2. Put the common distal control under a helper that carries the inherited turn. If the control must stay on the proximal tip, copy the tail position with Head/Tail at one. A connected helper cannot freely relocate its head. If location belongs on that helper, disconnect it while preserving the intended parent.
3. Keep the inherited turn upstream of the local channel sampled for curl. Otherwise the individual chain can carry it once through parenting and again through the copied turn. Test proximal alone, shared curl alone, one independent curl and all three with lift.

### Paw contact tests for roll, compression and spread

**Roll.** Place four pivots at the support edges in sole view. Verify height in profile. Insert the pivot chain below the master and above the existing foot root. On passive pivots, copy only the intended local rotation channel with Replace. Follow with a local limit. For a frame with X pitch and Y bank, the front and rear split the two signs of X, the sides split Y. Test a small positive and negative angle to identify each edge, then sweep through zero and a diagonal. If both edges turn, check axis masks and limit owner spaces. To probe a pivot directly in a test copy, mute the incoming Replace row and restore it before testing the input. Watch claws and pads separately.

**Compression.** Carry one upper target per digit with its FK and the large pad target with the shared base. Let the press input lower the foot branch beneath the master. Where vertical travel is aligned with local Y, counter inherited travel on each weighted pad with an offset, inverted Y-only Copy Location in matching local spaces. Evaluate Stretch To toward its own upper target **after** that correction. If the base stays put but the pad fails to shorten, check row order. Copy only the shared location row and verify order and target on every pad.

**Spread.** Mark the wrist and the rear pad in top view. If sideways press travel moves the wrist, holding a single pad in place will shear the foot. Give spread an independent control. Map bounded local travel to additive splay on the FK roots. Reverse the output endpoints across the centerline. Start with a smaller response for inner digits and tune the gaps on the visible surface. Check that neutral restores the fan and that compression still works at partial spread.

### When the paw rocks under weight or folds on lift

Hold the master still and rotate only the weight control. Compare the visible floor contacts with the evaluated toe guides. Then reset and lift from the toe tip. These two tests expose different paths through the rig.

- **All toe bases rock while their guides stay planted.** Inspect the actual parents of the manual roots. An Outliner name match may be a vertex group. Trace the pose bone. A central helper can inherit position from the pastern and copy the evaluated orientation of the planted guide. Remove inherited rows from new copies first. Parent the manual roots with offsets. If only the rear pad still rocks, trace its separate deform parent.
- **One outer digit floats.** Keep the primary local curl. Where the frames agree, try a second additive local rotation from the shared lift, reversing the bend axis if the correction opens the gap. Bracket the first gap and first penetration in profile. Retune after any parent change. Recheck a manual curl at intermediate lift.
- **Neutral changes on switching modes.** Inspect overlapping bones as sticks in wireframe. A hidden deform can retain a different roll from its corresponding mechanism. In a working copy, isolate only the matching rest frames, exclude unrelated controls and check the unposed surface before accepting any roll edit. Preserve existing animation.

If the pastern folds with the master, compare against a manually corrected profile. For a paw that points outward, a toe-tip master can still face the direction of travel. Try an independent three-link IK guide including the pastern. Clear copied constraints, detach its goal from the solved chain and test the three links alone. Carry the goal with the toe lift, preserving its offset.

Aim a helper above the weight control toward the solved pastern joint. Verify the endpoint and up axis in motion. Compare tracking off, full and partial at the same raised pose. Full tracking can remove wanted follow. Keep the animator's weight rotation on the child. Check for a dependency loop, then test forward travel, toe lift, manual weight and return to neutral in combination.

### When the toes spin during a foot roll

Identify the weighted chain and the control chain. In a reverse foot their directions can oppose each other while the bones overlap. Mark one pad and the outer toe. Rotate the toe control and the upper control separately. Check both landmarks from the side and along the foot. A fixed tip can hide rotation around its own shaft.

- For Track To, choose distinct Track and Up axes. If local Y follows the toe and local Z points through the top of the foot, try Y and Z. Check rest roll before interpreting a twisted neutral pose. Recalculating roll changes the rest basis and can affect existing animation.
- Compare a small bend with a near-vertical lift. With Target Z enabled, the up reference follows the target's Z direction. Check that direction through the entire lift. An up reference nearly parallel to the aim gives little information about twist.
- Compare Damped Track at the same target point with only one tracking constraint active at a time. It can agree on aim while the pad turns under an inherited rotation. If the shaft stays steady but one patch of skin travels, check its weights.

### When an IK goal pulls the torso

Trace parents from the IK owner. Count the owner as one when Use Tail is enabled. A chain length of two includes its parent. Zero can extend all the way to the root, including an offset parent added later. Set a deliberate boundary and check that the first bone outside it stays still during an isolated goal drag.

For a neutral setup, compare the independent goal's head to the last tail. A goal extruded from the tip can still be parented inside the chain. Verify its parent and check for feedback. Hold the goal fixed and move only the pole to identify the bend plane. Compare that plane to the intended rest bend from two views before tuning Pole Angle. A quarter turn is specific to a particular rest basis. Test near extension and through the return to flexion.

### When a foreleg pinches at rest or widens on reach

Test a neutral leg, a bent reach and an overreach from the same front and side views. Inspect these paths separately.

- **Neutral pinch.** On a midpoint helper, two world-space Copy Transforms in Replace mode at 1 and 0.5 carry scale and rotation as well as position. With opposite transverse axes on the inputs, the midpoint can sit exactly in place yet rotate a child by a quarter turn. Compare local Z on both endpoints in Edit Mode with the evaluated axes in Pose Mode. Damped Track can aim down the span while leaving a roll error. On an unanimated working copy, check matching deforms, helpers and controls together before changing roll. Recheck the pole afterward.
- **Missing local adjustment.** Keep the midpoint blend on a small helper with the manual secondary as its offset child. If a larger bone receives the IK or FK pose, carry the small helper under it. Reparenting the child directly to the larger bone bypasses interpolation. Move one endpoint, then offset the child alone.
- **Unreachable goal.** Inspect Stretch on the IK constraint and IK Stretch on each solved bone. Trace the actual solver target. In a limited setup a straight helper spans the solved base to the ankle. It tracks and stretches toward a separate weight control. A local Y maximum after Stretch To caps the span. Copy Location at Head/Tail 1 sends its tail to the solver as the goal. At overreach, the visible control can travel further. Measure the cap against the neutral straight-line distance between the endpoints, which can be shorter than the sum of the bent links.
- **Paw reaches but the pastern turns incorrectly.** Keep the terminal joint in its solved hierarchy. Check the orientation source separately from the copied location. A reversed control may present its tail to the span and its head to a Track To on the short joint. Verify the joint's deform follows that rotation. Foot contact still needs a separate check.
- **Leg gets thicker as it extends.** Inspect inherited scale on the joint controls. Where the goal is constant width, try root Copy Scale on an intermediate parent, keeping local scale available on the child. Midpoints already copying those endpoint transforms may receive the correction automatically. Compare width at the same anatomical cross section during reach, manual resizing and a uniform whole-character scale. A silhouette check alone cannot establish volume preservation.

### When a helper misses one endpoint

For a span between two moving controls, inspect the base and tip separately. A full Copy Transforms in Replace mode can place the base, then Stretch To below it can aim and size the span to reach the far control. Reversing these rows can overwrite the stretch. If the gap appeared after a rest edit, compare Original Length with the intended neutral distance and reset it only in the verified neutral setup. Confirm which end of the target is used. A duplicated helper may carry a copy of the very constraint it should drive.

**Check stack order with a measurable displacement.** For two ordinary Copy Location entries in the same world space, all axes enabled and Offset off, follow the rows from top to bottom. With starting position P, targets A and B and influences a and b, the result is `(1-b)((1-a)P + aA) + bB`. With 1 then 0.5 the owner sits halfway between the targets. With 0.5 twice, a four-unit displacement of A moves the owner one unit and the same displacement of B moves it two. The starting position retains a quarter of the result.

Recheck the assumptions for local offsets, additive rotations and mapped channels. Seeing two controls contribute independently to a single bend does not establish that their order is interchangeable under compound motion. Inspect IK separately at the chain level.

### When the eye points above a gaze target

Read Damped Track on the owner. Head/Tail chooses a point on the target bone. Track Axis chooses the signed local axis on the owner. With a free owner at full influence and no competing constraints, move the target to one side and compare the direction from the eye pivot to the target head at zero and its tip at one. The shaft can point along that line while its tip remains short of the target.

If the control aims correctly, check the iris separately. Positive Y follows the shaft, but the visible forward direction depends on the eye binding. Check a second view and compare both eyes at rest and off center. A pair of bare bones cannot establish eyelid clearance or a convincing gaze.

## Trace one facial landmark from control to skin

For a face built from short deform chains, audit one mouth corner from three angles before copying a setup across the face.

1. **Map the joints.** Keep the slant of each deform on a shorter mechanism copy at its head. Use one consistently oriented secondary control for each point meant to move as a unit. Parent its associated helpers with Keep Offset. Extruding from every tail can create several controls at a junction and none at the beginning of a chain. Orbit through the chin, muzzle and brow. A duplication suffix filter can miss a uniquely numbered bone. Check the local axes directly, especially when the roll reference runs parallel to the shaft.
2. **Trace both ends.** In a world-space Copy Transforms setup, verify Replace from the matching helper first. Check Stretch To separately against the next helper head. A free end may need the terminal control itself as the target. Two heads coincident at rest can separate in a pose. Move the intended target and confirm the correct endpoint follows. Constraint color alone cannot confirm a second row or its target.
3. **Separate local and shared motion.** A larger lead at the same pivot can parent the original secondary. For nearby independent secondaries with aligned axes, inspect Copy Location with Offset and both spaces set to Local. A sudden spike as the constraint is added warrants checking the two spaces before changing skin weights. Preserve the ability to adjust each secondary independently.

**Measure the paths before adding another link.** In an aligned, translation-only test with unit scale, a corner moving 4 mm drives a middle lead at half influence by 2 mm. A neighbor taking half of that moves 1 mm. A second additive half-strength offset directly from the corner can add 2 mm, bringing the total to 3 mm. Compare measured travel with each contribution isolated. Parent motion, mismatched axes, constraint order and non-additive mixing can change that result.

Hold the lead still and inspect the surface. A raised lip can leave a compressed strip just above the rim. Inspect that strip's own control and follow its nearest moving landmark. A cheek dragged too far behind the corner needs less follow, while a gap beside a closing lid can need more. Retest in both directions and on release. Check anatomical side by bone name. Unexpected movement across the midline needs its own diagnosis. Manual lid contact establishes only that pose, leaving automated blink timing and clearance during gaze changes unverified.

## Draw an animator's facial panel

Use the animal's face as a map. Place paired brow tracks above the lids and place the mouth below the nose. Check the character's right and left against the rig identifiers in front view. A narrow slot can suggest one axis and a square can suggest two. A drawing alone establishes neither the limits nor the response.

- **Labels.** Keep editable text and a separate working copy for conversion. Center each label horizontally. For matched positions across a centered panel, use equal and opposite horizontal offsets and edit the side suffix. Mirror the tracks separately so the letters remain readable. Check the assigned font and compare a curved letter and a small dot at the intended zoom.
- **Spacing.** For a centered pair, use a shared bounding box pivot and Affect Only Locations to vary the distance between labels without stretching the glyphs. Confirm both anchors moved equally. Restore the previous transform options and pivot afterwards. If a single selected object refuses to resize, check Locations first.
- **Wire display.** Compare unfilled text with a reduced preview resolution. Preserve legibility before converting the working labels to meshes. After applying a mirror on a copy, inspect any complete frame crossing the center. Select one connected island and temporarily hide it. A second identical outline underneath indicates duplicate geometry. Confirm both before removing the extra.
- **Final drawing.** Join compatible meshes with the intended frame active. Check the origin before centering geometry around it. Inspect in solid view as well as wire view. On a dedicated outline mesh, removing only faces can preserve the border and labels while clearing opaque planes. Compare the result against the editable source.

Assign the drawing to a dedicated display bone. Check its deform flag, length scaling and custom shape scale. Size it beside the head and inspect at the closest ear pose. Keep the actual slider controls independently selectable. Verify neutral, each endpoint, the named facial response and the return before declaring a slot operational.

### Place controls when the panel disappears in Edit Mode

A custom panel can appear in Pose Mode while Edit Mode shows only its carrier bone. On a working copy, make the source outline visible as a temporary guide. Snap the cursor to the carrier and move the guide's origin into alignment by moving the whole object. Match orientation and size in Object Mode to preserve shared vertices. Check opposite corners and a side view for depth errors. Use the Outliner to select the guide if the carrier intercepts clicks.

For a rectangular slot, select its four corners or just the connected outline. Box selection can pick up lettering and shift the center. Snap the cursor to the selection, then place the control base there in armature Edit Mode. If a duplicate displays a miniature panel, check the Custom Object it inherited. Clear that assignment on the duplicate, check that deformation is off for a control and assign the handle shape.

Give each eye separate positions for upper lid, lower lid and blink. Try two horizontal ovals and a round blink handle. Copy the complete custom shape scale vector to the four lid handles only. Check that both blink handles remain round. Drag each handle past the drawn border to test its actual limits. The outline alone cannot constrain motion.

### Calibrate each slider in its own axes

Show bone axes in Pose Mode. Record the local channels that move the handle along its track. Group handles by permitted channels. A vertical track may need only local Y and a square may need X and Y. Lock unused location, rotation and scale channels. Where quaternion components have individual locks, inspect W on a recipient after copying XYZ. Copy its separate lock if it remains open.

1. With a neutral face, drag the actual handle to each edge and read its signed local offset. Allow for the handle radius. For a one-way pull, enable the stop at zero as well as the measured far stop. The opposite direction of travel may belong to another control.
2. Use Limit Location in Local Space and check Affect Transform for interactive travel. Drag beyond both ends, then back to neutral. On a square try all four corners. A handle escaping sideways with populated bounds can have Z enabled in place of X. Check both enable boxes. Gray numbers can remain after an axis is disabled.
3. Check facial movement separately. With matching local axes, a Copy Location on the facial control can take the panel handle as its target with Offset and both spaces set to Local. If the mesh shoots toward the panel, reset the test and inspect the two spaces and offset before touching weights.

### Make the lids meet under a shared blink

Trace the intended contact line with one eye at a time. A panel handle that moves vertically may need to drive a sloping path on the face. Inspect the upper and lower local axes against the direction of closure. On an unanimated working rig, a mirrored rest edit with Individual Origins can reorient paired controls around their own bases. Check for hidden helpers and any existing constraints or animation that depend on the old axes before a rest edit.

Keep separate upper and lower adjustments. Calibrate their stops by watching the seam. Add the blink contribution separately and test its full travel with both adjustments neutral. If both lids descend, check the sign of the lower response. Invert only the affected axis on that blink constraint. Reduce upper influence until its edge reaches the intended seam. Bring the lower edge up to meet it. Check for gaps, overlap and sliding at partial closure and with manual adjustments already engaged.

For subtler surrounding movement, let the brow follow the upper lid and the cheek follow the lower at reduced influences. Compare each with and without that extra motion. When copying across the face, retarget each blink contribution, keep the direct adjustments intact and verify the opposite panel handle has its own travel limits. Close each eye alone, then both together. Watch for an opposite brow twitch and make sure the face returns to neutral.

### Calibrate two axes and preserve the center

Write the mapping as input, output and two signed pairs. In a Transformation constraint, the Source Axis selector belongs to the **output** row. To convert horizontal travel into depth, pick the handle's horizontal axis on the depth output. Start with small finite distances at both ends. A temporary unit output paired with a much shorter input span can push the muzzle through the head. Zero the unused output ranges and confirm both spaces before enabling the constraint.

- **Ear.** Try a horizontal sweep for swivel and vertical travel for pitch. Check the ear cup, rim and tip from the front, side and above. If the ear stays twisted after clearing the handle location, inspect the unused rotation row. Changing its source to a stationary axis can leave an endpoint rotation applied. Zero both unused output angles and repeat the center test.
- **Nose.** Hold the handle against one edge and adjust the output corresponding to that input endpoint. Editing the opposite number may have no visible effect at the held edge. Check the bridge and underside independently for lift and lateral swing. Reduce the swing if a diagonal pull folds the lip.
- **Jaw.** Test pitch from vertical input and a smaller yaw from horizontal input. A jaw moving only from a manually posed bone may have a World Space target or the wrong source axis. Check both spaces and clear the manual test pose.

For a mouth that needs much more room to open than to close, place the neutral handle higher in the slot. Measure the new stops independently. Check the gap at zero. If a linear mapping has input endpoints `a, b` and output endpoints `c, d`, its output at zero inside that range is `c - a * (d - c) / (b - a)`. Asymmetric stops paired with equal opposite angles can introduce a jaw offset at rest.

One option is to keep the centered calibration, keep the actual handle limits and enable Extrapolate on the mapping. This continues the slope outside calibration. Predict the full excursion before enabling it. Inspect teeth, lip intersections and corner travel at each stop. A second corner mapping can plateau earlier than the jaw if it still clamps. Extend that response only when the larger movement is safe.

### Repair a corner that loses follow

Test direct corner movement, panel movement and jaw opening separately. If the point above the corner follows only the direct move, check whether the panel drives the parent while the follower reads the child's local location. Compare the child's local values through both actions.

1. On a copy, keep the shared jaw and muzzle blend on the helper. Transfer only the inputs the follower should see to the child it reads. Record the stack order and disable the old contributions on the helper during comparison. Verify the movement happens once and the broader blend remains intact.
2. For a rigid open mouth, try a small inward pull on the secondary corner point. A broader linkage may drive the lower lip through the teeth. Compare both sides at half and full opening. Reverse one output pair only if the other corner moves outward. A separate forward and back control should still work.
3. For a rigid patch below the corner, trace the deform and its helper. If an additional control is necessary, check its parent path for cycles before placing the helper under it with Keep Offset. Use a weak local copy from the corner. Compare roll with neighboring controls if the patch moves backwards. Recalculating against a global axis is appropriate only if it matches the verified local orientation.
4. If the controls move correctly but the lip arcs kink, compare B-Bone segment counts one deform at a time in the same pose. Keep the original count where the curve worsens. Inspect the next row above the lip, a wide yawning pose from below and the returned seam without overlays. Record any remaining weight issue separately.

## When a facial crease barely appears at full travel

Use the bones to establish the gesture first. For a local wrinkle that requires a surface adjustment, separate three checks on a working copy.

1. **Shape.** Preserve Basis. Select a named relative key and preview its Value at one. Keep vertex order and topology unchanged while adjusting the bridge. Inspect the loops with wire visible and sweep the key by hand in solid view before adding a driver. At zero the extra ridges should disappear. If they remain, check the active key, reference shape, pinning and other contributors.
2. **Handle.** Inspect a duplicated control for inherited drawings, constraints, parents and Deform. Give it a unique name. Choose one local translation channel, lock unused transforms and verify both limits with the parent moving. Measure the final neutral and full positions. An initial travel estimate can differ from the accepted limit.
3. **Mapping.** Drive the relative key's Value with a Transform Channel variable targeting the armature object, named pose bone, measured axis and Local Space. Compare the input variable, driver output and actual key. For neutral zero and full travel 0.04 in driver units, an identity expression supplies just 0.04 at the stop. With `var / 0.04`, the expected outputs at 0, 0.02 and 0.04 are 0, 0.5 and 1.

For a different range, subtract the neutral reading and divide by the signed difference between full and neutral. Resolve a zero span before connecting the driver. Remove unintended constant offsets. Check return to rest and overtravel, then recheck after assigning the custom drawing. If the variable rises but the output stays weak, check the divisor before deepening the sculpt. A working wrinkle in isolation still needs a combined brow, lip and jaw pass.

### Shape a snarl that still reads in profile

Read the direction of the whisker pad, the line of the upper lip and the visible teeth in the same reference. Pose the nose, jaw, lips and corners first. Where the pad rises toward the bridge, trace the strongest folds and the weaker ends toward the nose or eye. Their number, lengths and asymmetry belong to the individual expression.

1. Hold the mouth pose. Preview the intended relative key at full influence and check its name before editing. Lift the broad mass, place the main troughs and bend their paths with Grab. A faint wire overlay reveals stretched quads. For a faceted preview, compare a live low-level subdivision after the armature on a copy and keep the original vertex correspondence intact.
2. For a profile that looks painted on, look almost tangent to the bridge. Ease the valley row inward and lift the flanking rows a little. Check the resulting silhouette, then look down the muzzle. Shifting one valley sideways changes the widths of both neighboring crests. A straight run may need a broader arc, while a sudden hook near the eye needs a gentler turn. Disable symmetry before refining unequal ends and check the setting in each editing mode.
3. At the intended viewing size, hide the cage and compare the mouth and eyes with the reference. Move only the wrinkle control through low, middle, high and back. The bridge should relax while the tooth exposure stays consistent. If the jaw moves too, inspect the channel targets and parent chain before changing the key.
4. Under full compression, inspect the narrowest trough for folded faces. Leave room for the coat and repeat the sweep with the intended groom visible from the front and side. Opposing tufts can meet even when the skin stays separate. A bare surface check cannot establish a safe gap for the groom.

## Check a rig from the animator's side

### Prepare a walk without losing the detail pass

Record a neutral pose, a loaded paw and a raised paw in the same view. Keep the original rig intact. Use a working copy for any authorized evaluation changes.

- **Slow playback.** Expand the armature hierarchy in the Outliner. Check the body, eyes, claws, teeth, tongue and mouth interior separately. Record the viewport monitor and render camera state for each surface modifier. If permitted, compare playback with only the expensive viewport subdivision or multiresolution preview reduced. Keep deformation active and recheck the same poses at restored detail. A coarse preview can conceal a lifted pad or lip penetration. If the speed barely changes, restore the settings before investigating other costs.
- **Crowded controls.** Start with root, torso, limbs, poles and paw goals. Record the active layer or collection set separately from the highlighted color group. Hiding a drawing does not remove its animated contribution. If a toe or lip still moves with its individual handles hidden, inspect the existing curves and linked controls before keying a correction.
- **An unexpected wrist angle.** Read each limb's settings holder even if its transforms are locked. Keep the paw target, pole and shoulder fixed. Compare the available chain settings first on a folded foreleg, then near extension. Track the angle from wrist to paw, the pad height and the first segment that moves. Test stretch separately at one unreachable target. A changed wrist angle alone cannot identify the underlying constraint. The hind leg may expose fewer settings.
- **A late change to body pitch.** Record the child attachment point and its direction independently. Even with rotational follow at zero, a moving base can shift the muzzle or tail tip. Recheck gaze and ground clearance after the change. Save the settings used for the walk with the pose notes.

### Check what a rig setting actually drives

Record the selected control name and property path at the instant of the change. The control holding a setting, the control being rotated and the joint that responds can be three different bones.

**A wrist jumps partway through a switch.** A custom property labelled chain length can display a fractional value between two and three. This only establishes that the input accepts intermediate values. In a supplied rig, trace its drivers to the constraints and check their targets, influences and effective chain counts. On a copy, hold the paw target, pole, shoulder and stretch setting still. Compare both endpoints and one intermediate value from the same oblique view. Track the elbow, wrist, toe and sole. If a pop happens only between keyed poses, inspect the evaluated property and its interpolation there before moving a contact key. The intended transition might be a switch or a blend. Avoid imposing either until the rig confirms it.

**The muzzle dips twice.** Use a small chest pitch with the neck and head controls held at their saved values. If the rig exposes both follow switches, compare both off, neck alone, head alone and both on. Reset the same pose before each comparison. Track the neck base, skull base and nose in profile. Compare the two segment angles and the world position of the nose separately. If the dip appears only with both enabled, check the rotation passed through each link before adding a corrective key. If only the attachment moved, inspect the parent trajectory. A stationary head control can still travel.

**The hind leg reaches but looks rubbery.** Check the separation between the target ring and the actual pad at full reach. Compare the lengths of the upper and lower segments to a reachable pose from the same view. Distinguish a chain that elongates to reach the goal from a local stretch handle that bends one segment. A change in silhouette with a stationary pad can come from either. Inspect both before shortening the stride.

### Separate drawing, selection and movement

In the legacy Bone Groups panel, read custom swatches in the order unselected, selected and active. Start with a distinct base hue for each side, a lighter selection shade and a clearly distinguishable active state. Check a single active bone among several selected bones, then deselect. Confirm sides by bone names in front view. Reserve a separate hue for overlapping FK controls only where it improves the read. Compare all layers together, including secondary points and the face panel. A bright board can compete with its own sliders. Removing the frame from its group leaves the colored handles intact. Check label contrast on the actual viewport background.

- For a line between leg and pole, identify the guide and the pole by their names and targets. Use Show Active over the Outliner and restrict selection on the guide alone. Search by name for maintenance. Check that the pole can still be picked. If clicks hit the skin, use the pointer beside Mesh in the viewport type filter. Leave the eye on so deformation stays visible. Restore picking when mesh editing resumes.
- For a panel that should travel with the head, check for cycles and parent the movable controls to the frame using Keep Offset. Parent the frame to the intended head member. Lock only the frame's unused transforms. If the panel tilts when the muzzle rises, compare Inherit Rotation on and off on the frame. Check translation, scale, orientation and one working slider after each change. This does not establish a camera-facing panel.
- If the root is absent, check the visible layers or collections as well as individual hiding. Then translate and rotate it. Track the body center, all foot targets and the actual pole controls. A pole left in place can change the bend even when the feet travel. Test the body center separately with planted feet. Check shoulder and pelvis response to front and rear spine motion.
- Raise a middle spine control and inspect the underside. If the back arches above a stationary belly, trace the ventral deform. Where an independent correction is needed, a nondeforming control under the middle spine can drive that deform through Copy Transforms. Check duplicate parents, inherited Deform flags, existing weights and constraint order. A borrowed custom drawing only identifies the handle. Retest the same lift, the independent correction and the reset.

### Check a rig moved from Blender 3.6 to 4.1

Record the legacy layer membership and display colors of a body control, a left limb control and a deform bone before opening a working copy in 4.1. Compare those same bones after migration.

- **Organize the collection tree.** Expect rows from both layers and former bone groups. A left leg handle may belong to both a leg collection and a side collection. Name rows by purpose after checking their contents. Drag a row over the center of a parent name for **Into**. The upper and lower edges reorder rows. Verify the indentation under the parent. This is display organization and leaves skeletal parenting alone.
- **Trace a missing or persistent control.** Right-click a row and use **Un-solo All** to clear every active star. Check the eyes on the branch and its parents. Select one bone and read the dots beside all its collections. A second visible membership can keep a control on screen when the first eye closes. In the demonstrated default keymap, **M** moves the selection to a destination. **Shift M** toggles individual memberships. Plus offers to add and minus offers to remove. Record the original memberships before changing either.
- **Check color inheritance.** In Bone Properties under Viewport Display, compare Bone Color and Pose Bone Color. A pose override can change a yellow Edit Mode bone into a purple Pose Mode handle. Set the pose field to Default Colors to inherit the base palette when that is the intended result. Deselect and reselect in both modes to check the actual swatches.

Before painting, expose the deform bones and confirm the active vertex group in the mesh header. In the demonstrated 4.1 Weight Paint keymap, **Alt-left-click** picks the bone. A legacy **Ctrl-left-click** can paint into the previous group. If the header stays on the belly and a red patch appears on the back, undo the stroke, confirm the old map is restored and check the active keymap. Select the named vertex group directly if needed.

With Draw active, **Shift** temporarily smooths and **Ctrl** inverts the target. At a target of zero the inverted stroke can add influence. At one it can remove influence. Verify the target, strength and falloff, then compare numeric weights at the boundary before accepting the change.

### Diagnose opposite sides with different inputs

Hold the left switch at zero and the right at one, then exchange them. Identical values can conceal a link to the other side. Record the actual property path, raw input, evaluated output, visible shape and resulting pose for each limb. When Shapes hides a zero-scale handle, expose the underlying bone before deciding it is missing.

| Symptom | Check on the affected side | Expected response when 0 selects IK and 1 selects FK |
| --- | --- | --- |
| Switch changes but drawings stay put | Look for absent drivers, wrong side or limb in a copied variable, and the axes used by the drawing | IK scale follows `1 - var`, FK scale follows `var`. A flat foot and a pole line may use different axes. Preserve deliberate negative scales. |
| Drawing swaps but the ankle does not | Inspect the ordered Copy Transforms rows and their targets | With IK applied first at full weight and FK replacing it second, the second influence follows `var`. |
| Toes keep following the IK ankle in FK | Read the toe helper's Copy Rotation target and influence | When that target is the IK ankle, test `1 - var` at zero, half and one. A missing minus sign makes the raw result rise above one. |
| Stretch ignores the switch | Identify the distinct stretch property and the local limit it drives | When one permits stretch, the limit influence falls to zero. Retest the same unreachable target. |
| Chain response seems fixed | Check the driven destination before inferring a change in bone count | A custom range of two to three can drive Track To influence via `var - 2`. A reading of 2.25 should give 0.25 in that setup. |

For a silent lower lip, compare a direct move with panel input on each side. Check the last Copy Location separately from the existing stack. If copying a missing contribution, retarget the bone as well as the owner and verify local spaces, Offset and influence. For a moving corner that travels backwards, inspect the source axis and reverse only the affected output limits. Verify both signs and neutral. Record any untested controls explicitly, even if the visible pose looks complete.

## Make small facial controls readable together

Draw the whole working set at the intended framing. A curl ring can appear too large on an isolated tongue and disappear among its point controls. Check one tip, one inner row and the base. Restore the outer face to see which outlines compete with the jaw and gaze controls.

1. Toggle Shapes off, select by the underlying bones and check the active name and side. Restore Shapes. To reuse an outline, select a configured source bone last and use Copy to Selected on Custom Object. Verify a recipient. The source object name can differ from its mesh data name.
2. For an edge-on ring, inspect the plane from the side and above. If a whole family needs a quarter turn, check mesh sharing and rotate the intended source vertices. Check the source object's rotation if the edit axes appear tilted. A one-control correction can use the shape rotation field.
3. If only a subset competes with those rings, try reducing its custom shape scale on all three axes and copy that field only. Inspect length scaling and any driven channels first. Confirm that other users of the source retain their size. Recheck the pose and rest pivots. A jaw helper can fall out of alignment if only its partner is turned in armature Edit Mode.

## Find a missing stretch bone after symmetry

A facial edit that includes the limbs in its selection needs a whole-body check. On a working copy, compare the feet and small interior chains in pose before and after reflection. If a paw separates, trace its first displaced link and target in Pose Mode. Compare with the source side in Edit Mode before changing weights or driver values.

- Go back to the pre-reflection state. Expose the required bone collections or legacy layers and separately reveal individually hidden bones in Edit Mode. Check selection again after revealing. Verify the stretch members, interior mouth points and far limbs by name. A front box selection can miss a short link or pick up a center joint.
- Confirm the local mirror plane, direction, protected asymmetry and destination names. Check X Mirror before any unilateral edit. Repeat Symmetrize only on the intended source set. Inspect the resulting targets and test head, jaw and feet independently. An aligned standing pose leaves the limb under load untested.

## Diagnose a mirrored face before tuning the mouth

A neutral eye can collapse after Symmetrize even if the corresponding left and right skin bones both exist. In front view, look for a line crossing the bridge toward the opposite eye. Switch from Wire to Octahedral to identify its head and tail. If the head stays on the intended side, inspect the Stretch To target first. On a disposable copy, compare with that row muted briefly and restore it before accepting any result.

Trace each incoming stretch at the wrong landmark through the target helper and its control. Inspect side names on all three levels. A corrected deform name can leave an unsided helper behind. If an attempted rename gains a numeric suffix, locate the existing owner of the proposed name and identify both by position and role. Preserve intentional asymmetry and center bones. Verify actual target names after mirroring, then test neutral, each side alone and a bilateral opening. A clean neutral pose can still hide an incorrect link.

## Tune jaw follow with the mouth held open

| Observation | Check on a working copy |
| --- | --- |
| Chin drops under a closed seam | Follow the hinge through the chin group, then inspect the lower lip leads separately. A working parent only affects skin reached by the rest of that chain. |
| One half stays closed | Compare the two deform constraint stacks before adding the same parent again. Inspect from below for an uneven rim. |
| The entire lip swings rigidly | Give separate helpers a common jaw pivot. Vary their Copy Transforms influence from the jaw. Let each region inherit from its own helper. Compare lower lip, corner and upper margin in that order, with progressively less jaw travel. |
| Corner sinks or the next lower point sits high | In profile, use a point between the open margins as an initial corner landmark. Ease its follow if it drops with the chin. Increase follow on the high lower point if it forms a step. Revisit the corner after changing either neighbor. |
| A strip above the corner stays still | Check its secondary under the weakest moving helper. Compare with and without the bone overlay. Record any remaining surface crease separately until weights have been inspected. |

For a nose curl, mark the pivot at the nose base and inspect how the bridge and underside join the muzzle through rotation. A broader upper muzzle lift can pivot farther back above the mouth corner. Track any shared point under jaw opening alone and muzzle lift alone. Record its current parent before changing it. Recheck both actions together, then release each in turn. Reparenting a shared point can silently remove its first motion.

## Preserve two actions at one lip landmark

A point near the corner may need both jaw opening and an upper muzzle lift. On a working copy, compare the displacement of that same point with each input alone. If it already rides a partially driven jaw helper, using that helper again in a blend can leave too little jaw travel.

- To test an Armature constraint, record the original parent and existing offsets. Use one target for each action. Where the blend replaces the inherited jaw motion, remove that redundant direct parent path and put the blend before the local offset rows. Inspect copied rows on the far side, since they may arrive at the bottom.
- Distinguish relative target weights from overall constraint influence. If the opening works only with the upper target at zero, the lift has been lost. Compare the full jaw control as the second target and reduce its relative weight while both actions remain available. Compare the two isolated poses again, then combine them.
- A nose group with its own lead can inherit a broader muzzle lift through that lead. Avoid adding the same motion separately to every descendant.

**Bridge pinch.** With the muzzle raised, find the first stationary point above the moving skin. Record the input's local rotation and the small local translation that restores the contour. For a Transformation constraint driven by one rotation axis, explicitly select that source axis on each responding output. One translation can increase while the other decreases. Check the opposite pose before assuming symmetry. With Add mixing, clear the manual test displacement before judging the result. If the bridge spikes, compare the held pose before and after that reset. Verify neighboring points separately and inspect clearance beyond the calibrated range if Extrapolate is enabled.

## Trace gaze through to the eyelid

An eye can track its target while the lid stays still. Follow three points in order. The master moves, the individual aim target moves, then the lid lead should move slightly. A downstream Local Space Copy Location can see no change when the intermediate target only inherits a parent's displacement. Confirm this by moving the individual target directly and comparing the lid response with an equal master move.

For matched axes, try an offset local copy from master to individual target and a weaker one from the individual target to its lid. Confirm both target names in the actual stack. Check rest spacing and roll, then compare up, down and lateral glances. Keep the lower and upper lid responses independently adjustable. Check a separate blink at each extreme. A full-strength copy can pull a margin off the eye even when the aim is correct.

## Recheck the mouth after changing the body bind

Inspect the tongue from below. Move its root and watch both edges. A floating edge can trace back to the first detached member of a side chain. If the tongue follows but a link spans the open mouth, trace the helper at the start of that stretch and its parent before changing weights. A duplicated helper may still carry a deform name.

Record Deform flags by role before a body-only automatic weight pass. The flag belongs to the bone and can affect other meshes sharing that skeleton. Restore required interior deforms for the lining and tongue, keep control-only bones out of the bind and check which groups actually received weights. Repeat the opening with overlay hidden, from below and in profile. One clear open pose leaves the path through closure unverified.

## Diagnose a tongue that folds or pulls sideways

Trace three paths separately. The forward kinematic chain carries the length, paired links across the width lift each edge, and short secondary controls place individual landmarks. Map each deform to its own start control and the next point in its row. Give each terminal stretch a distinct target at its own tail. A shared target can pinch the tip as the edges rise.

| Test on a working copy | What to inspect |
| --- | --- |
| Lift one edge while the center is still | If the other side travels, inspect its actual parent. Mirrored parenting while only one set of crossbars exists can attach both sides to the same branch. Switching off mirroring leaves the earlier assignments in place. |
| Raise the inner link of one crossbar | Check the roll against the tongue slope in profile. Place the intermediate point under the inner link and the edge under the outer link. If both ride the outer turn, the middle can dip. |
| Inspect a rigid edge from below | With matching local axes, try an additive local Copy Rotation on the outer link targeting its inner parent. The inherited turn already contributes once. Tune the extra turn while watching the edge for overcurl and testing independent trim. |
| Move a single point and a known neighbor | If the deform moves under stationary skin, verify its deform flag and named group on both surfaces. A black overlay alone is inconclusive. Check actual vertex membership. Retest the original curl after any repair. |
| Hold a sharp lengthwise fold | Compare the same silhouette before and after increasing Bendy Bones segments on the intended deforms. A rear sheet of stretched skin warrants a separate check for side groups extending beyond their last joint. |

## Keep a lip follower from repeating jaw travel

Hold a head turn with the mouth open. Record the follower's parent, Copy Location target, spaces and offset. On a copy, mute one row at a time and restore it before the next test. If muting the target's Armature blend rescues the follower but breaks the lip, both controls need different parts of the motion.

One option is to preserve the blend and required upstream offsets on a non-deforming helper at the lip pivot. Parent the original lip control under it with Keep Offset. Remove only the transferred rows from the child. Keep the follower aimed at the original child in local space. Compare jaw opening, muzzle lift and direct lip adjustment separately. Only the intended local adjustment should propagate through that copy. Test the combined pose and return to neutral.

Apply the same distinction around an eye. A direct head parent can make a static point travel again while bypassing the lid or brow control. Check both the head turn and the independent expression. Where a linkage is required, trace head to linkage to secondary before inspecting the skin.

## Read facial actions as coordinated parts

| Action | First anatomical check | Linked effect to trace | Failure at viewing distance |
| --- | --- | --- | --- |
| Blink | Lids travel around the globe and meet along a plausible line. | Lower lid, upper cheek and surrounding fibers respond. | A bright sliver remains at closure or a lash passes through the eye. |
| Look toward someone | Both eyes resolve a common target from their own centers. | The head catches up after the recognition glance. | A fixed highlight gives the illusion of a frozen gaze. |
| Open the mouth | Locate the hinge relative to the skull and the lower teeth. | Lip corners, chin, upper muzzle and nose bridge respond by different amounts. | The entire mask swings like a single rigid block. |
| Tongue curl | Identify its base space, then the middle bend and tip. | Follow the jaw while retaining local curvature. | The tip crosses the teeth or is carried twice by the jaw. |
| Listening | The base rotates before the thin outer tip settles. | Trace asymmetry independently from head tilt. | Both ears reverse on the same frame as the skull. |

Check combinations as well as extremes. A blink during an upward glance and a smile during a head turn stress different regions from the isolated controls. Compare left and right lid margins, tongue clearance and the corner of the mouth in the return to neutral. In study mode, mark missing combinations as unobserved.

## Diagnose a mouth that looks right only when closed

On a working copy, use a temporary jaw rotation to expose the lining. Establish a hinge from a matching side reference, then hold the skull still. Check the muzzle from the front, in profile and from below with the armature overlay hidden. A useful test includes neutral, a small opening, the intended extreme and the return.

| Symptom | First check | What to compare |
| --- | --- | --- |
| The upper lip descends with the mandible | Inspect both jaw weight groups on the body. Reveal hidden faces and isolate the body with the armature if the inserts block the inner surface. | Track one upper incisor and the lip above it against the stationary nose. Preserve a soft transition near the mouth corner. |
| A whole arch stays behind | Inspect the Armature modifier on that mesh, its target, deform flags and exact group names. | In the same open pose, compare upper and lower gum regions. Each rigid crown should travel with its own arch. Check every linked island, including the smallest rear teeth. |
| The lower teeth follow but leave their seats | Compare tooth and gum movement at the same angle before changing their geometry. | If the bind is correct, inspect the two objects together and check any corrective shape on each. Rotating one without its seat can open a gap behind the canine. |
| The tongue moves but clips the incisors | Inspect the root attachment, then the tip from above and below. | A single lower-jaw group can test initial fit. Independent curling or reaching still needs a separate check of the tongue controls. |

When bone selection is difficult, check viewport visibility first. **In Front** can expose bones behind solid geometry. In a setup that permits mixed modes, keep the armature in Pose Mode and inspect the mesh in Weight Paint. Alternatively, select the named vertex groups directly. Restore any temporary display and mode settings.

Separate placement errors from pose-specific changes. Save the neutral shape before editing. Compare a relative corrective key at zero and one **without moving the jaw**. Then test intermediate angles and close the mouth. Seeing a key at full value establishes one pose only. Verify how its influence is driven and whether the correction survives export before claiming playback.

## A joint bends but the surface correction stays still

Start with a single shoulder. Leave both feet planted. Raise the shoulder using the animation control and record the angle on the weighted bone, its evaluated bend relative to its parent and the corrective displacement. Check the return to neutral. Change the chest heading and repeat.

- **The handle works and the driver still reads zero.** Inspect its variable. A Single Property reading a pose bone's Euler component sees that field. A full Copy Transforms constraint can turn the bone while the field stays still. For a response to the resulting bend, test a Transform Channel on the receiving bone in Local Space. Verify the axis and rotation order. Keep the property reader if the input itself is the intended signal. A final orientation alone cannot count complete revolutions.
- **A direct edit triggers a correction without a visible bend.** In a test with aligned shafts, the joint's authored angle was −12° and a full copy placed it at +25° relative to its parent. The two drivers reported −12° and +25° respectively. A valid data path can therefore drive a correction in the wrong direction. Test each side alone with the other at rest.
- **Releasing the shoulder makes a second bulge.** Plot small positive and negative inputs. An absolute value repeats the response on both sides of zero. For lift on just one side, measure the neutral offset and restrict the lift to the active interval. Check aim separately. An aiming constraint can still turn a bone with zero added translation.
- **The other knee moves at rest.** Label both ends of the mapping by pose. If the left bend runs from zero to a positive angle and the right bend from zero to a negative angle, the right minimum corresponds to the bent pose. Pair each output there with the bent value and its maximum with the rest value. Check quarter bend, midpoint, full flexion, overtravel and reset. Compare the exposed silhouette with the limb in its normal covering.

### A blink fits at both ends but intersects the eye halfway

Track one rim point relative to a fixed eye center. For two points a quarter turn apart on a unit circle, a half-strength linear mix lies at radius 0.7071. The missing radial clearance is almost 30 percent. Slowing the slider changes the time of the intersection. Check a lid pivot or a shaped intermediate pose against the actual globe. Sample the rim throughout closure and reopening at neutral gaze and looking up.

When both sides share a sculpt, inspect the raw vertex offsets separately from their masks and driver inputs. On a working copy, set one side to full and the other to zero, swap them, then apply both. A shared seam with equal half weights should receive one full offset when both keys store the same change relative to the same base. Check the actual seam weights. A snapshot of a mixed expression can also include an unrelated active key. Inspect a known unaffected point before accepting the new target.

### The transition looks clean until the middle frame

Align the two source poses in a shared space. Log the gap from a parent's tail to the next head at zero, half and full influence. Two touching endpoints at each extreme do not guarantee contact if the parent rotates while the child head interpolates along a straight segment. For unit links turning from −45° to +45°, the midpoint gap can reach 0.2929 before any downstream stretch. Inspect the intermediate helpers as well as the final surface. Test both an aligned pose and a deliberately mismatched one.

If a helper doubles a whole-body translation, hold all local inputs still and move the shared base by a known amount. Compare the displacement of the target, the helper and its child. An Armature constraint following a moving target can add travel already received from the parent. Relative target weights and the influence of the entire constraint answer separate questions. Restore the original stack after each isolation test.

### A half-strength copy makes a stronger twist

Check where the motion already enters the chain. In an aligned test rig, turn a handle 40° around its shaft and slide it two units along the shaft. Give two helpers a Copy Transforms constraint targeting that handle, both at 0.5 influence with Replace.

- A helper parented to the handle already inherits its turn. With both spaces Local, the additional half turn brings the total to 60° and the travel to three units.
- Start the second helper under a stationary sibling at the same pivot. With both spaces World, the result is 20° and one unit. This can distribute a twist through the waist. Check the rest axes and repeat with the common parent moving.

These numbers assume aligned axes, unit scale and a single turn of less than 180°. Read the turn relative to the moving base. Track a side marker because a shaft can keep pointing at its stretch target while rolling around its own axis. Then translate without turning. If just one end follows, trace the parent of each endpoint control before changing the weights.

### The head stays level but the neck pinches

Keep the head socket attached while you vary the amount of rotation that follows the neck. Use separate location, scale and rotation copies on a helper under the common base. Drive the rotation influence independently. Have the source follow the neck control. Trace any path back from a deforming segment that already reads the head.

On continuous skin, track a mark beside the throat as the chest turns. To carry the chest's roll, a separate helper can inherit from the chest, copy the neck base position and aim toward the neck tip with Damped Track. Aiming at a coincident head gives no direction. Test scale separately after changing parents.

For a segment that must reach the next joint, try copying a fraction of the head orientation before Stretch To. Measure the endpoint after the entire stack. In a unit-length test with 35° of axial roll, a final rotation copy left the tip one unit away from its target at 60° of tilt. Putting Stretch To last restored contact and preserved roll. Check both directions and recovery from the extremes. A level head alone says little about the skin at its base.

### A sliding rod leaves its socket when two controls turn

Mark both seats. Test the head alone, then turn the neck as well. If the lower seat moves with the neck while its housing stays on the chest, trace the target parent and the rod parent separately. An axle can use Locked Track while a child guide uses Damped Track to aim at the other seat. For a plain rod, Stretch To without volume compensation can preserve thickness. Add a temporary stripe to check for unwanted surface stretch. A machined groove or a printed marking may require actual sliding geometry.

For overlapping plates, follow just part of the adjacent joint's local motion on a helper. Leave the visible control available for hand posing. Watch the leading edge from the side during a lift. If it cuts through the housing, measure the joint channel that changes during the lift and test a small cross-axis correction. Verify both mirrored inputs at rest, halfway and beyond the intended limit. Inspect the clearance again with translation and rotation combined.

### A copied action moves the paw but misses its turn

Inspect the active slot, channel paths and the recipient's rotation mode. A location curve on a matching name can work while keyed Euler components are inactive on a quaternion recipient. Check the actual keyed channels on both sides before converting anything. On a disposable copy, match the source mode, sample a keyed turn and its midpoint, then return to the original setup. For a production conversion, preserve the evaluated motion and verify it again after export.

## Verify a handoff at three levels

Keep one pose with a twist, one with a bend and a third with both. First check local bone axes and the evaluated endpoints. Next compare the surface through the bend. Finally reimport the export in a clean session, inspect its joint hierarchy and compare those same points in a common space. A visible match at the roots can hide a change at a finger, and a matching surface can hide a different set of roots.

When an engine limits bone influences, test the target limit on a copy. Find the vertex with the largest change under relative rotation and record the weights it lost. If a corrective child disturbs the rest of the motion at zero input, check whether its initial share came from a bone with a different transform. See [Motion review](motion-review.md#rig-changes-alter-the-result) for isolated checks.

## Transfer between families

Describe intent with semantic actions and landmarks. Keep rig bindings, local axes, useful ranges, contact offsets and timing adjustments in a separate mapping for each body plan. An absent ear, extra tail or folded wing changes the available cues. Do not require an animal to have a particular bone for an intent to exist. Carry the shared action revision with the binding. Changes to a shared action require review of all affected bindings, including existing characters.

Use [movement](movement.md) to read the resulting contact and acting. Use [coat diagnosis](coat-diagnosis.md) when a motion reads on the bare mesh but disappears under fur. A production export needs a separate check of supported deformation channels and evaluated animation. A Blender driver or custom controller alone is insufficient evidence of playback in another engine.
