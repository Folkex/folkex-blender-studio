# Eye construction and socket fit

Use this guide to read a recorded sculpt or inspect a supplied file. In study mode follow the existing views. Flag missing views or motion for later review. A gray eye can reveal contour, contact and symmetry. An assessment of gaze needs a visible iris or an independently verified direction.

## Locate the cause before adjusting the expression

| Symptom | First comparison | What would change the diagnosis? |
| --- | --- | --- |
| Eyes seem far apart | Compare inner corners, exposed centers and ear attachments in a matched front view. | A wide bridge can hide the inner parts of both spheres. Check the full circles in wireframe. |
| One eye looks smaller | Compare both globe diameters in an aligned view, then the exposed lid openings. | A difference confined to the far eye in a turned view can come from the bridge hiding it. |
| Eye looks pasted on | Follow the upper lid across the side of the globe and compare the depth in a top view. | A shallow socket and a forward globe can produce the same front outline. |
| Iris appears flat or missing | Identify both surfaces in wireframe and check the shading mode. | A solid outer shell can hide a detailed inner mesh. Color, transparency and reflections require separate evidence. |
| A second eye appears in the wrong place | Check the origin, local axes and Mirror Object field before judging spacing. | A reflection through the source eye can overlap it. A tilted plane can shift the copy in height or depth. |

## Isolate an eyelid that lifts at mid-blink

Record the center of the globe and the pivot used by each half of the lid. Sample the inside wall and the leading edge before and after adding thickness. A small pivot error can send one into the globe as the other lifts away. Check [the full sweep and follower range](character-and-shot.md#a-feature-slips-during-an-expression) before editing the neutral pose.

## Read the globe from the pole outward

1. **Find the socket.** Track the brow, cheek and jaw turn under the coat. A shallow depression locates the opening. A [surface-projected 3D Cursor](https://docs.blender.org/manual/en/3.6/editors/3dview/3d_cursor.html) lands on the visible surface, so treat it as a starting point. Compare the proposed center from a perpendicular view. The [Snap menu](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/snap.html) moves the selected sphere with Selection to Cursor. Cursor to Selected moves the marker.
2. **Read the input mapping.** In the [right-select keymap](https://docs.blender.org/manual/en/4.4/editors/preferences/keymap.html) left click can place the cursor even with Select Box visible. Check the status bar for Set 3D Cursor and Select. The usual left-select shortcut is Shift+RMB. A pointer over a socket establishes neither which object is active nor the center depth.
3. **Find the poles.** Look for the fan of triangles on a UV sphere. A quarter turn in a side view can bring a pole around to face the muzzle direction. Verify the concentric loops in an oblique view. A round silhouette alone gives no evidence of the rotation. Record the later aim of the globe separately.
4. **Trace two surfaces.** Identify the duplicated sphere and the one hidden while the other is edited. Use neutral labels such as inner surface and outer shell. A teaching term for a layer describes its role in this model and may be anatomically imprecise.

| Inner surface | Outer shell |
| --- | --- |
| The front cap retreats along the selected region's normal. Look for a shallow dish in profile. | The whole copy grows slightly. Its front cap then advances. Look for a rounded projection in profile. |
| A loop cut and slide set a circular boundary. An edge bevel on the outer iris ring adds a narrow transition. | An extra loop between existing rings controls the curve. Inspect the transition into the globe and a second bevel near the pole. |
| Check the selected ring against the pole. A bevel on the wrong ring changes the apparent iris diameter. | Follow the gap around the circumference. A small uniform enlargement alone cannot establish clearance after local edits. |

Normal orientation controls the direction of the gizmo. Median Point places its center at the selection. Smooth proportional editing controls how neighboring vertices follow. Check all three. An overly broad falloff can carry the surrounding globe along with the cap. Verify the profile after the operation ends. Keep temporary distances, bevel widths and scale previews out of reusable presets.

## Trace the joined object, mirrored eye and sculpted head

- **Geometry.** [Join](https://docs.blender.org/manual/en/3.6/scene_layout/object/editing/join.html) in Object Mode keeps the active mesh object. Two entries becoming one establishes an object count. It gives no proof of welded vertices. Check that the two nested surfaces still move together during a placement edit. Do not assume the other object's modifiers were transferred.
- **Eye pair.** Trace the source globe in top wireframe. Translation changes its depth and lateral position. Rotation changes which way its pole faces. Check the result in solid view. With an empty Mirror Object field the [Mirror modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/mirror.html) uses the object's origin and local axes. An X reflection matches the intended pair only when its plane agrees with the facial midline.
- **Head.** Sculpt X symmetry on the head affects the socket strokes. It can leave both separate globes stationary. Verify the active object and mode after each change of selection.

In a centered, unparented example, [Apply Location](https://docs.blender.org/manual/en/latest/scene_layout/object/editing/apply.html) moves the object's origin to the world origin while preserving the placed base geometry. Clearing location would move the object. Check rotation, scale and the evaluated mirror result separately. A parent, rig or off-center face needs its own assessment. A mirror origin between the eyes also makes a poor pivot for rotating one eye in place.

## Check a spacing correction

Observe the inner and outer corners first. In profile compare how far the upper and lower margins project along the muzzle. An upper rim that leads the lower rim in one reference is a pose-specific observation. Keep the groove along the bridge separate from the small inner corner. Inspect the lower rim from a grazing angle for a bright ridge or abrupt gap.

Trace a correction through three states. After Grab on the head the opening may have shifted over a stationary eye. After an Edit Mode move on the eye the exposed area may change again. Check whether the orientation switched from Normal to Global and whether the red axis runs across the face. Finally, compare both corners and the underside of the socket after the artist returns to the head.

For a symmetric pair with centers 36 mm from the facial plane, moving the source 2 mm inward should reduce the full separation from 72 mm to 68 mm. The visible gap between lids can change by a different amount. If the head turned or the view zoomed, compare distances normalized to the same stable landmarks. Avoid using ear tips that moved in the same pass.

Report globe spacing, lid contact and gaze separately. Check blink closure and clearance through eye turns only when motion evidence exists. See [rigging](rigging.md) and [facial landmarks](anatomy.md).

**Read the sign of a small move.** In one frontal view the red arrow points left on screen. With the center plane between the eyes, a selected source on screen right moves outward under negative global X. Confirm the local mirror plane and object transform before applying that interpretation elsewhere. A Smooth size of 3.5 mm beside a translation of −0.7 mm describes influence and displacement separately. In an aligned symmetric pair, a confirmed 0.7 mm outward move on one side would add 1.4 mm to center separation. Use the settled value if available. A drag can reverse before the header disappears.

## Did fitting the lid change the expression?

1. **Save the frontal comparison in the notes.** Find both corners, the apex of the upper arc and the lowest point of the lower arc in the last accepted view. Record the opening height divided by its width. Choose fixed landmarks on the bridge to recover the view after orbiting.
2. **Read depth in profile.** Compare the forward reach of each lid where it crosses the globe. In a nearly tangential view from below, look for a long flat shelf, a sudden notch or a bright band interrupted before the corner. Follow the contact through a small turn. Darkness beneath a rim can be a shadow. A visible gap requires independent evidence.
3. **Return to the same front view.** A deeper recess under the upper rim can coexist with a rounder opening. For example, if a 40 px opening grows from 16 to 21 px high at constant width, its ratio rises from 0.40 to 0.525. Use the prior expression as a comparison, with no universal target ratio. Compare the corner heights as well. A uniform lift of both lids can leave the ratio unchanged.
4. **Locate the edit before proposing a fix.** Check the active object and whether the globe stayed fixed. If only the head changed, trace the path of the lid margin over the globe. Recheck the frontal arc after the last undo, smoothing pass and local Grab adjustment. Then inspect contact again from below. Report which view recovered and which is still missing.

Spoken location names can be ambiguous. If a narrator describes a hollow “in the middle of the eyes,” check where the brush lands. A stroke descending from the forehead along the bridge between the sockets gives no reason to indent the globe. Likewise, a change to the brow silhouette in profile may alter perceived eye height while the eye object stays in place.

## Diagnose a stern look before changing gaze

Match the head turn, pitch and roll. Trace the exposed opening on a reference with the intended expression. Start at the corner toward the ear, follow the upper margin to the nose side, then return along the lower margin. Mark only places where the direction changes appreciably. Ignore the edge of dark fur, the pupil and any secondary crease.

One opening can be described with six landmarks. Two are the corners. Two describe a shallow upper run followed by a steep turn toward the nose. Two describe a low, flatter stretch and a quicker rise toward the ear. A different eye may need fewer or more. Compare the traced shape with the actual lid contact on the globe. A polygon explains direction changes. Its corners need no matching hard cuts in the sculpt.

Quantify the slant using the rise of the ear-side corner divided by the horizontal span between corners in the same view. For example, an 8 px rise over 40 px and a 6 px rise over 30 px both give 0.20. If this agrees yet the expressions differ, compare where the upper margin turns down and where the lower margin is lowest. Check the brow in the full face and the lid edge from below before blaming globe orientation. A neutral gray eye without an iris gives incomplete evidence of gaze. Use the intended character reference for the target expression.

**When the slant and height agree, compare the bend nearest the nose.** Follow the upper run from its high point to the place where it turns down, then follow the short descent to the inner corner. In a matched view, lowering just the bend steepens the upper run and shortens the remaining drop. Moving the corner with it can preserve the drop but change the overall slant. Check the short return on the lower lid as well. A large Grab footprint can reach both margins. Compare the full face before judging an isolated jagged corner. A high polygon count across the head gives no measure of how many edges cross that corner.

## Did the eye turn, slide or change shape?

Read the viewport in order. The same shot can contain three different corrections.

1. **Rotation.** Trace the center of the concentric rings against the center of the globe. Inspect the selected mesh, both layers if present, the pivot and the mirror plane. In Blender 3.6, pressing R twice enters [Trackball rotation](https://docs.blender.org/manual/en/3.6/scene_layout/object/editing/transform/rotate.html#trackball-rotation). Look for the header to change from one rotation value to a pair of Trackball values. Global may already be the transform orientation. Trackball has [no axis lock](https://docs.blender.org/manual/en/3.6/scene_layout/object/editing/transform/control/axis_locking.html). A turn about an offset pivot can also displace the globe.
2. **Translation.** Find the first frame after the rotation closes. Use it as the starting point for the next drag. A red guide with a distance readout can appear while the eye is still orange. Check the center against the bridge and the ring pattern against the globe. A changed center with the same ring direction suggests translation. Do not treat the distance as a third angle.
3. **Lid work.** When the active object returns to the head in Sculpt Mode, track the two lid corners against the globe. The amount of visible eye can change without a new eye rotation. Compare the lower rim after smoothing. Check aim only if the pole or iris is visible again.

If the globe is partly hidden and the wireframe never reveals its center, report the change in visible rings and leave the exact pivot and displacement unresolved. A smooth gray pair at a distance can support a judgment about expression while leaving convergence uncertain.

## Does the gaze survive the paint and the cover?

Compare the exposed inner eye, the fitted pair without the cover and the complete face with reflections. Match the view, light and lid opening across checks. Record which stage first changes the apparent aim.

1. Identify the faces in each material slot on **both** eyes. For a temporary vertex group mask check the polarity by looking for the recessed iris. If only the smooth cap remains, inspect the selection and inversion. Restore the cover after the paint check.
2. Use the pole and radial loops to place the pupil. Hide wire lines to identify real painted spokes. After rotating the painting canvas, reset it and inspect the pupil at reduced size. Check its width against the opening between the lids on the head. An isolated disc can hide a pupil that reads as a pinprick once installed.
3. Separate the dark center, the main iris and the dark outer rim. For a warm eye, concentrate saturated flecks close to the center and leave a quieter, lighter band farther out. Vary a few edge peaks with random tip rotation per dab. Trim detached dark loops. Reveal a Soft Light texture through a black mask only where it reinforces the color. Leave the moving catchlight to the cover. Inspect the pale return around the iris in an extreme sideways glance.
4. Preview channels of the paint individually when deriving relief. Choose the one that resolves useful marks. Remap it on a separate branch into Bump Height, lifting the dark end if the pupil boundary looks carved. Compare the matte inner eye with and without relief before adjusting the cover.

### Enlarge a painted iris while preserving the pupil

1. Recheck with brows, lids and fur visible. Match head scale and angle before comparing the width of the amber ring to the lid opening. Record the pupil diameter and center separately. If the disc only looks flat, try a restrained Soft Light pass over existing darker sectors before changing scale. Toggle it at viewing distance.
2. Keep an untouched source. Hide an original-size upper copy and scale a lower copy proportionally around the pupil center in the paint file. Restore the upper copy with a transparency mask. Keep its original pupil and enough of the inner iris to cover the enlarged pupil underneath. Fade the mask into the larger ring. Inspect for a second dark rim, a halo and center drift.
3. Reload with the same camera and compare both eyes at face size. If a lid edge is harsh, test the contact independently of the iris scale. A dark band painted on a turning globe travels with the gaze. Check an upturn, sideways glance and blink. If the band floats away from the lid, move the correction to the lid or a contact effect that follows it.

### Adjust the apparent iris size in the UV editor

If a painted ring looks small under the lids, confirm which UV island drives the visible iris. Save the current UVs and a straight-ahead view. Keep other regions out of the selection, including any second eye that needs a different adjustment. Check whether the eyes share image space.

1. On a radial layout, select the central UV vertices and grow the selection by rings. Set the pivot at the pupil center. Reduce the selected UV radius slightly with Smooth proportional editing. Keep the influence inside the intended island. The surface now samples a smaller part of the image, so a painted feature can appear larger.
2. Recheck the pupil, limbal ring and outer UV spacing. The pupil may enlarge too. If the design fixes its diameter, restore the UVs and use the separate painted pupil method. Avoid squeezed rings or a visible kink where the falloff stops.
3. Inspect both eye corners in the intended gaze before darkening exposed white. Check the lid opening, eye aim and reference first. An eye design that shows white for expression needs that contrast. Review a sideways glance and a full blink before accepting any darkening on the rotating surface.

### When the covered iris looks muddy

- **Soft everywhere.** Confirm the cover is back in view and assigned correctly. In a transmissive Principled setup restore full alpha before evaluating transmission. Check surface roughness with the cover bump muted in a diagnostic copy. High roughness can blur the view even at full transmission.
- **Broken glint.** Inspect the cover's own UVs if they drive Noise Texture. Check for a stretched grid or a discontinuity at a seam. Noise Roughness changes the texture structure. Shader Roughness changes the reflection. Reduce cover bump until the highlight reads as one shape at display size.
- **Dark only inside the socket.** Let the preview settle. In a Cycles comparison, route Light Path → Is Shadow Ray to a Mix Shader factor on the cover. Put the existing cover first and a white Transparent BSDF second. This selects a shader by ray type. A clearer iris with lost depth exposes a tradeoff in the shadow treatment. Keep the original for comparison and inspect the lid shadow before accepting the change.
- **Aim shifts with view.** Compare the covered and uncovered pair from the front and three quarters under a second environment. Check refraction, tint and apparent pupil size individually before moving the eye. Repeat in the target renderer if its transmission or shadow handling differs.

## Recheck the eye after a muzzle change

A broad Grab stroke can move the bridge and eyelids along with the muzzle. The separate eye can stay where it was. In the last matched view before the stroke and the first one after it, compare the visible lower edge of the globe, the inner corner and the clearance under the upper lid. A mismatched corner calls for inspection of the head before moving the eye.

- For a **height** correction, check that the selected eye follows the vertical axis and inspect both eyes again from the front. With an aligned X mirror, a translation parallel to the mirror plane lifts both centers together. Their vertical displacement is the same as the source displacement. Their lateral separation stays fixed.
- For a **depth** correction, look along the side of the muzzle. Locate the forward direction using the nose and the axis widget. Follow the globe beneath the upper rim. An oblique inspection can reveal excessive exposure and lead to a smaller reverse movement. Check the lower lid again after the reversal.

Keep separate records for the two drags. If a confirmed move of +3.4 mm along global Y is followed by −1.4 mm along the same axis on the same selection, the net change is +2.0 mm. An orbit between those moves changes the screen direction. Verify the axis, selection and confirmation after each move. If only live preview values are available, leave the final displacement unconfirmed. A move of the whole globe also leaves the aim of its pole to be checked separately.

## Decide whether an upper lid crease belongs in the current pass

Follow two arcs independently. The lid margin meets the globe and bounds the visible opening. A second crease lies above the margin, separated by a narrow strip of skin. A dark, angular line made with Draw Sharp can briefly dominate the expression.

Compare the last view before that line, the most pronounced stroke and the first clear view after smoothing. If the crease survives an undo but fades during Shift strokes while the lid margin remains, record a deliberate reduction of detail. A frame captured at maximum contrast would give the opposite impression.

Check the result from farther away. Can the two corners and the upper arc still be located without the extra line? If the lower rim dissolves into the cheek, inspect the plane directly below the opening. Several parallel ridges from Clay Strips can soften into one supporting surface. A fan of lines drawn over a reference can describe changes of direction across that surface. It need not become a row of grooves. Defer crease depth until the opening, brow and cheek read together.
