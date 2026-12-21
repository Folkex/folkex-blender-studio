# Surface, paint and asset continuity

## Identify the data behind the appearance

1. Trace the image from disk or packed bytes through its coordinates, channel selection, color interpretation and final shader input. Record resolution and format. The same base name with a different extension may represent a different file.
2. Separate color from numerical data. Verify the normal convention, tangent basis and the texture channels used for occlusion, roughness and metallic. Read the material graph or glTF bindings before assuming a channel layout.
3. Check the mesh at the most curved surfaces and the places that deform. A smooth patch on a flat reference may stretch around a lip, nostril or toe. Inspect a seam, the normal split and the UV island independently.
4. Identify image tiles and their assignment. Allow additional texel resolution where the camera reaches the face. A large island on an unused tile provides no visible detail.
5. Check the light and view transform. Record the requested transform as well as any automatic fallback applied by the reader. A change in the display transform is a comparison blocker even if all textures exist.

## A nose that still reads through the grain

Mark what the camera can actually see through the coat. Include the eyelid margins and lips in expression poses and the pads when a paw lifts. At the nose, compare a low view of both nostrils with a three-quarter view of the wing. Shape the soft rolls with broad Draw strokes, reserve Draw Sharp for the central groove and check the lip thickness separately. Keep a plain version for comparison.

For procedural relief, inspect a copy with a nose vertex group and Displace below Multires. Start at zero strength, check the intended group and establish the scale of one cell relative to the nostril. A Clouds texture with Voronoi Crackle provides one possible irregular pattern. Record the coordinate space, object scale and direction. A live pattern in global coordinates warrants another check after moving the animal.

| Symptom | Change one variable | Check again |
| --- | --- | --- |
| The entire muzzle moves | Inspect the group, its weights and inversion. | Compare the upper lip and cheek against the plain version. |
| Small cells swallow the rim | Reduce the magnitude of [Displace strength](https://docs.blender.org/manual/en/2.80/modeling/modifiers/deform/displace.html) with Midlevel fixed. | The nostril should reopen without changing the spacing of the grain. |
| The relief is shallow but only a few cells cross the wing | Reduce texture Size at fixed strength. | Count cells across the same span. Read the editable value if the panel rounds it to zero. |
| The grain at the tip resolves but the rear is blurry | Compare local vertex spacing with the cell width and inspect group falloff. Test one finer level only if the memory budget allows. | Compare at rest, at identical zoom, before deciding whether more geometry helped. |

Keep a copy with the texture editable before applying Displace to the sculpt levels. Soften the transition into the surrounding skin locally. Verify that the central groove is still legible at the intended camera distance. Check any exported game asset separately. Dense sculpt detail alone gives no evidence of runtime fidelity.

## Read the paint in passes

Begin with major value groups. On fur, locate the dark dorsal region, throat and muzzle in a neutral view. Follow secondary warm or cool changes within each region. Inspect spots, edge breakup, sparse areas and root-to-tip changes last. Distinguish a coat marking from a baked lighting gradient.

A procedural gradient can explain a material transition without a new mesh. Trace its coordinate space and orientation before tuning the ramp. Distinguish variation repeated on every instance from variation that should be coherent across several pieces. A repeated prop may share a material while keeping its own UV placement.

## Identify what is actually reusable

A mesh can reference external images, a generated asset can reference a collection, and a library file may require other library files. A usable catalog entry records the file containing the object, the asset identity, the version, the original scale and orientation, the dependencies, and the rights attached to the source.

Read an exported glTF and its authoring scene independently. Resolve local image and buffer URIs relative to the document. Check each buffer view against its declared byte length. Report unresolved paths even when a visually similar map exists nearby. An exact download in a separate folder remains unlinked until explicitly connected and verified.

## Small stylized objects

Locate the structural silhouette first. Exaggerating the thickness of a handle, rim or soft fold can preserve recognition at small size. Preserve flat contact surfaces where an object rests. Distinguish silhouette-changing cuts from surface patterns. A woven basket needs a coherent pitch, a twisted strand needs an over-under relationship, and a topping mask should follow the exposed portion of the surface.
