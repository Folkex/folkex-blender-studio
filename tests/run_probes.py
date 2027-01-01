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
    "adjusted_neutral": (
        "Capture a facial mix against an adjusted rest shape",
        "PASS: facial mix and adjusted neutral",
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
    "anchored_resize": (
        "Resize a part about a remote fitting point",
        "PASS: split channels resize a centered block without moving its world target",
    ),
    "angular_mask": (
        "Check the Fresnel input against a measured angle sweep",
        "PASS: Angular mask reference at two IOR settings",
    ),
    "ao_bounds": (
        "Isolate a volume boundary from a terrain mask",
        "PASS: local AO ignored a separate enclosing boundary while absorption remained",
    ),
    "ao_transfer": (
        "Separate ambient visibility from source selection",
        "PASS: an unselected renderable object still occludes the bake",
    ),
    "array_opening": (
        "Measure clear openings between repeated boards",
        "PASS: measure spacing and the free opening separately",
    ),
    "bake_precision": (
        "Measure normal precision and rotated pattern coverage",
        "PASS: precision and sampling solve different problems",
    ),
    "bake_ray_window": (
        "Measure the start and end of a projection ray",
        "PASS: the local cage controls which surface is reached",
    ),
    "bake_roughness": (
        "Compare material passes with explicit scalar values",
        "PASS: closure roughness and scalar mixing differ",
    ),
    "bake_slots": (
        "Find a bake sent to a different image",
        "PASS: a finished operation can miss two target regions",
    ),
    "band_clearance": (
        "Measure along a strap, including raised folds",
        "PASS: a clear center sample can hide a local fabric intersection",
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
    "camera_marker": (
        "Camera cues and projected screen order",
        "PASS: check camera bindings against projected order and axis side",
    ),
    "camera_shutter": (
        "Place a known exposure in time",
        "PASS: distinguish exposure width from placement in time",
    ),
    "card_relight": (
        "Lighting response of baked backgrounds",
        "PASS: only the emission-only surface preserved the input under changing world light",
    ),
    "card_tracking": (
        "Measure camera tracking on scattered cards",
        "PASS: source tracking shares orientation across scattered cards and preserves their roots",
    ),
    "clasp_frame": (
        "A snapped fastening point can drift from its support",
        "PASS: mirrored clasp centers need a new snap when their support moves",
    ),
    "clip_depth": (
        "Test clip depth away from the optical axis",
        "PASS: perspective clipping follows axial depth across both probes",
    ),
    "cloud_motion": (
        "Track cellular detail independently of a moving falloff",
        "PASS: Translation of world and object fields",
    ),
    "coil_fit": (
        "Separate an open bore from bar and strap clearance",
        "PASS: an open bore can hide end and strap intersections",
    ),
    "collection_routes": (
        "Find a prop that still renders through a second collection",
        "PASS: check every collection path and separate viewport from render",
    ),
    "comp_start": (
        "Zero-indexed compositor frames",
        "PASS: zero-based compositor timing including the unused last file",
    ),
    "composition_crop": (
        "Separate portrait framing from a center crop",
        "PASS: check framing after a crop or a sensor fit change",
    ),
    "contact_plane": (
        "Check evaluated contact after flattening a base",
        "PASS: level control points can produce different evaluated contact heights",
    ),
    "contact_slope": (
        "Approach speed at a Vector contact",
        "PASS: variable approach profiles and distinct toe speeds at Vector contact",
    ),
    "corner_paint": (
        "Audit shared vertices before reducing face-corner colors",
        "PASS: corner paint conversion",
    ),
    "crossing_impressions": (
        "Check depth at crossing seam guides",
        "PASS: Two proximity fields double the impression at a crossing after compensation",
    ),
    "crosslight": (
        "Share two lights across a pair of subjects",
        "PASS: two crossed sources each lift a face and the opposite edge",
    ),
    "crown_binding": (
        "Do leaf roots travel with the branch?",
        "PASS: an assigned envelope upstream of instancing moves just the bound roots",
    ),
    "cube_support": (
        "Separate display density from the sculpted surface",
        "PASS: display settings preserve the evaluated positions",
    ),
    "culling_shadows": (
        "Check offscreen shadows before reducing a scatter",
        "PASS: A fully off-camera object still casts a visible shadow. Camera-ray exclusion preserves it and render exclusion loses it.",
    ),
    "depth_range": (
        "Stabilize a depth threshold across changing visible distances",
        "PASS: the same middle depth changed only under per-frame normalization",
    ),
    "diagonal_faces": (
        "Distinguish a loose diagonal from a split",
        "PASS: only the connected path divides the quad",
    ),
    "discrete_labels": (
        "Sampling a two-color label map",
        "PASS: Constant-coordinate nearest sampling retained both labels. Linear sampling introduced two extra colors between centers.",
    ),
    "dof_blades": (
        "Aperture rotation and bokeh aspect",
        "PASS: isolate six-blade rotation and vertical bokeh squeeze",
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
    "facing_rows": ("Check both rows before baking an opening", "PASS: opposing projection rows"),
    "falloff_scale": (
        "Preserve a local quadratic falloff when applying scale",
        "PASS: Local scale and quadratic falloff",
    ),
    "fitted_cord": (
        "Check the two ends of a repeated cord",
        "PASS: welding a fitted array before bending leaves only the two open ends through subdivision",
    ),
    "foam_attribute": (
        "Diagnose a black foam preview",
        "PASS: An evaluated corner mask survives gain changes while a case mismatch yields black",
    ),
    "focus_edge": (
        "Check off-axis focus on a rendered edge",
        "PASS: check axial focus with a rendered edge and a scaled camera",
    ),
    "fog_overlap": (
        "Atmosphere overlap and matte leakage",
        "PASS: Absorbing path and foreground coverage",
    ),
    "follower_range": (
        "Check driven values and attachment displacement",
        "PASS: driven key ranges and offsets",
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
    "group_travel": (
        "Measure a shared translation at the foot and the light",
        "PASS: validate both contact and aim after varying shared travel",
    ),
    "height_bias": (
        "Measure the neutral plane with the actual image buffer",
        "PASS: gray height decoding changes the neutral plane",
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
    "hinge_rings": (
        "Measure area inside a bending ring",
        "PASS: a center ring loses area in a linear bend",
    ),
    "horizon_roll": (
        "Find a horizon outside the crop",
        "PASS: solve two ground directions and validate independent eye-level points",
    ),
    "hsv_mask": ("Palette changes along a selected border", "PASS: masked HSV paint"),
    "hsv_meter": (
        "Check HSV edits against an independent grayscale conversion",
        "PASS: test HSV edits against a separate grayscale branch",
    ),
    "illuminant": (
        "Distinguish lighting changes from a diffuse material tint",
        "PASS: separate diffuse tint from lamp color using a neutral control",
    ),
    "iris_loop": (
        "Measure a resized iris against the globe",
        "PASS: iris loop chord and projection",
    ),
    "join_angles": (
        "Audit bevel thresholds before joining",
        "PASS: the active bevel threshold changes only the other folded strip",
    ),
    "knee_fold": (
        "Compare ridges inside and outside a bend",
        "PASS: opposing ridges change length in different directions",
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
    "light_direction": (
        "Light direction and source distance",
        "PASS: separate local falloff from sun orientation with linear samples",
    ),
    "light_links": (
        "Trace receiver membership and shadow blockers independently",
        "PASS: separate direct receivers and shadow blockers on one emitter",
    ),
    "linked_cuts": (
        "Find every use of a revised source frame",
        "PASS: trace a single source revision through three linked camera strips",
    ),
    "live_weight": (
        "Read live weights or preserve a paintable copy",
        "PASS: named weights followed edits while a color copy stayed fixed",
    ),
    "mask_route": (
        "Check directional mask conversion and both shader inputs",
        "PASS: scalar conversion lost the axis and the white factor selected the second shader",
    ),
    "merge_scale": (
        "Array merge distance and local scale",
        "PASS: array merging at equal world spans",
    ),
    "mirror_bake": (
        "Compare a live mirror seam before baking",
        "PASS: mirror seams before subdivision",
    ),
    "mirror_frame": (
        "Keep the reflection plane stationary across a rest-pose change",
        "PASS: the source can stay correct while its reflected copy moves with the local plane",
    ),
    "mist_curve": (
        "Inspect Mist before grading",
        "PASS: measure Mist response before and after compositing",
    ),
    "motion_tail": (
        "Inspect a held pose beyond the last key",
        "PASS: a child marker can move after a constant key range",
    ),
    "normal_height": (
        "Separate closure normals, relief and coverage",
        "PASS: the BSDF normal changes light response independently of position and coverage",
    ),
    "ocean_bake": (
        "Verify the signed Ocean EXR basis against live vertices",
        "PASS: Three paired Ocean EXRs reconstruct local XYZ from signed RBG and preserve an independent moving foam signal",
    ),
    "open_projection": (
        "Bounded two-way projection at an open edge",
        "PASS: bounded projection preserves local fits and rejects the rear wall at both scales",
    ),
    "output_rim": (
        "Preserve a raised fold while softening the edge",
        "PASS: output weights round both rims without moving the interior peak",
    ),
    "overlay_height": (
        "Measure Overlay and Screen before using them on terrain",
        "PASS: Overlay and Screen on linear height values",
    ),
    "panel_gap": (
        "Check both sides of a fitted panel",
        "PASS: projection range, normal direction and wall thickness require separate clearance checks",
    ),
    "parent_handover": (
        "Reference changes between matched poses",
        "PASS: moving reference handovers checked at seventeen times in five cases",
    ),
    "path_aim": (
        "Order path travel and camera aim",
        "PASS: evaluate camera travel before a final independent aim",
    ),
    "pitch_budget": (
        "Measure the actual gap after two length samples",
        "PASS: repeat counts change in steps and a coarse support curve cuts the corner",
    ),
    "pose_guards": (
        "Limit a one-frame edit on a moving curve",
        "PASS: pinned neighbor tangents confined a correction on a moving curve",
    ),
    "projected_outline": (
        "Choose outline detail at delivery size",
        "PASS: Lens and delivery size can reverse the same outline decision. Orthographic projection is distance invariant.",
    ),
    "protected_rim": (
        "Protect the moving margin at full resolution",
        "PASS: multires detail falloff",
    ),
    "proxy_union": (
        "Check the projection surface inside an overlap",
        "PASS: a union removes the nearer internal wall in the overlapping blocks",
    ),
    "quad_spacing": (
        "Check UV continuity across a tapered strip",
        "PASS: spacing and seed shape affect propagation",
    ),
    "quat_branch": (
        "Follow a quaternion repair through adjacent pose keys",
        "PASS: keyed pose flips moved and then removed a subframe turn",
    ),
    "reference_view": (
        "Diagnose a reversal on screen with fixed reference views",
        "PASS: three fixed projections reveal rising subject in apparent fall",
    ),
    "refit_span": (
        "Check between fitted vertices on curved relief",
        "PASS: a second surface fit corrects refined vertices while midpoints still cut the arc",
    ),
    "reflection_reference": (
        "Choose the mirror plane independently of local shaping",
        "PASS: applying transforms matches a world mirror but misses a tilted body plane",
    ),
    "relief_mix": (
        "Terrain branch weights and midlevel",
        "PASS: branch weighting and averaging produced distinct relief across the image",
    ),
    "relief_neutral": (
        "Check the direction and mask before calling a midlevel change sharpening",
        "PASS: shifting the neutral level preserved one angle, narrowed three and widened two",
    ),
    "relief_scale": (
        "Retain relief when applying object scale",
        "PASS: one gain cannot repair the curved nonuniform case",
    ),
    "repeat_join": (
        "Check both active objects before joining an array",
        "PASS: converting preserves five separate pieces with either active object",
    ),
    "rim_order": (
        "Follow the rim weights into smoothing",
        "PASS: identical rim weights can hide an ineffective modifier order",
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
    "scene_strip": (
        "Nested camera strip source timing",
        "PASS: resolve the source clock of a nested camera strip",
    ),
    "sculpt_compare": (
        "Check correspondence before reporting sculpt changes",
        "PASS: Reordering changed 24 naive pairs on an unchanged surface. Reverse probes found a 0.25 bump missed by the four original corners.",
    ),
    "seam_cage": (
        "Pin the contact row of a bent surface",
        "PASS: a weight mask holds the first row under B-spline interpolation",
    ),
    "seam_intent": (
        "Recover a UV boundary before another unwrap",
        "PASS: a detached edge rejoins unless it is marked",
    ),
    "seam_selection": (
        "Selection across marked edges",
        "PASS: seam boundaries isolate face selection only when the reachable border is complete",
    ),
    "shader_space": (
        "Separate surface orientation from tangent detail",
        "PASS: transformed card separated world object and mapped normal channels",
    ),
    "shadow_blend": (
        "Distinguish beam blend from projected shadow softness",
        "PASS: beam blend alone leaves the cast edge sharp while a larger emitter spreads both",
    ),
    "shadow_mask": (
        "Compare a dark exterior with an enclosed face",
        "PASS: a black bake flags both an exterior and an interior face",
    ),
    "shape_chord": (
        "Relative shape motion and masks",
        "PASS: morph chords and masked relative deltas at thirty-three settings",
    ),
    "shell_seating": (
        "Keep a thin strip visible on a curved support",
        "PASS: fitting density and final smoothing affect different parts of the shell",
    ),
    "shoe_offsets": (
        "Space a new row at a rim and in the interior",
        "PASS: spacing opens the collapsed offset faces",
    ),
    "signed_waves": (
        "Preserve negative displacement during crossfades",
        "PASS: Two spatial mixes preserve signed vector weights with unclamped output and independent gain",
    ),
    "silhouette_gap": (
        "Find silhouette tangencies between clear poses",
        "PASS: trace signed silhouette gaps through a moving camera at two sizes",
    ),
    "sleeve_extract": ("Extract a cloth panel and check the hem", "PASS: sleeve extraction"),
    "slope_stage": (
        "Compare a directional mask preview with physical offsets",
        "PASS: Normal preview and displacement evaluation stage",
    ),
    "slot_fit": (
        "Measure the throat after refining a pierced strip",
        "PASS: through topology and slot clearance",
    ),
    "snap_pairs": (
        "When X symmetry moves just one corner",
        "PASS: local pairing restores mirrored corner edits on a rotated panel",
    ),
    "split_shell": (
        "Measure the moving lid at both surfaces",
        "PASS: split shell pivot and wall thickness independently change clearance",
    ),
    "strand": (
        "Separate smoothing the hair path from rounding its cross section",
        "PASS: two-stage strand subdivision",
    ),
    "strap_lift": ("Check both faces of a lifted strap", "PASS: strap lift and inward thickness"),
    "tab_walls": ("Check both walls before joining a raised tab", "PASS: tab walls"),
    "taper_order": (
        "Fit repeated bands to changing radii",
        "PASS: only projecting each repeat follows the taper",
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
    "trim_copy": (
        "Copy one modifier to keep the existing mirror plane",
        "PASS: single modifier copy retains the symmetry reference and local scale still governs wall size",
    ),
    "two_supports": (
        "Detect overlapping projection groups",
        "PASS: two projection orders agree at separate anchors and diverge on a shared row",
    ),
    "up_mask": (
        "Keep a slope palette stable through applied transforms",
        "PASS: applying tilt changed the local ramp while the world ramp held",
    ),
    "value_distribution": (
        "Subject contrast and the dominant field",
        "PASS: read subject contrast alongside tonal range and dominant value",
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
    "voxel_channel": ("Voxel fusion and gap alignment", "PASS: voxel channel"),
    "vse_speed": (
        "Stretched scene strips and fractional source sampling",
        "PASS: distinguish nested scene stretch from endpoint extension",
    ),
    "wardrobe_visibility": ("Measure outfits only on visible frames", "PASS: wardrobe visibility"),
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
