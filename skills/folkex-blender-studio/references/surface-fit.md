# Surface fit, UVs and baking

Follow a visible fault through the asset. Keep one failing point and a nearby good one in the same view. Record the pose, evaluation level, world scale, active UV layer, triangle corners and material at each point. Compare the earliest stage that could have introduced the fault.

| Symptom | First comparison | Useful control |
| --- | --- | --- |
| A knee caves in | [Rest and bent cross sections](#a-fold-closes-on-itself) | A ring farther up the leg |
| The outline changes during cleanup | [Evaluated positions before and after one operation](#a-ridge-disappears-during-cleanup) | A protected notch in profile |
| A painted line breaks | [Both UV corners on each side of the edge](#a-line-breaks-at-an-edge) | The same edge before another unwrap |
| An atlas loses a patch | [Destination image and projection range](#an-atlas-has-an-empty-patch) | Two known source colors at different heights |
| A highlight changes | [Stored values and oriented triangles](#a-highlight-changes-on-export) | A flat normal and one unchanged triangle |

Use a copy for every destructive operation. Keep the original scene, linked data, tool versions and originals of the maps. If an input is missing, name the affected comparison and leave it open. These examples run in a source checkout with Blender 5.3. Their numbers describe small generated scenes. Set tolerances for the asset's scale and intended view.

## A fold closes on itself

Take the neutral pose and at least two bends, including the tightest one the shot uses. Evaluate the body and clothing at the same time. Follow a ring of vertices by index while topology stays fixed. Measure its enclosed area and the lengths of two paths crossing the joint, one inside and one outside.

- `hinge_rings` bends a tube around a two-bone joint. At 90 degrees the equal-weight center ring retains about 70.7% of its area under linear blending. Preserve Volume recovers the full ring area in this setup. Still inspect the inside surface for penetration. The ring says little about clearance between layers.
- `knee_fold` moves a ridge away from the hinge and repeats the bends on both sides. At 45 degrees the outside path stretches while the inside compresses. A long path can double back. Project each segment onto the local forward direction and mark any change of sign. Check the marked section from the side before changing weights or adding a corrective shape.
- `shoe_offsets` separates adding support edges from placing them. On an elliptical band with 16 sides, the topology operation alone leaves 16 collapsed faces at the rim or 32 along an interior ring. Slide the new rows toward their respective neighbors. Check for zero area, consistent winding and a continuous rim. Compare the sole profile under subdivision and during toe roll.

If a garment clears at the center but catches at a fold, inspect the inner wall after thickness and subdivision. Move the fold on a copy, pose it again and check both paths. See [character fit and shot continuity](character-and-shot.md#a-garment-passes-through-the-body) for evaluating the garment against the body.

```sh
python tests/run_probes.py --details hinge_rings knee_fold shoe_offsets
```

## A ridge disappears during cleanup

Pin a side view and a grazing view before reducing the mesh. Mark the silhouette, the two lips of each deep cut and any gap that must remain open. Spend edges first where a straight segment crosses a ledge or closes a gap. Small scratches that leave the outline intact can be tested in a normal map.

1. Compare the evaluated world coordinates at the same level. `cube_support` produces 98,304 quads at Multires level seven in both Simple and Catmull-Clark modes. The corner profiles differ. Switching Optimal Display changes the visible lines while the evaluated positions stay put. Check the section through the corner before adding rows.
2. Measure the height and location of a feature before applying scale. In `relief_scale`, applying a uniform 0.4 scale with live UV-driven displacement increases a flat patch's height span from 0.24 to 0.60. Multiplying strength by 0.4 restores it. Local coordinates can shift the texture phase. On a curved surface with unequal scale, even the best single gain leaves a positional error. Compare a copy with the evaluated relief captured before scale is applied.
3. Separate edit overlays from the output. Inspect the control mesh, the modifier result and a clipped side view in turn. Project vertices individually if they need to follow separate slopes. Check the midpoint of each long edge and sample triangle interiors against the intended side of the reference. A perfect vertex fit can still cut straight through a bulge. Split the offending span and recheck the new samples. Move high-valence junctions away from the strongest changes in curvature or pose.
4. Count incident faces before trusting a diagonal. In `diagonal_faces`, creating an edge between opposite corners of a warped quad with `F` leaves a loose edge. Connect Vertex Path with `J` shares the edge between two triangles. Both results have four vertices, five edges and two tessellated triangles. Inspect the actual face loops and reject loose edges in the delivery surface.

```sh
python tests/run_probes.py --details cube_support relief_scale diagonal_faces
```

## A joined part disappears or repeats

On a duplicate, record the number of evaluated triangles and connected components before joining. Select the intended active object last. Joining keeps that object's modifier stack, which can now act on the incoming geometry. A non-active object's live repeats can disappear.

In `repeat_join`, one cube plus a row of four should yield 60 triangles. A direct join with the single cube active produces 24 triangles. With the repeated part active it produces 96. On a separate copy, use Visual Geometry to Mesh on the selected pieces first. Joining now preserves 60 triangles and five separate components with either active object. A single object can still contain buried caps and overlapping walls.

Check a known intersection in wireframe, then clip the view through it. Keep a few reference corners on each step. Split a long panel into manageable regions before resolving intersections. Trace the boundaries of the new faces, particularly any concave face spanning several height changes. A convex hull will bridge a recess. Use it only on a piece that should really be convex.

Keep the back and underside in place for an initial visibility check. In opaque face selection mode, add the visible faces from several directions. Include shallow angles under overhangs. Invert the selection, then inspect it in X-ray. A missing panel lets you see into the interior. A deep recess can hide a surface that should stay. Mark uncertain regions and inspect them from the opposite side.

In `shadow_mask`, a Combined bake to a byte color attribute on the face corners gives black on both a sealed plane and an exposed black diffuse face. Geometry Nodes reads the attribute by name and compares it with black at a tolerance of 0.001. Combine the comparison with the Named Attribute node's Exists output. Store the result as a Boolean on the face domain and inspect the marked faces. An incorrect name then flags nothing. Check both a known lit region and a known hidden region before interpreting an empty selection.

After removing confirmed dividers, match each open endpoint to a real vertex on the other side. Subdivide a long edge where a branch must meet it, then snap the pair and verify incident faces. Keep the merge radius below the smallest intended gap. Check the profile after each dissolve. Leave only the openings the asset should have in use.

If the bevel shrinks across the object, look for the narrowest strip first. On one test mesh, two front faces start 0.06 and 2 units wide. Bevel both vertical sides of each face with two segments and an offset of 0.047. With full edge weights, Clamp Overlap leaves zero width on the narrow face and 1.94 on the control. Turning off the clamp flips the narrow face. Keeping the clamp and lowering only its two weights to 0.4 leaves widths of 0.0224 and 1.906. Choose weights for the actual clearance. Check both ends of the strip for collapsed faces and reversed winding, including after projection and triangulation.

```sh
python tests/run_probes.py --details repeat_join shadow_mask
```

## A line breaks at an edge

Check the UV map used by the material and the bake. For each triangle, scale UVs by image width and height. Compute half the signed 2D cross product of the two edges from its first corner. A zero value marks a collapsed triangle. Review a sign change against the intended winding and any deliberately mirrored charts. Check overlaps separately.

In `seam_intent`, extrusion creates a side with zero UV area. Unwrapping opens it. Moving one chart by 0.35 UV units splits a boundary in the current layout, but another unwrap reconnects the faces. On a copy, derive seams from the islands, verify the marked edges and repeat the unwrap. The boundary persists even though the charts move. Keep a copy of the original layout if painted content must stay registered.

For a tapered strip, square the active quad to the desired aspect ratio. Try Follow Active Quads and measure each shared vertex from both face corners. In `quad_spacing`, Even gives equal widths. Length leaves a maximum corner separation of about 0.00693 UV units with a straight seed. That is over 14 pixels on a square 2048 map. Length Average keeps the corners together with relative widths of 1, 1.033 and 0.967. A tilted seed passes shear down the strip. Compare both the corner gaps and the checker pattern before packing.

Reserve space for padding at the smallest mip level that must stay clean. Inspect a downsampled copy with contrasting colors on neighboring charts. Recheck newly exposed side faces and thin end caps.

```sh
python tests/run_probes.py --details seam_intent quad_spacing
```

## An atlas has an empty patch

Use a fresh image for each trial. Select the sources, make the receiver active and record which material owns each face. Give source regions unique flat emission colors on an independent test mesh. Read interior pixels away from padding.

- **Check the destination.** In `bake_slots` the operation finishes with only one of three target cells filled. A different active Image Texture node then sends blue to a second image. Select the intended image node and make it active in every used receiver material. Verify the three regions together. A previous trial can leave a valid-looking patch in the wrong image. Save the intended result and reopen it.
- **Check the ray start and reach separately.** In `bake_ray_window` an extrusion of 1 puts the ray starts above three colored targets. A limit of 0.15 misses all, 0.35 reaches red, 0.85 reaches red and green, and 1.25 reaches all three. Red has another surface underneath. Moving the start inside the stack can pick up that second color. A local dip in a custom cage loses green even with unlimited reach. Inspect the cage in section, confirm that it corresponds to the receiver and keep rays clear of neighboring parts.
- **Check render visibility.** In `ao_transfer` an unselected disk beyond the transfer distance reduces center ambient occlusion from 1 to about 0.048 while the control stays at 1. Hiding it in the viewport leaves the occlusion. Compare render visibility on the synthetic fixture before diagnosing an unexpected halo as a UV leak. Preserve intentional contact shadows in the reference.

```sh
python tests/run_probes.py --details bake_slots bake_ray_window ao_transfer
```

## A highlight changes on export

Start with the value the receiving shader should read. Use linear data for masks and normal components. For a scalar map, compare the shader pass with the intended scalar routed through emission at unit strength on a test copy.

- `bake_roughness` mixes 0.2 and 0.8 at a factor of 0.35. The arithmetic result is 0.41. A roughness bake from two mixed shaders gives about 0.343 in one setup and 0.8 when the first specular contribution is removed. A fully metallic test surface also returns black in the diffuse color pass despite its colored base. Record which signal each image carries.
- `bake_precision` measures a flat tangent normal in byte and float targets. The byte result deviates by about 0.316 degrees and the test reflection by about 0.632 degrees. Check precision with a uniform input. Then rotate a hard checker pattern and vary sample count to measure edge coverage. Extra samples cannot restore component precision lost to storage.

```sh
python tests/run_probes.py --details bake_roughness bake_precision
```

Inspect a round trip through the delivery format in a clean scene. For a GLB, resolve each material through its texture index to the embedded image and chosen UV set. Check the actual channels and multipliers. Occlusion reads red, roughness reads green and metallic reads blue. A blue value of 1 still gives zero metallic with a factor of 0. Inspect the normal scale and tangent convention under a moving light.

Match positions in a common coordinate frame. Count distinct combinations of position, UV and split normal at seams. Compare oriented triples of corners including their UVs and normals, allowing a cyclic change of starting corner. A different diagonal can change interpolation inside a quad even when triangle counts and corner values agree. Fix the delivery triangulation before baking, then check a sample inside each affected triangle. Check the pivot, contact height and any intended ground penetration in world units.

Report the first stage that changed the measured value, the good and bad samples, the single edit tried and the result at delivery size. Record any comparison still waiting for an original input.
