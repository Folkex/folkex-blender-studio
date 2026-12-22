# Reading a coat from roots to silhouette

Use this when a character looks plastic, its coat floats, or hair hides an expression. Identify the actual hair system first. An editable Curves object attached to a surface, a legacy particle system with children and mesh strips require different evidence.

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

## Check painted color under a groom

### Restore the pattern before judging the palette

1. Pick landmarks on different tiles, such as a cheek patch and the band at the shoulder. In the UV Editor, compare the islands for the same faces on each map. An attachment layout can fit in a single square while the paint occupies several tiles.
2. Preserve the attachment map. On a material that can read the emitter's UV layers, route a **UV Map** node naming the paint layout to the image **Vector** input. Inspect the image source separately. A filename ending in 1001 can still be a single repeating picture. Verify **UDIM Tiles**, the tile list and a landmark outside the first square. For separate curve geometry, confirm that the needed surface coordinates actually reach the hair shader. See [surface checks](surface.md).
3. Compare the bare mesh, hair roots and tips. A misplaced patch on both mesh and roots suggests a shared mapping problem. If only the tips cross the edge, inspect length and direction. Record one change per comparison.
4. Hold the view transform, exposure and lights constant. Feeding a color map into emission while it still drives the lit base adds brightness. For a diagnostic copy, compare the lit result with an isolated color pass. Any emission strength used to lift shadows belongs to that lighting setup. Restore the intended shader before approving the coat.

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

## Separate the jobs of the layers

For a felt-like treatment, use the base layer to describe the soft mass and the longer layer to draw direction. The base may support short curls and a relatively even silhouette. The outer layer needs readable root-to-tip arcs. A second copy with uniform length and direction adds bulk without character.

For natural fur, draw a flow map on the animal's anatomy. Record transitions where forehead flow meets the muzzle, where cheek strands turn toward the ear, where the throat meets the chest and where the leg turns inward. Guard hairs may cross a pigment boundary while the roots remain in the correct color zone. Look for hard bands where a length map changes abruptly. Keep short transitions around lids, lips, nostrils and paw pads.

## Read the face at the target size

- Identify which edge carries the expression. Check the upper eyelid, visible sclera or iris, mouth corner and ear base separately.
- Separate a geometry failure from shading. A heavy brow silhouette survives flat lighting. A dark patch that changes with the light may come from occlusion or fiber shading.
- If the face looks overstuffed, inspect the bare cheek volume before reducing the coat everywhere. Preserve the head-to-neck break and the negative space between ears.
- If the reference includes glow, lens effects or painterly filtering, keep those observations in a finishing column. A soft reference image alone does not establish fiber softness.

Record any proposed changes as hypotheses during study. Apply them only when production has been requested. For a supplied scene, preserve the original modifier order and dependency identity in the reference copy.
