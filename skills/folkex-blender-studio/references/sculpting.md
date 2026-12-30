# Sculpting and surface fitting

Start with a specific visible defect. Identify the active object, its mode, the brush or operation and the surfaces that must stay fixed. During a study, trace changes in the recording only. The control names and key behavior below refer to a Blender 3.6.2 demonstration. Check the active keymap and tool labels before applying them in another setup.

## Diagnose a mark

| Symptom | What to inspect | What the observation can establish |
| --- | --- | --- |
| A broad mark looks polygonal | Compare the footprint to the actual vertices in the active sculpt level. Check base geometry separately from the evaluated surface. | A dense reference behind a sparse working mesh cannot supply vertices to the brush. |
| The whole cheek is displaced | Check the radius against the distance to the eyelid. Then check strength. | Falloff width and displacement depth are distinct. Reducing strength alone can still move the lid. |
| An ear has a rounded channel where a fold was intended | Compare the cross section of Draw and Draw Sharp at an oblique angle. | A tighter groove changes the transition. It cannot move an entire tip into the right position. |
| A long arc wobbles | Check the stroke path before and after Stabilize Stroke. | Stabilization filters the input path. Smoothing later can also erase the edge of the mass. |
| A thin ridge needs volume | Compare both flanks and the silhouette with Inflate. | Expansion can narrow a neighboring gap. Inverting a brush acts on the current shape and does not restore its earlier state. |

For large volumes, read the sequence of operations. Clay Strips builds overlapping slabs. Smoothing can unify their junctions. Grab can then change the outline. Check each silhouette before interpreting fine creases. On a plane, this demonstrates the profile of a stroke. An ear also has a back surface, a thin rim and a root. Record these extra risks as hypotheses unless the recording actually shows them.

### Resolve a disputed shortcut

For Draw Sharp, check the brush name and the highlighted **Direction** before reading the key history. The usual Blender 3.6 [brush controls](https://docs.blender.org/manual/en/3.6/sculpt_paint/brush/introduction.html) invert direction with Ctrl. With Subtract selected, an ordinary stroke cuts into the surface and Ctrl reverses it. Shift temporarily calls [Smooth](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tools/smooth.html) here. A narrator can describe the desired raised edge correctly while naming the wrong key.

Follow one short edge of a joint. Match the held modifier to the **left** button. Ctrl with the middle button may instead be a zoom. Cross out any stroke immediately undone. Then check for a tool change. If the next brush reads SculptDraw with Add selected, the same Ctrl stroke now cuts in. The radius and strength can stay identical across this switch. A highlighted setting shows the base direction. To credit a surviving ridge, compare its two slopes after the last undo and smoothing pass.

## Read the first body masses

Keep the unmarked photo beside the annotated version. Use the [reference guide](reference-analysis.md) to identify what each contributes. A shorter coat can expose the narrows behind the chest even when a different photograph sets the intended coat and expression.

1. **Orient the body.** Locate the animal's front, back, vertical direction and left-right plane. Identify the enabled symmetry axis. In the recorded setup a level Turntable view helps compare proportions. Trackball reveals a surface from other angles. Check the orientation widget and object transforms independently when the horizon tilts.
2. **Read the chest as a volume.** Compare its length, the lowest point underneath, the rise toward the upper front and the taper toward the waist. Locate each in the chosen animal. Record whether the shape is plausible in profile and whether an end view supports the same reading. An oval silhouette can hide an implausibly flat end.
3. **Check the projection.** In [Line Project](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tools/line_project.html), the view and the drawn line establish a plane. Identify the shaded side and check Limit to Segment. A short stroke may affect a larger region when that limit is off. The operation flattens a region. A flat end alone gives no evidence of a hole or removed faces.
4. **Look for a ridge.** If a profile seems clean, inspect the end from an oblique angle. Follow any bright crease through the turn to distinguish a persistent ridge from a moving highlight. Look again after smoothing. Check whether softening the ridge also removes the low point of the chest or changes its width.
5. **Track the smaller extension.** A small abdominal mass can start as a patch on the rear end of the chest. The first painted patch is dark. After mask inversion the patch is exposed and the chest is dark. Inspect a side view for the amount of pull and an end view for centering. A displaced chest suggests a mask or falloff problem. An off-center extension suggests checking symmetry, camera alignment and the location of the original patch.
6. **Check where the surface stretched.** A large pull concentrates long facets around the extension. Compare their spacing before and after [voxel remeshing](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tool_settings/remesh.html). Record voxel size in relation to the narrowest feature. A projected paint mask can remain visible on rebuilt geometry. Its persistence says nothing about preservation of vertex indices. Inspect the chest silhouette, attachment width and underside after the mask clears.

A rough torso study establishes mass relationships in a particular pose. The same evidence leaves deformation topology, joint clearance, skin weighting and export behavior open.

See [Limb blockout and symmetry](limb-blockout.md) to trace the shoulder and hindquarters, check reflected parts and diagnose missing feet.

## Read the chest through a turn

Use this check when the upper leg looks glued to the torso in profile or the chest looks striped. Start with the pose, the supporting limb and the direction the animal faces. A useful walking photo can show the flow of a shoulder while the standing model needs a different slope. Cover any drawn guides and check which changes of plane you can still see through the coat.

1. **Locate the turns.** Find the high part of the shoulder blade, the forward turn into the upper arm and the elbow. Connect them mentally before interpreting a dark patch as a muscle boundary. Follow the rear edge of the shoulder down toward the hollow behind the foreleg. Check the other side of the same limb from below.
2. **Compare the surfaces across the chest.** For a softly covered chest, look for a broad transition behind the upper arm, a more definite turn at the rear of the rib cage and a softer rise toward the waist. Check where the reference actually supports visible ribs. Repeating a sharp band all the way forward can flatten the sense of a shoulder overlapping the chest. Check the low point and the width of the chest before adding more lines.
3. **Inspect the attachment.** Roll the view until both inner forelegs and the underside of the chest are visible. Track one attachment through a low three-quarter view back to profile. A short fold can face the viewer only briefly. If a trench runs far up the flank or two hard rims meet under the chest, compare the neighboring volumes first. Leave the join provisional while either mass is still changing. Check the space between the legs after every broad adjustment.
4. **Verify what remains.** An oblique Clay Strips pass can leave two fine edges on either side of one stroke. Compare the image before it, after any undo and after the last smoothing pass from the same angle. If the pair disappears while a broad plane remains, keep the plane as the useful cue. A single still of the fresh marks can suggest extra anatomy. Write down what remains uncertain under fur and which pose would expose the fold in motion.

### When the neck or shoulder looks carved

**Check the ends of a neck line.** A human muscle name can suggest a direction. For a dog, follow the slope from below the ear toward the front of the breastbone. A line that continues to the elbow needs a separate explanation. Compare the [University of Minnesota ventral neck view](https://vanat.ahc.umn.edu/carnLabs/Lab02/Img2-1.html) with the [lateral neck view](https://vanat.ahc.umn.edu/carnLabs/Lab02/Img2-4.html). The sternocephalicus runs between the manubrium and the skull. Its two parts can be hard to distinguish in the neck. The nearby cleidomastoid belongs to the brachiocephalicus. Keep the transition broad where the coat hides the separation. Verify the species before transferring these landmarks.

**Give each reference a question.** Use a frontal stance to check width between the forelegs, a lifted limb to locate the turn at the elbow and a standing profile to estimate how much of the upper arm overlaps the chest. Look from the shoulder toward the elbow, then follow the forearm toward the wrist. A taper seen in the first segment may suggest a trapezoid. Check that outline from a low oblique view before adjusting either side. A projected width ratio changes with the pose and camera.

**Test an interior edge.** Along the back of the upper arm, the long and lateral heads of the triceps can guide a simplified side view. Compare the [exposed lateral surface](https://vanat.ahc.umn.edu/carnLabs/Lab03/Img3-3.html) with the [deeper view after lifting the lateral head](https://vanat.ahc.umn.edu/carnLabs/Lab03/Img3-8.html). The dog also has medial and accessory heads. A surface study can leave the hidden portions implicit. Follow each visible ridge until another mass overlaps it. If a groove continues at constant depth around that overlap, check the height and direction of the neighboring planes before deepening the groove. Pull back until the whole paw and ear fit in view. The elbow should still read when the fine marks disappear.

### Verify camera movement

In recorded Blender 3.6 footage, check **Preferences → Navigation → Orbit Method** when a view suddenly starts rolling freely. Compare the selected method and its sensitivity before and after the switch. A pointer resting on Trackball may still leave Turntable selected. A change in the view gizmo alone cannot establish an object rotation. Saving navigation settings is separate from saving the model. Study the recorded state without changing the viewer's preferences.

## Inspect the inside of a foreleg

**When the chest looks cut open**, follow the view from below to the front. Find the lower edge of the torso against the space between the legs. Then trace the arch formed by the two inner folds. Look for a strip of continuous chest surface between the arch and the lower edge. A dark seam higher up can look like the start of the gap. During an orbit, track the far paw or tail through the actual opening. Leave mesh connectivity undecided until you can inspect the geometry.

For a dog, distinguish the descending and transverse parts of the superficial pectoral from the deep pectoral. The [University of Minnesota thorax guide](https://vanat.ahc.umn.edu/carnLabs/Lab01/Lab01.html) gives the names. Its [comparison of cats and dogs](https://vanat.ahc.umn.edu/carnLabs/Lab01/Img1-8.html) places the superficial pectoral farther down the arm in the cat. Use the species and pose to judge where a fold might end. Check the unmarked coat for how much of that turn is actually visible.

**When the forearm looks twisted**, find the elbow, wrist and paw that belong together. In a tight turn a raised paw can cross the supporting leg. Start from the toes in contact with the ground. Trace both sides of that limb up to the elbow before following any internal stripe. A diagonal band on a loaded forearm can suggest where a plane turns inward. Check which end broadens, where the band fades and whether the same turn survives in a standing view. A line drawn over the photo is a hypothesis. Compare it with the unmarked reference after the annotation window closes.

Keep rotation limits open. The [forearm guide](https://vanat.ahc.umn.edu/carnLabs/Lab04/Lab04.html) distinguishes pronators from the supinator. A static photo cannot identify each of these muscles through fur or establish how far a paw turns. For motion, request or locate a sequence showing elbow, wrist and paw together through contact and lift.

**When two grooves appear after one pass**, compare the surface before the stroke, immediately afterward and after smoothing. With a fixed view and lighting, check a short line across both grooves, clear of the cursor. Does the bright strip between two dark bands disappear while the first rim remains? If so, record a temporary second band. This check measures image contrast. A second angle is still needed to assess relief.

**When a close-up reads well but the body looks flat**, pull back until the nose, tail and four feet fit. Compare how the neck meets the shoulder and how far the upper arm stands clear of the chest in profile and from the front. If captions disagree about a muscle, describe the visible surface by its endpoints and leave the name open.

Watch for a broad Grab correction to the outline or a Draw or Clay Strips pass to build volume. Once the planes read, a short Draw Sharp stroke can emphasize a local turn. Check the result after smoothing at the original viewing distance. If the only visible change is a dark line, reassess the larger volumes.

## Follow one toe from the side to the sole

1. Pick a digit at the edge of the row. In profile, locate the crown, the lower front where a claw would emerge and the hollow behind the toe. Keep the bend higher up the leg visible long enough to identify the foot.
2. Follow that same front edge as the view turns underneath. Look for the smaller pad belonging to the digit, then the larger pad farther back. If two toes cross in projection, step back to the last view that shows both tips. Restart there. The nearest pad on screen can belong to the next toe.
3. Check the border between the two pads separately from the channel between adjacent digits. A well-defined border can coexist with a pinched strip of connected skin. If the toe gap is deferred to topology, record it as unresolved. Check actual connectivity before suggesting a deeper cut.
4. Read any painted joint path as a surface guide. A dot that stays on a pad through the turn helps establish correspondence. The drawn segments alone cannot establish bone lengths, joint centers or which pad carries weight.

**Protect existing colors.** A Face Sets menu can open while Paint is active. Check for Paint, the blend mode and color swatches. If a row in Color Attributes disappears at the same time as all the marks, treat that as removal of the whole attribute. A cropped name is insufficient to identify disposable data. For production, isolate guides in a dedicated named layer and keep the original intact. Before any cleanup, verify the name and domain and check material inputs, groom masks and export bindings. Preserve the attribute when ownership is uncertain.

## Measure a regional change

Choose the same evaluation level and transform both revisions into one coordinate space. Compare a protected margin as well as the edited area. Record correspondence before relying on point indices. If remeshing or a join changed that correspondence, sample each surface against the other, including the centers of large faces. A one-way query from a coarse surface can miss a new ridge. Inspect a section across the largest deviation and repeat with closer spacing. [Scene review](scene-review.md#a-facial-edit-looks-right-from-just-one-view) gives a controlled example.

## Compare two attempts at a whole-body remesh

Follow the working copy in the Outliner. An overlapping duplicate may look identical until its collection is excluded. Identify which object stays active. A single object can contain many islands. Check the neck, tail root, toes and gaps between limbs after each attempt. A shared outline or a single Outliner row cannot establish connectivity.

1. **Separate preview from execution.** The illustrated keymap uses R for a spacing grid. The shoulder can still be a sharp intersecting plate after the grid disappears. A slider may pass through a much finer spacing and return. Read the settled value through activation of Remesh. If a speaker mentions subdivision, check which operation actually ran. Record the dimensions and applied scale of the source if available.
2. **Compare from the same starting surface.** A first result can lose narrow features or bridge a gap. A finer pass over that result may sample the damage more closely. Look for the return of an original sharp junction before the second pass. If undo history is unavailable, mark the starting state as inferred.
3. **Use the narrowest region as a scale check.** Dividing its width by voxel size estimates the number of intervals across it in the same coordinate space. Halving the spacing roughly doubles that linear count. Compare actual contour steps on a paw and a shoulder against the space between the legs. Choose a coarse enough surface for broad edits while retaining those separations. No fixed spacing fits every animal.
4. **Read the preserved data separately.** Record Volume, Paint Mask, Face Sets and Color Attributes individually. Preserved region colors can produce a stepped border on a continuous surface. Hide just the Face Sets overlay and keep mask visibility on. Follow the shaded surface through an orbit. If an apparent seam disappears with the color, investigate the label boundary before recommending more smoothing.

**When a toe still looks rough**, compare the same groove immediately before and after the operation, before any zoom. Smaller facets beside a persistent pinch suggest two different problems. Record the gain in sampling and the remaining shape defect separately. A ratio of voxel sizes describes linear spacing. Only a mesh count can establish the actual change in face count.

## Refine a hindquarter without losing the flank

Read three views of the same region. In profile, mark the high point over the hip and the lower turn into the tail. Compare the slope against a horizontal through the first point. In a rear three-quarter view, check whether the outer thigh slopes down from the spine. From underneath, check the depth of the recess between leg and belly. A walking reference can explain the direction of a plane while giving a poor estimate of its angle at rest. Compare a second pose before fixing that angle.

| Visible problem | Evidence to seek | Failure to watch for |
| --- | --- | --- |
| A box edge at the hip | Check the final selected brush after any undo. Look for short overlapping Clay Strips passes and local smoothing on both the outside and the inner junction. | Filling a hollow from the side can close the space between the thighs. |
| A missing fold from abdomen to thigh | Track a small painted patch through inversion. The patch should become light against a protected dark trunk. Look for a short Grab pull, mask clearance, a check for stretched facets and any remesh. | A longer pull can make a thin, jagged sheet. Inspect the underside before reading the outline as a convincing fold. |
| A fold that reads as a solid bridge | Check for an inner recess shaped with Draw Sharp and compare its depth from below and in profile. | An incision on the visible flank can suggest separation while leaving the underside solid. |
| A rounded cap on the upper thigh | Compare the plain Multi-plane Scrape stroke with a Ctrl stroke after the artist changes direction or undoes an attempt. Follow the angle down from the back. | A deep paired groove may be an exploratory stroke. A flatter highlight after the correction still provides only visual evidence of the plane. |

Return to the full silhouette after local work. Trace the tail insertion, hip, shoulder and neck transitions, then check the forelegs end-on. A plausible profile can conceal very thin frontal limbs.

## Check thickness on a thin limb

When a stroke produces a pair of bumps around a hock, compare the frames just before the stroke, at maximum displacement and after undo. Keep the view fixed for this comparison. Then follow the region through a turn. Three effects can coexist.

| Observation | Check | What remains open |
| --- | --- | --- |
| A matching bump appears on the other leg | Read Mirror X, the symmetry plane and the location of each brush circle. | A mirrored stroke can explain the pair. The hidden side of each leg still needs inspection. |
| The back contour of the same leg moves | Compare its profile and a rear oblique view. Check the brush radius against local thickness and examine front-face filtering. | A brush reaching the far surface by accident and a deliberate change of thickness can look similar from behind. |
| The gap between leg and belly closes | Follow both boundaries through an underside view. Check the [protected region](#protect-a-neighboring-surface) and whether the surfaces already touched. | A narrowing gap alone cannot tell which surface moved. |

If the limb needs more thickness, look for an Inflate pass and check the inner clearance again. If the width is already convincing and the bend is misplaced, follow the outline during Grab. Neither brush guarantees isolation. A large cursor can also round away a useful turn above the paw.

Read the Smooth brush settings directly when possible. Record its strength, radius units, pressure controls and number of passes. A strength displayed for the previous shaping brush cannot explain how aggressively Shift smoothed the bend. A radius in view pixels covers a different part of the leg after a zoom. Check whether smoothing removed just the facets or also moved the tip of the hock.

At low density compare the whole toe mass from the end, side and underside. A rounded front can hide a flat rectangular sole. Postpone claims about individual toes, pads, weight bearing and ground contact until the relevant geometry and pose are visible.

## Protect a neighboring surface

When the inside of the thigh sits near the belly, rotate through the gap in the footage. Identify both surfaces before inferring which one moved. Use the same reasoning for the upper and lower lip or the eyelid and eyeball.

1. A **Face Set** labels part of the sculpt mesh. An Edit Mode selection gives an edge-defined region. Painting a set in Sculpt Mode lets the operator revise its extent. The colors are an overlay.
2. **Visibility** helps inspect one region. Separate eye objects can remain visible when part of the head is hidden. Check the active object and outliner.
3. A **painted mask** protects the darkened area. A box, lasso or line can select a broad area. Inspect the far side and the front-face setting before concluding which vertices are protected.
4. **Face Sets auto-masking** uses the starting region of a stroke. **Face Sets Boundary** is a separate control. Check which option is actually enabled. Region colors may remain after the automatic restriction is removed.

A strong comparison keeps the view and brush footprint similar and follows the neighboring ridge before and after a stroke. If the colors are unchanged but the ridge moves, the colors alone never established protection. Preserve intentional lid thickness and a clean contact line. Confirm closure separately in [the rig](rigging.md) when an appropriate recording or file exists.

## Why does Grab leave part of the muzzle behind?

Follow a nostril rim, the recess beside it and the outer cheek through one stroke. First identify the active mesh. The head, the original body and a separate globe can all lie under a large brush. Check the visible mask, hidden regions, strength and radius. A clean gray surface can still have automatic restrictions.

In the demonstrated keymap, Alt+A opens **Auto-Masking** in Sculpt Mode. In Object Mode the same shortcut can deselect objects. Read the mode first. Inspect the checkboxes on opening and again after the change. A light background under the pointer can indicate hover alone. A checked Cavity box on the first opening and an empty one on the second establish a state change.

| What stays put? | Candidate to check | What else matters? |
| --- | --- | --- |
| A raised rim while the groove changes | Cavity protects curvature peaks. | Factor, Blur and the custom curve can change the transition. |
| A groove while the rim changes | Cavity (Inverted) protects valleys. | The two cavity choices are mutually exclusive. Other filters can still combine with either one. |
| An entire adjacent region | Topology, Face Sets or a separate object | Locate the stroke origin, the connection within the radius and the active object. |

The [Blender 3.6 auto-masking controls](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/controls.html) describe both shared and brush-specific settings. Compare equivalent strokes only when the view, footprint and direction match. A later pull with a larger radius after an orbit can improve the outline without isolating the cause. Preserve deliberate restrictions and record which individual setting changed.

## Transfer a sculpt onto a more detailed cage

When a body sculpt has broad muscles but its paws are solid and its mouth is closed, unrestricted projection can pull new toe channels and the mouth lining onto exterior skin. Save the sculpt and an independent copy of the receiving cage before fitting.

1. On the receiver, select only surfaces with a clear counterpart on the sculpt. Check the selection from underneath and through the mesh. Protect the mouth interior, socket walls, formed lid margins and toe webs wherever the source lacks them. Inspect the transition into each protected area.
2. Put Shrinkwrap after Multiresolution, point it at the source and assign the inclusion group. Read the wrap method, snap mode, offset and group inversion. With Nearest Surface Point, look for a jump to a nearby wall. Hide the source for the comparison and inspect the junction behind the ears, the inner eye corners and the feet. Fix a wrong target or selection before smoothing.
3. On the copy, record the cage before applying the wrap. In [Blender 3.6](https://docs.blender.org/manual/en/3.6/modeling/modifiers/generate/multiresolution.html), a deform modifier applied after Multires works on the subdivision levels. Keep Multires available. Compare the cage and each working level separately after applying the wrap.
4. If a ridge vanishes at a coarse sculpt level, return to the finer level in the same view. Smooth a broad transition at low resolution, then treat any remaining narrow line where it is visible. Preserve the lid edge, nostril rim, ear fold and spaces between the toes. Record Sculpt, Viewport and Render independently, particularly across mode changes.

**When the base mesh is the deliverable.** Multires **Apply Base** moves the unsubdivided vertices toward the sculpted form. The dense view may barely change. Compare the original and revised cages with the modifier hidden in the viewport on both copies, then restore it. Recheck the silhouette, mouth fit, eye contact and ear thickness. A clean dense view alone cannot establish how much detail the base retained. Revalidate any existing deformation before accepting a changed rest shape.

## Trace the fitted mesh

A spoken instruction to clear geometry is ambiguous. Check the mode, active mesh and surviving reference in the next image. In the observed workflow, the operator empties a separate plane in Edit Mode. The high-resolution animal remains visible. Never interpret this as permission to delete the reference.

1. **Projection.** Record the snap target, source element, target filters, individual projection, culling and affected transforms. The demonstrated configuration uses Face Project with individual elements, the active reference point and Move, Rotate and Scale enabled. Face Nearest is a separate choice. Observe a vertex from another angle. A point can coincide with the outline in profile and still be floating in depth or attached to the opposite side.
2. **Connectivity.** Extruding a point creates an edge. Extruding a connected row can create a strip. Inspect unfilled boundaries separately. Filling three vertices creates a triangle. Trace what happens to any later loop at that junction. A dark patch over a detailed reference can also be an overlap between surfaces.
3. **Spacing.** Local cuts can split a wide band. Subdivision can preserve the ratio between crowded sides and a sparse center. Check where the new vertices sit before assuming that the higher count solved the problem.
4. **Relaxation.** Identify the working object again before interpreting Sculpt Mode. In the observed sequence Shift with Slide Relax redistributes the patch. The same modifier with a different brush can mean ordinary smoothing. Check which selected vertices are projected back onto the reference after returning to Edit Mode.
5. **Stop at the evidence.** A fitted flank proves a local relationship. It leaves the seam, eyelid loops, texture distortion, hair attachment and bending unverified. Keep those questions open. For a moving subject, intentional density at a fold may be essential. Avoid applying uniform spacing across a facial boundary by default.

See [anatomy](anatomy.md) for landmark priorities, [edge flow](edge-flow.md) for turns, joint spacing and open borders, and [surface continuity](surface.md) for texture and export checks.

## When a torso row folds over the back

Follow one transverse row from the belly to the spine. A side view can hide the uppermost vertices while the middle appears well fitted. Look for a long wedge crossing the back after a move with face projection enabled. Compare the same points from above, including the result after any undo. The wedge is evidence of distortion. A tear requires evidence of separated boundaries.

### What is holding the row against the body?

1. Check when the fit changes. With projection during a move, record the viewing direction and selected elements. With a modifier, follow the target and inspect the result when the artist inserts a new row without dragging it.
2. Read the stack from top to bottom. In a **Mirror → Shrinkwrap** stack the reflected side also enters the wrap. With [Nearest Surface Point](https://docs.blender.org/manual/en/3.6/modeling/modifiers/deform/shrinkwrap.html), **On Surface**, zero offset and no group restriction, each vertex seeks the closest point on the target surface. This can be the wrong anatomical region. At the armpit, follow a row along the chest and check whether it suddenly climbs onto the inner leg. Inspect the spans between the vertices as well. A straight edge between two fitted endpoints can still pass inside a curved chest.
3. Read each [modifier header](https://docs.blender.org/manual/en/3.6/modeling/modifiers/introduction.html) before and after the click. In Blender 3.6 the square shows the result in Edit Mode. The triangle places the editable cage at modified positions. The operation still changes the underlying data. If the square is already blue when the triangle changes, record a cage change. A visible fit alone cannot establish that the modifier was applied.
4. Check the monitor for viewport evaluation and the camera for rendering. Collapsing the panel only hides its settings. With the pointer over a modifier, Shift+D can insert a copy immediately below it. Read the order on screen, as repeated copies can put higher suffixes above lower ones. Record which entries actually contribute to each view. A column of dark monitors and blue cameras warrants a render configuration check. It gives no reason to prescribe that many copies.

### Why keep several copies of Shrinkwrap?

A live wrap can show a close fit even as repeated edits move the underlying vertices away from their intended surface. Near a narrow fold, the nearest target may change from the abdomen to the inner thigh. Compare the base cage and the projected result from underneath. Check for an abrupt change of destination along a single row.

One workflow keeps extra copies for later rounds of fitting. Trace the following events individually.

| Event | Evidence to retain |
| --- | --- |
| Cage display changes | The triangle turns off while the Edit Mode square and monitor stay lit. Compare the editable points against the displayed result. The stack still contains the modifier. |
| The current projection is applied | In Object Mode, read the header name, the **Apply** choice and the status line. Check that this header disappears and record which modifiers remain above it. |
| A fresh projection begins | A previously dark monitor on the next copy lights up. Read the actual name and confirm the target and settings when visible. Other copies can still be enabled for rendering. |
| A stroke or cut is undone | Check the stack again. A long fan crossing between legs can appear for a fraction of a second and vanish before a much shorter cut follows. Trace the retained path from both sides. |

**Keep the order warning.** The [Blender 3.6 modifier guide](https://docs.blender.org/manual/en/3.6/modeling/modifiers/introduction.html) explains that applying a lower modifier evaluates it as if it were first. With Mirror above Shrinkwrap, the live result can project both halves independently. Applying that wrap to the base leaves Mirror reflecting the edited half. An asymmetric target can therefore change the opposite side. Compare both sides and the seam before the next wrap can conceal any difference. A status warning identifies a risk. It does not establish visible damage.

Treat this as one artist's method of updating the base positions. A recorded sequence gives no universal interval for applying modifiers. If only a few cells collapse during relaxation, also check for [holes in the flank](edge-flow.md#when-a-small-part-of-the-flank-caves-in).

### When one point on the thigh resists relaxation

Locate the sharp turn beside the tail, then follow the same two rows through the stroke. A useful comparison is how far the corner moves relative to its immediate neighbors. Keep the rear of the thigh separate from the crease at the front. The same symptom can appear at both sites.

| Proposed cause | What would distinguish it? | Evidence from a recorded repair |
| --- | --- | --- |
| An unintended connection | Isolate the mesh and follow the suspect spans to both ends. Check whether each has adjacent faces. | Two long spans disappear after Delete → Edges. On returning to the sculpt, the next stroke still leaves a sharp corner. |
| An irregular face | Follow its corners through deletion and reconstruction. Check what the artist undoes. | An initial edge deletion is undone. The next menu ends on Faces. Vertex selection and F follow. The next stroke still leaves the problem. |
| A large displacement between the cage and the projected result | Compare the same turn before Apply, after Apply with the next copy disabled, and after the next copy becomes visible. | The rows redistribute during a stroke while the next wrap is still disabled. More strokes follow with the next wrap enabled. The instructor also reports improvement after a similar sequence at the front. |

Keep the operations in screen order, even if the explanation arrives later. In this example the recorded sequence supports checking projection when local repairs leave the symptom unchanged. The artist changed the mesh, repeated the strokes and refreshed the projection before the final view. The footage does not isolate a single cause or demonstrate the result during a stride.

### When smoothing exposes a split

For an unobstructed view of the new rows over a solid reference, check the working object's [Viewport Display](https://docs.blender.org/manual/en/3.6/scene_layout/object/properties/display.html). **Display As → Wire** can leave the reference solid. The separate **Wireframe** checkbox overlays edges on the object's solid display. Confirm the active object and mode again when the cursor leaves Properties.

With [Slide Relax](https://docs.blender.org/manual/en/3.6/sculpt_paint/sculpting/tools/slide_relax.html) active, Shift during the stroke redistributes existing geometry. Identify both ends of a wide interval before comparing the result. If it still spans an entire fold, look for new rows in Edit Mode. One operation can add two transverse cuts. A single longitudinal cut beside the mirror plane can also display two paths. Check the direction, the preview count on the authored half and the rows that remain after confirmation.

If the breast appears to split, locate the top of the arch between the legs. Follow the same points through the stroke, any undo and the return to Edit Mode. Two short borders that diverge above the arch call for a [mirror seam check](edge-flow.md#count-a-mirrored-breast-junction). A fill followed by undo leaves no lasting connection. A later move can make both borders appear as one line. Check the plane, merge tolerance, base positions and joined result before calling it welded. Report whether a comparable second stroke survives the undo history.
