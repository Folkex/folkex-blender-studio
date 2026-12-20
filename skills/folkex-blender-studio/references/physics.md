# Reading simulation setups without running them

Use saved scene data and the recording to explain what was evaluated. Separate initial conditions, the solver, stored results and the geometry used for display. In study mode, avoid playback that could write caches. Never run a bake, change a setting or clear a cache to investigate a recording.

## Establish the time domain

Record scene start and end, frame rate and base, current frame, cache start and end, external directory, saved bake flags and the first visible contact. A scene can begin well after the first simulated frame. If the animation begins on a settled object, look for a lead-in before interpreting stiffness or gravity. A path on disk does not establish that the files exist or correspond to the current scene.

In a clip, measure elapsed time from the frame counter only when playback speed and frame rate are known. Separate the beginning of the screen recording from the scene's first frame. A cut, scrub or repeated playback invalidates the assumption that these clocks run together.

## Rigid bodies and guides

Check the object's transform, dimensions, collision proxy and margin before comparing friction or bounce. Distinguish an active body, a passive collider and a body driven by animation. Record transitions between animation and simulation. Identify the two connected objects, pivot position and local basis of each constraint.

| Joint | Relative motion to look for | Suspicious observation |
| --- | --- | --- |
| Fixed | None between the joined bodies | One shape lags behind the other during rotation. |
| Point | Rotation about a shared point | The shared corner separates. |
| Hinge | Rotation around one local axis | The wheel can lean away from the axle. |
| Slider | Translation along one axis | The carriage rotates during travel. |
| Piston | Translation and rotation about the travel axis | The rod swings sideways out of its sleeve. |
| Generic | Individual translation and rotation limits | Motion stops at a boundary in an unexpected space. |
| Generic spring | Restoring motion on enabled channels | The rest offset or damping differs between apparently identical parts. |
| Motor | Driven linear or angular motion | A drive exists but another joint needed for alignment is absent. |

A complex assembly can use several constraints per visible part. Count constraints by type, inspect one full chain and compare the outermost body with the central one. A falling board surrounded by identical pegs also needs passive boundaries. Visible copies alone do not establish which bodies participate in the world.

## Deformation and contact

**Soft bodies.** Distinguish translation of the center from deformation at the contact patch. Locate the goal weights, edge network, collision objects and self-collision options. A count of collision modifiers includes surfaces that may also deform. Avoid inferring the number of obstacles by subtracting modifier counts.

**Cloth.** Read the modifier stack from top to bottom. A hook above Cloth can animate an anchor. Check which vertices the hook affects and whether the pin group uses them. A subdivision after Cloth can smooth a coarse result while leaving the simulated vertex spacing unchanged. Compare the gap around a support to both collision thickness and mesh spacing.

**Dynamic paint.** Trace brush → canvas → surface type → stored attribute or image → consumer. A visible brush path can produce displacement, a weight group, wetness, color or waves. Record the output name and receiving material or particle system. If a trail vanishes, check persistence, drying or dissolve before assuming the brush missed. In a loop compare both the height and velocity of the wave across the seam.

## Volumes, particles and fields

- Locate the fluid domain, flow objects and effectors. Compare the thinnest obstacle to approximate cell size, using the longest domain dimension divided by the base resolution as a first estimate. Domain scaling, adaptive bounds and detail stages can affect this estimate. Separate liquid data from meshing, and gas motion from shading, fire emission and added noise.
- For particles, record emission range, lifetime, initial direction, seed, display fraction, collisions and instance geometry. A large instance can appear to intersect an obstacle even if the simulated point never crosses it. For flocks, read steering rules in order and distinguish pursuit from local separation.
- For fields, record direction, shape, falloff, influence collection, recipient weights and strength over time. A force can end while the body keeps moving. Attraction to a curve, motion along the curve and rotation about the curve are separate effects.
- Before attributing a smeared outline to a solver, look for camera movement, frame blending, shutter interval and motion blur. Preserve a distinction between an observed outline and an inferred physical cause.

## Interpret the evidence

A saved constraint graph proves configuration. A clip shows a particular result under the instructor's conditions. Without the matching bake, compatible software and controlled playback, a repeatable result remains unverified. Report which conditions are absent. For a game, keep authored timing and contact requirements independent of any proposed runtime solver.
