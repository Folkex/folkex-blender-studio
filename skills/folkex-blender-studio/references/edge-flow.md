# Edge flow and deformation

Start with an action the character must perform. Which two surfaces meet? Which part stretches? Which landmark should stay in place? Use the supplied footage and files. Leave motions absent from the material unverified during a study.

## Locate a displaced mesh before adjusting its rig

A translation of every selected vertex in Edit Mode can look like a whole-object move. Track one mesh through three moments with the same selection. Read **Local Median** in the viewport sidebar before and during the move. Compare **Location** in Object Properties at both moments, then inspect the confirmed state. With the object frame fixed, the median can move away from zero while the object origin stays put. A canceled drag may leave no lasting offset. A rotated object can also give different numbers for the local median change and the world-space drag.

For a wing that swings in a wide arc, first check the shoulder landmark relative to the mesh origin and the actual bone pivot. A median changes with selection and vertex density. It cannot locate a joint by itself. Check parent and constraint motion separately before changing a binding.

## Compare the same feature across meshes

Identify each object by name, selection and a distinctive row of edges. A comparison can swap the common head from right to left while replacing its neighbor. Separate the editable cage from any subdivided display. Inspect the same corner of the mouth in each view.

1. **Density.** Can you follow a single row? A solid-looking orange cheek may be a crowded selection. Zoom in before classifying its faces.
2. **Spacing.** Follow intervals from the cheek into the mouth corner. A regular grid can have even intervals and still cut across the closing line.
3. **Direction.** Start at the center of the top lip. Follow a real edge to the corner, around the turn and under the lower lip. Trace the next row outward. Record where the paths separate or terminate. A colored drawing over a wireframe illustrates intent. Confirm each path against the underlying vertices.
4. **Movement.** Identify which of the meshes actually moves. Transferring a successful expression from a different demonstration to the static candidate would overstate the evidence.

Manual and automatically generated meshes need the same review. An all-quad target can simplify editing in a particular pipeline. Review the position and motion of any exception before predicting failure.

## Check the patch between projected vertices

Clip the view across the steepest ridge. Inspect the midpoint of the longest edge and the interior of its adjacent triangles. Add a cut only where the span loses the profile. Verify that the diagonal actually divides the face. See [surface cleanup](surface-fit.md#a-ridge-disappears-during-cleanup) for the loose-edge check.

## Check both margins before the next loop cut

Trace the proposed route across a temporary closure. If a new row leaves the mouth for the cheek, stop at the corner and lay out the corresponding cut on the opposite lip. Inspect the open mouth and the sealed pose before resolving the interior. See [paired cuts and moving attachments](character-and-shot.md#a-feature-slips-during-an-expression) for the temporary midpoint technique and its cleanup.

## Follow the contact line

| Question | Follow in the supplied views | Keep open until shown |
| --- | --- | --- |
| Can the eyelid close over the globe? | Both lid margins through the corners, then the next ring into the cheek | Contact throughout the blink, clipping near the inner corner and the return to rest |
| Can the muzzle open without tearing the corner? | Upper lip, corner, lower lip and the turn into the mouth interior | The jaw opening, the two margins parting and the inside remaining covered |
| Can the corner rise independently? | The path outward from the corner into the cheek and the lower lid | Whether pulling one corner also drags the opposite side, nose or entire jaw |
| Does a nostril keep its shape? | One row rising beside the aperture and turning over the wing, plus the adjacent row toward the cheek | Whether the aperture collapses when the muzzle moves |

Human diagrams can help separate actions. Orbicularis oris helps close and project the lips. Zygomaticus major lifts the corner and depressor anguli oris lowers it. Orbicularis oculi contributes to lid closure. Opening the jaw involves a separate system including suprahyoid muscles. See the [facial muscle table](https://www.ncbi.nlm.nih.gov/books/NBK603755/table/article-156219.table1/) and [jaw opening study](https://pubmed.ncbi.nlm.nih.gov/32223399/). For an animal, locate the equivalent contact and motion in references for that species. Check [eye fit](eyes.md) and [muzzle shape](head-blockout.md) before attributing a crease to the rig.

### Plan a snarl from the cheek to the bridge

1. Compare rest and upper-lip lift in the reference. Mark where the skin bunches beside the nose and which way the crease travels toward the eye. A neat fan radiating from the eye can cross that crease. Sketch an alternative that takes a cheek row up onto the bridge. Check it from above as well as in profile.
2. In Blender, use **Annotate → Placement → Surface** to place the sketch on the sculpt. Fade the marks while laying out the eye, lip and nose boundaries. Hide them to inspect actual edges. Show them again to compare the fold direction.
3. Trace the cheek row into the bridge before filling the space above the lip. If the sketch brings six branches to a planned five-edge junction, try ending one row at a neighboring junction while preserving the lid margin. Count again on the filled cage. A drawn intersection is only a proposal.
4. Review a blink alone, then a lip lift alone and finally both together. Watch for a dragged lid, a pinched bridge and a shifted mouth corner. If the lift alone moves the lid, inspect both the connecting rows and their weights. Keep those tests pending when the only evidence is a static cage.

Track the outer lip contour, lip contact and inner lining separately. When the sculpt ends at the closed lip seam, mark the lining as unfinished. Inspect it from below with the jaw open before approving mouth motion.

### Fit the eyelid before adding cheek density

In Object Mode, isolate the sculpt and the retopology mesh with **Local View** (Numpad /). Exclude the separate eyeball so the socket and lid margin are visible. Make the cage active. Confirm **Edit Mode** in the header before extruding the closed rim inward with **E**, then scaling with **S**. Fit both corners and the lower arc by hand. Look up under the brow and down the bridge before extending the next ring.

For one ordinary extrusion of a closed rim with `n` edges, expect `n` new vertices, `2n` new edges and `n` new quads if nothing merges. For example, 13 selected edges can remain 13 selected edges while totals rise by 13 vertices, 26 edges and 13 faces. If the totals jump twice, check for a duplicate ring before smoothing. Restore the globe to check contact and clearance.

Compare the width of adjacent gaps on the surface. Two evenly spaced cuts across a wide gap make three intervals. One cut across a narrower gap makes two. Those choices match spacing only when the original widths are close to 3:2. Follow the cut to its far end to check the lid and lip margins.

Record the active sculpt brush, any Shift strokes and the projection stack separately. If Blender warns that an applied modifier was below another one, compare the editable cage with the saved pre-apply copy before attributing a change to the brush. See [projection order](sculpting.md#why-keep-several-copies-of-shrinkwrap).

### Reopen the mouth corner review after smoothing

At head scale the lip line can look clean while the last two rows bunch just above the corner. Zoom in until the edges can be followed through the turn. Compare the spacing along each lip, the distance between rows and the shape of the crease from below.

If the corner itself is misplaced, reposition it locally with **Grab**. If its position is sound but the rows bunch up, try **Slide Relax** on the neighboring strip. Limit **Smooth** to unwanted bumps. Compare against the saved lip contour after each change. Stop if the contact line opens, the crease flattens or the lower corner drifts. Recheck at head scale and in an open-jaw pose when available.

### Turn the lip margin into the mouth

When the sculpt stops at the seam, save its silhouette in front, side and underside views. Grow the lip lining from the muzzle border so that the skin turns continuously into the mouth. Plan space for the gums, teeth and tongue as separate meshes. Keep the jaw centerline, the two corners and the future throat opening visible as landmarks.

1. In Edit Mode trace the margin from one center endpoint around the corner to the other. A mirrored opening can look closed while its editable half is an open path. For example, extruding 57 points along 56 edges adds 57 vertices, 113 edges and 56 quads. Compare the totals before and after the move and inspect the two endpoints at the mirror plane.
2. Move the first row just inside the rim. Check the turn in wireframe from below and in solid view from inside. Split the next step into a side run and a front arc. Draw the side run toward the center, leaving the front free to follow the curve of the muzzle. Check the upper and lower rows for crossings.
3. Fit the roof and floor separately. Mark which endpoints already have partners. Eight selected points on an arc span seven edges. If each point needs a new partner across the gap, eight cuts on the opposing strip create nine intervals there. Trace through the corner before cutting. Across 41 quads those cuts add 328 faces, of which only 287 lie between the new rows.
4. Isolate the lower lining with **Shift H** and count again. The upper cuts may have continued into the floor. Use **Alt H** to locate the rear wall before changing it. On a working copy, remove only the faces needed for the future passage. Isolate the floor again and **Dissolve Edges** on redundant runs to preserve the surface. Confirm the result in the last-operation panel and inspect the outline for holes.

Connect corresponding vertices and inspect both front patches from inside. Keep the intended rear opening separate in the boundary check. A filled front and a clean lip profile still leave the depth and flexibility of the mouth untested.

### Make room behind the lips

Lift an inner roof region and lower a floor region in profile. Leave the visible lip seam in place. Inspect from behind and remove any temporary caps across the planned passage on the working copy. Isolate the lining before adding rows to round the walls. Reveal the head often and look for the roof breaking through the bridge or the floor bulging through the chin.

Extend the rear border toward the throat in side wireframe. For an open path of 35 vertices, one extension adds 34 faces. Six intermediate cuts across that strip add 210 vertices and 204 faces. Check along the passage for a pinched centerline and compare the result with the jaw profile before deciding where more rows are useful.

For access to one lip, hide a continuous dividing row in vertex mode with **H**, hover over the intended side and use **Select Linked**. Inspect the highlight before **Shift H**. The lower lip can remain connected to the neck and most of the body. Hiding a row creates a temporary selection boundary. It leaves the underlying mesh connected.

### Diagnose a brush stroke on a thin jaw

| Symptom | Check on a saved working copy |
| --- | --- |
| A ridge on the floor resists Smooth | Check normals, visibility and masks. If recalculating changes little, inspect **Cavity** in Sculpt Mode auto-masking. Record the original state and change one setting at a time. Try a weak stroke after disabling an unwanted mask. An earlier high strength can suddenly erase the fold. |
| The chin changes when smoothing the floor | Compare the underside before and after a short stroke. Enable **Front Faces Only** in the active brush settings and repeat from the same view. Two nearby walls may both face the brush. Isolate or mask the exterior if it still moves. Recheck the setting when changing brushes. |
| Moving one lip drags the other | Compare a small **Grab** pull with **Topology** auto-masking off and on, undoing between trials. Test near the middle and again near the connected corner. If the opposite side moves, narrow the radius or protect that side explicitly. A checked box alone cannot establish independent lip motion. |

### Shape the lower lip in two passes

Read the thickness at the tip and the outward roll at the side separately from the color boundary. Add volume sparingly at the front with **Inflate**. For the side, lift a narrow band and use **Trackball** rotation with a small connected proportional radius to turn the inside outward. Compare the roll from above and nearly parallel to the jaw.

If the inner ridge still lacks volume, select a narrow patch inside the rim. In a continuous patch of 60 quads with 139 distinct edges, the perimeter has 38 edges. Extruding the region once should add 38 wall faces. Check that the outer margin still lies outside this shelf. Redirect the end rows so the ridge tapers into the lining without a square step. Restore the upper lip and recheck the contact line before refining the corner.

### Check the rolled edge after fitting both lips

Compare the spacing across the outside, crest and inside of the roll. When the inner rows crowd against a wide outer band, try **Slide Relax** on a short section. If the spacing barely improves or the tip loses its turn, undo the stroke. Move short runs in Edit Mode with a small proportional radius, checking from beneath the chin and from inside. Preserve the two margins and the channel between them.

Check the upper lip separately. Preview the support row, then read the confirmed count. One cut along 42 quads adds 43 vertices and 42 faces if the run is open. Reveal both lips and look lengthwise into the corner. A shelf that disappears in profile can still make a sharp step inside. Adjust individual points before adding density. A single cut intended for a corner can travel along both lips.

Use an open-mouth reference for the exposed inner roll and a matching resting pose for lip contact. Check the groove below the nose independently. Follow the proposed row around the nostril wing before cutting, then look from below for a flattened curl or a dragged lip. Save the jaw-opening and expression checks for a moving model.

### Fill a recessed opening without covering its visible rim

Identify the **back** of the recess in section or from inside. Keep the visible nostril curl or eyelid margin clear. Count one simple closed boundary. For a patch made entirely of quads, four times the face count equals twice the interior edge count plus the boundary edge count. This requires an even boundary.

If an inner socket has 49 edges, trace a candidate cut from that boundary to its other end. A cut that hits the same boundary twice leaves the count odd. One cut across 23 quads can add 24 vertices to the cage but just one at the socket, bringing its rim to 50. Check the far end at the bridge and the lid spacing, then reselect and recount the rim.

For a rectangular **Grid Fill** layout with perimeter `P` and Span `s`, the other dimension is `P / 2 − s`. Compare alternatives on the same boundary.

| Boundary | Span | Grid | Faces | Selected vertices including the rim |
| --- | --- | --- | --- | --- |
| 28 | 11 | 11 × 3 | 33 | 48 |
| 50 | 7 | 7 × 18 | 126 | 152 |
| 50 | 8 | 8 × 17 | 136 | 162 |
| 50 | 9 | 9 × 16 | 144 | 170 |

Changing Span revises a single fill. Compare corner placement, stretched quads and depth before accepting it. Use Offset to turn the layout around the rim. Smooth the back gently, then restore the globe to check clearance where applicable. Closing a socket cannot establish a working blink or confirm a seal elsewhere in the mesh.

### Use the mouth lining as a fitting guide

1. Select the inner return in Edit Mode. Temporarily isolate it and check the lip corner from inside and outside. Restore visibility and check that the same faces are selected. In Sculpt Mode use **Face Sets → Face Set from Edit Mode Selection**. Enable the Face Sets overlay and look through the lip slit. If color spills onto the cheek, fix the selection before shaping the roof.
2. Isolate the set under the pointer in Sculpt Mode. Check along the muzzle and across its width. A profile can hide a pinched passage. Reveal the head again and check the outside. A Face Set still belongs to the original mesh.
3. To keep the guide visible while editing a different object, assign the lining vertices to a group and choose it in a temporary **Mask** modifier on the body. With the viewport in Solid, set only the body to **Viewport Display → Display As → Wire**. If the insert vanishes in solid view, check which object is opaque. If the whole animal disappears later, inspect the modifier and group before assuming geometry was lost. Restore the original display and modifier state after fitting.

### Plan the gum arches around the bite

Fit a narrow mirrored strip to the roof. Compare the tip in plan, the slope in profile and the width end-on. For a lower starting shape, duplicate the strip in Edit Mode and reflect it vertically (**Shift D**, confirm, then **S Z -1** if Z is vertical). Check face orientation after reflection. Adjust the lower curve independently. If the design calls for a rear connection, join only those ends and check that the opening between the arches survives.

Leave a lateral space beside the incisor shelf for the canine. Place the cheek teeth before committing to individual gum contours. **A correct total can conceal an inverted bite layout.** For a typical adult wolf, each side has three incisors, one canine and four premolars on each arch, plus two molars above and three below. Doubling gives 20 upper and 22 lower. Check the [Canis dental formula](https://www.utep.edu/leb/keys/dentform.htm) against the intended species and age. A fantasy design may have its own approved count.

### Check a copied row before shaping individual teeth

1. **Selection.** Clear the selection and select one linked island with **L** under the pointer. Zoom out far enough to see both jaws. Compare selected and total counts on the editable cage before and after **Shift D**. For example, a tooth with 42 vertices, 80 edges and 40 faces should add exactly those amounts. A gain of 164 vertices, 320 edges and 160 faces suggests another island came along. Undo the duplication and check the opposite arch.
2. **Transform.** For a group reflection use **Median Point** and the axis perpendicular to the bite plane. Verify the axis in the transform header. With Individual Origins, separate teeth can turn in place and retain an unwanted height pattern. For a single opposing canine, rotating a duplicate may give the desired direction without reflecting it.
3. **Orientation.** Inspect Face Orientation after a negative scale. For closed tooth islands recalculate outside with **Shift N** and check again. This cannot fix a misplaced row. In profile check how far the lower incisors tuck behind the upper ones. From above, check the outer offset of the upper cheek teeth against available gum width.
4. **Contact.** Compare the cage and a level-one subdivision preview. Look along the gum from the rear. A gap under a root can be invisible from the side. Adjust the seat or the tooth and check again from inside the mouth. Preserve a separate valley between adjacent crowns. Recount the last small lower molar on each side. A rest pose leaves clearance during jaw motion untested.

### Join cusps without joining neighboring teeth

Shape a compound crown from two or three tapered pieces. Keep the highest point and the low points between cusps adjustable independently. Remove only the facing patches at their bases. Isolate the pieces to see both open rims and pair the corresponding vertices in order. With **M → At Last**, select the point to retain last. Repeat with **Shift R** on the next pair only if that merge is still the last repeatable operation.

For two matching open rims of eight edges each, a direct weld of eight pairs removes eight vertices and eight edges while preserving the face count. Measure from the open-rim state. A falling face count during this weld warrants inspecting the cusp valleys for collapsed faces. Check the underside for internal walls and trace a linked selection from one cusp to the other. It should stop before the next tooth. If reducing a three-cusp form to two, fill the new opening and use **J** to divide a filled face between nonadjacent vertices.

### Fit the gum to the root

Keep the tooth silhouettes visible. Hide the opposing gum temporarily if it blocks the inside view. On the editable gum, bracket each base with a row on either side along the arch. Give a compound crown one seat if its cusps share a base.

1. Select a connected patch under the base. Try **Inset Faces** with Individual off and Depth zero to create a border. Set the width by the available gap to the neighboring seat. For an interior patch without merges, a 2 × 2 block of quads has eight perimeter edges and gains eight faces. A 2 × 3 block gains ten. Check from the side before adding height.
2. Shape a slight rise over the root and a dip between neighboring teeth. Look along the row from inside for a floating base or a buried crown. If the spacing changes abruptly, follow the new cut around the arch. Use the relax action of **Slide Relax** on both sides, then check the rim in profile.
3. If the central incisors appear to share a seat, compare the editable half with the mirrored result. The same base face count can yield two different contours. Check the active object first. Inspect Mirror **Merge** for a weld across a narrow clearance and **Clipping** for points constrained at the plane. Test one change at a time on a copy and record the original settings. If only a sculpt stroke stalls, check **Mesh Boundary** auto-masking. Adjust the actual border in Edit Mode if needed.

### Shape transverse ridges on a visible palate

Where supported by the design, choose short transverse runs across the roof. Vary length with arch width and fade the height toward the back. Bevel the edges with two segments to leave a center row in each strip. Inspect both ends for tiny triangles and five-sided faces. Merge only the redundant points at a termination and dissolve a leftover divider if that restores a clean patch. Keep any five-edge pole away from the moving mouth corner.

Move the intermediate rows toward the cavity and inspect the result at a low angle. Keep the longitudinal center adjustable separately. A proportional radius that fits the back can move the entire narrow front. Check the incisor shelf before accepting a change to the center.

### Verify a mirrored center join

Preserve an editable copy with live symmetry. Confirm the mirror plane from the object or its Mirror Object. For a global X mirror through the world origin, place the 3D cursor at that origin, choose it as pivot and disable proportional editing. Select only the intended center chains of both arches in Edit Mode. **S X 0** aligns them. For a rotated or offset plane, align the pivot and transform orientation to that plane first. Restore the previous controls afterward.

Inspect the evaluated join with smooth shading and one level of subdivision. If the workflow requires applying Mirror, use the copy and verify the selection on both sides before welding. Start with a tolerance that includes the measured pair gaps and excludes the nearest unrelated points. If there is no such tolerance, isolate smaller groups. Disable temporary Auto Merge after the operation.

For two coincident copies of a closed border with 238 points each, expect 476 selected vertices to become 238, with 238 fewer edges and the same face count. Losing 15 faces means adjacent geometry collapsed. Undo and reduce the tolerance. Unchanged counts can mean the borders are still separate. Confirm one connected row with two faces per interior edge before smoothing any residual shading line.

Fit the solid insert inside a wire view of the head. After broad changes, isolate teeth and gums together to recheck the seats. Restore the head, inspect the roof and floor through the throat and check the closed muzzle from below for protrusions. Repeat with the jaw opening on a rigged model before approving motion.

### Fit the tongue between the arches

Block the tongue separately in the available cavity. In profile mark the rear attachment, the bend as it leaves the floor and the free tip. In plan, confirm that both tooth rows have clearance. For a canine tongue with a central groove, shape two soft shoulders that taper toward the sides. Keep more depth near the root and thin the tip. Inspect end-on so that a shallow groove does not become a split.

Give the underside attachment enough rows to turn into the floor without pulling the tip down. After smoothing, inspect the underside and the silhouette again. Restore the gums, teeth and muzzle. Compare the root against the floor and the free tip against the incisors in both the closed position and a [jaw-opening check](rigging.md#diagnose-a-mouth-that-looks-right-only-when-closed).

### Trace a stepped upper eyelid

Follow the lash margin and the fold above it as separate curves. Inspect the outer corner from the front and along the rim with the globe visible. If the fold cuts diagonally across successive rows, extra subdivisions can make the steps smaller while leaving their direction unchanged. Before topology lock, guide a row around the bend and compare the open and closed lid. On a bound mesh, preserve vertex order and flag a required topology revision for the rig owner. Inspect the upper arc again after transferring sculpt detail.

### Check a planned opening behind the tongue

Identify the boundary in a wire view through the head. Keep a designated throat connection open until the interior design is settled. If a closed lining is required, extend the border behind the visible cavity first. Check clearance behind the tongue at the intended jaw opening. Try Grid Fill on a copy and adjust its span and offset to avoid twisted corners. A rectangular patch of 21 by 15 quads has 72 boundary edges, 315 faces and 352 vertices including the rim. Use the counts to check the selected patch, then inspect the actual depth and winding from inside.

Reveal the entire object and clear the selection before each check. Non-Manifold can identify the open rim when boundary detection is enabled. Loose Geometry checks for disconnected elements according to the selection mode. A clean selection in either test leaves possible collisions, self-intersections and unwanted closed shells to inspect separately.

### Repair a stretched nostril wing

An inward extrusion around a curled opening can crowd the tip of the wing while stretching the faces below it. In a low oblique view, trace the outer contour around the notch and the inner wall back towards the floor. Check the profile to see whether one row cuts across the recess.

1. Save a copy before reopening the patch. Identify the last usable boundary. Deleting vertices removes adjacent faces too, so inspect the full affected area before confirming. In one repair a selection of 48 faces cost 72 faces when its vertices were removed.
2. Establish the rim that holds the silhouette. Where the wing hooks inward, try extending a short open chain from the cavity toward the outside. Stop and trace the lower row all the way back to the upper wall. A good outer curve can still hide a dead end inside.
3. Mark matching endpoints and count the **intervals** along each open side. If the counts differ, redirect the excess rows locally. A three-edge and a five-edge junction can turn a strip. Verify the actual valences and the complete path before accepting the join. Equal counts alone cannot guarantee that a strip is untwisted.
4. Add support only once the interior path works. Check the cut preview. For a closed 28-edge run, two uninterrupted cuts would add 56 vertices and 56 faces. Compare the editable totals before and after, counting a live mirror only once.
5. Inspect the opening from below and from the side after smoothing. The wing should retain its curl and the cavity its depth. Compare both sides in a lip lift if available. Record any unseen end of the cavity separately.

## Count edges at a turn

At an **interior vertex** of a quad patch, count every incident edge, including unselected edges. Four is regular. Three and five are often called an N-pole and an E-pole respectively. Three orange branches and two dark branches still give five. Three edges meeting at a point can be surrounded entirely by quads. Count the sides of each individual face separately. A patch with a six-sided outer outline need not contain a six-sided face.

Trace the strip entering the turn, its exit and the next strip on either side. A bend in a row can concentrate extra edges on one side while another row terminates nearby. Record each junction independently. Look for a dent on the smooth surface at the same point and check whether the dent deepens in motion. A pole alone neither proves a defect nor holds an area still.

Distinguish the yellow preview from the confirmed cut count and the final surface. A row may turn twice, gain several cuts to illustrate its route and then lose those cuts through **Dissolve Edges**. Check the last operation, including Dissolve Vertices and Face Split, and count the surviving faces at both turns. Deleting faces can leave an opening. Dissolving interior edges can merge faces and change their side count. See [Blender's deletion and dissolve options](https://docs.blender.org/manual/en/5.4/modeling/meshes/editing/mesh/delete.html).

## Read a quadruped layout before the faces exist

Distinguish three stages. A **drawing** proposes directions. A **wire junction** establishes actual edges meeting at a vertex. A **filled patch** reveals face shapes, spacing and continuity. A five-spoke star can exist before any surrounding faces. Wait for all the spokes before classifying it, especially if the spoken label changes.

1. Identify the high shoulder and hip junctions in profile and from above. Locate a lower junction on the flank near the abdominal tuck. Describe its visible position relative to the thigh and ribs. These three are planning landmarks for one body type. Allow additional turns to emerge where the rows meet.
2. Follow a diagonal from the neck across the shoulder to the elbow. Look for a change to longitudinal paths down the forearm. Across the barrel, track the rows running back from the shoulder and the lowest one following the belly. At the hip distinguish the arc toward the tail root from the downward paths over the thigh and the diagonal toward the hock.
3. Check the drawing layer and placement separately. In Blender 3.6 a layer called Note can be visible while Placement still reads 3D Cursor. With Surface selected, inspect the oblique view anyway. A stroke near the outline of one thigh can appear on the farther leg. Follow both ends through an orbit before treating it as a continuous route.
4. When the drawing layer is hidden, inventory the remaining vertices. Follow one new edge from the shoulder around the breast. A crossing that vanished with the drawing has no demonstrated mesh connection. Use the [surface fitting checks](sculpting.md) for projection and depth.
5. Read the [Mirror modifier](https://docs.blender.org/manual/en/3.6/modeling/modifiers/generate/mirror.html) on the working mesh. An empty Mirror Object field means its own origin and local axes define the plane. With X selected, check where local X is zero. Merge joins corresponding points within tolerance. Clipping restricts crossing during edits. A point already beyond the plane outside tolerance can remain there. Neither option confines the entire mesh to positive world X.

## Follow the shoulder into the chest

Track the **high shoulder junction**, **fold behind the foreleg** and **inside of the breast** separately. They can overlap in profile. Start on the side, follow the rear edge of the upper limb toward the elbow, then use the view between the forelegs to follow the strip around to the breast. A short V seen head-on may be the end of two paths with no faces between them yet.

### Which points became connected?

If the artist duplicates a five-spoke junction, locate the original after the copy moves. Count the center and each neighbor on the copy. Follow the ends of its branches as the artist reshapes them to fit the crease behind the leg. The center can remain distinct from both the elbow and the top of the shoulder. Two close endpoints can still belong to disconnected chains.

| Visible event | Inspect next |
| --- | --- |
| Two separate endpoints selected, then F | Trace the new connecting edge. Rotate through the fold. A segment can disappear behind the sculpt while its endpoints remain visible. |
| Subdivide on a long connector | Record the new point and the exact portion selected for a second split. Splitting one half again and moving its midpoint can put more support at one end. |
| M on nearly coincident endpoints | Watch the menu to closure. [At First](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/mesh/merge.html) retains the first selected position when the selection order is available. At Center can shift both endpoints off a curved reference. Confirm the surviving position and trace the incident edges. |
| F on four corners, then on a boundary edge | Check both side paths. If each leads to the next corner, a new cross edge can complete a cell. In a successful extension the selection advances to that cross edge. Follow an undo and repeat if present. A large face crossing the crease is a reason to recount the selected corners. |
| Ctrl+R over the curved strip | Follow the yellow path around the elbow, read the cut count and inspect the retained rows after the overlay clears. An extra G or slide can move points away from their initial positions. A preview of many cuts can leave no extra rows at all. |

The [3.6 face creation guide](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/vertex/make_face_edge.html) describes context-sensitive fills. The [current manual](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/vertex/make_face_edge.html) describes boundary extension from a single vertex or edge. A recording of F alone cannot identify [the F2 add-on](https://docs.blender.org/manual/en/3.6/addons/mesh/f2.html). Confirm an add-on from the enabled list or an explicit dependency before attributing a result to it.

### Is the dark patch reversed?

1. Locate the patch relative to a stable edge. Check whether the smooth reference and the new cage are visible together. Gray islands at intersections can come from either surface. Keep the affected mesh unidentified if the recording never isolates it.
2. Follow the actual selection and operation history. An initial Shift+N can be undone. Look for the subsequent **Recalculate Normals** result and compare the same faces with selection tint accounted for. [Recalculation](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/mesh/normals.html) uses adjoining faces at an angle. A flat isolated grid gives it no meaningful outside.
3. In the Blender 3.6 [Face Orientation overlay](https://docs.blender.org/manual/en/3.6/editors/3dview/display/overlays.html), blue is front-facing to the viewer and red is back-facing. A red island viewed from outside among blue neighbors warrants investigation. A whole view that turns red as the camera passes inside and returns to blue on exit is consistent with an outward-facing shell.
4. A check made only after the operation establishes the visible result. It leaves the original cause, coverage of hidden faces, seam welding and elbow deformation open.

## Count a mirrored breast junction

Check the inner foreleg and the center of the chest separately. Each can look like the end of a V in a frontal view.

1. **Inside the foreleg**, look between the legs and count intervals on the two open borders. Three matching vertices per side give two spans per side, enough for two adjacent quads if the ends correspond. If two endpoints still have no matching row, follow the neighboring strip around the fold. A three-edge interior junction can turn that strip down the leg. Trace the three directions again after any undos. A missing edge behind the sculpt can give the same apparent count.
2. **On the breast**, find the top of the V and identify the actual mirror plane. For a single half mirrored across one plane with a welded seam, count the distinct edges from that point along the plane as *s* and those leaving the plane on the authored half as *b*. Assuming no overlaps or additional cuts, the predicted count at the joined vertex is **s + 2b**. Each branch leaving the plane has a partner. Edges along the seam count once.
3. **Check the proposed connection.** With two seam edges and one side branch the count is four. A second side branch from the same point raises it to six. This depends on the seam continuing through the point. At a seam end, one seam edge and two side branches would give five.
4. **Follow the alternative route.** If the goal is a five-edge turn beside the seam, inspect the row parallel to the centerline. A diagonal can start one vertex out, then turn back toward the seam. Look for two transverse edges, one up and two descending at that offset junction. Its reflected partner is a separate vertex. Recount at the center, then check the underside to see which cells actually close.

Label the seam count as a prediction until the joined geometry can be inspected. A mirrored silhouette alone leaves welding and deformation unverified.

## Trace the hind leg into the abdomen

Distinguish **the crest beside the tail**, **the outside of the thigh**, **the inside of the thigh** and **the fold toward the abdomen**. A useful way to review this junction is to follow it in the order it becomes constrained.

| View | Follow one path | Check before accepting the route |
| --- | --- | --- |
| Side | From the high five-edge junction, follow the band across the hip and a branch down the front of the thigh toward the stifle. | The change from transverse to descending rows is a layout choice for this shape. A strip ending high on the thigh leaves the lower limb unresolved. |
| Rear | Find the shallow V below the tail. Trace its outer end around the thigh. Where the top, back and side meet, look for a three-edge turn. | Shift to a three-quarter view to separate the two legs. One row can be hidden by the nearer thigh. A visible corner with three lines still needs a check for faces on every side. |
| Above | Match the back of the trunk to the upper hip. Follow the first long connector, then the neighboring cells toward the side. | The strip can be closed over the back while a wide opening remains underneath. Check where the last complete transverse row ends. |
| Below | Find the chain following the shadow of the groin fold. Locate the belly boundary separately. | Follow both arms of a new branch. One can continue down the thigh while the other runs along the abdomen. Count the edges at both ends of the proposed connection. |

### When two borders almost match

Start from a shared landmark and count the intervals on each side. If the next cross edge would skip a point, identify the first mismatch. Look for an intermediate cut across the shorter sequence before concluding the missing connection is a simple fill. Track which operation survives. An artist may remove an edge, insert a row, try J, undo it and then use F. Only the retained crossing belongs in the route description.

Check the destination of a diagonal as carefully as its origin. A fifth edge can turn the flow toward the belly and also force another five-edge junction at the far end. If the artist removes the bridge, record the open region and follow the next independent boundary. Do not promote a discarded layout to a general rule against nearby poles.

When more longitudinal rows arrive from the abdomen than can continue into the short rear strip, inspect the center from below. Watch for successive angular turns nested around a short central link. Trace one row through each turn and count the remaining side intervals. These turns can account for the extra rows while the outer fold is still being reconsidered. A plausible static route leaves the stride, volume and clearance between the legs untested.

### Did the turn move to another vertex?

Anchor the comparison to the last straight row above the groin and the lowest row inside the fold. Follow the branch that runs between them. Moving a vertex can shift the bend in space while leaving its neighbors unchanged. A different vertex taking over the five-edge turn requires a change in connectivity.

1. **Before separation**, count the edges at the old junction and the intended destination. Mark which branch goes up the flank and which goes under the abdomen. Retain a view from between the thighs if the outer surface hides part of the route.
2. **During separation**, check for [Rip Vertices](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/vertex/rip_vertices.html) with V. One endpoint can stay attached to the upper row while the other retains the lower branches. Follow both before recording a new path. A selected face or unsuitable boundary can prevent the rip. After [Merge → At Last](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/mesh/merge.html), identify the last selected position and the edges now arriving there.
3. **At the crossing**, distinguish two cases. For points on an existing patch, [Connect Vertex Path](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/vertex/connect_vertex_path.html) with J can split connected faces along the path. For an empty cell, look for the boundary selection and a fill with F. J can also join isolated points. A connection error establishes only that the attempt failed. Compare the frame just before the error with the result after any hide and undo. A diagonal that was already there can survive a failed attempt to add its neighbor.
4. **After reconnection**, trace both ends of the retained diagonal. If the former junction now has four edges and a different one has five, identify the transferred branch. If both still have five, record two turns. If a cell remains open, describe the unfinished border and defer classification as an interior pole.

### When a small part of the flank caves in

Before blaming a pole or a brush, look for an unfilled cell beneath the stroke. In [Local View](https://docs.blender.org/manual/en/3.6/editors/3dview/navigate/local_view.html) the artist can isolate the cage from the sculpt with Numpad /. Inspect the selected surface in Edit Mode. An untinted diamond surrounded by tinted faces is a candidate. Follow its four corners through an orbit. In a see-through view the far wall and the mirrored side can each contribute another apparent gap.

Check each fill separately. Follow the selected boundary, the appearance of a face, the renewed selection and the next stroke across the same landmark. Preserve intentional openings at unfinished limb ends. A better-looking stroke supports a local repair. It leaves the [full boundary check](#interpret-a-non-manifold-selection) and motion test open.

### Does the rim continue around the thigh?

Trace the last complete row from the back of the thigh toward the sloping grid on the inside. A short quad can look detached where the reference surface hides the next edge. After the corner is joined, follow the selection around the opening in three views. Start between the legs, turn to the side and check from behind. Use the same crease to tell the two thighs apart.

Look for a return to the start around **one** limb. A highlight that continues onto the belly or crosses between the legs deserves a closer look at the most recent join. A rim can form a closed loop while the leg below is still open. Check for remaining gaps one row above it separately. Compare the spacing at the hip after each later cut. A transverse row can subdivide a wide span beside the turn, while a longitudinal row changes the spacing across the back.

## Check the numbers at an open strip

Use this when the smooth reference hides wires, the view shows both mirrored legs or the instructor says one vertex is missing. In Edit Mode, read **Statistics** under [Viewport Overlays](https://docs.blender.org/manual/en/3.6/editors/3dview/display/overlays.html). Record the object, mode, selection and totals before and after each operation. The first number gives the selection, the second the total. Compare like with like. A mode switch or a change of objects can invalidate a subtraction.

### Match the inside of the thigh to the outside

1. Follow the **outer** border in profile. After an extrusion, its rear end can sit lower than its front. From underneath, locate the **inner** border independently. Mark the front and rear ends of each run before pairing the points. Equal counts can still give a twisted strip if the endpoints are reversed.
2. Check each selection in isolation. A single open chain of eight vertices spans seven edges. Seven vertices span six. The shorter side needs one more interval for a direct one-to-one strip. A closed ring of eight vertices already has eight intervals. Branches, stray selected points and overlapping endpoints need separate inspection.
3. Follow the yellow [Loop Cut and Slide](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/edge/loopcut_slide.html) preview to its far end. One extra point on the short border can require a row crossing several neighboring faces. Check the final count on the border separately from the number of selected points along the new cut.
4. Watch the first cell form, then trace the advancing edge to the last pair. Compare the new totals before the next fill. If the artist continues around the corner, a separate face can appear without another edge.

### Predict the change in totals

For a single ordinary cut across an open strip of **k** distinct quads, the path splits **k + 1** different edges and connects the new points with **k** segments. Each split adds one edge to the total. This predicts **k + 1 vertices, 2k + 1 edges and k faces added**. A cut returning to its starting point has no extra endpoint. Check the assumptions before applying the count to a pole, another cut, a weld or an undo.

| Operation | Added vertices | Added edges | Added faces | What to verify |
| --- | ---: | ---: | ---: | --- |
| One open cut across ten quads | 11 | 21 | 10 | Only one of the eleven new points needs to land on the short border. |
| Join two separate eight-point chains with no cross edges yet | 0 | 8 | 7 | The first quad needs two cross edges. Each subsequent quad shares one and adds one. Subtract any existing cross edges from the expected increase. |
| Fill a remaining cell whose edges already exist | 0 | 0 | 1 | Identify the cell in the next view. A face count alone cannot identify its shape. |
| One open cut across 62 quads near a mirror plane | 63 | 125 | 62 | One yellow path can become two orange lines beside the seam. Check the editable totals before doubling the count. |

An extra edge with no extra face can be a connector across an opening. Look for the faces that later use it. If the counts disagree, return to the first changed total and check the selection and intervening commands. Matching the arithmetic leaves the position, spacing and deformation of the strip to be judged separately.

### Separate the knee from the tail root

Look at a long outside strip from the side and through the space between the legs. Trace a new transverse row into the bend. If it ends in a tight fan, compare the intervals on either side after the brush pass. A radial pattern at the knee and a stretched patch near the tail can occur on the same leg.

At the tail, follow the narrow ends of the fan through deletion and manual redistribution. Check whether the vertex count drops, or only an edge and its face disappear. Track where the artist actually inserts the next cut. A request for more horizontal rows can precede a vertical cut elsewhere on the leg. A cut introduced in the narrow groove between the legs can continue far along the abdomen. Include the full length in the spacing review.

## Check a closed strip from calf to hock

Start at the last continuous ring above the joint. Confirm it wraps around **one** leg. An equal number of selected points and edges is consistent with a loop, but two disjoint loops can pass the same test. Trace the inside as well as the outside. A wire disappearing under the reference surface can reappear from a different angle.

### Separate the fitting steps

1. Record the snapping magnet, proportional editing control and viewport monitor on the active Shrinkwrap separately. A blue proportional editing icon can remain visible while snapping and live projection are both off. The camera icon describes render visibility.
2. Follow one long extrusion in profile. Compare the new ring with the raised heel at the back and the lower edge of the joint at the front. Check again from behind. The profile can look convincing while the whole ring sits to one side. Look for translation, rotation and scaling before the extra rows appear.
3. Identify the modifier that fits the **end ring**. In one sequence the artist enabled and applied a projection, inserted ten cuts with Smooth at zero, then enabled and applied a second projection to fit the **intermediate rows**. Track the suffix and monitor of the next modifier after each application. See [the projection stack](sculpting.md#why-keep-several-copies-of-shrinkwrap) for the order check when Mirror is above it.
4. Compare the rows on both sides before and after the subsequent brush strokes. Record which rows moved during projection and which changed spacing under the brush. This order describes the observed edit. It does not require applying two modifiers on every limb.

### Explain why ten new rings can show only nine selected bands

Consider a simple rim of **n** edges extruded once to a second rim. Insert **c** complete cuts around the resulting band, with no merges, branches or other edits. Each cut splits **n** lengthwise edges, adds **n** edges around the leg and divides **n** quads. Count the editable side once when Mirror shows a second leg.

| Measurement | Vertices | Edges | Faces |
| --- | ---: | ---: | ---: |
| Added by one extrusion | n | 2n | n |
| Added by c cuts | nc | 2nc | nc |
| Selected when only the new rings are selected in vertex mode, c ≥ 1 | nc | n(2c − 1) | n(c − 1) |

For example, a 23-edge rim increased the totals from **1,661 / 3,242 / 1,580** to **1,684 / 3,288 / 1,603** on extrusion. Ten cuts raised them to **1,914 / 3,748 / 1,833**. The selection read **230 / 437 / 207**. There are 230 edges around the new rings and 207 joining adjacent new rings. The two original rims remain unselected. Each touches a band of 23 faces, so the finished strip contains **207 + 46 = 253 faces**. The selection is consistent with all ten cuts. Choose the density for the actual shape and bend.

### Find where the tube stops

At the raised heel, trace the narrow rear patch over the bulge. In profile, mark the openings between that patch and the lower front of the joint. From behind, check whether cross edges actually connect the vertical runs. A planned five-edge junction on each side is a prediction until the surrounding faces close. Recount incident edges at each interior vertex before labeling the poles. Review both sides separately.

## Can the rim above the paw close with quads?

Confirm the shape of the rim before counting. In profile it may follow the slope above the toes while in front view it hangs off one side. Check the outer toes, the narrow back of the foot and the width of the leg above the rim. After a change in snapping, confirm whether the original extrusion survived. If the total rises by 23 points, falls by 23 and rises by 23 again, only one new ring remains.

### Test the proposed patch

Trace a single simple boundary on the surface to be closed. Count each edge once. At a mirror seam first determine whether the editable path is just half the eventual boundary. For a manifold patch of **F** quads with **I** internal edges and **B** boundary edges, counting the four sides of every face gives **4F = 2I + B**. Each internal edge has two incident faces in the patch. Each boundary edge has one.

- An unchanged boundary of 23 edges cannot enclose only quads. Adding vertices strictly inside it cannot fix the parity. A face with an odd number of sides changes the calculation. The restriction concerns an all-quad patch.
- An even rim passes this test. It can still give a twisted grid, poorly placed corners or a pinched bend. If considering [Grid Fill](https://docs.blender.org/manual/en/3.6/modeling/meshes/editing/face/grid_fill.html), compare Span and Offset against the desired corner positions. Check how rows continue toward the toes. The worked example stops above the foot and provides no evidence that a particular cap deforms well.
- If the proposed patch has more than one boundary component, **B** counts all boundary edges together. For example, a band of 23 quads between two 23-edge rings has 46 boundary edges. This explains why the extrusion can succeed before the cap question arises.

### Audit the cost of one extra interval

Follow the preview from the rim toward the body. A cut running **along** the limb can add one point to the rim while continuing through 82 faces, adding 83 vertices and 165 edges overall. Look at the other endpoint and inspect spacing the whole way back. A cut running **around** the limb creates an intermediate ring and leaves the original rim count unchanged.

In the observed sequence, eight subsequent rings added 192 points, 384 edges and 192 faces. That gives **24 points per ring**, consistent with the intended correction. During Edge Slide at zero the selection read **192 / 192 / 0**. One frame later, in vertex mode, it read **192 / 360 / 168**. The extra 168 selected edges and 168 selected faces belong to the seven bands between new rings. The mesh totals stayed at **2,272 / 4,463 / 2,190**. Wait until the operation settles before comparing the selection with the formula above.

Projection and brushing can overlap. Here the first pass with Slide Relax occurred with live Shrinkwrap. The artist then applied it below Mirror, enabled the next copy and continued brushing. Identify the active monitor on both sides of the menu action. A smooth silhouette alone cannot establish which step changed the editable surface.

## Recheck the torso after a distant cut

Trace new paths around the tucked belly from below and across the shoulder from the front. A path added near the foot can travel up the leg. A path added beside the shoulder can turn down the ribs. Locate narrow rows along the full route before deciding where a further cut would help.

For **two** open cuts side by side across 21 quads, expect 22 points per row. Both rows together add **44 vertices, 86 edges and 42 faces**. When only those points are selected, the two paths contribute 42 selected edges and the links between them contribute 22 more. Only the 21 faces between the paths are fully selected. A neighboring single cut of the same length selects **22 points, 21 edges and zero faces**, yet adds 21 faces to the mesh.

Check the last edit before a mode change. In a chest example the point total rose from 2,914 to 2,936 and then 3,004. A short cut under the chest brought it to 3,020. Undo restored 3,004 before the next brush pass. A review based on the brightest selection would preserve a discarded cut. Compare the final front view with the open edge on each foreleg and record only the routes that remain.

## Keep extra rows inside the foreleg

Start with three landmarks in the same view. Find the rim above the paw, the fold where the leg meets the chest and an existing row high on the shoulder that should keep its spacing. Check again from underneath. A line that looks short on the inside of the leg can continue through the chest, across the flank or up the shoulder.

### Does the lower rim still have the original count?

Follow the sloping outer panel into the short inner strip. A four-point extrusion across three edges adds four points, seven edges and three faces. Watch for an undo followed by a change to snapping. A connector across the gap can add one edge before the first face. Check the row of filled cells around the back to confirm continuity.

One foreleg shows three different rim counts before work on the paw. Keep a separate record for the editable leg under Mirror.

| Evidence | Inference to check in the next view |
| --- | --- |
| A 15-point selection spans 15 edges. Extrusion adds 15 vertices, 30 edges and 15 faces. | Trace one complete rim. Compare the new width from the front with the slope seen in profile. |
| A lengthwise cut across 31 faces adds 32 points. The next 14 rings add 224 points. | Each ring now has 16 points. The new lengthwise path accounts for the extra interval. |
| Five paths from the inner leg toward the chest each add 41 points. Two other paths each add 69. | Only count a path toward the lower rim if it actually reaches it. The subsequent rim selection reads 21 vertices and 21 edges, consistent with five extra intervals. |
| A 45-point selection spans 44 edges in the same region. | Follow the ends and select the boundary again. This single open path cannot serve as the closed rim. |

Check **when** the count was made. A new lengthwise cut after the last rim check can change the count again. An odd rim can continue down the leg. Revisit [the closure test](#can-the-rim-above-the-paw-close-with-quads) when the design actually needs a cap.

### Redirect the strip before adding density

The diagnostic question is whether the proposed row crosses the high shoulder. Move the preview across neighboring edges near the fold. Compare its route around the leg with the route along it. In the example, a yellow line reaching the thigh gave way to a path turning up the flank. A later preview from inside the foreleg reached into the shoulder. The artist changed the local connections before adding more rows there.

1. **Find the junction.** One dissolved edge between two quads removes one edge and one face while keeping the vertices. A cut from below can then end at that merged face and split a side of its boundary. Verify the result in face mode. A single selected face with seven points and seven edges is a seven-sided face.
2. **Notice the rejected connections.** Three selected points shared zero selected edges. Connecting them with J added 21 vertices to the mesh. Undo restored the earlier totals. F on the same three points added a triangle and three edges. That too was undone. If a selection that looks local creates unexpected points, trace its full path before accepting it.
3. **Check what was actually removed.** Hovering over Dissolve Edges a second time left the counts unchanged. Deleting the seven-sided face then removed one face and five display triangles. All seven boundary edges survived in this example. Check that each edge still belongs to its neighbor before relying on it.
4. **Rebuild the turn.** A connector and one quad reduce a simple seven-edge opening to five when the quad uses three existing sides. A short cut across 14 neighboring quads adds 15 points overall. Its endpoint splits one side of the remaining opening, giving six sides. A second connector can now divide that opening into two quads. Check both fills before following the next preview.
5. **Verify the exit.** View the new row from below, along the inner leg and across the shoulder. In this case a 62-point path and a later 32-point path followed different routes. The latter turned beneath the chest. Verify each proposed cut independently. The shorter count alone cannot prove that the shoulder was spared.

**Cross-check the reconstruction.** From immediately after deletion to the last local fill, the totals changed by **15 vertices, 31 edges and 17 faces**. The short cut accounts for 15 vertices, 29 edges and 14 faces. The two connectors and three quads account for the rest. This is a reconstruction from the visible boundaries and counts. Even a fully reconciled surface still needs a moving elbow and shoulder check before judging deformation.

## Distinguish a pad ring from a mirrored tail section

Count the **editable edges** before deciding how to extend a selection. A reflected preview can make two endpoints look connected. After redirecting rows through the foreleg, check the lower rim again. In one example it had grown from 21 to 26 edges. The smaller boundary around the protruding pad on the back of the limb was a different selection altogether.

| One extension without merges | Selected points and edges | Added vertices, edges and faces |
| --- | --- | --- |
| Closed rim around the pad | 14 and 14 | 14, 28, 14 |
| Open border beside the pad | 17 and 16 | 17, 33, 16 |
| Open half section across the tail | 14 and 13 | 14, 27, 13 |

For a simple extension each original point supplies a connecting edge. Each original edge supplies a new edge and one quad. An extra row around the pad can therefore leave its center open. Check underneath for the small pointed toe and trace the remaining border before inferring that the foot is finished. For the adjacent strip, two intermediate cuts create three bands. Look for three side connections at **each** end. Count the retained edit once. In the example the first extension was undone, snapping was turned off and the same number of points appeared again.

### Check the tail along its axis

1. Compare the upper and lower contours in profile. Then look down the length of the tail. A section that follows the profile can still project far outside both flanks.
2. Compare the editable cage with the projected result. Check the viewport icon on the specific Shrinkwrap modifier and leave Mirror accounted for. Narrow and reposition the section in the axial view, then inspect the projection again. A disabled Apply command in Edit Mode and a disabled viewport preview are separate observations. Check the stack in Object Mode before claiming the projection was applied.
3. Place an intermediate section at the change of taper. Compare the lengths and curvature on either side before choosing the spacing. Recheck the profile and width after smoothing. Keep the center seam and distal end visible whenever judging closure.

### Reconcile dense cuts with a smaller selection

For **c** parallel cuts across a simple open strip of **k** quads, each row adds **k + 1** vertices, **2k + 1** edges and **k** faces. Assume distinct vertices and no merges. When only the new vertices are selected, the selected faces span the **c − 1** spaces between new rows. The two outer bands still meet unselected old vertices.

| Open strip | Added vertices, edges, faces | Selected vertices, edges, faces |
| --- | --- | --- |
| 16 quads, 2 cuts beside the pad | 34, 66, 32 | 34, 49, 16 |
| 13 quads, 17 cuts toward the root | 238, 459, 221 | 238, 445, 208 |
| 13 quads, 24 cuts farther along the tail | 336, 648, 312 | 336, 634, 299 |

The selected edges comprise **ck** along the rows and **(c − 1)(k + 1)** between them. The apparent shortfall of 14 edges in each tail selection comes from comparing a selection with a change in totals. Check the actual spacing on each span before borrowing a cut count. These counts alone establish neither tip closure nor performance in a bend.

### Recover a pinched mirror seam near a narrow tip

Look down the tail from behind, then examine the last two rows from the side and below. Trace the intended seam and the nearest row that should stay separate. A thin tip can put that second row close enough to the mirror plane to merge unintentionally. A smooth reference surface visible through an opening can hide the problem.

1. **Account for the removal.** In one repair, 16 selected points spanned 22 edges and seven faces. The Delete menu moved from Faces to Edges. The mesh lost seven points, 22 edges and 15 faces. Deleting shared edges also affected neighboring faces outside the selected band. A second deletion removed one point and one edge with no further loss of faces. Recount the surviving border before planning a replacement.
2. **Follow the rebuild.** For each F command check whether the face total rises. Two selected endpoints can gain just a connecting edge. Look for the next fill from underneath. A change in brush smoothness can disguise an unfilled interval.
3. **Read the final Merge field.** Here the X Mirror started at 0.001 m. The drag passed through 0.008 m and zero before direct entry settled at **0.0001 m**. Clipping and Merge remained checked. The dimmed 0.001 m underneath belonged to Bisect Distance. Confirm the value after navigating away and back to the tip.
4. **Choose tolerance from the local spacing.** A tenfold reduction was specific to this mesh. Check that intended pairs join and nearby off-axis points stay separate. Inspect the rest of the same mirrored mesh for new gaps. The repair combined manual edits, a tolerance change and smoothing, so the result cannot isolate the effect of that setting.

Report the state of the mesh and the shape separately. In the example, the tip patch was considered complete while the rear silhouette was still judged too thin. The same distinction matters at the foot. A sculpt with grooves across a continuous central mass gives no evidence of an open passage between toes. Record interdigital separation as deferred until there is a reference or design decision for its depth.

## Fit repeated toes before closing the paw

Trace the end of the leg grid and the high points of the pads from above, in profile and from underneath. The sculpt can run continuously between toes. In that case keep the webs open in the new mesh while you establish the crest of each digit. An early attempt to trace a deep cleft can project both sides onto the same ridge.

Build one small patch over a toe. Check its tip direction in plan and the drop toward the pad in profile. Duplicate just the usable patch in Edit Mode, rotate and scale the copy to its neighbor, then adjust the rows individually. Preserve the differences in toe length, splay and pad height. Leave the ankle, web and sole connections for a separate pass.

**How much was copied?** An open grid three points across and five points long has 15 vertices, 22 edges and 8 quads. An unmerged duplicate adds those totals. Two copies plus four new connecting faces can produce a net gain of 30 vertices and 20 faces. Dividing that face gain by two would overestimate the patch. Read the counters immediately before and after each duplicate. A face added between strips proves only that the local gap changed.

For a later closure check, isolate the new mesh. Follow each web from the dorsal side to the sole, check for coincident loose boundaries and compare pad contact from below. A mirrored preview can show two complete-looking feet while the active mesh still has open tips. Test the front and rear contact poses independently when animation is available.

### Build the sole around the channels

Start with the groove between the large pad and the four smaller ones. Look from below to find its bends, then from the side to judge its depth. Grow a narrow strip along the groove. Line up the cross rows with the divisions on top of the toes. A three-vertex open end makes two quads per extrusion. Four uninterrupted steps add 12 vertices, 20 edges and 8 faces.

Follow the boundary around the main pad. Where the back splits into two lobes, extend a short section into the notch before shrinking the next full ring. A uniform scale alone can bridge the notch. Check for doubled points on both shoulders of the indentation. A selection of 31 vertices and 30 edges is an open run even if its ends seem to touch.

Trace a single closed boundary again after repairs. In one example the corrected rim had 24 vertices and 24 edges. One inward extrusion added 24 vertices, 48 edges and 24 faces. Fit the rim in profile before filling the contact surface. After relaxing the center, inspect the groove and the rear notch again. Leave the small pads for later if the sculpt blends them into the toes.

### Check the leg join and the pad root separately

Compare the two full loops across the ankle gap. Mark a reference pair at the back, both sides and each digit before counting the intervals between them. With 20 below and 24 above, find where four lower intervals are missing. Follow each proposed cut before accepting it. Recount both loops before filling the gap. An F command between two vertices can add just one edge.

Intermediate rings subdivide the new connection along the leg. They serve a different purpose from matching the circumference. For three cuts around 24 quads expect 72 new vertices, 144 edges and 72 additional faces. The two bands between cuts contain 48 faces. Check that the toe rows line up before smoothing the ankle.

If the pad root still shows doubled edges, inspect one pair on a saved copy in Edit Mode. Record counts, enable **Auto Merge**, move a selected point onto its intended stationary partner and confirm the move. Check the threshold against the narrowest gap that must stay open. Enabling the toggle alone can leave old overlaps untouched. If the face count drops, inspect the affected strip from below and in wireframe. Verify that only collapsed faces disappeared and that neighboring toes remain separate. Restore the previous toggle state before editing close parallel surfaces.

### Shape the webs without welding the toes

Where the sculpt blends adjacent digits, keep it available for visual checks. Work directly on a separate cage with snapping and projection off for the affected region. Inspect any remaining live modifiers. Hiding the sculpt alone does not establish that the cage is free to move.

1. Select one open run per gap. Three independent paths of eight edges each give 27 vertices and 24 edges. A simultaneous extrusion without merges adds 27 vertices, 51 edges and 24 quads. Check from below for a strip accidentally spanning two gaps.
2. Turn off Auto Merge before moving the opposing walls close together. For a simultaneous width change try **Individual Origins** on disconnected selections. Verify that the center of each gap stays put. If all three move as a group, check for a connecting selection and work on one at a time.
3. Distinguish touching surfaces from a shared vertex in Edit Mode. On separate walls with consistent outward normals and fixed topology, a small inverted **Inflate** stroke can increase clearance. Ordinary Inflate can narrow it. Check from below and stop before the surfaces cross. If the walls share an unintended edge, repair that connection in Edit Mode before sculpting.
4. Pick the deepest point in each web and its intended partner on the sole. Use **Connected Only** proportional editing with a small radius to approach the join. Watch the nearest toe as the influence grows. For **Merge → At Last**, select the point whose position should survive last. Check the shape and the connectivity after each pair.

**Can the first ring travel around just one digit?** Start a loop selection at the root and follow the highlight all the way underneath. If it runs sideways along the channel to the other toes, a misplaced join has redirected the row. Reopen the smallest affected patch on a copy, preserve the groove and turn the row back around the digit. Repeat the selection from the same edge. A closed path across several digits can have equal vertex and edge counts and still be the wrong path.

### Set the height of the toe pads

Fill the underside of each digit first. Select the filled regions from below, leaving the channels free. Four highlighted regions can contain many faces. In one example they total 36 quads and 98 distinct edges. Counting the sides of the quads gives 144 edge uses. The perimeter is `2 × 98 − 144 = 52` edges when each edge belongs to one or two selected faces.

1. In side orthographic view, compare the bottom of each toe with the intended floor and the main pad. If Z is up, **S Z 0** in Global orientation flattens the selection through its pivot. Individual Origins can leave each disconnected patch at its own height. Use a shared pivot for a shared plane. Check proportional editing before scaling.
2. From below use **Inset Faces** with **Individual** off. Check for one continuous margin per digit and no crossing at the narrow ends. Return to profile and extrude the inner regions toward the floor. With clean borders, the example gains 52 faces from the inset and another 52 from the extrusion. A different count calls for another look at the selection and inset result.
3. If reaching the floor produces tall vertical walls, undo just the extrusion. Move the existing pad bases closer to the floor, then extrude a shorter distance. Inspect a low front view before adding a supporting ring around each pad. Slide the rings to round the sides, preserving the groove at each root.
4. Relax the outline and check the spacing of the four cushions from below. Compare the contact patches in a planted pose when available. A level modeling view cannot prove foot contact during a stride.

Keep the nail bed on the front of the toe distinct from the pad underneath. Check the direction of each toe from above before narrowing the nail region. Inspect a low profile for a rim that reaches the floor or cuts into a pad. An inset with a recessed center establishes a socket. Track any projecting nail as a separate modeling step.

### Fit a copied hind paw to the foreleg

Reuse a paw only if the two sculpts share the digit arrangement and pad layout. In Edit Mode check the selected border from below as well as in profile. Duplicate with **Shift D** and move along the animal's length. The increase in total vertices, edges and faces should match the original selection. Keep the copy detached while fitting the wrist axis in front view, toe height in profile and pad spread from below.

1. Count both open rims and follow each candidate row to its end. A 22-edge wrist and a 26-edge foot differ by four intervals. In one repair, dissolving two long runs on the foot removed 62 vertices and 60 faces. Preview the entire selection, including any rows reaching the torso or toe pads. Choose a route away from those landmarks. Recount the two borders and align the rear and side landmarks before joining.
2. Check the seam in wireframe, flat shading and smooth shading. If a cluster of faces still shades oddly after **Recalculate Outside**, check face orientation and look inside with **Frame Selected**. On a copy, hide the suspect face and verify that the outer wall remains intact. One internal quad can affect several visible faces. In one repair deleting it removed one face and one edge while preserving every vertex. Inspect for new open edges and edges shared by more than two faces.
3. Snap only the wrist strip that matches the sculpt. Limit proportional influence and check nearby vertices after moving. Where the sculpt merges the toes, shape their walls by hand. Check the original hind paw again after fitting the front pair.

**Separate the dewclaw from the carpal pad.** Where the anatomy calls for a side claw, taper its own projection above the four nail beds. Add rings only where the taper needs control. Check its clearance from the wrist in profile.

For the raised pad behind the wrist, compare **Grid Fill** layouts before insetting. On an 18-edge rim, Span 5 gives a 5 × 4 grid of 20 faces. Span 6 gives a 6 × 3 grid of 18 faces with the same boundary. Choose the layout that follows the pad, then inset the patch as a region. Disable snapping before scaling the inset so it can leave the sculpt. Recess the base slightly, draw the pad out, shape the end and add support around the transition. Check the silhouette from the side and both soles from below. Verify clearance during wrist flexion when a rig is available.

## Project a neck across separate sculpts

When a low-resolution cage crosses a head and torso sculpt, identify the object used by the active Shrinkwrap modifier. If a single projection surface is needed, keep the original parts intact and join working duplicates in Object Mode with the intended target active. Keep the editable cage separate. Confirm the target field after the join and check the display state of any earlier Shrinkwrap modifiers.

Watch the names in the Outliner after moving backups into a collection. In one example the selected pair became one object while the vertex total stayed fixed. That establishes an object join. The overlapping shells can still have separate boundaries. If an actual weld matters, inspect the seam in Edit Mode and trace connected geometry across it.

Compare the back of the neck, the area below each ear and the throat independently. Inspect the cage with projection both visible and hidden on a working copy. A smooth profile can hide rows switching to the inner shell near the jaw. When a row doubles back, inspect the projection target and nearby overlap before smoothing. Compare spacing and silhouette after each relaxation pass, then recheck the open border that will meet the face.

## Match the crown to the neck and map the ear

Mark the midline, both ear roots and the turn into the throat. Count the intervals between landmarks on each side of the gap. A bridge at the midline can leave the sides unmatched. When the forehead has extra rows, try turning one toward the center at a three-edge junction. Recount the incident edges after filling. If the rows crowd the ear base, dissolve only the redundant strips on a copy. Follow the remaining edges across the join and compare the crown silhouette from above and in profile.

### Recheck the crown before hiding the sculpt

Identify the intended neck bend in profile, then inspect it from above. If two five-edge junctions are adjacent at the bend, compare a version that moves one toward the quieter region between the ears. Protect the ear roots and the midline. Dissolve only the short runs that force the two turns together. Mark the unmatched row ends and subdivide the receiving edges to give each end a landing point.

For example, five cuts on three edges insert 15 vertices. Each original edge now spans six intervals. Inspect the faces at both ends of the subdivision. Where necessary, connect the new points across adjacent faces and finish the turn with a three-edge and a five-edge junction. Count valence on the final cage and check for any remaining large faces before relaxing it.

Compare the original and revised layouts under the same head turn and nod when poses exist. Look for a ridge down the center or a dent behind one ear. A static review can establish that the route changed. It leaves the effect on motion open.

### Preserve the fold at the ear root

1. Start with an open chain around the outer silhouette, from one side of the root over the tip. Map the small return fold at the base separately when present. Check it from the back and from inside the bowl.
2. If continuing straight into the forehead cuts across the fold, reopen the neighboring patch. Turn the row along the rim and into the bowl. Inspect each face at the turn. A five-sided face and a vertex with five incident edges require different repairs.
3. Mark the two endpoints and the direction on each side of the intended join. Count again after changing the selection. An open run of 13 vertices has 12 intervals. A nearby run of 12 vertices has 11. Check which endpoints correspond before deciding where to insert cuts.
4. Compare the confirmed cut count with the change in mesh totals. For example, 12 cuts across an open strip of 12 quads add 156 vertices and 144 faces. The 11 bands between new rows contain 132 faces. Selecting just those bands leaves both outside bands out of the selection.

### Give the recess a floor

Leave a boundary open while more rows need to pass through it, as can happen around the eyes and nose. Once the ear routes are settled, extrude the inner contour inward. Check the depth in profile. Select the single closed boundary at the bottom of the recess and use **Face → Grid Fill** (Ctrl F in the default keymap). Filling the outer rim instead would cover the opening.

An even perimeter is necessary for an all-quad disk. Check the proposed corners and spacing as well. **Span** sets the grid width. **Offset** shifts the starting corner around the rim. With Span fixed, compare nearby offsets from the front and at a glancing angle. Favor rows that continue the sides of the fold without bunching or flattening the recess.

For a 26-edge boundary, a 6 × 7 grid has 42 faces. It adds 30 interior vertices and 71 edges. Including the original boundary yields 56 vertices and 97 edges in the whole patch. Changing Offset can redirect all those rows while preserving every count.

Check connectivity in the cage, spacing on the smooth surface and motion in a rig separately. When a rig is available, turn one ear forward and back. Watch the rim thickness, the lower fold and any unintended pull on the cheek or lid. Check the return to rest. Keep motion unverified until the pose test is available.

## Diagnose a pinched bend

In the straight view locate the pivot and three cross sections, one near the pivot and one on each side. Treat these as landmarks for comparison. The necessary count depends on the bend, surface and binding.

1. Follow the same vertices into the bent pose. The outer intervals should have room to open while the inner ones compress. Inspect the silhouette, overlap inside the fold and any loss of volume. A screen-space angle depends on the view.
2. Compare the shortest inside intervals with the first long face above and below the fold. A fan of tiny faces between long slabs can make the transition abrupt. Extra cuts confined to the fan can increase that disparity. Look for a gradual change of spacing along the adjoining spans.
3. Separate the cause from the symptom. Check bone pivot, [binding and weights](rigging.md), modifier order and any corrective shapes. An Armature modifier with Vertex Groups enabled does not reveal individual weights. A static edit after a bend leaves the revised deformation untested.

Report which comparison exists. For example, “The inner three rows compress into a narrow wedge. The outer span is much longer. The later edit redistributes that span. No second bend is visible, so improvement under load remains unverified.”

## Interpret a Non Manifold selection

In vertex or edge selection mode, read **Select → Select All by Trait → Non Manifold**. Record the initial selection, Extend and each enabled filter. Extend can retain unrelated highlighted elements. Several filters can flag the same endpoint. Use the [Blender selection reference](https://docs.blender.org/manual/en/5.2/modeling/meshes/selecting/all_by_trait.html) for the version-specific labels.

| Filter | What could account for the highlight? |
| --- | --- |
| Wire | An edge with zero incident faces, such as an unfilled diagonal |
| Boundaries | A one-face edge along an open rim, a hole or an unfinished patch |
| Multiple Faces | At least three faces sharing an edge |
| Non Contiguous | Two faces meeting with inconsistent orientation across their common edge |
| Vertices | An isolated point, a point on a wire or multiply shared edge, or regions touching only at one vertex |

An unfinished rim and a stray wire can light up together. Identify the intended open border, then inspect the diagonal separately. With only a combined result, report the competing explanations. A clean selection cannot establish good spacing, correct skin weights or successful closure.
