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

## Protect a neighboring surface

When the inside of the thigh sits near the belly, rotate through the gap in the footage. Identify both surfaces before inferring which one moved. Use the same reasoning for the upper and lower lip or the eyelid and eyeball.

1. A **Face Set** labels part of the sculpt mesh. An Edit Mode selection gives an edge-defined region. Painting a set in Sculpt Mode lets the operator revise its extent. The colors are an overlay.
2. **Visibility** helps inspect one region. Separate eye objects can remain visible when part of the head is hidden. Check the active object and outliner.
3. A **painted mask** protects the darkened area. A box, lasso or line can select a broad area. Inspect the far side and the front-face setting before concluding which vertices are protected.
4. **Face Sets auto-masking** uses the starting region of a stroke. **Face Sets Boundary** is a separate control. Check which option is actually enabled. Region colors may remain after the automatic restriction is removed.

A strong comparison keeps the view and brush footprint similar and follows the neighboring ridge before and after a stroke. If the colors are unchanged but the ridge moves, the colors alone never established protection. Preserve intentional lid thickness and a clean contact line. Confirm closure separately in [the rig](rigging.md) when an appropriate recording or file exists.

## Trace the fitted mesh

A spoken instruction to clear geometry is ambiguous. Check the mode, active mesh and surviving reference in the next image. In the observed workflow, the operator empties a separate plane in Edit Mode. The high-resolution animal remains visible. Never interpret this as permission to delete the reference.

1. **Projection.** Record the snap target, source element, target filters, individual projection, culling and affected transforms. The demonstrated configuration uses Face Project with individual elements, the active reference point and Move, Rotate and Scale enabled. Face Nearest is a separate choice. Observe a vertex from another angle. A point can coincide with the outline in profile and still be floating in depth or attached to the opposite side.
2. **Connectivity.** Extruding a point creates an edge. Extruding a connected row can create a strip. Inspect unfilled boundaries separately. Filling three vertices creates a triangle. Trace what happens to any later loop at that junction. A dark patch over a detailed reference can also be an overlap between surfaces.
3. **Spacing.** Local cuts can split a wide band. Subdivision can preserve the ratio between crowded sides and a sparse center. Check where the new vertices sit before assuming that the higher count solved the problem.
4. **Relaxation.** Identify the working object again before interpreting Sculpt Mode. In the observed sequence Shift with Slide Relax redistributes the patch. The same modifier with a different brush can mean ordinary smoothing. Check which selected vertices are projected back onto the reference after returning to Edit Mode.
5. **Stop at the evidence.** A fitted flank proves a local relationship. It leaves the seam, eyelid loops, texture distortion, hair attachment and bending unverified. Keep those questions open. For a moving subject, intentional density at a fold may be essential. Avoid applying uniform spacing across a facial boundary by default.

See [anatomy](anatomy.md) for landmark priorities and [surface continuity](surface.md) for texture and export checks.
