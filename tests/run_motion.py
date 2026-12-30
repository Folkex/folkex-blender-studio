# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Run isolated Blender measurements on generated data. Each case gets its own process."""

import argparse
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CASES = {
    "active_weights": (
        "Measure actual bone influence separately from stored weights",
        "PASS: active weight sum",
    ),
    "bake_contact": ("Check floor contact between visual keys", "PASS: contact during a visual bake"),
    "bendy_export": ("Does a flexible guide survive export?", "PASS: sampled curve skin motion"),
    "component_shift": (
        "An angular offset across a moving pose",
        "PASS: quaternion component and orientation offset",
    ),
    "cut": ("Preserve motion inside extracted actions", "PASS: extracted action boundary handles"),
    "cycle_seam": ("Cycle boundaries and delivery", "PASS: loop range position and one-sided velocity"),
    "edge_contact": (
        "Combine pitch and bank without losing the supporting corner",
        "PASS: combined signed support",
    ),
    "facets": ("Measure contact on a faceted support", "PASS: faceted contact and edge samples"),
    "four_limit": ("Measure a discarded influence in motion", "PASS: four influence reduction"),
    "framing": ("Separate viewpoint from lens framing", "PASS: camera framing and viewpoint"),
    "hold": ("Check the middle of a held pose", "PASS: held keys and changing space"),
    "idle_corrective": (
        "Choose where to take a corrective weight from",
        "PASS: corrective weight source",
    ),
    "join_keys": (
        "Verify the evaluated key after joining meshes",
        "PASS: shape key ownership across joins",
    ),
    "libraries": (
        "Keep a local performance across a library update",
        "PASS: local action over linked point",
    ),
    "nla": ("Which action, which track and which instant", "PASS: strip ownership and time"),
    "ownership": (
        "Retain unused takes and check material ownership",
        "PASS: face slots and retained action users",
    ),
    "paired_link": ("Compare paired endpoints after half a cycle", "PASS: paired linkage and phase"),
    "panel_routes": ("Rig visibility and panel registration", "PASS: isolated visibility controls"),
    "partial_turn": ("Partial Copy Rotation at a half-turn", "PASS: partial rotation continuity"),
    "path_rate": ("Test the path clock separately from keyed distance", "PASS: clock and path factor"),
    "placement": (
        "Measure parent effects on an animation offset",
        "PASS: placement delta in the parent frame",
    ),
    "planted": ("Separate ground contact from loop continuity", "PASS: carrier speed and distal seam"),
    "roll_distance": (
        "Test travel against rotation over each interval",
        "PASS: per-step rolling distance",
    ),
    "roll_parity": ("Transverse axes at a common tip", "PASS: equal tips can conceal different roll"),
    "root_motion": (
        "Check exported root ownership and sampled motion separately",
        "PASS: filtered root topology and baked motion",
    ),
    "route_names": (
        "Detect valid controls routed to the wrong destination",
        "PASS: property routing and instance isolation",
    ),
    "sightline": ("Does the camera see a point inside its frame?", "PASS: sight line and camera model"),
    "spacing": (
        "Evaluate timing separately from distance per frame",
        "PASS: independent timing and spacing",
    ),
    "stack": ("Stack order and step phase", "PASS: order, influence and step alignment"),
    "stance": ("Check a stationary pose under a changing load", "PASS: static marker and weighted load"),
    "strip_edges": ("Check edit boundaries and the overlapping frames", "PASS: strip edges and overlap"),
    "subframe": (
        "Measure a retimed peak at delivery cadence",
        "PASS: fractional peak and integer samples",
    ),
    "support_change": (
        "Separate sole clearance from slipping at a change of support",
        "PASS: switching contact and marker identity",
    ),
    "surface_ray": ("Which side gets the surface hit", "PASS: projection sides and clearance"),
    "target_blend": ("Aim at an intermediate point with a free correction", "PASS: point mix and aim"),
    "transfer": (
        "Compare weight mapping and source motion",
        "PASS: distinct weight mappings and bind space",
    ),
    "turn_cadence": (
        "Count signed turns across two sampling rates",
        "PASS: signed rotation at two sampling rates",
    ),
    "turn_path": (
        "Quaternion path and keyed orientations",
        "PASS: quaternion paths with equal terminal orientations",
    ),
    "two_inputs": ("Sequential rotation influence", "PASS: sequential single-axis rotation weights"),
}


def execute(blender, name, *, details=False, cases=CASES, suite="motion"):
    title, marker = cases[name]
    script = HERE / suite / (name + ".py")
    if not script.is_file():
        raise FileNotFoundError(script)
    command = [
        blender,
        "--background",
        "--factory-startup",
        "--disable-autoexec",
        "--offline-mode",
        "--python-exit-code",
        "1",
        "--python",
        str(script),
    ]
    result = subprocess.run(
        command,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        stdin=subprocess.DEVNULL,
        encoding="utf-8",
        errors="replace",
        timeout=180,
        check=False,
    )
    confirmation = next(
        (
            line
            for line in result.stdout.splitlines()
            if line == marker or line.startswith((marker + " ", marker + ","))
        ),
        None,
    )
    if result.returncode or confirmation is None:
        raise RuntimeError(
            f"{name} failed (exit {result.returncode}, expected {marker!r})\n{result.stdout}"
        )
    if details:
        print(result.stdout.rstrip(), flush=True)
    print(f"{name} | {title}\n  {confirmation}", flush=True)


def main(argv=None, *, cases=CASES, suite="motion", label="motion", description=__doc__):
    parser = argparse.ArgumentParser(description=description)
    parser.add_argument("--blender", default="blender", help="Path to the Blender executable")
    parser.add_argument("--list", action="store_true", help="Show the catalog and exit")
    parser.add_argument(
        "--details", action="store_true", help="Print the complete Blender output for each case"
    )
    parser.add_argument("cases", nargs="*", metavar="CASE", help="Run these names only. Default is all.")
    args = parser.parse_args(argv)
    unknown = sorted(set(args.cases).difference(cases))
    if unknown:
        parser.error("Unknown cases " + ", ".join(unknown) + ". Use --list to see available cases.")
    names = list(dict.fromkeys(args.cases or cases))
    if args.list:
        for name in names:
            print(f"{name:20} {cases[name][0]}")
        return 0
    for name in names:
        try:
            execute(args.blender, name, details=args.details, cases=cases, suite=suite)
        except (OSError, subprocess.TimeoutExpired, RuntimeError) as error:
            print(f"{name} | {error}", file=sys.stderr)
            return 1
    print(f"Passed {len(names)} independent Blender {label} checks.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
