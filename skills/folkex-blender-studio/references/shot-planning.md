# Reading camera, edit and sound

Start with the attention change. Describe what a viewer should notice first, what makes their gaze move and where it should settle. Treat camera choices, performance, lighting, sound and editing as independent evidence. Use a recording and existing project data for study. Reserve new shots for a production request.

## Read one shot in context

1. Locate the first frame of the shot and the first frame that makes its purpose clear. Identify the last meaningful change and the first frame of the following shot. For constant-rate footage, duration equals the number of displayed frames divided by the delivery frame rate. Exclude the incoming shot from the count.
2. Mark the area of interest in fractions of image width and height at the entry, action and exit. Find the subject again on the first frame after the cut. A jump across the frame can steal time from a short reaction.
3. Identify the evidence for depth. Compare the displacement of near and far edges relative to the subject. Camera travel produces parallax. Lens changes and cropping can enlarge a subject while leaving relative overlap unchanged.
4. Locate the brightest highlight and the sharpest edge. Check whether they support the intended target. Compare a limb, a face and a background edge at the same viewing size. A foreground object can frame the action and later cover it.
5. Read sound in three parts. Mark the cue that makes the character react, the impact or contact synchronized to the picture and the sound that continues through the cut. Account for any pre-roll. A reaction that leads its cause needs a separate visual reason.

## Connect the early cut to the final image

| Decision | Carry forward | Check again when the shot changes |
| --- | --- | --- |
| Storyboard to timed edit | The beat, direction and approximate hold | A still can conceal a movement that needs more frames. |
| Timed edit to 3D layout | Camera height, lens, subject scale and entrance | A new camera path may expose the side or back of a projected image. |
| Layout to detailed surfaces | Ground contact and major value groups | Sharp decals, moss or reflections can divert attention from the subject. |
| Reusable setup to a montage | Subject placement, apparent scale and light direction | A changed prop may need different focus, contact or framing. |
| Raw frame to composite | Linear source, alpha convention, view transform and layer order | A screen-space overlay can appear to sit in front of a nearer object. |
| Composite to final delivery | Edit timing, overall balance and audio sync | A display transform can be applied twice. A short hold can disappear after conversion. |

When versions exist, compare the same narrative moment even if its frame number changed. Record one difference in the framing, one in illumination and one in timing. Say which are visible facts and which are interpretations. Keep the ungraded file, the graded result and any screenshot of a player distinct. A grading tool in the editor may be absent from the Blender project.

## Companion approaching a portrait camera

Read the motion at the far turn, first eye contact, last braking step and nearest settled pose. For each, measure eye height, head width, ground contact, the nearest occluder and the margins around ears, wings and tail. Record whether the camera moves independently. If the apparent approach comes entirely from the lens, look for supporting clues in planted paws, changing overlap and shadows.

A small recognition cue can precede the turn. A change in weight should precede the forward push. The eyes can hold their target while the body settles. Express the reason for that behavior separately from the shot. Care or absence may explain a response, while the performance controls its timing. Treat these as staging hypotheses until the actual action has been reviewed.

## Compare finishing effects on a single render

Trace the image wire back from **Composite** and **Viewer**. A shared reroute changes both destinations. On a working copy, branch to Viewer alone for a temporary comparison and preserve the approved Composite feed. Record the original connections first.

Compare Render Layers **Image** with the first processed stage at the same magnification and view transform. The direct feed bypasses compositor effects but still carries the rendered lighting and the display transform in the image editor. If a positive Exposure step brightens the whole cheek, check that contribution before crediting a later glow for the brighter portrait. Compare a highlight, a midtone and a fine edge separately.

A node can receive an image without contributing anything to the output. Follow its outgoing wire to confirm which version you are judging. After the test, confirm that the intended final stage reaches Composite, then check the saved result against that stage.

## Diagnose competing explanations

- **The face feels distant.** Locate the nearest sharp edge, contrast at the eyes and the first frame with a readable gaze. A face can fill the screen and still be out of focus.
- **The figure looks pasted on.** Check the contact shadow, direction of the key, background response to camera travel, depth ordering and alpha edges. A painted projection can work from one view only.
- **A cut feels abrupt.** Compare the stop time of the outgoing action with the incoming target position and the sound transition. Adding blur will not recover an absent reaction.
- **A beautiful still fails in motion.** Inspect intermediate silhouettes, changes in exposure, passing foreground edges and whether a grade hides small fast gestures.

Write feedback as a timestamp, a visible event, its effect on comprehension and one question that would discriminate between causes. Record dependencies separately. A captured plug-in panel establishes use in that recording. It does not establish a license, a version, the presence of its asset library or a need for every scene.
