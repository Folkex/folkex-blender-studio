# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Measure generated camera, shading, motion and geometry cases in fresh Blender sessions."""

import run_motion

CASES = {
    "accent_exposure": (
        "Onset and duration in a stepped action",
        "PASS: channel exposure and key types",
    ),
    "active_track": (
        "Check the active layer before trusting a path witness",
        "PASS: 9 target samples agree across 3 inclusion states, excluded marker is unevaluated",
    ),
    "aim_noise": (
        "Retiming a camera shake on a tracked target",
        "PASS: retimed target and gated shake",
    ),
    "alpha_factor": (
        "Audit foreground alpha reused as the mix factor",
        "PASS: Factor reuse and straight alpha in the compositor",
    ),
    "alpha_over": (
        "Alpha Over coverage and PNG association",
        "PASS: Alpha Over coverage and PNG association",
    ),
    "angular_mask": (
        "Check the Fresnel input against a measured angle sweep",
        "PASS: Angular mask reference at two IOR settings",
    ),
    "ao_bounds": (
        "Isolate a volume boundary from a terrain mask",
        "PASS: local AO ignored a separate enclosing boundary while absorption remained",
    ),
    "band_selection": (
        "Extract a panel without changing its support",
        "PASS: reveal selection controls band width and material ownership is independent of mesh separation",
    ),
    "breakdown": (
        "Pose mixing at an uneven time",
        "PASS: breakdown factor and time-aware pose adjustment",
    ),
    "bump_distance": (
        "Measure how distance affects bump shading",
        "PASS: Zero bump distance leaves normals and diffuse light unchanged even at strength four",
    ),
    "cage_motion": (
        "Use a shared lattice to vary identical linear drift",
        "PASS: one linear shape channel sampled different displacements on three strips",
    ),
    "cage_pair": (
        "Separate shared shape edits from individual lattice edits",
        "PASS: shared base edits propagate while each lattice controls its own pair",
    ),
    "card_relight": (
        "Lighting response of baked backgrounds",
        "PASS: only the emission-only surface preserved the input under changing world light",
    ),
    "card_tracking": (
        "Measure camera tracking on scattered cards",
        "PASS: source tracking shares orientation across scattered cards and preserves their roots",
    ),
    "clip_depth": (
        "Test clip depth away from the optical axis",
        "PASS: perspective clipping follows axial depth across both probes",
    ),
    "cloud_motion": (
        "Track cellular detail independently of a moving falloff",
        "PASS: Translation of world and object fields",
    ),
    "comp_start": (
        "Zero-indexed compositor frames",
        "PASS: zero-based compositor timing including the unused last file",
    ),
    "contact_plane": (
        "Check evaluated contact after flattening a base",
        "PASS: level control points can produce different evaluated contact heights",
    ),
    "contact_slope": (
        "Approach speed at a Vector contact",
        "PASS: variable approach profiles and distinct toe speeds at Vector contact",
    ),
    "crown_binding": (
        "Do leaf roots travel with the branch?",
        "PASS: an assigned envelope upstream of instancing moves just the bound roots",
    ),
    "culling_shadows": (
        "Check offscreen shadows before reducing a scatter",
        "PASS: A fully off-camera object still casts a visible shadow. Camera-ray exclusion preserves it and render exclusion loses it.",
    ),
    "depth_range": (
        "Stabilize a depth threshold across changing visible distances",
        "PASS: the same middle depth changed only under per-frame normalization",
    ),
    "discrete_labels": (
        "Sampling a two-color label map",
        "PASS: Constant-coordinate nearest sampling retained both labels. Linear sampling introduced two extra colors between centers.",
    ),
    "dolly_span": (
        "Compensate a dolly for changing subject depth",
        "PASS: subject depth preserves projected span during a moving dolly zoom",
    ),
    "emissive_path": (
        "Separate volume path length from emission strength",
        "PASS: pure volume emission follows ray length and surface emission stays constant",
    ),
    "emit_height": (
        "Height range through emission baking and a displaced support",
        "PASS: the bake target fixed the elevation range before EXR export",
    ),
    "eye_pivot": (
        "Control parallax by changing the perspective pivot",
        "PASS: camera pivot held the first framing and quadrupled near parallax",
    ),
    "falloff_scale": (
        "Preserve a local quadratic falloff when applying scale",
        "PASS: Local scale and quadratic falloff",
    ),
    "foam_attribute": (
        "Diagnose a black foam preview",
        "PASS: An evaluated corner mask survives gain changes while a case mismatch yields black",
    ),
    "fog_overlap": (
        "Atmosphere overlap and matte leakage",
        "PASS: Absorbing path and foreground coverage",
    ),
    "frame_mode": (
        "Prove sequence playback with distinct pixel values",
        "PASS: file, held, cycling and shifted ranges sampled four different time patterns",
    ),
    "gn_area": (
        "Which area does a scatter graph see?",
        "PASS: distribution follows the area delivered to the node in reader space",
    ),
    "gray_profile": (
        "Read a height profile numerically",
        "PASS: Non-Color preserved the three numeric heights. The sRGB image buffer moved the middle band below the reference level.",
    ),
    "grip_release": (
        "Inspect roll between adjacent release keys",
        "PASS: rotating handle handoff checked at thirty-three samples in three modes",
    ),
    "height_gain": (
        "Measure true Cycles height from the displaced surface",
        "PASS: Cycles height gain and neutral plane",
    ),
    "height_order": (
        "Sample terrain before committing the tessellation order",
        "PASS: matching final vertex counts sampled different ridge heights",
    ),
    "height_steps": (
        "Height precision on a shallow ramp",
        "PASS: identical UV resolution preserved different height increments",
    ),
    "knee_profile": (
        "Examine the knee in two spaces near maximum reach",
        "PASS: 66 joint samples separate depth, projected spacing and fixed support",
    ),
    "layer_files": (
        "Per-layer animation file routing",
        "PASS: four routed layers wrote separate frame pairs with verified color and alpha",
    ),
    "layer_reflection": (
        "Choose between indirect visibility, holdout and exclusion",
        "PASS: indirect visibility kept the reflection, holdout cut alpha and exclusion removed the reflected source",
    ),
    "light_alpha": (
        "Trace light through a zero-alpha image",
        "PASS: pure emission survives EXR at zero alpha and RGB PNG through Screen",
    ),
    "live_weight": (
        "Read live weights or preserve a paintable copy",
        "PASS: named weights followed edits while a color copy stayed fixed",
    ),
    "mask_route": (
        "Check directional mask conversion and both shader inputs",
        "PASS: scalar conversion lost the axis and the white factor selected the second shader",
    ),
    "mirror_frame": (
        "Keep the reflection plane stationary across a rest-pose change",
        "PASS: the source can stay correct while its reflected copy moves with the local plane",
    ),
    "normal_height": (
        "Separate closure normals, relief and coverage",
        "PASS: the BSDF normal changes light response independently of position and coverage",
    ),
    "ocean_bake": (
        "Verify the signed Ocean EXR basis against live vertices",
        "PASS: Three paired Ocean EXRs reconstruct local XYZ from signed RBG and preserve an independent moving foam signal",
    ),
    "overlay_height": (
        "Measure Overlay and Screen before using them on terrain",
        "PASS: Overlay and Screen on linear height values",
    ),
    "parent_handover": (
        "Reference changes between matched poses",
        "PASS: moving reference handovers checked at seventeen times in five cases",
    ),
    "pose_guards": (
        "Limit a one-frame edit on a moving curve",
        "PASS: pinned neighbor tangents confined a correction on a moving curve",
    ),
    "projected_outline": (
        "Choose outline detail at delivery size",
        "PASS: Lens and delivery size can reverse the same outline decision. Orthographic projection is distance invariant.",
    ),
    "proxy_union": (
        "Check the projection surface inside an overlap",
        "PASS: a union removes the nearer internal wall in the overlapping blocks",
    ),
    "quat_branch": (
        "Follow a quaternion repair through adjacent pose keys",
        "PASS: keyed pose flips moved and then removed a subframe turn",
    ),
    "reference_view": (
        "Diagnose a reversal on screen with fixed reference views",
        "PASS: three fixed projections reveal rising subject in apparent fall",
    ),
    "relief_mix": (
        "Terrain branch weights and midlevel",
        "PASS: branch weighting and averaging produced distinct relief across the image",
    ),
    "relief_neutral": (
        "Check the direction and mask before calling a midlevel change sharpening",
        "PASS: shifting the neutral level preserved one angle, narrowed three and widened two",
    ),
    "scalar_map": (
        "Inspect gray noise sent to an object-space normal input",
        "PASS: scalar object-space color locks the two lateral normal components together",
    ),
    "scatter_area": (
        "Separate random locations from face area weighting",
        "PASS: random scatter split by face count or by face area depending on even distribution",
    ),
    "scatter_basis": (
        "Test the source up axis before growing a forest",
        "PASS: both painted regions held their roots while source orientation changed the post axis",
    ),
    "scatter_order": (
        "Check the emitter stack against actual instance roots",
        "PASS: hair roots follow the preceding displacement with either modifier stack flag",
    ),
    "sculpt_compare": (
        "Check correspondence before reporting sculpt changes",
        "PASS: Reordering changed 24 naive pairs on an unchanged surface. Reverse probes found a 0.25 bump missed by the four original corners.",
    ),
    "seam_cage": (
        "Pin the contact row of a bent surface",
        "PASS: a weight mask holds the first row under B-spline interpolation",
    ),
    "shader_space": (
        "Separate surface orientation from tangent detail",
        "PASS: transformed card separated world object and mapped normal channels",
    ),
    "shape_chord": (
        "Relative shape motion and masks",
        "PASS: morph chords and masked relative deltas at thirty-three settings",
    ),
    "shell_seating": (
        "Keep a thin strip visible on a curved support",
        "PASS: fitting density and final smoothing affect different parts of the shell",
    ),
    "signed_waves": (
        "Preserve negative displacement during crossfades",
        "PASS: Two spatial mixes preserve signed vector weights with unclamped output and independent gain",
    ),
    "slope_stage": (
        "Compare a directional mask preview with physical offsets",
        "PASS: Normal preview and displacement evaluation stage",
    ),
    "snap_pairs": (
        "When X symmetry moves just one corner",
        "PASS: local pairing restores mirrored corner edits on a rotated panel",
    ),
    "tint_gate": (
        "Protect neutral regions during per-object color variation",
        "PASS: Three shared-material objects vary above the mask and stay neutral below it across two frames. Ungated curves leak into all three lower regions.",
    ),
    "toe_pivot": ("A supported turn between two keys", "PASS: planar pivot and subframe slip"),
    "transparent_stack": (
        "Find black regions under overlapping transparent cards",
        "PASS: transparent surfaces consumed their own depth budget",
    ),
    "vector_ramp": (
        "Check vector conversion to a color ramp factor",
        "PASS: mapped vectors into scalar ramps average three axes before clamping",
    ),
    "vignette_channel": (
        "Read the channel carrying the mask",
        "PASS: inverse RGB stayed constant across a black mask with varying alpha",
    ),
    "visual_rebase": (
        "Rebase a captured pose in a different attachment space",
        "PASS: rebased a visual pose between two world references on a transformed armature",
    ),
    "volume_direction": (
        "Directional scattering in a slab",
        "PASS: scattering direction responds to relative light orientation",
    ),
    "wave_axes": (
        "Measure ocean direction and frequency separately",
        "PASS: Grid follows viewport resolution, chop moves XY, short wave filtering reduces curvature and a quarter turn swaps the dominant slope",
    ),
    "wave_domain": (
        "Distinguish generated water from displaced topology",
        "PASS: Ocean generation replaces a refined surface while displacement uses input vertices and explicit time",
    ),
    "weather_masks": (
        "Separate edge falloff from depth-band coverage",
        "PASS: Partial inversion retains an edge floor. Chaining masks loses independent coverage.",
    ),
    "weight_paint": (
        "Protect painted data and verify linear weight conversion",
        "PASS: active-layer conversion preserved float weights and quantized byte weights",
    ),
    "world_alpha": (
        "Separate camera background alpha from world lighting",
        "PASS: the film hid the background and retained diffuse illumination",
    ),
}


def main(argv=None):
    return run_motion.main(argv, cases=CASES, suite="probes", label="scene", description=__doc__)


if __name__ == "__main__":
    raise SystemExit(main())
