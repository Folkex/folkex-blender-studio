# Portrait environments

## Design around the subject

Sketch the destination, the route and the standing area as three separate shapes. Reserve the central foreground for movement. Offset the entrance slightly, frame it with foliage, and keep the strongest highlight away from the visitor's eyes. Inspect an unlit silhouette and a thumbnail before adding decorative detail.

For a hillside home, block out the façade and the roof volume separately. Check the doorway from the actual camera. A rounded bank can project through an otherwise correct wall. Set the bank farther back or trim it before adding stairs. Place lights under visible brackets and keep their glow close to the lamp.

Vary planting in groups. Use a few large leaf masses in the distance, small contrasts at the edges and quiet grass around the standing area. Repeated elements should have a credible purpose. A chimney, a worn approach and a light near a handle communicate use at small sizes.

## Shape a curved eave over a round opening

Use two perpendicular elevations. In the gable view, a simple box with both long upper edges beveled together gives a quick pitch. Check overlap clamping during the bevel. A single ridge line in projection does not prove a welded ridge. Check for coincident edges and a thin flat face before relying on that seam. Duplicate the working slope in place and separate the selection. Track the original surface so that a coplanar overlap does not survive into the finished roof.

1. **Set projection in section.** Extend the lower edge in short rows, easing the pitch toward a shallower lip. Mark the wall line, outer edge and their height difference. Keep the ridge fixed.
2. **Set clearance along the façade.** Face a separate circle toward the opening and place it at the intended doorway center. Include clearance for the outer trim. Add cuts across the eave where it will leave the straight run, crest and rejoin it. Lift corresponding vertices across the short rows together. Stop the deformation before it reaches the ridge.
3. **Check the two curves independently.** If the crown fits but the lip curls too far, preserve the outer arch and adjust the inner rows in section. Scaling all selected heights can flatten the crown as well. If the lip looks right but the doorway is pinched, change the crown and its neighboring columns in elevation. Orbit underneath to check the return into the slope and look for folded faces.
4. **Check with thickness.** The bottom of a thickened eave can cut into the trim even when its top edge follows the guide. Check the gap at the crown and on both sides. Hide the guide and inspect the silhouette from the intended camera.

## Keep a fascia legible around an arch

1. Duplicate the exposed edge run and its end returns in place. Separate the selection. A downward extrusion gives the fascia its drop. Extruding the resulting strip along its normals gives it depth away from the wall. Inspect the underside and the outside corner after each operation.
2. In a square elevation, measure across the band perpendicular to its edge. On two parallel straight segments inclined by angle θ from horizontal, a vertical drop d produces width d × cos(θ). A 10 cm drop on a 30° slope reads as 8.66 cm across the band. A target width of 10 cm there requires about 11.55 cm of vertical separation. This is a local geometry check. For a near-vertical tangent, offset the profile in its plane and resolve the joins directly.
3. Check the horizontal run, each shoulder and the crown. Keep the top silhouette fixed, adjust the lower edge where needed and check the remaining space for door trim. Test the alignment of the crown and door center separately from side clearances. A view along the wall reveals depth errors that the elevation hides.
4. At a straight return, isolate the two members. For an axis-aligned mating plane, select only its intended coplanar vertices and scale to zero along the axis perpendicular to the plane. Snap a known corner to its counterpart and verify the far corner in a second view. Keep curved runs and pitched faces out of that selection.

If the width remains stable but a patch flickers as the view moves, hide the original slope temporarily on a working copy. If that removes the patch, inspect for coincident surfaces before changing smoothing. Keep a single intended visible surface at the overlap. Check any inner cap after extrusion. Vegetation can hide the symptom during inspection.

## Refine a timber edge without losing the arch

**Correct the silhouette first.** A centered loop cut on a straight chord still lies on that chord. In elevation, add a transverse section only where a break is visible and reposition the entire new cross section. Move front and back together. Check both the upper contour and the clearance underneath before beveling the long borders.

**Vary the highlight second.** A one-segment bevel provides a strip with two distinct boundaries. Preserve the outer contour. Select one vertex where the chamfer meets the broad face and use Vertex Slide (G twice in the default keymap) toward the interior of that face. Follow the slide guide. Check the result in a grazing view. If the corner changes position or the strip pinches to zero, undo and inspect the chosen edge. Space a few wider stretches between quiet stretches. Keep bearing faces and post contacts fixed.

**Close the underside.** For a porch lining, copy the inward faces of the fascia in place, separate them and extend the new strip as a region toward the wall in a single direction. That carries the same arch through the porch depth. Check the back intersection and both ends from below. Inspect the shared start plane for overlapping visible faces and verify normals on the underside. A radial extrusion along normals would change the arch radius.

## Derive round trim from an existing reveal

Use just the wall of the circular cut. Duplicate its face strip in place and separate it. Keep the original opening intact. Inspect the entire loop and the back edge in wireframe. If the selection stops at a nearly invisible wedge, isolate that area. Dissolve an unnecessary subdivision only if the faces can remain continuous. Merge a confirmed duplicate pair at its center only when the midpoint is acceptable. Recheck the radial edges and face orientation before extrusion.

Extrude the strip along its normals and check the sign in preview. Measure the inner radius, outer radius and projection from the wall separately. Scaling the whole ring about its center by 1.05 increases all three dimensions of the mesh by 5%, including its depth. To preserve depth, constrain scaling to the opening plane. For a pure change of projection, translate along the wall normal. An origin computed from unevenly spaced vertices can drift. Compare the ring center to the original opening center or use the known center as the pivot.

Check for a continuous highlight after rounding the concentric borders. If the highlight breaks in just one place, inspect the local topology before increasing bevel segments. If the silhouette is polygonal around the entire circle, inspect the number of radial divisions instead.

## Separate timber for local wear

On a working copy, check whether the highlight comes from editable edges or a live Bevel modifier. If only a single edge is selectable, keep an editable master and check the modifier order and mesh users before applying the bevel in Object Mode on an independent copy. Re-enter Edit Mode and verify both boundaries of the strip before cutting across it.

Count the connected mesh islands in a joined frame first. For one object with four disconnected rails, these operations have different outcomes.

| Intent | Edit Mode operation | Result to verify |
| --- | --- | --- |
| Detach one rail | Deselect all, hover the rail, select linked (L), then P → Selection | Two objects containing three rails and one rail |
| Keep a spare | Select one linked rail, duplicate in place, then P → Selection | Two objects containing four rails and one rail. Hide the spare or move it to a comparison area |
| Edit all four independently | Select all, then P → By Loose Parts | Four objects with one rail each |

A welded joint can keep two timbers together. Detached hardware can add objects. Investigate a count mismatch by hiding one member at a time. If an apparently solid beam remains at the same position, check for a duplicate underneath. Verify both ends and the underside before removing anything.

After separation, the objects can still share the old origin position. For a static frame, select the intended pieces in Object Mode and choose Set Origin → Origin to Geometry. Check that each origin moved to its member and the joints stayed in place. Retain intentional pivots such as a hinge. An origin change cannot recover local axes lost during a join.

## Tune wear on a joined frame and correct the exceptions

For a reference using **One Click Damage**, verify the exact build and edition before reproduction. The controls here refer to v2.3.0. Keep source objects and their modifiers intact. On a separate working copy, check which modifiers would survive a join and compare the joined silhouette to the original before adding any wear.

1. Record the active object, dimensions, scale, noise type and seed, Relative Scale setting and reference object. Use Make Damage to create an editable effect. Leave Bake and Apply alone during tuning.
2. With the viewpoint fixed, examine three places together. Find the thinnest continuous roof strip, a post at a joint and a broad beam. Reduce Damage first if the strip breaks into islands. Check whether opposing dents nearly meet across the post. An intact wide beam can conceal a failing rail.
3. Hold Damage fixed while comparing Voxel Size. Judge the edge profile and any new gaps at both close and final display size. Keep the chosen voxel setting fixed during the next amount comparison. Record the confirmed field values separately. A Damage percentage does not measure the fraction of the timber removed.
4. For a single exception, separate its linked base geometry with P → Selection. Check the live modifier and its inputs on both objects. Recheck the result immediately after separation because the bounds may have changed. Adjust only the isolated object's amount and compare a neighboring edge before and after. If both change, check for synchronized controls or a shared node edit.
5. Restore the walls, roof and trim. Inspect from below, along the rail and across the gable. Reject floating fragments, broken bearing contacts or a change that reads as a collapsed corner at the intended camera distance.

## Trace dark streaks under a timber arch

1. Capture the first view in which the streak is present. Check the scene world, sun direction, exposure and view transform. For an authorized lighting check on a copy, keep sky elevation fixed and move only the sun around the building. Watch the edge of a cast shadow cross the timber and wall. If a mark stays pinned to a brace, inspect that member before changing the wall shader. Return to the original light.
2. Compare an affected curved brace with a straight neighbor using the same material. Inspect UV direction, face orientation, overlaps and the evaluated surface at both ends. If separation is authorized, record the result after separation alone. An effect using relative scale can change with object bounds.
3. When the original add-on is present and a diagnostic is authorized, record the modifier's **monitor** and **camera** switches separately. On the test copy, change only viewport visibility, let the view finish updating, restore the switch and recheck. A mark that clears and returns implicates the evaluated stack. It does not identify a single faulty node. Check generated faces, normals and material indices next. A clean viewport with the camera switch still enabled leaves the final render unresolved.

For a slow refresh, record the scene's Cycles Device and the enabled compute devices in Preferences. The interface graphics backend is a separate setting. Record viewport and render sampling and denoising independently. Compare like-for-like updates after initialization before attributing a delay to displacement or a speedup to GPU selection.

## Sculpt plaster without losing a clean opening

Resolve roof interference before adding relief. If two surfaces coincide, isolate the wall shell. Removing an unused top face leaves an open boundary. Confirm that the shell can stay open. For a lining that must keep its thickness and curve, move its connected upper band down together and inspect clearance at the arch crest and both returns. Check the underside for collapsed faces.

**Save the trim first.** Keep a clean copy of the opening, its sill line and its frame on a separate mesh. Dyntopo changes connectivity and can discard UVs, colors and other attributes. Use an independent sculpt copy before creating surface data that must survive. Keep the original and the sculpt copy distinguishable.

- Check the active wall and the Dyntopo toggle after a mode change. With Relative Detail and Subdivide Collapse, a smaller pixel setting requests finer local triangles at a fixed zoom. Compare two strokes from the same distance with the wireframe overlay. A dense patch beside coarse triangles is expected. Check for long stretched triangles around the rim.
- Use Clay Strips for shallow raised patches between timbers. Size controls the footprint, strength controls the influence and Ctrl inverts a raising stroke. Brush with Shift over selected peaks to soften the geometry. Shade Flat can help inspect the faces without changing the relief. Check that plaster stays behind the trim from a grazing angle.
- If a missing trim is discovered after triangulation, use an intact matching frame from the same design. Duplicate only its border and separate the copy. Match the width and sill in elevation. Select the entire curved portion through its depth, including both spring points. Translate this section vertically to lengthen the straight jambs without stretching the semicircle. Check the crown, sill and projection from the side before resuming sculpting.
- Reserve space for any later displacement. If the nearest wall surface sits 7 mm behind a reveal and the material can push it 5 mm toward the viewer along that axis, only 2 mm of clearance remains. Check the narrowest gap again with the final surface enabled.

## Space irregular balcony uprights

Lay out the straight row first. For a span W between the inside faces of the posts, n uprights of diameter d and equal clear gaps at both ends, use gap g = (W − n × d) / (n + 1). Place the first center at g + d/2 and repeat at pitch g + d. A 92 cm span with five 4 cm shafts gives 12 cm gaps, a 14 cm first center and 16 cm pitch. Check these distances on the model. This is a decorative layout example.

- Add intermediate cross sections to the first shaft before duplicating it. Make one constrained duplicate at the chosen pitch and use Repeat Last while that operation is still current. Check both end gaps.
- Vary the middle rings in a transparent elevation. Select through each shaft so a whole ring moves and both ends stay planted. Two adjacent rings bending toward each other by 3 cm each reduce a 12 cm gap to 6 cm at that height. Check the narrowest gap along the entire row and look from the side for disconnected ends.
- Copy the completed run in plan. For the perpendicular return, rotate the group a quarter turn about Bounding Box Center. If only the bends swivel and the centers stay on the old line, check for Individual Origins. Recalculate the count and gaps on longer runs instead of stretching the shafts.

## Make a mirrored scroll from a curve

Keep the shape in one plane. For a reference that starts with Extra Curve Objects, check the original version and the Simple → Point tool. A Bézier point with vector handles allows an angular outline. Place points around the inside and outside of the curl. Align the two handles through a smooth join, shorten them near the hook and keep independent directions at the sharp return. Compare the strip width around the turn. Try reshaping the adjacent tangents before inserting another point.

1. Identify the intended symmetry line and check the local axes and origin. Inspect the live mirror at the flat base and pointed end. A crossing along the stem means the two sides overlap. Move the source control points to the correct side of the plane, leaving just the intended endpoints on it.
2. Keep a separate editable curve with the mirror live. On a working copy, convert the evaluated outline to a mesh in Object Mode. Verify both halves are present. Inspect the two seam locations independently. Merge a confirmed pair at its center only if that midpoint is correct.
3. A single closed outline should have one connected component, exactly two incident edges per vertex, no doubled edges and no self-intersections. Check planarity from the side. Fill the boundary and inspect both curls. A filled face has zero thickness. Check actual depth separately before beveling or positioning against a door.

## Diagnose a strap with several curls

Make the taper in the flat outline. Reuse the half curl, vary its size along the spine and match the terminal leaf against a short version in orthographic view. Move that guide aside before conversion. Join combines objects. Separate splines can still terminate at the same apparent point. Mark both ends of each junction on the spine and check their reflections.

- **A fill skips the middle curls.** Undo the face. Inspect one junction at a time on the converted mesh. In a local selection, choose a merge distance above the largest intended gap and below the shortest spacing between points that must remain distinct. If that interval is empty, align and merge the pairs individually. For two isolated pairs expect two fewer vertices. Check the contour again and verify that the new face includes every curl.
- **A bevel throws streaks across the plate.** Extrude the complete face once for uniform stock thickness. Inspect from an angle. Reduce the bevel while watching the tight inside turns and the notch beside the leaf. A width that fits the broad end can fold the narrow end. If streaks remain with the bevel removed, inspect for doubled faces or a crossed outline.
- **The fittings vanish in solid view.** Keep a copy of the inner jamb loop for the door blank. Fill, extrude and chamfer the blank, allowing clearance around the rim. Place the straps in elevation, then check each one edge-on against the actual recessed surface. Move each back face onto the leaf along the face normal. Check the upper ring and the frame again with the full assembly visible. A static fit does not establish clearance through an opening motion.

## Fit arched openings between timber braces

Check a wall from a grazing angle. Give the main posts a clear front plane, recess the secondary braces a little and keep the infill behind both. Verify that each beam still meets the frame at both ends. If rotation is stored on the object and its long axis is local Z, use Local orientation and scale along Z to adjust its length. Inspect the axis gizmo first. A beam tilted in Edit Mode may have completely different local axes.

- **Full circle.** Place a capped cylinder perpendicular to the wall and compare its visible rim to the intended opening. For a regular polygon of radius R pixels with n sides in a head-on view, the maximum inward deviation from the circle is R × (1 − cos(π/n)). At 200 px radius this gives about 0.96 px for 32 sides and 0.24 px for 64. Choose geometry for the largest intended view. Smoothing can soften the side shading while leaving the outline faceted.
- **Round head with straight jambs.** Start with a box deep enough to intersect the wall. Bevel the two upper edges that run into the wall. Use overlap clamping and sufficient segments, inspect the center seam and verify closure. For a semicircular head, the rise from the ends of the arc to the crown is half the opening width. If the whole profile was squeezed horizontally, correct the rise of the upper vertices about the spring line, where the jambs meet the curve. Adjust the sill separately. Include front and rear vertices in each edit.
- **Shallow recess or passage.** In section, mark the outer wall, intended back of the recess and inner wall. A pocket must stop within the receiving solid. A through-cut must pass beyond the inner boundary. Avoid ending a cutter flush with a surface. Keep separate trim and posts outside the target.

Isolate the cutters, count each opening by elevation and inspect the upper floor. Keep editable originals. For nonintersecting closed solids, join working duplicates into one operand if they share the same operation. Joining leaves separate mesh islands. Add Boolean Difference to the wall with the joined operand. Hide the cutters from view to inspect the evaluated wall, then check the jambs, pocket backs and adjacent rooms in section. If one opening fails, test that island alone for contact, cap closure and depth. Restore the frame and check sill clearance before committing a copy.

## Fit a diamond grille behind an arched frame

1. Derive the frame from a copy of the side faces of the opening. Derive the pane from a separate copy of the inner boundary at the desired glazing depth. Isolate it and check for a single closed, planar loop before filling with F. Inspect normals. A single surface is a placeholder for glazing. Material and thickness depend on the target renderer.
2. Place the 3D cursor on the pane and align a new rectangular plane to it. A vertex average on a densely sampled arch can sit high. Match the sill, centerline and crown in elevation. Keep the pane separate while editing the grille. Move it out of the way or hide it temporarily if overlapping surfaces flicker.
3. Work with applied scale on a copy. Choose columns c and rows r so width/c ≈ height/r. For a 2:3 rectangle, six columns and nine rows need five and eight interior cuts respectively. On the regular quad grid try **Edge → Un-Subdivide** with one iteration. Inspect the diagonal faces and boundary triangles. An extra iteration can lose the intended direction. If the pattern breaks, check for irregular valence and incomplete rows before changing the count.
4. Inset individual faces. Verify the Individual toggle in the operator panel. At two matching interior faces, an inset of d on each side leaves a shared bar about 2d wide. Test the smallest boundary triangle for collapse. Extrude the inset regions for depth and remove only their end caps. Inspect the outer border edge-on and complete the return to the same depth. Check for open back edges before treating this as a closed volume. Add only enough bevel to retain a flat strip at each crossing.
5. Restore the wall. A rectangle can project past the shoulders of an arch. Recess it only if the wall conceals both corners throughout the camera range and the grille clears the pane. Inspect from inside if accessible. For a freestanding asset, trim and cap the ends at the reveal. Keep an editable rectangular source.
6. For a second wall, rotate a working assembly around one pivot. A parent Empty keeps separate modifiers editable. If joining copies with Ctrl+J, compare the active object's modifier stack and the evaluated lattice before and after. Check which side faces out after the quarter turn, then align in elevation and section.

## Seat a dormer on a sloping roof

Draw a diameter between opposite rim vertices of a capped cylinder. Inspect the cut straight on. Duplicate the upper face in place, separate the selection and hide the cylinder to verify the isolated semicircle. In side view, extrude the face back until the curved shell enters the roof. A correct front elevation can hide a wedge of daylight under the flat chord.

Fit a separate rectangular base under that chord. Match its width to the two endpoints, then extend the back into the slope. Check the near and far corners from below. Move the base and arch together, then repeat those checks if they cross a change of pitch. Inspect the outline without vegetation. Leave room for the outer frame and compare its crown to the ridge and chimney from the intended camera. A solid projection alone does not provide glazing or an interior opening.

## Flare the outer dormer frame while keeping the glazing round

Inset the semicircular face for the broad trim, recess the center, inset a narrower lip and recess again. Read the inset widths head-on and the depth steps in a grazing view. Select the curved outer strip, exclude the flat underside and extrude along normals. Check that the inner reveal has not moved.

In elevation, level the bottom on the actual height axis. Widen just the paired outer endpoints about the centerline. Repeat on successive pairs above with progressively less displacement until the silhouette meets the unchanged arc. Check both depth layers. A kink means the displacement changed too abruptly between rows. If the glazing also flares, inspect the selection for inner vertices.

Refit the separate base to the wider ends, then inspect its depth from the side. Place the center glazing bar between the sill and inner crown. A side bar meets the curve lower. Inspect both of its upper corners against the inner rim before copying it across. Toggle **Viewport Overlays → Wireframe** to compare edges against the shaded result. A custom shortcut for this overlay may differ across workstations.

## Derive a fitted panel from the inside of a frame

A window may need a sheet of glass behind a grille, while an upstairs arch needs a plank insert. Both can start from the opening's actual inner contour. Check for an existing inset face first. A second sheet in the same plane can flicker.

1. On a copy, isolate the frame and inspect the return in section. Where there is a continuous quad band, a loop cut can mark the pane depth. Check that the path crosses the sill and both corners. A midpoint cut through unequal depths may produce a warped loop.
2. Preserve the frame. Duplicate only the selected contour in place, cancel the move and separate the duplicate with **P → Selection**. Confirm that the new object contains one closed, planar boundary with no internal edges. Select it in Edit Mode and use **F**. Inspect face direction, rim clearance and the original frame after restoring visibility. A single face supplies no physical thickness or opening through the wall behind it.
3. For a picture across an arch, check image aspect and orient the UV island with the sill horizontal. Match the crown and both feet. Adjust width and height independently only when the design permits distortion. Check a vertical motif behind the middle glazing bars and the bottom band at both ends. On a round insert, center the motif and check the border at four points for white corners or clipping.
4. Inspect the pane without the selection tint. A white Principled material at Metallic 1 with low roughness can mirror a bright preview environment. To verify transmission on a diagnostic copy, follow the active shader and check a distinct object behind the opening from two angles. Exclude an opaque wall behind the pane. Trace any ray-dependent mixes before attributing a change in reflection to transparency.

When a linked pane stays white, hide the other objects and inspect both panes from an angle. A nearly edge-on recipient can be easy to miss. Make the known source active last, check **Link Materials**, then inspect the recipient's actual slot and face assignment. A user count alone cannot identify which surfaces changed.

## Fit and bevel narrow glazing bars

Use the inner edge of the reveal as the limit for visible glass. In a semicircle of radius R centered at the origin, the available height above the spring line at horizontal position x is √(R² − x²). For a bar centered at x = 30 cm with a width of 4 cm under a 50 cm radius, the two corners meet the arc at about 41.42 cm and 38.42 cm. A flat end at the center height of 40 cm would cut through one side and leave the other short. Check the actual mesh edges in elevation. Fit the top to the outline or tuck both corners into a recess with measured depth. Mirror the slope as well as the position on the opposite side.

Inspect the three bars from a low oblique angle. Look for a consistent projection from the pane, a clear step back from the outer trim and contact with the sill. If one corner snaps out of plane while adjusting height, constrain the axis and check the snap target before continuing.

Size the bevel separately for the arch, sill and bars. Check object scale first. Two equal offsets b encroaching on a flat strip of width w from opposite square corners leave w − 2b of flat face. Reserve a visible strip and check the shortest return, especially at the sloped top. If a single member limits the bevel unexpectedly, isolate its mesh island. Joining objects leaves their topology intact. Look for a second face, loose edges and collapsed returns before increasing the width. Inspect the result with wire edges both visible and hidden.

## Fit decking and stair noses together

Measure the clear width W of each deck beside the steps. For n boards of equal width and n − 1 interior gaps of size g, the board width is (W − (n − 1)g)/n. Subtract any end margins from W first. Fit one board from the wall to the intended overhang. If a snapped footprint flickers against the slab, inspect its height in section before duplicating. Check the underside, the outer posts and the threshold with the surrounding geometry visible.

Snap matching upper corners on the same end of the first two boards. Constrain the move across the deck, add the intended gap and inspect both ends. Repeat a pair by translating it through twice the board pitch, including the gap between pairs. Check the final board at the stair opening. A slight chamfer creates a joint highlight. It does not guarantee a physical gap.

For a continuous tread cap, raise the horizontal top and push just the new front strip outward. Check the rise between finished tops, including the landing and ground. Equal caps preserve the rise between two capped steps but increase the first rise above unchanged ground. Confirm the door clears the finished landing and compare the shadow lines under the noses from a low view.

## Diagnose a pinched bevel on a curved bracket

Round one depth edge of a disposable box to define a quarter bend. Extract just one open side chain, including the straight ends. Extrude in profile to form a strip, then extrude the strip through its depth. Square both bearing ends against the wall and balcony. Check from the side as well as along the wall. This is a visual fit check for a scene prop.

**Check width through the bend.** Translating the whole arc diagonally can make the middle wider than either end. The local perpendicular separation is the absolute dot product of the translation with the unit normal to the segment. A shift of 2 cm on each axis gives 2 cm on the straight runs but about 2.83 cm where the normal follows that diagonal. For a circular bend of radius R and constant inward width w, use a concentric arc of radius R − w with 0 < w < R. Extend the straight portions tangentially.

**Check a single bad tip before rebuilding.** Inspect both depth layers in wireframe. A canceled move after extrusion can leave a zero-length edge. On a working copy, move one suspect vertex briefly and undo. Inspect for another point at the same location, sliver faces and internal walls. Merge one verified pair at the center if both may move. For a larger selection, limit Merge by Distance to the affected end and use a threshold smaller than the shortest intended spacing. Check the removed count, normals, boundary edges and the bevel at its original width.

If a rebuild is necessary, duplicate a closed planar section halfway through the depth, separate it, inspect the boundary, fill once and extrude. A section can inherit duplicate points from the original. If the defect returns at exactly the same tip, inspect the profile before changing the bevel again. Check both contacts and the neighboring window before copying the bracket.

## Read small accents in section

For a projecting chimney cap, cut a shallow band just below the top, select the side faces of that band and extrude along normals. Keep the top out of the selection. Check the corners and underside before beveling. Space the pots from above and verify their bases after scaling in height. A high camera may reveal a closed cylinder where a hollow rim is needed.

For a raised circular detail on a door, inset the front disk and recess the center. Select the two exposed borders of the raised annulus for a small bevel. Keep the recessed floor and its boundary out of that selection. If moving the door face swallows the accent, restore the intended projection relative to the leaf and inspect from the hinge side.

## Recess steps between porch posts

1. Mark the stair width with two loop cuts across a simple closed porch slab. Constrain the spacing adjustment to the width axis. The front edge must stay straight under the posts.
2. Select the vertical front face between those cuts. Use Extrude Manifold to push it back, leaving a landing at the threshold. Check the underside and side returns for unintended intersections before adding levels.
3. For three equal rises, add two evenly spaced horizontal cuts across the recessed riser. Extrude the lower two bands forward as one region by one tread depth. Deselect the upper band of that pair and advance the bottom band by one more tread depth. Three risers give two intermediate treads and the porch landing.
4. In section, verify that the two tread depths fit within the recess, that each tread is level and that the last riser meets the landing. Check the approach at ground height. If a stair clips a post or leaves a gap under the door, revisit the bay or landing before adding trim.

## Keep the approach visible from a low camera

1. Draw both sides of the route in plan and mark the bottom stair, junction and each turn. Hatch the areas that can rise. Start with a shallow channel and raise the shoulders in broad passes. A high bank can help cover the far edge of a plane yet hide the landing from a low camera. Check both silhouettes before detailing either.
2. Use a working copy before Dyntopo. It can discard UVs, colors and other attributes. Finish major terrain edits before painting distribution masks. In Relative Detail the size is measured in screen pixels. A close pass can make a much denser patch than a distant one. Check the mesh when switching from an overhead view to the camera.
3. Keep the active camera, ground and building controls separate. In the default keymap, Numpad 0 toggles the camera view. Confirm the border and active object before moving anything. G translates the selected camera and R twice rotates it in trackball mode. Check verticals for accidental roll. Trackball rotation creates no target object.
4. Compare lens settings with the camera still. With a fixed sensor fit and aspect ratio, going from 30 mm to 25 mm shows 1.2 times the width on a plane parallel to the sensor at the same depth. Changing position also changes foreground parallax. Record the focal length separately from aperture and viewport zoom. Judge only what falls inside the border.
5. For a static building, select the assembly roots, then the Empty last. Use Ctrl+P → Object (Keep Transform). A cube display can outline the building but enclosure alone creates no relationship. Check the Outliner and test a small turn about vertical. Every fitting should follow, while the ground and camera stay fixed. Cancel the test and compare the original positions.
6. Restore the terrain and look from above, from the side and through the camera. After any turn, check for floating posts and a buried stair. Reduce a foreground crest with broad Grab or smoothing strokes, then refine the landing locally. Undo a sharp fin or a deep notch before continuing. Check the near and far silhouettes at each bend again after planting. The still composition cannot prove clearance for an animated character.

## Check the ground, then the roots

Before populating a slope, sample a crest and its shoulder on the evaluated support and in a rendered depth pass. Move the emitter by one measured offset. Compare a root with its nearby surface before judging the movement of the crown. If the final support moves but the roots stay put, inspect the order of the deformation and distribution steps. For a density issue, measure the area in the space read by the scatter. See [Scene review](scene-review.md#the-scatter-drifts-tips-or-grows-too-dense).

## Check ground detail before covering it with plants

Check the unplanted approach from the intended low camera. Include a nearby patch, a step at the building and the dirt at the horizon. A pattern that looks plausible near the house can read as large repeated stains in the foreground. Check the eave from below as well. An intended plant layer may leave a bare strip in silhouette.

1. Record the actual assigned slot after dropping a saved asset. Compare its graph with the saved material and the finished scene. A thumbnail, a working material name and a final material name can all differ. Record the image names or packed identifiers before identifying a substitute or reporting a missing source.
2. Trace each coordinate path independently. A simple dirt asset may use implicit UVs. A finished terrain can use **Generated → Mapping** for dirt and **UV → Mapping** for rock. Scaling the UV island then changes only the latter branch. On an authorized copy move one island by part of a repeat and undo. Watch one dirt landmark and one rock landmark. Zooming the UV editor alone changes neither.
3. Follow the surface blend and height all the way to their outputs. A painted red channel can mix two Principled surfaces while a rock image feeds Displacement directly. In that case the mix does not confine relief to exposed rocks. Inspect the height route for a separate mask before changing the paint.
4. Where a new design requires the same mask for relief, check which end selects rock. For a rock weight **w** between 0 and 1, use `Midlevel + w × (Height - Midlevel)` for the scalar height input. At zero weight this produces zero offset. Multiplying raw height by zero would push the ground down when Midlevel is positive. Preserve authored routing on a reference. Inspect contacts again after displacement and before distributing plants.

## Paint a path with one channel of a color attribute

Check whether the ground material is linked from a library, locally shared or already independent. If an edit is authorized, make the intended working copy editable and preserve the source. Clearing the slot removes the assignment. Check the user count and actual datablock after making a local copy.

1. Build the two Principled branches in the same material. Trace **Mix Shader → Material Output → Surface** and check for any height link created automatically on import. Choose the mesh color attribute explicitly and paint that same layer. Connect **Color → Separate Color (RGB) → Red → Factor**. A second Principled node can be fully textured while a direct wire from the first still bypasses the mix.
2. On a test copy put rock in the upper Shader input and dirt in the lower. At full strength black gives rock and pure red gives dirt. White also gives dirt because its red channel is one. If the result is reversed everywhere, inspect the two shader sockets before repainting. Exchanging them reverses the whole blend. Swapping brush colors with **X** in Vertex Paint affects subsequent strokes. Check the swatches in the active keymap.
3. Test one dab by a step and another along the approach. A high plateau followed by a steep falloff can leave a stamped edge. Lower the shoulder and taper toward zero. If edges still follow large triangles, inspect mesh density and the attribute domain before changing image resolution. Preserve painted attributes before any topology changes.
4. Build up the bend and the landing in short passes. Check the camera crop and verify that the path reaches the first tread. Inspect the surface blend separately from the displacement route and the planting masks. A working paint stroke only proves the branch it controls.

## Preserve a planted reference

1. Record the camera, crop, color transform, lighting and scene version. Keep the source framing for the first comparison. A portrait adaptation belongs in a separate file.
2. Trace each scatter system to its emitter, painted weight group, library path, linked data names and active level of detail. Verify both the asset identifier and the variants. Two libraries can have the same filename and different contents. A working scatter add-on alone does not provide the plants.
3. For a repair, compare the original and reopened copy. Check vertex order, per-vertex group weights, visibility, scale, density, random seeds and normals on sloping surfaces. Preserve shared masks. Changing one can move multiple plant species at once.
4. After all dependencies are present, inspect equal-sized crops at the path edge, foreground, roofline and wall. Check blade size, exposed ground, overlapping leaves, shadow contact and the visibility of the route. Keep exposure and camera fixed. Separate differences in the raw render from any grading or retouching on the final reference.

## Diagnose a GScatter 0.12.0 reference

Use this checklist when reading a scene made with GScatter. Keep the recorded engine and linked models for a matching comparison. The Geo-Scatter controls below belong to a separate workflow.

1. Read **Emitter** twice, once after choosing the terrain and again after selecting the plant sources. If the field now names a plant, restore the intended receiver before **Scatter selected**. A blank system list can simply mean the sidebar is showing a different emitter. The tooltip offers Ctrl-click for individual systems. Verify the resulting row count and receiver.
2. With a single small area in view, record **Distribute On Faces** density, minimum distance, seed and viewport percentage. Hold the seed and preview percentage steady. Set the plant's **Scale → Main** against a familiar feature such as a stair. Raising density adds points. Enlarging plants can hide bare ground while making leaves too big.
3. For spatial control inspect **Distribution → Add Effect Layer → Weight Mask**. Check the blend mode, influence, invert state and exact **Weight Map** group. With Multiply at full influence, an empty map can make the plants disappear. Check for an assigned group, enter Weight Paint on the emitter and test a small positive patch before increasing density. The weight overlay and a red channel driving path materials are independent.
4. Paint the visible banks around the path. Check the camera and an overhead view after a few strokes. A stroke near the horizon can reach much farther than expected. Reduce spill with the inverse brush after checking its direction. Confirm that the mask layer still exists after undo. Losing the layer can bring plants back across the entire path.
5. Leave paint mode and inspect the shaded view at camera size. Check the tread, both path margins, shadows and coverage at the edge of the crop. For a moving camera include every framing and any off-screen plants needed for shadows or reflections. Save a copy of the weight group before editing one shared by several systems.

### Check what the mask actually changes

Record a row per system with emitter object, source variants, effect tab, layer, weight group, blend, seed, density and main scale. A layer suffix and a group suffix can differ. A group named `Group` on a roof is independent of a group with the same name on the ground.

- Under **Distribution**, inspect which parts of the surface admit points. Under **Scale**, inspect the size assigned to generated instances. A patch with no visible leaves can still contain points. Inspect evaluated point counts separately before claiming a performance saving.
- Reuse one emitter group when two grasses must recede together. Give flowers a separate group for pockets beside the steps. Give creeping stems short connections between larger patches and place loose leaves on a broken strip along the path. Check the resulting opening at camera height. Keep walking clearance independent of cosmetic scatter.
- When auditing an existing file, list every consumer before changing weights. Compare the number of vertices with both weights above zero and again at a stronger threshold such as 0.5. This distinguishes overlapping falloffs from a common dense center. Vertex counts depend on tessellation. Estimate area from face areas and interpolated weights if area matters. Verify the saved scene's routing again after a working demonstration.

### Diagnose grass spilling over a roof ridge

1. Identify the main pitch, rear pitch, dormer and trim from above. Check the underlying emitter in Edit Mode. A small dab that stretches up a long face while the same brush behaves well on a curved eave points to uneven vertex spacing. Density adds plants without adding weight samples.
2. On a separate editable copy preserve the original topology, UVs and masks for comparison. If the mesh can change, inspect loop direction and add resolution across the stretched direction first. **Subdivide** on selected faces edits the mesh directly. Check the back selection, ridge boundary, shading, UVs and interpolated weights before proceeding. Leave bound or topology-dependent originals intact.
3. Inspect the far pitch in profile after painting the near one. A ridge vertex shared with a long rear face can carry a nonzero value well onto the hidden side. For an explicit stop, inspect the first row beyond the ridge and verify its weights numerically. Where topology permits, a nearby support row with zero weight shortens the transition. Check the actual brush and keymap on one reversible stroke.
4. Inspect both **Distribution** and **Scale** before repainting. A mask added to Scale by mistake can still use the same group after returning to Distribution. If both consume a fading weight, plants may become fewer and smaller together. Test the two effects independently on a copy. Check from behind without the weight colors and distinguish remaining stems from tips reaching over the ridge.
5. Check the camera again with the completed ground systems visible. Record viewport eye and render visibility separately. A viewport-only hide can make the terrain look empty during lighting review. Confirm that trim changes leave roots in contact and the outline of the eave readable.

### Diagnose growth inside a dormer

When a small plant test points into a window, check the receiving faces and the direction of growth independently. Work on a copy.

1. Isolate the cap and inspect a cross section. If a return or soffit also takes paint, select only the outer skin. In the default mesh keymap, Ctrl+Shift-click can use **Pick Shortest Path** with **Fill Region**. Check the actual region at both ends. Shift+H hides unselected geometry. Use **P → Selection** to separate the patch while keeping the backing.
2. If plants still point inwards on that skin, inspect **Face Orientation** from outside and below. Check source axes, negative transforms and alignment to surface normals. An open strip may have no unambiguous inside. For verified reversed faces use **Alt+N → Flip** on those faces alone. Compare the same small patch on both sides before repainting the arch.
3. Keep separate receivers where the reference uses them. If a single receiver is required, inspect modifiers and identically named weight groups first. Make the intended receiver active last and use **Ctrl+J** in Object Mode. Joining leaves distinct vertices at a seam and can discard settings from the other object. Verify the emitter, weights, UVs and underside again.

### Recover missing flowers from a wall mask

- Trace the installed source from package to linked directory, variant and level of detail. Distinguish one Blender `.gscatter` package from a full environment and from FBX or Alembic downloads. A cached thumbnail can predate the install. Distinguish **Add to Scene** from **Scatter Selected** by checking for a new system on the intended wall and verifying the linked source.
- If a painted **Distribution** patch has no visible plants, look for a second multiplier under **Scale**. Clearing the group field can leave a blank layer at full influence. On a diagnostic copy record its settings and try zero influence on that layer alone. If the patch appears, resolve the scale assignment before increasing density. Restore the recorded state for comparison.
- Keep the painted boundary fixed and vary a multiplicative texture above it for irregular pockets. Record its ramp, scale and seed independently of the point seed and plant scale. Test roots at a door jamb and inspect leaf tips at the step. Correct overhang with size or more clearance. Change texture scale for patch frequency. Judge bloom size with the ground and roof visible.

## Frame a waiting animal with trees

1. Give the animal a destination to watch. Check the muzzle silhouette against the path at delivery size. Preserve a clear route through two foreground clumps. From above, leave room between the house and tall crowns. In camera, smaller trees can close a thin gap at fence height without hiding the roof or competing with the face.
2. For a multipart tree select foliage and branches, then the root object last. **Ctrl+P → Object (Keep Transform)** preserves placement. Move the root and cancel to test following. Children can follow without being selected. Before **Shift+D**, select the entire intended hierarchy. Check that the copied crown follows the copied trunk and the source stays still.
3. Check the collection membership of all parts. Toggle the group and look for orphan leaves. Inspect in plan for spacing, in profile for roots above the slope and through the camera for a branch crossing the subject. Recheck an arranged final file from scratch if it differs from the demonstration.

## Read low sunlight against planted ground

For a **World → Background → Sky Texture** using **Multiple Scattering**, record the Sun Disc state, altitude, view transform and exposure. Fix the camera and plant seed. Inspect the shaded bank, the lit bank and a dark recess under the roof in every comparison.

1. Set elevation for shadow length. Rotate the sun to place a shadow against a path edge or step. Follow the moving shadow across the frame before judging the colors of the plants.
2. Tune angular **Sun Size** for the width of the shadow transition. Judge both a post close to the ground and a distant roof shadow. A very large disc can wash out the direction cue. Record **Sun Intensity** separately from the strength of the entire **Background**.
3. Change **Air**, **Aerosols** and **Ozone** individually. Compare the porch highlights and shaded foliage after each update settles. Inspect a neutral material in both regions before changing the leaf shader. Keep the chosen values with the lighting setup. Do not transfer a sky parameter described as density into a scatter system.

## Check fog coverage and a dark preview

- Keep the shot visible beside an orthographic layout view. Use a closed mesh to bound the medium. Fit the footprint from above and inspect height from the side with the tallest trees visible. Check the foreground path, camera travel and distant crowns in wireframe. A boundary crossing the shot can produce an abrupt change in haze. Record which plants were hidden during setup and restore them for review.
- For a fog-only material connect **Principled Volume → Material Output → Volume**. Check that Surface is empty. If the camera goes dark, wait for viewport sampling to finish. On a separate diagnostic copy compare zero density with a small positive value under fixed exposure and lighting. If the subject returns, tune density for the actual distance through the medium. If it stays dark, check the camera, surface socket, overlapping volumes and lights.
- Compare a nearby face with a distant trunk. First tune the loss of distant contrast. Then hold density fixed and compare anisotropy at zero and a positive value with the same sun direction. Positive values favor forward scattering. Judge the silhouette in the resulting light. Raising anisotropy alone cannot guarantee more visible depth.
- For interactive checks, confirm whether the active sample field belongs to **Viewport** or **Render** before changing it. Record both limits, adaptive thresholds and denoisers separately. Confirm final quality with the intended settings once the framing and lighting are stable.

### Arrange shadows in three depth zones

1. Mark the near ground, action area and far silhouettes on the camera view. Place foliage so its shadows interrupt bright foreground patches while the approach stays readable. In a moving shot check where those shadows cross the eyes. A dark foreground can work for an approach and fail after the animal walks into it.
2. Keep the clearest contrast on the subject. Reveal a strip of the side plane of a building with a slight turn and compare the outline against the front view. Check projected ear and tail positions against the newly exposed side detail.
3. Leave physical distance to the rear trees. Use atmosphere to reduce their contrast. Compare with the same planting and exposure. Turning an entire grove on at once changes occlusion and shadows too. Verify camera depth of field independently before attributing a soft background to lens blur.

### Audit the final still

- Read settled fields after confirmation. An extra zero in density can hide the entire subject. If a number grows unexpectedly, select the whole value, replace it, commit and click away. Recheck the field name and value after the viewport responds. **Render → Max Samples** is a ceiling. A lower noise threshold can require more work within that ceiling.
- Confirm active camera, frame, image size, percentage and pixel aspect. Inspect **Render Region**, its bounds and **Crop to Render Region**. Verify the saved dimensions before handing off masks or aligning a paint layer.
- Distinguish an interactive preview from **Render Result**. Record synchronization, sampling and completion separately. An initial delay on geometry or shader setup does not establish the total render time. Compare repeated runs only with the same scene, device and settings.

## Botanical environments with Geo-Scatter

Use Geo-Scatter for new detailed planting. Record the Blender version, add-on version, source libraries, model identifiers and texture paths separately. The seasonal study used Geo-Scatter 5.6.4 in Blender 5.2.6 LTS with Scatter Pro and Gardener Pro. Check the actual project requirements before loading a reference. Preserve its engine and assets. Report any missing dependency and pause the affected render until the original is available or the owner approves a specific change.

1. Keep the original scene intact. Work on a copy and lock the camera, lights, ground and color transform. Separate surface cover, mid-height plants and silhouette trees into independent systems.
2. For loose planting, use weighted model choices and scale variation. Follow surface normals for ground cover. Limit the elevation of taller plants and check their angle against the skyline. Save the seed and inspect the shot at thumbnail size.
3. For a fixed composition, start with an empty system in **Manual Mode**. Use **Import from .Csv** in the Distribution menu. Match each `instance_name` to its exact model in the palette and choose **Instances → Assign → Manual Indexing**. Check one of each variant before importing the full set into an empty layer.
4. For the seasonal setup, we used world positions, Euler angles in radians and scale relative to the prepared models. Check the emitter’s coordinate space and account for transforms already applied to the meshes. Check for extra offsets, rotation or scale variation that would move imported points a second time.
5. Save a new file, reopen it with automatic script execution disabled and check links, packed images and evaluated instances per system. Compare each fixed point against its intended model, position and scale. Inspect the skyline, edge gaps and contact shadows at the same crop. Keep paid libraries, private scenes and placement files outside the shared gallery.

### Diagnose a roadside planting strip

Preserve the position and scale of the camera and a known object such as a lamp post. Verify the assigned strip in Geo-Scatter, its dimensions and coordinate space. Try one representative tree on an editable copy before filling the strip. Identify the symptom first.

| Observation | Check | Decision |
|---|---|---|
| One trunk fills the frame | Compare original plant dimensions, object transforms, parent scale and an evaluated instance beside the post. | Resolve the source transform on a copy before tuning density. A normalized emitter can still distribute an oversized tree. |
| Plants are the right height but the path disappears | Check **Distribution**, area, density units and masks on this system. | Start with an estimate of usable area in square meters times instances per square meter. Check actual counts after exclusions and preserve gaps visible in motion. |
| Every crown has the same outline | Compare silhouettes across the camera path with a fixed seed. | Allow broad spin around upright trunks and limited tilt. If the large branches still repeat, inspect the available approved variants. |
| A second layer hides the first | Inspect **Default Scale**, **Random Scale** and the probability separately on each layer. | Set the base height first. Adjust variation and its probability once spacing reads clearly. Verify trunk contact and clearance below the crowns. |

Scrub the shaded view after adding the canopy. A convincing static shadow can obscure a face for half the shot. Compare the brightest opening and deepest shade with the same exposure before replacing the light.

## Cloverbank controls

The included generator produces a fictional sod-roof cottage with an arched plank door and two round windows. The optional integer seed controls decorative variation. The default is 31. Use a separate output directory for each run. Use `--build-only` to save the scene without rendering.

| Collection | Editing pass |
| --- | --- |
| Meadow and distant valley | Adjust horizon, far trees and cloud silhouettes. |
| Cloverbank cottage | Edit the entrance, roof clearance, stairs and window trim. |
| Garden and lamps | Move the pools of light and frame the route. |
| Border flowers | Simplify edge detail for small displays. |
| Portrait layout | Check the 9:16 camera and two non-rendering position marks. |
| Dappled shade | Control shadow-only shapes, which stay hidden in the viewport. |

The near and far marks sit on the centerline at Y values of −4.1 and −0.8. The example checks framing at 0.68 units to either side and 1.65 above each mark. These are test dimensions. Enlarge the envelope for ears, tails or wings and check intermediate poses. An unobstructed camera ray at two marks does not guarantee collision-free movement.

## Before integration

1. Add a scale proxy to a copy and check the entry animation at both marks and during the turn. Check the mouth, eyes and feet against the background.
2. Overlay the actual controls and platform insets in the target client. Repeat for wider and narrower aspect ratios and each supported reading direction.
3. Compare a baked background with a simplified 3D set on hardware. Measure memory, frame time and silhouette quality before choosing. The full procedural study uses many scenery objects and Cycles materials.
4. Keep the editable source and one matching reference frame. Record the Blender version, camera, seed and render settings. Do not distribute third-party learning assets.
