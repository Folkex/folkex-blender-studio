# Reading a coat from roots to silhouette

Use this when a character looks plastic, its coat floats, or hair hides an expression. Identify the actual hair system first. An editable Curves object attached to a surface, a legacy particle system with children and mesh strips require different evidence.

## Keep a sparse forehead patch subordinate to the eyes

When the skin should remain visible through short fibers, identify the positive area and the clear spaces around the eyelids first. Inspect the density mask across the moving brow. Keep the first comparison free of extra clumping or waves. A painted group only controls distribution when assigned to Density. It does not select a shader, even if a material has the same name.

For particle hair, record the parent count, both child amounts, length, root diameter, diameter scale and tip settings. Interpolated children allow a small amount of variation even at low counts. A large render count can turn a few preview fibers into an opaque patch. Compare wave amplitude with the actual strand length. If a wave sweeps through the eyelid, correct its excursion and check the roots before shrinking the entire patch.

Verify the particle Render material and follow its Surface link. Read the complete shader name. Principled BSDF, Hair BSDF and Principled Hair BSDF have distinct controls. When sampling the coat color from an emitter image, inspect the named UV map, coloring mode and root alignment on both sides of a visible color transition. Copying the image node alone cannot establish that a given strand samples the intended skin patch.

Compare a broad light and a grazing light at the same exposure and head pose. Check both the size of the individual fibers and the expression at delivery size. A backlit ear can glow while the eye sinks into shadow. Return to the friendly expression as the deciding criterion. Check ear and forehead scattering independently at the actual scene scale.

## Keep sparse limb hair clear of a grip

In the particle workflow, identify the emitter object and its mesh data. On a rigged limb, make a dedicated density group and verify the name before each paint pass. Keep deformation groups intact. Use a pose with the fingers closed and the supporting object visible.

Block a low or medium weight band along the intended growth region. Orbit to check the far side, taper the ends, then add local variation. Look for stray paint on the palm, the inside of the grip and the cut end of a partial model. Use the character reference to set the boundary. A personal reference is only one possible distribution.

Compare the weight overlay with the roots after binding the group to particle Density. Match the displayed and rendered child amounts for the first small comparison. If the intended strip still reads as a solid sleeve in profile, assess length, angle and strand diameter separately. Recheck the bare contact area after closing the grip and inspect the final camera crop before adding detail.

## Distinguish a combing fault from a stalled hair preview

Inspect a limb from the side and along its axis. Opposing sweeps can leave a parting down the middle. Use a low-strength Comb pass across one small patch and inspect it from the other side before adding roots. Where a gap persists, check the density mask and use a small Add count for genuinely missing guides. Inspect the generated children after leaving Particle Edit. Keep the initial parent length, the relative child length and the brush strength as separate observations.

Save a version before changing preview mode. Read the viewport status. A first kernel load can leave the view blank while initialization proceeds. Record any actual error and distinguish this wait from an application exit. On an approved diagnostic copy, compare the same small region with and without the particle display. Record both visibility switches and restore them after the test. A faster bare emitter narrows the search without proving the cause.

Check the particle Render material even after connecting a dedicated hair shader to Surface in a new slot. Until that slot is selected for the particles, they can still shade with the emitter material. Compare a slot change and a change in child counts independently before drawing conclusions about performance.

## Inspect the endpoint when the right hair material appears empty

Open the material selected for particle rendering. If Material Properties shows **Surface — None**, zoom in on the active Material Output. A wire can appear to reach Surface while actually ending one row below at Volume. Follow the output of the Principled Hair BSDF all the way to its destination. In an authorized edit, connect that BSDF to Surface on the strand material and verify the emitter's own surface separately.

Compare the same region before and after fixing the link. Lock diameter and child counts. If fibers return, inspect their width against the lit skin and the background before adding more. A thick root can read as a dark band even when the color is appropriate.

Keep device startup and strand visibility as two observations. A CPU preview that completes while a GPU preview displays a kernel-loading message is evidence of different behavior on that attempt. A simultaneous shader change cannot isolate a hardware fault. Record device, exact error if present, initial load time and a repeat with the same scene and region.

## Read the stack in evaluation order

Record the rest surface, its UV map, region masks, guide count, point count, modifier order, material inputs and final deformation. Distinguish guides, evaluated strands and visible fibers. Counting editable curves cannot tell you the rendered density. Dividing points by curves gives a mean sampling rate, which says nothing about how many children are generated.

| Question | Evidence to inspect | How to interpret it |
| --- | --- | --- |
| Where is the pigment anchored? | Compare the source paint with the color sampled at the root. For attached curves, trace the named surface UV attribute, often `surface_uv_coordinate`, into the texture vector. | A strand's position along its length can drive root-to-tip variation. Using that coordinate for the whole painted face loses the cheek pattern. |
| Which operation determines length? | Follow the geometry into and out of trimming and interpolation. | A trim on guides changes the input to interpolation. A trim on generated curves can vary individual children. Check the actual inputs before moving either modifier. |
| Why are curls identical? | Look for a shared guide index map between the curl and clump operations. | Reusing a map can repeat the same large bundles. A separate finer guide selection can break up their edges while keeping the primary flow. |
| Why does the coat explode at the tips? | Compare noise amplitude near roots and tips, clump profile and cumulative offsets. | Large accumulated offsets can erase the original taper. A smaller tip response may preserve the shape better than extra density. |
| Why is a patch bald after combing? | Inspect roots from the side, back and above. Compare brush radius to guide spacing. | Redirected guides can expose the surface even when root density is unchanged. Check both sides of the part before increasing count. |
| Why does hair slide during an expression? | Verify attachment and rest position. Compare surface deformation to edits of the source mesh. | Editing the rest shape changes the binding problem. A comb that is correct at rest may still fail on a closing lid. |

## Check a Curves groom after resizing the mesh

Keep a copy of the old surface and guides. Distinguish a change to mesh vertices in Edit Mode from moving a parent object. In the Blender 3.5 **Add → Curve → Fur** setup, the generated coat can follow the new footprint while the original curves still occupy the old one.

1. **Compare the footprints.** In Curves Sculpt Mode inspect the editable guides from above and in profile. If the mesh shrank to half its width and half its height, an unchanged density per unit area can yield roughly a quarter as many generated strands. That alone does not explain white guides outside the new boundary.
2. **Check the stored root coordinates.** Verify the Curves surface and its UV map. For a rest mesh edit that preserves a unique UV location for each root, test **Curves → Snap to Deformed Surface** on a copy. Check a few roots near a seam, an ear edge and a closed lid. A nearest point can land on the opposite side of a fold. Stop if the UV layout changed or the root locations are ambiguous.
3. **Check interpolation separately.** If the guides look correct and the evaluated coat is empty, inspect **Surface** and **Surface UV Map** on **Interpolate Hair Curves**. A UV name can remain visible with an empty surface field. Compare the density mask and viewport amount only after verifying the surface.
4. **Check the display before thickening.** If the coat is visible but changing radius has no effect, test **Render Properties → Curves → Shape → Strip** in the 3.5 setup. On a few isolated fibers check root, midpoint and tip. In **Set Hair Curve Profile**, with radius replacement and factors zero to one, Shape 0.5 gives a linear taper. A higher value thins the strand sooner. Check smoothing separately and restore all diagnostic settings before judging the finished silhouette.

## Keep curled locks legible at full density

Choose one lock near the silhouette and another in the interior. Hold the camera, light, seed and guide shape steady. Record the density per square unit, the effective surface area, the density mask and the preview fraction. Check **Evaluated → Curve → Spline** in the Spreadsheet. A rough count for a fully covered patch is its area times density. Distribution and masks can change the count. The control point count measures a different cost.

| Symptom | Test on a working copy |
| --- | --- |
| A seam opens after a guide edit | Compare root coverage with the direction of the new fans. Fibers that switch to neighboring guides can expose a part even though the roots remain. Check the editable guide overlay against the centers of the curls. |
| A second grouping pass only sharpens the same tips | In Clump Hair Curves check **Existing Guide Map**. For finer bundles, test a separate map with shorter **Guide Distance**. Compare evenly spaced groups with a finer spacing and a partially reduced **Guide Mask**. This mask thins the guide selection. A zero value can collapse a whole patch into one fan. |
| A cloud replaces the curled tips | Compare the result just before and after Frizz. In the 3.5 asset, try a small Distance with a negative Shape to put more variation near the base. Check for lifted roots and drift from Cumulative Offset. Preserve Length can reduce stretching while leaving a shorter projected reach as fibers bend. |
| The preview looks airy but the dense coat looks solid | Restore full Viewport Amount for a short comparison. Change profile Radius alone and check separation at the same crop. Record the value as a radius. Repeat at delivery size before returning to an interactive fraction. |

For the Quick Fur stack above, verify **Surface Rest Position** in interpolation and keep **Surface Deform** after the shaping passes. Compare the same patch at rest, halfway through a shape key and at its extreme. If the roots stay attached but the pattern changes, check the space used for the variation fields and the guide assignment before resnapping.

## Decide which fibers should vary

On a copy, use **Move to Nodes** in the 3.5 modifier menu to put the existing asset in an outer tree. Verify the same inputs and silhouette before adding any fields. Preview the mask on the incoming geometry and inspect one strand from root to end.

- For whole flyaways, connect **Curve Info → Curve ID** to **Random Value → ID**. Use Boolean output for a second Noise factor. Probability controls how many strands respond on average. Distance controls how far selected strands move. If the mask flickers along a single fiber, check for a point ID.
- For graded frizz, use a uniform float from zero to one with the same type of ID. Clamp a linear **Map Range** from 0.8–1 to 0–1. About one fifth of curves get some effect and a sample of 0.9 gets half strength. Use separate seeds if layers should vary independently.
- For a curl that tightens toward its tip, feed **Spline Parameter → Factor** through a separate range into Frequency. Compare equal output limits first, then lower only the root value. Check the tip for angular bends as frequency rises. Verify the evaluated result in motion before trusting any ID through a change in topology.

## Inspect a small patch at full strand density

If a thin viewport preview makes the space between locks look empty, keep the groom settings and narrow the area under review. In a disposable copy, record the surface, UV map, guide count, seed, interpolation density, viewport fraction and modifier visibility. Pick a part between two locks with enough surrounding surface for neighboring guides and the widest curl.

- On the emitting mesh, put the patch vertices in a separate group. Use a temporary Mask modifier restricted to the viewport. Verify that its camera icon is off and that the evaluated roots really are limited to the patch before increasing the viewport fraction.
- Set the interpolation viewport amount to one for that area. Compare the evaluated strand count per unit area, fine hair crossings and light gaps in the center. Check for any other viewport-only switches inside nested groups.
- Widen the patch with the same settings. If the center changes, check which guides survived the cut and whether regenerated IDs changed the stray selection. Disregard the cut edge. A cropped emitter can change interpolation and random choices.
- Lower the preview fraction before restoring the full surface. Remove the temporary mask and group from the copy, restore the saved settings and verify attachments, count and silhouette on the whole coat. A local density check cannot certify the final camera view.

## Diagnose legacy particle hair in Blender 3.6

Work on a versioned copy. Record the emitter scale, active particle system, material slot, settings datablock and user count. Two systems can share curl parameters while retaining different combed paths. Check both silhouettes before changing shared settings. Preserve the edited system and its original file. Never clear the edit to unlock emission controls during diagnosis.

### Find the first failure when copying a groom onto a rig

First verify the [body materials and UVs](surface.md#transfer-a-look-to-an-animated-mesh). Check matching topology and rest surfaces on versioned copies. Keep the recipient's deformation weights and action safe. Record the donor's material slots, particle names, modifier positions and vertex group fields, including blank entries and inversion switches. The legacy **Copy Attributes Menu** adds **Copy Vertex Weights** to Ctrl+C. Verify the actual add-on and host before relying on this shortcut. Select the recipient first and the donor last. Compare sample weights on both meshes and check that a joint still bends correctly.

Use **Simplify → Viewport → Child Particles** for interactive inspection. Leave render density intact. Restore full display for the final comparison. Compare the following states before brushing a single strand.

| First failure | Diagnostic on a separate working copy |
| --- | --- |
| Paths stretch across the animal immediately after copying | Undo the failed copy. Record the attachment state and test copying the disconnected donor guides. Use **Copy All to Selected Objects** only for systems with compatible stack requirements. |
| A coherent coat points the wrong way | Check the profile and the donor's parent axes. On an isolated, unrigged donor copy, test **Clear and Keep Transformation**, apply rotation and repeat the transfer. Preserve the animated recipient's hierarchy. |
| A distant limb attracts a lock after reconnecting | Compare the exact system and its Density, Clump, Kink and roughness assignments. A valid toe weight can occupy a neck density field. Restore the intended references and inversion per field. A copied group list cannot confirm the bindings. |
| Only a patch below Subdivision fails | Compare the evaluated surfaces at disconnect and reconnect. With the original stack recorded, test the affected system alone using **Copy Active to Selected Objects**. One recovery path is to suspend subdivision on the donor copy before disconnecting, match that state on the recipient copy for transfer, then restore the intended subdivision before reconnecting. Recheck every field on the fresh copy. |
| The shape matches but the pigment shifts | Inspect each hair material independently. Follow the baked image into the same channel separator and mix input as the former attribute. A single-tile mask and tiled color may need different explicit UV inputs. Check hidden patches and soft edges under the same light. |

Verify the complete coat in rest and posed views. A clean torso in one stride cannot establish that the tail, eyelids and muzzle stay attached during playback. If overlapping transparent strands turn dark, isolate **Light Paths → Max Bounces → Transparent** in a controlled comparison. Record the cost and the smallest effective change.

### Check the emitter before mirroring guides

Start with the approved rest shape. Record active shape keys, values, drivers and the neutral expression. A mesh captured from a mix can be useful for diagnosis in a disposable file. Flattening the playable character would discard expression controls.

1. In face selection on the mesh, select the visible growth regions. Check hidden geometry. Run **Select Mirror** and read the matched and failed counts in the Info log. Inspect the unmatched patches against the intended growth mask. An unmatched pad outside the coat can be harmless. A small mismatch under the brow can break a mirrored part.
2. If the model should be symmetric, verify the local mirror plane, the source side and the intended asymmetries. On a test copy only, consider **Mesh → Snap to Symmetry** for near matches. Repeat the face check with the same selection. Compare mirrored particle guides on both sides and along the centerline. A clean face count alone cannot establish that the roots landed correctly.
3. Record whether subdivision comes before the particle system. With subdivision upstream, compare root positions at the intended viewport and render levels. With it downstream, check the gap between the base roots and the smoothed surface. A thin ear rim makes a useful test. Keep the stack stable once the groom is attached.

### Separate guide length from apparent thickness after a scale change

Record scene units, object dimensions, axis scales and the parent transform. A unit scale can accompany the wrong physical size. For an unrigged emitter, resolve the intended size before editing hair. For an existing rig, preserve its rest transforms and check the full hierarchy before proposing a change.

- In the 3.6 viewport, use **Curves → Viewport Display → Strip** in Render Properties to judge width. Record the render shape separately. Compare an individual guide in profile with the same guide in the thin display. A nearly invisible strip may still have the right path.
- For an edited legacy system that needs a uniform scale correction, save a separate recovery copy. Record every system affected by the emitter transform. Test **Disconnect Hair** for the edited systems before applying scale on the copy, then **Connect Hair** and verify roots, arcs and tips against the original. Check both sides of thin surfaces and the neutral and deformed face. Revert the trial if the attachments migrate.
- Compare **Hair Shape → Diameter Scale** for width and **Children → Roughness → Random** for deviations. Keep root and tip proportions, counts and dimensionless settings fixed while isolating the cause. A single factor applied to every field can change the style. Nonuniform scale needs separate checks along each axis.

### Allocate parents across a head and body

For the first pass, choose a representative length such as the trunk between a long ruff and short shins. With a fixed parent count and seed, compare how many distinct locks fit across equal spans of cheek and trunk. Extra face loops around the eyelids need not yield extra parents with area weighting.

Use existing closed boundaries for linked face selection and verify the delimiter. Inspect the lips, nostrils, lids and soles from both sides. Preserve existing UV seams. Assign the eligible vertices to a dedicated group and bind it to **Density**. If the face needs closer spacing, try a lower weight on the body while keeping the head at full weight. A weight of one half does not guarantee half the visible fibers. Soften the neck join, recheck zero-weight areas for spill and compare root spacing again before adding children.

### Establish coverage before combing

1. Compare the spacing of visible tufts with parent spacing at the ear edge, cheek and ruff. Under **Emission**, choose enough parents to turn each distinct group independently. Set length against the region at model scale. Two guide segments give three keys, enough for a simple bend. More complex turns can require additional keys. Dense keys everywhere slow manual adjustment.
2. Under **Source**, inspect face emission with the wire overlay. Compare roots over equal surface areas with different polygon sizes. Record **Even Distribution** for area weighting, **Random Order** for ordering, and the jitter settings separately. Verify actual coverage against **Number** and any density weights before assuming **Particles/Face** guarantees a root on each polygon.
3. **Simple** children cluster around guides within a radius. Inspect any gap between parent groups. **Interpolated** children can cover areas between guides while averaging opposing directions. For a blurred cheek part, check parent directions first, then test **Parting**. Inspect the contour from both sides. A filled surface can still have a missing tuft. Children can be previewed during Particle Edit while direction edits belong to the parents.

### Establish the first direction pass

- A symmetric mesh can carry unrelated roots on its two halves. For a new symmetric groom on a copy, use **Point → Select Roots** and inspect the retained half in front wireframe. **Particle** removes whole guides while **Key** removes individual points. Check the selection through depth before removing an unwanted half. Mirror the retained guides once, then verify **X Mirror** for subsequent strokes. Inspect the centerline for gaps and doubled roots before considering **Remove Doubles**. Check that dense intentional pairs survive.
- Sweep **Length** across a transition. Keep the muzzle short and leave more reach toward the cheek. Check the far side after through strokes. Orbit before filling a gap with **Add** and **Interpolate**. A guide viewed end-on can look like a point. Verify new paths around opposing flows.
- For a straight direction study, two keys give one segment. **Rekey** can erase existing bends. Preserve the detailed copy. Judge the sweep relative to the lip and the lift above the skin independently. Recheck the lid and crown after turning the guides. Refine curvature only when the overall flow and silhouette hold in profile and oblique views.

### Protect direction changes where two regions overlap

Mark where paths **meet**, where they **part**, and where they merely cross in the current view. For example, hair at the back of a foreleg can rise against a belly coat that hangs down. Select the leg by its roots, orbit between the legs and inspect the active set. **Hide Selected** and **Hide Unselected** require opposite selections. Confirm what remains before the first stroke. Reveal everything afterward and inspect from below for a projecting belly tuft. Repeat at the junction of a hanging chest and a swept-back ruff. Check reach again after changing direction.

For a pointed-ear canine, test these landmarks against the individual reference. Other animals can reverse these flows.

| Landmark | Read the direction | Check for a failure |
| --- | --- | --- |
| Whisker pad and mouth corner | Find where the pad gathers. Locate the bridge turn independently. At the lip, a forward stroke from the corner may meet the rearward sweep from the front. | If tips jump the crease, inspect from a grazing angle. Shorten only the overreaching paths, comb again and verify that the mouth still reads. |
| Inside corner of the eye | Follow the hollow to divide the hair along its two banks. Check the separate convergence between the eyes from the front. | A long guide can bridge the hollow. Inspect the lid margin from an oblique angle and recheck it with the eye closed before approving the groom. |
| Cheek and jaw | Compare the upper cheek lift from the front with the lower cheek drape in profile. Look straight up under the jaw for a split toward both sides. | A uniform rearward sweep can look plausible from the side while erasing the split. Protect the longer rearward group behind the cheek. |
| Ear and crown | Inspect the inner and outer rim separately from the backward sweep between the ears. Blend length at the base and shorten the tip locally. | If the patch just ahead of the ear lies flat despite adequate length, test a small **Puff** stroke and check the outline from behind. |

### Trace the ruff into the shoulder

For a standing canine, match the head angle to the reference first. Mark the **outer edge** of the ruff where it overlaps the torso and the **internal part** where the two banks change direction. A strong edge can coexist with an indistinct part.

- In profile, trace the part from behind the ear. If the reference shows a raised crest above it and a fall below, comb the banks separately. Recheck the split after filling sparse roots. Interpolated additions can soften it.
- From underneath, check how far the sides stand off the neck. In front, look for a shallow recess between raised areas. If the roots already cover the recess, shorten a few tips in small increments and blend the border. Inspect the chest from the side after each change. Stop if the narrowing becomes a hole or flattens the entire chest.
- Locate the lower shoulder's most prominent surface from an oblique view. Where the reference shows a gathering, bring the front and rear groups toward that feature while leaving the upper fan open. Check the generated locks. A gathering that disappears may need a clearer turn or extra support at a genuine gap.
- Behind the foreleg, an upper forward sweep can overlap a lower backward sweep. Protect the first group while editing the second, then reveal both. If the belly forms a tangled ridge, spread the crossing tips and reassess before removing roots. Confirm that the chest still projects and the foreleg outline reads at full-body scale.

### Diagnose flat fur behind a shoulder

Mark the patch on a saved profile and keep the same framing through these checks. A correction that fills a gap can still leave too many small locks or a distracting fringe.

1. **Compare height.** Isolate a small patch of base guides and inspect a random selection. Try a different seed if the selection bunches on one side. At a grazing angle lay that subset closer to the skin, then invert within the patch and lift the other subset slightly. Check the broad sweep from above. Preserve occasional straight intervals among the bends.
2. **Compare fill.** Restore the children. If one end of the patch is sparse and the other crowded, inspect the actual **Density** group. Adjust the two ends separately and soften the internal transition without spreading weight past the belly edge. Recheck the shaded crop before changing the secondary layer.
3. **Compare the smaller locks.** Where the base covers the skin, inspect the fine layer's roots in a clipped view. A lock can be present but hidden because it cuts across the underlying turn. Check against visible base parents, then restore full settings. If the addition reads as a dense stripe, inspect the spacing again and thin only the crowded part. Check that no gap opens at either end.
4. **Compare stray hairs.** On a visibly angular flyaway, compare **Viewport Display → Strand Steps** and **Render → Path → Steps** before editing roughness. If the paths are smooth but too erratic, trace the vertex groups in both **Roughness 2** and **Roughness End**. A shared group changes both responses. Preserve variation higher up when only the lower patch is distracting.

### Separate the shoulder gathering from the direction of individual locks

1. Trace where the two banks meet in the reference. A nearly straight meeting line can be fed by curved paths. If the whole gathering bows toward the foreleg, redirect short sections on either side toward that line. Preserve the fan above it and check where the ends overlap the elbow.
2. If the paths behind the shoulder look like parallel grooves, vary the bend of one narrow group at a time. Keep enough reach for an arc. Adjust intermediate keys first and tips separately. Check the generated locks at body scale. If they collect into one heavy rope, spread the converging tips before thinning roots.
3. Check the front edge, top and trailing band independently. A front edge falling vertically may need a forward sweep while the patch just behind it needs more downward fall. Verify lift from a grazing angle. A broad correction across both regions can erase the turn or project a hook beyond the leg.
4. Compare the direction map with the unmarked photo. A pale marking can be a useful landmark for a change in flow. Its brightness alone cannot tell you how many roots are present.

### Check flank lift separately from the direction map

1. When isolating the torso, inspect temporary density weights from underneath. An uninterrupted red side can hide a hole between the legs. Recheck the generated patch after fixing the mask. Protect the existing shoulder convergence while bending the middle keys, then steer the tips separately.
2. Check direction in profile and stand-off along the ribs from below. A broadside Comb stroke can leave convincing arrows on the surface while flattening the layer. If the paths hug the skin, test a light **Puff → Add** pass on a small section. Comb obliquely and recheck the distance from the skin. Stop if the layer stands upright or loses its sweep. Only add roots where a gap persists.
3. If the spine parts in the reference, fan left and right from above. Blend the surrounding rows in profile. Check the generated coat diagonally along the spine for a trench or raised shelf. Confirm the reach just behind the shoulder independently of the height of the whole ridge.
4. At the rib to belly transition, compare the bend in the upper row and the lowest meeting point separately. A hook may need less bend and a little more reach. A long central point below it may need shortening. Isolate the affected bank, roll the view under the belly and check from both sides before trimming. Reject any correction that turns the lower edge into a notch.

### Shape breaks between locks behind a foreleg

- Check three things separately. Sight along the skin for lift, compare how far the fringe reaches down in profile, then follow the sweep of its tips. A long lock swept too far back can expose the fold. Comb it forward and reassess. If only the fold balloons, select that strip and comb inward from a grazing view.
- If the reference shows small separations along the fringe, temporarily hide the coat in the viewport and mark their positions on the visible body with **Annotate**. Restore the display. In Particle Edit, select the surrounding patch, isolate it with **Shift+H**, then select only one side of a mark. Comb those paths away from their neighbors. Keep the roots covered.
- If one side is too sparse to carry the turn, add guides on that side and comb them into its flow. Reveal the hidden guides and inspect the generated coat in Object Mode. Aim for distinct tips with no bare channel running up the flank. Once the breaks read at body scale, extend any short group with **Length → Grow** and check that its tips still separate.

### Recheck a shared leg system after a thickness change

Before editing, compare the front of the foreleg, its rear fringe and the narrow stretch between the hind hock and the paw. Save side and rear views at the same scale. Mark where the reference shows distinct bundles, where individual fibers stray and where the outline extends farther.

1. **Read the settled fields.** Click out of **Diameter Root** before reading the value and units. A decimal place matters. Record **Diameter Scale** separately. Inspect the taper with **Tip** and **Close Tip** visible. With a narrower root, a negative **Strand Shape** can keep more width near the end while the tip still closes. If the coat now looks thin across every test area, compare child amounts after the width check. A child count change applies across the system. Revisit the foreleg even when the edit was made looking at the hind leg.
2. **Separate the three shapes.** Inspect strand thickness on an isolated fiber, the spread of a bundle along the **Clump Curve**, and divergence of its ends under **Roughness → Endpoint → Shape**. To test the last one, keep Endpoint nonzero, hold Random fixed and check how far the disturbance reaches toward the skin. If the fringe ends still fall short in profile, inspect guide length from behind and beside the leg. Grow just the rear bank and verify that the inner edge and the paw stayed clear.
3. **Keep the two masks independent.** If a leg needs distinct locks with a quiet outline, check the active paint image and the actual influence for each slot. For a map where white increases the effect, darken the roughness map on the smooth front, inner surface and paw. Restore a little at a time behind the pastern. Check from between the legs for spill onto the opposite side. A strong clump signal here need not require equal roughness.
4. **Read through the bend.** Compare the same section with children, guides and selected roots. Orbit until the short arcs at the joint are seen in profile. If gray gaps remain between confirmed sparse roots, add locally and inspect the generated hair again. Protect the fork where the rows feed separate toes. If the roots are evenly spaced, revisit the bundle profile before adding more. A standing preview leaves flexion and contact untested.

### Decide whether a pale strip needs new roots

On a copy of a legacy particle groom, match the light, angle and child counts for every comparison. Start with the leg close up, then check the animal at its intended screen size.

1. **Skin cuts through the strands.** Where the bare mesh looks faceted, compare the same patch with and without one level of **Subdivision Surface** after the particle systems. Keep the upstream emitter unchanged. Match viewport and render levels for this test and compare the roots at a grazing angle. If coverage returns, inspect for floating roots on the smoothed surface before accepting the change. If you disable its viewport display to work faster, a rendered viewport can still show the coarse surface. Restore the modifier for inspection and verify a final render separately.
2. **Two fans leave a trench.** Compare with the part in the reference. Test a lower **Children → Parting** value alone and inspect adjacent regions on the same system. Then hide the children. Where roots exist, follow the shortest paths and test a little more reach. Where a strip really lacks roots, add and comb one edge into its own fan before starting the other. Stop when the skin break narrows and the change of direction remains visible. If the restored area looks smooth but flat, check the clump mask separately.
3. **The joint disappears in profile.** Inspect the hollow from below the paw. Flatten only the guides bridging it and compare the lift on either side. To break a straight fringe, vary the tip direction of a few locks first. Grow only some guides within a short lock. If the profile drops in a step below a dewclaw, extend the row below it and comb down. Stop before hiding the claw or broadening the whole shaft.
4. **The toes merge from the front.** Compare guides alone with the generated fringe. Comb stray paths down the sides of each furrow and check the pads from below. If only the generated hairs cross, test less roughness on the toes and leave the shaft unchanged. Verify the paint target and polarity before saving. Recheck the far side after a wireframe stroke.

A standing pose only tests the visible surface. Recheck the fold and pads in flexion before signing off on a moving groom.

### Diagnose a crowded thigh that still looks thin

Use a side view of the complete leg and a second view grazing its surface. At the height where the whorl opens, compare the widths of the front and rear fields with the reference. If the rear is squeezed, move the divide forward and turn the adjoining guides with it. A second short fork lower down can disappear under the longer fringe. Trace it back to the roots before opening it.

1. **Test what the leg shares.** In a legacy particle groom, save the original density group before separating body and thigh. Inspect each new mask alone and both together, including the strip between the legs. Look for residual body weight on the inner thighs, a bare seam or an overlap that doubles the ridge. When copying a system for separate child settings, confirm **Duplicate Settings**, the resulting settings block and the new **Density** assignment. Check the image behind each clump and roughness slot independently. A separate settings block can still paint into the same image.
2. **Distinguish coverage from group size.** If skin shows between many narrow locks, first verify the local weight with the paths visible. Restore coverage where the mask falls short. Check with children before thinning any guides. If the skin is covered but the ends still resemble a comb, inspect the spacing of parents. Remove only confirmed surplus paths on a copy and gather a few neighbors with **Comb**. Keep the small openings near the ends. Reject a change that opens them all the way to the skin.
3. **Check lift and bend separately.** On a low, overlong patch, trim reach first. Inspect **Puff** from the grazing view, then restore the sweep below the whorl by bending interior keys. Inspect tips for crossings. When adding one guide across a gap, verify **Keys** in the Add brush. A three-key path has one interior point even if the brush shows a larger **Steps** value.
4. **Read the result with children.** If the divide vanishes during interpolation, compare **Parting** at fixed guide positions before combing again. If the divide is clear but locks pinch too tightly, ease the local clump influence. If small groups disappear in a fuzzy patch, check roughness there first. Verify the bend of the longer rear tips against the photo after varying their reach. An irregular edge can still curl the wrong way.

### Thin a crowded patch while protecting the turn

1. On a copy, isolate the working side and the target strip. In a whorl, shorten central paths until they can turn tightly, then ease the change in length into the next row. Keep the outer fringe separate. A part that vanishes below the turn can have a few crossing guides at its end. Redirect those first.
2. With only the intended patch visible, **Select Roots**. Deselect individual crowded roots. **Select Linked** now marks the full paths to keep. Invert once. Check in solid view and through depth that only the surplus paths are selected end to end. If unrelated rows light up, cancel and isolate again. Use **Delete → Particle** only after this check.
3. Restore children. Spread a close pair toward an overlarge opening before adding roots. For a true gap, inspect a neighboring path and match **Add → Keys** to its bend when using **Interpolate**. Check a new addition from the side. The Add setting can still be configured for a long wavy fringe when the next patch has short, simple curves.
4. Check the elbow and underarm separately after restoring the leg. Stronger grouping can reveal a hook on the torso while the adjacent leg paths remain straight. Ease the first bend and introduce a little curve in the second. Reject a change that flattens the fold.

### Test the two sides of a joint with children on

- Trace the falloff in Weight Paint with **Annotate**. The mark helps locate the transition in Texture Paint. It does not confine the brush. Check the image slot and the effect of an actual test stroke, including any modifier key that switches paint colors.
- Inspect the knee alone, then with the thigh visible. If locks cross the line but the surface suddenly turns smooth, hold the clump map fixed. Restore a little variation along the quiet edge of the roughness map. Save the image and compare both layers again. Keep any stronger grouping near the hock local if the reference also shows a smoother paw.
- If pale flecks persist and the variation map is already weak, inspect the evaluated skin, modifier order and guide clearance at the bend. Compare viewport and render subdivision settings. A smoother still with subdivision enabled does not prove that hair clears the moving joint.

### Test a crowded tail with a hollow outline

Record the child settings first. Temporarily zero **Roughness → Random** to see whether the straight ends persist. Other influences can still be active. Restore the recorded value. If the guide outline dips, grow the recessed ends while retaining their fall. If the outline now holds but small locks still crowd the tip, thin the affected row and recheck the fan end-on.

Compare **Viewport Display → Strand Steps** with **Render → Path → Steps** before judging fine variation. A change to **Roughness → Random → Threshold** can alter how widely the disturbance appears. Keep the separate **Children → Threshold** fixed for that test. Inspect the tip and the inner shaft separately at camera distance. The tip can need stronger grouping while the inner shaft needs less. Recheck the attachment with the rump visible.

### Check a hind leg from the whorl to the paw

- Compare the width of the spiral with the thigh at the same height. If the center is in place but the swirl dominates the leg, limit how far the turning rows spread. Compare the lower return to the falling hair behind it. Preserve the separate direction of the outer fringe.
- Check the temporary weights on the inside of the leg. Inspect selected roots from behind and between the feet to exclude the tail and far leg. For a fringe with a low belly to each lock and a lifted end, draw the intermediate keys down in **Point** mode. Check the tips against the outline. A short leading edge and long upper rear fringe call for separate length passes.
- Follow the front of the lower leg straight down to the paw. If the guides part, bend the two banks separately and check the inside from between the legs. Review the generated coat after local additions. An apparent gap at the center may be the intended part. Stop if it disappears or if the leg loses its taper.

### Follow a part around a limb

Use the standing pose and reference side to label the direction changes. Confirm each one on the actual animal. A visible part inside a limb and a corner on its outline are independent landmarks.

- **Chest to belly.** Sight along the underside from the paws. If lifting a chest tuft leaves a ledge, lay its ends closer to the adjacent sweep. Grow a short forward belly locally. Exclude the established lower edge and the tuck ahead of the hind leg before turning the posterior belly downward and the upper flank back.
- **Foreleg.** Hide the hair display temporarily and rotate the Solid studio light to locate the hollow. Where available, use **Annotate → Placement → Surface** to trace it. Orbit to confirm the stroke stays on the intended skin. Restore the coat and trace each side separately. In a profile with downward flow ahead of the hollow and an upsweep behind it, check where that upsweep levels out and turns down again near the foot. Protect any extra length near the elbow.
- **Hock.** Compare the side, rear and inside. A rearward sweep in profile may turn down along a hollow and inward in the back view. Check the inner skin above the paw for missed roots. With **Add → Interpolate**, a stroke confined to one side can repeat only that direction. Check support at the actual division and comb each new path into its own bank. If filling the split erases it, undo that patch and work one guide at a time.

### When the rear fringe needs independent settings

If reducing children cleans up the long rear hair but leaves the short thigh too thin, preserve the original group and guide data on a separate copy. Trace the boundary of the opening cut for the long roots on the front group. Use the same trace to define the rear group from the preserved footprint. Inspect the inner and far sides. Assign it to a duplicate with independent settings. Check each layer alone, then together. A dark ridge suggests doubled coverage, a bare line suggests a gap. Check the masks and roots before compensating with longer tips.

If the whorl exposes skin only with children enabled, inspect the clump and roughness textures separately. Verify the image, UV map, influence direction and all users first. Preserve originals and make changes only to isolated working images. Where black weakens the effect, reduce grouping at the center first and restore interpolation. If the swirl is legible but stray directions still open gaps, test the roughness mask there separately. Inspect both sides for unintended changes. Save only the intended images.

For a clean but rigid seam, vary the lift of a few guides from below. Check the side view for a protruding ledge and the generated locks for overpopulation. Restore any temporary tail reference settings and confirm the transition with the full coat before accepting it.

### Separate a thigh whorl from the outer contour

1. At full-leg scale, mark the center and sense of rotation in the chosen view. Separately mark the highest projection of the rear fringe and the change of slope beneath it. In one canine profile the projection sat below the whorl. Recheck both landmarks on a different pose or side.
2. Shorten any paths bridging the center. Fan the short guides radially, then sweep them around the center in the observed direction. Blend the outside of the turn into the adjoining coat. Check from a grazing angle for a hollow or a raised knot.
3. In the tight turn, use **Add** at **Count 1** for a missing root and comb it before adding another. Larger batches can scramble opposing directions. Reserve them for broad areas with consistent flow, reduce Count if strokes lag, and scope **Remove Doubles** to the intended patch. Recheck the center with children visible.
4. Isolate the rear fringe from the tail and the shorter front of the thigh. Grow in small increments from the marked projection. If the corner becomes a balloon, trim below the peak and compare at the original scale. Stop if the peak drifts or the whorl stops reading. Compare the lower leg separately before deciding whether exposed skin needs longer tips or more roots.

### Check the tail in three projections

Isolate tail roots away from the rump. In profile compare the lay of the top with the drop below the shaft. From above check lateral spread. Sight along the tail to find a flattened side. If the profile works but the tail reads thin from above, turn the side guides outward before growing any. Mark where width peaks. In a full canine brush this can be near midlength, with a narrower attachment and tip. A narrow tip can still have long hairs extending beyond the mesh.

Orbit around the shaft to check for bare strips before adding guides. Even the spacing around the circumference and inspect the attachment from below. Use **Tip** selection to read the lower envelope. Blend abrupt jumps between neighboring ends while preserving the terminal point. Check with children from behind and in profile.

### Give long tail guides a second bend

1. On a copy, select the tail by roots and inspect the rump from behind. Compare one underside guide in **Point** mode with the desired arc. A guide with two segments has only one interior control. For an S curve, try **Particle Context Menu → Rekey** on the isolated tail and request four keys. Count the resulting keys on a single path. Four keys give three segments and two interior controls. **Path Steps** changes display sampling and cannot add editable controls.
2. For a brush with a stronger wave at the end, bend the two middle controls in opposing directions below the shaft. Ease the wave toward the attachment. Check reach only after the bends hold in profile and from above.
3. If the generated brush has too many narrow locks at fixed child settings, inspect root spacing. When **Remove Doubles** has no visible effect and no adjustment panel, check the selection and the distance between roots. A threshold smaller than the nearest pair can leave the set unchanged. On a disposable copy, test a close pair in the patch to distinguish a distance issue from a selection issue. Discard that copy. Compare thresholds on the same starting selection. Reject one that strips the shaft or loses the terminal fan.
4. After thinning, orbit around the very end and inspect from below. **Add → Keys** applies to new paths. It can still be set to three after rekeying the tail to four. Match it to the neighbors and verify one new path before filling the remaining gaps. Restore the production mask and inspect the tail against both hind legs.

### Keep the lower tail locks distinct without a hard side part

Compare the attachment, middle, last stretch of shaft and end fan separately. Use the same lighting and child counts throughout each test. Work on a saved copy of the legacy groom.

- **Too many thin locks underneath.** Temporarily reduce **Roughness → Random** so the divisions are easy to count. If the underside alone is crowded, isolate it by roots and protect the upper rows and end fan. Pick excess guides individually in small patches. On a broad patch preview **Select Random** on whole hairs, recording ratio and seed. Random selection ignores local spacing. Reject a sample that removes the only support for a turn. After thinning on the copy, look along the shaft for holes and compare both sides. Correct reversed paths before using **Add → Interpolate** near them.
- **The count works but the fringe looks like separate spikes.** Mark the width of one gathering in the reference. Select a few adjacent ends, expand to linked keys and comb the shafts into a shared arc with a narrow finish. Move along the underside in small groups. Preserve some air between them. If they merge into one heavy block near the rump, spread the individual paths again and check the projected drop before trimming.
- **Stray fibers erase the locks.** Hold the roughness amplitude and size fixed. Raise the threshold directly under **Roughness → Random** to leave some fibers undisturbed. Check the silhouette and the dark gaps between locks. Test **Render → Timing → Random** separately for length variation. If the upper edge needs softer grouping, verify the clump image, its users and polarity. Weaken it gradually along the top. Restore some strength if the rendered crown becomes a smooth strip.
- **A seam divides top and bottom.** Check from the end and at a grazing angle. Where roots are present, lift a few paths that drop too early or lower selected upper paths that stand too high. Change one side at a time and restore children. Keep the rise at the attachment and the long lower sweep. Verify the junction again with the neighboring body coat visible. An isolated tail preview cannot establish that blend.

### Separate a dark tail cap from stiff lower locks

- **The underside hangs straight.** Isolate the base coat. Compare strand taper at fixed root diameter, then bend the long guides before testing a subtle **Kink → Curl**. Check that the large arc survives. If the inside attachment needs stronger grouping while the end needs less, verify the clump image and its polarity. With children temporarily hidden, strengthen the signal at the inner base and ease it toward the end. Save the edited image on the copy and restore children.
- **The end still looks too dark.** Toggle the guard layer. If the cap follows it, inspect its **Density** group separately. Ease terminal weights and check the reach of the last dark tips. If the whole stripe looks heavy, test a lower guard count with the hind leg visible. Recheck the tip afterward. A cap that now ends abruptly may need a little footprint restored while the count stays lower. Trim overlong dark guides at the attachment independently.

### Finish a tapered tail without losing the end fan

Keep the last section of shaft and the unsupported ends visible together. Save a profile at the intended viewing distance and an end view before editing. A thin, pointed silhouette may still consist of several long overlapping locks.

1. **The point looks hooked.** Check a few entire paths in **Point** selection. Ease the sharp bend while retaining the drop. Orbit along the shaft and lift only the flattened sector. In **Tip** selection, trim isolated long ends or grow a few short ones. Confirm the highlighted keys before brushing. A keymap label alone cannot tell you whether the stroke will affect the interior.
2. **The fan splits into spikes.** With child counts fixed, check the clump influence around the cap. If the locks gather too tightly, weaken it locally. If a broad soft patch has swallowed the remaining divisions after thinning, test the opposite change. Restore the generated coat after each small edit. Recheck both the cap and the crown after any later change to child counts.
3. **The entire end still looks heavy.** Verify the tail's **Density** group. Preserve its weights on a copy. Test a short reduction at the cap and use **Blur** around the transition. Orbit to find unpainted strips. If the rendered ends break into a few isolated threads, bring the higher weight back along part of the shaft and soften the new boundary. Keep the extreme end lighter. Record the **Draw** target and inspect the resulting weight gradient separately after smoothing.

Accept the taper only when the profile reads as one point and the end view still has coverage around the shaft. Check the full adjoining coat in the intended poses separately.

### Separate the elbow gathering from the chest hollow

- Check the inside of the thigh and front of the lower leg for separate parts. If the inner thigh parts into front and rear banks, comb each away from its dividing line. Check for lift from a grazing angle before changing length. For flat inner rows, scope a light **Puff** stroke to one limb and recheck clearance to the opposite leg.
- Isolate one foreleg by its roots, excluding the neighboring chest fringe. In a profile with a pointed elbow gathering, draw upper guides down and lower ones up. Set the sag in the longer rear hair with intermediate controls. Check that the front still parts and that the inner coat falls without filling the gap between legs.
- If the chest shows a broad central hollow, inspect the mask under the jaw. A preview of the forelegs can cut off the upper fan. Include the throat and chest together, then compare the outward throat sweep with the converging inner chest rows. Bring the inner rows toward each other in small passes and let the outer banks fall. Stop when the hollow matches the reference and the elbow turns still read.

### Recover a pale patch in front of an ear

1. **Locate the patch.** On a working copy, inspect the approved color image on the emitter. Mark the patch on the surface and use a line that remains legible over high weights. Hide the dark overlay. If the patch is already absent, verify the image, UVs and base coat first.
2. **Follow the tips backward.** Show the overlay alone in a contrasting display color. Trace the hairs crossing the mark to their roots in profile. If the sweep agrees with the reference, ease the overlay's density weights at those roots. A mask that ends exactly on the line can still bury the patch. If only a few paths turn the wrong way, correct their bend before reducing coverage.
3. **Check two landmarks separately.** When the dark mix falls short at the inner ear margins but hides the warm coat in the middle, extend the footprint sideways and weaken its center. Soften the internal weight transition. Check that the brow markings remain distinct. Judge the mixture with both layers restored at the original child counts. The display color shows reach only.
4. **Verify the outline.** If the face still reads as round, compare the cheek recess and neck depth from the front and below. Inspect the underlying neck coat, outer ruff and small lock guides in turn. A trim to one can leave the old outline in the other two. Check the upper slope in profile before shortening the sides again.

### Read the head and chest from the front

- **Cheeks.** Compare the height of the widest point in two similar views using the eyes and nose as landmarks. Adjust width and lift separately. If the face grows too wide, trim both sides without moving the corner up or down. Look from below for a step behind the cheek. If the cheek matches, grow only the short neighboring bank to bridge the step.
- **Crown.** Protect the ear guides by their roots. Check the front tuft, the strip between the ears and the longer hair behind it separately. A high dome may need a backward sweep before shortening. Check for crossings under the ear and for a tuft covering the opening when the ears are visible again.
- **Throat and chest.** Compare the width under the chin with the lower fan. A clear part can still be too narrow at the bottom. Mark any low gathering separately from the two outward sweeps. Check the join in profile for crossings. To inspect a dark recess, temporarily use **Solid → Flat** with **Single** neutral gray. Check the skin from below and restore normal shading before judging the depth.
- **Forelegs.** Distinguish the raised front ridge from the side hollow. Use stabilized surface marks and orbit to verify each. If the split fades toward the paw, taper the divergence down the leg and check that the other turn survived. Protect the hind legs by selecting in profile.

### Separate claw exposure from gaps in a foreleg coat

On a saved copy of a legacy particle groom, compare the same front, side and underside views with guides alone and with children. Keep the child count, lighting and strand diameter fixed.

1. **Hair on the claw.** Locate the roots before moving any guides. If the bare tip of a dewclaw emits hair, verify the leg system's **Density** group. Hide the coat display, select just the claw faces in Edit Mode and inspect both limbs from below. In Weight Paint, use face masking and subtract only from the intended area. Check the shared boundary vertices for loss of coverage. Restore the display. If roots are already outside the claw, follow the overhanging shafts instead.
2. **Few locks around the ankle.** Check the gaps between parents in an oblique view. Verify **Add → Interpolate** where surrounding guides already follow the desired flow. Compare a small batch on broad, sparse skin with **Count 1** beside a claw or in a toe cleft. Inspect the other side after a mirrored stroke. If a new guide doubles an existing one, verify the selection and remove only that surplus **Particle**. Deleting a **Key** changes the path.
3. **Even grouping across the shin.** Mark the hollow on the reference. If it separates a smoother front from a tufted rear, check the active clump image and its polarity on a small area first. Weaken the front while keeping a few bundles along the hollow where the reference shows them. Review at paw scale before changing guide spacing again.
4. **Fine locks expose skin.** At fixed guide spacing, toggle **Children → Clumping → Clump Noise**. Count smaller divisions across one span and inspect the skin between them. Reduce the noise if it disrupts the sweep. If the divisions read well but the bases are too narrow, try raising the early interior point of a descending **Clump Curve** with the tip end fixed. Reject the edit if it merges the tips or hides the part. Confirm the result with the full coat and the paw flexed before production use.

### Split the paw from a shared leg groom

Mark the intended transition around each foot before editing weights. If the fur around a raised dewclaw belongs with the paw, follow that rise in both masks. A level cut can leave an isolated patch of leg hair. Check the copied paw group for stray positive weights higher up the inner leg. Inspect leg alone, paw alone and both together at the same scale.

- **A noisy toe silhouette after duplication.** Verify the paw has independent settings. Compare **Clump Noise** on and off there with the clump curve unchanged. If the toe groups become clear but remain chunky, compare their profile along the curve. Check child counts in the viewport and render separately.
- **Clean front toes and widely spaced rear locks.** Keep the settings that worked on the front. Inspect the hind sole obliquely. Look for sparse guide rows on the facing walls of the digits and around the central pad. Correct the emission boundary first. Add support in the remaining strip, preserving the uncovered pad and the cleft. Check that both feet still read as separate toes with children visible.
- **Variation is absent, then overwhelms the edge.** A near-black roughness image can suppress variation even with Random Threshold at zero. Verify the active influence and image. If white increases it, open up the toe crowns a little and revisit the front and bottom margins. Ease the signal at those edges if they fray. Save the image and check both pairs with the legs visible.

### Select one toe when the guides overlap

In a legacy particle groom, a circle over a toe can catch keys from its neighbor. If the next toe moves during a test stroke, undo the stroke and rebuild the selection from the sole.

1. Isolate the foot on a working copy. Start with all its paths available and use **Select Roots**. Confirm that only root keys are highlighted. Deselect the roots of the toe to edit, following its footprint around both walls. Check from another angle for roots hidden by a pad.
2. Use **Select Linked** to extend the remaining selection to whole paths. Verify that every other toe is highlighted. Invert the selection within the isolated set. The chosen toe should now have complete paths selected. If another toe lights up, check for stray deselected roots before combing.
3. Trace the lower density falloff over the current paw. Compare the selected roots with the mark in wireframe. Where a sparse row ends early, add support inside the boundary. Where a bare spot appears only after combing forward, check for paths entering the raised joint first. Lift them just enough to clear it. Preserve the slope toward the claw and the setback of the outer toes.
4. Restore children. Look down the claws to check separation, across the paw to check the joint profile and from below to check the pads. Repeat the selection for each toe. This checks the resting shape only.

### Preserve clearance over each toe

1. Set the length over the toes and under the paw separately in side wireframe. Isolate the guides with **Hide Unselected**. Use **Clip Region** (Alt B in the demonstrated keymap) to see the toes from above. Clipping controls visibility. Check the actual selection before editing.
2. Comb forward over the toe tops and downward on the sides where supported by the reference. If a short path refuses to lie down, record **Deflect Emitter → Distance** and test a small reduction at the model's scale. Inspect from the side for penetration. A single straight segment cannot hug a convex toe. Keep a little lift until the path can bend, then restore the previous brush setting.
3. Orbit to expose the inner faces between digits and the heel. Distribute additions evenly before thinning. If a cleanup removes a needed turn, restore the original selection and try a smaller distance. Use Count 1 for isolated gaps. Check each claw and pad from below. Distinguish an overhanging tip from an unwanted sole root before removing any particle. Clear clipping, reveal the hidden guides and check all four feet on the full animal.

### Find the last row of hair around a nose pad

Check the bare material in profile, the bare mesh from the front and the coat from both directions. Keep three outlines distinct.

1. **Material blend.** A hard line still visible on bare skin belongs upstream of the groom. If a color attribute mixes two textures, preview that attribute and verify which side each value selects. Move the boundary a little and soften its edge. If the nose texture climbs too far up the bridge, pull it back before touching the hair. Mark the resulting pad outline on the shaded surface.
2. **Growth.** Trace the short face layer to its density group. Follow the nostril loops from the side and check the concavity below the nose from the front. The sides can need more growth while the center needs less. Check the mouth line and the top of the bridge. Mark the adjusted growth boundary separately.
3. **Reach.** Inspect roots against the second mark. Within an approved working copy, repair sparse support inside the boundary and identify roots spilling outside it. Taper the last row toward bare skin. If a bald ring appears with children on, try restoring a little length before expanding the footprint again.

### Open the groove below the nose

Check the front portrait with each muzzle layer alone and then together. If the central groove disappears only in the combined view, ease the extra layer's **Density** along the groove on a copy. Blur its two inner margins and check the overlap again. If the hair is now sparse but still starts too close to the nose, inspect the base layer separately. Open a small notch immediately below the nose and preserve the strip above the lip. Check the profile and both mouth corners. A continuous gap down to the lip means the base cut went too far.

Before placing whiskers, preview the approved body texture on the bare muzzle and locate the spot rows. Give whiskers a separate named system. In a legacy hair setup, thin and shorten the initial paths so they do not obscure the surface. Two segments can show an initial bend. Check the intended curve before deciding on the final resolution.

### Shape individual whiskers around their painted origins

On a copy, expose the approved base color on the bare muzzle. Place one parent at each intended follicle mark and rotate to check the actual origin on the curved pad. For a fan that sweeps back, set its envelope from above. Shorten the foremost guides, let the rear ones reach farther and check the shorter lower row against the lip in profile. From the front, break up parallel pairs without losing the overall sweep.

- If the arc looks polygonal, raise Viewport Display → Strand Steps to test display resolution before adding editable segments. Check the rendered curve separately. A negative Strand Shape with a closed zero tip is a taper trial. Read root diameter together with Diameter Scale.
- For a single varied strand per parent in legacy particles, test Simple children at zero radius with both counts set to one. Compare Render → Timing → Random for length against Roughness → Endpoint for displaced tips. After hand combing, compare with Endpoint back at zero. Keep it there if the manual arcs already separate the tips.
- If black paths turn white or glossy when the full surface returns, inspect the particle material slot and its actual shader. Viewport Display color only helps identify the paths. Compare a black Diffuse BSDF with a near-black Direct Coloring Principled Hair BSDF under the same light. A Blender 3.6 trial put diffuse first and hair second in a Mix Shader at 0.2 with high radial roughness. Swapping the inputs reverses the weighting. Judge the highlight at portrait size before thickening a strand.

### Separate a wide lash band from gaps along the lid

Trace the bare socket first. With the head coat visible, trim spill at the lower edge and inner corner separately from any thin patch above the outer corner. Give the upper lid a narrow density group following its edge loops. If copying a head particle system, duplicate its settings, assign the new density group and inspect inherited clump bindings. Isolate the copied head paths before planting the lash arc. Remove only those old paths on the copy.

Check the generated strip edge-on. If interpolation fills a broad band, test Simple children at a small radius with random roughness off. Radius controls spread across the lid. Fill gaps along the arc with individual parents, then remove crowded inner starts and shorten the inner ends progressively. Trim an overhanging outer corner locally.

For roots sitting too high, save a copy and temporarily release Preserve Root Positions only for the affected move. Check for starts floating above or buried in the lid. If necessary, disconnect and reconnect the active hair system on the copy and verify attachment in profile. Restore root protection. Show the eyeball, compare both eyes with shading restored and check a blink separately before accepting motion clearance.

### Separate the lash angle from the height of the row

If the eye looks rounder than intended, compare the outer fringe angle with the bare lid before changing the eye shape. Tip a drooping outer end upward locally. Restore the eyeball and coat and inspect the whole arc in profile. Its outer slope can be right while the entire row still sits high. Correct that offset separately, verify contact, then shorten and soften the ends. Judge expression at portrait size and check both eyes.

On an independent lash copy, trace any inherited particle textures and clump or roughness weights. Keep the lid density group. Only unlink controls verified to be unrelated to this strip. Preserve the original assets and other systems. For a crowded outer corner, thin individual starts and check the gaps from below. Test a wider Simple radius separately from Endpoint noise. If the ends look ragged in shading, compare Endpoint at zero and ease the grouping before adding more parents.

### Blend bright coat roots into dark eyelid skin

Confirm that the pale marks begin on the skin. Inspect the head coat alone and with the fringe. Work on a separate material assigned only to the intended systems. Use the verified skin texture with its matching coordinates. If the existing color attribute is fully occupied, make a fresh black one. Paint a local mask around both sockets, check the inner corners independently when mirroring is off and soften the edges.

1. Preview a rising Intercept ramp with a conspicuous test color in A and ordinary coat color in B. If the ends light up, check the input order before changing the ramp. Narrow the marked root region and compare B-Spline interpolation for a softer transition.
2. Replace the test color with the local skin sample. Use a second Mix to build the factor for this skin-to-coat blend. Set its A to white, B to the rising ramp and Factor to the isolated socket channel.
3. Check three points. Outside the socket the factor should be one. Inside the mask it should be low at a root and high near its tip. A uniformly dark brow suggests an overextended mask or ramp. Restore full shading before judging contrast.

### Let a few long hairs break a close muzzle

If the profile reads as a single smooth shell, isolate a sparse fringe above the short hairs. On a verified working copy, give it independent particle settings and a copy of the density group. Preserve the exclusions for the nose pad and lips. Fade the rear boundary before the cheek, trim surplus parents and inspect the lower jaw with the base coat and whiskers visible. A continuous second outline means the fringe is too crowded or too long.

If Random barely responds, trace both the particle texture influence and the Roughness 2 vertex group. A layer can inherit both while Clump has its own separate inputs. Record the actual fields before testing each influence independently on the copy. An old Random value can become excessive as soon as a restricting mask is lifted. Start low again, then judge Size and Threshold separately. Keep the original maps intact.

### Check the crown of a tail before changing the whole curl

Inspect the shaded back from above, then isolate the base, broad locks and dark accents in turn. If the same paired roots recur, turn X Mirror off before editing. Replace only conspicuous pairs with staggered guides. Match the existing key count in the Add brush. Its Keys field and the path preview steps control different things. Follow the base direction with each secondary layer while varying the bend.

If short strands still cross on top but the long side locks need their curl, copy the tail weights into a separate group. Paint a soft strip over the short paths and inspect it from underneath. Assign the strip to Kink with its influence inverted, keeping Density unchanged. Check that the crown settles and the sides retain their curl. If a few tips still break the contour, look down the axis to find the long guides before changing any group.

### Reduce simulated guides without losing the belly outline

1. Keep an unmodified groom and capture the same side view of the complete coat and each long region proposed for dynamics. Mark the low point of the belly, the rise toward the thigh and the transition behind the front leg. Check that X Mirror is off.
2. On an independent copy, compare the active density weights with the generated patch. In Particle Edit with children visible, select the roots to keep in wire view. Check both sides and underneath for legs selected through the belly. Protect the transition band and hide the keep selection. If child display stalls, use the marked weight boundary to identify candidates instead.
3. Inspect the visible remainder before removing confirmed surplus parents from this system alone. Reveal the protected paths. If the outline holds but the patch looks transparent, increase interpolated child amounts gradually and check both display and render. If a turn disappears, recover its supporting guides first.
4. Compare the same camera in a second render slot with all intended layers restored. Judge coverage, lock direction and landmarks even if individual hairs shift. A static match establishes appearance only. Compare motion and simulation time separately before claiming a speed improvement.

### Recover whisker spots hidden by the short coat

Inspect a few dark centers and the pale intervals between them. Compare the source image, the bare shaded muzzle and the generated coat at matching scale. If the dots are distinct in the image, mark them on the surface before restoring the complete shader. These are marks in the coat. Long whisker placement needs a separate check.

- Look along the muzzle from above and below. Excess lift can coexist with sparse coverage. Compare the reach of the leading and trailing rows before adding parents. Check the lip corner after each change.
- If a separate pad layer is justified, preserve the original groom. On a copy, restrict a duplicate density group to the patch, checking under the jaw for stray islands. Verify independent settings and inspect the full extent of copied parents. A density group can hide unrelated guides in the preview. Check each layer alone and together for doubled coverage and a visible seam.
- Test two small spots on a separate image. With a direct density influence, a white field carries the coat and dark centers reduce coverage. Check that the active UV map places each spot under its mark. Confirm **Influence → Density** and **Hair Length** separately, including any inherited influences. A dark center seen through fewer fibers cannot prove that individual paths got shorter.
- If a dab looks broken, inspect the brush texture and its mask before increasing image size. Compare a plain stamp on the same canvas first. If the mark still spans too few texels, check UV allocation and resolution. Keep deliberate noise on the surrounding clump image separate from the spot mask.
- Read **Display Amount** and **Render Amount** on each system after the final assignments. They may differ during setup. Check the shaded result at its intended distance. Stop if the spots merge, the lip disappears or a pale border reveals the pad.

### Bend a facial guide without losing the part

Work on a copy of the approved direction pass in legacy Particle Edit. Look closely at a single path. If it has only a root and tip, **Subdivide** once in Point selection to give it two segments and a middle control. Check the selected region before applying this to a whole coat. Skip paths that already have the controls they need.

- **The tips need to turn.** Use **Tip** (3 in the demonstrated keymap) for a small backward sweep along the muzzle or a downward hook above the lip. Inspect the root direction and length after combing. If the entire bridge presses flat, test a small increase in **Deflect Emitter → Distance** at the model's scale and check the profile for excess lift.
- **The middle cuts across a corner.** Use **Point** (2) with root positions preserved. Select just the guides rounding the mouth corner and bow their middle points around the fold. Inspect both sides of the crease before extending the stroke.
- **New paths look straight beside curved ones.** Subdividing existing guides can leave **Add → Keys** unchanged. With interpolation enabled, try **Count 1** and **Keys 3** alongside three-key neighbors. Inspect a single addition. Count controls how many guides appear, Keys controls how many points each has. Interpolation still needs well-directed neighbors on the same side of the part.

### Balance a short muzzle against long cheeks

After copying a legacy neck system to the face, verify independent settings and the actual **Density** binding. Renaming the copy leaves the former group in place. Save the original before editing.

1. Compare the same bridge and brow with **Children → Roughness → Random** temporarily at zero. This exposes grouping. Independently test a lower **Render → Path → Timing → Random** for more consistent reach on the short coat. Restore each control separately. Count groups where the reference shows distinct locks. On a quiet bridge check coverage and crossings at the mirror line instead.
2. If paths hug the lip, inspect attachment from below. Reconnecting hair on a copy can move attachments and may leave the same flat silhouette. With sound roots, try a light Puff stroke and check that the sweep survives. Protect the mouth opening and keep strong support immediately outside it. Weight at one with Subtract active still removes influence.
3. Mark the change of length from the mouth corner toward the ear with hair visible. Hide it and grade density down through the overlapping cheek and farther down at the longest edge. Blur the internal boundary. If more children improve muzzle coverage, compare the cheek again at that count. Check the underside for crossed guides where the two jaw banks diverge. Verify lip clearance during expression changes.

### When the cheek works but the short face looks wiry

1. **Separate gathering from spacing.** Keep the current guide and child counts while comparing how tightly the tips gather. For a broad regional change, duplicate the growth group, give the copy a distinct name and put it in **Vertex Groups → Clump** on the intended system. Read the tooltip after assignment. The system, density group and clump group can have three different names. Reduce gathering over the bridge and chin, then soften the edge into the cheek. If only the ridge still bunches, check from above and subtract along that narrow strip.
2. **Break up a regular cap.** Where the reference mixes loose hair and locks, try sparse dark flecks on the light clump texture. Leave more light area at a strongly grouped brow. Check the active paint image, its other users and the image saved to disk. Compare with the weight field alone. If the surviving groups look too far apart, inspect local guides before increasing clump strength.
3. **Protect short strands from long-coat noise.** Set Random on the long fringe and use the Size just below it to adjust how frequently strands bend. Paint a separate smooth group for **Roughness 2**. One canine example used weights near 0.1 on the muzzle, 0.35 on the crown and 0.5 halfway up the cheek, rising toward the long fringe. A speckled reduction can leave stray noisy hairs on an otherwise quiet nose. Check the bridge at grazing incidence.
4. **Recheck apparent bulk.** Compare the same profile under a second angle of the original environment on a copy. If the ridges reappear, record the lighting difference before editing the coat. Magnify the boundary at the nose to separate thick bases from blunt ends. After reducing root diameter, check the settled Strand Shape value and the taper with Close Tip visible. Return to the intended view. If individual widths work but the coat looks thin, test one more interpolated child at matched display and render counts. Recheck reach separately under Path Timing.

### Recover cheek relief and local exceptions

- **The bare cheek has a ridge that disappears under the coat.** Rotate the solid viewport studio light over the bare skin. Mark the crest and the neighboring hollows, then restore the original view and check the guides almost edge-on. If the tips form one smooth slope, lift the crest with a small Puff stroke. Compare a little extra reach there with slightly shorter, flatter flanks. Check the generated coat with the marks hidden. If the ridge survives but the lock behind the mouth points down, comb its middle back around the corner. Judge the length of the next patch separately.
- **The eye hollow looks carved.** Follow the depression from the outer corner toward the ear. Where the reference shows a fading groove, shorten the center most near the eye and ease off toward the temple. Lift the lower bank lightly. A line pointing straight back can still look cut in. Blend the sweep downward into the cheek, check the reach of the lower row and inspect the lid from the front.
- **Lock count changes after painting.** Try returning some light values to an overly dark clump map. If quieting random roughness then reveals too many separate groups, inspect the distribution of roots on that patch. Recheck the lower jaw and the turn under the ear independently. A broad change to child count can alter both.
- **A small patch needs stronger grouping.** With children temporarily hidden, mark an oval on the whisker pad above the lip. Raise clump weights only inside the mark and blur the perimeter into the quiet bridge. Break up the effect locally on the clump image. Verify the active image after switching from roughness, save it and restore interpolation and both counts. If grouping reads well but skin still shows between well-spaced roots, try slightly longer guides before changing density. Recheck lip clearance.

### Thin the cheek without losing its turn

A heavy cheek can contain many nearly invisible locks. Check the cheek density mask and a single root diameter separately. If painting a brighter clump map makes the area look *more* crowded, compare the original and revised map with interpolation and both child counts restored. Count the distinct groups between the mouth corner and the ear. The brush may simply have revealed groups that were already there.

1. On a working copy, isolate one cheek by its roots. Protect the opposite side and the short face. Check from above before clipping the view. Identify the few paths supporting the turn behind the mouth.
2. If selecting the paths to keep, leave their roots selected. Expand to whole paths with **Select Linked**, then **Invert** within the isolated editable set. If selecting the excess paths directly, skip the inversion. In either case, check that the supporting paths are outside the selection before removing any **Particle**. Orbit to check the far edge.
3. Inspect the children with clipping cleared. Wide repeated gaps call for undoing the pass. On a large region try a different **Select Random** seed at the same ratio before changing the target count. On a small cheek, pick the roots to keep by hand. Repair single gaps with one interpolated guide at a time.
4. Check **Add → Keys** for new guides and **Rekey → Number of Keys** for selected existing ones separately. The latter can recall an earlier value. Three keys give two spans. Keep a more complex bend if reducing its controls would flatten it. Compare the cheek with the ear fringe restored.

### Keep the lip line clear and the eye readable

1. Look up at the mouth with children visible. Trace a crossing back to its origin. For a tip hanging over from the muzzle, correct its arc or reach. For growth on the lip itself, verify which group drives **Density**. Preserve the group, hide hair temporarily and use **Subtract** in Weight Paint over the offending vertex rows. Follow the mesh in wireframe around the entire bend. Check both lips for steps or spill onto the opposite side.
2. Show guides against the weights with **Children → None** temporarily. Check for misplaced existing roots separately. Add only on the fur side where a row is missing. Restore interpolation and the previous child counts, then check the opening from below and in profile. Keep strand diameter fixed while testing the boundary.
3. Inspect the inner eye at an angle and head-on. Where the flow divides, give each bank enough guides to hold its turn. Grow short paths at the corner only if spacing already works. Bend the lower row around the lid and down over the cheekbone. Where the reference shows convergence behind the outer corner, bring the brow and cheek sweeps together there. Keep the eyelid margin clear.
4. Compare both eyes in front view. Check where the longer brow transitions to shorter bridge hair. Verify which way the length actually changed by comparing the same tips before and after a stroke. Check the part again in profile and through a blink.

### Preserve small changes in facial relief

- **Forehead and bridge.** Track the direction from the nose toward the skull. In a canine reference the short front hairs can lie back, open to either side farther up and turn again at the brows. If a shallow hollow disappears between the brows, inspect its surface with hair hidden. When long tips span the hollow, shorten that strip in small passes before adding any guides. Keep both banks and check from above for an artificial trench.
- **Brow and temple.** One patch of pale hair can contain two directions. Trace the inner sweep toward the center and the outer sweep toward the temple. Separate cheek length from crown lift. If raising the crown gives a tall tuft with too little reach toward the ear, lengthen the short guides and lay them back. Compare the frontal height and the side slope again.
- **Muzzle and chin.** On a reference with two lateral parts, follow one from just beneath the nostrils and the other from the center of the chin. Keep the lip line between them clear. Bend the short paths around the surface in profile. Behind the mouth corner the very ends can hook upward even as the main cheek sweeps down. Limit that stroke to tips and recheck the mouth from the front.

### Check the ear fold before changing guide density

Frame a tight turn in front of the ear. Check the parent paths in Particle Edit and the same view in Object Mode. If a curved path looks angular only in the preview, keep camera, width, visible percentage and child counts fixed. Raise **Particle Properties → Viewport Display → Strand Steps** one increment at a time. Stop when the arc stabilizes. This checks viewport sampling only. A smooth preview gives no assurance about render sampling.

If a gap persists, compare parent roots with children hidden and orbit around the fold. A short projected line may point toward the camera. Where roots really are sparse, fill only the missing turn and shorten new guides progressively toward the shorter ear hair. Inspect the generated transition close up, then back out until both ear bases and the central crest are visible. Preserve the recess separating ear and skull.

### Isolate the throat and recover the cheek profile

1. On a working copy, record the production **Density** group, inversion, visible percentage and child counts. Hide the coat. Paint a separate temporary group under the jaw and over the throat. Orbit to check for spill behind the neck and missing weight under the chin. Assign the temporary group to **Density**. Reduce **Children → Display Amount** independently of the render count.
2. Inspect the generated patch in Object Mode. Particle Edit can still show parents outside it. Select the intended roots in profile and hide the rest. If proximity cleanup has broken a required symmetry, check surviving roots on both sides and at the center. Only rebuild a side if its counterpart is valid. On the copy, disable mirrored edits, remove the confirmed bad side of the isolated region, mirror the retained guides once and inspect for doubles at the seam. Verify the actual side in object space before making a unilateral edit.
3. Distinguish a split immediately below the jaw from a continuous hollow running down the throat. Look up from beneath. If the hollow is unintended, bend the inner rows toward each other in **Point** mode, then steer their ends in **Tip** mode. Let the long outer banks drop. Compare small gaps in the generated front view with the reference before closing them.
4. Extend the temporary mask to the cheek if it hides the widest point. Match the pose and compare the height of that point and its offset from the outer ear edge. Correct the bend first. If the cheek corner has fallen, move the high point up before extending it sideways. Restore the body group, mirror and display settings. Reveal all and check the full animal.

### Separate the ear rim, bowl and tuft

- Orbit from inside the bowl to the back, grazing the tip and base. Check for short paths on both faces and around the tight turn. Inspect the lip and recess separately if the animal has a small outer ear pocket. A line ending at the ridge may simply point away from the camera. If a newly added path actually goes through the wall, isolate that particle, replace it from the correct face and inspect from behind.
- Establish the short covering first. Follow any inner part in two directions. Where the reference has a short tip, fill sparse rim sections locally. Growing the whole edge can obscure the point while leaving the original gap at the roots.
- Select a narrow inner bank by its roots. Comb before growing. If the reference shows a long lower tuft, grade the longest paths toward the attachment. Inspect the bow in profile and the remaining opening from the front. For straight spikes, bend the middle controls and recheck the generated ear. Comb the back separately and compare both ears with the full coat visible.

### Diagnose a broken stripe along an ear part

Use a saved copy of the legacy groom. Match a front view of the entire ear and a grazing view along the rim. Keep the opening, apex and base in frame for the first comparison.

1. **Check both systems.** If the ear was split from a head system on the same mesh, inspect the two density groups alone and together on both ears. Follow the attachment around the back. Two active rows can form a ridge and two weak rows can expose a stripe. Check the settings user count before tuning one region independently.
2. **Locate the first crossing.** In wireframe trace a single guide from its root. Return to solid and look across the fold. Compare the cage and the evaluated surface at the same angle, then restore the original stack. A gap seen only after subdivision calls for a clearance check. For a buried midsection, lift that path with Comb. For a short path that cannot follow the fold, test a smaller Deflect Emitter distance and check for penetration. If the root itself appears displaced, treat **Disconnect Hair → Connect Hair** as a system-wide experiment on the copy. Compare both faces and discard the trial if any roots change sides.
3. **Read the split by roots.** Mark its angle and the point where it softens in the reference. Isolate the region, use **Select Roots** and refine one side before expanding to linked guides. Inspect the reverse wall before combing. Invert only within the isolated set to sweep the other side. If an interpolated addition leans across the split, undo and place one parent closer to its intended neighbors. Refresh the root selection to include new paths.
4. **Check the generated banks.** A flat crest can appear thin from the front even when roots are tightly spaced. Check height in profile and lift a small area before adding more. Once raised, a previously buried row can make the ear too full. Compare child display and render amounts before thinning. Evaluate lock spacing separately from grouping strength. Verify the active image and its influence before painting. Preserve a softer rim where the reference shows loose fibers beside tightly grouped inner tufts.

Restore all hidden guides and inspect both ears with the head coat. Stop when the turn reads continuously from both views and the opening remains legible. A still preview cannot verify clearance through an ear flick.

### Separate ear density, taper and lock size

- For an overfilled opening, identify the density group and turn off the child preview on a copy. In Weight Paint, **Weight** sets the target and **Strength** controls how strongly the brush approaches it. Reduce the deep bowl only to the part, soften the boundary and inspect the reverse side. Restore the children. Preserve the short cover at the rim and grade reach toward the longer inner fan. Look for a local reversal at the bottom before sweeping the entire fan one way.
- Compare frontal and side illumination at fixed framing. If side light reveals the missing layers, test the production light before adding detail. If individual strands still look thick, compare **Strand Shape** at fixed diameters, then **Diameter Root** at fixed shape and scale. If the outer fringe still reads thin, check the reach of the existing guides in profile before adding roots.
- For a noisy crest, compare the long tuft, the rim and the back. If only the shorter fields need less variation, check the particle roughness image and its influence. Test gray where some variation should survive and a darker patch around both faces of the tip if necessary. If the bends are still too frequent everywhere, vary the **Size** directly under **Random** while holding its amount and roughness **Threshold** fixed. Confirm the image again before returning to the clump map.
- For an even blur of tiny tufts, inspect one wider group formed by combing several neighboring parents toward a common sweep. Vary group widths and check the whole ear. If increasing clump influence only makes more small spikes legible, inspect crowded roots in wireframe. On a recovery copy, select only verified surplus paths directly and check the far side. An inverted selection can include unrelated guides outside the patch. Stop if the part opens or the outline loses coverage.

Check the final contour with the full head visible. Flag floating roots separately even if the rendered coat looks full.

### Add finer locks without doubling the whole coat

Compare the flank and the belly edge separately at the reference scale. A continuous mass of equally wide locks suggests a missing scale of grouping. A few individual hairs breaking the outline call for a different pass. Check the finer groups first with the original silhouette as a control.

1. On a working copy, duplicate the body particle system with **Duplicate Settings**. Verify independent settings. Copy the mesh density group separately and subtract regions outside the intended upper flank. Assign that copy in **Vertex Groups → Density** on the new system. Matching names do not establish a binding. Toggle each layer alone. If the new layer still reaches the shoulder or the original loses coverage, check the assignment before editing guides.
2. Reduce the extra layer's viewport and render child counts together. Quiet random roughness temporarily to inspect the locks. Check inherited clump texture influence on the copy before increasing clump strength. Preserve shared images and source settings.
3. If the groups become narrower but just as numerous, inspect parent spacing from the side and above. Distinguish paths hidden for selection from roots actually removed. Recheck the combined coat before adding strays. A sparse isolation view is insufficient to judge the finished outline.

### Distinguish a center seam from matching locks

Start with the front silhouette. A continuous split, a pair of identical locks and a change in direction at the jaw can survive independently.

1. Inspect the parents on a copy with X Mirror off. Fill only unsupported spans at the midline. Stagger the starts and turns of unmistakable mirror pairs, then recheck for holes with children on. Stop adding parents once the continuous split disappears. Below the nose, preserve the deliberate groove when filling incidental gaps.
2. If paired shapes remain, select the underside from the side, hide unrelated guides and clip a working view with Alt+B. Define the large turns at the edges, vary a few arcs inside each and stagger the lower ends. Clear the clip and inspect from below. If prepared groups still look dispersed, briefly zero Children → Roughness → Random and restore it after inspection. Confirm the clumping image and polarity. In a direct strength map, lighten a weak lower group or darken over-grouped brows locally. Save the edited image. A white roughness mask alone says nothing about the underlying amount.
3. Trace the upper limit of the main throat weights. Temporarily show the main parents thick with children off and Render → Timing → Random at zero. Record the original values first. Against these paths, isolate the neighboring cheek and fine locks in turn. Correct curves that cut across the underlying sweep. If an existing guide lacks control for a bend, try Rekey on just that selection. Four keys were sufficient in one legacy setup. Add brush Keys affects new guides.
4. Restore the original widths, variation and children. If the fine layer still vanishes despite following the right direction, compare the fraction in Render → Timing → End before growing guides. One trial went from 0.85 to full reach and settled at 0.93 with Random fixed. Compare the front and profile in separate render slots. Protect the finished throat when selecting chest guides from underneath.

### Check where two systems meet before thinning

If a low step remains beside the ear, orbit behind it and look for short parents hidden by the rim. Grade their reach into the crown. Restore normal thickness and child counts before assessing dark accents. If the outline is full but a dark patch remains, inspect the accent density behind the ear separately and soften its boundary.

For a line running down the chest, check the chest, abdomen and throat separately and then together. Filling one thin strip can produce a crowded group above it. In legacy Particle Edit on a saved copy, isolate the crowded patch in profile and select roots to **keep**. Remove excess starts from that selection. Expand to linked strands, invert within the isolated set and verify every highlighted strand is surplus before deleting whole particles. If the inverse includes surrounding paths, undo the selection and isolate again. Compare the generated edge with adjacent systems restored.

### Give a long throat fringe depth

In profile, compare the tips at the center of the throat with those near the jaw and chest. Lengthen only the middle if the reference calls for a fuller arc. In front view, comb the interior keys into shallow neighboring curves. Inspect the underside for crossings and check that the center has not opened into a straight slot. Bring back the cheek fringe and correct the few throat tips that jut through it before copying the system for narrower locks.

If the new layer looks wiry, hold its reach fixed. In **Children → Roughness**, compare **Random** for the amount of disturbance, the adjacent **Size** for how frequently paths bend, and **Threshold** for how many show it. Try raising the threshold when the bent locks look right individually but too many of them compete with the base. Check the mixed coat at normal size before changing length.

### Check a copied ruff at two scales before brushing

1. **Frame the entire animal with the copy isolated.** A tuft that seems to float in front of the chest can start at a toe. Orbit to trace it back toward the emitter. Compare editable roots with the evaluated children, then inspect the actual **Density** group in Weight Paint on all four paws and around the mouth. If the copy shares weights with the base, give it a separate group before removing unintended weights. Verify the isolated result and the base again before using a broad **Length** brush.
2. **Return to the neck at the intended viewing distance.** If the detail needs a narrower bundle, test the tip end of **Use Clump Curve** before the root end. Keep strand diameter fixed. Check whether inherited textures control the response. Preserve the shared sources and isolate any changes on the copy. Restore the base before deciding how many groups to keep.
3. **Compare the isolated and mixed silhouettes in neutral shading.** If the entire layer falls short, check the available path length and **Timing → End** before growing guides. If the shape is good but the tips now overshoot uniformly, try reducing **End** at fixed **Random** on the copy. This keeps the longer guides editable. Recheck the crest and the underside. An overshoot confined to one edge needs a local correction.

### Diagnose a missing whorl or a fringe that disappears

- **A cutout in the fine layer exposes skin.** Show the base alone from the same angle. Its whorl should still fill the cutout. If both layers lost the turn, restore the original weights before making another cut. Check whether the two systems share a mesh group. Copy the restored group, bind the copy to the fine layer's **Density** field and repeat a small test cut. Verify the base alone again. Sparse strays may need the full original footprint.
- **The locks stay evenly spaced despite varied roughness.** Test a local density change in the fine layer. Look behind the shoulder for a new gap. To confine disorder to the belly center, inspect the underside. One soft central stripe can drive **Roughness 2** and **Roughness End** when both effects belong in the same places. Check both bindings with the overlay off and the base visible.
- **Long strays vanish into the coat.** Compare the isolated edge and the combined coat. At fixed **End**, reduce **Render → Path → Timing → Random** if too few tips clear the neighboring locks. For a fringe that reaches far enough but tapers away, check **Strand Shape** while keeping the tip diameter at zero. Check the front and back of the leg separately. Keep a clean shin if only the rear outline breaks in the reference.
- **A bend still looks rigid.** Inspect the editable keys on a small rear row. Test **Rekey** only where extra controls are warranted, then comb the bend. Increasing **Path Steps** refines the rendered curve but cannot supply an extra editable point. Check the projection at the hock before extending adjacent paths.

### Distinguish crowded clumps from a poorly supported turn

Keep child count, clumping and view fixed. Compare a crowded front edge of the ruff to the next change of direction. Where parents drive the visible clumps, tightly spaced roots can produce too many narrow locks even if the nearby bend needs **more** support.

1. Save a copy. Isolate only the affected patch. Use **Select Roots** in point selection and inspect the spacing in wireframe with a clipping region (Alt+B in the default keymap). A clipped view alone does not isolate the editable set.
2. Deselect a few redundant roots. Expand the retained selection to entire strands with **Select Linked** (Ctrl+L). Invert once (Ctrl+I). Clear clipping and verify the highlighted strands all the way to their tips from two views. If other regions, partial paths or mirrored partners would be affected unintentionally, stop and rebuild the selection. Remove only the verified surplus particles.
3. Recomb and compare the generated patch to the saved version. If a nearby turn collapses, restore support at that turn. If the clump count barely changes, inspect the actual grouping controls before thinning further. From below, check for a dip in the outline caused by short paths. Correct their reach locally and compare the crest and throat again with the full mask restored.

### Check a missing diagonal in a neck ruff

Register the ear base, cheek and shoulder in the same profile. Mark where the upper locks sweep back and the throat locks fall. If the reference shows a diagonal meeting between them, compare that line in three views.

- **Generated profile.** Record both child amounts. Temporarily reduce **Roughness → Random** to zero to count distinct groups. Check the crest and throat independently. Crowding under the jaw can coexist with a thin crest. Restore roughness before the lit comparison.
- **Editable roots.** A neck density mask may display a short collar while the copied paths extend over the head and body. Inspect the editable extent from above and the side. Verify the actual selection behind the cheek before touching the central band. Protect the existing ear fan and shoulder turn.
- **Lit profile.** Recheck **Display Amount** and **Render Amount** after a density adjustment. If both changed, restore the intended render count and compare at the previous display count before crediting a change to the guides. If the silhouette and number of groups match but the diagonal still disappears, inspect which way the two sets of shafts meet. Changing the randomness of the ends alone cannot establish that sweep.

### Give the middle ruff weight and a curved edge

Compare a front section through the cheek with the same side profile after each pass. Mark the lowest ends at the cheek, middle and shoulder. The **drop** in profile depends on both guide length and tilt.

- **The long row projects sideways.** Isolate the bank (Shift+H) and clip a front section. In point selection comb the full arcs downward. Check backward sweep in profile. Only then use tip selection and **Length** to recover missing reach. If the row below sweeps too far back, view it from above and bring it forward. Check that the layers still overlap.
- **The row hangs like a curtain.** Gather the free ends of each narrow strip toward its own centre. Look for gaps that open toward the tips while the roots stay covered. Vary the widths of the locks and keep support even through the bend. Check in section for crossings. With child count and Clump fixed, test Parting on interpolated children to see whether interpolation is filling those openings.
- **The edge follows a ruler.** Check root support in wireframe first. Shorten the lower bank slightly. Within the isolated upper bank retain longer ends near the cheek and shoulder. Lift a few central arcs from the front and recheck their projected drop from the side. If the centre still hangs low, shorten it locally. A hole at the roots or a sideways bump signals too much correction.
- **The throat loses its softer outline.** With the pointer over a guide, use Select Linked (L in the demonstrated keymap). Lift small neighboring rows from the front. Hide finished paths with H. If distinct shoulder locks spread too far into the throat, turn the lower guides forward before reducing clumping across the collar.

Clear the clipping region and reveal all guides (Alt+H). Check the generated children in profile, from below and in front. Confirm that the recess survives at the intended viewing size without exposing skin. A static profile cannot establish clearance when the head turns.

### Keep the crest layered and the throat soft

A full throat can have faint clumps and still need extra guides on its centre line. Diagnose three different failures from the same front, side and overhead views. Preserve a copy of the original settings and image files.

1. **The ridge behind the ear points up.** Trace the direction from ear base to shoulder in profile. Check the fall in a second reference. Take one row of roots at a time, gather its ends and hide it before working on the next. Reveal the set. Trim genuine outliers and comb the arcs of the upper rows to follow the slope. Inspect the layer breaks from above. A stronger clump setting cannot turn a rising crest down.
2. **The top looks packed while the underside looks thin.** Inspect the neck system's **Density** vertex group. Reduce **Display Amount** until paths and weights can both be read. Hide the system temporarily if painting lags. On the copy, test a lower weight across the crowded middle and crest while preserving coverage under the jaw. Blur the internal transition and check the outer mask for spill onto the shoulder. Restore the system, child type, counts and any changed **Diameter Scale**. Compare again at the intended thickness.
3. **The throat is full but the locks stand out too much.** Keep the density group fixed. Verify the neck system's clump texture, UVs and paint image even if the slot is named after the body. With children off, use the parents to locate the patch. Test a small darker mark and restore interpolated children. If it weakens grouping, extend the mark along the base. Recover the neighboring locks with lighter strokes where needed. Save the intended image separately and verify it after reopening.

Finally look straight under the muzzle. If a vertical split remains, inspect the roots along the centre. Add support only in unexpectedly wide intervals and follow the flow on each side. If the field is continuous, check whether the two banks are combed away from each other. Review in front and profile with the other systems visible.

### Separate curvature from grouping on the legs and chest

- **The front leg looks ribbed.** Check the elbow, middle and wrist separately. If the elbow is straight but rows below it form deep repeating bows, bend the elbow guides and relax the intermediate points lower down. Switch to tip selection to vary the final turns in small groups. Restore children and compare the inner and outer views before painting clump strength. A smooth side view can hide rows of identical arcs on the front.
- **The rear fringe looks cut straight.** Inspect the roots from behind before thinning. In profile, check whether a short, flat bottom edge and a projecting middle have joined into a single line. Try lifting and extending the lower fringe while shortening the middle slightly. Stop if the change hides the paw or moves the bend of the hock.
- **The chest is busy in profile and hollow in front.** Trace the narrow band of parallel guides above the spreading fan. Exclude the fan and the upper transition from thinning. Check the remaining roots for pairs and holes individually. Once the side rounds out, look straight into the depression between the forelegs. Lengthen only the short guides inside it. Preserve the central break and compare both shoulder joins.

### Find the layer that straightens a broken crest

Register two landmarks in a side view, a dip along the crest and a gap between locks below it. Compare the base alone, base with strays, base with dark guards and all three together on a working copy.

- If the **interior gap** closes under the strays, trace their **Density** group. Try a small reduction over the roots feeding the gap and soften the boundary. Check **Parting** separately. Back it off if the stray coat starts making conspicuous divisions of its own.
- If the **dip** disappears, look for long paths bridging it. Save the base settings, temporarily show its parents with an exaggerated width and follow their fall when combing each overlay. Leave some independent tips. If dark ends still look blunt, check their taper separately. Restore the base width, shape, path randomization, children and any viewport aids before evaluating the combined edge.
- If the crest works but the throat has a single long point, show the cheek and underside together. Check for short ends at both joins before trimming the middle. Extend the deficient side of each join and check front width as well as profile.

### Give the cheek a local clump control

For many small, sharply gathered locks, first comb a few neighboring banks toward common ends. Keep smaller groups between them. Use the front view to check spacing and the side to check the sweep.

1. Trace **Vertex Groups → Clump** on the cheek and adjacent systems. If others need the existing group, leave it intact. A duplicate of the cheek's **Density** group can supply a local footprint. Rename the copy and assign it only to the cheek's **Clump** slot. Verify that growth still reads the original.
2. The copied gradient would weaken grouping wherever growth is sparse. Establish the intended baseline across the active roots, including the underside. For a direct, non-inverted influence, test full weight there, then reduce it locally and feather into the rear locks. Compare a neighboring system before and after.
3. Restore children. If the cheek now looks thin and diffuse, check child amounts at fixed clump weight first. If coverage returns but the locks remain weak, recover part of the local weight. Recheck the join with the short face hair visible. A clean isolated cheek cannot establish that the transition works.

### Inspect the generated coat without mistaking display contrast for density

1. On a disposable copy, record child settings, the particle render material and viewport shading. In **Solid** with **Color → Material**, give the hair a contrasting material slot via **Particle Properties → Render** and its material's **Viewport Display** color. Changing this assignment can affect renders. Keep production materials intact.
2. Compare the same view with guides alone and **Interpolated** children. For a deliberately strong grouping test, try **Parting** and **Clump** at 1 with **Virtual Parents** at zero. Compare at fixed viewport count. Toggle **Cavity** to read the ridges. Turn it off to inspect a dark ear bowl before deciding that roots are absent.
3. At a suspicious gap, compare roots with the supported **Density** region. Distinguish a clump exposing skin, missing parents inside the mask and stray roots outside it. Repair genuine holes individually. For an overfilled patch bracket the cleanup distance on the same original selection, between visibly crowded spacing and loss of a useful turn. Check the adjacent patch for unintended thinning.
4. Restore the material, shading and original child settings. Compare both profiles and the underside again. An exaggerated viewport can expose a directional mistake. Final coverage and expression clearance still need a normal preview and a deformation check.

### Separate lighting, taper and regional coverage

- **Lighting.** If Rendered view turns black, check the scene lighting and active World before touching the groom. In a matched study, verify the original environment and color management. In a separate diagnostic copy, compare pale fibers over the existing surface and a darker backing. Verify the selected material belongs to the skin. A contrast change can expose a gap that was already present.
- **Relief.** For a mapped World, trace **Texture Coordinate → Mapping → Environment Texture → Background → World Output**. Hold the camera and exposure fixed. Turn Mapping Z and let the rendered viewport settle at each angle. A bright source that enters the background changes edge contrast too. Choose a view that shows the shadows between locks, then freeze the lighting for guide comparisons. The angle is specific to that map and scene.
- **Taper.** With children and root width fixed, compare the existing **Hair Shape → Tip** with a zero tip diameter. Record **Close Tip** separately. If the fringe gets finer but a hollow remains, examine root spacing and the reach of neighboring guides at that hollow. Do not infer the number of guides from the apparent width of the ends.
- **Coverage.** Trace the active mesh group to the system's **Vertex Groups → Density**. In a working copy, record the child mode and counts. Show the parent paths over Weight Paint with **Children → None**. Draw a small patch at a lower target weight, feather its boundary with Blur and inspect the underside. Restore the original child mode and amounts before evaluating the patch. Undo if an unwanted stripe or exposed seam appears. Check the clumping image separately if coverage is right but the locks still lack definition.

### Diagnose a dark or heavy underside

1. **Establish the bounce.** In a matched comparison verify the original World, ground object, visibility and material first. For a separate lighting study on a copy, use a renderer with diffuse indirect light. Compare the same crop with and without a broad neutral plane at paw level. Keep the environment, exposure, coat and camera fixed. If the shadow opens but individual locks disappear into a bright band, lower the ground's base color value and compare again. This test cannot recover an unknown lighting setup.
2. **Hold the lighting still.** A floor hidden to edit from underneath can remain absent in the next viewport comparison. Restore the intended visibility, check render visibility separately and let the same view converge. If the darkness follows the plane toggle, resolve lighting before changing density. Compare at least one area away from the fold too. A **Diameter Root** edit affects all hair using those settings, even with only a few guides selected.
3. **Check lift across the fold.** If the coat looks flat in profile, inspect a clipped cross section from a grazing angle. Use **Puff → Add** locally where short paths hug the skin. A ridge that already stands out may need shorter high points and longer neighboring paths instead. Clear the clipping region and check the adjoining whorl and the generated fringe.
4. **Separate coverage from grouping.** A heavy patch near the chest can coexist with too few locks underneath. Examine the side density weights and the underside parent spacing separately. For a shared clump map, reveal the region annotation before painting. It is a visual guide and cannot constrain the brush. Lower **Display Amount** alone to see the paint, then restore it before judging separation. If dark paint merged several groups, recover light areas selectively and check the adjoining system.
5. **Compare fine detail last.** If the lock count is right but small deviations repeat too often, test a larger **Size** below **Random** at fixed Random amplitude and Threshold. Compare a close crop and the distant silhouette. Revert if the fine variation turns into a broad wave across the fold. Save the intended images and the project, then reopen the working copy to verify both.

### Read an edited guide without losing its context

Select the emitter and confirm the intended system in **Particle Edit**. Check the header icons against the active keymap. Use **Path** to read the direction of dense guides without key dots, **Point** to locate the bend along a guide and **Tip** to isolate endpoints. If the path bends despite both preservation options being checked, inspect the root position and total strand length separately. A fixed root and a fixed length still allow an arc to change. Check the **Children** preview switch before interpreting sparse guides as a loss of coverage.

### Split a finished direction pass into independent regions

Use this on an editable copy of a legacy particle groom. Keep the full groom and its density group as a baseline. Split where styling must change independently. A foreleg break can follow a joint, a thigh break can follow a change in hair length and a belly break can follow a turn in direction. A texture boundary alone is weak evidence for a new system.

1. **Locate the roots.** Compare the outline in two references, then inspect the parents alone. Temporarily exaggerate diameter if necessary. Trace the change in flow back to the skin and mark it with a surface annotation. In Weight Paint check **Show Overlays**, the active group and the visibility of the annotation layer in **View → Annotations** before repainting. The Spacebar brush popup in this setup comes from **Interface → Dynamic Brush Menus** and depends on the active keymap.
2. **Copy the whole density group.** Preserve the nose, eyelid and other exclusions. Name the copy for its region and subtract everything outside it. Inspect at grazing angles and from below. A thin remnant in profile can cover most of the abdomen. If subtraction removes the inside rim of a thigh, restore only that rim with **Add**. For the tail, sight down the shaft and compare the complete socket against the torso group.
3. **Separate the settings as well.** Duplicate the particle system. Immediately check **Adjust Last Operation** (F9 in the default keymap) → **Duplicate Settings**. Match the system name to the new group and assign it in **Vertex Groups → Density**. Verify the settings data-block, group and system individually, even after sorting by name. As a reversible test change one viewport child count and inspect the source value. If both changed, restore the value and resolve the shared settings before styling. Independent settings can still point to the same painted group.
4. **Check one region at a time.** Compare the mask with generated hair. If thick locks obscure the transition, record the settings, reduce grouping and inspect fewer children at the same zoom. Check **Tip** when only the ends look blunt and **Diameter Scale** when whole shafts look heavy. Restore diagnostic changes, including any changes to render amounts, before comparing regions.

### Check what a copied coat still shares

A revised torso system can carry a better starting bend for a new belly pass. Keep the previous belly intact on a saved copy. After duplicating the revised system with independent settings, reassign the existing belly **Density** group. Inspect the inherited guides in the new region before editing them.

- Trace each system from its **Clump** and roughness slots to the texture, image, UV map and actual painted pixels. Two independent settings blocks can still read the same image. Even disjoint masks on the skin may use overlapping UVs.
- On a disposable copy, try a small reversible dab away from the transition and inspect both layers separately. If the torso changes too, check for shared pixels, mirrored UVs and unexpected influence flags. Undo the dab. Share the image only where both systems should read the same values or the painted areas stay separate. For independent edits, copy the verified texture and image to unique destinations and retarget the paint canvas. Check the torso again after saving and reopening.

### Separate a hanging fringe from the inner leg

1. **Read three directions.** Look up between the legs. Trace each inner border and the central strip separately. Where the reference shows a split, turn the side guides inward while continuing the middle strip back along the belly. Check the generated split from below. If distinct guides blend into one sweep, compare **Parting** on interpolated children with counts fixed.
2. **Test the arc.** In profile, isolate a narrow fringe and check the selection from underneath. For a downward shaft and a forward hook, move just the ends. If the whole path swings with them, inspect the keys supporting the bend. After correcting the arc, use **Length** on short sections that still fall inside the intended outline.
3. **Check the width of a lock.** Where the number of locks looks right but each bundle spreads too widely near the skin, compare **Use Clump Curve** with the previous profile at fixed strand diameter. Watch the generated coat from roots to tips. If roughness hides the change, record **Random**, briefly reduce it to zero and restore it before judging the adjustment.
4. **Break up a repeated edge.** Stagger a few tip heights. If equally wide scallops still repeat, comb neighboring ends into groups of different widths, leaving some open intervals. Compare at body scale with both legs visible. Reject any change that erases the main arc or exposes a continuous seam. The viewport establishes the direction and outline. Check the production render and a bent leg separately.

### Transfer a small cheek patch across several particle systems

If the jaw already carries full weight and still looks sparse relative to the sides, check the two side weights first. A separate throat layer is useful when the underside needs its own child count. Split along the depression between flows. Afterward a single cheek patch may touch **three** existing systems. Compare the head, upper neck and throat before making a fourth.

1. **Check projection.** Look across the cheek from the front. If the profile camera sees the tips end-on, first sweep a few slightly backward. If direction improves but the patch still needs its own grouping or density, isolate it on a copy.
2. **Choose the mask source.** Copy the broad group when its weights and exclusions already suit the new area. Start with an empty group when the required high weights lie in a weak corner and most of the old high weights would need erasing. Paint a small core and expand with parent paths visible. Inspect the underside for an unwanted bridge or a missing connection. Judge extent relative to the eye, ear and jaw in the actual reference.
3. **Check the duplicated system.** Confirm separate settings and the new Density group. Inspect the modifier stack after each duplication. A new particle modifier can land below Subdivision while its siblings evaluate above it. Preserve the intended emitter and check root contact at the rim. Trace inherited texture slots and vertex groups separately. If an approved variant needs scalar clumping alone, isolate the settings first, remove only the local clump binding on the copy and verify the roughness slot and source layer remain intact. A shared image edit can affect many layers.
4. **Check the opening.** Use a fresh contrasting surface annotation to trace the accepted edge. Transfer the intended footprint out of each contributing density mask. View all neighbors with the patch off. Compare the exposed area to the outline, then enable the patch and look for a ridge, a hollow or an abrupt turn. If the boundary moves, check the newly included strip for missing parents and the old layers for overlap again.
5. **Check the clumps under light.** Revisit both child amounts after pruning. Gather several smaller groups into a broad sweep. Open a short part by directing adjacent tips apart. If it reads as one long dark trench, bring only a few ends back across it and inspect in profile and from the front. Shorten any spikes below the ear with the rest of the head visible. Keep the accepted roughness and parting changes separate in the notes so a rejected roughness trial can be reversed independently.

### Keep a full ear rim while opening the inner fold

- **A short cheek strip looks thin under the ear.** Isolate the head, side and ear layers in turn. If two layers cover the same strip, settle which one should steer it before adjusting fill. If roots are already close, test the reach of the short row first. Compare the result with a slight reduction in the density weight of the longer neighboring locks. Keep the short strip supported. Check with children restored and the whole face in view.
- **The gap closes but the crown looks square.** Look from above and behind to see where the ear row turns. Add local guides only if the turn cannot be steered separately. Lift the row gently, match its reach to the head and check both ears from the front. If the center alone still stands high, shorten the center on the head layer. Extending both ear rows further can bury the rim.
- **The outline works but the hollow disappears.** Compare the bare fold with a close render at the same angle. Lower the ear density weight inside the bowl while preserving the rim. Restore children and check whether the fold reads. If a sharp ring appears, inspect the falloff with the mesh overlay and blur only the narrow boundary. Check the folded base as well as the tip. Stronger viewport cavity shading can make the recess easier to find. Confirm the result under unchanged render lighting.

For a broad cheek bulge, inspect the paths almost edge-on. If the ends move inward while the middle keys still bow out, neighboring strands can cross. Comb through the bend in point selection, then inspect the mouth corner and eye with the adjacent layers visible. These checks assume editable particle guides and an identified density group. A weight color alone cannot predict the visible coverage.

### Separate an ear fold from a heavy ridge behind it

On a working copy, trace the density edge in Weight Paint with **Annotate → Placement → Surface**. Include the notch behind the ear. Orbit to make sure the mark follows the correct side of the skin. Keep it visible when switching layers. Three checks answer different questions.

1. **Which roots belong here?** A head layer with a dedicated ear cutout should keep the roots outside that cutout. On its copied ear layer, keep the roots inside the footprint. Reveal hidden paths and start a fresh selection for each layer. Use **Select Roots**, mark the keepers, extend to linked paths, then invert. Inspect both ears from inside, behind and above before removing anything. A tip crossing the mark can belong to a protected root. Use **Delete → Particle** only for verified surplus paths. **Key** acts on points along a path.
2. **Which way do the layers meet?** Temporarily hide the head children and widen those parent shafts for contrast against the fine ear guides. Record the precise **Hair Shape → Diameter Scale** first. A field showing 0.01 can hold 0.008 when focused. Restore the exact value, child type and both counts before judging fill. If pruning exposed a hole, inspect parent spacing along the fold before changing the child amounts.
3. **Where does the extra volume start?** Check head, ear and neck separately, then add the neighbors one at a time. If filling the head edge creates a ridge only when the neck returns, compare both root masks with the surface mark. Withdraw duplicated neck coverage where the head should carry that strip. With normal widths restored, recheck whether the two fans meet at different angles. Correct a remaining kink on the affected row.

### Decide whether to open or close a part in a ruff

Check the same lock in profile and looking along the surface. Protect the far side and isolate the row that controls the visible edge. **Rekey** redistributes control points along the selected hair. Use enough points for the intended bend and check the existing arc afterward. Vary the bend between rows to preserve some straighter fibers.

- **A wide dark channel persists over evenly spaced roots.** Divide a neighboring broad tip group and steer just one side toward the opening. Recheck the generated coat. Add an interpolated parent only for a real gap between compatible neighboring guides.
- **The fall looks like a continuous sheet.** After checking reach, direct a narrow group slightly forward to make a short part. Vary the next division in length and position. Check that both sides of the fold still cover the skin.
- **A raised shelf remains over the shoulder.** Use the marked weight edge to isolate the neck paths. In a grazing view, lower their departure angle first. Recheck reach and extend only the tips that now fall short. Trim isolated peaks separately.

Restore adjacent systems and compare matching views at face and body scale. An earlier full render can locate a problem, but a new isolated viewport cannot establish the final combined result.

### Check the elbow from inside the fold

When a hollow above the foreleg looks bare from the front, compare the torso's lower weight edge with the leg's upper edge. Check one generated layer at a time. Strengthen a verified weak margin on the working copy, preserving the crease and the gap between the two legs. Restore both layers. If the front now reads as covered, stop painting and inspect the outline in profile.

- **A dent or hook remains.** Inspect tips against the background from inside the fold and from the outside. Identify which system contributes the short row and which contributes the spike. Grow only the recessed ends and trim isolated protrusions. Check the chest with the neck visible before carrying that correction up the shoulder.
- **The shoulder looks heavy.** Compare guide reach and curvature around the joint before changing child amounts. After any count change check apparent length again. If clumps still look too strong, verify the influence and polarity of the local clump map before editing a copy.
- **The flank behind the shoulder looks flat despite long strands.** Trace the body mask where it turns above the belly. Protect the other side in top view. Check the near row across the rib cage from the front. Test a little lift before shortening the ends. Return to the side view with children on. A fuller contour can still look bristly if most tips point straight at the camera. Record that direction problem separately from height.

### Recover the fall of a lifted coat at a fold

1. Compare the same patch in profile and along the skin. A stiff brush of ends can appear after the middle keys regain height. Keep that bend. Steer just the tips back into the observed fall and check the cross section again. Preserve the broader lock and a smaller break beside it if the reference shows both.
2. Follow a sweep across the torso and belly systems with both visible. If it stalls ahead of the thigh, isolate the rising belly edge before touching the neighboring whorl. Rotate under the fold. Trim isolated spikes and lift flat middle keys by hand where the surface turns sharply. A broad Puff stroke can separate paths that should meet across the crease.
3. With children on, check whether most tips lean to one side. Redirect a few from the original reference angle. If the direction now reads well but the render still shows tight ropes, test the local clump map on a copy. Verify the influence and polarity, save the image and compare at fixed framing. Reject a fix that erases the hollow or opens a gap when both layers return. A still view cannot establish clearance through a stride.

### Find a ridge or gap at a shared boundary

For a belly initially included in the torso, check the new belly system alone. Follow its narrow ends between both pairs of legs. Mark the accepted edge on the skin. Switch back to the **regional torso group**, keeping the angle fixed. Withdraw the transferred area there while preserving the master density group. Check the jaw against the ruff and the ruff against the shoulder the same way.

- **Raised seam.** Toggle each neighbor on its own. Check whether both regions place roots in the same strip or whether long tips merely reach across it. Correct unintended double coverage only where roots overlap. Preserve any intentional undercoat.
- **Bald stripe.** Check for a weak band on both sides of the line. Restore the missing edge in the intended group. If both masks already support roots, inspect guide spacing and the direction of the overhang before painting.
- **Clean viewport, heavy render.** Reassemble the regional layers one by one, then check the original system's monitor and camera flags separately. A hidden viewport baseline can still contribute to the render. Confirm the intended render set before signing off. A clean profile does not establish coverage under the legs or during deformation.

### Trace regional masks on the particle emitter

For a bare cheek or an unexpected curl, trace the binding before repainting. Record the system, property, unmasked value, group name and inversion, plus each texture slot and its enabled influences. On a copy, compare one change at a time across a familiar boundary such as the ear rim. Keep the underlying mesh and camera fixed.

1. **Check the active mesh group.** Edit Mode assignment is useful for a broad region. In Weight Paint, inspect both sides after a mirrored stroke. Use **Zero Weights → Active** to distinguish zero from a weak band. The overlay changes the display only. Check the Draw target weight separately from brush strength. Subtract narrows a region, Blur can spread the edge into protected skin and a gradient distributes a transition over the projected drag. Inspect its start and end against the mesh.
2. **Check the consumer.** Choose the group in the particle **Vertex Groups** panel. Temporarily invert **Density** to check the complementary area. Clearing the binding releases the group from this control while retaining the painted data. For children, **Roughness 1** routes to **Uniform**, **Roughness 2** to **Random** and **Roughness End** to **Endpoint**. A mask cannot demonstrate a roughness effect when its base amount is zero.
3. **Check where the image lands.** For finer boundaries than the mesh supports, inspect the particle texture image against the paint canvas. Check the image is saved or packed and reopens. If one cheek is bare despite matching white patches, verify **Mapping → Coordinates → UV**, the intended UV layer, seams, offsets and scale in that specific slot. Compare a distinct painted corner to root locations. With full positive density influence in isolation, white retains coverage and black suppresses it. Visible tips can cross the edge.
4. **Separate location from shape.** Compare **Density** against **Hair Length** by checking roots and strand extent independently. Very short hairs can resemble missing ones. Where a second texture drives **Kink Amplitude**, track curl width separately from turn count. Inspect its own coordinates, ramp positions, stop alpha and preview alongside the coat. A narrow ramp transition on noise can leave a few tight curls among straight locks. Preview brightness alone cannot tell how many roots were affected.

### Distinguish the number of locks from their strength

Compare matching crops of the upper shoulder, lower shoulder, band behind the foreleg and flank. Use the joint to register the views. A pale band can sit farther back than its brightest tips suggest. Mark the intended change on the generated coat, then verify the active layer below the mark.

1. **Count groups at fixed strength.** In a parent-driven groom, temporarily emphasize clumping and hold child count and camera fixed. If the flank needs broader groups but the lower shoulder needs finer ones, thin and fill those patches separately. After a few additions use **Select Roots** again. Check the generated fan before continuing. Do not assume a one-to-one relationship between parents and visible groups.
2. **Set the overall disturbance.** Compare **Children → Roughness → Random** for the amount of strand deviation and the **Size** directly beneath it for frequency. If all the ends stop together, compare **Render → Path → Timing → Random** at a fixed End to vary reach. Check both a close crop and the outer fringe. Resolve the baseline before painting strength variation because the same clump looks softer after the strands spread.
3. **Vary strength.** A region can need fewer groups and stronger gathering within each one. Compare the visible separation of locks behind the leg with the transition toward the rear. Paint the large change on a clump map first and restore small exceptions locally. Judge the roughness gradient separately. A smoother shoulder can expose gaps at its leading or trailing edge. Inspect those roots before increasing noise or changing density everywhere.

### Trace a brush mark to the correct hair control

- On a copy, use distinct **Clump** and **Rough** texture slots and images. Renaming a duplicate texture can leave its image shared. Choose the intended image in both the particle slot and the **Single Image** paint canvas. Check the two UV selections. A reused canvas can write the shoulder correction into the clump map.
- Test one dark dab on a white patch. If the noise thumbnail is speckled but the dab is a smooth disk, inspect the brush's **Texture Mask**. Assign the intended noise there and compare the mark again. If the result is muddy, narrow the brush noise **Color Ramp** transition in small steps. Check the stop alpha and preview the mark at coat scale. Undo the test. A brush ramp affects subsequent strokes and a particle texture ramp changes how existing pixels are read.
- With full positive influence, white retains the base effect and darker paint attenuates it. Leave light islands for locks that should remain distinct. If a black pass makes the entire front indistinct, bring back white along the marked fringe. Confirm the underlying parameter is nonzero and the intended **Influence** is enabled. Inspect inherited flags as well.
- Save or pack the intended images. Compare the same generated view with one texture influence toggled at a time on the copy. A roughness correction should leave the clump image unchanged. Restore the intended flags and check the neighboring layer and the opposite side before accepting the result.

### Diagnose a brush stroke in Particle Edit

On a working copy, find the smallest selection that includes the defect. In **Point** mode, start from a few ends and use **Select Linked** for entire guides or **Select More/Less** to change the span along them. For controlled variation, record the initial selection, the **Select Random** action, ratio, seed and type. Hair selects whole paths. Points can interrupt a path at several places. Inspect the selection before combing.

| Symptom | What to inspect first | Local correction and acceptance check |
| --- | --- | --- |
| Skin shows through long fur | Use **Select Roots** in wireframe. Look for a gap under the crossing lengths from two angles. | If roots exist, inspect direction. For a genuine hole, use **Add** with a count of one for precision. Check **Interpolate** against nearby flow on both sides of a part. **Keys** affects new paths. Compare their bend density with older ones. |
| A short cheek coat floats or a ruff hugs the neck | Check **Comb → Deflect Emitter** distance at model scale. Verify **Preserve Root Positions** and **Preserve Strand Lengths** independently. | Use a smaller clearance for a close sweep and a larger one for a raised ruff. For local lift, compare **Puff → Add/Sub** in profile. Inspect the roots again for unintended drift. |
| The tip curls too far around an ear | Locate where the excess begins. Use **Smooth** on selected ends for a noisy outline. | **Length** grows or shrinks the path. **Cut** can discard the distal curl. Inspect the surviving bend. The delete menu distinguishes **Particle** (whole guide) from **Key** (selected points). Only use **Unify Length** inside a deliberately even patch. |
| A bend looks angular while editing | Check **Path Steps** in the edit display, then inspect the actual key dots. Compare guides alone with the Children preview to isolate generated kinks. | If editable control is missing, **Subdivide** the selected intervals or **Rekey** the chosen guides, counting both endpoints. Compare the tightest bend before and after. Preview smoothness alone cannot establish that the shape survived. |

### Check symmetry before filling the opposite side

The **X Mirror** editing option needs corresponding guides. Inspect the emitter's local X plane and test a small paired stroke on a copy. Where a symmetric base is intended and the receiving region is empty, use the context **Mirror** operation on the approved source guides. Protect unique markings, intentional whorls and existing opposite-side work. Inspect the centerline and the back for a second fan of stationary guides.

For confirmed near-duplicates, restrict **Remove Doubles** to the affected selection. Start with a small merge distance and inspect root spacing, the part and the silhouette with children. A higher threshold can thin legitimate guides. If too many disappear, revise the active operation or restore the copy. Running a second merge at a smaller distance cannot recover lost paths.

### Match the control to the failure

| Observation | Isolate | Check |
| --- | --- | --- |
| A curl has corners | Compare the same bend in two render slots with different **Render → Path → Steps**. **Viewport Display → Strand Steps** controls preview sampling. | Increase sampling only until the tightest turn reads smoothly. Straight guides hide this difference. Check both settings after increasing curl frequency. |
| Shortening a curl changed its shape | Compare **Timing → End** with **Children → Length** on one lock. | Count remaining turns and compare their spacing. Shortening children can remove turns while reducing End can compress the pitch. Child **Threshold** preserves a share at full length. |
| Bundles merge or expose skin | Separate **Clump** from **Shape**. Positive clumping draws tips together. Negative clumping can gather roots and expose the emitter. | Inspect the root, middle and tip. For a custom clump curve read root at left and tip at right. Check sampling before redrawing a complex profile. Try **Clump Noise** for smaller divisions within repetitive bundles. |
| All the fur looks tangled | Isolate **Roughness → Uniform** for broad shared waves, **Random** for strand variation and **Endpoint** for tip spread. | A smaller Size gives finer variation. Raise Endpoint Shape to confine spread toward tips. The Random threshold exempts a share from random variation. The roughness curve controls the uniform contribution. |
| Curls hide a marking | Under **Kink → Curl**, separate amplitude, turn frequency, flatness and placement. Positive Shape shifts curl toward tips, negative toward roots. | Inspect the Kink Clump control together with the main clump profile. Check the marking before and after the curl under the same light. |
| A thick brush of hair suddenly disappears | Check **Hair Shape** root and tip diameters, Diameter Scale and Close Tip. A zero scale can hide healthy guides. | For a thicker root than tip, negative Strand Shape holds width longer and positive values taper sooner. Compare visible strips and the render. |

Use **Curves → Viewport Display → Strip** to inspect width. World cavity can reveal the direction of neighboring groups. Record its Valley and Distance and switch it off to judge the lit result. For close edits reduce displayed children, then restore the recorded display count and viewport percentage. Verify the final contour at the intended render count, including the area around the closing eyelids.

## Check painted color under a groom

### Restore the pattern before judging the palette

1. Pick landmarks on different tiles, such as a cheek patch and the band at the shoulder. In the UV Editor, compare the islands for the same faces on each map. An attachment layout can fit in a single square while the paint occupies several tiles.
2. Preserve the attachment map. On a material that can read the emitter's UV layers, route a **UV Map** node naming the paint layout to the image **Vector** input. Inspect the image source separately. A filename ending in 1001 can still be a single repeating picture. Verify **UDIM Tiles**, the tile list and a landmark outside the first square. For separate curve geometry, confirm that the needed surface coordinates actually reach the hair shader. See [surface checks](surface.md).
3. Compare the bare mesh, hair roots and tips. A misplaced patch on both mesh and roots suggests a shared mapping problem. If only the tips cross the edge, inspect length and direction. Record one change per comparison.
4. Hold the view transform, exposure and lights constant. Feeding a color map into emission while it still drives the lit base adds brightness. For a diagnostic copy, compare the lit result with an isolated color pass. Any emission strength used to lift shadows belongs to that lighting setup. Restore the intended shader before approving the coat.

### Calibrate the camera before comparing a silhouette

- On a separate inspection camera, center the orbit on the subject. Use the world origin only for an animal centered there. Set the transform pivot to the 3D Cursor at the intended center and orbit about the up axis for level views. Restore the previous cursor and pivot afterward. Check the nose against the sternum in a symmetrical front pose.
- With a perspective camera, a longer lens from the same location crops the image. Move the camera back to recover the previous framing and compare near and far legs. For an overhead view, align the long axis of the animal with the long edge of the frame. Check the generated tail plume and ear tips before saving the transform. Revisit the original key after duplicating a view.
- Keep a fixed light for before and after checks. If an angle hides a layer, make a second inspection with the environment rotated and record both the camera and World mapping rotation. A highlight that follows the light can look like a new part. Check the original light and the parent paths before editing.
- On legacy particle grooms, compare the camera and monitor switches for each guide and finish layer. A newly added system can land below an existing smoothing modifier. Compare the order with the approved emitter and check root contact before changing the stack. Verify a still before rendering the full set.
- In PureRef, crop empty margins on a review copy and align the feet and shoulder at the same scale. Mark broad contour and density differences first, then inspect from head to tail. A lifted muzzle compresses the nape and stretches the throat. Flag that pose difference before shortening the ruff.

### Separate a heavy jaw from a thin throat

Save the whole profile with the reference. On a second copy, enlarge the cheek and throat. Use a line for outline, an arrow for hair direction and a labeled circle for suspected coverage loss. Mark corresponding locations on both images.

1. Trace the underside of the muzzle to the point where it turns up toward the ear. Mark the upper neck slope separately. Check whether the head still reads as a distinct shape at thumbnail size.
2. Compare the turn of the cheek tips against the jaw. In a canine profile a downward sweep can fill the space beneath the chin even when the reference tips turn up. Inspect a few parent paths from a second angle before reducing length.
3. Check the edge beneath the throat and near the foreleg separately. A full chin can coexist with a sparse chest. Inspect the roots and gaps between locks under fixed light. Compare the same edge on a contrasting ground before increasing density locally.

### Make five views repeatable

On a separate review scene, hold the character, groom and lights still. Frame the entire silhouette. Key the camera's location and rotation at five consecutive frames. Use **Camera to View** while framing and switch it off afterwards. Revisit each key and check that muzzle, feet and tail remain in bounds. For adjacent camera jumps, disable motion blur in the review copy and verify that advancing the frame does not change animated hair or pose. If it does, use five cameras at the same scene time.

| View | Compare | Common misreading |
| --- | --- | --- |
| Profile | Neck curve, belly extent, span of the foreleg marking | The visible width of a shoulder stripe can differ from its width across the spine. |
| Front | Brow slope, bridge width, cheek to chest continuity | A low mask can make a full face look narrow. |
| Front three-quarter | Turn of the mask beside the eye | Softening an edge does not move an abrupt corner. |
| Overhead | Both borders of the shoulder stripe and spacing of dorsal marks | A direct view down the back can hide a missing side extension. |
| Rear three-quarter | Back of each ear, nape, hocks and distal tail | A straight rear view can put the tail over one leg. |

For a transparent Cycles check, inspect the shadow catcher and alpha over light and dark grounds. Check an undenoised crop before blaming the brush for lost specks. PNG compression affects file size and encoding time. It does not restore fine fur.

In Krita, import the stills as separate layers at their output resolution. Isolate one view at a time, place a comparable reference underneath and mark problems on a new layer. Record rotations and flips. Use paired endpoints for extent, a line for contour and a separate mark for value. Save each marked comparison before clearing it. Recheck the same angle and a second revealing angle after each correction. An annotation identifies a question and cannot establish that the map has changed.

### Decide which differences need a groom edit

Group the marked pairs by view, then order the regions from head to tail. Keep a clean copy. Match the scale of the anatomical landmarks in each pair before measuring. Equal image widths can hide differences in crop. Give each proposed correction a second view that could rule it out.

| Observation | Check before editing | When to leave it alone |
| --- | --- | --- |
| The chest part sits nearer one leg in the render. | Locate the sternum and inside edges of the forelegs. Trace the split around the chest in an oblique view. Check the smaller turns inside each half of the fan. | A small offset can follow the volume correctly. The case for moving it is stronger if the split cuts across a fold or continues onto the wrong limb. |
| The hair behind the ear points up in a single band. | Starting at the ear base, mark the spread of the tips at the top, side and bottom. Inspect the upper neck separately from the cheek. Compare the visible ear opening after any adjustment. | Keep a local upward cheek turn when the missing spread is confined to the nape. |
| The rear thigh looks too busy. | Compare whorl diameter to visible thigh width. Below it, compare lock width and how sharply the locks separate. Check the lower leg at the same magnification. | Small, sharply split bundles below the whorl can coexist with an oversized whorl. Leave the smooth hock out of both edits. |
| The lower tail looks like a comb. | Compare matching stretches along the shaft, counting visible gaps above and below it. On each side, trace how far a lock runs toward the tip as it drops away from the shaft. | A lifted plume and a hanging tail have different screen angles. Keep local sweep if the apparent discrepancy disappears after accounting for the pose. |

A visible split counts as one gap in that view. It cannot establish how many parent hairs were used. Recheck the original profile and the second view after one local change. Record which landmark moved and which neighboring feature stayed intact.

### Correct the backing before adding density

1. Check **Texture Slots** and the active image after each change of material or editor. A clumping mask and the color image may share perfectly valid UVs. Confirm a known colored landmark and protect the control maps before the first stroke.
2. Look between correctly colored strands at the roots. If bright gaps repeat the uniform color of the bare emitter, test the backing in a copy with lighting and hair count unchanged. Where fur and surface should carry the same pigment on a legacy emitter, copy the named **UV Map** and tiled **Image Texture** together into the surface material. Keep their Vector connection and link Color to the surface **Base Color**. Keep the strand shader separate. Preserve intentional skin, pads and lip materials. If the silhouette still has holes, inspect guide coverage independently.
3. For a slow legacy particle preview, record the monitor switches, **Display Amount** and **Render Amount** for each system. Isolate the relevant region with monitor switches or reduce displayed children temporarily. Restore the recorded values and neighboring systems, then check the join at render density. A low preview count can expose extra backing.

### Give each correction a stopping point

- Recheck related annotations before adding more paint. Widening a stripe in profile may already resolve the rear view. Extending the dark upper tail along its length should leave the lower fringe visible from below.
- When a light patch has the right outline and the adjacent brown is too dark, lift that brown locally at low strength. Check again under hair before moving the boundary.
- To split a broad pale mark, cut through selected parts with a fine stroke sampled from the ground. To enlarge a small group, add smaller marks around its edge. Leave space between them. For a darker tail, scatter dark accents through the existing variation.
- Use symmetry for paired landmarks when required. Recheck the switch after breaking up the midline by hand. Judge the bridge width head-on and the temple edge at an angle. Keep visible lip gaps on the geometry checklist until an underside inspection explains them.
- Before external detail work, verify a distinct revision path and each saved tile on disk. **Save As Image** with the original tile pattern can still target the existing set. Check which path the active image now reads.

## Diagnose a legacy particle coat in the Shader Editor

On a copy, trace the particle system's material slot through to the active Material Output. Record the Surface connection before using a viewer. In a Blender 3.6 setup with Node Wrangler, repeated Ctrl Shift left clicks can cycle outputs and change the live connection. Read the socket at each end of the wire. An all-white **Is Strand** or colorful **Tangent Normal** preview can be one click away from the intended **Intercept**. Restore Surface after the check. Use labeled frames to keep controls visible and preserve disconnected trials before any unused-node cleanup.

### Identify what should stay together

| Expected pattern | Isolation test | Failure to check |
| --- | --- | --- |
| A marking fixed to the skin | Follow a recognizable boundary across the bare surface and the roots. For tiled paint, verify the named UV map, image tile numbers and the Vector link. | A loaded image can still land on the wrong region. Check encoding against the channel's role before adjusting contrast. Stop a reference comparison if the original map or tiles are missing. |
| Two independently painted masks | Trace the Geometry Attribute name and Color output. In Separate Color set to RGB, preview each channel on the emitter and then the hair. | If only red and green were painted on black, the blue preview should be black. A working Face Corner and Byte Color pair is one legacy case. Vary domain and storage separately before diagnosing compatibility. |
| Lighter tips within each fiber | Drive a black-to-white ramp with Curves Info → Intercept. Move both stops toward one. | The bright interval should shrink toward the ends. Check input and ramp direction if entire strands switch together. |
| A subset of whole fibers | Feed Random into the same ramp and keep the groom fixed. | Moving the threshold changes the fraction selected. Use a regional mask when specific hairs must stay in a marking. |
| Flecks shared across neighboring hairs | Feed Noise Fac through a ramp. Hold coordinates and ramp stops fixed and lower Scale. | Larger patches point to spatial variation. An upstream coordinate change can also shift the patches. |

Preview the mask alone, then use it as the **Factor** of a color Mix with two easily distinguished inputs. Connecting the same ramp to **B** puts its values into the paint. Compare Linear and B-Spline with identical stop positions. Changing the stop spacing in the same test makes the cause of a softer boundary ambiguous.

### Separate glints from dark overlap

Keep pigment, light and view fixed. For Principled Hair BSDF in Direct Coloring, compare a side glint and a backlit edge while varying Roughness, Radial Roughness, Coat and Offset individually. Keep Random Roughness fixed until the basic highlight reads correctly. A useful pairing of two settings under one light does not imply an automatic link.

For a dark clump, inspect Mix Shader at factors zero and one. With Diffuse first, Transparent second and Light Path → Is Shadow Ray as the factor, shadow rays take the transparent branch. This switches the shader by ray type. It does not change the size of the light. If overlapping transparent layers darken first, compare the same dense crop and sparse edge while varying only the Cycles **Transparent** bounce limit. Record Total and Transmission separately. Stop once the crop stabilizes and check the cost and intended shadow before adopting a change.

### Check a material transfer before editing the groom

Preserve the emitter, its mesh data, the donor and the original shaders. Work in a versioned copy. Photographing the same region at three scales helps separate the broad value pattern, the locks within it and the individual fibers. Compare a dark interior, a backlit edge and a short-haired leg at fixed exposure.

1. **The coat has a pale strip.** Trace the strip to the exact particle system and its material slot. Other systems may use another slot with a default shader. Compare the node trees and their active outputs. Copying nodes once leaves separate trees that can drift. Check data users before editing a shared material.
2. **An iris appears to point sideways.** Inspect both eye shells in isolation. Verify which connected faces use the outer shader and which carry the pupil. If both slots are correct, check the UVs against the donor before altering gaze. For matching face-corner order in Blender 3.6, select the recipient first and the donor last, verify the active layers on both, then test **Ctrl L → Copy UV Maps** on the copy. Validate the same facial landmark on both sides. Equal layer names alone transfer no coordinates. Stop if topology or correspondence is uncertain.
3. **The locks changed shape after adding the pigment UVs.** In Solid, compare a known clump with the original UV row selected and then the tiled row. Record the render marker separately. A legacy clump texture with an empty **Mapping → Map** can follow the active selection while the shader reads a named tiled map. Check the texture's influence, coordinate source and actual saved Map field. If appropriate, specify its original layer explicitly and leave the pigment vector on its own named layer. Reopen, repeat the selection test and check other systems sharing the texture before touching guides.

### Look through the gaps

If a pale abdomen still has dark grooves, hold the groom, shadow routing, view and lighting fixed. On a temporary **body** shader, compare the original skin pigment with the verified coat pigment under the same diffuse response. If the grooves track the exposed substrate, test a regional surface blend. A global change can erase the fine detail on the nose and lips.

Preview a grayscale mesh attribute alone. In a body Mix Shader with coat-toned Diffuse first and the intact skin shader second, white restores skin. Preserve a fully weighted core over bare areas. Feather the edge under sparse growth and inspect the lip corners, eye margins, inner ear rim and underside of the feet from both directions. Blur the boundary locally if the material forms a cuff. Restore all recorded modifier visibility and compare the bare surface, primary coat and complete coat. Keep the shading mask separate from growth density.

### Give each mask one observable job

- **Shadow strength.** With the visible shader first and Transparent second, multiply **Is Shadow Ray** by a weight from zero to one. This preserves zero on non-shadow rays. Adding a constant instead changes the camera branch too. Check for a stale viewport by reopening Rendered if the two endpoints look identical.
- **Light flecks.** Compare original paint with a brighter RGB Curves version. A rising ramp on one channel of UV-mapped Noise Color selects the brighter B input. Move both stops right together to reduce coverage. Change the curve to change brightness. Inspect the lifted branch alone for clipped paint.
- **Root depth.** Preview an increasing Intercept ramp and temporarily mark A with a conspicuous color. It should be visible under the tips. Restore a darkened version of the paint at A and the varied result at B. Verify the dark curve has an image input. Check for leftover test colors after duplicating any Mix.
- **Chroma.** A second channel of the same noise can drive a separate ramp selecting a modest saturation change. Preview the two masks separately and together. They can overlap. Large saturation changes used to extract the masks belong upstream of channel separation and can ruin the coat when applied to pigment.

Check every branch through the complete material output. Use two Render Result slots with identical framing, lighting and sampling to compare each isolated change. Recheck at the intended screen size. Follow a painted landmark through a turn and a deformation before accepting fine noise. Named UVs help anchor the effect but cannot rule out aliasing, seams or changing strand assignments.

### Keep a white chest dimensional at the shoulder

Compare the body image, the color before and after the Intercept treatment and the complete hair shader in the same view. If the light chest turns muddy at the root treatment, test a local bypass. Trace the pale marking on the textured emitter from the front, side and underside. On a copy, verify a free attribute channel and protect the others during paint and blur.

Preview the chosen channel alone with Separate Color. Feed it to the color Mix factor with the treated color in A and a conspicuous temporary color in B. Check which hairs actually change. Replace the test color with the source image. If the patch becomes uniformly pale, compare an upstream branch that retains bright individual fibers in B. Restore the full material.

Check the shoulder in profile even if the front looks clean. If the join looks flat, inspect the softened mask against the traced boundary. Pull the solid region inward and soften again so the falloff fits inside the marking. Compare the same views with the neighboring fur back on. Keep this shading check separate from any later change in length.

### Reduce a dark root effect only on the belly

Locate the abdominal system in isolation and inspect its actual Density group in Weight Paint. Trace the root boundary as a visual guide. Long tips may overhang that boundary. Preserve the growth weights and use a separate shading attribute. On a black Face Corner and Byte Color layer in the legacy setup, preview the painted red channel as grayscale. Orbit beneath the chest to catch missed patches. White paint sets all RGB channels high. Verify the other channels after painting or blurring a packed mask.

1. With dark roots in A and normal pigment in B, use the regional mask to mix the rising Intercept ramp toward constant white. Feed this result into the pigment mix **Factor**. Full white selects the normal pigment along the entire hair. Check the mask boundary in the color preview. Soften only its edge if a band appears.
2. Restore the complete shader. If the belly still reads as a dark hollow, test shadow response separately. Mix two weights using the same regional mask and multiply the result by **Is Shadow Ray**. This is equivalent to mixing the two weighted shadow signals. Keep the rest of the body fixed. Back off if the belly becomes a flat bright patch.
3. Compare the untreated flank and the corrected underside at the same exposure. If the same channel drives both controls, repainting it changes both. Use distinct masks when a second region needs only one correction.

### Keep dark markings legible under a sheen

Check a broad dark back and a narrow dark stripe at the same exposure. Compare the source pigment, the processed color and the full material. A dark texture can look gray under a strong reflection. Deepening the paint again can leave the stripe featureless when the light moves.

1. **Find the affected fibers.** Preview a rising Color Ramp on the original paint. Isolate the low values while retaining the lighter strands that interrupt the marking. Temporarily give the low side of a color Mix a conspicuous color. Look for other dark areas it catches, including the collar. If a thigh root override from the previous check crosses into the back, trim it against the visible marking and check under the tail.
2. **Check pigment first.** For an overly pale color preview, try a darker version in A and the prior result in B. On a straight RGB curve, keeping black fixed and lowering the white endpoint scales the range. A bend in the middle changes relative contrast. Compare the affected streaks and a light control patch. Restore the complete material before judging the curve.
3. **Test reflection separately.** For a legacy shader mixing Diffuse first and Principled Hair second, temporarily test factors zero and one. Drive a second ramp from the selector and feed its output into Mix Shader. Change the stop **colors** to keep a little sheen at the dark end and limit it at the light end. Moving stop **positions** changes which values reach those limits. The shader weights do not predict pixel brightness.
4. **Protect the stripe.** If only the narrow stripe loses detail, use its own anatomical mask to blend the selector toward an intermediate value there. Trace both outgoing paths. An edit before a fork can change pigment and sheen together. For a sheen-only test, place the override on the branch feeding the shader weight. Compare the unmodified back, the stripe and their boundary under a second light direction.

### Quiet the flecks without flattening the paint

When isolated hairs read like speckles on the muzzle, paws or chest, preview the first variation ramp. Check that its bright marks line up with the problem hairs. If the marks stay visible with that layer bypassed, follow the next variation layer or inspect pigment on the emitter.

- Give variation its own color attribute. Inspect each channel on the strands. Include the lower jaw from below, both sides of the paws, the front of the chest and the long fringe behind the thigh. A traced outline on the skin is only a guide. The tips can extend well past it.
- Feed the variation signal into **A** of a color Mix set to **Multiply**, a neutral gray gain into **B** and the region into **Factor**. Send the result to the original pigment choice. At full coverage, black suppresses the signal, white preserves it and gray scales the existing pattern. A plain Mix with a constant replaces the pattern inside the mask. Multiplying the finished coat would darken the paint itself.
- Where regions need the same gain, add their channels and clamp the factor. Check soft overlaps where two partial weights can reach full strength. Where gains differ, keep the controls separate. Bypass the last addition and verify which wire passes through before trusting the comparison.
- If the speckles are controlled but a pale neck patch is still too bright, mix the same processed pigment with a lower-Value copy using a dedicated mask. Verify the tips against a temporary test color. Restore the real inputs, all hair systems and the active output. Compare a fresh render with the saved baseline at the same scale. A previous Render Result cannot show an edit made afterward.

### Fit a sparse layer of dark guard hairs

Use this when a ruff, crown or tail looks painted solid in one view and loses its dark hairs in another. Keep the approved base intact. Work on a separate copy with the original textures available.

1. **Map the roots.** Trace the edge of the mottled pigment on the bare surface, especially above a light brow. Copy the density group, remove weight outside the outline and assign the copy to the accent's **Density** field. Inspect from overhead for weak coverage between the ears. Check the silhouette again with children visible. Long hairs can cross well beyond their painted root boundary.
2. **Inspect the actual parents.** A narrow visible patch can still have a full body of guides in Particle Edit. Check the active system and its settings users. In root selection, protect the desired region, including isolated end tufts. Hide the protected guides and check the exposed roots from both sides before pruning the copy. Reveal and inspect the survivors. If the ruff forms too many locks, check their parent spacing. If the count looks right but each lock is heavy, compare child amounts and then the clump profile with spacing fixed.
3. **Measure reach against a lighter preview.** Record the base child mode, both amounts, path timing, diameter scale, visibility and display colors. On the working copy, try **Children → None**, **Render → Path → Timing → Random** at zero and a wider base **Diameter Scale**. Give the two systems distinct viewport colors. With the accent active, fit its guides against the visible base parents. Check the underside for an overhanging fringe, the top for width through the middle and the profile for a curved end. Restore all comparison settings before judging the result.
4. **Separate height from scatter.** A forehead can have sufficient strand length and still lie flat. Compare lift with **Puff** from the side and below. For a tall central crest, shorten just that area. Use path timing for varied reach. When tips need to separate while roots keep their direction, compare a higher **Children → Roughness → Shape** at fixed nonzero **Endpoint**, then refine Endpoint. Preserve the pale openings over both eyes in the front view.

### When the guard hairs exist but disappear in the render

- Follow **particle Render → Material** to the actual slot. Check the data users of the material, particle settings and any clump textures independently. For regional changes, make the new slot's material single user and explicitly assign it to the intended system. Confirm the other systems still point to their originals.
- Trace **Curves Info → Intercept** through the ramp into the mix. With painted color in A and a dark color in B, a rising ramp selects dark tips. Moving the transition toward the root darkens more of each hair. Moving it toward the tip preserves a longer painted shaft. Reverse that prediction if the inputs are swapped. This mask follows each hair individually. To accent the end of the entire tail, inspect the density group on the emitter.
- If the pigmented span looks right in isolation but vanishes against the base, inspect **Strand Shape** at fixed root diameter and closed tip. Compare the width just before the tip, then check the root separately. Restore the final shader output and compare a fresh camera crop at matching scale against the previous slot. Check a neighboring region that formerly shared the shader. An old slot can help locate the problem but cannot verify the fix.

## Separate the jobs of the layers

For a felt-like treatment, use the base layer to describe the soft mass and the longer layer to draw direction. The base may support short curls and a relatively even silhouette. The outer layer needs readable root-to-tip arcs. A second copy with uniform length and direction adds bulk without character.

For natural fur, draw a flow map on the animal's anatomy. Record transitions where forehead flow meets the muzzle, where cheek strands turn toward the ear, where the throat meets the chest and where the leg turns inward. Guard hairs may cross a pigment boundary while the roots remain in the correct color zone. Look for hard bands where a length map changes abruptly. Keep short transitions around lids, lips, nostrils and paw pads.

### Find the first pass that loses a landmark

Choose a parting or whorl, a toe gap and a whisker root. Use matching views of the same coat length and pose. Mark where the flow converges, splits or turns. On an authorized review copy, compare these stages in order.

1. **Guides.** Follow a few paths on either side of the turn. Check the whorl center and the angle at which the outer paths leave it. In profile, check lift at the root and bend toward the tip. A correct direction drawn flat can still give the wrong volume.
2. **Generated fibers.** Inspect the toe gap with the base coat alone and then with clumps. If it closes at the second stage, check which guides feed each side and where the clump mask fades. Inspect clump spacing, attraction strength and strand roughness separately. Add the stray layer last and verify that the toe boundaries survive.
3. **Shading.** Preview the strand's **Intercept** along its length, then **Random** across strands, holding geometry fixed. Keep the root pigment visible as a separate comparison. A noisy color change can hide a coherent part or make short muzzle hair obscure a small root spot.
4. **Detail.** Check each whisker emerging from its marked root in side view and the spread of both fans from the front. Repeat with the full coat, mouth open and eyes closing. Record which stage first obscures the landmark and return there for the correction.

## Diagnose short wool that covers the face

In Blender 4.5, adding **Curve > Fur** to the selected head can create a parented Curves object with guides and modifiers already present. Record its Quick Fur options before adding anything. Select the child for groom settings and the surface for painted weights. Collapsing a row in the Outliner only folds the list. Check object parenting and root attachment during deformation separately.

For a close wool layer, one useful order is **Set Hair Curve Profile → Trim Hair Curves → Interpolate Hair Curves → Curl Hair Curves → Frizz Hair Curves → Hair Curves Noise → Surface Deform**. Check the input and output at the first stage that changes the silhouette.

- **Sudden straight spikes.** Check Replace Length immediately after adding Trim. Compare the value in scene units with the incoming guides. Set the intended length before judging curl. Profile radius controls fiber width. A thinner, equally long fiber can still cross an eye.
- **Loose bundles with bare gaps.** Reduce curl influence before adding roots. Check curl radius and frequency separately. Inspect where the bend begins on one guide. Read the blend tooltip for the installed node asset before assigning a direction to Curl Start.
- **A large halo after frizz.** Hold distance, shape, seed and density fixed. Compare Preserve Length off and on in a working copy. Compare the strand path length entering that modifier, the path length leaving it and the straight distance from root to tip. A bent strand can keep its length and still project a shorter distance. Test Noise separately. Its own Preserve Length and Cumulative Offset choices can differ from Frizz.
- **Everything vanishes on mask selection.** Check for an empty named attribute field before changing density. Verify the exact surface group, then inspect roots in a zero-weight area, a transition and a full-weight area. A group named for removal can still store positive growth weights. A neighboring tip crossing the boundary is different from a misplaced root.

Reduce the viewport fraction before increasing density. A five percent preview suggests a nominal twenty-to-one display ratio. Measure the density change from the two actual input values and check evaluated spline counts separately. Even a rendered viewport can display a fraction of the coat. With unshaded white fibers, use the full coat to judge edge coverage and eye clearance. Defer pigment decisions until the strand material is connected.

## Recover a disappearing patch in a combed outer coat

The short coat can hide an entire group of inward-pointing long fibers. Check the long Curves object alone in the viewport on a working copy. Record each layer's viewport and render visibility independently. The Outliner eye alone will leave the base in an isolated image render.

1. **Find the control.** Enter Sculpt Mode on the long coat. Orbit until a thin guide projects against the background. Touch it with Comb and watch its interpolated neighbors. With a pixel radius, zooming in reduces the area reached on the face. Adjust the brush to reach one guide before increasing strength. A drag between guides can appear ineffective even in thick fur.
2. **Check depth.** If a formerly covered patch goes smooth, trace a guide across the surface in profile. In X-Ray, check whether the shaft has folded into the head. If the outside stroke misses, navigate just inside the shell and try a small outward stroke on the buried segment. Return outside, restore normal display and confirm the root stayed attached and the opposite wall did not move. Shape the exposed section along the surface with a little lift. Undo the trial if neighboring regions moved unexpectedly.
3. **Follow the form.** On a smiling muzzle, fan the side guides along the smile toward the cheek points. Carry a single central guide down and back under the chin. A distinct fork needs independent guides. On a pointed ear, work up the cup and the back separately, then curl the last few tips around the crest if the design wants a compact outline. Check the cup for holes after every pass on the back. Inspect how the rising ears meet the descending nape from behind on a turning character.
4. **Restore the pair.** Return to Object Mode. Confirm both visibility controls for each coat and compare the combined silhouette against the short layer alone. A long strand laid flat can disappear beneath shorter curls. Check lift before adding length or density.

If a shared material suddenly wipes out the markings across the whole face, inspect the surface map on **Interpolate Hair Curves** separately from the shader's root attribute. Record and reselect the verified mesh UV layer on a copy. In one viewport, temporarily changing the field and returning to the original map restored the markings. That observation leaves the cause unresolved. Confirm the result after reopening and verify the material inputs before accepting it.

## Separate a color mismatch from dense fur shadows

When fibers look dirty around a painted marking, find a light patch next to a dark one and a second boundary elsewhere on the face. Inspect individual roots on both sides. An orange forehead can look convincing even when every fiber samples the same orange texel. Orange roots well inside a white cheek expose the fault. Judge roots first because a long tip can legitimately cross a marking.

1. On a separate material for the short coat, retain the receiving Principled BSDF and Material Output. Copy the upstream color nodes from the felt surface. Trace each vector connection after removing any shared reroute. Leave the mesh normal branch on the mesh.
2. For a surface-attached Curves groom with the root attribute present, take **Attribute** in Geometry mode, enter `surface_uv_coordinate` exactly and feed **Vector** into the paint Mapping input. Keep the small fabric pattern on its own mapping so adjusting the weave leaves facial markings in place. Check the combined color at Base Color against both boundaries.
3. If the boundaries now agree but the eye folds still read as heavy, compare full-density Cycles results in separate slots. Keep pose, crop, lights, exposure and material fixed. For the second slot change only the short coat object's **Visibility > Ray Visibility > Shadow** setting. Record its original value and restore it after the test.

Disabling this option removes the coat from shadow rays. It can brighten the muzzle while also losing the contact shadow that seats an eyelid. Check the eye fold and a backlit ear together before approving a stylized variant. This test leaves camera visibility, surface roughness and the ability of other objects to cast shadows onto the coat intact. Evaluate dielectric reflection with IOR and transmitted light with Transmission Weight separately from Alpha. Verify the lighting again in the delivery engine.

## Read needle-felted wool at two distances

Treat the compact volume of the head as part of the wool effect. Compare the same lighting and pose at the intended viewing size and in a crop. Select a light-to-dark marking on a cheek and a backlit ear as separate checks.

- In the cheek crop, look for individual irregular bends that cross the color boundary over a finer surface. Trace a few fibers back to their roots. A misplaced block of pigment calls for a UV and material check. A few tips extending the neighboring color can be consistent with wool.
- At the ear, check whether the grazing light reveals short hairs while the inner fold still reads as a depression. Compare a less exposed edge before increasing curl or length. A bright band can hide the very fibers being judged.
- Return to the full face. If the eyebrow angle or the smile disappears, compare the groom with the base shape under the same lighting. Recover the local direction and clearance first. Keep a separate target for woven accessories, whose repeated loops have a different scale.

A still close-up can establish the intended texture. It cannot prove stable detail at a smaller display size or during facial motion.

## Read the face at the target size

- Identify which edge carries the expression. Check the upper eyelid, visible sclera or iris, mouth corner and ear base separately.
- Separate a geometry failure from shading. A heavy brow silhouette survives flat lighting. A dark patch that changes with the light may come from occlusion or fiber shading.
- If the face looks overstuffed, inspect the bare cheek volume before reducing the coat everywhere. Preserve the head-to-neck break and the negative space between ears.
- If the reference includes glow, lens effects or painterly filtering, keep those observations in a finishing column. A soft reference image alone does not establish fiber softness.

Record any proposed changes as hypotheses during study. Apply them only when production has been requested. For a supplied scene, preserve the original modifier order and dependency identity in the reference copy.
