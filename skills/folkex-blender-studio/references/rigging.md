# Reading an animal rig

When a control appears to work but the surface does something else, trace a single landmark from input to deformation. Document the chain in evaluation order. Start with one side of the animal and one pose. Recheck mirrored limbs independently.

## From the control to a vertex

| Stage | Evidence to record | A failure this can expose |
| --- | --- | --- |
| Input | Animator-facing channel, limits, neutral value, units, keyed range, visible widget | A slider moves while its property stays constant. A custom shape can be offset from its bone. |
| Mapping | Driver variable path, target, interpolation, clamping, sign, mix and influence | A mirrored control uses the correct path but the wrong sign. An influence clamps before full closure. |
| Mechanism | Rest axes, parent space, constraint stack, helper bones, IK chain length, pole and stretch | A child inherits an angle and also copies it from the same parent. A pole crosses the chain at extension. |
| Deformation | Deform flags, weights, corrective shapes, evaluation order, neighboring groups | A working helper never reaches the deform bone. A lip corner follows the jaw twice. |
| Surface | Eyeball clearance, gum contact, pad footprint, hair attachment | A valid bare pose can still bury the eye or allow a fringe to penetrate the lid. |

A mesh named for anatomy can be a sculpting reference. Confirm armature objects, deform modifiers, bone names, constraints, actions and any external links before calling a file a usable rig. A recording can establish motion without supplying any of those controls.

## Read the torso and limbs together

- Track the center of mass control, rib cage, pelvis and spine controls. Determine which chain inherits travel. A smooth spine arc can coexist with a second unintended translation on the shoulders.
- At the neck, record the head's reference space, which part follows the chest and which property changes the follow amount. If the gaze jumps during a space change, compare the world matrices on either side of the change.
- For a foreleg, track the shoulder blade against the rib cage before blaming the elbow. For the bent hind leg, locate the knee, hock and actual toe contact. A mirrored control shape provides no evidence about local bone roll.
- Read the heel, ball and toe pivots as a sequence. Identify when load leaves the pad. If a toe rises correctly and the pad stretches, inspect the bridge from the stretch helper to the pad deform group.
- For a tail, distinguish a broad curve shared along the chain from a local correction at the tip. Check whether the base already inherits pelvic rotation. Two tails can use one action with separate rest directions and clearance checks.

## Read facial actions as coordinated parts

| Action | First anatomical check | Linked effect to trace | Failure at viewing distance |
| --- | --- | --- | --- |
| Blink | Lids travel around the globe and meet along a plausible line. | Lower lid, upper cheek and surrounding fibers respond. | A bright sliver remains at closure or a lash passes through the eye. |
| Look toward someone | Both eyes resolve a common target from their own centers. | The head catches up after the recognition glance. | A fixed highlight gives the illusion of a frozen gaze. |
| Open the mouth | Locate the hinge relative to the skull and the lower teeth. | Lip corners, chin, upper muzzle and nose bridge respond by different amounts. | The entire mask swings like a single rigid block. |
| Tongue curl | Identify its base space, then the middle bend and tip. | Follow the jaw while retaining local curvature. | The tip crosses the teeth or is carried twice by the jaw. |
| Listening | The base rotates before the thin outer tip settles. | Trace asymmetry independently from head tilt. | Both ears reverse on the same frame as the skull. |

Check combinations as well as extremes. A blink during an upward glance and a smile during a head turn stress different regions from the isolated controls. Compare left and right lid margins, tongue clearance and the corner of the mouth in the return to neutral. In study mode, mark missing combinations as unobserved.

## Transfer between families

Describe intent with semantic actions and landmarks. Keep rig bindings, local axes, useful ranges, contact offsets and timing adjustments in a separate mapping for each body plan. An absent ear, extra tail or folded wing changes the available cues. Do not require an animal to have a particular bone for an intent to exist. Carry the shared action revision with the binding. Changes to a shared action require review of all affected bindings, including existing characters.

Use [movement](movement.md) to read the resulting contact and acting. Use [coat diagnosis](coat-diagnosis.md) when a motion reads on the bare mesh but disappears under fur. A production export needs a separate check of supported deformation channels and evaluated animation. A Blender driver or custom controller alone is insufficient evidence of playback in another engine.
