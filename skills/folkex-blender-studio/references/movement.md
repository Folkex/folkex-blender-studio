# Quadruped movement and acting

Read a reference in two coordinate systems. World space reveals slipping and support. Body space reveals the swing arc and local joint timing. Record the reference frame rate, camera direction and any cuts before measuring. Save observations separately from proposed timing.

## Recover the walk

1. Mark the first load-bearing contact, full support, toe roll, last contact and swing apex for each paw. A lifted heel does not mean the toe has left the ground. Mark an occluded event as uncertain.
2. Pick one limb and measure the interval to its next equivalent contact. Express the other events as fractions of this period. Check whether fore and hind pairs actually alternate at equal offsets. Do not assume an exact mirror on a turn or a stop.
3. Follow the pelvis and shoulder mass separately. In the side view, mark the high and low points relative to contact. In the front view, check the shift toward the loaded paw. Connect the rib cage and pelvis through the spine before adding head motion.
4. Compare the trajectory of the supporting point on the ground with the forward travel of the body. If the planted toe drifts forward, inspect the root displacement and the opposing paw translation together. During a toe roll, measure the toe instead of the ankle.
5. Inspect the contact sequence across the cycle seam. A repeated boundary pose can be useful for editing. Playing both copies of that pose can insert a visible pause.

For a later in-place conversion, record the root transform for each contact. If the body travels forward at constant speed v for a contact time t, the support point moves about −v × t along the travel axis in root space. This estimate assumes a straight path, a stable ground point and no change in scale. For turns, transform the observed world-space plant point by the inverse root transform at each frame.

## Diagnose what feels wrong

| Symptom | First evidence | Separate cause |
| --- | --- | --- |
| Paws skate at the same time | Compare body travel and stride distance. | Playback speed or a second root translation may affect every limb. |
| Only the final toe slips | Inspect the foot pivot and toe curve at release. | A stationary ankle can still rotate a toe through the floor. |
| Hindquarters float | Compare the hip high point, leg compression and loaded side. | Easing every channel identically removes the shift of weight. |
| Head bobs mechanically | Compare skull orientation with neck movement. | Neck motion can carry the head while gaze remains fixed. |
| Tail looks like a rod | Mark the reversal at the root, middle and tip. | The tip may continue in the old direction while the base reverses, briefly forming an S curve. |
| Expression vanishes during motion | Separate gaze, lids, ear bases, jaw and cheek. | Fur or a turn can conceal the same cue that read in a close-up. |

## Move from a cycle into an action

Break a walk-to-call reference into the last travel step, transfer of weight, stable support, preparation, sustained action and release. Track which paw takes the braking load. Follow the chest and abdomen while the head rises. Compare the moment the jaw opens with ear rotation and lid closure. Preserve a recovery interval before resuming locomotion.

For a companion approaching a camera, annotate the first recognition glance, the leg that initiates the turn, the final plant, the nearest eye line and the settling tail. A companion's intent can change with care history. Keep the intent decision separate from the animation clip and the rig-specific control names.

When adapting to multiple body plans, record which parts actually exist and which control spaces they use. Transfer timing relationships first. Recheck contact points on short legs, tail clearance on a split tail and the silhouette on animals with wings. These adaptations are design proposals until tested on each rig.
