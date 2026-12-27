# Reading simulation setups without running them

Use saved scene data and the recording to explain what was evaluated. Separate initial conditions, the solver, stored results and the geometry used for display. In study mode, avoid playback that could write caches. Never run a bake, change a setting or clear a cache to investigate a recording.

## Establish the time domain

Record scene start and end, frame rate and base, current frame, cache start and end, external directory, saved bake flags and the first visible contact. A scene can begin well after the first simulated frame. If the animation begins on a settled object, look for a lead-in before interpreting stiffness or gravity. A path on disk does not establish that the files exist or correspond to the current scene.

In a clip, measure elapsed time from the frame counter only when playback speed and frame rate are known. Separate the beginning of the screen recording from the scene's first frame. A cut, scrub or repeated playback invalidates the assumption that these clocks run together.

## Distinguish a faster fall from faster playback

Choose two events visible in each take, such as release and first contact, then contact and departure from the support. Compare elapsed scene frames at the same frame rate. Check object dimensions, release height and slope first.

- **The direction changed.** Inspect all three scene gravity components. A horizontal component can remain after the vertical value is restored. Under Rigid Body World, the Gravity field weight scales the world's response. Check its scope before blaming a single object.
- **Every event happens earlier.** Compare world Speed with the gravity vector and weight. Speed changes simulated time per scene frame. A speed chosen to match one filmed movement is specific to that setup.
- **The viewport takes longer to show those frames.** Check observed playback FPS, the number of interacting bodies and Substeps Per Frame. More internal steps can improve contact resolution at added cost. Solver iterations and substeps are separate controls.

## Read cache evidence after a change

A timeline cache strip can turn striped after a body is duplicated while the memory count still shows the old length. In recorded playback, look for the solid segment growing from the beginning again. Memory occupancy by itself cannot establish a current result.

Compare the scene End with the rigid body cache End separately. A shot ending at frame 100 can still have a cache range ending at 250. For a recorded bake, check the inclusive range, frame count, disabled range controls and the change from Bake to Delete Bake. This establishes the state on screen. Confirm the saved file and cache separately before claiming that state will survive a reopen.

### New copies hang above an otherwise moving scene

Compare the same group immediately after an edit, after a jump to a later scene frame and during the next continuous evaluation from the cache start. If the old bodies occupy later positions while the new copies remain at their starting transforms, check for an outdated cache warning before attributing the difference to the copies' physics settings.

Releasing a bake can restore the Bake button and unlock the range while the previous frame count is still visible. Conversely, the new pieces can start moving again while the panel still flags stale data. Record these as separate observations. Visible participation in the new playback establishes motion. A replacement bake needs its own confirmation for the edited scene.

## Compare a drop by first contact

For a prop released from a hand, match an identifiable corner or marking through the last held frame, the first free frame, impact and rest. Two takes from the same height can end on different faces if one lands on an edge and tips. Check the release tilt, spin and lateral movement before attributing the difference to friction.

Read separation from the support after impact as evidence of rebound. Track sideways travel against a fixed point on the support and watch whether the face changes. Sliding and tumbling can cover the same distance. A close crop that loses the prop can establish its exit direction but cannot establish the resting face. If an impact falls between samples, inspect the intervening frames before drawing conclusions.

Keep the evidence for each take separate. A filmed object beside an idle viewport is a motion reference. To claim a simulated result, find the corresponding moving object and advancing scene frames. To claim a bake, also verify the stored cache and its range.

## Why a platform stays still

A stationary mesh could be decorative or could support a falling body. Use the selected object's name and **Physics Properties → Rigid Body** to resolve the difference. The separate Collision button alone does not establish membership in the rigid body world.

| Observation | What to check next |
| --- | --- |
| The support falls with the prop | A duplicate may inherit Active and Dynamic. Check the copy's Type and whether it is supposed to be a Passive support. |
| The prop stays suspended | Check that the prop has a body, is Active with Dynamic enabled, and whether Animated gives control to animation. Establish that the timeline actually advanced. |
| The prop misses a platform that looks aligned | Compare the starting gap and footprint in a second view. Track the first contact and whether the body then leaves a sloping edge. |
| A heavier prop still falls in the same time | Under uniform gravity alone, mass does not set free-fall acceleration. Check the release height, gravity and time scale. A passive target cannot show recoil. |

Check dimensions in scene units separately from scale factors and mass in kilograms. A weight is a force. Solid shading's Random color can help follow copies, though two colors may be similar. Confirm identity in the Outliner. A short scene range can repeat the impact for inspection. Record both frame limits, since the reset can hide the later fall and is independent of any cache range.

## Diagnose a floating or clipping prop

1. **Compare the collision outline with the visible mesh.** A box that rolls smoothly on its side while its corners cut through the floor may have a cylindrical proxy. In an X-Ray view of the demonstration, check which way the cylinder axis points. A box enclosing an irregular prop can produce the opposite error by stopping on an empty corner. A convex hull bridges recesses. Check the collision source and Deforming option separately when evaluating a Mesh proxy.
2. **Find the first frame where the paths diverge.** In profile, identify the real supporting features, such as the chin and cheek of a tilted head. Then inspect another view for depth. An early stop at a recess calls for checking the proxy before changing friction. A Mesh setting by itself does not establish accurate contact.
3. **Read the movement relative to the support.** Track travel parallel to the surface and note each change of supporting face. For rebound, track the separation normal to the surface over successive impacts. Check Friction and Bounciness on both bodies. An exaggerated rebound that leaves the image cannot supply a measured peak height or a material preset.
4. **For a steady gap, check both margins.** Read the Collision Margin checkbox as well as the distance in Sensitivity. A disabled field can still display an earlier value. Compare the settled gap at matching scale, view and frame in the available takes. Record shape, object scale and scene units. The entered distance need not equal the visible gap for every shape.

For an intentionally hovering prop, document the desired clearance separately from the explanation. A contact offset can suggest an invisible barrier on screen without demonstrating a force field.

## Audit repeated rigid bodies

When similar props behave differently, separate three questions.

- **Who supplied the settings?** A newly added mesh can lack the body of an otherwise identical neighbor. In footage of **Object → Rigid Body → Copy from Active**, identify the recipients first and the configured source selected last. Here “active” means the active selection. Check that the floor is outside the selection. Compare a recipient's type, mass, collision shape, surface response and margin checkbox with the source. A one-time copy does not demonstrate linked future edits.
- **How many objects can move?** If a row tips like a single bar, count objects in the Outliner. Applying an Array can leave several disconnected mesh islands inside one object. In the recorded workflow, **Edit Mode → Separate → By Loose Parts** makes independent objects from disconnected repeats. This relies on each desired prop being one connected island. Welded neighbors or separate decorative parts change the count.
- **Where is each pivot?** After separation, distinct objects may still have origins at the first copy's center. Compare the origin dots with the visible centers at both ends of the row, with overlays visible. For uniform balls, **Set Origin → Origin to Geometry** recenters the pivots while preserving the visible layout. **Geometry to Origin** moves geometry. Keep intentional hinge offsets and authored rig pivots separate from this diagnosis.

Check the next recorded contact for independent changes in spacing and rotation. Matching settings do not force matching trajectories when release locations and neighboring impacts differ.

## Follow a prop through a narrow passage

Use the first failed part of the route to choose the next check.

| What the recording shows | Evidence to inspect |
| --- | --- |
| A ball jumps out before reaching a ramp | Look at the proxy around the entire fixed assembly. A single Convex Hull across the rim can place the starting ball inside the collider. Check the release position and whether the next take actually uses a Passive Mesh and an Active Sphere. |
| It enters and stops halfway | Compare the ball diameter with the inlet, staggered gaps and front-to-back clearance in two views. Check the narrowest diagonal, effective margins and any hidden shelf. Track the same center for several later frames. Slow rolling can resemble a jam. |
| One ball gets through but the group backs up | Compare the release spacing and the number of layers across the depth. Look for initial intersections and two bodies wedging across the same throat. Record which surfaces had their friction changed. A zero-friction trial establishes passage under those conditions only. |
| The group settles in unexpected places | Compare the last row of obstacles with the divider tops, end pocket widths and contact with the floor. Changing the thickness of a fin can also change its pitch under Relative Offset. Check the spacing again after subdivision into objects. |

Report the shape of the pile separately from successful passage. In a deep tray a low stack can hide several rows. Compare the number of objects in each compartment from the recorded data if available, then account for objects still in transit, trapped above the dividers or outside the tray. If only a front view survives, describe visible height and mark counts unknown. A larger release alone cannot establish a particular distribution.

## Rigid bodies and guides

Check the object's transform, dimensions, collision proxy and margin before comparing friction or bounce. Distinguish an active body, a passive collider and a body driven by animation. Record transitions between animation and simulation. Identify the two connected objects, pivot position and local basis of each constraint.

| Joint | Relative motion to look for | Suspicious observation |
| --- | --- | --- |
| Fixed | None between the joined bodies | One shape lags behind the other during rotation. |
| Point | Rotation about a shared point | The shared corner separates. |
| Hinge | Rotation around one local axis | The wheel can lean away from the axle. |
| Slider | Translation along one axis | The carriage rotates during travel. |
| Piston | Translation and rotation about the travel axis | The rod swings sideways out of its sleeve. |
| Generic | Individual translation and rotation limits | Motion stops at a boundary in an unexpected space. |
| Generic spring | Restoring motion on enabled channels | The rest offset or damping differs between apparently identical parts. |
| Motor | Driven linear or angular motion | A drive exists but another joint needed for alignment is absent. |

A complex assembly can use several constraints per visible part. Count constraints by type, inspect one full chain and compare the outermost body with the central one. A falling board surrounded by identical pegs also needs passive boundaries. Visible copies alone do not establish which bodies participate in the world.

### Fixed joint or two objects falling together?

The most useful moment is the first impact affecting only one member. Two unconnected objects released together under uniform gravity can keep the same gap until then.

1. Identify the object carrying **Rigid Body Constraint**. It can be one of the bodies. Check **First**, **Second**, **Enabled**, **Breakable** and the selected **Type**. A relationship line alone cannot identify the joint. Active describes a body, Fixed describes the link.
2. Compare the pair before impact, as one member leaves the support and on landing. A fixed pair can turn as a whole while preserving its internal position and orientation. Track a visible mark on each member to judge relative rotation. Two featureless spheres let you follow centers but can conceal spin.
3. Check the scope of **Disable Collisions**. The two connected bodies can ignore each other and still hit the ramp. A collision against an external object says nothing about contact between the two members.
4. When only one mass changes, locate the new center of mass nearer the heavier member. An impact away from that center can turn the pair. If the upper member ends up below its partner after contact, describe the turn. That observation cannot establish a faster fall under gravity.

### Point joint on a hanging accessory

Follow a marked corner through both ends of a swing. The shared point stays put in world space only if its support does. A Point constraint allows relative rotation about that point. An arc in one camera view alone cannot establish a single allowed axis.

| Marker | What it establishes |
| --- | --- |
| 3D cursor | Placement reference for a new Empty. In Edit Mode, **Cursor to Selected** can put the cursor on one selected vertex. Check how many vertices were selected. |
| Origin dot on a moving body | **Origin to 3D Cursor** in Object Mode can place that dot at a corner. When the body moves, its dot travels with it. The cursor can remain behind. |
| Axes of the Empty carrying the joint | Its origin defines the joint location at initialization. Check the two body references and the offset to the support in a second view. A corner aligned by eye in one projection can still miss in depth. |
| Dotted line | A relationship overlay. It does not establish a rendered strap, flexibility, slack or collision along the apparent span. |

If a charm appears to swing from the wrong end, identify the joint host and both attachment offsets at the start frame before suggesting any change to an authored origin. Moving a body origin does not move a separate constraint Empty.

### Hinge that swings out of plane

Read the hinge as a line through the constraint origin along its **local Z**. Look along the shaft to judge the arc, then across it to check depth. A disk or pin mesh can remain perfectly aligned while a separate constraint Empty tilts.

- **Wrong plane.** Trace the arrow labeled Z on the host at initialization. The upright arrow in a side view might be local X. A horizontal axle allows a vertical swing. When the axle is parallel to gravity, gravity alone supplies no torque about it.
- **Right plane, wrong arc.** Check where that axis passes relative to the visible hub. Moving the origin perpendicular to the shaft moves the rotation line. Sliding the origin along the same line preserves the line. Look for a constant offset from the intended hub through the sweep.
- **Arm appears to detach.** Extend the centerline of the arm in the starting pose. A bar shifted sideways can orbit correctly while pointing past the axle. Compare the arm's origin and the actual constraint host before interpreting the gap as a broken connection.
- **Stops too early.** Record the **Z Angle** checkbox separately from the lower and upper values. Disabled fields can retain numbers. A wide enabled interval still has stops. Look for a repeatable stop at the same relative angle. A pendulum can also reverse under gravity without reaching a stop.

### Slider that travels beyond a visible rail

Identify the constrained carriage, its reference body and the source of motion. A falling object can push a carriage even when **Disable Collisions** is checked for the carriage and its base. Check the two named bodies again after a scene rebuild. Duplicate suffixes may have changed roles.

1. Compare the carriage with its reference along the constraint's local X. Watch a corner for unwanted rotation and check height from the side. If a horizontal carriage remains suspended beyond a ramp, the constraint can explain the support.
2. Read **Limits → Linear → X Axis**. With this off, translation is still guided. Checking it activates the lower and upper stops. Record both signs and the order of the bodies. A more negative lower bound extends one side. Treat the numbers as relative limits, not coordinates on the world grid.
3. Find the farthest excursion before any reversal and compare it with the final resting position. Measure the same point on the carriage in both cases. The peak and rest positions may differ.
4. Establish whether the rails and end block have rigid bodies. A stop already visible before they were added cannot be attributed to those pieces. An overhead view shows the path, while a second view can reveal a gap hidden by the apparent contact.

### Piston that slides but barely turns

Measure travel along local X and roll about local X separately. Use an end cap against the lip of the guide to read displacement. Use an existing fin, seam or marking viewed end-on to read roll. Compare each against the guide at the same frame, especially when the guide itself tilts. A moving camera can hide one motion and exaggerate the other.

- **X Axis** bounds translation in distance units. **X Angle** bounds rotation in degrees. Record both checkboxes, both signed intervals and which object comes first. A permitted angle does not drive rotation.
- Watch the contact immediately before the first twist. A plate acting on an offset fin can turn the barrel. If the joint disables collisions within the pair, check whether the plate is a third body and whether the active proxy actually includes the fin. Check for clipping on the return stroke before accepting the motion.
- For an unexpectedly large flip, examine the animated support before diagnosing the joint. Two poses at 270° and −90° coincide on one Euler channel, but interpolating between the numbers can produce a full turn. Inspect intermediate frames and the keyed values. A cut to neutral transforms, new collision settings and a working joint leaves several possible explanations. Preserve the original keyed rig.

A change in silhouette can make an existing turn easier to see. It can also change the collider. Compare the geometry, collision source and shape across takes before treating a fin as a purely visual marker.

### Generic joint that drops or slides despite a visible link

Read the six switches independently. For each local axis, record whether the linear interval is active, its signed distances, whether the angular interval is active and its signed angles. Grayed values have no limiting effect. A checked interval with different endpoints still permits motion within that range.

- **Free fall.** Check both object slots first. A missing endpoint and a fully assigned pair with all six limits off can produce the same fall. A relationship line alone cannot decide between them.
- **Unexpected height.** Find the initialization pose and constraint orientation. Measure the change in relative position along the joint axis from that pose. If the moving body starts higher in another take, the same permitted drop can end higher in the scene.
- **Sideways drift.** A tilted constraint can leave a component of gravity along a free direction. In matched views, compare a pass with linear X and Y free to one with only Y bounded. If the slide now stops, record a Y boundary and leave X marked free. Check angular travel independently. A quiet rotation track under gravity alone gives little evidence about the angular limits.

Use the moving and stationary bodies as landmarks across playback and reset. An unchanged authored transform in the sidebar can accompany visible simulated travel.

### Generic Spring platform that rocks under a load

Read **Limits** and **Springs** separately for each axis. The first panel defines boundaries. The second controls how a displaced body returns. Record the spring formulation separately from the Blender version shown in the window. Compare masses, starting separation and impact locations before transferring stiffness or damping values.

1. Establish the base and the unloaded pad position under gravity. Measure the pad center relative to the base and the tilt of its top edge separately. The lowest corner can move a long way during a small change in center height.
2. Locate the first contact, the deepest compression and the first clear gap after the final impact. With staggered hits, a fresh contact can interrupt a rebound. Start measuring free recovery after separation.
3. Compare time to the first return and the decay of successive peaks on the same side. A quick return can coexist with persistent wobble. Check for a travel stop or another contact before attributing a flat peak to damping.

If the pad snaps upward yet tips sharply, check the impact offset and angular spring rows. Increasing linear stiffness leaves angular settings independent. A model of a coil may follow the pad as decoration. Verify the actual constraint owner and both object slots even when a coil is visible.

### Motor enabled but the rotor appears stationary

Trace two jobs in the recorded setup. A Hinge defines the axle and allows rotation about local Z. An angular Motor drives about its own local X. In a vertical assembly, two helpers can sit at different heights on the same axle. Turning the drive helper a positive quarter turn about Y from an unrotated start points its X toward negative world Z. For a tilted assembly, use the actual local arrows.

- **No spin.** Read the constraint owner at the top of each panel. Check both body slots, the main Enabled switch, the Angular switch and the hinge stops. Grayed speed values can remain visible on a disabled channel.
- **Wrong direction.** Record the positive direction of the drive axis and the order of the bodies on the Motor itself. The hinge can list the same bodies in the opposite order. Follow a distinctive point through several adjacent frames from a known end of the axle.
- **Slow under load.** Target Velocity requests relative motion. Max Impulse caps how much the drive can apply. Compare the same landmark over equal frame intervals before and during contact, keeping playback timing fixed. A symmetrical outline or an unloaded preview cannot establish the sustained speed under load.

### A spring floor that moves like a single slab

Read a low angle across the gap between the two layers. Track a loaded corner, its own support and a distant unloaded pair. If rigid tops tilt and return at different times while their shapes hold, a traveling depression can come from independent joints. Check the spacing of the seams and the clearance between layers at maximum tilt.

- **Repetition.** Identify which objects were selected during duplication. A complete cell includes the driven plate, the support and any separate constraint owner. Inspect First and Second on a remote cell. A repeated reference to the original support needs investigation even when the spacing looks correct. Count surviving rows after any discarded trial copy.
- **Contact footprint.** Compare a drop over one pair with a crossing from a ramp. Note the ball diameter relative to tile pitch, launch height, mass, slope and entry direction. A broad ball can load several tiles together. Follow first compression, release and return in consecutive rows before attributing the apparent stiffness to a setting.
- **Appearance.** A shared material can have twice as many users as there are cells when both plates use it. Cross-check against the layer count and inspect the active donor. Shared shading establishes no physical connection. A background plane can become a collider later in the sequence.
- **Shot.** Trace launch, center contact and exit against the actual camera border. Inspect the named focus object when the sharp strip shifts during compression. A moving focus target can change blur even with a fixed orthographic camera.

## Deformation and contact

**Soft bodies.** Distinguish translation of the center from deformation at the contact patch. Locate the goal weights, edge network, collision objects and self-collision options. A count of collision modifiers includes surfaces that may also deform. Avoid inferring the number of obstacles by subtracting modifier counts.

**Cloth.** Read the modifier stack from top to bottom. A hook above Cloth can animate an anchor. Check which vertices the hook affects and whether the pin group uses them. A subdivision after Cloth can smooth a coarse result while leaving the simulated vertex spacing unchanged. Compare the gap around a support to both collision thickness and mesh spacing.

**Dynamic paint.** Trace brush → canvas → surface type → stored attribute or image → consumer. A visible brush path can produce displacement, a weight group, wetness, color or waves. Record the output name and receiving material or particle system. If a trail vanishes, check persistence, drying or dissolve before assuming the brush missed. In a loop compare both the height and velocity of the wave across the seam.

### Soft body drop that sticks, crumples or freezes

Follow one visible point on the upper surface and the width of the contact patch. Record release, first contact, deepest compression and the first recovered outline. Keep drop height, mesh density and viewpoint in the comparison.

| Symptom | Read first | Discriminating observation |
| --- | --- | --- |
| Suspended from the start | Goal, its weights and the target pose | A strong goal can hold the surface near its starting shape and position. Preserve intentional attachment weights on a partly anchored object. |
| Passes through a rigid support | Collision on the obstacle, collision collection, surface side and thickness | A Passive rigid body can support a rigid drop while allowing a soft body through. Confirm the obstacle participates in soft contact. |
| Folds into a rim or heap | Edges, Bending, Pull, Push and Damp | Bending can preserve a local rim while the center caves in. Compare resistance to stretch and compression separately. Track how much height returns before judging damping. |
| Appears stuck late | Current frame and the moving object's Soft Body cache range | Check motion before the last simulated frame. A held pose after that boundary cannot establish permanent contact. A memory count may persist after the bake is released. |

Read the stack from top to bottom. When Softbody precedes Subdivision Surface and Smooth by Angle, the latter two can improve the outline or highlights without supplying extra simulation vertices. Compare the upstream mesh before claiming improved physical resolution. A viewport display switch and a render switch can differ.

Two soft bodies reacting to the same ramp do not establish mutual contact. Check Collision on the relevant surfaces and look for a change of trajectory at their meeting point away from supports. Self Collision concerns folds within one body.

### Trace a missed landing from the inlet

For a group of deforming objects, follow one successful arrival and one outlier from release. Record the launch gap, first supporting edge, exit from the guide and resting silhouette. A body balanced on a tread, one caught on the open end of a rail and one that caves in on the floor diverge at different times. A pleasing pile can hide all three. Count the released, caught, escaped and resting bodies again if an edit removes a troublesome member.

- **Collapsed on arrival.** Compare the first contact and recovery immediately before and after the receiving object's Softbody & Cloth > Thickness Outer edit. Keep the inner margin, sidedness, normals and body size in view. Solidify changes the shell geometry. Raising the floor changes the drop. Neither is the outer contact margin. A larger margin can also leave a visible gap.
- **Outside the guide.** Inspect an end view of the entry ramp and both panel ends. A reflected panel follows the mirror reference origin. A misaligned reference can leave unequal gaps even when the source panel fits. Clear glass, a mirrored outline and a mesh conversion each say little about collision. Check the evaluated surfaces and which objects actually carry Collision.
- **Apparently baked.** Identify the cache owner and the exact control. A progress bar after Bake in Rigid Body World does not certify the caches of separate Soft Body objects. Distinguish that control from Bake All Dynamics. Require evidence of the affected caches and frame ranges after the last population or geometry edit. Mark uninspected caches unknown.

For a camera review, compare a solid angle that exposes the contact with the final view through the rail. Material roughness, focus distance and the viewport mask can obscure the release or the landing. Keep those visibility changes separate from the contact diagnosis.

### Read a drape in three passes

1. **Support.** Follow an unpinned edge and the center from the cache start. If the entire sheet falls below the obstacle, gravity is already visible. Check initial separation, Collision on the obstacle, object collisions and collection filters on the cloth. If it first catches and then slides off, locate the point where support ends before diagnosing pass-through.
2. **Fold resolution.** Once the center catches, compare the spacing of the simulated vertices with the narrowest protrusion. A few broad angular spans can bridge a recessed area even with contact working. Count the resulting grid rather than quoting the last Subdivide dialog. On a single quad, ten cuts give eleven intervals per axis. One more cut across every resulting quad doubles those intervals.
3. **Finish.** Follow the actual modifier order. Subdivision Surface below Cloth rounds the solved mesh and Smooth by Angle affects shading. Neither supplies new input vertices to Cloth. Compare the solved outline and the finished outline at the same time, especially at a pointed support. A polished surface can still intersect.

Keep a free drop separate from a reveal driven by animated pins. A final image of an uncovered prop gives no evidence of how the cloth was pulled away.

### Identify the two surfaces before tuning cloth contact

Use a side or grazing view at the first bad frame. Compare it with the following frames from the same cache revision.

| Visible failure | Evidence to inspect | Risk of the wrong adjustment |
| --- | --- | --- |
| Two folds trade places or pass through each other | Cloth > Collisions > Self Collisions, its distance and the spacing of adjacent vertices | Increasing clearance on the obstacle can lift the entire drape while the folds still cross. |
| A facet of the support protrudes through one layer | Cloth Object Collisions and distance, obstacle Collision and Thickness Outer, direction of normals and any finishing subdivision | Enabling self-contact alone leaves the obstacle gap unresolved. |
| The cloth floats above a hard ridge | Compare the selected support outline to the cloth silhouette from multiple angles. Check both object distance and the obstacle's outer contact layer. | Large clearances can hide an intersection at the cost of a visible air gap. |

When comparing recorded trials, look for a setting that just clears the protrusion, then check the tightest pose for excess separation. Quote both failing and acceptable settings with scene scale if known. A single angle cannot rule out crossings behind the subject.

Keep **Quality Steps** per frame separate from collision **Quality** and from mesh density. Record **Vertex Mass** together with the simulated vertex count. Refining a grid while keeping the same per-vertex mass changes the nominal mass of that sheet. Judge a mass comparison on the same topology with the same starting height, air, stiffness, damping and time settings. A longer hanging fold alone does not measure gravitational acceleration.

### Diagnose an animated cloth reveal

A manual drag can lift the edge even when the simulated cover never leaves the prop. Read the control path in three stages.

1. Check the intended border from two angles. An axial selection through the mesh may include an extra row. Compare actual Hook membership and target with the weighted vertex group selected under Cloth > Shape > Pin Group. Assigning weights and selecting the pin group are separate operations.
2. Check the first fall while the controller holds still. A straight supported edge with the rest draping freely is evidence of a pin. If the handle then stretches only a flap, read the stack. A Hook below Cloth can distort an already simulated result. A Hook above Cloth supplies moving positions to the pinned edge before simulation. Keep surface refinement downstream. Count live targets separately from modifier names.
3. Track the free hem past the last protrusion and onto the floor. If a larger sheet still hides the subject, compare the controller's travel and key spacing separately. Extending travel can pull the hem beyond the collider. A floor enlarged later for framing changes the support beneath that trajectory. Require a new cloth solve covering the revised floor and keys before judging the shot.

Look for the cloth cache range and bake control as well as the frames in memory. Frames can remain in memory even when Bake is available again. That count alone cannot confirm that a revision is baked or available on another machine.

### Check the driven edge after a topology change

A stale cloth cache and an incomplete attachment can show up in succession. A striped surface immediately after editing the simulation mesh is poor evidence of the new motion. Find a replay calculated on the new topology. If the sheet now drapes but the raised border forms a regular zigzag, inspect adjacent old and new vertices along that border before attributing it to fabric stiffness.

Compare the weighted pin group and the Hook selection or influence on those same points. New vertices can inherit weights without sharing the same controller motion. Follow an old point and its new neighbor through the pull. Confirm that both track the moving edge while the first free row still bends. A detailed fold elsewhere or a completed bake does not establish that the binding is correct.

When the repair replaces a controller, check its target, transforms and key timing again. A newly created Empty will not inherit the old pull simply because it occupies the same spot. Preserve the original action for comparison. If a cut also changes the selected pin group, label the cause of the improvement unresolved. Use the scene frame number to order the covered pose, the pull and final clearance. A scrub back to a covered pose can look like a second fall. Report the visible repair separately for edge continuity, free folds and clearance.

## Dynamic Paint surfaces

### Why does a moving brush leave no wake?

Follow the receiver and the source independently. A role selector can be visible before the role has been added. Look for an actual canvas surface, the intended format and **Waves** type, then verify the active brush and its Source. Check collection restrictions and whether the crossing falls inside the surface frame range.

For **Mesh Volume**, inspect a side view. A sphere moving parallel to a flat canvas can look centered in plan yet never overlap it. Compare center height above the plane with the radius in the same space. Even with overlap, a small footprint may fall between the sampled vertices. Look for the first indentation, the wake behind the brush and the remaining ripple after it clears. A stationary preview above the surface is inconclusive.

Read mesh density at Dynamic Paint. Subdivision in the input mesh can increase spatial sampling. Subdivision Surface after Dynamic Paint refines the deformed result. Smooth by Angle changes shading. A softer highlight cannot establish finer simulation detail.

Inspect Cache on the active canvas surface. Where the panel requires a saved file, a disabled Bake button, zero frames on disk or a warning after scrubbing prevents a successful bake claim. Record the displayed range and last reliable frame separately from any live motion.

### Distinguish a returning wave from a slow recovery

Compare the same canvas, visible scene frame and brush path across takes. Check the surface cache first. For a unit-step bake, compare the disk count with the inclusive range and the control state. A previous count can linger when the action has reverted from Delete Bake to Bake. An outdated warning or a new receiver breaks the link to the earlier result.

1. Follow a crest from the contact path to the perimeter. After brush exit, look for rim movement and an inward return. With Open Borders, the rim can settle while interior crests remain. This can suggest an extended water surface without covering a larger mesh.
2. If a trough persists along the path before a wave could return, check Timescale against the brush keys. Read Speed separately. For a soft impression, inspect the duration of the trough and the amount of oscillation as separate observations.
3. Record Spring and Damping together. A more elastic wake after raising one and lowering the other supports a combined change. Compare the first ridge and subsequent decay at matching frames before assigning a cause. If mesh density changed too, record a separate trial.

### Is a carved mark permanent?

Follow the surface after a volume brush moves away. A depression that holds its footprint suggests Displace. A crest travelling away from contact suggests Waves. Verify the selected canvas surface, Displace Factor, Max Displace, Incremental and Dissolve before generalizing from the silhouette.

Separate persistence during playback, repeatability after rewind and a permanent geometry edit. An unkeyed grab during playback can leave a track until the simulation restarts. Check the brush transform keys and cache for the same pass. Inspect the base mesh separately. A dark recess in the evaluated surface is insufficient evidence for a hole or a Boolean operation.

Compare the lip and floor of the impression in profile and from above. A curved brush can soften the floor while a coarsely sampled canvas still leaves steps at the rim. Check input vertex spacing against the smallest footprint. If the path and depth also changed, leave the contribution of brush shape unresolved.

### Why does a moving brush leave a blank, broken or faint trail?

1. **Blank in Material Preview.** For a Vertex canvas with a Paint surface, trace the intended output from the canvas to the material on that same mesh. Confirm that the Paintmap Layer exists and that a Color Attribute node reads its exact name. Follow Color to Principled Base Color and the shader to the active output. Look for the initial canvas color away from contact. If it appears but the trail is absent, check the brush collection, volume intersection, paint color, alpha and playback range. A white brush object can deposit colored paint. Plain Solid shading may hide the result.
2. **Broken diagonal.** Compare vertex spacing to the width of the footprint. Inspect the mesh entering Dynamic Paint. A sparse plane can produce a zigzag band even under a smooth cylindrical brush. Compare the same keyed path after a density change on an approved working copy, replaying from the start. Check both the straight sides and the rounded end.
3. **Faint wet trail.** Inspect the Wetmap Layer independently. Verify the selected name in both the canvas output and the shader. Clearing a field can leave the old attribute available in the picker. A numeric suffix does not identify what the map stores. Preserve any working Paintmap assignment when reviewing an existing scene.

A wetmap displayed through Base Color visualizes moisture in grayscale. It does not establish a change in roughness or the loss of pigment. Compare a fresh contact at fixed brush Alpha to an older point along the same path. Brush Wetness changes the starting signal. Canvas Dry Time and Slow affect how that signal evolves. Record repeated contact and loop boundaries. A loop shorter than the drying interval cannot demonstrate complete drying.

### The weight moves but the effect stays uniform

Trace the mask in two steps. On a Vertex canvas with surface type Weight, verify that the named output actually exists under Vertex Groups. Select that group in Weight Paint and follow the brush across the mesh. The colors display influence. They say nothing about the brush material. Next, check the modifier order and the exact group each later operation reads. Adding another modifier does not automatically bind that group.

- **Solidify.** Check group, inversion, Factor and Offset. With zero thickness contribution outside the group and Offset at −1, the front can still look flat. Look below the sheet and across the edge. Cavity shading can clarify the relief without changing the thickness.
- **Wireframe.** Track Replace Original separately from the group. To understand why the unpainted sheet vanished, inspect whether the original faces remain beneath the lattice. Read the thickness on this modifier, even when a preview used the same group.
- **Particle hair.** Compare the group's Density and Length assignments independently. When both use the same field, a visible stripe of hair alone cannot distinguish fewer roots from shorter strands. Inspect roots and tips at matching frames. Check for a loop reset before inferring removal or regrowth. This check concerns particle hair, not a separate Curves groom.

### Rain falls through a flat canvas

Trace a single crossing before increasing the number of drops. With the emitter above a Waves canvas, distinguish four checks.

1. Do particles actually reach the receiving mesh within the canvas frame range and their lifetime?
2. Does the emitter carry a Dynamic Paint brush after its particle system? A Mesh Volume source follows the emitter mesh. If that mesh stays overhead, a falling particle alone will not make it intersect the sheet.
3. Does the brush use Particle System **and** name the intended system in the separate selector below it? The type can look right while this field is empty. A canvas Brush Collection filter can admit the emitter but cannot fill in the missing selection.
4. Are the effect radius and smoothing region large enough for the vertex spacing and motion per simulation step? Check whether the particle radius is in use. Compare the first small rings, then the overlap after multiple impacts.

Replay from the simulation start after a change. Track emitted count, canvas resolution and smooth shading separately. Fewer drops help isolate individual rings. More input vertices can resolve a narrow rim at greater cost. Smoother shading can hide facets without adding samples. A visible ripple can coexist with particles continuing below the plane. Verify collision behavior separately if drops must stop.

### Does the water loop when the brush returns?

- Put the pivot at the resting surface. Offset a volume brush vertically and parent it to that pivot. A full Euler turn about a horizontal axis crosses the sheet twice if the radius clears the brush and both impact sites fit. Scrub the underside as well. Check the deepest point against the floor and the nearest approach to the sides. Revisit the actual key to confirm that a revised turn count was stored.
- Audit the last rotation key, playback end and Waves range separately. Compare position and angular change on either side of the cut. For uninterrupted motion avoid displaying the same endpoint twice. For a resting beat, allow time after the last pass and keep the simulation running through it.
- Compare the final two surface states with the first two in solid shading. A ridge can pass through zero height with appreciable speed. Test extra settling time first, then adjust damping separately and replay from the start. Check that the impact still reads. A jump from residual crests to an empty canvas remains a visible reset even with a perfectly closed orbit.
- Use input vertices to sample the waves. Subdivision after Dynamic Paint refines the relief for display. Follow with Solidify for refracting sides and inspect shading last. Check thickness against object scale and view from below. This is a moving shell with a visible underside.
- Keep the camera fixed while testing the floor, reflected environment and glass. Read the active material and saved index of refraction after each edit. A glossy backing can change the contrast inside the same crest. If the ring carries the action, inspect focus at both impacts and at the cut.

## Volumes, particles and fields

- Locate the fluid domain, flow objects and effectors. Compare the thinnest obstacle to approximate cell size, using the longest domain dimension divided by the base resolution as a first estimate. Domain scaling, adaptive bounds and detail stages can affect this estimate. Separate liquid data from meshing, and gas motion from shading, fire emission and added noise.
- For particles, record emission range, lifetime, initial direction, seed, display fraction, collisions and instance geometry. A large instance can appear to intersect an obstacle even if the simulated point never crosses it. For flocks, read steering rules in order and distinguish pursuit from local separation.
- For fields, record direction, shape, falloff, influence collection, recipient weights and strength over time. A force can end while the body keeps moving. Attraction to a curve, motion along the curve and rotation about the curve are separate effects.
- Before attributing a smeared outline to a solver, look for camera movement, frame blending, shutter interval and motion blur. Preserve a distinction between an observed outline and an inferred physical cause.

### Read a liquid preview through impact

A falling block and a continuous stream can look alike at the start. Identify the Fluid **Domain** and each **Flow** in Physics Properties, including Liquid on both sides. Quick Liquid can add an enclosure and change the active selection. Check that the source fits inside it on all three axes. Then compare frames after first contact.

- **Geometry** can release a finite parcel. The source mesh can remain suspended while the parcel separates, splashes and sloshes below it.
- **Inflow** can keep feeding a column. Check **Use Flow**, its keys and whether the stream stays connected after impact. A single still of the source tells little about the supply.
- **Outflow** removes liquid where it overlaps. Look for material reaching that region before calling it a drain. A falling waterline alone could have another cause.

Select the surface and check the Outliner. When the domain displays a generated liquid mesh, its evaluated Dimensions can shrink to the moving parcel even at constant object scale. Use the original enclosure for the grid estimate. The corner cube indicates cell scale, not a measured droplet diameter. Flat outer splash walls aligned with that enclosure warrant checking **Border Collisions** before looking for a separate vessel. The simulation extent and the choice of which borders resist flow are distinct.

**Replay** may show motion on playback. In **All** mode, the bare enclosure can reappear before calculation. Look for the enabled Mesh stage, cache path, range, offset, change from **Bake All** to **Free All** and actual playback within range. A box at this transition alone is weak evidence of a broken source. Hiding the flow object's eye after baking can expose the surface for inspection. Check camera visibility independently and keep the source available for any future recalculation.

### Separate obstacle response from liquid surface defects

Start at first impact on a ledge. Follow the liquid from the center of the top face to the edges and then below. A pool beneath the object can come from legitimate runoff. Look for an early stream crossing the middle of the solid **before** the advancing front reaches an edge. A side view of the particle display and a view from below help distinguish the two paths.

- **Contact.** Check Fluid > Effector > Collision on the obstacle, Use Effector, Is Planar, sampling substeps and Surface Thickness. Compare the slab's physical thickness with the base cell width. A wide platform can still be only one or two cells thick. Enlarging the enclosure while lowering divisions coarsens that test twice. A successful splash in one shot establishes no minimum thickness for another.
- **Reconstruction.** If solid view shows a box, check the liquid particles in wireframe and read the Mesh checkbox for the relevant bake. Moving points that spread across the ledge are evidence of a simulation even when no continuous surface is generated. With Mesh enabled, record the upres factor and particle radius before judging gaps or bridges against the point motion.
- **Finish.** Read the modifier order. Downstream subdivision rounds the reconstructed shape. Angle-based smoothing changes shading. Neither recovers an unrecorded collision. Compare thin curtains and holes across consecutive frames. Record viewport and render switches independently of subdivision levels. A level of one in the viewport and two in the render with both switches active still incurs viewport work.

### Check a liquid reveal at the scale of the lettering

First establish that the advancing sheet crosses the intended title area without the obstacle. For a reveal made by exclusion, check the extruded mesh in section. A gap under a stroke admits underflow. A low top admits overtopping. Compare the highest crest to the top and the lowest vertex to the floor instead of relying on the overhead silhouette. An isolated drop inside a closed letter does not establish which route it took.

Read the collision trial in plan as well. Inspect narrow strokes, enclosed spaces within letters and the smallest spaces **between** letters. Too little separation can let the reconstructed sheet overlap a stroke. Excessive Surface Thickness can turn the whole row into a single dam so liquid only goes around its ends. Judge success by the intended dry strokes **and** the wet channels that separate them. Record obstacle height, contact thickness, base divisions, mesh settings and scene frame for each bake. When a finer grid accompanies reduced thickness, report their combined effect. Do not transfer a thickness value blindly to another title or scale.

### Verify that the final image uses the liquid cutout

Compare the same scene frame with the obstacle visible in solid view, hidden in camera preview and excluded from the recorded render. A white solid title and a bright cube over an otherwise correct pool are strong clues that the obstacle and source still have their render switches enabled. Check both Outliner columns on **each** helper. A box-shaped patch of liquid can persist after the source is hidden. Verify the object state and the shape of the surrounding liquid separately. Keep the domain visible. Preserve the helper meshes and their physics for the original solve.

Look through the openings again. The inside of a closed letter can stay dry if the surrounding wall excludes liquid from its center. The result can be readable while losing the original letterform. Compare the reference contours with the empty regions during the first readable frame and after filling. If the closed shapes have merged into solid holes, report lost detail even if the motion is persuasive.

Check the backing plane from below and along the waterline. A plane placed for contrast after the solve can cut through the cached mesh. A patch of liquid showing through the underside is a useful clue. Verify clearance before interpreting the tint of the refractive surface. Compare light size **and object scale**, background value, focus target and view transform in the same camera crop. Keep solver bake time, viewport playback rate and the elapsed time in the final frame header separate. A single clean still cannot demonstrate a flicker-free sequence.

### Read a gas preview before judging the plume

Identify the selected objects by name and modifier. A hidden original and two visible duplicates can make the first cube in the Outliner a poor guide to the active setup. The enclosure uses **Domain > Gas**. On the source, **Flow Type** identifies smoke, fire or their combination and **Flow Behavior** controls supply. Initial density around a Geometry source is not evidence of a continuous inlet.

Compare the source, first density and later plume against the wire bounds from two angles. Check headroom in the direction of travel. A flat cutoff that follows the top of the box warrants checking the domain extent and border options before attributing the shape to a ceiling or a change of buoyancy. Record initial temperature, density, gas buoyancy settings, time scale and any initial velocity before generalizing the direction of travel.

For a resolution comparison, match the enclosure and scene frame. Finer cells can make playback less responsive even at an unchanged Time Scale. Use scene frames to compare how far the plume travels. Report viewport fps separately. A visible plume in solid view establishes neither a saved bake nor a connected volume shader.

### Diagnose a smoke ring that breaks up too soon

Read the first few frames at the source. **Sampling Substeps** on the flow add positions between frames for a moving emitter. A missing stretch along its path calls for a different check than a blocky stationary ring. For the latter, compare the hole and cross section to the domain cell width and note Surface Emission and Volume Emission. Inspect the source mesh silhouette separately. A faceted torus under detailed smoke cannot demonstrate the benefit of a denser mesh without another trial.

Follow the center of the cloud and its rim separately. **Initial Velocity** can give the smoke a sideways launch without a sustained wind. Recheck that switch when an emitter is replaced. With **Heat** at zero, a nonzero **Buoyancy Density** can still accompany rising smoke. Compare height and the persistence of the central opening at matched frames. Strong **Vorticity** can turn a recognizable band into disconnected billows well before it reaches the top. A finer grid and a vorticity adjustment in the same trial confound the source of the new detail.

Track **Replay** restarts during tuning. For **All**, verify the cache end independently of the timeline end, the volume format, the transition from **Bake All** to **Free All** and the locked settings. A cut between these states leaves bake time unknown. If the emitter is hidden in the viewport after baking, scrub back to the early density footprint. Its shape can still identify the source. This test says nothing about whether the emitter will appear in a render.

### Trace smoke around a ledge and check a switch to fire

A dark patch over a solid face in a front view may be foreground smoke. Check **Fluid > Effector > Collision** on the ledge, then look for the first contact from below with the source temporarily out of view in the recorded bake. A narrow ring widening along the underside and then curling up the sides supports deflection. If the source extends beyond the obstacle, smoke can rise beside it without ever meeting it. Compare the source footprint, gap and edge clearance before crediting a finer grid for a clearer result.

At a cut from smoke to flames, compare the source dimensions, position, obstacle visibility and **Flow Behavior** on both sides. A **Geometry** puff and a **Fire** source set to **Inflow** differ in supply as well as content. Check **Use Flow**, **Fuel**, **Absolute Density** and the domain's heat, buoyancy, vorticity and cache range. Follow the initial bright rim through several frames. A continuing flame can have dark smoke above it even with **Fire** selected. The cloud alone cannot distinguish **Fire** from **Fire + Smoke**. Verify the source menu and inspect the volume material separately before promising the same look in camera.

### Diagnose a striking smoke still with an incomplete bake

**Check the last usable frame.** Quick Smoke can produce a convincing preview immediately. Compare the timeline, requested cache interval and last frame actually demonstrated after the final grid change. **Free All** and a visible plume at an interior frame can coexist with an interrupted bake. A scene containing a Fluid modifier and a volume material does not include evidence that its external cache traveled with it. A finer still is insufficient to approve an animation.

**Separate shape from extinction.** Hold the frame and camera constant. Check the domain's **Principled Volume** connection to **Material Output > Volume**, the **Density Attribute** (often `density`) and the numeric **Density** multiplier. A very high multiplier can erase the interior folds and leave a narrow lit rim. A low one can wash the plume out. Track the last value in the panel after the spoken recommendation. Recoloring or rescaling the material response can leave the cached motion untouched. If the cap looks cut off, compare the wire bounds and individual border switches before assuming a solid ceiling.

**Read the light relative to the camera.** A lamp at the side of the plume in the working view can be behind it in the camera view. For a square area lamp, record the Size field and both in-plane scale factors. Halving Size with object scale unchanged halves each side. Compare the rim and the shadow-side curls after preview noise settles. Darkening the world can separate the silhouette while losing detail in shadow. Verify the active camera border, lens, position and source render visibility before treating an attractive orbit as the delivered frame.

### Diagnose a particle stream that ends too early

In the legacy particle interface confirm the emitting mesh, active particle system and **Emitter** mode before reading **Emission**. Distinguish three times. **Start** and **End** delimit births. **Lifetime** is measured from each birth. The scene playback end can interrupt either interval. Check a frame just past the last birth. An empty strip beside the emitter with points still traveling farther away is consistent with supply stopping normally.

For evenly distributed births, estimate the rate from **Number** divided by the duration of the birth window. Compressing the same total into half the time roughly doubles the rate. With fixed lifetime, no early losses and enough spatial coverage, the count alive at a frame is roughly the rate times the overlap between the birth window and the preceding lifetime. Cap the estimate at the total. Display fraction, children and occlusion can change the apparent count.

Keep the seed and view fixed when comparing **Lifetime Randomness**. A replenished stream can hide the disappearance of individual points. Follow a cohort after the last birth and check for a timeline wrap before interpreting a point as returning. If playback stops before the last birth plus the maximum lifespan, the tail remains unverified.

### Explain regular columns under a particle emitter

Inspect the first births against the selected mesh before looking at the falling trail. On a single quad, **Source > Emit From > Vertices** can produce four narrow streams, one at each corner. **Random Order** can vary which corner supplies the next point while leaving all four paths distinct. Raising **Number** alone can make the columns denser without filling the gaps.

Check **Use Modifier Stack** and the topology actually sampled. With **Faces**, review the distribution mode and jitter separately from the birth schedule. Compare the footprint from above and the separation of streams from an oblique view. If **Volume** and **Faces** look similar on a sheet, check whether the emitter encloses any space. A broad footprint on an open plane cannot establish how points fill the interior of a closed mesh.

### Separate emitter spacing from changes in particle motion

On a single quad, one cut in each direction adds four edge midpoints and a center. With vertex emission, look for a three-by-three pattern of launch sites. Gaps along the resulting trails can reflect birth order or lifetime even when spacing across the mesh is perfectly regular. Check a few early frames from above and below before blaming the forces. Face jitter affects the launch positions themselves.

For a Newtonian emitter, log **Mass**, **Multiply Mass with Size**, **Brownian**, **Drag** and **Damp** together. Compare vertical travel and sideways variation separately at matched particle ages. A compact band below the emitter is consistent with reduced travel. Check for leftover damping during a drag trial, residual Brownian motion, a short lifetime or a playback restart. With several controls live at once, an apparent lack of lateral change is weak evidence about a single control.

Read the cache status before calling a test repeatable. Frames in memory and an available **Bake** button show a different state from a completed, recoverable bake. Record any warning that the file must be saved before disk options are available.

### Trace a particle instance from birth to its last contact

- **Missing display.** Identify the emitter and its selected particle system. Under **Render As > Object**, verify **Instance Object**. An empty target can make a moving stream disappear. Check the viewport display mode, the instance object's own scale, **Object Scale**, render scale and scale randomness before estimating the collision clearance. The full-size source mesh can coexist with the small instances.
- **Wrong contact response.** For legacy emitter particles, inspect the obstacle's **Collision > Particle** controls. Check permeability, damping, friction and **Kill Particles** there. A similarly named damping control in **Softbody & Cloth** is a poor basis for diagnosing particle rebound. Track the incoming path and first outgoing arc before looking for a second contact.
- **Missing arrivals.** Check **Field Weights > Gravity**, individual birth times, lifetime variation and the playback end. Lower gravity can lengthen the trip. Killing at contact can remove an arrival in the same interval being inspected. Inspect the last approach from a second angle before concluding that all particles expired early. A projected instance touching the rim is inconclusive.
- **Unexpected changes on another mesh.** Check the user count beside the particle settings data-block. Separate systems can share the same settings while retaining distinct emitter transforms and topology. A shared change from faces to vertices can turn one stream into vertical columns and another into discrete arcs after a bounce. Confirm the settings link before treating either pattern as an independent edit.

### Does a flock steer before impact?

Read locomotion on the emitter first. A rule marked On Land cannot establish that Allow Land is enabled. Record rule order, evaluation method, active conditions and target for each take. A switch from Fuzzy to Average changes the comparison. For Goal, inspect the object slot and Predict. For Follow Leader, inspect Distance and Line, then look for lag across a change of direction. A curving tail alone cannot establish assigned formation positions.

Separate three observations when reviewing a blocked route:

- **Before contact**, check Avoid Collision, its Boids and Deflectors switches and Look Ahead. An entry in the list with unchecked categories is weak evidence for anticipatory turns. Look for a heading change upstream of the surface.
- **At contact**, check Collision on the obstacle and its particle response. A pileup and rebound can redirect the stream even if steering ahead of the wall is unproven.
- **Beyond the edge**, compare path clearance, arrival at the actual target and available travel time. If a gap widens, track passage through it separately from arrivals. If even the oldest birth is younger than the minimum lifetime, check occlusion, frame resets and kill settings before attributing a thinning stream to age.

### Why is a school thin, late or tightly packed?

Trace three links separately. The emitter owns the particle settings, the instance object supplies the silhouette, and the leader supplies a moving target. Verify the assigned data-block even if another system has a more descriptive name. A hidden source can still appear through its instances. A flat silhouette seen edge-on can nearly disappear. Check the view and source scale before interpreting density.

- **Sparse opening.** Number covers the emission range. At visible frame F with fixed lifetime L, ordinary survivors must be born after F minus L and no later than F. Intersect that interval with Start through End. With even births over twice the lifetime and a full lifetime of pre-roll, roughly half the scheduled population can be alive at once. Check simulation history, lifetime variation, display percentage and early deaths before using that estimate.
- **Slow pursuit.** Compare the target move, speed ceiling, acceleration and turn limits at matching frames. For a volumetric school using flight, inspect Air Personal Space separately from Follow Leader distance. A loose school can still respond promptly to the target.
- **Crowded turns.** Check Boids under Avoid Collision and record its position relative to Separate, Flock and Follow Leader. Capture fuzziness with the order. Read Banking, Pitch and Height alongside visible orientation. If several values change between loops, describe the combined result and leave individual causes open.

### Read a particle stream around obstacles

Trace the driver before describing a wind effect. A rotated mesh changes the direction of its normals. A redirected **Scene Gravity** changes the acceleration available to every system that uses it. Check the system's field weights. Parallel rows of separate emitter faces can belong to one particle system. Follow both a row aimed at the obstacle and a row that clears its silhouette, then check a second angle.

- If both rows end early, compare age at arrival against Lifetime and inspect Newtonian Drag and Damp. A slower particle has less range within the same lifetime. Verify the actual frame of the last birth before blaming the collider for a gap at the source.
- If only the impacted row rebounds, inspect **Collision > Particle > Damping**, Friction and Stickiness on the obstacle. A short bounce followed by a slide can look adhesive even with Stickiness at zero. Read the particle controls separately from the cloth thickness settings.
- When comparing velocity colors, hold the display range, marker size, percentage, view and playback frame constant. Changing Fade Distance can alter the visible gradient. Circle and Cross markers can coexist with a different Render As choice. Require a verified material connection and render before promising the same colors outside the viewport.

These paths can illustrate deflection. They cannot establish pressure, lift or a measured aerodynamic wake.

## Force fields

### A particle stream gathers in the wrong place

1. Check a free stream under the same gravity, launch velocity, seed and lifetime first. Compare at matching particle ages. Trace where the path first bends and where it overshoots after crossing the target.
2. Select the actual effector. Read Type, Shape, Strength and Flow separately from the Shape under Falloff. For example a Line force can have spherical falloff. Check axis orientation, distance limits and which other streams are within reach. A maximum distance alone does not establish isolation for every shape. Check the receiving system's effector collection and weights too.
3. With attractive Force, look for contraction toward an axis for Line, a layer for Plane or a center for Point. Orbit the view. A layer seen edge-on can look like a strand. On a mesh, distinguish attraction toward the surface from contributions at vertices with Every Point. Record the mesh density and scale before changing topology.
4. If the stream crosses the intended target and returns repeatedly, compare Flow at a fixed Strength. Watch the first arrival, spread on the far side and time to settle. Zero Flow can still give strong attraction. A tighter group alone cannot establish a higher force or a collision. Inspect the underside for particles that pass through.

### A point field splits one side of a falling stream

- Read both transforms. Moving the emitter changes where particles start. Moving the field changes which existing paths pass close to it. Use a side view and a second angle to locate the center relative to the stream.
- With Point and Force selected, use equal absolute Strength on either side of zero to isolate repulsion and attraction. Keep launch velocity, Flow and gravity fixed. Return to the start for each pass. Compare the first lateral change near the center and follow particles that miss it.
- Record the enabled distance limits and falloff power. Grayed values can remain after a limit is turned off. A dotted guide shows distance. To test an inner region, compare changes in velocity there against a field-free pass. A still of particles inside a circle cannot establish where the field begins acting.
- A redirected branch can keep drifting after leaving the outer limit. If it overshoots, separate that motion from downward acceleration by checking the scene gravity vector and the receiver's gravity weight. An enabled scene switch can have three zero components. Zero gravity still allows initial motion and acceleration by the field.

### Turbulence looks too uniform or too scattered

- After switching Type, check the Physics panel. The object can keep its previous name, signed Strength, transform and distance restrictions. Record the actual type and restart playback before reading the path. Turbulence can give irregular motion with Noise Amount at zero.
- Track a few neighboring particles at equal ages. Change Size alone to inspect how far neighbors travel together before their paths separate. Keep the field transform, seed, Flow and emitter fixed. Then vary Strength for the extent of the excursions. A simultaneous change in Flow and Strength leaves their contributions unresolved.
- If a path looks empty, inspect emission count, lifetime and viewport display first. A denser sample can reveal several shared branches where a sparse sample showed only outliers. Compare a second view and a second replay at the same frame. Irregular motion alone does not prove a new pattern on every replay.
- For a proposed effect around a moving character, check the nearest branch against the eyes and face throughout the shot. Confirm the response on the actual receiving system before carrying settings from particles to cloth or props.

### Wind sends particles in the right direction but the trail looks wrong

- Read the effector's local axis and the sign of Strength. The stack of rings helps show direction and relative strength. Inspect the actual falloff controls for bounds. Rotating the field during playback can leave a kink between older and younger particles. Confirm the transform and replay from the start before diagnosing a persistent bend.
- Compare distance traveled at equal ages using the same launch velocity and gravity. Strength affects the push. Nonzero Flow introduces resistance to motion, so a stronger Flow can shorten the trail at fixed Strength. Check birth rate, lifetime and display percentage before reading density as speed.
- Keep the average direction legible while comparing two sources of variation. Wind's Noise Amount varies the force. A separate Turbulence field has its own scale, strength, seed and reach. Examine one at a time from a fixed view. Compare the spread across the stream at two downstream distances.
- Confirm which receiver supports the requested motion. Read Affect Location and Rotation on the intended field. Track both a point on the moving object's centerline and an asymmetric feature to verify translation and turning. Neither checkbox locks an object against other influences.

### Wind reaches behind a wall or flattens a pinned strip

For shelter, trace the path from the selected Wind field through the barrier to the receiver. Check Absorption on the field and Collision with Field Absorption on the blocker. Check particle contact and permeability separately. In an overhead view, follow the sheltered region as the barrier moves. Compare exposed and covered parts of the same stream. Verify the separation in an oblique view. A depleted patch alone could reflect contact, a stop in emission or the end of particle life.

For a flag or ribbon, check each cloth object's effector collection, Wind weight and pins. Read Wind Factor on the field itself. At one, the normal component drives the surface. At zero, parallel force can still act. A strip can respond at either setting. Compare the first lift and later curl of the free edge from the side with the same mesh, anchors and timing. Check for residual movement after the surface turns nearly parallel to the flow.

### Vortex throws particles outward or gives a flat disk

- Identify the axis from the field transform and inspect from one fixed end. Pick an off-axis particle or distinctive group. Follow its angle and distance from the axis across consecutive frames. The spiral icon indicates circulation. It does not constrain a particle to a drawn curve.
- Compare opposite signs at equal absolute Strength and fixed Flow, with identical starting conditions. For Vortex, the sign selects the sense of rotation. Reversing the view alone can also reverse the apparent direction. A radial attraction test belongs to a different field.
- If the group leaves the shot immediately, lower the magnitude while keeping Flow fixed. Check age and emission end before interpreting a hollow center. The same cloud can look full while new particles are entering and open into a ring as the source stops.
- Switch to a side view to examine travel along the axis and radius at several heights. A spinning disk may still need separate axial motion and radial control to form a rising funnel.

### Particles gather at the rim but leave a prop bare

- Identify the field carrier and the emitter separately. Put the Harmonic field on the mesh whose form should read. Confirm Shape after changing Type. Positive spring strength can draw particles toward the target. Check Rest Length for the intended separation and Damping for the motion after arrival.
- Compare Surface and Every Point from the same starting state. Hold strength, damping, rest length, particle lifetime and Multiple Springs fixed. Inspect the first patch, the advancing edge and the settled shape after emission stops. Look through openings and along the outer wall as well as from the emitter.
- Surface attraction can leave a dense band on the near side. Every Point can reveal rows on regularly spaced vertices. Check spacing, topology, live particle count and display radius before raising strength to fill holes. Overlapping markers can conceal gaps and cannot establish one particle per vertex.
- For an effect that must reveal a particular area first, verify the fill order after any change to the target mesh. A final silhouette cannot certify the sequence or a permanent attachment.

### A falling stream appears to hit an invisible shelf

- Read Linear and Quadratic on the Drag field. Zeroing Linear alone leaves speed-dependent resistance if Quadratic remains positive. For a control, exclude that field or zero both terms while holding gravity, particle physics and release conditions fixed. Test each term separately and compare motion at low and high entry speeds.
- Check the confirmed field transform and enabled distance limits. Follow particles above, inside and beyond the guides for equal frame intervals. Local slowing can produce a dense band as later arrivals catch up.
- Watch the tail after births stop. If the band empties through its lower edge, continuous arrivals may have sustained the apparent shelf. Confirm a velocity reversal and inspect any actual collider before reporting a bounce. Check particle lifetime before attributing an abrupt disappearance to contact.

### Wind barely moves a group of rigid bodies

- Replay one Dynamic, Active test body above a Passive floor from the first simulation frame. Verify the drop without a field first. Read all three scene gravity components even when Gravity is enabled. A zero vector is useful for floating debris and easy to leave behind in a drop test.
- Compare sideways travel before touchdown and distance slid after contact. If the body drifts in air but sticks on landing, inspect Surface Response on both objects. Test a lower floor friction on a copy. If it hardly drifts in air, hold the Wind direction, placement and Flow fixed and change one of Mass or Strength per replay. Read mass in the rigid body panel separately from dimensions.
- If the intended gust starts after landing, try holding Strength at zero through the measured contact frame, then ramp it up. Check the interpolated values before impact. Save a checkpoint before duplicating the tested body and verify starting gaps from a second angle. Random viewport colors help track individual bodies through a pile.

### A floating cluster swings as one mass or scatters too far

- With gravity set to zero, check a negative Point Force alone. Watch whether the cluster crosses the center as a compact group. Add Turbulence to vary the paths. Keep the release positions, field transforms and seed fixed while tuning its strength. Compare the spread at the first crossing and the return of outliers later in the shot.
- For a solid core, align a Passive collider with the attraction center. The field pulls inward and the collision shape defines where bodies can touch. Check the actual proxy and initial clearance. Inspect contact from two angles before interpreting a near miss as a bounce.
- For a repelling point above or near a floor, check whether the bodies ever land. A stronger outward push can redirect them in flight. Compare a weaker pass with the same release before adjusting bounciness.

### The debris seems to bounce off a core with zero Bounciness

Track a single colored body through approach, closest pass and separation in a fixed view. A cluster can divide around a solid and meet again on the far side. Even a straight grazing path increases its distance from the center after the closest pass. Watch for an abrupt change in the velocity component perpendicular to the surface at contact.

Check the collision shapes and surface response on both bodies. In a diagnostic copy, compare an isolated approach with the same release and inward pull, first without turbulence, then with it. Restore neighboring bodies last. If the apparent rebound occurs only in a crowd, inspect arrivals from behind before raising the core's Bounciness. A moving ring of debris alone establishes neither elastic contact nor a stable orbit.

### Blocks crowd the origin instead of outlining a bend

- Select the spline object and read three separate settings. A Bézier curve can carry a field of type Force whose source Shape is still Point. Choose Curve under the field settings for an extended source. Sphere in the Falloff section may remain visible. Circular guides alone cannot settle which source shape is active.
- Isolate the field from any earlier attractors, vortices and colliders on a diagnostic copy. Start from the same release pose with a few separated bodies. With negative Strength, inspect the approach from above and from the side. Does each group close on a different section of the bend? Compare Point and Curve before changing Flow.
- Track one body against recognizable bends and both endpoints. Record distance to the spline separately from travel along it. Vary Flow alone, then restore the crowd. Two groups can collect at opposite ends, leave a gap and later meet. A single packed frame does not establish uniform spacing, fixed speed or a one-way route. Check for a timeline reset before interpreting an apparent return.

### One block follows a crossing path but a crowd scatters

1. Read the full loop from above and in profile. A closed Bézier circle reshaped by moving opposite control points can cross itself in plan. Lift one branch locally and check the gap at the crossing against the width of the moving streams, including rotating corner extents. Total path height can be much greater than the local separation.
2. Check one body, a short row, then the full array. Give the field and backdrop their own selection restrictions when duplicating. After resizing a group, check actual side length, scale and spacing again on the release frame. An earlier scale application does not survive another object scale operation unchanged.
3. Inspect the active body's proxy and the custom margin switch. A disabled box showing a distance does not establish the solver's effective clearance. When using Rigid Body > Copy from Active, limit the selection to compatible bodies and verify mass, response and shape on a recipient. Preserve deliberate differences.
4. Compare outliers at the same frames after restarting each pass. A burst at release warrants checking initial overlap. A burst at the crossover warrants checking branch separation. Change Strength, Flow, rotation influence and absorption independently. An improvement after changing several settings cannot identify a single cause.
5. Save before baking the revised Rigid Body World. Check the start, end, outdated warning, completed frame count and baked state together. A cache held in memory during the demonstration gives no guarantee of playback on another machine.

### Review the moving silhouette before judging a still

- In the camera, play the release, the first approach, the fullest outline and the widest excursion with simple shading. A composition that fits the most orderly frame can crop the initial release or strays. Check the orthographic scale independently of viewport magnification.
- Set manual focus on a recognizable crossing in preview and compare the same frame under the intended world lighting. Widen the sharp region if blur obscures which stream passes in front. Moving the focus distance changes where the sharp band falls. The aperture controls how much depth reads clearly.
- Inspect a metallic sample from several angles against the backdrop before linking materials. Keep the driver curve and backdrop outside the recipient selection. Count bodies from rigid body membership. A material's users can include an extra curve or other geometry. Confirm that a shared color change leaves the background untouched.

### Two blocks spring apart at release or appear to float after landing

- For an immediate jump, inspect the release pose before changing damping. With two axis-aligned box shapes, use the actual box centers and half widths in world units. On each axis subtract the absolute center separation from the sum of the half widths. Positive values on all three axes establish overlap of the box interiors. A negative value on any axis establishes geometric separation. A zero with no negatives indicates a boundary contact within measurement precision.
- This test describes the boxes before any additional clearance. An overlap of bounding boxes around rotated shapes or concave meshes is only a reason to inspect further. Check the actual collision proxies in another view. For a crowded release, isolate a suspect pair and replay from the same reset frame with a small measured gap.
- For a persistent gap after landing, identify the Active and Passive bodies by name and compare their custom margin switches. The last distance can remain visible when its override is off. Change one override on one named body at a time, replay and measure the settled gap from the side. Avoid assuming every collision shape adds its margin outside the surface.

### A rounded object lands like a box

Check the visible surface, the editable vertices and the rigid body Shape in that order. A live Bevel can round a displayed cube while Box still gives it flat collision faces. For a Mesh or Convex Hull, also record the selected Source. A test using Deform leaves the behavior of Final unresolved.

For a controlled comparison, use the same shallow incline, release orientation, friction and start frame. A vertical drop onto a level support can settle even with a round proxy. Follow a distinctive facet through contact to distinguish rolling from sliding. Check for a stale cache before comparing runs.

If a fixed contact mesh is needed, preserve the editable original and test a duplicate separately. Apply only the intended geometry change on that copy. Verify the new edges in Edit Mode, then recheck the collision source and replay. Converting a whole evaluated object to a mesh can discard editable relationships. A conversion performed after the stack was already empty cannot demonstrate what happens to a live stack.

### A particle stream bends before the intended cue

- Scrub the signed Strength on the field first. A small negative point force already attracts particles. To hold a baseline, key it at the start and again where the transition begins, then key the target later. Use zero for an initially absent pull. Inspect the curve and sample between keys for overshoot. In the recorded keymap, hovering over Strength and pressing I keys that property. Check the diamond and value at each key.
- Choose who should respond. Animate the field to change its contribution to every eligible system, the field object's location to move its center, or a supported system's Force weight to change its response to that category. Check the other effectors that share the category and any linked particle settings first.
- Extend the playback range beyond the last key while keeping the emission End and Lifetime fixed. Replay from the simulation start with an up-to-date cache. Follow particles already in flight separately from new births. A tight knot can lag the strength change as particles carry their previous velocity.

### A liquid surface disappears when the cache directory changes

- Before replay or baking, record the domain, resolved path, mode, range and offset. Keep the original scene and the complete corresponding directory together, including any configuration, data and mesh subfolders. Never point another simulation at that directory to test it.
- Give each new domain and revision an empty destination under durable project storage. Check the parent location as well as the final name. A freshly named directory inside a temporary folder can still disappear. After saving a variant, resolve its path again to catch two files targeting the same location.
- An empty domain at a previously wet frame can mean the selected directory has no corresponding data. Check both paths without writing to the old one. To test a new Replay result on a copy, return to its cache start and advance in order. A splash that reappears demonstrates playback. To verify a saved bake, check coverage and reopen the matching copy with scripts disabled before allowing a fresh simulation to mask missing data.

### Cell Fracture makes regular blocks or sends one shard flying

1. Check the extension version and whether Object > Quick Effects > Cell Fracture is registered. A search in an unsynchronized catalog cannot establish the installed version. Inspect the point source on a working copy. In Cell Fracture 0.2.1 an empty point set triggers a fallback to the object's own vertices. A regular subdivision can therefore leave a grid pattern even with Own Particles selected. Source Limit caps input sites. Count actual output objects separately after duplicate removal, cuts, recursion and any island splitting.
2. Inspect the assembled pieces before assigning motion. Preserve the intact source separately and check viewport, render and simulation participation independently. If it remains superimposed, it can conceal the breakup. Fracturing produces geometry ahead of time. For actual impact timing, identify what holds the pieces and what releases them.
3. Check each origin before reducing gaps or opening them with Individual Origins. Adjust the smallest amount that keeps the silhouette convincing. Check the camera view before impact. The cut margin, the visible space after scaling and the rigid body collision margin are separate controls. Copy from Active can give differently sized fragments the same mass. Verify the smallest and largest pieces and the passive support separately.
4. For one outlier, identify the object and step back to its first unusual velocity change. Inspect its collision shape and neighbors at release and at first impact. A floor selected in Properties tells you little about that shard. Replay the same drop with only one change per test, starting with clearance, then margin, then mass distribution. Keep the previous bake and object IDs intact until the cause is isolated.

### Fast pieces merge into a ribbon

- Read the frame number inside each Render Result. Reopening a slot can recall a different frame from the one on the timeline. For a fair comparison use separate slots at one frame with the same cache, camera, focus, resolution, sample budget, denoising and display scale.
- Pick a moving corner against a stationary landmark. Compare motion blur off with a short centered shutter, then lengthen it only if the shot benefits. For nearly constant screen velocity, estimate trail length in pixels as displacement per frame times shutter duration in frames. If a 6-pixel detail travels 16 pixels per frame, a half-frame exposure already sweeps across about 8 pixels. Treat this as a warning to inspect the result, especially on curves and occlusions.
- Check the same depth with blur disabled. If front and rear arcs stay soft while the crossing becomes sharp, inspect focus and aperture separately. Check the low-sample preview against final output quality. Preserve the silhouette needed to read a collision, a glance or a paw plant. A continuous streak can be intentional when the flow itself is the subject.

## Interpret the evidence

A saved constraint graph proves configuration. A clip shows a particular result under the instructor's conditions. Without the matching bake, compatible software and controlled playback, a repeatable result remains unverified. Report which conditions are absent. For a game, keep authored timing and contact requirements independent of any proposed runtime solver.
