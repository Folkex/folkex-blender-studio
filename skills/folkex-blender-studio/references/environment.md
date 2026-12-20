# Portrait environments

## Design around the subject

Sketch the destination, the route and the standing area as three separate shapes. Reserve the central foreground for movement. Offset the entrance slightly, frame it with foliage, and keep the strongest highlight away from the visitor's eyes. Inspect an unlit silhouette and a thumbnail before adding decorative detail.

For a hillside home, block out the façade and the roof volume separately. Check the doorway from the actual camera. A rounded bank can project through an otherwise correct wall. Set the bank farther back or trim it before adding stairs. Place lights under visible brackets and keep their glow close to the lamp.

Vary planting in groups. Use a few large leaf masses in the distance, small contrasts at the edges and quiet grass around the standing area. Repeated elements should have a credible purpose. A chimney, a worn approach and a light near a handle communicate use at small sizes.

## Preserve a planted reference

1. Record the camera, crop, color transform, lighting and scene version. Keep the source framing for the first comparison. A portrait adaptation belongs in a separate file.
2. Trace each scatter system to its emitter, painted weight group, library path, linked data names and active level of detail. Verify both the asset identifier and the variants. Two libraries can have the same filename and different contents. A working scatter add-on alone does not provide the plants.
3. For a repair, compare the original and reopened copy. Check vertex order, per-vertex group weights, visibility, scale, density, random seeds and normals on sloping surfaces. Preserve shared masks. Changing one can move multiple plant species at once.
4. After all dependencies are present, inspect equal-sized crops at the path edge, foreground, roofline and wall. Check blade size, exposed ground, overlapping leaves, shadow contact and the visibility of the route. Keep exposure and camera fixed. Separate differences in the raw render from any grading or retouching on the final reference.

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
