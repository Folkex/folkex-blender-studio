# Surface, paint and asset continuity

## Identify the data behind the appearance

1. Trace the image from disk or packed bytes through its coordinates, channel selection, color interpretation and final shader input. Record resolution and format. The same base name with a different extension may represent a different file.
2. Separate color from numerical data. Verify the normal convention, tangent basis and the texture channels used for occlusion, roughness and metallic. Read the material graph or glTF bindings before assuming a channel layout.
3. Check the mesh at the most curved surfaces and the places that deform. A smooth patch on a flat reference may stretch around a lip, nostril or toe. Inspect a seam, the normal split and the UV island independently.
4. Identify image tiles and their assignment. Allow additional texel resolution where the camera reaches the face. A large island on an unused tile provides no visible detail.
5. Check the light and view transform. Record the requested transform as well as any automatic fallback applied by the reader. A change in the display transform is a comparison blocker even if all textures exist.

## Read the paint in passes

Begin with major value groups. On fur, locate the dark dorsal region, throat and muzzle in a neutral view. Follow secondary warm or cool changes within each region. Inspect spots, edge breakup, sparse areas and root-to-tip changes last. Distinguish a coat marking from a baked lighting gradient.

A procedural gradient can explain a material transition without a new mesh. Trace its coordinate space and orientation before tuning the ramp. Distinguish variation repeated on every instance from variation that should be coherent across several pieces. A repeated prop may share a material while keeping its own UV placement.

## Identify what is actually reusable

A mesh can reference external images, a generated asset can reference a collection, and a library file may require other library files. A usable catalog entry records the file containing the object, the asset identity, the version, the original scale and orientation, the dependencies, and the rights attached to the source.

Read an exported glTF and its authoring scene independently. Resolve local image and buffer URIs relative to the document. Check each buffer view against its declared byte length. Report unresolved paths even when a visually similar map exists nearby. An exact download in a separate folder remains unlinked until explicitly connected and verified.

## Small stylized objects

Locate the structural silhouette first. Exaggerating the thickness of a handle, rim or soft fold can preserve recognition at small size. Preserve flat contact surfaces where an object rests. Distinguish silhouette-changing cuts from surface patterns. A woven basket needs a coherent pitch, a twisted strand needs an over-under relationship, and a topping mask should follow the exposed portion of the surface.
