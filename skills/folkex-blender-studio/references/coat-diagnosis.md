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

## Separate the jobs of the layers

For a felt-like treatment, use the base layer to describe the soft mass and the longer layer to draw direction. The base may support short curls and a relatively even silhouette. The outer layer needs readable root-to-tip arcs. A second copy with uniform length and direction adds bulk without character.

For natural fur, draw a flow map on the animal's anatomy. Record transitions where forehead flow meets the muzzle, where cheek strands turn toward the ear, where the throat meets the chest and where the leg turns inward. Guard hairs may cross a pigment boundary while the roots remain in the correct color zone. Look for hard bands where a length map changes abruptly. Keep short transitions around lids, lips, nostrils and paw pads.

## Read the face at the target size

- Identify which edge carries the expression. Check the upper eyelid, visible sclera or iris, mouth corner and ear base separately.
- Separate a geometry failure from shading. A heavy brow silhouette survives flat lighting. A dark patch that changes with the light may come from occlusion or fiber shading.
- If the face looks overstuffed, inspect the bare cheek volume before reducing the coat everywhere. Preserve the head-to-neck break and the negative space between ears.
- If the reference includes glow, lens effects or painterly filtering, keep those observations in a finishing column. A soft reference image alone does not establish fiber softness.

Record any proposed changes as hypotheses during study. Apply them only when production has been requested. For a supplied scene, preserve the original modifier order and dependency identity in the reference copy.
