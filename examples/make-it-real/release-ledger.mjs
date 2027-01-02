// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
export const releases=[
  {
    "id": "37",
    "topic": "Mountain pursuit",
    "name": "Alpine terrain",
    "demo": "chase",
    "time": 6,
    "release": "0.37.0",
    "before": "0.36.0",
    "after": "0.37.0",
    "note": "Shape ridged terrain and river banks around a protected chase route.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "2cbcdfcf8284",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 25,
        "frames": 2859
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 13,
        "frames": 2829
      }
    ]
  },
  {
    "id": "38",
    "topic": "Mountain pursuit",
    "name": "Wind in the pines",
    "demo": "chase",
    "time": 10,
    "release": "0.38.0",
    "before": "0.37.0",
    "after": "0.38.0",
    "note": "Build instanced crowns with irregular branch sprays, wind and distance-based detail for the pursuit valley.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "af111772428b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3728
      },
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3647
      }
    ]
  },
  {
    "id": "39",
    "topic": "Ice Run",
    "name": "Blender vehicle details",
    "demo": "rally",
    "time": 6,
    "release": "0.39.0",
    "before": "0.38.0",
    "after": "0.39.0",
    "note": "Fit Blender-authored nozzle rings, hinges, lamp guards, slats and exhaust trim to the original jet and coupe.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "51c5940a717c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 9.9,
        "overBudget": 12,
        "frames": 4318
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.9,
        "overBudget": 15,
        "frames": 4290
      }
    ]
  },
  {
    "id": "40",
    "topic": "Mountain pursuit",
    "name": "Weathered vehicle finishes",
    "demo": "chase",
    "time": 4,
    "release": "0.40.0",
    "before": "0.39.0",
    "after": "0.40.0",
    "note": "Layer scored metal, varied surface roughness and road residue over the named finishes of both vehicles.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "677806db9d87",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3360
      },
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 1,
        "frames": 3482
      }
    ]
  },
  {
    "id": "41",
    "topic": "Mountain pursuit",
    "name": "Valley lighting",
    "demo": "chase",
    "time": 7,
    "release": "0.41.0",
    "before": "0.40.0",
    "after": "0.41.0",
    "note": "Follow the jet with a shadow volume and light vehicle surfaces from a high dynamic range sky and ground probe.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "77534ddd53dc",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 10,
        "frames": 2864
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.2,
        "overBudget": 2,
        "frames": 2589
      }
    ]
  },
  {
    "id": "42",
    "topic": "Mountain pursuit",
    "name": "Atmospheric perspective",
    "demo": "chase",
    "time": 10,
    "release": "0.42.0",
    "before": "0.41.0",
    "after": "0.42.0",
    "note": "Reconstruct visible distances from depth and vary scattering with elevation and the angle to the sun.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "832af17ac753",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.8,
        "overBudget": 176,
        "frames": 1447
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.8,
        "overBudget": 181,
        "frames": 1448
      }
    ]
  },
  {
    "id": "43",
    "topic": "Mountain pursuit",
    "name": "Low valley clouds",
    "demo": "chase",
    "time": 6,
    "release": "0.43.0",
    "before": "0.42.0",
    "after": "0.43.0",
    "note": "Fly through drifting, sunlit cloud banks with depth-limited integration and a selectable weather budget.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "f7fbb4efc4cb",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 36,
        "frames": 2179
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.9,
        "overBudget": 217,
        "frames": 1458
      }
    ]
  },
  {
    "id": "44",
    "topic": "Port flight",
    "name": "Coastal swell",
    "demo": "coast",
    "time": 6,
    "release": "0.44.0",
    "before": "0.43.0",
    "after": "0.44.0",
    "note": "Displace the water surface with directional waves and blend slope, foam and angle-dependent reflections in the port flight.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "8d15b9e1bc8e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 27,
        "frames": 2683
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 30,
        "frames": 2677
      }
    ]
  },
  {
    "id": "45",
    "topic": "Ice Run",
    "name": "Fresh snow tracks",
    "demo": "rally",
    "time": 5,
    "release": "0.45.0",
    "before": "0.44.0",
    "after": "0.45.0",
    "note": "Press four wheel paths into the road from live controls or recorded poses and vary the compacted snow with slip.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "3d920f5e681c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 3483
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 14,
        "frames": 3402
      }
    ]
  },
  {
    "id": "46",
    "topic": "Mountain pursuit",
    "name": "Wingtip vapour",
    "demo": "chase",
    "time": 4,
    "release": "0.46.0",
    "before": "0.45.0",
    "after": "0.46.0",
    "note": "Trace the leading aircraft with wind-drifted GPU particles emitted from both wing tips along its recorded path.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "c60fcf91cbb7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.1,
        "p95Ms": 33.3,
        "overBudget": 188,
        "frames": 1357
      },
      {
        "medianMs": 13.3,
        "p95Ms": 40,
        "overBudget": 293,
        "frames": 1154
      }
    ]
  },
  {
    "id": "47",
    "topic": "Mountain pursuit",
    "name": "Moving aircraft exposure",
    "demo": "chase",
    "time": 7,
    "release": "0.47.0",
    "before": "0.46.0",
    "after": "0.47.0",
    "note": "Reproject the lead aircraft from its own earlier transform and include steering and bank in the shutter interval.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "c53d6ed36339",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 27,
        "frames": 1979
      },
      {
        "medianMs": 10,
        "p95Ms": 13.5,
        "overBudget": 48,
        "frames": 1872
      }
    ]
  },
  {
    "id": "48",
    "topic": "Port flight",
    "name": "Port traffic and skyline",
    "demo": "coast",
    "time": 9,
    "release": "0.48.0",
    "before": "0.47.0",
    "after": "0.48.0",
    "note": "Add moving traffic and launches, planted promenades, piers and varied rooflines to the port flight.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "fea86283f473",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 4,
        "frames": 3381
      },
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 6,
        "frames": 3395
      }
    ]
  },
  {
    "id": "49",
    "topic": "Mountain pursuit",
    "name": "Filmic highlights",
    "demo": "chase",
    "time": 12,
    "release": "0.49.0",
    "before": "0.48.0",
    "after": "0.49.0",
    "note": "Keep the chase in linear half-float color through motion and weather, then roll off highlights, soften hard edges and add selective bloom.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "84de31401c7d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 34,
        "frames": 1920
      },
      {
        "medianMs": 10.2,
        "p95Ms": 16.7,
        "overBudget": 97,
        "frames": 1718
      }
    ]
  },
  {
    "id": "50",
    "topic": "Mountain pursuit",
    "name": "Adaptive scene controls",
    "demo": "chase",
    "time": 6,
    "release": "0.50.0",
    "before": "0.49.0",
    "after": "0.50.0",
    "note": "Coordinate live effect budgets, scene inspection and reversible playback across the pursuit, ice run and port flight.",
    "tip": "Drag to compare successive releases. Open the latest demo to try the controls.",
    "base": "91338dc6b3be",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 130,
        "frames": 1553
      },
      {
        "medianMs": 13.3,
        "p95Ms": 17.1,
        "overBudget": 186,
        "frames": 1474
      }
    ]
  },
  {
    "id": "51",
    "topic": "Mountain pursuit",
    "name": "Terrain distance bands",
    "demo": "chase",
    "time": 6,
    "release": "0.51.0",
    "before": "0.50.0",
    "after": "0.51.0",
    "note": "Keep continuous riverbank seams while thinning distant terrain and skipping the valley behind the camera.",
    "tip": "Compare the distant ridge above the lead jet. The near banks retain their original samples. Check the draw table for the reduction in submitted geometry.",
    "base": "fa41777b93cc",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3489
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3142
      }
    ]
  },
  {
    "id": "52",
    "topic": "Mountain pursuit",
    "name": "Jointed valley cliffs",
    "demo": "chase",
    "time": 1.5,
    "release": "0.52.0",
    "before": "0.51.0",
    "after": "0.52.0",
    "note": "Lift broken rock walls above the river with exposed ledges, recessed joints and a stepped shoulder.",
    "tip": "Check the upper right cliff. On the full source meshes along the replay, area steeper than 75 degrees between elevations 0 and 120 m rose from 1.14% to 42.32% by triangle area. These figures describe the study geometry, not a universal terrain target.",
    "base": "7b640e87dd89",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3596
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 8,
        "frames": 2781
      }
    ]
  },
  {
    "id": "53",
    "topic": "Mountain pursuit",
    "name": "Triplanar mineral relief",
    "demo": "chase",
    "time": 14,
    "release": "0.53.0",
    "before": "0.52.0",
    "after": "0.53.0",
    "note": "Blend two scales of packed mineral relief across the three world axes for slope detail, veins and spatially varying roughness.",
    "tip": "Check the shaded wall on the left for dark seams and rough highlights. The surface pass leaves the cliff profile and draw count intact.",
    "base": "86ac5a3b0e7f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.4,
        "overBudget": 4,
        "frames": 2877
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.4,
        "overBudget": 15,
        "frames": 2397
      }
    ]
  },
  {
    "id": "54",
    "topic": "Mountain pursuit",
    "name": "Riverbank boulders and scree",
    "demo": "chase",
    "time": 16.7,
    "release": "0.54.0",
    "before": "0.53.0",
    "after": "0.54.0",
    "note": "Anchor grouped stones, fractured blocks and smaller debris to the high resolution riverbanks.",
    "tip": "Look at the outcrops below the right pine stand and the exposed left wall. Instancing groups separate small fragments from blocks. Steep attachments remain exposed and distant terrain simplification can shift the contact point.",
    "base": "5d72fc53886e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3320
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.2,
        "overBudget": 4,
        "frames": 2880
      }
    ]
  },
  {
    "id": "55",
    "topic": "Mountain pursuit",
    "name": "Wet stone and alpine deposits",
    "demo": "chase",
    "time": 16.7,
    "release": "0.55.0",
    "before": "0.54.0",
    "after": "0.55.0",
    "note": "Carry a wet line from the channel onto the boulders and vary moss, erosion marks and snow across cliff shelves.",
    "tip": "Compare the darker foreground stones and green benches. The wetness assumes a river at zero elevation. Snow gathers on high upward faces, with visibility dependent on weather and camera elevation.",
    "base": "ccbd59ebfc9d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.4,
        "p95Ms": 16.8,
        "overBudget": 271,
        "frames": 1415
      },
      {
        "medianMs": 16.6,
        "p95Ms": 20,
        "overBudget": 514,
        "frames": 1266
      }
    ]
  },
  {
    "id": "56",
    "topic": "Ice Run",
    "name": "Surface planting",
    "demo": "rally",
    "time": 5,
    "release": "0.56.0",
    "before": "0.55.0",
    "after": "0.56.0",
    "note": "Redistribute stands along the bends and anchor each trunk and crown to the actual triangulated snow bank.",
    "tip": "Follow the row of trees on the right. `node examples/make-it-real/verify-roots.mjs` raycasts the centre and twelve rim samples per trunk. Bases with a gap exceeding 10 cm at every sample fell from 172 to zero across 1,760 trees. The count includes off-camera trees.",
    "base": "1ba4a1a130f5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 3,
        "frames": 3422
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 8,
        "frames": 3201
      }
    ]
  },
  {
    "id": "57",
    "topic": "Ice Run",
    "name": "Alpine conifer varieties",
    "demo": "rally",
    "time": 5,
    "release": "0.57.0",
    "before": "0.56.0",
    "after": "0.57.0",
    "note": "Grow three evergreen habits in juvenile and adult forms with separate stem profiles, drooping fans and sparse distant crowns.",
    "tip": "Compare the crown widths, lower branch spacing and snow gaps above the left markers. Faceted sprays remain visible up close. The distant representation is intentionally sparse.",
    "base": "3eedf5087193",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4852
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 4572
      }
    ]
  },
  {
    "id": "58",
    "topic": "Mountain pursuit",
    "name": "Riparian shrubs and grasses",
    "demo": "chase",
    "time": 3,
    "release": "0.58.0",
    "before": "0.57.0",
    "after": "0.58.0",
    "note": "Grow patchy grasses and broad shrubs between trees on the lower valley banks.",
    "tip": "Inspect the low green clumps along the left waterline. An earlier 23-blade design took p95 from 16.6 to 16.9 ms with 428,076 extra submitted triangles at 16.7 s. The published pass uses twelve broader blades, a shorter range and local shadows. Timings span the same route.",
    "base": "b8dff9ed76be",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10.1,
        "p95Ms": 16.5,
        "overBudget": 56,
        "frames": 1729
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.8,
        "overBudget": 222,
        "frames": 1561
      }
    ]
  },
  {
    "id": "59",
    "topic": "Ice Run",
    "name": "Snow-laden branches",
    "demo": "rally",
    "time": 5,
    "release": "0.59.0",
    "before": "0.58.0",
    "after": "0.59.0",
    "note": "Weight individual tree fans with patchy snow, bend their tips in passing gusts and add backlit edges.",
    "tip": "Look for broken snow patches on the near trees. Branches bend about the planted base, with the same gust phase in the shadow pass. The light transmission is an approximate rim response.",
    "base": "57bdb946998c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4882
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 10,
        "frames": 4294
      }
    ]
  },
  {
    "id": "60",
    "topic": "Ice Run",
    "name": "Continuous tree transitions",
    "demo": "rally",
    "time": 8,
    "release": "0.60.0",
    "before": "0.59.0",
    "after": "0.60.0",
    "note": "Blend conifer detail per tree across a 26 m interval and dissolve the outermost stands over 48 m.",
    "tip": "Follow the trees beside the next bend. Complementary screen samples share the near and distant meshes instead of switching an entire stand at once. The shadow pass receives the same distance thresholds.",
    "base": "33b592d2762c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 5247
      },
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 5023
      }
    ]
  },
  {
    "id": "61",
    "topic": "Port flight",
    "name": "Waterfront districts",
    "demo": "coast",
    "time": 6,
    "release": "0.61.0",
    "before": "0.60.0",
    "after": "0.61.0",
    "note": "Lay out an old port, a business centre and a marina along the two banks, leaving eleven sites for small public squares.",
    "tip": "Follow the stepped height profile towards the sea. The city now has 169 occupied parcels and 11 public spaces. Check the left plaza while crossing the bridge.",
    "base": "1747c398d094",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4265
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 4,
        "frames": 4267
      }
    ]
  },
  {
    "id": "62",
    "topic": "Port flight",
    "name": "Five architectural profiles",
    "demo": "coast",
    "time": 5,
    "release": "0.62.0",
    "before": "0.61.0",
    "after": "0.62.0",
    "note": "Give each block its own combination of occupied podiums, cylindrical balconies, stepped roofs, linked twin wings and tapered towers.",
    "tip": "Watch the tapered side on the left and staggered waterfront facades on the right. Profiles reuse instanced cylinders, prisms and box sections. Balconies project past their supporting walls.",
    "base": "1a7051dcf07c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 4233
      },
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 3799
      }
    ]
  },
  {
    "id": "63",
    "topic": "Port flight",
    "name": "Parallax rooms and glazing",
    "demo": "coast",
    "time": 6,
    "release": "0.63.0",
    "before": "0.62.0",
    "after": "0.63.0",
    "note": "Place view-dependent interiors behind window grids with blinds, warm and cool lighting, frames and angle-dependent sky highlights.",
    "tip": "Watch how the interiors recede behind the mullions near both edges. A directional sky approximation supplies glass highlights. Interiors are visual only and do not contain navigable rooms or reflected neighbouring geometry.",
    "base": "8a69dfde9a1c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3865
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 3213
      }
    ]
  },
  {
    "id": "64",
    "topic": "Port flight",
    "name": "Bridge spans and promenades",
    "demo": "coast",
    "time": 6.5,
    "release": "0.64.0",
    "before": "0.63.0",
    "after": "0.64.0",
    "note": "Connect the bridge towers with stays, hangers and deck markings, then add planted walks, railings, shelters and lit shop fronts.",
    "tip": "Compare the bridge supports, lower windows and planted edge below the buildings. Small street features are static decoration. The channel, traffic timing and flight route are preserved.",
    "base": "794513895157",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4448
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4580
      }
    ]
  },
  {
    "id": "65",
    "topic": "Mountain pursuit",
    "name": "Valley clarity and environment gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.65.0",
    "before": "0.64.0",
    "after": "0.65.0",
    "note": "Reveal near cliffs and river plants through lighter mist, tune sunlight and cap chase streaks at ten pixels. Batch the two aircraft by material and refresh all three routes in the gallery.",
    "tip": "Look through the mist at the lead aircraft and both banks. Rigid batching retains material groups and vehicle transforms, with exhaust rendered separately. Low detail also omits small river plants, parallax rooms and the detailed promenade.",
    "base": "6b207cab9d15",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3314
      },
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3452
      }
    ]
  },
  {
    "id": "66",
    "topic": "Mountain pursuit",
    "name": "Scanned stone at metre scale",
    "demo": "chase",
    "time": 0.4,
    "release": "0.66.0",
    "before": "0.65.0",
    "after": "0.66.0",
    "note": "Project calibrated colour, relief, occlusion, roughness and height onto the pursuit cliffs. Keep surface maps fixed to the terrain as the aircraft banks.",
    "tip": "Inspect the right wall. The example uses [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers under [CC0](https://polyhaven.com/license), 2.7 m per repeat. Height darkens recesses. Mip filtering averages very small details at flight distance. Regular repeats are visible on the near bank. Keep this view as a stress test for tile blending.",
    "base": "88299ec0b782",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 8,
        "frames": 2807
      },
      {
        "medianMs": 6.8,
        "p95Ms": 10.1,
        "overBudget": 5,
        "frames": 2432
      }
    ]
  },
  {
    "id": "67",
    "topic": "Mountain pursuit",
    "name": "Fractured valley ridges",
    "demo": "chase",
    "time": 0.4,
    "release": "0.67.0",
    "before": "0.66.0",
    "after": "0.67.0",
    "note": "Grow broken rock ribs from steep terrain samples. Vary bedding angles, ledges and exposed end faces along both banks.",
    "tip": "Look at the outline of the right cliff and the recessed transitions in side light. These fins are render geometry, with the original route and contact rules intact.",
    "base": "98b3542fd44a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 3,
        "frames": 2619
      },
      {
        "medianMs": 9.9,
        "p95Ms": 10.1,
        "overBudget": 5,
        "frames": 2330
      }
    ]
  },
  {
    "id": "68",
    "topic": "Mountain pursuit",
    "name": "Cross-grain mineral layers",
    "demo": "chase",
    "time": 0.4,
    "release": "0.68.0",
    "before": "0.67.0",
    "after": "0.68.0",
    "note": "Break up repeating rock with continuous deformation and two broader cross-grain deposits. Carry relief and roughness through the same blend.",
    "tip": "Compare the regular pattern near the right riverbank with clustered fissures on the same wall. Macro layers are an approximation and rely on the scanned stone switch.",
    "base": "5b7ee30135c5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 10.1,
        "overBudget": 4,
        "frames": 2436
      },
      {
        "medianMs": 9.9,
        "p95Ms": 10.1,
        "overBudget": 9,
        "frames": 2339
      }
    ]
  },
  {
    "id": "69",
    "topic": "Mountain pursuit",
    "name": "Broken stone and snow caps",
    "demo": "chase",
    "time": 5.15,
    "release": "0.69.0",
    "before": "0.68.0",
    "after": "0.69.0",
    "note": "Replace the closest rounded debris with layered, angular boulders and carry the same rock shaping to the snow course.",
    "tip": "Inspect the angular blocks at the water on the right. The winter variant uses raised faces in the stone coordinates. Distant pursuit batches retain their light meshes.",
    "base": "2162ce4ad56f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.5,
        "p95Ms": 10.1,
        "overBudget": 3,
        "frames": 2397
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.3,
        "overBudget": 21,
        "frames": 2222
      }
    ]
  },
  {
    "id": "70",
    "topic": "Mountain pursuit",
    "name": "Enamel, glazing and exposed alloy",
    "demo": "chase",
    "time": 6,
    "release": "0.70.0",
    "before": "0.69.0",
    "after": "0.70.0",
    "note": "Separate the moving reflections of canopy glass, heated alloy and worn enamel. Accumulate coarse frost on low painted panels of the winter car.",
    "tip": "Follow changes in the wing panels, canopy and trim during the turn. Additional sky highlights use an analytic horizon. Frost is a position mask, without retained driving history.",
    "base": "3472fbefa32e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.8,
        "p95Ms": 10.1,
        "overBudget": 6,
        "frames": 2360
      },
      {
        "medianMs": 9.9,
        "p95Ms": 10.2,
        "overBudget": 20,
        "frames": 2236
      }
    ]
  },
  {
    "id": "71",
    "topic": "Ice Run",
    "name": "Granular snow and compacted ruts",
    "demo": "rally",
    "time": 5,
    "release": "0.71.0",
    "before": "0.70.0",
    "after": "0.71.0",
    "note": "Resolve irregular packed grooves, granular shoulders and chipped tread beneath each wheel. Soften the crystal detail with distance.",
    "tip": "Follow the darker grooves ahead of the car and compare the loose edges in the rear. The snow relief is optical. The original tyre history still drives the fresh dents.",
    "base": "c1bfdac0d1a7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 11,
        "frames": 3477
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.3,
        "overBudget": 34,
        "frames": 2969
      }
    ]
  },
  {
    "id": "72",
    "topic": "Mountain pursuit",
    "name": "Blender branch library",
    "demo": "chase",
    "time": 4.9,
    "release": "0.72.0",
    "before": "0.71.0",
    "after": "0.72.0",
    "note": "Give nearby pursuit trees open tiers of branches, marked bark and varied sprays from a four-tree Blender kit.",
    "tip": "Look at the gaps between sprays beside the river. The near library uses folded needle groups. Distant stands keep the simpler canopy. The fourth tree is for broadleaf streets.",
    "base": "901a219edf86",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.9,
        "overBudget": 3,
        "frames": 3334
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 9,
        "frames": 3072
      }
    ]
  },
  {
    "id": "73",
    "topic": "Mountain pursuit",
    "name": "Slope and moisture stands",
    "demo": "chase",
    "time": 4.9,
    "release": "0.73.0",
    "before": "0.72.0",
    "after": "0.73.0",
    "note": "Break up repetitive belts of evergreens with gaps on exposed rock and taller, greener stands by the water.",
    "tip": "Compare the right bank and the canopy line on both sides. This uses a river-relative height and patch mask as a moisture estimate. It keeps the original root positions and compacts each batch once.",
    "base": "61d3bcd1b8e4",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 8,
        "frames": 2982
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 6,
        "frames": 2863
      }
    ]
  },
  {
    "id": "74",
    "topic": "Ice Run",
    "name": "Frosted branches and winter light",
    "demo": "rally",
    "time": 8.1,
    "release": "0.74.0",
    "before": "0.73.0",
    "after": "0.74.0",
    "note": "Fit the Blender tree set to the rally, bend loaded tips in wind and let light filter through exposed foliage.",
    "tip": "Compare the sunlit tops and gaps between dark tips approaching the bend. The light through needles uses a directional approximation. Ultra retains distant sprays in the fade band instead of drawing the whole route at full detail.",
    "base": "12d4382c030f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 12,
        "frames": 3396
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 24,
        "frames": 2859
      }
    ]
  },
  {
    "id": "75",
    "topic": "Port flight",
    "name": "District facade materials",
    "demo": "coast",
    "time": 6.5,
    "release": "0.75.0",
    "before": "0.74.0",
    "after": "0.75.0",
    "note": "Separate fired brick, mineral render, metal rain screens and light tiles by urban zone. Filter mortar and panel seams at distance.",
    "tip": "Watch the density of glass and width of masonry at the sides of the frame. The materials are generated in the shader. Round sections use local tangents, with reduced seam accuracy on bends.",
    "base": "cce97e8942c3",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 4,
        "frames": 2625
      },
      {
        "medianMs": 6.8,
        "p95Ms": 10.2,
        "overBudget": 9,
        "frames": 2385
      }
    ]
  },
  {
    "id": "76",
    "topic": "Port flight",
    "name": "Window surrounds and roof plant",
    "demo": "coast",
    "time": 5.8,
    "release": "0.76.0",
    "before": "0.75.0",
    "after": "0.76.0",
    "note": "Give the front rows projecting mullions, sills, balcony rails, dark soffits and rooftop service equipment.",
    "tip": "Check the shadow line below the balcony slabs and the side profile as the aircraft passes. New relief covers the nearest two rows of box sections. Curved façades keep their projecting rims.",
    "base": "9f3a1b87e77d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 14,
        "frames": 2545
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 47,
        "frames": 2090
      }
    ]
  },
  {
    "id": "77",
    "topic": "Port flight",
    "name": "Reflected banks and room blinds",
    "demo": "coast",
    "time": 6.5,
    "release": "0.77.0",
    "before": "0.76.0",
    "after": "0.77.0",
    "note": "Trace the first two opposite rows in a compact height atlas, fade back to the sky above the skyline and vary the slatted blinds by room.",
    "tip": "Follow the darker building shapes on the glass at a grazing angle. The two-row atlas captures heights, tints and setbacks. It omits moving traffic, detailed silhouettes and multiple reflections.",
    "base": "a4ca021629e5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 42,
        "frames": 2212
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 32,
        "frames": 2110
      }
    ]
  },
  {
    "id": "78",
    "topic": "Port flight",
    "name": "Quay trees and bridge decks",
    "demo": "coast",
    "time": 6.5,
    "release": "0.78.0",
    "before": "0.77.0",
    "after": "0.78.0",
    "note": "Integrate alder meshes, tree grates, zebra crossings, asphalt wear, deck beams and safety rails with the existing street and bridge plan.",
    "tip": "Compare the deck surface, span edges and trees along the walk. The fine street details are easier to see during the approach. The crossings and wear are visual only.",
    "base": "5c65d41fcbfd",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.8,
        "p95Ms": 10.2,
        "overBudget": 19,
        "frames": 2334
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.3,
        "overBudget": 30,
        "frames": 2238
      }
    ]
  },
  {
    "id": "79",
    "topic": "Mountain pursuit",
    "name": "Depth separation and steady sunlight",
    "demo": "chase",
    "time": 6,
    "release": "0.79.0",
    "before": "0.78.0",
    "after": "0.79.0",
    "note": "Open the river sightline, keep cooler scattering in distant valleys and stabilize the sun shadow against lateral motion.",
    "tip": "Compare the rock and branches on both banks with the background ridges. Shadow snapping reduces movement in the light plane. It cannot remove every alias at the moving edge of the shadow camera.",
    "base": "ece8d5fc94e4",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 6,
        "frames": 3549
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 2,
        "frames": 3298
      }
    ]
  },
  {
    "id": "80",
    "topic": "Port flight",
    "name": "Harbour sunlight and route budgets",
    "demo": "coast",
    "time": 5,
    "release": "0.80.0",
    "before": "0.79.0",
    "after": "0.80.0",
    "note": "Anchor the afternoon sun to the coast, reuse one shadow across the two views, batch rigid aircraft parts and limit expensive rock and tree geometry by range.",
    "tip": "Watch the lit and shaded sides of each block and the bridge. Low and Medium retain directional lighting without local port shadows while scaling is enabled. Timings include rigid batching and all enabled layers.",
    "base": "bb9c96f46d99",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 3724
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 7,
        "frames": 4150
      }
    ]
  },
  {
    "id": "81",
    "topic": "Mountain pursuit",
    "name": "Metric stone across both banks",
    "demo": "chase",
    "time": 6,
    "release": "0.81.0",
    "before": "0.80.0",
    "after": "0.81.0",
    "note": "Fallen blocks share the cliff scan, mineral scale and surface relief. Moisture keeps the shore darker and smoother.",
    "tip": "Follow broken rock at the river edge. The meshes and mist are unchanged. The three 1K plates already loaded in 0.80 occupy about 16 MiB including mipmaps.",
    "base": "83652155b054",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 14,
        "frames": 3015
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 2,
        "frames": 3120
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3286,
          "systemBusy": 37.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 14,
          "frames": 3015,
          "systemBusy": 47.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 2919,
          "systemBusy": 68.8
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 33,
          "frames": 3222,
          "systemBusy": 42.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3120,
          "systemBusy": 41.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2889,
          "systemBusy": 49.4
        }
      ]
    ],
    "render": [
      {
        "draws": 178,
        "triangles": 1196398,
        "estimatedImmutable2DMiB": 16.77
      },
      {
        "draws": 178,
        "triangles": 1196398,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true
      },
      {
        "from": 13,
        "exact": true
      },
      {
        "from": 16.7,
        "exact": true
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1069
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 941
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 551
      }
    ]
  },
  {
    "id": "82",
    "topic": "Mountain pursuit",
    "name": "Continuous cliff beds and notched crests",
    "demo": "chase",
    "time": 0.4,
    "release": "0.82.0",
    "before": "0.81.0",
    "after": "0.82.0",
    "note": "Regional bedding cuts shelves, rifts and uneven crests directly into the pursuit cliffs.",
    "tip": "Compare the upper profile and alternating recesses. The first 21 m and plantable faces below 120 m retain their source vertices.",
    "base": "aba28be4f4c7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.7,
        "p95Ms": 12.5,
        "overBudget": 11,
        "frames": 2326
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 14,
        "frames": 2733
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 3472,
          "systemBusy": 49.3
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 60,
          "frames": 2164,
          "systemBusy": 98.8
        },
        {
          "medianMs": 9.7,
          "p95Ms": 12.5,
          "overBudget": 11,
          "frames": 2326,
          "systemBusy": 97.2
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 2,
          "frames": 3308,
          "systemBusy": 61.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 14,
          "frames": 2733,
          "systemBusy": 80
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13,
          "overBudget": 31,
          "frames": 2367,
          "systemBusy": 94.7
        }
      ]
    ],
    "render": [
      {
        "draws": 188,
        "triangles": 1491102,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 188,
        "triangles": 1491102,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true
      },
      {
        "from": 13,
        "exact": false
      },
      {
        "from": 16.7,
        "exact": false
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 965
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 954
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 577
      }
    ]
  },
  {
    "id": "83",
    "topic": "Mountain pursuit",
    "name": "Jointed slabs and river sediment",
    "demo": "chase",
    "time": 4.9,
    "release": "0.83.0",
    "before": "0.82.0",
    "after": "0.83.0",
    "note": "Bank debris follows regional bedding. Low fine stones, buried slabs and blocks share a wet line with the cliff.",
    "tip": "Look for flattened stones below upright blocks and glints close to the river. The support audit measures pivots on source triangles. It does not prove contact for every exposed edge.",
    "base": "ae65e8ce7500",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 2960
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 5,
        "frames": 2959
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3450,
          "systemBusy": 49.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2960,
          "systemBusy": 54.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2979,
          "systemBusy": 44
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3155,
          "systemBusy": 63.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2959,
          "systemBusy": 70.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2965,
          "systemBusy": 45.6
        }
      ]
    ],
    "render": [
      {
        "draws": 184,
        "triangles": 1403548,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 256,
        "triangles": 1390528,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1102
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 915
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 555
      }
    ]
  },
  {
    "id": "84",
    "topic": "Port flight",
    "name": "Coastal rock and winter caps",
    "demo": "coast",
    "time": 0.6,
    "release": "0.84.0",
    "before": "0.83.0",
    "after": "0.84.0",
    "note": "The coastal inlet gains eroded ledges and tide staining. The rally reuses the measured stone where foreground caps leave rock exposed.",
    "tip": "Check the inlet at 0.6 and 1.5 s and the rally at 5 and 8.1 s. Each additional route carries three 1K maps, about 16 MiB with mipmaps.",
    "base": "6a1879542574",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.5,
        "p95Ms": 6.9,
        "overBudget": 13,
        "frames": 3764
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 2,
        "frames": 4259
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4917,
          "systemBusy": 55.9
        },
        {
          "medianMs": 6.5,
          "p95Ms": 6.9,
          "overBudget": 13,
          "frames": 3764,
          "systemBusy": 65.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 10,
          "frames": 3182,
          "systemBusy": 91.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4573,
          "systemBusy": 51.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4259,
          "systemBusy": 50.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 7,
          "overBudget": 0,
          "frames": 3427,
          "systemBusy": 85.9
        }
      ]
    ],
    "render": [
      {
        "draws": 185,
        "triangles": 701478,
        "estimatedImmutable2DMiB": 5.58
      },
      {
        "draws": 185,
        "triangles": 701478,
        "estimatedImmutable2DMiB": 17.91
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1172
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 762
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 685
      },
      {
        "level": "ultra",
        "p95Ms": 9.7,
        "frames": 664
      }
    ]
  },
  {
    "id": "85",
    "topic": "Ice Run",
    "name": "Fitted airframe and rally finishes",
    "demo": "rally",
    "time": 8.1,
    "release": "0.85.0",
    "before": "0.84.0",
    "after": "0.85.0",
    "note": "Wing panels follow the swept planform. Engine rings gain heat tint, the canopy catches a narrower rim and winter deposits collect behind the wheels.",
    "tip": "Compare the upper glass and low rear corners. Scratches stay in vehicle space through both banks. These are fitted model masks and an analytic sky response.",
    "base": "4c20b3ac32ed",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 17,
        "frames": 3249
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 20,
        "frames": 3211
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 17,
          "frames": 3249,
          "systemBusy": 97.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 3078,
          "systemBusy": 98.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 28,
          "frames": 3060,
          "systemBusy": 99.8
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 20,
          "frames": 3211,
          "systemBusy": 97.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 3069,
          "systemBusy": 98.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 19,
          "frames": 2969,
          "systemBusy": 98.9
        }
      ]
    ],
    "render": [
      {
        "draws": 305,
        "triangles": 2656460,
        "estimatedImmutable2DMiB": 18.19
      },
      {
        "draws": 305,
        "triangles": 2656460,
        "estimatedImmutable2DMiB": 18.19
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1032
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 718
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 486
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 487
      }
    ]
  },
  {
    "id": "86",
    "topic": "Mountain pursuit",
    "name": "Mixed ages in the mountain forest",
    "demo": "chase",
    "time": 4.9,
    "release": "0.86.0",
    "before": "0.85.0",
    "after": "0.86.0",
    "note": "Four additional original Blender crowns introduce saplings, missing branches, old bark and wind-shaped trees. Seven conifer variants mix inside each 55 m group.",
    "tip": "Look above the turn for young and broken crowns interleaved within individual stands. Detailed forms remain near the camera. The route audit found 2,933 planted conifers and a maximum root-height error of 0 m. Counts by kit index were 648, 826, 555, 0, 159, 289, 173, 283. Triangles per crown were 728, 728, 728, 628, 688, 608, 708, 558. The packed module is 193,700 bytes. Blender 5.3 reopened the local editable file with no external library or image links.",
    "base": "62295ff1c427",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 4,
        "frames": 2589
      },
      {
        "medianMs": 6.8,
        "p95Ms": 10.3,
        "overBudget": 1,
        "frames": 2396
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 12.5,
          "overBudget": 1,
          "frames": 2301,
          "systemBusy": 97.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2697,
          "systemBusy": 72.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 4,
          "frames": 2589,
          "systemBusy": 78.5
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 3,
          "frames": 2046,
          "systemBusy": 96
        },
        {
          "medianMs": 6.8,
          "p95Ms": 10.3,
          "overBudget": 1,
          "frames": 2396,
          "systemBusy": 85
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2526,
          "systemBusy": 73
        }
      ]
    ],
    "render": [
      {
        "draws": 256,
        "triangles": 1390528,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 307,
        "triangles": 1343976,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 915
      },
      {
        "level": "medium",
        "p95Ms": 6.9,
        "frames": 663
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 485
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 477
      }
    ]
  },
  {
    "id": "87",
    "topic": "Mountain pursuit",
    "name": "Sheltered brush and tidal grass",
    "demo": "chase",
    "time": 6,
    "release": "0.87.0",
    "before": "0.86.0",
    "after": "0.87.0",
    "note": "Mixed shore communities replace uniformly spaced sprays. Shelter, elevation, surface slope and proximity to water control patch size and species.",
    "tip": "Inspect the open bend, damp pockets and upper rock. The inlet uses a different seed, larger patches and lower density at equivalent exposure. Counts cover generated terrain, including areas outside the frame.",
    "base": "feedfd33ec73",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 2480
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 2592
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2998,
          "systemBusy": 61.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2480,
          "systemBusy": 76.5
        },
        {
          "medianMs": 9.7,
          "p95Ms": 10.1,
          "overBudget": 7,
          "frames": 2367,
          "systemBusy": 78.4
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2735,
          "systemBusy": 61.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2592,
          "systemBusy": 71.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 2518,
          "systemBusy": 67.3
        }
      ]
    ],
    "render": [
      {
        "draws": 292,
        "triangles": 1192692,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 290,
        "triangles": 1210788,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 978
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 793
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 504
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 475
      }
    ]
  },
  {
    "id": "88",
    "topic": "Ice Run",
    "name": "Windward snow and a shorter shutter",
    "demo": "rally",
    "time": 8.1,
    "release": "0.88.0",
    "before": "0.87.0",
    "after": "0.88.0",
    "note": "Tree detail follows apparent size. Wind and snow load share the shadow deformation, the ice thins near its edges and the road blur respects depth.",
    "tip": "Compare the roadside at 5, 8.1 and 12 s. The old radial pass could smear edges by more than 24 pixels. The revised pass caps travel at nine pixels. Dithered branches can still shimmer in motion.",
    "base": "baeddffb69e2",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.5,
        "p95Ms": 10,
        "overBudget": 16,
        "frames": 3614
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 19,
        "frames": 3398
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4735,
          "systemBusy": 70.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 28,
          "frames": 2916,
          "systemBusy": 95.9
        },
        {
          "medianMs": 6.5,
          "p95Ms": 10,
          "overBudget": 16,
          "frames": 3614,
          "systemBusy": 81.9
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.9,
          "overBudget": 1,
          "frames": 4147,
          "systemBusy": 75.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 19,
          "frames": 3397,
          "systemBusy": 85.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 19,
          "frames": 3398,
          "systemBusy": 82.6
        }
      ]
    ],
    "render": [
      {
        "draws": 305,
        "triangles": 2656460,
        "estimatedImmutable2DMiB": 18.19
      },
      {
        "draws": 305,
        "triangles": 2917740,
        "estimatedImmutable2DMiB": 18.19
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1026
      },
      {
        "level": "medium",
        "p95Ms": 9.8,
        "frames": 802
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 600
      },
      {
        "level": "ultra",
        "p95Ms": 16.4,
        "frames": 503
      }
    ]
  },
  {
    "id": "89",
    "topic": "Port flight",
    "name": "Window bays by actual wall span",
    "demo": "coast",
    "time": 6.5,
    "release": "0.89.0",
    "before": "0.88.0",
    "after": "0.89.0",
    "note": "Every rectangular wall now uses its own span for the room grid and vertical frames. Curved facades follow the length of each polygon edge.",
    "tip": "Check the narrow wings. Wide entrance openings are separate from the repeated upper window grid. On the 77 rectangular waterfront sections the flank pitch changed from 1.75–12.43 m to 3.00–3.86 m. Flanks over 5 m fell from 25 to zero. All 308 wall pitches are within 2.97–3.88 m.",
    "base": "65197dbee0b7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 3540
      },
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3543
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.6,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3986,
          "systemBusy": 75.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3540,
          "systemBusy": 73.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3122,
          "systemBusy": 93.9
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3667,
          "systemBusy": 68.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3543,
          "systemBusy": 65.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3066,
          "systemBusy": 88.1
        }
      ]
    ],
    "render": [
      {
        "draws": 186,
        "triangles": 776298,
        "estimatedImmutable2DMiB": 17.58
      },
      {
        "draws": 186,
        "triangles": 832854,
        "estimatedImmutable2DMiB": 17.92
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1134
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 714
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 662
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 611
      }
    ]
  },
  {
    "id": "90",
    "topic": "Port flight",
    "name": "District rooflines and three crossings",
    "demo": "coast",
    "time": 9.1,
    "release": "0.90.0",
    "before": "0.89.0",
    "after": "0.90.0",
    "note": "Port warehouses gain pitched roofs and a watchtower. The business core gains taller stepped towers and a crown. Marina terraces frame a lookout. Each fixed deck has a distinct structure.",
    "tip": "Compare the old port, central skyline and marina at 2.55, 6.5 and 9.1 s. Follow the arch, stayed span and low truss. The decks retain their positions.",
    "base": "d090b9113f9e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 4094
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4242
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.5,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 3871,
          "systemBusy": 77.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4200,
          "systemBusy": 40.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4094,
          "systemBusy": 54.7
        }
      ],
      [
        {
          "medianMs": 6.5,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3844,
          "systemBusy": 69
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4294,
          "systemBusy": 51.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4242,
          "systemBusy": 52.2
        }
      ]
    ],
    "render": [
      {
        "draws": 186,
        "triangles": 816258,
        "estimatedImmutable2DMiB": 17.59
      },
      {
        "draws": 187,
        "triangles": 781002,
        "estimatedImmutable2DMiB": 17.95
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1140
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 884
      },
      {
        "level": "high",
        "p95Ms": 6.7,
        "frames": 839
      },
      {
        "level": "ultra",
        "p95Ms": 6.7,
        "frames": 852
      }
    ]
  },
  {
    "id": "91",
    "topic": "Port flight",
    "name": "Construction courses and service roofs",
    "demo": "coast",
    "time": 5.8,
    "release": "0.91.0",
    "before": "0.90.0",
    "after": "0.91.0",
    "note": "Joints align with bays across brick, render, metal and ceramic. Runoff collects below edges, balconies gain railings and service boxes sit on roof curbs.",
    "tip": "Watch the grid across oblique walls and the setback above each balcony. Fine surface variation fades with distance.",
    "base": "a2ef639538cd",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4131
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4353
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4851,
          "systemBusy": 58.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4131,
          "systemBusy": 66.7
        },
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3998,
          "systemBusy": 67.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4581,
          "systemBusy": 50.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4353,
          "systemBusy": 34.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4179,
          "systemBusy": 40.4
        }
      ]
    ],
    "render": [
      {
        "draws": 189,
        "triangles": 853230,
        "estimatedImmutable2DMiB": 17.6
      },
      {
        "draws": 189,
        "triangles": 855426,
        "estimatedImmutable2DMiB": 17.93
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1197
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 899
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 839
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 836
      }
    ]
  },
  {
    "id": "92",
    "topic": "Port flight",
    "name": "Glazing and occupied rooms",
    "demo": "coast",
    "time": 6.5,
    "release": "0.92.0",
    "before": "0.91.0",
    "after": "0.92.0",
    "note": "Building use now sets room depth, curtain heights and occupancy. Reflection rays test five rows on the opposite bank with a second lookup at the actual setback.",
    "tip": "Follow a window to the edge of the screen. Rooms stay tied to the parcel. The lookup still approximates each vertical column with a height and setback, so undercuts and moving traffic are absent.",
    "base": "d192f9240bc7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4252
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4310
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4889,
          "systemBusy": 51.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4252,
          "systemBusy": 33.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4242,
          "systemBusy": 29.6
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4600,
          "systemBusy": 48.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4310,
          "systemBusy": 43.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4178,
          "systemBusy": 41.5
        }
      ]
    ],
    "render": [
      {
        "draws": 189,
        "triangles": 853986,
        "estimatedImmutable2DMiB": 17.6
      },
      {
        "draws": 189,
        "triangles": 853986,
        "estimatedImmutable2DMiB": 17.98
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1165
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 917
      },
      {
        "level": "high",
        "p95Ms": 6.7,
        "frames": 839
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 635
      }
    ]
  },
  {
    "id": "93",
    "topic": "Port flight",
    "name": "Doorsteps and quay waterlines",
    "demo": "coast",
    "time": 3.9,
    "release": "0.93.0",
    "before": "0.92.0",
    "after": "0.93.0",
    "note": "Recessed shop entrances, sills, tree surrounds and warm canopy lights meet the promenade. Segmented stone, timber piles and bridge footings carry the tide mark into the harbour.",
    "tip": "Check the quay at 3.9, 6.5 and 11.5 s. The kit has 29 entry thresholds and 336 waterside facing panels. It retains the boat lanes, road and flight deck elevations.",
    "base": "c005b0d48146",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4267
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4161
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4886,
          "systemBusy": 44.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4267,
          "systemBusy": 47.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4046,
          "systemBusy": 54
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4227,
          "systemBusy": 63.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4161,
          "systemBusy": 52.5
        },
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3923,
          "systemBusy": 56.8
        }
      ]
    ],
    "render": [
      {
        "draws": 191,
        "triangles": 826182,
        "estimatedImmutable2DMiB": 17.63
      },
      {
        "draws": 212,
        "triangles": 885402,
        "estimatedImmutable2DMiB": 17.96
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1199
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 836
      },
      {
        "level": "high",
        "p95Ms": 6.7,
        "frames": 849
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 770
      }
    ]
  },
  {
    "id": "94",
    "topic": "Mountain pursuit",
    "name": "Shared sky light and snow in the beams",
    "demo": "chase",
    "time": 4.9,
    "release": "0.94.0",
    "before": "0.93.0",
    "after": "0.94.0",
    "note": "Sun and bounce respond to the outdoor cloud field. Pursuit mist preserves the far gap. The winter panorama follows the cascade axis and moving snow catches both headlights.",
    "tip": "Review the far aircraft, illuminated bank, snowy turn and quay glass. The light probe is local to the vehicle. The beam particles are a visual layer and leave tyre and steering state intact.",
    "base": "afa04a7f8db9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 33,
        "frames": 2455
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 8,
        "frames": 2804
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3030,
          "systemBusy": 66.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 33,
          "frames": 2455,
          "systemBusy": 78.7
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 37,
          "frames": 2279,
          "systemBusy": 81.7
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 8,
          "frames": 2804,
          "systemBusy": 77.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3022,
          "systemBusy": 60.7
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 32,
          "frames": 2144,
          "systemBusy": 84
        }
      ]
    ],
    "render": [
      {
        "draws": 328,
        "triangles": 1445772,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 328,
        "triangles": 1445772,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 894
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 645
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 362
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 471
      }
    ]
  },
  {
    "id": "95",
    "topic": "Mountain pursuit",
    "name": "Distance budgets and the 64-pair gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.95.0",
    "before": "0.94.0",
    "after": "0.95.0",
    "note": "Visible rock groups share instance buffers, projected tree sizes trim redundant winter geometry and facade detail scales with quality. New shore plants receive terrain shadows. The refreshed gallery contains 59 release pairs and five earlier studies.",
    "tip": "Compare the far bank at 6 s. Much of this change is visible in the draw count. Check the cumulative route comparisons for the complete visual difference. At 16.7 s check the low grass inside the cliff shadow.",
    "base": "24402d54b8b5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 24,
        "frames": 2061
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.3,
        "overBudget": 11,
        "frames": 2212
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 24,
          "frames": 2061,
          "systemBusy": 89.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 106,
          "frames": 1720,
          "systemBusy": 96.5
        },
        {
          "medianMs": 9.9,
          "p95Ms": 12.9,
          "overBudget": 12,
          "frames": 2272,
          "systemBusy": 76.9
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.3,
          "overBudget": 28,
          "frames": 2118,
          "systemBusy": 85.7
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 9,
          "frames": 2224,
          "systemBusy": 87.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2212,
          "systemBusy": 74.4
        }
      ]
    ],
    "render": [
      {
        "draws": 307,
        "triangles": 1236002,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 217,
        "triangles": 1270614,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 831
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 676
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 385
      },
      {
        "level": "ultra",
        "p95Ms": 13.5,
        "frames": 372
      }
    ]
  },
  {
    "id": "96",
    "topic": "Mountain pursuit",
    "name": "Side valleys and broken mountain profiles",
    "demo": "chase",
    "time": 6,
    "release": "0.96.0",
    "before": "0.95.0",
    "after": "0.96.0",
    "note": "A sequence of side valleys opens the pursuit route between high buttresses and lower forested shoulders. The new visual bank has its own planting and debris samples.",
    "tip": "Look past the right wing at the lower shelf and follow the trees around the left bend. The sampled terrain check covers both aircraft paths at all 480 replay poses on 105 points per bank. It checks a lateral envelope and the river toe. It does not simulate wing collisions.",
    "base": "c0ee9280730a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.8,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2369
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.3,
        "overBudget": 10,
        "frames": 2221
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 2565,
          "systemBusy": 87
        },
        {
          "medianMs": 9.7,
          "p95Ms": 10.2,
          "overBudget": 7,
          "frames": 2367,
          "systemBusy": 84.5
        },
        {
          "medianMs": 9.8,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2369,
          "systemBusy": 79.4
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 10,
          "frames": 2221,
          "systemBusy": 86.1
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.2,
          "overBudget": 2,
          "frames": 2240,
          "systemBusy": 81.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.3,
          "overBudget": 13,
          "frames": 2104,
          "systemBusy": 79.5
        }
      ]
    ],
    "render": [
      {
        "draws": 217,
        "triangles": 1270614,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.62
      }
    ],
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.9,
        "frames": 740
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 568
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 387
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 377
      }
    ]
  },
  {
    "id": "97",
    "topic": "Mountain pursuit",
    "name": "Bedding, fresh faces and sediment",
    "demo": "chase",
    "time": 6,
    "release": "0.97.0",
    "before": "0.96.0",
    "after": "0.97.0",
    "note": "Fracture edges, weathered seams and sheltered silt respond separately to light on valley walls and loose blocks.",
    "tip": "Follow the warm rind beside the pale bands on the approach to the right bank. Stone diagnostics retain the surrounding scene, fog and display transform. They illustrate the response and are unsuitable for extracting numeric map values. Two separate 55-check pixel diagnostics reported changes in 52 and 54 frames, including static redraws. The difference reached one 8-bit level. State checks passed. Exact repeated pixel recovery remains open.",
    "base": "b5fdb3733427",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 2791
      },
      {
        "medianMs": 9.8,
        "p95Ms": 13.3,
        "overBudget": 15,
        "frames": 2364
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 12,
          "frames": 2036,
          "systemBusy": 93.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 2849,
          "systemBusy": 66.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 2791,
          "systemBusy": 65.5
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 18,
          "frames": 2000,
          "systemBusy": 93.9
        },
        {
          "medianMs": 9.8,
          "p95Ms": 13.3,
          "overBudget": 15,
          "frames": 2364,
          "systemBusy": 84.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2728,
          "systemBusy": 62
        }
      ]
    ],
    "render": [
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3281
      },
      "intervals": 3281,
      "median": 6.6,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 64,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1030
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 884
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 575
      },
      {
        "level": "ultra",
        "p95Ms": 16.5,
        "frames": 499
      }
    ]
  },
  {
    "id": "98",
    "topic": "Mountain pursuit",
    "name": "Slab footprints and sheltered gravel",
    "demo": "chase",
    "time": 4.9,
    "release": "0.98.0",
    "before": "0.97.0",
    "after": "0.98.0",
    "note": "Near slabs follow the cut bank, with joint-dependent burial and longer fragments. Gravel spreads in sheltered pockets. The wet band varies with exposure.",
    "tip": "Inspect the broken wet edge and pale blocks along the turn. Four vertical probes per primary slab use the detailed mesh and the full-resolution cut bank, including pieces outside the camera. Signed distances below zero indicate burial. This does not cover every point on a block or the simplified distant terrain.",
    "base": "283d506d8762",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 2946
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 2955
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.9,
          "overBudget": 2,
          "frames": 3371,
          "systemBusy": 41.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2946,
          "systemBusy": 54.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2716,
          "systemBusy": 64.8
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.9,
          "overBudget": 0,
          "frames": 3321,
          "systemBusy": 29.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2955,
          "systemBusy": 66.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 2771,
          "systemBusy": 72.5
        }
      ]
    ],
    "render": [
      {
        "draws": 241,
        "triangles": 2044390,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 241,
        "triangles": 2044390,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2872
      },
      "intervals": 2872,
      "median": 6.7,
      "p95": 10,
      "missed": 1
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1076
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 889
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 566
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 516
      }
    ]
  },
  {
    "id": "99",
    "topic": "Port flight",
    "name": "Sea ledges and wind-cut snow caps",
    "demo": "coast",
    "time": 0.6,
    "release": "0.99.0",
    "before": "0.98.0",
    "after": "0.99.0",
    "note": "Deep inlets break the coastal slope above a fixed waterline. Slabs beside the winter road carry partial snow caps.",
    "tip": "Inspect the horizontal breaks above the water, then the blue-grey faces directly beside the snow road. Broad folds remain on the distant range. Only the existing coastal mesh is reshaped. The minimum lateral vertex offset was 6.10 m over 307,200 transformed vertices from 320 snow rocks on the example centreline. This covers rock vertices, not triangles between them. Under grazing light a regular band remains visible on the left slope.",
    "base": "a604b50dbb3c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 16,
        "frames": 2904
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 4,
        "frames": 4484
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4943,
          "systemBusy": 63.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 2904,
          "systemBusy": 90.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.3,
          "overBudget": 26,
          "frames": 2666,
          "systemBusy": 93.1
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4880,
          "systemBusy": 54.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 4,
          "frames": 4484,
          "systemBusy": 46.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 26,
          "frames": 2707,
          "systemBusy": 95.6
        }
      ]
    ],
    "render": [
      {
        "draws": 219,
        "triangles": 818410,
        "estimatedImmutable2DMiB": 17.63
      },
      {
        "draws": 219,
        "triangles": 818074,
        "estimatedImmutable2DMiB": 17.96
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2246
      },
      "intervals": 2246,
      "median": 9.4,
      "p95": 13.4,
      "missed": 52
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1068
      },
      {
        "level": "medium",
        "p95Ms": 7,
        "frames": 677
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 452
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 448
      }
    ]
  },
  {
    "id": "100",
    "topic": "Mountain pursuit",
    "name": "Aircraft paint, glazing and exhaust collars",
    "demo": "chase",
    "time": 6,
    "release": "0.100.0",
    "before": "0.99.0",
    "after": "0.100.0",
    "note": "Paint, exposed edges and the six collars on each nozzle carry different highlights. A lower glass rim keeps the sky reflection controlled.",
    "tip": "Track the exposed aft wing panel, canopy rim and the six metal collars as the jet rolls. Exhaust light is part of the original effect. In the 960 × 540 pursuit image, the 370 × 204 rectangle at (297,236) including background had 0.362% → 0.354% of pixels at luma 249/255 or higher at 6 s, and zero on both sides at 4.9 and 9.8 s. This is a display probe, not a canopy-only measurement.",
    "base": "fbaa67ff72c3",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 5,
        "frames": 2832
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 2955
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3232,
          "systemBusy": 56.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2708,
          "systemBusy": 62.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2832,
          "systemBusy": 59.5
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3131,
          "systemBusy": 49.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 2955,
          "systemBusy": 47.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 2624,
          "systemBusy": 66
        }
      ]
    ],
    "render": [
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2646
      },
      "intervals": 2646,
      "median": 6.7,
      "p95": 10.1,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1080
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 884
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 551
      },
      {
        "level": "ultra",
        "p95Ms": 13.8,
        "frames": 509
      }
    ]
  },
  {
    "id": "101",
    "topic": "Mountain pursuit",
    "name": "Grass, brush and low moss",
    "demo": "chase",
    "time": 6,
    "release": "0.101.0",
    "before": "0.100.0",
    "after": "0.101.0",
    "note": "Tapered blades, branching woody shrubs and low pads take separate shapes on the final valley and coastal surfaces.",
    "tip": "Compare the verge near the right wing and the upper coastal terraces. Unlit colour is removed from the separate geometry study. The census counts roots inside the camera frustum, including roots behind rocks.",
    "base": "e2938893fb07",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.4,
        "overBudget": 62,
        "frames": 1773
      },
      {
        "medianMs": 10,
        "p95Ms": 13.5,
        "overBudget": 57,
        "frames": 1772
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 9,
          "frames": 2544,
          "systemBusy": 87.8
        },
        {
          "medianMs": 10,
          "p95Ms": 16.4,
          "overBudget": 62,
          "frames": 1773,
          "systemBusy": 100
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 87,
          "frames": 1762,
          "systemBusy": 99.5
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.3,
          "overBudget": 30,
          "frames": 1978,
          "systemBusy": 95.4
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 107,
          "frames": 1671,
          "systemBusy": 99.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 57,
          "frames": 1772,
          "systemBusy": 99.5
        }
      ]
    ],
    "render": [
      {
        "draws": 229,
        "triangles": 2566768,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 249,
        "triangles": 2563014,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1833
      },
      "intervals": 1833,
      "median": 10,
      "p95": 13.4,
      "missed": 30
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 1509,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 1509,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 1573,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.4,
        "frames": 527
      },
      {
        "level": "medium",
        "p95Ms": 16.4,
        "frames": 449
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 327
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 326
      }
    ]
  },
  {
    "id": "102",
    "topic": "Mountain pursuit",
    "name": "Sheltered groves and saplings",
    "demo": "chase",
    "time": 6,
    "release": "0.102.0",
    "before": "0.101.0",
    "after": "0.102.0",
    "note": "Small, seeded groups of mature trees and saplings occupy sheltered ledges and selected coastal terraces. Local folds interrupt the regular coastal bands.",
    "tip": "Compare open stretches with the denser sheltered steps, and follow the coastal turn from 0.6 to 1.5 s. The added stand mask uses the current camera with the bank as occluder, static foliage and both active transition meshes. Existing trees and vehicles do not occlude this isolated diagnostic.",
    "base": "1d276cbe5dcf",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 2681
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.2,
        "overBudget": 10,
        "frames": 2665
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3259,
          "systemBusy": 53.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2681,
          "systemBusy": 53.7
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 25,
          "frames": 2133,
          "systemBusy": 76.6
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2957,
          "systemBusy": 38.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 10,
          "frames": 2665,
          "systemBusy": 47.7
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.6,
          "overBudget": 61,
          "frames": 1751,
          "systemBusy": 85.1
        }
      ]
    ],
    "render": [
      {
        "draws": 249,
        "triangles": 2563014,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 349,
        "triangles": 3036721,
        "estimatedImmutable2DMiB": 20.28
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1006,
        "medium": 660,
        "low": 420
      },
      "intervals": 2086,
      "median": 10,
      "p95": 16.6,
      "missed": 77
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 7,
        "frames": 718
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 437
      },
      {
        "level": "high",
        "p95Ms": 19.9,
        "frames": 280
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 290
      }
    ]
  },
  {
    "id": "103",
    "topic": "Ice Run",
    "name": "Forked winter crowns and snow load",
    "demo": "rally",
    "time": 8.1,
    "release": "0.103.0",
    "before": "0.102.0",
    "after": "0.103.0",
    "note": "Three new editable Blender crowns add split tips, snapped limbs and irregular snow load, with matching colour and depth deformation.",
    "tip": "Track the boughs at the right edge on approach. Compare the sharp image with the shuttered view at 8.1 s. Fine sprays can still alias at distance.",
    "base": "7817740c939a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.4,
        "overBudget": 64,
        "frames": 2441
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 41,
        "frames": 2543
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 33,
          "frames": 2710,
          "systemBusy": 99.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 64,
          "frames": 2441,
          "systemBusy": 100
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 57,
          "frames": 2461,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 40,
          "frames": 2689,
          "systemBusy": 99.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 41,
          "frames": 2543,
          "systemBusy": 99.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 72,
          "frames": 2432,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 307,
        "triangles": 2608036,
        "estimatedImmutable2DMiB": 18.19
      },
      {
        "draws": 307,
        "triangles": 2757366,
        "estimatedImmutable2DMiB": 18.19
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2400,
        "medium": 108
      },
      "intervals": 2508,
      "median": 6.7,
      "p95": 13.4,
      "missed": 55
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 613
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 483
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 375
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 407
      }
    ]
  },
  {
    "id": "104",
    "topic": "Ice Run",
    "name": "Glaze, tread and rear deposits",
    "demo": "rally",
    "time": 10.4,
    "release": "0.104.0",
    "before": "0.103.0",
    "after": "0.104.0",
    "note": "Snow pickup on the rear body follows wheel contact, recent slip and distance on ice. Ruts and ridges interrupt the road reflection.",
    "tip": "Compare the clean start with the rear body at entry, mid-patch and exit. The tape is sampled at 60 Hz for the existing replay. The reflection stays separate from body deposits. The normalized deposit factor rose from zero to 0.69233 at 240.4 m, fell to 0.42669 at 312.3 m, and rose to 0.66323 at 387.6 m. Seeking back to 312.3 m produced 0.42669 again. These are visual coefficients.",
    "base": "46e33ba9c590",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.2,
        "overBudget": 36,
        "frames": 3153
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 49,
        "frames": 2580
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 3443,
          "systemBusy": 87.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.2,
          "overBudget": 36,
          "frames": 3153,
          "systemBusy": 86.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 31,
          "frames": 2867,
          "systemBusy": 90.4
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 49,
          "frames": 2580,
          "systemBusy": 95.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 42,
          "frames": 2712,
          "systemBusy": 94.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 4514,
          "systemBusy": 60.8
        }
      ]
    ],
    "render": [
      {
        "draws": 308,
        "triangles": 2815494,
        "estimatedImmutable2DMiB": 18.19
      },
      {
        "draws": 308,
        "triangles": 2815494,
        "estimatedImmutable2DMiB": 18.19
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4493
      },
      "intervals": 4493,
      "median": 3.4,
      "p95": 6.8,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1119
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 995
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 810
      },
      {
        "level": "ultra",
        "p95Ms": 9.9,
        "frames": 836
      }
    ]
  },
  {
    "id": "105",
    "topic": "Port flight",
    "name": "Three distinct waterfront profiles",
    "demo": "coast",
    "time": 6.5,
    "release": "0.105.0",
    "before": "0.104.0",
    "after": "0.105.0",
    "note": "The old port has lower pitched roofs, the business district a twin tower with a signal gallery, and the marina receding oval terraces. Narrow plots open gaps between clusters.",
    "tip": "Compare the upper third and the openings between towers. The neutral geometry and silhouettes are provided for review. No independent blind identification score was collected. The [480-pose envelope check](../examples/make-it-real/verify-channel.mjs) measured a minimum 49.48 m lateral gap to the occupied building sections. Clearance over conservative full-width bridge envelopes was 19.23, 1.84 and 31.87 m in replay order. This does not assess free flight.",
    "base": "84c453fdbb67",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 16,
        "frames": 2741
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 5,
        "frames": 2979
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 3462,
          "systemBusy": 83
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 2741,
          "systemBusy": 94.7
        },
        {
          "medianMs": 9.7,
          "p95Ms": 13.4,
          "overBudget": 48,
          "frames": 2297,
          "systemBusy": 99.9
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 3061,
          "systemBusy": 86.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2979,
          "systemBusy": 89.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.3,
          "overBudget": 21,
          "frames": 2806,
          "systemBusy": 92.5
        }
      ]
    ],
    "render": [
      {
        "draws": 210,
        "triangles": 896430,
        "estimatedImmutable2DMiB": 17.63
      },
      {
        "draws": 210,
        "triangles": 876234,
        "estimatedImmutable2DMiB": 18.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3136
      },
      "intervals": 3136,
      "median": 6.6,
      "p95": 10,
      "missed": 8
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 914
      },
      {
        "level": "medium",
        "p95Ms": 6.9,
        "frames": 723
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 470
      },
      {
        "level": "ultra",
        "p95Ms": 13.2,
        "frames": 482
      }
    ]
  },
  {
    "id": "106",
    "topic": "Port flight",
    "name": "Deep window returns and service floors",
    "demo": "coast",
    "time": 5.8,
    "release": "0.106.0",
    "before": "0.105.0",
    "after": "0.106.0",
    "note": "Masonry sills, facade fins, balcony partitions and screened service floors change the shadows on the nearest waterfront buildings.",
    "tip": "Follow grazing edges beside the bridge. The closest straight elevations have instanced hardware. Inset glass is an optical depth cue. The curved walls do not carry individual physical jambs. The new grid covers 1,956 straight faces and 127 curved wraps with 15,014 horizontal bays counted once per section wall. The regression case retains the previous 308 first-row box faces. The instanced kit includes 994 fins, 1,484 masonry pieces, 16 dividers and 296 service louvres before distance selection.",
    "base": "7dfeee15229f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 11,
        "frames": 3112
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 15,
        "frames": 2879
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4234,
          "systemBusy": 73.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 2956,
          "systemBusy": 92.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3112,
          "systemBusy": 88.5
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3492,
          "systemBusy": 82.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 15,
          "frames": 2879,
          "systemBusy": 92.6
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 37,
          "frames": 2387,
          "systemBusy": 99.4
        }
      ]
    ],
    "render": [
      {
        "draws": 210,
        "triangles": 869826,
        "estimatedImmutable2DMiB": 17.64
      },
      {
        "draws": 219,
        "triangles": 910938,
        "estimatedImmutable2DMiB": 17.97
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2788
      },
      "intervals": 2788,
      "median": 6.7,
      "p95": 10.1,
      "missed": 12
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.9,
        "frames": 912
      },
      {
        "level": "medium",
        "p95Ms": 13.5,
        "frames": 502
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 396
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 429
      }
    ]
  },
  {
    "id": "107",
    "topic": "Port flight",
    "name": "Rooms by floor and moving reflections",
    "demo": "coast",
    "time": 6.5,
    "release": "0.107.0",
    "before": "0.106.0",
    "after": "0.107.0",
    "note": "Nearby glazing follows the traffic lanes and shades under projecting edges. Blinds and lamps form groups of three bays per floor.",
    "tip": "Track the same bay as it leaves the frame. Moving reflections approximate vehicle roofs on a plane. Small trees, boats and the sides of vehicles are absent from this lookup. The bank atlas supplies off-screen building masses. Diagnostic views isolate the two light contributions within panes, leaving the substrate lit. The grouping is easiest to see on the right of the crossing at 6.5 s.",
    "base": "1b1260108c92",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 3367
      },
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 0,
        "frames": 3712
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3336,
          "systemBusy": 89.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3367,
          "systemBusy": 79.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3291,
          "systemBusy": 77.1
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3712,
          "systemBusy": 74
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3573,
          "systemBusy": 70.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 4,
          "frames": 3937,
          "systemBusy": 60.6
        }
      ]
    ],
    "render": [
      {
        "draws": 222,
        "triangles": 917526,
        "estimatedImmutable2DMiB": 17.64
      },
      {
        "draws": 222,
        "triangles": 917526,
        "estimatedImmutable2DMiB": 17.97
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3748
      },
      "intervals": 3748,
      "median": 6.6,
      "p95": 9.9,
      "missed": 1
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1158
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 888
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 795
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 790
      }
    ]
  },
  {
    "id": "108",
    "topic": "Port flight",
    "name": "Street contact and launch wakes",
    "demo": "coast",
    "time": 6.5,
    "release": "0.108.0",
    "before": "0.107.0",
    "after": "0.108.0",
    "note": "Wheels, contact patches, entrance mats, planting grates and mooring fittings ground the promenade. Launch wakes disperse reflected light near the quay.",
    "tip": "Follow the wake behind the launch and the shadow under the crossing. Wakes are analytic surface normals and foam. Vehicle contact uses dark support patches. At 6.5 s the first test missed exact image recovery after water reflections and glazing toggles. That run recorded no difference magnitude. Both switches passed on a fresh run. The initial and repeated comparison PNGs matched byte for byte. A separate check at the same time matched all 42 frames, including ten cycles of contact, water reflections and close glass. Checks remain exact.",
    "base": "68e6a4f2d7a9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.9,
        "overBudget": 4,
        "frames": 3949
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 11,
        "frames": 3301
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4882,
          "systemBusy": 50
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.9,
          "overBudget": 6,
          "frames": 3716,
          "systemBusy": 75.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.9,
          "overBudget": 4,
          "frames": 3949,
          "systemBusy": 63.9
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4165,
          "systemBusy": 61.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3301,
          "systemBusy": 71
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3654,
          "systemBusy": 62.3
        }
      ]
    ],
    "render": [
      {
        "draws": 222,
        "triangles": 917526,
        "estimatedImmutable2DMiB": 17.64
      },
      {
        "draws": 237,
        "triangles": 974886,
        "estimatedImmutable2DMiB": 17.97
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3663
      },
      "intervals": 3663,
      "median": 6.6,
      "p95": 10,
      "missed": 7
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1133
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 864
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 628
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 675
      }
    ]
  },
  {
    "id": "109",
    "topic": "Mountain pursuit",
    "name": "Sun transmission across the landscape",
    "demo": "chase",
    "time": 6,
    "release": "0.109.0",
    "before": "0.108.0",
    "after": "0.109.0",
    "note": "A projected cloud sheet modulates opaque materials and water highlights across the valley and port. The winter course uses a softer overcast field.",
    "tip": "Follow the dark bend, reflective ice and bright port skyline. The valley and coastal fields sample the volume once at start. The winter backdrop has no volume and uses an analytic overcast model. Reflected geometry receives the same lighting. Only local water highlights get a second lookup. The three diagnostic views show the direct diffuse and specular light on receivers, transmission normalized from 0.64 to 1, and the valley with atmospheric layers disabled at 6 s. The first pursuit pass before trimming the High range used 349 calls and 3,036,721 triangles at 6 s. Its three initial p95 readings for 0.108 were 13.4, 16.7 and 20.0 ms, compared with 16.7, 16.9 and 19.9 ms for the initial change. System CPU was 84.3–99.7%. All three returns differed by one level across 1,512, 1,573 and 1,573 channels. The final High run below uses a smaller distant stone and tree budget with the sheet, and clearer valley air under direct sun. Ultra retains the full range.",
    "base": "ebb3f2c9a24f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 2779
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 10,
        "frames": 2805
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2987,
          "systemBusy": 53.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 2680,
          "systemBusy": 51.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 2779,
          "systemBusy": 41.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2975,
          "systemBusy": 52.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 10,
          "frames": 2805,
          "systemBusy": 56.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2621,
          "systemBusy": 60.8
        }
      ]
    ],
    "render": [
      {
        "draws": 349,
        "triangles": 3036721,
        "estimatedImmutable2DMiB": 20.28
      },
      {
        "draws": 345,
        "triangles": 3001873,
        "estimatedImmutable2DMiB": 20.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2581
      },
      "intervals": 2581,
      "median": 6.7,
      "p95": 13.3,
      "missed": 8
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 987
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 839
      },
      {
        "level": "high",
        "p95Ms": 13.2,
        "frames": 516
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 446
      }
    ]
  },
  {
    "id": "110",
    "topic": "Mountain pursuit",
    "name": "Visible detail budgets and the 79-pair gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.110.0",
    "before": "0.109.0",
    "after": "0.110.0",
    "note": "Visible tree clusters share instance buffers. The three routes spend less on distant foliage, stone and facade details. The gallery packages 79 lossless comparisons and four demos.",
    "tip": "Inspect the main bend for canopy density and the distant verge for signs of switching. Instanced buffers reserve spare capacity. Fewer draw calls do not guarantee a faster frame. Automatic quality can fall below High under load. At 8.1 s the snow study dropped from 2,757,366 to 2,620,568 triangles at 307 calls. At 0.6 s the coastal pass went from 353 to 276 calls with 2,657,838 and 2,643,086 triangles. The 11.5 s offshore still was unchanged. The inlet strata still look regularly spaced in places.",
    "base": "0a9812e7e9a4",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 3,
        "frames": 2902
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 11,
        "frames": 3005
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.9,
          "overBudget": 2,
          "frames": 3231,
          "systemBusy": 40.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2902,
          "systemBusy": 31.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 8,
          "frames": 2730,
          "systemBusy": 51.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 3,
          "frames": 3181,
          "systemBusy": 33.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3005,
          "systemBusy": 36.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 6,
          "frames": 2860,
          "systemBusy": 54.3
        }
      ]
    ],
    "render": [
      {
        "draws": 345,
        "triangles": 3001873,
        "estimatedImmutable2DMiB": 20.3
      },
      {
        "draws": 219,
        "triangles": 2921259,
        "estimatedImmutable2DMiB": 20.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2805
      },
      "intervals": 2805,
      "median": 6.7,
      "p95": 10.1,
      "missed": 10
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1114
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 938
      },
      {
        "level": "high",
        "p95Ms": 20.1,
        "frames": 556
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 510
      }
    ]
  },
  {
    "id": "111",
    "topic": "Mountain pursuit",
    "name": "Overlapping ridges at the river bend",
    "demo": "chase",
    "time": 6,
    "release": "0.111.0",
    "before": "0.110.0",
    "after": "0.111.0",
    "note": "Two offset ridgelines and a lower saddle expose the next reach of the valley. The river toe and aircraft trajectories stay fixed.",
    "tip": "Follow the left ridge behind the lead aircraft from 5.75 to 6.25 s. More exposed slopes admit more trees. The second High pair reached 20.0 ms on the new build under 96.1% system CPU load. Inspect all three samples before using the summary.",
    "base": "9a163e005f66",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 30,
        "frames": 1856
      },
      {
        "medianMs": 10.1,
        "p95Ms": 16.6,
        "overBudget": 68,
        "frames": 1714
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.8,
          "p95Ms": 10.3,
          "overBudget": 29,
          "frames": 2406,
          "systemBusy": 73.3
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 30,
          "frames": 1856,
          "systemBusy": 92.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.6,
          "overBudget": 53,
          "frames": 1860,
          "systemBusy": 84.4
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 32,
          "frames": 2009,
          "systemBusy": 81.9
        },
        {
          "medianMs": 13.2,
          "p95Ms": 20,
          "overBudget": 153,
          "frames": 1520,
          "systemBusy": 96.1
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.6,
          "overBudget": 68,
          "frames": 1714,
          "systemBusy": 85.4
        }
      ]
    ],
    "render": [
      {
        "draws": 219,
        "triangles": 2921259,
        "estimatedImmutable2DMiB": 20.3
      },
      {
        "draws": 208,
        "triangles": 4138901,
        "estimatedImmutable2DMiB": 20.63
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1603
      },
      "intervals": 1603,
      "median": 13.3,
      "p95": 16.6,
      "missed": 80
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 686
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 544
      },
      {
        "level": "high",
        "p95Ms": 26.6,
        "frames": 322
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 286
      }
    ]
  },
  {
    "id": "112",
    "topic": "Mountain pursuit",
    "name": "Cross joints and ledge breaks",
    "demo": "chase",
    "time": 4.9,
    "release": "0.112.0",
    "before": "0.111.0",
    "after": "0.112.0",
    "note": "Intersecting fractures cut recesses and projecting lips into steep faces. Distant stands across the mountainside use the simpler crown even when abeam of the aircraft.",
    "tip": "Inspect the overhang on the upper right at 4.9 s, then follow it in the clay view. The switch isolates joints. The paired builds also include the lateral tree budget. The existing four-point probes cover detailed debris only. They cannot certify every low-detail overhang.",
    "base": "b35f3d41bc02",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.5,
        "overBudget": 46,
        "frames": 1979
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 41,
        "frames": 2137
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 24,
          "frames": 1962,
          "systemBusy": 86.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 46,
          "frames": 1979,
          "systemBusy": 78.4
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 43,
          "frames": 1876,
          "systemBusy": 80.9
        }
      ],
      [
        {
          "medianMs": 9.4,
          "p95Ms": 13.3,
          "overBudget": 18,
          "frames": 2328,
          "systemBusy": 70.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 41,
          "frames": 2137,
          "systemBusy": 70.5
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 22,
          "frames": 2030,
          "systemBusy": 77.4
        }
      ]
    ],
    "render": [
      {
        "draws": 219,
        "triangles": 3968671,
        "estimatedImmutable2DMiB": 20.3
      },
      {
        "draws": 219,
        "triangles": 2949660,
        "estimatedImmutable2DMiB": 20.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2191
      },
      "intervals": 2191,
      "median": 9.9,
      "p95": 13.4,
      "missed": 47
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 839
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 692
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 415
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 380
      }
    ]
  },
  {
    "id": "113",
    "topic": "Mountain pursuit",
    "name": "Rocky ground and gravel on the banks",
    "demo": "chase",
    "time": 0.4,
    "release": "0.113.0",
    "before": "0.112.0",
    "after": "0.113.0",
    "note": "Two additional CC0 scans distinguish mixed rocky ground from gravel beside the river and tidal inlet. The original cliff scan remains on the vertical faces.",
    "tip": "Inspect the right shoulder above the wing and the gravel near the river. The channel views include lighting transforms and haze. The two extra sets add about 24 MiB of estimated uncompressed texture storage at High. [Source assets and repacking](../examples/make-it-real/README.md#outdoor-materials-and-visibility).",
    "base": "8577bf48b502",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 20,
        "frames": 1999
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 27,
        "frames": 2050
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2203,
          "systemBusy": 81.4
        },
        {
          "medianMs": 10.1,
          "p95Ms": 13.5,
          "overBudget": 30,
          "frames": 1783,
          "systemBusy": 87.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 20,
          "frames": 1999,
          "systemBusy": 77.6
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 21,
          "frames": 2211,
          "systemBusy": 75.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 27,
          "frames": 2050,
          "systemBusy": 75.7
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 60,
          "frames": 2118,
          "systemBusy": 60.7
        }
      ]
    ],
    "render": [
      {
        "draws": 220,
        "triangles": 3700934,
        "estimatedImmutable2DMiB": 20.3
      },
      {
        "draws": 220,
        "triangles": 3700934,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2150
      },
      "intervals": 2150,
      "median": 10,
      "p95": 13.4,
      "missed": 62
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.9,
        "frames": 868
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 682
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 408
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 375
      }
    ]
  },
  {
    "id": "114",
    "topic": "Mountain pursuit",
    "name": "Runoff, mineral stains and lichen",
    "demo": "chase",
    "time": 6,
    "release": "0.114.0",
    "before": "0.113.0",
    "after": "0.114.0",
    "note": "Irregular water paths now connect exposed joints, damp shelves and the dark edge of loose stone. Thin patches of lichen follow the sheltered margins.",
    "tip": "Watch for seams that remain attached to the rock as the jet turns. Compare the roughness view to the colour and normal views on the bend and inspect the inlet in the additional film.",
    "base": "5d73429caa2e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 30,
        "frames": 2202
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 43,
        "frames": 2223
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.8,
          "p95Ms": 10.3,
          "overBudget": 10,
          "frames": 2441,
          "systemBusy": 69.6
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 30,
          "frames": 2202,
          "systemBusy": 68.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 49,
          "frames": 2132,
          "systemBusy": 70
        }
      ],
      [
        {
          "medianMs": 9.8,
          "p95Ms": 13.3,
          "overBudget": 31,
          "frames": 2288,
          "systemBusy": 70.8
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 43,
          "frames": 2223,
          "systemBusy": 60.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 50,
          "frames": 2148,
          "systemBusy": 62.3
        }
      ]
    ],
    "render": [
      {
        "draws": 208,
        "triangles": 2920710,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 208,
        "triangles": 2920710,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1820
      },
      "intervals": 1820,
      "median": 10,
      "p95": 13.7,
      "missed": 52
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 730
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 591
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 346
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 281
      }
    ]
  },
  {
    "id": "115",
    "topic": "Port flight",
    "name": "Contrasting headlands and coves",
    "demo": "coast",
    "time": 0.6,
    "release": "0.115.0",
    "before": "0.114.0",
    "after": "0.115.0",
    "note": "A recessed headland and a steeper exposed bank break the matching flights of steps at the harbour entrance. Trees and ground cover use the new triangles.",
    "tip": "Compare the left recess to the steeper right bank between 0.6 and 1.5 s. The measured aircraft envelope covers the example replay. Host collisions still require a separate check.",
    "base": "d9c76314e689",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 6,
        "frames": 2655
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 7,
        "frames": 2974
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2766,
          "systemBusy": 86.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 2655,
          "systemBusy": 80
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.4,
          "overBudget": 17,
          "frames": 2619,
          "systemBusy": 82.4
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 13,
          "frames": 2810,
          "systemBusy": 80.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 7,
          "frames": 2974,
          "systemBusy": 71.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2856,
          "systemBusy": 79.4
        }
      ]
    ],
    "render": [
      {
        "draws": 276,
        "triangles": 2643086,
        "estimatedImmutable2DMiB": 41.65
      },
      {
        "draws": 281,
        "triangles": 1880233,
        "estimatedImmutable2DMiB": 41.99
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2924
      },
      "intervals": 2924,
      "median": 6.7,
      "p95": 10.1,
      "missed": 3
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1094
      },
      {
        "level": "medium",
        "p95Ms": 9.8,
        "frames": 704
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 604
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 611
      }
    ]
  },
  {
    "id": "116",
    "topic": "Ice Run",
    "name": "Frost breaks on clear ice",
    "demo": "rally",
    "time": 10.4,
    "release": "0.116.0",
    "before": "0.115.0",
    "after": "0.116.0",
    "note": "Wheel pressure, frost grain and a broad drift field now cut through the road reflection. Glaze and loose powder take separate roughness and relief.",
    "tip": "Look under the bumper at 10.4 s. Follow the reflection through the broken frost at entry and verify that it disappears once the wheels leave the patch.",
    "base": "a046802e6880",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 4,
        "frames": 4588
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 4,
        "frames": 4532
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5173,
          "systemBusy": 51.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 4,
          "frames": 4588,
          "systemBusy": 61
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4685,
          "systemBusy": 58.9
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 4,
          "frames": 4532,
          "systemBusy": 61.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 4072,
          "systemBusy": 67.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 4399,
          "systemBusy": 62.2
        }
      ]
    ],
    "render": [
      {
        "draws": 308,
        "triangles": 2648832,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 308,
        "triangles": 2648832,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3162
      },
      "intervals": 3162,
      "median": 6.6,
      "p95": 10.1,
      "missed": 13
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 9.9,
        "frames": 843
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 600
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 459
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 497
      }
    ]
  },
  {
    "id": "117",
    "topic": "Ice Run",
    "name": "Wheel spray and rear snow pickup",
    "demo": "rally",
    "time": 12.8,
    "release": "0.117.0",
    "before": "0.116.0",
    "after": "0.117.0",
    "note": "Left and right contact histories drive deposits on the rear body. Four wheel plumes rise and fall under gravity, with lateral drift and a load-dependent spread.",
    "tip": "Compare the rear arches at 5 and 12.8 s with the ice crossing at 10.4 s. The two-sided history uses 2.25 seconds of contact. The spray is a local ballistic approximation and does not alter wheel forces.",
    "base": "85236a6d0d25",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 3435
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 6,
        "frames": 3091
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 3921,
          "systemBusy": 76.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3435,
          "systemBusy": 79.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 14,
          "frames": 2886,
          "systemBusy": 94.2
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 12,
          "frames": 3064,
          "systemBusy": 86.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 3091,
          "systemBusy": 85
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 8,
          "frames": 3280,
          "systemBusy": 81
        }
      ]
    ],
    "render": [
      {
        "draws": 243,
        "triangles": 2005770,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 243,
        "triangles": 2005770,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3541
      },
      "intervals": 3541,
      "median": 6.6,
      "p95": 10,
      "missed": 1
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 899
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 622
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 547
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 680
      }
    ]
  },
  {
    "id": "118",
    "topic": "Mountain pursuit",
    "name": "Wooded gullies and exposed chutes",
    "demo": "chase",
    "time": 6,
    "release": "0.118.0",
    "before": "0.117.0",
    "after": "0.118.0",
    "note": "Groups of tall pines and younger trees follow the shoulders of drainage paths between clear rocky slopes.",
    "tip": "Watch the left shoulder at 2.6 s and the next turn at 6 s. The diagnostic counts the replacement grove layer in isolation against the bank, excluding the base forest.",
    "base": "5393c862e324",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 7,
        "frames": 2553
      },
      {
        "medianMs": 9.8,
        "p95Ms": 13.3,
        "overBudget": 8,
        "frames": 2330
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2952,
          "systemBusy": 67.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 7,
          "frames": 2553,
          "systemBusy": 69.5
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 14,
          "frames": 2200,
          "systemBusy": 79
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2340,
          "systemBusy": 81.7
        },
        {
          "medianMs": 9.8,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2330,
          "systemBusy": 76.6
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 10,
          "frames": 2239,
          "systemBusy": 72.5
        }
      ]
    ],
    "render": [
      {
        "draws": 208,
        "triangles": 2920710,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 206,
        "triangles": 2712936,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2289
      },
      "intervals": 2289,
      "median": 9.8,
      "p95": 13.4,
      "missed": 11
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1209,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 766
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 685
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 420
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 394
      }
    ]
  },
  {
    "id": "119",
    "topic": "Port flight",
    "name": "A wooded approach to the port",
    "demo": "coast",
    "time": 0.6,
    "release": "0.119.0",
    "before": "0.118.0",
    "after": "0.119.0",
    "note": "A sheltered grove moves across the old port on approach. Broader crowns and clustered colour follow the slope. The exposed bank retains larger gaps.",
    "tip": "Watch the skyline above the left bank at 0.6 and 1.5 s. Compare the amount of visible tree cover with the first crossing at 2.55 s. The centre of the port remains open for navigation.",
    "base": "44fe3f037c8b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.2,
        "overBudget": 15,
        "frames": 2553
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 2,
        "frames": 2953
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.5,
          "p95Ms": 9.9,
          "overBudget": 2,
          "frames": 3851,
          "systemBusy": 70.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 15,
          "frames": 2553,
          "systemBusy": 84.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 46,
          "frames": 1999,
          "systemBusy": 97.7
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3364,
          "systemBusy": 75.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 2953,
          "systemBusy": 74
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2246,
          "systemBusy": 92.4
        }
      ]
    ],
    "render": [
      {
        "draws": 281,
        "triangles": 1880233,
        "estimatedImmutable2DMiB": 41.65
      },
      {
        "draws": 278,
        "triangles": 2770131,
        "estimatedImmutable2DMiB": 41.99
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1957
      },
      "intervals": 1957,
      "median": 10,
      "p95": 13.4,
      "missed": 27
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 14,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 947
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 554
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 392
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 394
      }
    ]
  },
  {
    "id": "120",
    "topic": "Ice Run",
    "name": "Lower snow-laden boughs",
    "demo": "rally",
    "time": 8.1,
    "release": "0.120.0",
    "before": "0.119.0",
    "after": "0.120.0",
    "note": "Three editable winter trees now carry broken lower whorls and forked tips with unequal snow loads. Trees keep their original roots, upper crown and silhouette at distance.",
    "tip": "Look for the shadowed branches just above the snowbank at 8.1 s. The three new streams each begin with the entire corresponding broken crown. Inspect high-contrast fine tips for distant aliasing.",
    "base": "887d0c855d00",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 10,
        "frames": 3573
      },
      {
        "medianMs": 3.4,
        "p95Ms": 10,
        "overBudget": 9,
        "frames": 3792
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.5,
          "p95Ms": 10,
          "overBudget": 6,
          "frames": 3659,
          "systemBusy": 84.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 10,
          "frames": 3573,
          "systemBusy": 77.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 4090,
          "systemBusy": 67.9
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3792,
          "systemBusy": 78.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4239,
          "systemBusy": 66.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 17,
          "frames": 3475,
          "systemBusy": 75.7
        }
      ]
    ],
    "render": [
      {
        "draws": 307,
        "triangles": 2620568,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 307,
        "triangles": 3010038,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2709
      },
      "intervals": 2709,
      "median": 6.7,
      "p95": 13.2,
      "missed": 33
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1018
      },
      {
        "level": "medium",
        "p95Ms": 6.9,
        "frames": 841
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 725
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 599
      }
    ]
  },
  {
    "id": "121",
    "topic": "Port flight",
    "name": "Quay setbacks and a signal gallery",
    "demo": "coast",
    "time": 6.5,
    "release": "0.121.0",
    "before": "0.120.0",
    "after": "0.121.0",
    "note": "Shallower blocks open a sightline to a copper signal gallery over the twin tower. Different setbacks and roof heights separate the three harbour districts.",
    "tip": "Watch the business skyline at 2.55 s on approach, then compare the old port, central towers and marina in silhouette. The viewing deck is an original harbour feature.",
    "base": "6f49d4d217d3",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 35,
        "frames": 2203
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 84,
        "frames": 2016
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.8,
          "p95Ms": 12.9,
          "overBudget": 24,
          "frames": 2459,
          "systemBusy": 94
        },
        {
          "medianMs": 10,
          "p95Ms": 23.3,
          "overBudget": 174,
          "frames": 1812,
          "systemBusy": 99.6
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 35,
          "frames": 2203,
          "systemBusy": 94.7
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 84,
          "frames": 2016,
          "systemBusy": 95.7
        },
        {
          "medianMs": 10,
          "p95Ms": 19.9,
          "overBudget": 153,
          "frames": 1832,
          "systemBusy": 98.8
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 26,
          "frames": 2234,
          "systemBusy": 93.8
        }
      ]
    ],
    "render": [
      {
        "draws": 234,
        "triangles": 1070226,
        "estimatedImmutable2DMiB": 41.65
      },
      {
        "draws": 236,
        "triangles": 1048842,
        "estimatedImmutable2DMiB": 42.04
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2009
      },
      "intervals": 2009,
      "median": 10,
      "p95": 13.4,
      "missed": 62
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 945
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 556
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 457
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 453
      }
    ]
  },
  {
    "id": "122",
    "topic": "Port flight",
    "name": "Physical reveals around curved windows",
    "demo": "coast",
    "time": 9.1,
    "release": "0.122.0",
    "before": "0.121.0",
    "after": "0.122.0",
    "note": "Tall metal jambs and projecting stone sills follow the curved marina facades. The nearest sections show physical returns as the jet passes. Double doors sit behind sheltered entrances on the quay side.",
    "tip": "Follow the edge of the nearest oval terrace. The window recess is implied by projecting physical frames around the existing glass surface. Compare metal and stone at grazing angles.",
    "base": "9ac1240c1d33",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 13.2,
        "overBudget": 6,
        "frames": 2424
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.2,
        "overBudget": 4,
        "frames": 2563
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2901,
          "systemBusy": 82.9
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.2,
          "overBudget": 6,
          "frames": 2424,
          "systemBusy": 88.2
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 13,
          "frames": 2367,
          "systemBusy": 90.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 4,
          "frames": 2563,
          "systemBusy": 87
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2613,
          "systemBusy": 84.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.9,
          "overBudget": 6,
          "frames": 2613,
          "systemBusy": 83.3
        }
      ]
    ],
    "render": [
      {
        "draws": 234,
        "triangles": 1004262,
        "estimatedImmutable2DMiB": 41.66
      },
      {
        "draws": 243,
        "triangles": 1030722,
        "estimatedImmutable2DMiB": 42.0
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2274
      },
      "intervals": 2274,
      "median": 9.9,
      "p95": 13.4,
      "missed": 18
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1059
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 535
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 468
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 399
      }
    ]
  },
  {
    "id": "123",
    "topic": "Port flight",
    "name": "Reflected traffic and grouped rooms",
    "demo": "coast",
    "time": 6.5,
    "release": "0.123.0",
    "before": "0.122.0",
    "after": "0.123.0",
    "note": "Near panes include moving vehicle sides, launch hulls and tree silhouettes. Lighting and blinds group by building use and floor.",
    "tip": "Compare room lighting and reflected light separately through the business district. Watch the nearest window groups pass at a grazing angle. The short rays approximate silhouettes and cannot match every reflected pixel.",
    "base": "5d618902f5fd",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 16.5,
        "overBudget": 94,
        "frames": 2478
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 79,
        "frames": 1982
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.9,
          "p95Ms": 13.2,
          "overBudget": 16,
          "frames": 2389,
          "systemBusy": 90.1
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 86,
          "frames": 1871,
          "systemBusy": 96.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 16.5,
          "overBudget": 94,
          "frames": 2478,
          "systemBusy": 85.4
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 79,
          "frames": 1982,
          "systemBusy": 95.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 80,
          "frames": 1845,
          "systemBusy": 96.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 3122,
          "systemBusy": 69.9
        }
      ]
    ],
    "render": [
      {
        "draws": 236,
        "triangles": 1048842,
        "estimatedImmutable2DMiB": 41.66
      },
      {
        "draws": 236,
        "triangles": 1048842,
        "estimatedImmutable2DMiB": 42.0
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2619
      },
      "intervals": 2619,
      "median": 6.7,
      "p95": 13.3,
      "missed": 13
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1116
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 543
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 430
      },
      {
        "level": "ultra",
        "p95Ms": 10.2,
        "frames": 545
      }
    ]
  },
  {
    "id": "124",
    "topic": "Mountain pursuit",
    "name": "Cloud shade and surface highlights",
    "demo": "chase",
    "time": 6,
    "release": "0.124.0",
    "before": "0.123.0",
    "after": "0.124.0",
    "note": "Sunlit rock, shaded vegetation, glazing and snow receive a common contrast response. A shoulder on direct specular light reduces bright peaks. The port and river now vary chop across the surface.",
    "tip": "Follow the sun patch across the river and the jet. Compare reflections off the quay and the shaded edge of the snow road in the two other films. Bright-pixel counts include the sky and water as well as the subject.",
    "base": "32c37dd240b5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.2,
        "p95Ms": 16.7,
        "overBudget": 135,
        "frames": 1629
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 111,
        "frames": 1551
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 37,
          "frames": 1905,
          "systemBusy": 85.8
        },
        {
          "medianMs": 13.2,
          "p95Ms": 16.7,
          "overBudget": 135,
          "frames": 1629,
          "systemBusy": 90.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 17,
          "overBudget": 162,
          "frames": 1542,
          "systemBusy": 92.8
        }
      ],
      [
        {
          "medianMs": 13.2,
          "p95Ms": 16.7,
          "overBudget": 91,
          "frames": 1665,
          "systemBusy": 91.7
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 111,
          "frames": 1551,
          "systemBusy": 92.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 176,
          "frames": 1460,
          "systemBusy": 96.1
        }
      ]
    ],
    "render": [
      {
        "draws": 206,
        "triangles": 2712936,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 206,
        "triangles": 2712936,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1563
      },
      "intervals": 1563,
      "median": 13.3,
      "p95": 16.7,
      "missed": 127
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 539
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 425
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 255
      },
      {
        "level": "ultra",
        "p95Ms": 23.1,
        "frames": 249
      }
    ]
  },
  {
    "id": "125",
    "topic": "Mountain pursuit",
    "name": "Projected detail and the 94-pair gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.125.0",
    "before": "0.124.0",
    "after": "0.125.0",
    "note": "Screen-space limits adjust distant boughs and window hardware. The offline gallery adds fifteen matched comparisons and updated playable examples.",
    "tip": "Compare tree detail at the bend and watch the handoff while flying. Time the desktop demonstration separately from capture. The geometry policy does not measure device heat or memory pressure.",
    "base": "f3b94e516d88",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 93,
        "frames": 1624
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 17,
        "frames": 1907
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 16,
          "frames": 2038,
          "systemBusy": 85.3
        },
        {
          "medianMs": 13.3,
          "p95Ms": 19.8,
          "overBudget": 204,
          "frames": 1420,
          "systemBusy": 99.7
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 93,
          "frames": 1624,
          "systemBusy": 90.9
        }
      ],
      [
        {
          "medianMs": 10.2,
          "p95Ms": 13.5,
          "overBudget": 28,
          "frames": 1720,
          "systemBusy": 92
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 17,
          "frames": 1907,
          "systemBusy": 81.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 44,
          "frames": 2015,
          "systemBusy": 72.5
        }
      ]
    ],
    "render": [
      {
        "draws": 206,
        "triangles": 2712936,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 204,
        "triangles": 2572852,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1075,
        "medium": 480
      },
      "intervals": 1555,
      "median": 13.3,
      "p95": 16.7,
      "missed": 226
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 7,
        "frames": 700
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 550
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 289
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 281
      }
    ]
  },
  {
    "id": "126",
    "topic": "Mountain pursuit",
    "name": "Recessed walls above the river",
    "demo": "chase",
    "time": 4.9,
    "release": "0.126.0",
    "before": "0.125.0",
    "after": "0.126.0",
    "note": "Slanted ribs cut through the upper terraces. Narrow slots and shadowed lips break up the slope without adding triangles.",
    "tip": "Follow the upper right lip at 4.9 s. At 0.4 s the change reaches farther along the snow line. Look through the opening at 6 s and compare the outline and depth views. The broad lower shelf remains visible.",
    "base": "876e87405afd",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 54,
        "frames": 2085
      },
      {
        "medianMs": 10,
        "p95Ms": 13.5,
        "overBudget": 41,
        "frames": 1895
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 34,
          "frames": 2081,
          "systemBusy": 80.7
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 99,
          "frames": 1799,
          "systemBusy": 84.8
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 54,
          "frames": 2085,
          "systemBusy": 73.1
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 41,
          "frames": 1895,
          "systemBusy": 86.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 38,
          "frames": 1846,
          "systemBusy": 89.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 22,
          "frames": 2225,
          "systemBusy": 72.3
        }
      ]
    ],
    "render": [
      {
        "draws": 197,
        "triangles": 2451329,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 197,
        "triangles": 2451329,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2368
      },
      "intervals": 2368,
      "median": 6.7,
      "p95": 13.3,
      "missed": 23
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 864
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 775
      },
      {
        "level": "high",
        "p95Ms": 16.3,
        "frames": 356
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 325
      }
    ]
  },
  {
    "id": "127",
    "topic": "Mountain pursuit",
    "name": "Rockfall fans along the banks",
    "demo": "chase",
    "time": 9.8,
    "release": "0.127.0",
    "before": "0.126.0",
    "after": "0.127.0",
    "note": "The existing stones now grade from coarse inland blocks into finer debris at the river. Gaps between fans expose the bank, with occasional upright stones at the waterline.",
    "tip": "At 9.8 s follow the gaps between blocks on the right bank. At 16.7 s inspect the smaller stone groups on the dark left shoulder. The size pattern follows the same joint field used by the bedrock.",
    "base": "98e105a47bb1",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 13.3,
        "overBudget": 32,
        "frames": 2367
      },
      {
        "medianMs": 6.8,
        "p95Ms": 13.3,
        "overBudget": 40,
        "frames": 2375
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.1,
          "overBudget": 11,
          "frames": 2641,
          "systemBusy": 69.7
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 48,
          "frames": 2304,
          "systemBusy": 48
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 32,
          "frames": 2367,
          "systemBusy": 52.2
        }
      ],
      [
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 15,
          "frames": 2348,
          "systemBusy": 77.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 22,
          "frames": 2547,
          "systemBusy": 58.5
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 40,
          "frames": 2375,
          "systemBusy": 48.5
        }
      ]
    ],
    "render": [
      {
        "draws": 214,
        "triangles": 2581713,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 214,
        "triangles": 2581713,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2361
      },
      "intervals": 2361,
      "median": 6.8,
      "p95": 13.3,
      "missed": 42
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1445,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 7,
        "frames": 871
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 646
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 382
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 394
      }
    ]
  },
  {
    "id": "128",
    "topic": "Mountain pursuit",
    "name": "Aligned cliff and gravel materials",
    "demo": "chase",
    "time": 0.4,
    "release": "0.128.0",
    "before": "0.127.0",
    "after": "0.128.0",
    "note": "Bedding, fractured rock and gravel share a world-space projection. The near bank shows a finer scale, with exposed ledges blending into gravel on the shallower margins.",
    "tip": "Inspect the right shoulder above the wing at 0.4 s and the passing bank at 9.8 s. Track a slab edge against its surrounding gravel in motion. Channel views still include the scene color transform, atmosphere and other visible layers.",
    "base": "33ce8289f5b5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 13.1,
        "overBudget": 33,
        "frames": 2408
      },
      {
        "medianMs": 6.8,
        "p95Ms": 13.3,
        "overBudget": 43,
        "frames": 2413
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 7,
          "frames": 2655,
          "systemBusy": 64.5
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.1,
          "overBudget": 33,
          "frames": 2408,
          "systemBusy": 48.4
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 43,
          "frames": 2417,
          "systemBusy": 49.1
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 17,
          "frames": 2061,
          "systemBusy": 83
        },
        {
          "medianMs": 9.6,
          "p95Ms": 13.2,
          "overBudget": 21,
          "frames": 2345,
          "systemBusy": 64.4
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 43,
          "frames": 2413,
          "systemBusy": 43.8
        }
      ]
    ],
    "render": [
      {
        "draws": 218,
        "triangles": 3148841,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 218,
        "triangles": 3148841,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2349
      },
      "intervals": 2349,
      "median": 7,
      "p95": 13.3,
      "missed": 47
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 964
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 811
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 472
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 402
      }
    ]
  },
  {
    "id": "129",
    "topic": "Mountain pursuit",
    "name": "Snow chutes and damp seams",
    "demo": "chase",
    "time": 16.7,
    "release": "0.129.0",
    "before": "0.128.0",
    "after": "0.129.0",
    "note": "Broken snow ribbons follow sheltered channels down the mountain. Exposed spurs show bare stone, with darker damp seams at the foot.",
    "tip": "Trace the upper right slope at 16.7 s and compare the gaps at 4.9 s. Check the brightness of the snow and the darker seams in the roughness and cross-light views.",
    "base": "22856def11fe",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 23,
        "frames": 2474
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 11,
        "frames": 2414
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 10,
          "frames": 2310,
          "systemBusy": 80.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 23,
          "frames": 2474,
          "systemBusy": 57.5
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 14,
          "frames": 2340,
          "systemBusy": 66.9
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 15,
          "frames": 2505,
          "systemBusy": 62.2
        },
        {
          "medianMs": 9.8,
          "p95Ms": 13.4,
          "overBudget": 17,
          "frames": 2299,
          "systemBusy": 69.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2414,
          "systemBusy": 60.8
        }
      ]
    ],
    "render": [
      {
        "draws": 224,
        "triangles": 2794137,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 224,
        "triangles": 2794137,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2075
      },
      "intervals": 2075,
      "median": 10,
      "p95": 13.6,
      "missed": 51
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 1220,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 843
      },
      {
        "level": "medium",
        "p95Ms": 10.3,
        "frames": 567
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 268
      },
      {
        "level": "ultra",
        "p95Ms": 23.3,
        "frames": 255
      }
    ]
  },
  {
    "id": "130",
    "topic": "Mountain pursuit",
    "name": "Mixed-age stands and clearings",
    "demo": "chase",
    "time": 2.6,
    "release": "0.130.0",
    "before": "0.129.0",
    "after": "0.130.0",
    "note": "Low saplings and groups of mature crowns vary along sheltered shoulders. Warmer stands interrupt the long green bands and the rock chutes stay open.",
    "tip": "Compare the left bank at 2.6 s and the distant tree line through the gap at 6 s. At 16.7 s look at the spaces between the saplings and the first tall crowns.",
    "base": "2c98d2c59649",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.2,
        "overBudget": 13,
        "frames": 2632
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 16,
        "frames": 2118
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.8,
          "p95Ms": 13.3,
          "overBudget": 20,
          "frames": 2344,
          "systemBusy": 71.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 15,
          "frames": 2662,
          "systemBusy": 48.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 13,
          "frames": 2632,
          "systemBusy": 50.7
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 34,
          "frames": 1928,
          "systemBusy": 84.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 13,
          "frames": 2348,
          "systemBusy": 71.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 16,
          "frames": 2118,
          "systemBusy": 74.9
        }
      ]
    ],
    "render": [
      {
        "draws": 214,
        "triangles": 3232247,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 214,
        "triangles": 3163314,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2019,
        "medium": 420
      },
      "intervals": 2439,
      "median": 6.7,
      "p95": 13.4,
      "missed": 44
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 991,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 830
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 738
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 450
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 385
      }
    ]
  },
  {
    "id": "131",
    "topic": "Port flight",
    "name": "Weathered rock at the tide line",
    "demo": "coast",
    "time": 0.6,
    "release": "0.131.0",
    "before": "0.130.0",
    "after": "0.131.0",
    "note": "Eroded projections emerge from the surveyed waterline below a broken salt band. Dark wet bases contrast with dry faces and the two shores have different profiles.",
    "tip": "Start at 0.6 s and follow the foot of the right cliff toward the channel. Compare the much lower broken rock on the left and the dry upper face at 1.5 s.",
    "base": "d84d8e849d1a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 3468
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 6,
        "frames": 3014
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.5,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3856,
          "systemBusy": 69.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3468,
          "systemBusy": 68.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2837,
          "systemBusy": 80.8
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 4035,
          "systemBusy": 60.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 6,
          "frames": 3014,
          "systemBusy": 77.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 3088,
          "systemBusy": 73.4
        }
      ]
    ],
    "render": [
      {
        "draws": 282,
        "triangles": 2770611,
        "estimatedImmutable2DMiB": 41.67
      },
      {
        "draws": 286,
        "triangles": 2810131,
        "estimatedImmutable2DMiB": 42.0
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2881
      },
      "intervals": 2881,
      "median": 6.7,
      "p95": 10.1,
      "missed": 3
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.6,
        "frames": 1090
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 689
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 604
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 538
      }
    ]
  },
  {
    "id": "132",
    "topic": "Port flight",
    "name": "A sheltered landing before the city",
    "demo": "coast",
    "time": 1.5,
    "release": "0.132.0",
    "before": "0.131.0",
    "after": "0.132.0",
    "note": "Four low workshops, pitched roofs and planted edges lead from the wooded inlet into the quay. A stepped walk connects the landing to the old port promenade.",
    "tip": "Follow the left edge into the port at 1.5 s. Look for the opening through the trees, alternating roof heights, pier posts and the lower walk leading to the first street.",
    "base": "3def5acea009",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 23,
        "frames": 2546
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.2,
        "overBudget": 9,
        "frames": 3048
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 100,
          "frames": 1833,
          "systemBusy": 99.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 27,
          "frames": 2560,
          "systemBusy": 83.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 23,
          "frames": 2546,
          "systemBusy": 82.9
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 48,
          "frames": 1989,
          "systemBusy": 99.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.2,
          "overBudget": 9,
          "frames": 3048,
          "systemBusy": 77.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3818,
          "systemBusy": 59.2
        }
      ]
    ],
    "render": [
      {
        "draws": 286,
        "triangles": 2243362,
        "estimatedImmutable2DMiB": 41.67
      },
      {
        "draws": 292,
        "triangles": 2248318,
        "estimatedImmutable2DMiB": 42.0
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3000
      },
      "intervals": 3000,
      "median": 6.6,
      "p95": 13.3,
      "missed": 29
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1185
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 800
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 625
      },
      {
        "level": "ultra",
        "p95Ms": 13.6,
        "frames": 414
      }
    ]
  },
  {
    "id": "133",
    "topic": "Port flight",
    "name": "Distinct plots and podiums by district",
    "demo": "coast",
    "time": 5.8,
    "release": "0.133.0",
    "before": "0.132.0",
    "after": "0.133.0",
    "note": "The old port has narrower frontages, the business district mixes tall curved and rectangular buildings, and the marina has lower setbacks. The original three landmarks keep their dimensions.",
    "tip": "Compare the old port at 2.55 s, the tower group at 5.8 s and the rounded marina at 9.1 s. Try to identify each district from its silhouette before checking the colored frames.",
    "base": "97eb8997a5ba",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.4,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 3799
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 3277
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4303,
          "systemBusy": 54.5
        },
        {
          "medianMs": 6.4,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3799,
          "systemBusy": 57.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3523,
          "systemBusy": 57.4
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3277,
          "systemBusy": 71.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 11,
          "frames": 2915,
          "systemBusy": 81.6
        },
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3895,
          "systemBusy": 52.7
        }
      ]
    ],
    "render": [
      {
        "draws": 238,
        "triangles": 1012874,
        "estimatedImmutable2DMiB": 41.67
      },
      {
        "draws": 244,
        "triangles": 1019450,
        "estimatedImmutable2DMiB": 42.06
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4043
      },
      "intervals": 4043,
      "median": 3.4,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 1,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1154
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 911
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 790
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 694
      }
    ]
  },
  {
    "id": "134",
    "topic": "Port flight",
    "name": "Blue glass, warm masonry and metal",
    "demo": "coast",
    "time": 6.5,
    "release": "0.134.0",
    "before": "0.133.0",
    "after": "0.134.0",
    "note": "Cool curtain walls contrast with opaque warm walls. Mineral joints, sill shadows and alloy spandrels stay aligned to the existing floor grid.",
    "tip": "At 3.9 s compare the rounded blue tower on the left with its shorter warm neighbor. At 6.5 s watch how sky and warm rooms occupy different bays through the turn. The reflection uses the existing sky and district proxy, with the same limitations at occlusions.",
    "base": "765425bf56f0",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.5,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3786
      },
      {
        "medianMs": 6.5,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3662
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3656,
          "systemBusy": 70.4
        },
        {
          "medianMs": 6.5,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3786,
          "systemBusy": 59.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3490,
          "systemBusy": 65.7
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3854,
          "systemBusy": 66.4
        },
        {
          "medianMs": 6.5,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3662,
          "systemBusy": 62.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3488,
          "systemBusy": 65.4
        }
      ]
    ],
    "render": [
      {
        "draws": 244,
        "triangles": 1041842,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 244,
        "triangles": 1041842,
        "estimatedImmutable2DMiB": 42.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2935
      },
      "intervals": 2935,
      "median": 6.7,
      "p95": 10,
      "missed": 9
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 19,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1027
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 690
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 627
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 515
      }
    ]
  },
  {
    "id": "135",
    "topic": "Port flight",
    "name": "Shop thresholds, awnings and service bays",
    "demo": "coast",
    "time": 6.5,
    "release": "0.135.0",
    "before": "0.134.0",
    "after": "0.135.0",
    "note": "Working shops and service shutters sit behind a paved approach. Planted seating areas flank the entrances, leaving the center clear. Mooring hardware follows the existing landings.",
    "tip": "Look below the nearest right building at 6.5 s. Compare the awning lengths, shuttered bays and open paving as the bridge passes. Contact patches are baked into the kit. They do not replace dynamic shadows.",
    "base": "0e9d795708da",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 92,
        "frames": 1848
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 80,
        "frames": 1813
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 97,
          "frames": 1881,
          "systemBusy": 100
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 92,
          "frames": 1848,
          "systemBusy": 99.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.6,
          "overBudget": 45,
          "frames": 1932,
          "systemBusy": 98.1
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 80,
          "frames": 1813,
          "systemBusy": 100
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 112,
          "frames": 1744,
          "systemBusy": 99.7
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 38,
          "frames": 2062,
          "systemBusy": 93.3
        }
      ]
    ],
    "render": [
      {
        "draws": 244,
        "triangles": 1041842,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 253,
        "triangles": 1095146,
        "estimatedImmutable2DMiB": 42.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2152
      },
      "intervals": 2152,
      "median": 9.9,
      "p95": 13.4,
      "missed": 41
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 960
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 532
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 495
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 486
      }
    ]
  },
  {
    "id": "136",
    "topic": "Port flight",
    "name": "Sheltered waves and reflected sunlight",
    "demo": "coast",
    "time": 11.5,
    "release": "0.136.0",
    "before": "0.135.0",
    "after": "0.136.0",
    "note": "Different wave trains cross at sea and soften beside the quay. Each moving stern leaves a short turbulent center inside its longer wake. The sun streak spreads along the view and distant capillary detail fades with the pixel footprint. Reflections fade into the environment at the screen edge.",
    "tip": "Follow the sunlight between 6.5 and 11.5 s, then inspect the water at 17 s. Compare the boat wake and the edge of the nearest building reflection. The low-frequency field uses analytic gravity-wave dispersion and a spatial envelope.",
    "base": "12adb7ca7fb9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 13.4,
        "overBudget": 23,
        "frames": 2409
      },
      {
        "medianMs": 9.7,
        "p95Ms": 13.4,
        "overBudget": 28,
        "frames": 2308
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 27,
          "frames": 2210,
          "systemBusy": 92
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 23,
          "frames": 2409,
          "systemBusy": 79.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 18,
          "frames": 2553,
          "systemBusy": 75
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 40,
          "frames": 2133,
          "systemBusy": 93.9
        },
        {
          "medianMs": 9.7,
          "p95Ms": 13.4,
          "overBudget": 28,
          "frames": 2308,
          "systemBusy": 86.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13,
          "overBudget": 6,
          "frames": 2596,
          "systemBusy": 73.6
        }
      ]
    ],
    "render": [
      {
        "draws": 242,
        "triangles": 1050498,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 242,
        "triangles": 1050498,
        "estimatedImmutable2DMiB": 42.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2401
      },
      "intervals": 2401,
      "median": 6.8,
      "p95": 13.4,
      "missed": 29
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 905
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 542
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 454
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 500
      }
    ]
  },
  {
    "id": "137",
    "topic": "Ice Run",
    "name": "Asymmetric snow loads on conifers",
    "demo": "rally",
    "time": 8.1,
    "release": "0.137.0",
    "before": "0.136.0",
    "after": "0.137.0",
    "note": "The same local snow load changes branch spread, droop and exposed needles on the winter tree kits. Nearby boughs break the roof of the snow bank at different heights.",
    "tip": "Look at the trees on the left at 8.1 s. Follow the gaps under the snowy branches, then check the opposite side at 16.7 s. The sharp study disables motion blur on both builds.",
    "base": "b3c3d91d23e4",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 31,
        "frames": 2580
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 33,
        "frames": 2657
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3139,
          "systemBusy": 89.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 31,
          "frames": 2580,
          "systemBusy": 92.6
        },
        {
          "medianMs": 6.9,
          "p95Ms": 16.6,
          "overBudget": 96,
          "frames": 2143,
          "systemBusy": 98.9
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 28,
          "frames": 2643,
          "systemBusy": 96.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 33,
          "frames": 2657,
          "systemBusy": 93.1
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 65,
          "frames": 2307,
          "systemBusy": 99.5
        }
      ]
    ],
    "render": [
      {
        "draws": 307,
        "triangles": 2704810,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 307,
        "triangles": 2704810,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2254
      },
      "intervals": 2254,
      "median": 6.9,
      "p95": 13.4,
      "missed": 71
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 612
      },
      {
        "level": "medium",
        "p95Ms": 16.6,
        "frames": 438
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 356
      },
      {
        "level": "ultra",
        "p95Ms": 23.3,
        "frames": 327
      }
    ]
  },
  {
    "id": "138",
    "topic": "Ice Run",
    "name": "Compressed tracks and broken ice",
    "demo": "rally",
    "time": 10.4,
    "release": "0.138.0",
    "before": "0.137.0",
    "after": "0.138.0",
    "note": "Wheel pressure opens a polished path through the frost. Powder at the rut edge breaks the reflection, with a softer reflected footprint on scuffed ice.",
    "tip": "At 9.5 s, trace one track from matte snow onto the ice. At 10.4 s, follow the red reflection and the powder on the raised edges. Track history stays in road coordinates.",
    "base": "2675fff592ed",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 5245
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 4547
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.6,
          "overBudget": 0,
          "frames": 5559,
          "systemBusy": 44
        },
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5245,
          "systemBusy": 41.1
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 4,
          "frames": 4664,
          "systemBusy": 53.5
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4648,
          "systemBusy": 62.8
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4547,
          "systemBusy": 58.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3941,
          "systemBusy": 69.6
        }
      ]
    ],
    "render": [
      {
        "draws": 308,
        "triangles": 2600286,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 308,
        "triangles": 2600286,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4282
      },
      "intervals": 4282,
      "median": 3.4,
      "p95": 10,
      "missed": 5
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1097
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 851
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 816
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 795
      }
    ]
  },
  {
    "id": "139",
    "topic": "Ice Run",
    "name": "Wheel shadows and separate powder plumes",
    "demo": "rally",
    "time": 12.8,
    "release": "0.139.0",
    "before": "0.138.0",
    "after": "0.139.0",
    "note": "Contact shades follow the four wheels and break the reflected patch. Faster fine snow separates from heavier clumps. Lateral wind and slip change the wheel-local trajectories.",
    "tip": "Watch the shaded patch under each tire at 9.5 s and the settling plume at 12.8 s. Compare the lamp edges and roadside poles while the car moves.",
    "base": "07e6812ce515",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 4506
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 2,
        "frames": 4390
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4506,
          "systemBusy": 65.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 3,
          "frames": 4137,
          "systemBusy": 65.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4747,
          "systemBusy": 53.9
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 4390,
          "systemBusy": 62.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 3896,
          "systemBusy": 69.1
        },
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4955,
          "systemBusy": 45.2
        }
      ]
    ],
    "render": [
      {
        "draws": 243,
        "triangles": 2040718,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 243,
        "triangles": 2040718,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4303
      },
      "intervals": 4303,
      "median": 3.4,
      "p95": 7,
      "missed": 3
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1170
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 1085
      },
      {
        "level": "high",
        "p95Ms": 6.7,
        "frames": 978
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 951
      }
    ]
  },
  {
    "id": "140",
    "topic": "Mountain pursuit",
    "name": "Projected detail and the 109-pair gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.140.0",
    "before": "0.139.0",
    "after": "0.140.0",
    "note": "Distant rock relief, stones, tree shadows, window hardware and winter branches now scale with projected size. The offline gallery adds 15 release pairs and updates all four demos.",
    "tip": "Compare the right ridge and river opening at 6 s. At 4.9 s watch the sunlit tree above the right wing. Check the port windows and far firs in the two other route comparisons.",
    "base": "97bee628e84d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.2,
        "p95Ms": 16.8,
        "overBudget": 142,
        "frames": 1621
      },
      {
        "medianMs": 13.1,
        "p95Ms": 16.7,
        "overBudget": 95,
        "frames": 1694
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 15,
          "frames": 2074,
          "systemBusy": 82.1
        },
        {
          "medianMs": 13.2,
          "p95Ms": 16.8,
          "overBudget": 142,
          "frames": 1621,
          "systemBusy": 92.6
        },
        {
          "medianMs": 13.1,
          "p95Ms": 20,
          "overBudget": 201,
          "frames": 1591,
          "systemBusy": 87.6
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 15,
          "frames": 2084,
          "systemBusy": 79.4
        },
        {
          "medianMs": 13.1,
          "p95Ms": 16.7,
          "overBudget": 95,
          "frames": 1694,
          "systemBusy": 89.6
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20.1,
          "overBudget": 231,
          "frames": 1416,
          "systemBusy": 95.2
        }
      ]
    ],
    "render": [
      {
        "draws": 206,
        "triangles": 2488395,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 206,
        "triangles": 2441895,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1952
      },
      "intervals": 1952,
      "median": 10,
      "p95": 13.4,
      "missed": 24
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 435
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 390
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 312
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 322
      }
    ]
  },
  {
    "id": "141",
    "topic": "Mountain pursuit",
    "name": "Undercut walls at river level",
    "demo": "chase",
    "time": 0.4,
    "release": "0.141.0",
    "before": "0.140.0",
    "after": "0.141.0",
    "note": "Twelve bedrock spurs extend into the lower valley. Recessed toes, projecting lips and sloping caps cast shadows and appear in the water.",
    "tip": "Watch the near right wall at 0.4 s and the target at 6 s. The first lip profiles still repeat along the bank.",
    "base": "d84fb9d48d16",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10.3,
        "p95Ms": 16.6,
        "overBudget": 80,
        "frames": 1747
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 9,
        "frames": 2203
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 20,
          "overBudget": 212,
          "frames": 2018,
          "systemBusy": 86.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 23,
          "frames": 1912,
          "systemBusy": 80.2
        },
        {
          "medianMs": 10.3,
          "p95Ms": 16.6,
          "overBudget": 80,
          "frames": 1747,
          "systemBusy": 89
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2754,
          "systemBusy": 62.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 59,
          "frames": 2056,
          "systemBusy": 80.1
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 9,
          "frames": 2203,
          "systemBusy": 71.8
        }
      ]
    ],
    "render": [
      {
        "draws": 218,
        "triangles": 3131344,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 221,
        "triangles": 3171664,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1652
      },
      "intervals": 1652,
      "median": 10.3,
      "p95": 16.7,
      "missed": 110
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 705
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 624
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 361
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 315
      }
    ]
  },
  {
    "id": "142",
    "topic": "Mountain pursuit",
    "name": "Oblique fractures and anchored rubble",
    "demo": "chase",
    "time": 9.8,
    "release": "0.142.0",
    "before": "0.141.0",
    "after": "0.142.0",
    "note": "Opposing joint directions interrupt the arch of each river spur. Larger blocks and smaller chips break the foot of the wall.",
    "tip": "Look below the right wing at 9.8 s and follow the broken foot of the next wall. The pale fallen rock still contrasts strongly with the brown parent face.",
    "base": "539ac14a7f6d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 22,
        "frames": 2055
      },
      {
        "medianMs": 6.8,
        "p95Ms": 13.3,
        "overBudget": 11,
        "frames": 2346
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 9,
          "frames": 2318,
          "systemBusy": 77
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 22,
          "frames": 2055,
          "systemBusy": 75.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 60,
          "frames": 1881,
          "systemBusy": 81.7
        }
      ],
      [
        {
          "medianMs": 9.8,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2348,
          "systemBusy": 69.3
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2346,
          "systemBusy": 66.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 27,
          "frames": 2068,
          "systemBusy": 75.3
        }
      ]
    ],
    "render": [
      {
        "draws": 216,
        "triangles": 2470065,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 219,
        "triangles": 2812965,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1700
      },
      "intervals": 1700,
      "median": 13.2,
      "p95": 16.6,
      "missed": 69
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 525
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 517
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 339
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 364
      }
    ]
  },
  {
    "id": "143",
    "topic": "Mountain pursuit",
    "name": "Shared mineral beds and damp edges",
    "demo": "chase",
    "time": 16.7,
    "release": "0.143.0",
    "before": "0.142.0",
    "after": "0.143.0",
    "note": "Wall faces and loose fragments now sample one inclined mineral field. Soil and moss collect on upward ledges. Water darkens the rock and changes the width of its highlights.",
    "tip": "Compare the shadowed left bank with the right ledges at 16.7 s. The toe and broken fragments read more consistently. Some grassy patches remain bright at the opening.",
    "base": "afe6c4f7038e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.5,
        "overBudget": 59,
        "frames": 1955
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 71,
        "frames": 1844
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 49,
          "frames": 1875,
          "systemBusy": 88.8
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 59,
          "frames": 1955,
          "systemBusy": 66.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.5,
          "overBudget": 45,
          "frames": 1916,
          "systemBusy": 74.1
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 14,
          "frames": 2196,
          "systemBusy": 75.1
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 71,
          "frames": 1844,
          "systemBusy": 80.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 74,
          "frames": 1829,
          "systemBusy": 79.1
        }
      ]
    ],
    "render": [
      {
        "draws": 230,
        "triangles": 3052143,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 230,
        "triangles": 3052143,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1751
      },
      "intervals": 1751,
      "median": 10.1,
      "p95": 16.6,
      "missed": 85
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 645
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 446
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 301
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 296
      }
    ]
  },
  {
    "id": "144",
    "topic": "Mountain pursuit",
    "name": "Uneven branch tips and crown gaps",
    "demo": "chase",
    "time": 0.4,
    "release": "0.144.0",
    "before": "0.143.0",
    "after": "0.144.0",
    "note": "Near conifers flex away from the trunk by branch depth and tree position. Small clustered openings separate the needle sprays as a tree passes the wing.",
    "tip": "Inspect the pine on the right at 0.4 s with motion blur disabled, then watch the approach to 4.9 s. Tall distant crowns still simplify.",
    "base": "cd7e218ecf11",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 199,
        "frames": 1435
      },
      {
        "medianMs": 13.4,
        "p95Ms": 19.9,
        "overBudget": 299,
        "frames": 1398
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 125,
          "frames": 1582,
          "systemBusy": 99.6
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 199,
          "frames": 1435,
          "systemBusy": 100
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 134,
          "frames": 1485,
          "systemBusy": 99.3
        }
      ],
      [
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 299,
          "frames": 1398,
          "systemBusy": 99.8
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 228,
          "frames": 1427,
          "systemBusy": 99.9
        },
        {
          "medianMs": 13.4,
          "p95Ms": 20,
          "overBudget": 302,
          "frames": 1348,
          "systemBusy": 99.4
        }
      ]
    ],
    "render": [
      {
        "draws": 224,
        "triangles": 3514564,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 224,
        "triangles": 3514564,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 161,
        "medium": 1800
      },
      "intervals": 1961,
      "median": 10,
      "p95": 16.6,
      "missed": 93
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 20.1,
        "frames": 359
      },
      {
        "level": "medium",
        "p95Ms": 16.7,
        "frames": 369
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 255
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 239
      }
    ]
  },
  {
    "id": "145",
    "topic": "Mountain pursuit",
    "name": "Broken moss cushions and sheltered ground cover",
    "demo": "chase",
    "time": 6,
    "release": "0.145.0",
    "before": "0.144.0",
    "after": "0.145.0",
    "note": "Short moss clusters break up the bright pads under the pines. Brush gathers in damp patches and thins over open chutes. Leaf litter darkens sheltered shelves.",
    "tip": "Watch the right bank at 6 s. The large yellow-green wedges give way to darker, irregular ground cover. Look for exposed ground as the bank turns at 16.7 s.",
    "base": "81d3e045c96a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 20,
        "frames": 2276
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.3,
        "overBudget": 8,
        "frames": 2290
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 158,
          "frames": 1677,
          "systemBusy": 90
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2470,
          "systemBusy": 62.7
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 20,
          "frames": 2276,
          "systemBusy": 68.9
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 243,
          "frames": 1465,
          "systemBusy": 97.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 1,
          "frames": 2394,
          "systemBusy": 72.5
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2290,
          "systemBusy": 64.3
        }
      ]
    ],
    "render": [
      {
        "draws": 212,
        "triangles": 2825115,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 212,
        "triangles": 2903261,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1983
      },
      "intervals": 1983,
      "median": 10,
      "p95": 13.4,
      "missed": 25
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 698
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 571
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 442
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 365
      }
    ]
  },
  {
    "id": "146",
    "topic": "Port flight",
    "name": "Wave-cut steps at the harbour mouth",
    "demo": "coast",
    "time": 0.6,
    "release": "0.146.0",
    "before": "0.145.0",
    "after": "0.146.0",
    "note": "Cracked aprons break the lower outline of both headlands. The sea leaves a darker splash zone and pale mineral deposits that vary with exposure.",
    "tip": "Trace the edge of the right headland at 0.6 s and the irregular light along the left bank at 1.5 s. The upper wall still has long bedding bands.",
    "base": "bfbab2744a6b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 26,
        "frames": 2117
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 20,
        "frames": 2077
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 26,
          "frames": 2117,
          "systemBusy": 91.7
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 34,
          "frames": 2093,
          "systemBusy": 96.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3206,
          "systemBusy": 72.9
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 20,
          "frames": 2077,
          "systemBusy": 97.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 37,
          "frames": 1918,
          "systemBusy": 99.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 7,
          "frames": 3102,
          "systemBusy": 68.2
        }
      ]
    ],
    "render": [
      {
        "draws": 302,
        "triangles": 2884375,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 306,
        "triangles": 2920895,
        "estimatedImmutable2DMiB": 42.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3765
      },
      "intervals": 3765,
      "median": 6.5,
      "p95": 9.9,
      "missed": 1
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1176
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 850
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 749
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 750
      }
    ]
  },
  {
    "id": "147",
    "topic": "Port flight",
    "name": "Woodland walk and three stepped workshops",
    "demo": "coast",
    "time": 1.5,
    "release": "0.147.0",
    "before": "0.146.0",
    "after": "0.147.0",
    "note": "A timber boardwalk follows the western rock edge into the existing landing. Three small sheds and planted decks ease the change from the conifers to the first block.",
    "tip": "Watch the left shore at 1.5 s. The first roof now appears before the original landing, followed by smaller roof breaks at the woodland edge.",
    "base": "7dafab47ec78",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.5,
        "overBudget": 71,
        "frames": 1975
      },
      {
        "medianMs": 10,
        "p95Ms": 16.8,
        "overBudget": 132,
        "frames": 1828
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 95,
          "frames": 1912,
          "systemBusy": 100
        },
        {
          "medianMs": 10,
          "p95Ms": 16.5,
          "overBudget": 71,
          "frames": 1975,
          "systemBusy": 100
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 43,
          "frames": 1990,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.8,
          "overBudget": 132,
          "frames": 1828,
          "systemBusy": 100
        },
        {
          "medianMs": 10,
          "p95Ms": 16.8,
          "overBudget": 128,
          "frames": 1738,
          "systemBusy": 100
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 35,
          "frames": 2215,
          "systemBusy": 96.1
        }
      ]
    ],
    "render": [
      {
        "draws": 300,
        "triangles": 2350022,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 306,
        "triangles": 2359742,
        "estimatedImmutable2DMiB": 42.01
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2923
      },
      "intervals": 2923,
      "median": 6.7,
      "p95": 10.1,
      "missed": 12
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1065
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 641
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 516
      },
      {
        "level": "ultra",
        "p95Ms": 10.2,
        "frames": 564
      }
    ]
  },
  {
    "id": "148",
    "topic": "Port flight",
    "name": "Working roofs, stepped towers and open courts",
    "demo": "coast",
    "time": 3.9,
    "release": "0.148.0",
    "before": "0.147.0",
    "after": "0.148.0",
    "note": "Warehouse bays, office setbacks and marina courts now have distinct upper volumes. The original podiums, street openings and three navigation landmarks stay in place.",
    "tip": "Compare the warehouse roofs near the first crossing at 3.9 s. Follow the broad office steps and the open marina wings as the aircraft reaches the sea.",
    "base": "a5091cdf275d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 33,
        "frames": 1866
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 88,
        "frames": 1880
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 5,
          "frames": 2824,
          "systemBusy": 75.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 33,
          "frames": 1866,
          "systemBusy": 98
        },
        {
          "medianMs": 10,
          "p95Ms": 16.5,
          "overBudget": 68,
          "frames": 1935,
          "systemBusy": 97.2
        }
      ],
      [
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 99,
          "frames": 1727,
          "systemBusy": 99.2
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 88,
          "frames": 1880,
          "systemBusy": 99.2
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 79,
          "frames": 2325,
          "systemBusy": 89.7
        }
      ]
    ],
    "render": [
      {
        "draws": 251,
        "triangles": 1062400,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 251,
        "triangles": 1040860,
        "estimatedImmutable2DMiB": 42.06
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3626
      },
      "intervals": 3626,
      "median": 6.6,
      "p95": 10,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1089
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 769
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 654
      },
      {
        "level": "ultra",
        "p95Ms": 10.2,
        "frames": 542
      }
    ]
  },
  {
    "id": "149",
    "topic": "Port flight",
    "name": "Metal edges and weathered facade materials",
    "demo": "coast",
    "time": 6.5,
    "release": "0.149.0",
    "before": "0.148.0",
    "after": "0.149.0",
    "note": "Concrete, clay masonry, anodized edges and glazing respond differently to the same sun. Narrow joints and runoff below sills fade as the bay grid becomes too small to resolve.",
    "tip": "Follow the dark trim on the right tower as it passes into shade. Check the cooler glass near the bridge and the warmer opaque strip beneath each floor.",
    "base": "91a44bdf8402",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 19,
        "frames": 2708
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 27,
        "frames": 2791
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4179,
          "systemBusy": 57.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 19,
          "frames": 2708,
          "systemBusy": 74.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 21,
          "frames": 2402,
          "systemBusy": 86.1
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3669,
          "systemBusy": 62.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 27,
          "frames": 2791,
          "systemBusy": 74.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 78,
          "frames": 1895,
          "systemBusy": 97.8
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 1043870,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 253,
        "triangles": 1043870,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2902
      },
      "intervals": 2902,
      "median": 6.7,
      "p95": 13.2,
      "missed": 17
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 978
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 510
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 440
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 358
      }
    ]
  },
  {
    "id": "150",
    "topic": "Port flight",
    "name": "Recessed suites and moving reflections",
    "demo": "coast",
    "time": 5.8,
    "release": "0.150.0",
    "before": "0.149.0",
    "after": "0.150.0",
    "note": "Office windows share wider bays, blind heights and return walls by floor. Near glass blends the view into the surroundings at shallow angles and at the end of the district.",
    "tip": "Watch the left facade at 6.5 to 7.2 s. Track the reflection between panes and compare the warm suites on the right with the reflection view.",
    "base": "7278363293ca",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.2,
        "overBudget": 10,
        "frames": 2596
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 22,
        "frames": 2474
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 10,
          "frames": 2596,
          "systemBusy": 81.4
        },
        {
          "medianMs": 9.8,
          "p95Ms": 13.4,
          "overBudget": 23,
          "frames": 2312,
          "systemBusy": 92.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2914,
          "systemBusy": 73.1
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 39,
          "frames": 2162,
          "systemBusy": 93.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 22,
          "frames": 2474,
          "systemBusy": 83.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 6,
          "frames": 2559,
          "systemBusy": 83
        }
      ]
    ],
    "render": [
      {
        "draws": 255,
        "triangles": 1044518,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 255,
        "triangles": 1044518,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2038
      },
      "intervals": 2038,
      "median": 10,
      "p95": 13.6,
      "missed": 39
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1052
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 662
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 503
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 541
      }
    ]
  },
  {
    "id": "151",
    "topic": "Port flight",
    "name": "Quay paving and shop thresholds",
    "demo": "coast",
    "time": 6.5,
    "release": "0.151.0",
    "before": "0.150.0",
    "after": "0.151.0",
    "note": "The waterfront now has individual coping stones, paved walks, drainage slots, planted edges and entry paths that match the shop setback.",
    "tip": "At 2.55 s follow the warm path beyond the landing. At 6.5 s trace the paving and entrances under the first tower. At 9.1 s follow the lighter promenade around the planted beds.",
    "base": "4a977dee0bd9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 0,
        "frames": 3790
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 3695
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4247,
          "systemBusy": 51.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3790,
          "systemBusy": 49.7
        },
        {
          "medianMs": 6.5,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3798,
          "systemBusy": 41.6
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3695,
          "systemBusy": 57.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3518,
          "systemBusy": 58.2
        },
        {
          "medianMs": 6.5,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3793,
          "systemBusy": 40.8
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 1043870,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 262,
        "triangles": 1136894,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3442
      },
      "intervals": 3442,
      "median": 6.6,
      "p95": 10,
      "missed": 7
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1133
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 873
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 809
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 785
      }
    ]
  },
  {
    "id": "152",
    "topic": "Ice Run",
    "name": "Rooted winter cuts and uneven snow loads",
    "demo": "rally",
    "time": 8.1,
    "release": "0.152.0",
    "before": "0.151.0",
    "after": "0.152.0",
    "note": "Dark rock breaks through the road cut beneath uneven snow caps. More needles show through the windward edges and the snow load bends individual branch tips.",
    "tip": "Watch the left shoulder at 8.1 s and the dark outcrop to the right at 16.7 s. Compare the sharp shot with moving playback and check both marker lines.",
    "base": "de92f1b292d1",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 21,
        "frames": 2984
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 9,
        "frames": 3407
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 3,
          "frames": 4343,
          "systemBusy": 64.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 21,
          "frames": 2984,
          "systemBusy": 83.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 20,
          "frames": 2985,
          "systemBusy": 82
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4434,
          "systemBusy": 58.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 14,
          "frames": 3018,
          "systemBusy": 83
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3407,
          "systemBusy": 74.1
        }
      ]
    ],
    "render": [
      {
        "draws": 307,
        "triangles": 2415940,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 312,
        "triangles": 2469940,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3016
      },
      "intervals": 3016,
      "median": 6.7,
      "p95": 10.1,
      "missed": 16
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 776
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 599
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 495
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 611
      }
    ]
  },
  {
    "id": "153",
    "topic": "Ice Run",
    "name": "Broken tread edges and canopy shade",
    "demo": "rally",
    "time": 9.5,
    "release": "0.153.0",
    "before": "0.152.0",
    "after": "0.153.0",
    "note": "Wheel history and slip vary the banks of each rut. Frost interrupts the ice gloss and the road takes a cooler tint where the canopy blocks direct light.",
    "tip": "Watch the wheel marks and reflection between 8.1 and 10.4 s, then follow the return to snow at 12.8 s. The roughness view hides the mirror to expose the broken edges.",
    "base": "98d097b2a980",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 11,
        "frames": 3066
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 13,
        "frames": 3039
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 11,
          "frames": 3066,
          "systemBusy": 89.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 3361,
          "systemBusy": 77.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 19,
          "frames": 2945,
          "systemBusy": 86.9
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 19,
          "frames": 2903,
          "systemBusy": 93
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 13,
          "frames": 3039,
          "systemBusy": 89
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3350,
          "systemBusy": 77.3
        }
      ]
    ],
    "render": [
      {
        "draws": 319,
        "triangles": 2438829,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 319,
        "triangles": 2438829,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2418
      },
      "intervals": 2418,
      "median": 6.7,
      "p95": 13.4,
      "missed": 33
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 1,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 934
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 496
      },
      {
        "level": "high",
        "p95Ms": 16.8,
        "frames": 401
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 389
      }
    ]
  },
  {
    "id": "154",
    "topic": "Mountain pursuit",
    "name": "River fragment budgets and repeatability probes",
    "demo": "chase",
    "time": 0.4,
    "release": "0.154.0",
    "before": "0.153.0",
    "after": "0.154.0",
    "note": "Small river fragments taper towards their anchors at distance. Near rocks retain their placements. A source-colour probe separates redraw differences from final screen changes.",
    "tip": "Inspect the nearest recess at 0.4 s and look down the bank towards the next bend. Follow the silhouette while the small debris fades and compare the depth views.",
    "base": "bf7bcc5feb4c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 4,
        "frames": 2500
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 8,
        "frames": 2247
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 10,
          "frames": 2255,
          "systemBusy": 72.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 4,
          "frames": 2500,
          "systemBusy": 60.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 3,
          "frames": 2539,
          "systemBusy": 57.9
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 8,
          "frames": 2247,
          "systemBusy": 73.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 13,
          "frames": 2185,
          "systemBusy": 71.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 9,
          "frames": 2774,
          "systemBusy": 38.5
        }
      ]
    ],
    "render": [
      {
        "draws": 224,
        "triangles": 3641100,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 224,
        "triangles": 3361920,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2798
      },
      "intervals": 2798,
      "median": 6.7,
      "p95": 10,
      "missed": 5
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 228,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1048
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 898
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 557
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 489
      }
    ]
  },
  {
    "id": "155",
    "topic": "Mountain pursuit",
    "name": "Route detail limits and the 124-pair gallery",
    "demo": "chase",
    "time": 6,
    "release": "0.155.0",
    "before": "0.154.0",
    "after": "0.155.0",
    "note": "The three routes use projected distances for rock fragments, tree shadows, winter tips and facade detail. The quay reuses the full tile buffer and stops drawing the section behind the approach.",
    "tip": "Watch the lead aircraft through the opening at 6 s. Compare the nearest rocks at 0.4 and 4.9 s, then check the branch tips, glass and pavement in the additional routes.",
    "base": "9212c3be44ca",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 9.9,
        "overBudget": 1,
        "frames": 3061
      },
      {
        "medianMs": 6.7,
        "p95Ms": 9.9,
        "overBudget": 2,
        "frames": 3144
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 7.1,
          "overBudget": 0,
          "frames": 3227,
          "systemBusy": 32.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3061,
          "systemBusy": 29.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2919,
          "systemBusy": 33.4
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 2,
          "frames": 3144,
          "systemBusy": 39
        },
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3167,
          "systemBusy": 34.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2878,
          "systemBusy": 30.1
        }
      ]
    ],
    "render": [
      {
        "draws": 212,
        "triangles": 2605721,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 212,
        "triangles": 2580581,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2851
      },
      "intervals": 2851,
      "median": 6.7,
      "p95": 10,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1582,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1102
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 956
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 573
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 510
      }
    ]
  },
  {
    "id": "156",
    "topic": "Mountain pursuit",
    "name": "Fins, shelves and fans on both banks",
    "demo": "chase",
    "time": 0.4,
    "release": "0.156.0",
    "before": "0.155.0",
    "after": "0.156.0",
    "note": "Twelve river sites now carry three distinct profiles. Tall fins lean into the valley, broken shelves return under a lip and low fans run into the water.",
    "tip": "Start below the right pine. Look to the left at 7.7 s, then follow the low shelf at 12 s. Check the opening and lead jet at 6 s.",
    "base": "cdb27def74a0",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.6,
        "p95Ms": 20,
        "overBudget": 479,
        "frames": 1255
      },
      {
        "medianMs": 15.0,
        "p95Ms": 23.4,
        "overBudget": 432,
        "frames": 1228
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.4,
          "p95Ms": 23.3,
          "overBudget": 271,
          "frames": 1287,
          "systemBusy": 100
        },
        {
          "medianMs": 13.5,
          "p95Ms": 20,
          "overBudget": 417,
          "frames": 1296,
          "systemBusy": 100
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 479,
          "frames": 1255,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 15.0,
          "p95Ms": 23.4,
          "overBudget": 432,
          "frames": 1228,
          "systemBusy": 100
        },
        {
          "medianMs": 13.5,
          "p95Ms": 20,
          "overBudget": 375,
          "frames": 1283,
          "systemBusy": 100
        },
        {
          "medianMs": 16.6,
          "p95Ms": 23.4,
          "overBudget": 550,
          "frames": 1171,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 224,
        "triangles": 3318120,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 224,
        "triangles": 3313260,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 5,
        "medium": 1852
      },
      "intervals": 1857,
      "median": 10,
      "p95": 16.6,
      "missed": 80
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 20.1,
        "frames": 365
      },
      {
        "level": "medium",
        "p95Ms": 16.7,
        "frames": 350
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 236
      },
      {
        "level": "ultra",
        "p95Ms": 63.4,
        "frames": 139
      }
    ]
  },
  {
    "id": "157",
    "topic": "Mountain pursuit",
    "name": "Fractures across the river ledges",
    "demo": "chase",
    "time": 7.7,
    "release": "0.157.0",
    "before": "0.156.0",
    "after": "0.157.0",
    "note": "Long inclined joints now split the lip and crest while shorter cuts stop within the face. Each wall keeps a connected mesh. The rubble follows its new triangles.",
    "tip": "Follow the left wall at 7.7 and 12 s. Compare the upper break on the right at 0.4 and 4.9 s.",
    "base": "4b6d51c6114c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 20,
        "overBudget": 273,
        "frames": 1411
      },
      {
        "medianMs": 16.7,
        "p95Ms": 27.3,
        "overBudget": 550,
        "frames": 1099
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 273,
          "frames": 1411,
          "systemBusy": 92.6
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 344,
          "frames": 1343,
          "systemBusy": 98.3
        },
        {
          "medianMs": 13.4,
          "p95Ms": 20,
          "overBudget": 351,
          "frames": 1336,
          "systemBusy": 94.9
        }
      ],
      [
        {
          "medianMs": 16.7,
          "p95Ms": 30,
          "overBudget": 606,
          "frames": 1010,
          "systemBusy": 99.9
        },
        {
          "medianMs": 16.7,
          "p95Ms": 27.3,
          "overBudget": 550,
          "frames": 1099,
          "systemBusy": 100
        },
        {
          "medianMs": 16.4,
          "p95Ms": 20,
          "overBudget": 387,
          "frames": 1274,
          "systemBusy": 98.8
        }
      ]
    ],
    "render": [
      {
        "draws": 237,
        "triangles": 2415169,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 237,
        "triangles": 2470369,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 640,
        "medium": 1020
      },
      "intervals": 1660,
      "median": 10.1,
      "p95": 16.8,
      "missed": 181
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 436
      },
      {
        "level": "medium",
        "p95Ms": 16.7,
        "frames": 341
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 220
      },
      {
        "level": "ultra",
        "p95Ms": 23.4,
        "frames": 222
      }
    ]
  },
  {
    "id": "158",
    "topic": "Mountain pursuit",
    "name": "Mineral grain follows the river dip",
    "demo": "chase",
    "time": 16.7,
    "release": "0.158.0",
    "before": "0.157.0",
    "after": "0.158.0",
    "note": "Mineral layers turn with the local wall slope and cross the attached stone. Fractures at intermediate scale interrupt broad bands and fade with distance.",
    "tip": "Watch the right wall at 16.7 s. Compare the left wall at 7.7 s, then check the alternate light and the three isolated channels.",
    "base": "e58bcee82bae",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.5,
        "p95Ms": 20,
        "overBudget": 424,
        "frames": 1268
      },
      {
        "medianMs": 16.2,
        "p95Ms": 20.1,
        "overBudget": 398,
        "frames": 1263
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.4,
          "p95Ms": 23.3,
          "overBudget": 377,
          "frames": 1312,
          "systemBusy": 94.1
        },
        {
          "medianMs": 16.5,
          "p95Ms": 20,
          "overBudget": 424,
          "frames": 1268,
          "systemBusy": 100
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 313,
          "frames": 1367,
          "systemBusy": 95.5
        }
      ],
      [
        {
          "medianMs": 16.6,
          "p95Ms": 23.3,
          "overBudget": 464,
          "frames": 1199,
          "systemBusy": 99.8
        },
        {
          "medianMs": 16.2,
          "p95Ms": 20.1,
          "overBudget": 398,
          "frames": 1263,
          "systemBusy": 100
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 236,
          "frames": 1482,
          "systemBusy": 86.4
        }
      ]
    ],
    "render": [
      {
        "draws": 230,
        "triangles": 2854029,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 230,
        "triangles": 2854029,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1654,
        "medium": 354
      },
      "intervals": 2008,
      "median": 10,
      "p95": 16.7,
      "missed": 141
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 553
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 606
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 377
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 385
      }
    ]
  },
  {
    "id": "159",
    "topic": "Mountain pursuit",
    "name": "Broken rock at the waterline",
    "demo": "chase",
    "time": 9.8,
    "release": "0.159.0",
    "before": "0.158.0",
    "after": "0.159.0",
    "note": "Three grades of debris follow the parent joints. Gravel sits low, shear plates tilt with the bank and wedges hold the larger contacts. Pockets darken according to shelter and stone structure.",
    "tip": "Follow the right toe at 9.8 s and compare the lower right bank at 4.9 s. Inspect the instanced fragments in the depth views.",
    "base": "28227f82a31c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.5,
        "p95Ms": 20,
        "overBudget": 446,
        "frames": 1339
      },
      {
        "medianMs": 16.6,
        "p95Ms": 20.2,
        "overBudget": 524,
        "frames": 1257
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 89,
          "frames": 1852,
          "systemBusy": 79
        },
        {
          "medianMs": 16.5,
          "p95Ms": 20,
          "overBudget": 446,
          "frames": 1339,
          "systemBusy": 86.6
        },
        {
          "medianMs": 16.7,
          "p95Ms": 23.4,
          "overBudget": 668,
          "frames": 1104,
          "systemBusy": 99.4
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 20,
          "overBudget": 218,
          "frames": 1702,
          "systemBusy": 79.4
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20.2,
          "overBudget": 524,
          "frames": 1257,
          "systemBusy": 95.2
        },
        {
          "medianMs": 16.7,
          "p95Ms": 23.4,
          "overBudget": 613,
          "frames": 1127,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 219,
        "triangles": 2612609,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 222,
        "triangles": 2582369,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1162,
        "medium": 540
      },
      "intervals": 1702,
      "median": 10.1,
      "p95": 16.7,
      "missed": 148
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 482
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 406
      },
      {
        "level": "high",
        "p95Ms": 23.2,
        "frames": 241
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 238
      }
    ]
  },
  {
    "id": "160",
    "topic": "Mountain pursuit",
    "name": "Wind-shaped tree crowns",
    "demo": "chase",
    "time": 0.4,
    "release": "0.160.0",
    "before": "0.159.0",
    "after": "0.160.0",
    "note": "Eight additional editable trees give young leaders, mature conifers and storm-damaged crowns distinct asymmetry. The original root frame, wind timing and shadow geometry are shared.",
    "tip": "Follow the foreground trees at 0.4 s and compare gaps against the sky near 4.9 s. Review the stills with camera blur disabled.",
    "base": "73d17f9d0a67",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 227,
        "frames": 1422
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 193,
        "frames": 1467
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 87,
          "frames": 1606,
          "systemBusy": 93.4
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 227,
          "frames": 1422,
          "systemBusy": 96.6
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 327,
          "frames": 1366,
          "systemBusy": 98.3
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 155,
          "frames": 1497,
          "systemBusy": 95.8
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 193,
          "frames": 1467,
          "systemBusy": 95.9
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 187,
          "frames": 1587,
          "systemBusy": 86.7
        }
      ]
    ],
    "render": [
      {
        "draws": 227,
        "triangles": 3333660,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 227,
        "triangles": 3598776,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 523,
        "medium": 1260
      },
      "intervals": 1783,
      "median": 10,
      "p95": 16.7,
      "missed": 158
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 546
      },
      {
        "level": "medium",
        "p95Ms": 10.2,
        "frames": 444
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 281
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 267
      }
    ]
  },
  {
    "id": "161",
    "topic": "Mountain pursuit",
    "name": "Sheltered groves above the channel",
    "demo": "chase",
    "time": 6,
    "release": "0.161.0",
    "before": "0.160.0",
    "after": "0.161.0",
    "note": "Trees and shrubs take root on the actual fractured mesh. A shared shelter field breaks up litter on sloping ledges and reserves a clear chute through each grove.",
    "tip": "Inspect the bend at 6 s. Check rooted shrubs and the open centre of each stand at 4.9 and 16.7 s.",
    "base": "a99a8ab3cf21",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 163,
        "frames": 1595
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 234,
        "frames": 1509
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 67,
          "frames": 1854,
          "systemBusy": 83.6
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 163,
          "frames": 1595,
          "systemBusy": 86.6
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 144,
          "frames": 1658,
          "systemBusy": 82.7
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 106,
          "frames": 1658,
          "systemBusy": 82.3
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 234,
          "frames": 1509,
          "systemBusy": 87.7
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 164,
          "frames": 1633,
          "systemBusy": 82.2
        }
      ]
    ],
    "render": [
      {
        "draws": 215,
        "triangles": 2775863,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 223,
        "triangles": 2782985,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1710
      },
      "intervals": 1710,
      "median": 13.2,
      "p95": 16.7,
      "missed": 133
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 541
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 442
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 311
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 295
      }
    ]
  },
  {
    "id": "162",
    "topic": "Port flight",
    "name": "Eroded headland and sheltered tide pools",
    "demo": "coast",
    "time": 0.6,
    "release": "0.162.0",
    "before": "0.161.0",
    "after": "0.162.0",
    "note": "Exposed and sheltered banks now use different dips, crest heights and wet returns. Rock ledges fall below the water surface in pockets along the inlet.",
    "tip": "Follow the right headland at 0.6 s into the turn at 1.5 s. Inspect the crest against the clay view and the low waterline in roughness.",
    "base": "fa15e0d6e001",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 5,
        "frames": 3203
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 3029
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 12,
          "frames": 3658,
          "systemBusy": 62.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 3203,
          "systemBusy": 61.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.4,
          "overBudget": 57,
          "frames": 2920,
          "systemBusy": 68.5
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3308,
          "systemBusy": 64.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 19,
          "frames": 2864,
          "systemBusy": 76
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 3029,
          "systemBusy": 63.9
        }
      ]
    ],
    "render": [
      {
        "draws": 321,
        "triangles": 3009695,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 321,
        "triangles": 3038911,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3542
      },
      "intervals": 3542,
      "median": 6.6,
      "p95": 9.9,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1067
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 704
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 628
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 718
      }
    ]
  },
  {
    "id": "163",
    "topic": "Port flight",
    "name": "Terraces and workshop access",
    "demo": "coast",
    "time": 1.5,
    "release": "0.163.0",
    "before": "0.162.0",
    "after": "0.163.0",
    "note": "Planted terraces meet the three workshop backs. Worn deck boards, separate ridge caps, awnings and posts draw the route to the pier. The trees above use the asymmetric nursery.",
    "tip": "Trace the dock past the three roofs at 1.5 s and watch the open passage at 2.55 s. Compare the woodland silhouettes on approach.",
    "base": "e30668fb188e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3443
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3309
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.5,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3880,
          "systemBusy": 52.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3443,
          "systemBusy": 53.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3428,
          "systemBusy": 54.1
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3351,
          "systemBusy": 60.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3309,
          "systemBusy": 52.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 40,
          "frames": 2578,
          "systemBusy": 75.8
        }
      ]
    ],
    "render": [
      {
        "draws": 315,
        "triangles": 2468038,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 321,
        "triangles": 2666316,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3441
      },
      "intervals": 3441,
      "median": 6.6,
      "p95": 10,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1123
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 700
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 441
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 666
      }
    ]
  },
  {
    "id": "164",
    "topic": "Port flight",
    "name": "District rooflines and open courts",
    "demo": "coast",
    "time": 3.9,
    "release": "0.164.0",
    "before": "0.163.0",
    "after": "0.164.0",
    "note": "Adjoining warehouse roofs, offset office towers and terraced marina wings share their plot footprints. End blocks step down to the channel. The reflection profile follows the same volumes.",
    "tip": "Compare silhouettes at 3.9 s in clay, pass the business landmark and follow the staggered end blocks near 11.5 s.",
    "base": "662d5c76d0e5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.3,
        "overBudget": 2,
        "frames": 2992
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 3085
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 26,
          "frames": 2992,
          "systemBusy": 75.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.3,
          "overBudget": 2,
          "frames": 2992,
          "systemBusy": 63.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3275,
          "systemBusy": 57.5
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 3085,
          "systemBusy": 68
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 3097,
          "systemBusy": 65.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 3130,
          "systemBusy": 61.7
        }
      ]
    ],
    "render": [
      {
        "draws": 262,
        "triangles": 1141768,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 259,
        "triangles": 1149880,
        "estimatedImmutable2DMiB": 42.06
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3094
      },
      "intervals": 3094,
      "median": 6.7,
      "p95": 10.1,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1162
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 762
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 623
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 540
      }
    ]
  },
  {
    "id": "165",
    "topic": "Port flight",
    "name": "Window returns and paired floors",
    "demo": "coast",
    "time": 6.5,
    "release": "0.165.0",
    "before": "0.164.0",
    "after": "0.165.0",
    "note": "A second reveal shades the room behind a fixed mullion. Paired floors share light circuits. A separate reflection rolls off bright solar peaks and follows the viewing ray.",
    "tip": "Track the corner between 5.8 and 7.7 s. The frame stays with the opening while its reflection crosses the pane.",
    "base": "99f344760299",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 5,
        "frames": 2906
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 12,
        "frames": 2718
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3688,
          "systemBusy": 57.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2906,
          "systemBusy": 68.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 16,
          "frames": 2809,
          "systemBusy": 72.6
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 16,
          "frames": 2957,
          "systemBusy": 71.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 12,
          "frames": 2718,
          "systemBusy": 76
        },
        {
          "medianMs": 6.9,
          "p95Ms": 13.4,
          "overBudget": 30,
          "frames": 2325,
          "systemBusy": 80.8
        }
      ]
    ],
    "render": [
      {
        "draws": 259,
        "triangles": 1148534,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 259,
        "triangles": 1148534,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2728
      },
      "intervals": 2728,
      "median": 6.7,
      "p95": 12.7,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1169
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 718
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 508
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 483
      }
    ]
  },
  {
    "id": "166",
    "topic": "Port flight",
    "name": "Shaded shopfronts and a gradual detail transition",
    "demo": "coast",
    "time": 9.1,
    "release": "0.166.0",
    "before": "0.165.0",
    "after": "0.166.0",
    "note": "Setback loading bays, awnings and low planting add depth along occupied streets. The measured jumps at two facade boundaries now use a shared transition across all parts of a building.",
    "tip": "Follow the edge of the right wing at 5.8 and 9.1 s. Check the opening between each pair of awnings and the continuous road under the bridges.",
    "base": "f131832fd127",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3486
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 3463
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3439,
          "systemBusy": 65.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3486,
          "systemBusy": 58.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3306,
          "systemBusy": 59.2
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3403,
          "systemBusy": 59.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 3218,
          "systemBusy": 64.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3463,
          "systemBusy": 51.3
        }
      ]
    ],
    "render": [
      {
        "draws": 255,
        "triangles": 1110654,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 264,
        "triangles": 1169622,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3697
      },
      "intervals": 3697,
      "median": 6.6,
      "p95": 10,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 52,
        "peak": 1
      },
      {
        "count": 2,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.8,
        "frames": 1138
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 669
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 743
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 741
      }
    ]
  },
  {
    "id": "167",
    "topic": "Ice Run",
    "name": "Loaded winter branches and broken shelves",
    "demo": "rally",
    "time": 5,
    "release": "0.167.0",
    "before": "0.166.0",
    "after": "0.167.0",
    "note": "Connected rock sections carry a separate narrow crust across the snow bank. Wind exposure and crown height change branch deflection and the amount of snow on individual sprays.",
    "tip": "Inspect the road edge at 5 s without blur. Compare the bright shelf, dark rock seam and gaps in the loaded trees near 8.1 and 12 s.",
    "base": "1361d16a963b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 9,
        "frames": 3405
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 7,
        "frames": 3607
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 14,
          "frames": 3209,
          "systemBusy": 83.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 28,
          "frames": 2891,
          "systemBusy": 85.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3405,
          "systemBusy": 73.4
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 15,
          "frames": 3091,
          "systemBusy": 82
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 51,
          "frames": 2382,
          "systemBusy": 93.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3607,
          "systemBusy": 62.9
        }
      ]
    ],
    "render": [
      {
        "draws": 312,
        "triangles": 2301013,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 317,
        "triangles": 2337193,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3205
      },
      "intervals": 3205,
      "median": 6.6,
      "p95": 10.1,
      "missed": 25
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.2,
        "frames": 687
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 526
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 614
      },
      {
        "level": "ultra",
        "p95Ms": 13.2,
        "frames": 636
      }
    ]
  },
  {
    "id": "168",
    "topic": "Ice Run",
    "name": "Ice between the wheel tracks",
    "demo": "rally",
    "time": 10.4,
    "release": "0.168.0",
    "before": "0.167.0",
    "after": "0.168.0",
    "note": "A shared ice field breaks up polished tracks, scuffed islands and reflected markers. Existing wheel pressure and load control the wet core and displaced lip without affecting grip.",
    "tip": "Inspect the transition at 9.5 and 10.4 s. Compare the isolated surface channels and the live brake and steering samples.",
    "base": "c57c0c3d179a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 23,
        "frames": 3136
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 30,
        "frames": 3166
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 6,
          "frames": 4340,
          "systemBusy": 61.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 23,
          "frames": 3136,
          "systemBusy": 73.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 16.4,
          "overBudget": 91,
          "frames": 2301,
          "systemBusy": 93
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 30,
          "frames": 3166,
          "systemBusy": 77.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 14,
          "frames": 3529,
          "systemBusy": 70.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 3069,
          "systemBusy": 77.4
        }
      ]
    ],
    "render": [
      {
        "draws": 318,
        "triangles": 2304727,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 318,
        "triangles": 2304727,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2140
      },
      "intervals": 2140,
      "median": 9.9,
      "p95": 13.5,
      "missed": 65
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 7,
        "frames": 833
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 614
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 413
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 453
      }
    ]
  },
  {
    "id": "169",
    "topic": "Mountain pursuit",
    "name": "Projected near branches and repeatable frame probes",
    "demo": "chase",
    "time": 6,
    "release": "0.169.0",
    "before": "0.168.0",
    "after": "0.169.0",
    "note": "Detailed branches follow an independent projected width. Complete scarp runs behind a 215 m guard can leave the draw range. Distant crowns and the Ultra reference stay intact.",
    "tip": "Check branches around 6 s and the late approach at 16.7 s. Compare camera, HUD and frame recovery independently from timing.",
    "base": "22601ed3df9e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.6,
        "p95Ms": 19.9,
        "overBudget": 426,
        "frames": 1300
      },
      {
        "medianMs": 13.4,
        "p95Ms": 16.7,
        "overBudget": 310,
        "frames": 1393
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.2,
          "p95Ms": 16.7,
          "overBudget": 89,
          "frames": 1695,
          "systemBusy": 88.1
        },
        {
          "medianMs": 16.6,
          "p95Ms": 19.9,
          "overBudget": 426,
          "frames": 1300,
          "systemBusy": 98.4
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 458,
          "frames": 1297,
          "systemBusy": 97.1
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 196,
          "frames": 1440,
          "systemBusy": 97.5
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.7,
          "overBudget": 310,
          "frames": 1393,
          "systemBusy": 96.5
        },
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 407,
          "frames": 1362,
          "systemBusy": 96.5
        }
      ]
    ],
    "render": [
      {
        "draws": 223,
        "triangles": 2782985,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 223,
        "triangles": 2765513,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1401
      },
      "intervals": 1401,
      "median": 13.4,
      "p95": 16.8,
      "missed": 278
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 445
      },
      {
        "level": "medium",
        "p95Ms": 10.2,
        "frames": 537
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 266
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 248
      }
    ]
  },
  {
    "id": "170",
    "topic": "Port flight",
    "name": "Projected feature widths and host integration",
    "demo": "coast",
    "time": 11.5,
    "release": "0.170.0",
    "before": "0.169.0",
    "after": "0.170.0",
    "note": "The runtime accepts measured widths for crown sprays, stone plates, facade frames and winter boughs. Each uses the active drawing buffer and camera projection, preserving the user switches and the Ultra reference.",
    "tip": "Watch the near facades through 11.5 s. Check the other two routes and the cumulative comparison before adjusting the widths.",
    "base": "dee52542e6c1",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 75,
        "frames": 1935
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 43,
        "frames": 2037
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 7,
          "frames": 2346,
          "systemBusy": 87.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 75,
          "frames": 1935,
          "systemBusy": 95.9
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 103,
          "frames": 1922,
          "systemBusy": 95.7
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 16,
          "frames": 2162,
          "systemBusy": 91.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 43,
          "frames": 2037,
          "systemBusy": 92.6
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 82,
          "frames": 1903,
          "systemBusy": 92.4
        }
      ]
    ],
    "render": [
      {
        "draws": 251,
        "triangles": 1125426,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 251,
        "triangles": 1125426,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1920
      },
      "intervals": 1920,
      "median": 10,
      "p95": 13.4,
      "missed": 37
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 786
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 482
      },
      {
        "level": "high",
        "p95Ms": 13.6,
        "frames": 387
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 382
      }
    ]
  },
  {
    "id": "171",
    "topic": "Mountain pursuit",
    "name": "A lower spur at the left bend",
    "demo": "chase",
    "time": 7.7,
    "release": "0.171.0",
    "before": "0.170.0",
    "after": "0.171.0",
    "note": "Cut a hollow across the upper fin, extended a lower spur into the left bank and resampled the shelf vegetation on the new surface.",
    "tip": "Track the left edge against the treetops as the wing passes. The shoulder comes into view before the recess behind the crest.",
    "base": "70b3ddee5208",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.4,
        "p95Ms": 16.8,
        "overBudget": 262,
        "frames": 1408
      },
      {
        "medianMs": 13.4,
        "p95Ms": 16.7,
        "overBudget": 293,
        "frames": 1427
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 262,
          "frames": 1408,
          "systemBusy": 94.6
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 148,
          "frames": 1559,
          "systemBusy": 80.4
        },
        {
          "medianMs": 13.4,
          "p95Ms": 17.1,
          "overBudget": 385,
          "frames": 1339,
          "systemBusy": 93.4
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 207,
          "frames": 1469,
          "systemBusy": 89.3
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.7,
          "overBudget": 293,
          "frames": 1427,
          "systemBusy": 87.5
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 509,
          "frames": 1239,
          "systemBusy": 99.5
        }
      ]
    ],
    "render": [
      {
        "draws": 256,
        "triangles": 2596290,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 253,
        "triangles": 2601180,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 301,
        "medium": 1507
      },
      "intervals": 1808,
      "median": 10,
      "p95": 16.7,
      "missed": 144
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1906,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 433
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 370
      },
      {
        "level": "high",
        "p95Ms": 20.1,
        "frames": 236
      },
      {
        "level": "ultra",
        "p95Ms": 22.7,
        "frames": 224
      }
    ]
  },
  {
    "id": "172",
    "topic": "Mountain pursuit",
    "name": "Cross fractures and broken returns",
    "demo": "chase",
    "time": 7.7,
    "release": "0.172.0",
    "before": "0.171.0",
    "after": "0.172.0",
    "note": "Broke the broad fin, shelf and fan planes into uneven panels on both banks. The second joint direction continues behind the crest and leaves intact stone between losses.",
    "tip": "Follow the crest past the left wing, then compare the lower shelf and twin tips.",
    "base": "7d1bd50927de",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 210,
        "frames": 1431
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 166,
        "frames": 1478
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.2,
          "p95Ms": 16.6,
          "overBudget": 84,
          "frames": 1681,
          "systemBusy": 87.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 210,
          "frames": 1431,
          "systemBusy": 98.9
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.9,
          "overBudget": 388,
          "frames": 1321,
          "systemBusy": 99.3
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 29,
          "frames": 1821,
          "systemBusy": 83.2
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 166,
          "frames": 1478,
          "systemBusy": 95.3
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 322,
          "frames": 1362,
          "systemBusy": 99.3
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 2601180,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 2608933,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 948,
        "medium": 573
      },
      "intervals": 1521,
      "median": 13.3,
      "p95": 16.9,
      "missed": 299
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1759,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 434
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 393
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 235
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 233
      }
    ]
  },
  {
    "id": "173",
    "topic": "Mountain pursuit",
    "name": "Fault offsets and mineral beds",
    "demo": "chase",
    "time": 7.7,
    "release": "0.173.0",
    "before": "0.172.0",
    "after": "0.173.0",
    "note": "Changed mineral colour and bed thickness along the river. Narrow seams disappear between outcrops and lose contrast as their projected width shrinks.",
    "tip": "Look across the near left face, then compare the broken beds with only geometry or only the material enabled.",
    "base": "f3a173097034",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 2784
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 2640
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3033,
          "systemBusy": 46.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2784,
          "systemBusy": 51.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 16,
          "frames": 2634,
          "systemBusy": 54.3
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3058,
          "systemBusy": 41.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2640,
          "systemBusy": 58.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 7,
          "frames": 2665,
          "systemBusy": 42.2
        }
      ]
    ],
    "render": [
      {
        "draws": 264,
        "triangles": 2608933,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 2608933,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2208
      },
      "intervals": 2208,
      "median": 9.9,
      "p95": 13.4,
      "missed": 27
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 860,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1018
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 702
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 516
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 408
      }
    ]
  },
  {
    "id": "174",
    "topic": "Mountain pursuit",
    "name": "Runoff channels and supported river debris",
    "demo": "chase",
    "time": 4.9,
    "release": "0.174.0",
    "before": "0.173.0",
    "after": "0.174.0",
    "note": "Linked the darkening, roughness and relief of wet rock to two runoff paths. Gravel, flat plates and wedges turn with the joint and slope.",
    "tip": "Look at pockets between the right-hand wedges and the wet return around the bend.",
    "base": "78db9099692e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 8,
        "frames": 2412
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 11,
        "frames": 2493
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3056,
          "systemBusy": 48.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2412,
          "systemBusy": 67
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 4,
          "frames": 2262,
          "systemBusy": 65.7
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 5,
          "frames": 2464,
          "systemBusy": 65.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2493,
          "systemBusy": 61.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 31,
          "frames": 1835,
          "systemBusy": 81.3
        }
      ]
    ],
    "render": [
      {
        "draws": 262,
        "triangles": 2566265,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 262,
        "triangles": 2566265,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2023
      },
      "intervals": 2023,
      "median": 10,
      "p95": 13.4,
      "missed": 17
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 777,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 648
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 583
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 348
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 350
      }
    ]
  },
  {
    "id": "175",
    "topic": "Mountain pursuit",
    "name": "Open branch ends through the flight pass",
    "demo": "chase",
    "time": 6,
    "release": "0.175.0",
    "before": "0.174.0",
    "after": "0.175.0",
    "note": "Tapered the outer sprays and cut small gaps in the colour and shadow passes. The distant mesh takes its width at each height from the existing shaped nursery.",
    "tip": "Watch the edge against the river and follow the tree next to the right wing across the bend.",
    "base": "f6c1632cf909",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2725
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 2900
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3137,
          "systemBusy": 41
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2725,
          "systemBusy": 48.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 12,
          "frames": 2554,
          "systemBusy": 56.1
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3012,
          "systemBusy": 38
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2900,
          "systemBusy": 49
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2718,
          "systemBusy": 46.4
        }
      ]
    ],
    "render": [
      {
        "draws": 220,
        "triangles": 2724811,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 220,
        "triangles": 2724811,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2426
      },
      "intervals": 2426,
      "median": 6.7,
      "p95": 13.3,
      "missed": 5
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2052,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2052,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2052,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1608,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 965
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 639
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 425
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 399
      }
    ]
  },
  {
    "id": "176",
    "topic": "Mountain pursuit",
    "name": "Sheltered stands and litter along the slopes",
    "demo": "chase",
    "time": 12,
    "release": "0.176.0",
    "before": "0.175.0",
    "after": "0.176.0",
    "note": "Aligned the conifer groups, lower shrubs and leaf litter with a shared hillside contour. The dry chute stays open. A crown-area limit controls overlapping patches.",
    "tip": "Follow the right slope from the river up through the darker core and younger trees. The green strip breaks at the rock chute.",
    "base": "c6843d398e41",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 2,
        "frames": 2897
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 2800
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3047,
          "systemBusy": 41.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 2897,
          "systemBusy": 35.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 6,
          "frames": 2809,
          "systemBusy": 30.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 13,
          "frames": 2778,
          "systemBusy": 52
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 2987,
          "systemBusy": 36.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 2800,
          "systemBusy": 30.7
        }
      ]
    ],
    "render": [
      {
        "draws": 242,
        "triangles": 2758836,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 242,
        "triangles": 2640039,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2759
      },
      "intervals": 2759,
      "median": 6.7,
      "p95": 10,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1055
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 865
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 538
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 479
      }
    ]
  },
  {
    "id": "177",
    "topic": "Mountain pursuit",
    "name": "Connected gullies and sheltered snow",
    "demo": "chase",
    "time": 16.7,
    "release": "0.177.0",
    "before": "0.176.0",
    "after": "0.177.0",
    "note": "Cut branching channels across the upper flanks. Snow collects inside sheltered gullies and thins on sunlit rock. Root triangles stay protected.",
    "tip": "Trace the snow across the upper third of the valley. The windward wall breaks the snow into patches as the route turns.",
    "base": "86ad99c90105",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 1,
        "frames": 2764
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 3,
        "frames": 2889
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2764,
          "systemBusy": 56.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 2773,
          "systemBusy": 38.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 7,
          "frames": 2596,
          "systemBusy": 46.3
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2945,
          "systemBusy": 41
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2889,
          "systemBusy": 40.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2587,
          "systemBusy": 43.8
        }
      ]
    ],
    "render": [
      {
        "draws": 254,
        "triangles": 3111778,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 254,
        "triangles": 3111778,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2676
      },
      "intervals": 2676,
      "median": 6.7,
      "p95": 10.1,
      "missed": 4
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 707
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 745
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 406
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 439
      }
    ]
  },
  {
    "id": "178",
    "topic": "Port flight",
    "name": "Broken salt benches and a sheltered inlet",
    "demo": "coast",
    "time": 0.6,
    "release": "0.178.0",
    "before": "0.177.0",
    "after": "0.178.0",
    "note": "Split the low notch and interrupted the long coastal seams. The exposed bank has lower scrub, visible roots and a setback beside the pier.",
    "tip": "Look at the right edge at water level, then follow the last trees near the workshops.",
    "base": "5b9aac37ac38",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 3382
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 0,
        "frames": 3220
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3458,
          "systemBusy": 68
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3382,
          "systemBusy": 61.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 2984,
          "systemBusy": 70.4
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 3220,
          "systemBusy": 71.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3547,
          "systemBusy": 60.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.2,
          "overBudget": 6,
          "frames": 3092,
          "systemBusy": 68.5
        }
      ]
    ],
    "render": [
      {
        "draws": 333,
        "triangles": 3354923,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 332,
        "triangles": 2965204,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2955
      },
      "intervals": 2955,
      "median": 6.7,
      "p95": 13.3,
      "missed": 10
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1024
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 743
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 589
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 435
      }
    ]
  },
  {
    "id": "179",
    "topic": "Port flight",
    "name": "Warehouse runs, office atria and open courts",
    "demo": "coast",
    "time": 3.9,
    "release": "0.179.0",
    "before": "0.178.0",
    "after": "0.179.0",
    "note": "Linked stepped warehouse roofs, carved open office atria and set back the marina wings. Reflections sample the same volumes. All three landmarks and the street thresholds retain their positions.",
    "tip": "Read the adjoining port roofs, then the empty centre between office wings and the marina opening to the channel.",
    "base": "1a93f0f55aea",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 4090
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 2,
        "frames": 4382
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4154,
          "systemBusy": 51.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4265,
          "systemBusy": 32.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4090,
          "systemBusy": 35
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4309,
          "systemBusy": 41.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4382,
          "systemBusy": 33.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3568,
          "systemBusy": 53
        }
      ]
    ],
    "render": [
      {
        "draws": 266,
        "triangles": 1208539,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 264,
        "triangles": 1234663,
        "estimatedImmutable2DMiB": 42.06
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3952
      },
      "intervals": 3952,
      "median": 3.5,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1165
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 889
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 799
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 765
      }
    ]
  },
  {
    "id": "180",
    "topic": "Port flight",
    "name": "Brick courses, concrete slabs and rooftop services",
    "demo": "coast",
    "time": 5.8,
    "release": "0.180.0",
    "before": "0.179.0",
    "after": "0.180.0",
    "note": "Aligned masonry courses to floors and sill stains to bays. The exposed trim has a separate metal response. Gutter seams and roof plant break up large flat slabs.",
    "tip": "Compare the warehouse wall, pale concrete and dark roof drainage as the aircraft enters the business district.",
    "base": "061c1d4d7aa1",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4160
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 4165
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4354,
          "systemBusy": 39.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4160,
          "systemBusy": 34.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 2,
          "frames": 4011,
          "systemBusy": 35.8
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4069,
          "systemBusy": 49.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4165,
          "systemBusy": 40
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3833,
          "systemBusy": 45.4
        }
      ]
    ],
    "render": [
      {
        "draws": 266,
        "triangles": 1264298,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 269,
        "triangles": 1273730,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3735
      },
      "intervals": 3735,
      "median": 6.6,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 3,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 1,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 85,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1078
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 723
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 605
      },
      {
        "level": "ultra",
        "p95Ms": 9.9,
        "frames": 682
      }
    ]
  },
  {
    "id": "181",
    "topic": "Port flight",
    "name": "Interior returns behind moving glass",
    "demo": "coast",
    "time": 6.5,
    "release": "0.181.0",
    "before": "0.180.0",
    "after": "0.181.0",
    "note": "Set bay divisions by building use and added visible ceiling, side wall and service-floor depth inside resolved rooms. The reflected sky moves with each panel while light groups stay anchored.",
    "tip": "Follow the lit office corner past the wing. The sky glides over fixed mullions and paired rooms.",
    "base": "c6c45dc6f8f9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 51,
        "frames": 2245
      },
      {
        "medianMs": 9.9,
        "p95Ms": 16.5,
        "overBudget": 68,
        "frames": 2194
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 57,
          "frames": 1959,
          "systemBusy": 96.9
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 22,
          "frames": 2372,
          "systemBusy": 79.1
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 51,
          "frames": 2245,
          "systemBusy": 82.7
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 72,
          "frames": 1978,
          "systemBusy": 96.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 9,
          "frames": 2891,
          "systemBusy": 70.1
        },
        {
          "medianMs": 9.9,
          "p95Ms": 16.5,
          "overBudget": 68,
          "frames": 2194,
          "systemBusy": 86.3
        }
      ]
    ],
    "render": [
      {
        "draws": 265,
        "triangles": 1251518,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 265,
        "triangles": 1251518,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1427,
        "medium": 539
      },
      "intervals": 1966,
      "median": 10,
      "p95": 16.7,
      "missed": 103
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 940
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 506
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 331
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 349
      }
    ]
  },
  {
    "id": "182",
    "topic": "Port flight",
    "name": "From each entrance to the quay",
    "demo": "coast",
    "time": 9.1,
    "release": "0.182.0",
    "before": "0.181.0",
    "after": "0.182.0",
    "note": "Connected door sills, sloping aprons and lowered curbs to the waterfront. Painted crossings stay flat. Warehouses have loading pads and the office and marina approaches have planted edges.",
    "tip": "Follow the crossings between planted pits and the marked paths to entrance ramps.",
    "base": "92f6fd90618b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 6,
        "frames": 2593
      },
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 42,
        "frames": 2266
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 10,
          "frames": 2843,
          "systemBusy": 74.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 6,
          "frames": 2593,
          "systemBusy": 74.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.5,
          "overBudget": 67,
          "frames": 2416,
          "systemBusy": 82.1
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 42,
          "frames": 2266,
          "systemBusy": 84
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 15,
          "frames": 2686,
          "systemBusy": 75
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 74,
          "frames": 1968,
          "systemBusy": 93.5
        }
      ]
    ],
    "render": [
      {
        "draws": 261,
        "triangles": 1215618,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 270,
        "triangles": 1238778,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2022,
        "medium": 420
      },
      "intervals": 2442,
      "median": 6.7,
      "p95": 13.4,
      "missed": 47
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 3,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 3,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 1,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 894
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 479
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 341
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 397
      }
    ]
  },
  {
    "id": "183",
    "topic": "Ice Run",
    "name": "Broken winter shelves and branch snow",
    "demo": "rally",
    "time": 8.1,
    "release": "0.183.0",
    "before": "0.182.0",
    "after": "0.183.0",
    "note": "Cut a second fracture across the roadside rock and seated the toe below the terrain. Snow accumulates by exposure on individual boughs. Gaps use the same clipping in the depth pass.",
    "tip": "Track the cap below the first pole, the shadow falling across the verge and the gaps in the lower branches.",
    "base": "34fb00c336fe",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 13.1,
        "overBudget": 31,
        "frames": 3035
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 20,
        "frames": 2935
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 3,
          "frames": 4232,
          "systemBusy": 65.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 61,
          "frames": 2395,
          "systemBusy": 93.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.1,
          "overBudget": 31,
          "frames": 3035,
          "systemBusy": 85.7
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 20,
          "frames": 2935,
          "systemBusy": 88.1
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.8,
          "overBudget": 2,
          "frames": 4253,
          "systemBusy": 63.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 25,
          "frames": 3141,
          "systemBusy": 75.8
        }
      ]
    ],
    "render": [
      {
        "draws": 317,
        "triangles": 2548953,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 317,
        "triangles": 2548953,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1745,
        "medium": 480
      },
      "intervals": 2225,
      "median": 6.8,
      "p95": 13.4,
      "missed": 78
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.2,
        "frames": 602
      },
      {
        "level": "medium",
        "p95Ms": 23.4,
        "frames": 332
      },
      {
        "level": "high",
        "p95Ms": 30,
        "frames": 279
      },
      {
        "level": "ultra",
        "p95Ms": 26.7,
        "frames": 312
      }
    ]
  },
  {
    "id": "184",
    "topic": "Ice Run",
    "name": "Powder, compacted tracks and clear ice",
    "demo": "rally",
    "time": 10.4,
    "release": "0.184.0",
    "before": "0.183.0",
    "after": "0.184.0",
    "note": "Used the wheel history to shape loose ridges and compressed snow. The reflector and road share the same polished patches. Distant grain and spray are toned down.",
    "tip": "Track the grooves through the ice, then check the shadow behind the bumper and the spray under steering and braking.",
    "base": "a9109ae76f26",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 9.9,
        "overBudget": 6,
        "frames": 4082
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 11,
        "frames": 3516
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3485,
          "systemBusy": 79.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 6,
          "frames": 4132,
          "systemBusy": 64.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 6,
          "frames": 4082,
          "systemBusy": 61.6
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3858,
          "systemBusy": 69.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 40,
          "frames": 2850,
          "systemBusy": 86.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 3516,
          "systemBusy": 70.2
        }
      ]
    ],
    "render": [
      {
        "draws": 318,
        "triangles": 2487955,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 318,
        "triangles": 2487955,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3124
      },
      "intervals": 3124,
      "median": 6.6,
      "p95": 10.1,
      "missed": 14
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 2,
        "peak": 1
      },
      {
        "count": 1,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 744
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 593
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 495
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 555
      }
    ]
  },
  {
    "id": "185",
    "topic": "Mountain pursuit",
    "name": "Physical surface sizes across three routes",
    "demo": "chase",
    "time": 7.7,
    "release": "0.185.0",
    "before": "0.184.0",
    "after": "0.185.0",
    "note": "Added metre-based formation, seam and facade sizes, a stable per-root cover fraction and projected detail thresholds. Verified the original and enhanced recordings on each route.",
    "tip": "Compare the cliff and spray silhouettes, then check the inlet and winter road in the full-route report.",
    "base": "fcca9b6bd2f2",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 13.4,
        "overBudget": 23,
        "frames": 2293
      },
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 53,
        "frames": 1994
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 32,
          "frames": 2295,
          "systemBusy": 67.9
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 22,
          "frames": 2294,
          "systemBusy": 63.2
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 23,
          "frames": 2293,
          "systemBusy": 64
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 53,
          "frames": 1994,
          "systemBusy": 78.8
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 50,
          "frames": 1977,
          "systemBusy": 76.8
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 18,
          "frames": 2287,
          "systemBusy": 61.9
        }
      ]
    ],
    "render": [
      {
        "draws": 264,
        "triangles": 2583369,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 2583369,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2390
      },
      "intervals": 2390,
      "median": 6.7,
      "p95": 13.3,
      "missed": 10
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 111,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 533
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 694
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 342
      },
      {
        "level": "ultra",
        "p95Ms": 16.8,
        "frames": 298
      }
    ]
  },
  {
    "id": "186",
    "topic": "Mountain pursuit",
    "name": "A divided crest at the left bend",
    "demo": "chase",
    "time": 7.7,
    "release": "0.186.0",
    "before": "0.185.0",
    "after": "0.186.0",
    "note": "Carved an oblique saddle in the leading fin. A lower lip exposes the rear rib as the aircraft approaches the left bend.",
    "tip": "Follow the cap below the pine from 7.35 to 7.95 s. Check the dark cut against the second rib in the clay and depth views.",
    "base": "2c6068a6db3d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.4,
        "p95Ms": 19.9,
        "overBudget": 368,
        "frames": 1334
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 190,
        "frames": 1438
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 10,
          "frames": 2290,
          "systemBusy": 70.7
        },
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 325,
          "frames": 1333,
          "systemBusy": 99.9
        },
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 368,
          "frames": 1334,
          "systemBusy": 99.9
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.5,
          "overBudget": 51,
          "frames": 1886,
          "systemBusy": 73.9
        },
        {
          "medianMs": 13.4,
          "p95Ms": 20,
          "overBudget": 332,
          "frames": 1333,
          "systemBusy": 96.4
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 190,
          "frames": 1438,
          "systemBusy": 95.6
        }
      ]
    ],
    "render": [
      {
        "draws": 264,
        "triangles": 2583369,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 2590218,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2309
      },
      "intervals": 2309,
      "median": 6.8,
      "p95": 13.3,
      "missed": 5
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 2158,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 664
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 530
      },
      {
        "level": "high",
        "p95Ms": 16.8,
        "frames": 289
      },
      {
        "level": "ultra",
        "p95Ms": 13.5,
        "frames": 392
      }
    ]
  },
  {
    "id": "187",
    "topic": "Mountain pursuit",
    "name": "Dipping fracture planes on both banks",
    "demo": "chase",
    "time": 14.25,
    "release": "0.187.0",
    "before": "0.186.0",
    "after": "0.187.0",
    "note": "Broke the right bank into leaning plates, cut intersecting grooves across the left spur and turned fallen slabs along local bedding.",
    "tip": "Follow the right edge at 14.25 s. Check the nearby cut below the left shoulder at 7.7 s and the plate fan below the right bank at 4.9 s.",
    "base": "268233b2939f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10.1,
        "p95Ms": 16.7,
        "overBudget": 108,
        "frames": 1763
      },
      {
        "medianMs": 10.1,
        "p95Ms": 16.6,
        "overBudget": 89,
        "frames": 1785
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 4,
          "frames": 2829,
          "systemBusy": 50.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 116,
          "frames": 1847,
          "systemBusy": 73
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 108,
          "frames": 1763,
          "systemBusy": 80.5
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 9,
          "frames": 2244,
          "systemBusy": 72
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.6,
          "overBudget": 89,
          "frames": 1785,
          "systemBusy": 78.8
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.6,
          "overBudget": 67,
          "frames": 1781,
          "systemBusy": 81.6
        }
      ]
    ],
    "render": [
      {
        "draws": 232,
        "triangles": 2642633,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 233,
        "triangles": 2711943,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1485
      },
      "intervals": 1485,
      "median": 13.3,
      "p95": 16.7,
      "missed": 159
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 4353,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 596
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 576
      },
      {
        "level": "high",
        "p95Ms": 16.8,
        "frames": 271
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 251
      }
    ]
  },
  {
    "id": "188",
    "topic": "Mountain pursuit",
    "name": "Ridges cut by branching snow gullies",
    "demo": "chase",
    "time": 6,
    "release": "0.188.0",
    "before": "0.187.0",
    "after": "0.188.0",
    "note": "Extended the high channels into broken ribs across the valley. The same drainage field shapes the coastal hills and catches snow on the winter range.",
    "tip": "Read the upper snowline against the sky, then follow the shadow in each gully to its lower opening.",
    "base": "f308ea72a4c2",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 2,
        "frames": 2528
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 0,
        "frames": 2556
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 2688,
          "systemBusy": 58.6
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 7,
          "frames": 2329,
          "systemBusy": 61.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 2,
          "frames": 2528,
          "systemBusy": 50.7
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2835,
          "systemBusy": 48.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 2556,
          "systemBusy": 58.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 10,
          "frames": 2393,
          "systemBusy": 60.3
        }
      ]
    ],
    "render": [
      {
        "draws": 216,
        "triangles": 2963378,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 216,
        "triangles": 2963378,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2499
      },
      "intervals": 2499,
      "median": 6.7,
      "p95": 13.3,
      "missed": 4
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 357,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 860
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 776
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 398
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 455
      }
    ]
  },
  {
    "id": "189",
    "topic": "Port flight",
    "name": "Fracture patina and moisture at the inlet",
    "demo": "coast",
    "time": 0.6,
    "release": "0.189.0",
    "before": "0.188.0",
    "after": "0.189.0",
    "note": "Separated cool recessed rock, warmer exposed grain and a rough waterline on the coast and the river. The new finish reuses the three existing scans.",
    "tip": "Look at the lower right wall and the exposed faces above the waterline. Check the light grazing the shelves while the jet banks.",
    "base": "82bcb6b497fa",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 6,
        "frames": 3283
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3405
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.5,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3849,
          "systemBusy": 58.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 6,
          "frames": 3283,
          "systemBusy": 63.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 12,
          "frames": 2897,
          "systemBusy": 69
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3536,
          "systemBusy": 62.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3405,
          "systemBusy": 60.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3328,
          "systemBusy": 57.4
        }
      ]
    ],
    "render": [
      {
        "draws": 342,
        "triangles": 3010444,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 342,
        "triangles": 3010444,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3628
      },
      "intervals": 3628,
      "median": 6.6,
      "p95": 10,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1113
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 857
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 624
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 544
      }
    ]
  },
  {
    "id": "190",
    "topic": "Mountain pursuit",
    "name": "Heat tint, painted wings and canopy reflections",
    "demo": "chase",
    "time": 2.6,
    "release": "0.190.0",
    "before": "0.189.0",
    "after": "0.190.0",
    "note": "Filtered fine aircraft details at flight distance and varied the heat tint of individual engine rings. The canopy follows the reflected horizon and paint retains a broader highlight.",
    "tip": "Look for a dark rim and separate inner glow on both nozzles. Follow the reflected highlight across the banked wing.",
    "base": "3d22b065e9c4",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2690
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 11,
        "frames": 2521
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2948,
          "systemBusy": 38.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2690,
          "systemBusy": 41
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 4,
          "frames": 2608,
          "systemBusy": 39.9
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 2,
          "frames": 2529,
          "systemBusy": 61.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 2767,
          "systemBusy": 49.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2521,
          "systemBusy": 43.1
        }
      ]
    ],
    "render": [
      {
        "draws": 238,
        "triangles": 3683360,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 238,
        "triangles": 3683360,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2583
      },
      "intervals": 2583,
      "median": 6.7,
      "p95": 10.1,
      "missed": 11
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 224,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 922
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 788
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 485
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 452
      }
    ]
  },
  {
    "id": "191",
    "topic": "Mountain pursuit",
    "name": "Forest openings along drainage lines",
    "demo": "chase",
    "time": 9.8,
    "release": "0.191.0",
    "before": "0.190.0",
    "after": "0.191.0",
    "note": "Grouped age classes using a shared slope and moisture field. Broader overlapping crowns occupy sheltered ground while open gullies expose the underlying stone.",
    "tip": "Look for groups and gaps across the near bank and the pale slope opposite. Follow a clearing as it moves past the camera.",
    "base": "7bb0a97a0327",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 5,
        "frames": 2706
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2878
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2948,
          "systemBusy": 46.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 5,
          "frames": 2706,
          "systemBusy": 40.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 8,
          "frames": 2694,
          "systemBusy": 39.3
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2878,
          "systemBusy": 47.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 11,
          "frames": 2884,
          "systemBusy": 32.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 16,
          "frames": 2363,
          "systemBusy": 56
        }
      ]
    ],
    "render": [
      {
        "draws": 241,
        "triangles": 2996437,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 237,
        "triangles": 2696686,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2653
      },
      "intervals": 2653,
      "median": 6.7,
      "p95": 10.1,
      "missed": 4
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 3358,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 843
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 833
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 502
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 460
      }
    ]
  },
  {
    "id": "192",
    "topic": "Ice Run",
    "name": "Forked boughs and snow pockets",
    "demo": "rally",
    "time": 8.1,
    "release": "0.192.0",
    "before": "0.191.0",
    "after": "0.192.0",
    "note": "Forked long outer edges on near crowns. A shared branch profile carries the snow load and wind phase through the winter detail transition, including the depth pass.",
    "tip": "Watch the gaps at the fir tips, the snow above the branch and the shaded underside as the car passes.",
    "base": "6421da334520",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 5351
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4886
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5351,
          "systemBusy": 46.4
        },
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5125,
          "systemBusy": 41.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 7,
          "frames": 4470,
          "systemBusy": 53.4
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5519,
          "systemBusy": 35
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4886,
          "systemBusy": 46.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4387,
          "systemBusy": 57.3
        }
      ]
    ],
    "render": [
      {
        "draws": 317,
        "triangles": 2548953,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 317,
        "triangles": 2645103,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 5097
      },
      "intervals": 5097,
      "median": 3.3,
      "p95": 6.7,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1088
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 1053
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 912
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 903
      }
    ]
  },
  {
    "id": "193",
    "topic": "Mountain pursuit",
    "name": "Lichen and litter on supported ledges",
    "demo": "chase",
    "time": 0.4,
    "release": "0.193.0",
    "before": "0.192.0",
    "after": "0.193.0",
    "note": "Kept the pale outer edges of moss patches and the darker centres below shrubs on their exact planting triangles. Reused the support on the wind-sheltered inlet.",
    "tip": "Check the green and brown pockets on the river ledges, then compare the slope at the entrance to the port.",
    "base": "6636b2855b9c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2622
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2515
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2997,
          "systemBusy": 40.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2622,
          "systemBusy": 47.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 3,
          "frames": 2541,
          "systemBusy": 53.6
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2819,
          "systemBusy": 39.8
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 17,
          "frames": 2223,
          "systemBusy": 61.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2515,
          "systemBusy": 43.9
        }
      ]
    ],
    "render": [
      {
        "draws": 248,
        "triangles": 3623681,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 3686813,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2321
      },
      "intervals": 2321,
      "median": 6.8,
      "p95": 13.3,
      "missed": 19
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 1096,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2218,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2218,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 936,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 605
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 763
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 419
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 443
      }
    ]
  },
  {
    "id": "194",
    "topic": "Port flight",
    "name": "A low working harbour and two groups of towers",
    "demo": "coast",
    "time": 3.9,
    "release": "0.194.0",
    "before": "0.193.0",
    "after": "0.194.0",
    "note": "Rebuilt the upper blocks above the surveyed slabs. The warehouses have staggered roof lights, the marina steps down to the water and two tower clusters rise above courtyard blocks. Height strips use the same sections as the render.",
    "tip": "Read the change in height between the sheds, the inner canal and the open harbour. Follow the reflected skyline below the flight path.",
    "base": "ea995eb925c7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3832
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4197
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 3,
          "frames": 4385,
          "systemBusy": 37.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3832,
          "systemBusy": 40
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3234,
          "systemBusy": 56
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4377,
          "systemBusy": 37.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4197,
          "systemBusy": 35.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3285,
          "systemBusy": 59.2
        }
      ]
    ],
    "render": [
      {
        "draws": 280,
        "triangles": 1272823,
        "estimatedImmutable2DMiB": 41.68
      },
      {
        "draws": 280,
        "triangles": 1283515,
        "estimatedImmutable2DMiB": 42.06
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3928
      },
      "intervals": 3928,
      "median": 6.5,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1140
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 839
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 738
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 745
      }
    ]
  },
  {
    "id": "195",
    "topic": "Port flight",
    "name": "Brick piers, balcony slabs and inset glass",
    "demo": "coast",
    "time": 5.8,
    "release": "0.195.0",
    "before": "0.194.0",
    "after": "0.195.0",
    "note": "Extended real sills, masonry returns and balcony rails from the two nearest rows. Finish, roughness and recess shading now follow building use, with filtered glints over distant glass.",
    "tip": "Watch for the shadow below a balcony. Rotate the reflected direction at the corner and follow the fixed room behind the glass.",
    "base": "b9cb35456c43",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.5,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 3982
      },
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 3842
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4434,
          "systemBusy": 32.4
        },
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3985,
          "systemBusy": 34.5
        },
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3982,
          "systemBusy": 31.8
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4331,
          "systemBusy": 32.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3948,
          "systemBusy": 40.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3842,
          "systemBusy": 32.3
        }
      ]
    ],
    "render": [
      {
        "draws": 278,
        "triangles": 1301570,
        "estimatedImmutable2DMiB": 41.69
      },
      {
        "draws": 284,
        "triangles": 1309814,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3878
      },
      "intervals": 3878,
      "median": 6.6,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1160
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 869
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 741
      },
      {
        "level": "ultra",
        "p95Ms": 9.9,
        "frames": 729
      }
    ]
  },
  {
    "id": "196",
    "topic": "Port flight",
    "name": "Rooftop services, door shadows and a tidal edge",
    "demo": "coast",
    "time": 9.1,
    "release": "0.196.0",
    "before": "0.195.0",
    "after": "0.196.0",
    "note": "Seated rooftop service banks over the upper slabs and grouped covered entries at the 29 pedestrian approaches. A broken damp strip follows the quay below the fenders.",
    "tip": "Follow the pier edge to a door and then look past the roof parapets. Check the waterline on both sides of the canal.",
    "base": "9f09852d0fcf",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 4034
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4209
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4412,
          "systemBusy": 35.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4034,
          "systemBusy": 33.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 3345,
          "systemBusy": 57.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4343,
          "systemBusy": 33.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4209,
          "systemBusy": 32.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3616,
          "systemBusy": 45.5
        }
      ]
    ],
    "render": [
      {
        "draws": 273,
        "triangles": 1240614,
        "estimatedImmutable2DMiB": 41.69
      },
      {
        "draws": 285,
        "triangles": 1308258,
        "estimatedImmutable2DMiB": 42.02
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3895
      },
      "intervals": 3895,
      "median": 6.5,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 2,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1152
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 853
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 789
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 731
      }
    ]
  },
  {
    "id": "197",
    "topic": "Port flight",
    "name": "Crosswind on the open sea and rough river margins",
    "demo": "coast",
    "time": 17,
    "release": "0.197.0",
    "before": "0.196.0",
    "after": "0.197.0",
    "note": "Mixed two directional wind waves with a shorter train in the lee of piers. Reflections soften toward the bank and fade out at the edge of valid lookup coordinates. River chop follows the measured centreline.",
    "tip": "Follow the changing width of the sun trail, the water under a bridge and the rougher edge at the river bend.",
    "base": "2f476a0b3777",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 1,
        "frames": 3755
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 4172
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4403,
          "systemBusy": 36.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3755,
          "systemBusy": 44
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3389,
          "systemBusy": 51.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4217,
          "systemBusy": 38.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4172,
          "systemBusy": 38.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3315,
          "systemBusy": 55.2
        }
      ]
    ],
    "render": [
      {
        "draws": 113,
        "triangles": 519762,
        "estimatedImmutable2DMiB": 41.69
      },
      {
        "draws": 113,
        "triangles": 519762,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2838
      },
      "intervals": 2838,
      "median": 6.7,
      "p95": 13.3,
      "missed": 11
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1148
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 719
      },
      {
        "level": "high",
        "p95Ms": 13.2,
        "frames": 533
      },
      {
        "level": "ultra",
        "p95Ms": 15,
        "frames": 451
      }
    ]
  },
  {
    "id": "198",
    "topic": "Ice Run",
    "name": "Wheel contact across the frozen stream",
    "demo": "rally",
    "time": 10.4,
    "release": "0.198.0",
    "before": "0.197.0",
    "after": "0.198.0",
    "note": "Linked the width of the exposed ice to wheel load, wind and displaced powder. Scuffed ice scatters the car reflection, the tyres retain a narrow contact shadow and dirty snow stays on the lower body.",
    "tip": "Follow both wheel marks from the first icy patches into packed snow. Inspect the broken red reflection below the rear wheels.",
    "base": "e6e739edcfdb",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 9.9,
        "overBudget": 6,
        "frames": 4189
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 4478
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5139,
          "systemBusy": 51.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 6,
          "frames": 4121,
          "systemBusy": 62.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 6,
          "frames": 4189,
          "systemBusy": 60.5
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5186,
          "systemBusy": 45.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4478,
          "systemBusy": 60.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 10,
          "frames": 3387,
          "systemBusy": 75
        }
      ]
    ],
    "render": [
      {
        "draws": 318,
        "triangles": 2574520,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 318,
        "triangles": 2574520,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4717
      },
      "intervals": 4717,
      "median": 3.4,
      "p95": 6.7,
      "missed": 2
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1092
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 976
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 843
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 814
      }
    ]
  },
  {
    "id": "199",
    "topic": "Ice Run",
    "name": "Sun across fir shadows and airborne snow",
    "demo": "rally",
    "time": 12.8,
    "release": "0.199.0",
    "before": "0.198.0",
    "after": "0.199.0",
    "note": "Softened individual tree shadows, retained cool light across the road and warmed the leading edges of airborne grains with slip. Valley mist tests the active depth buffer and port haze samples the actual city blocks.",
    "tip": "Check the shaded side of the car, powder lit above the wheels and the gaps between long tree shadows. Follow the target from open sky into the valley.",
    "base": "b8ba42d1bed0",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 9.9,
        "overBudget": 2,
        "frames": 3953
      },
      {
        "medianMs": 3.4,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 3807
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4931,
          "systemBusy": 59
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 2,
          "frames": 3953,
          "systemBusy": 65.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 12,
          "frames": 3340,
          "systemBusy": 77
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3807,
          "systemBusy": 72.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3493,
          "systemBusy": 76.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 4,
          "frames": 4027,
          "systemBusy": 59.8
        }
      ]
    ],
    "render": [
      {
        "draws": 251,
        "triangles": 1968162,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 251,
        "triangles": 1968162,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3845
      },
      "intervals": 3845,
      "median": 3.4,
      "p95": 10,
      "missed": 4
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1028
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 824
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 656
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 634
      }
    ]
  },
  {
    "id": "200",
    "topic": "Mountain pursuit",
    "name": "Surface scale across three routes",
    "demo": "chase",
    "time": 7.95,
    "release": "0.200.0",
    "before": "0.199.0",
    "after": "0.200.0",
    "note": "Calibrated the shared sceneDetail profile and its host overrides. Rebuilt the offline gallery, matched two baselines across all three routes and exercised the renderer adapter on a separate host.",
    "tip": "Check the split ridge and low trees on the inside turn. Open the other two routes for the lit window returns and the ice under the wheels.",
    "base": "91dcf5276a87",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 3,
        "frames": 2657
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 3,
        "frames": 2896
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2975,
          "systemBusy": 32.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 2657,
          "systemBusy": 36
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 8,
          "frames": 2505,
          "systemBusy": 45.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2955,
          "systemBusy": 29.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 2896,
          "systemBusy": 28.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 4,
          "frames": 2666,
          "systemBusy": 29.6
        }
      ]
    ],
    "render": [
      {
        "draws": 247,
        "triangles": 2481893,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 247,
        "triangles": 2481893,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2585
      },
      "intervals": 2585,
      "median": 6.7,
      "p95": 10.1,
      "missed": 6
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 1017,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1022
      },
      {
        "level": "medium",
        "p95Ms": 6.9,
        "frames": 844
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 516
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 454
      }
    ]
  },
  {
    "id": "201",
    "topic": "Mountain pursuit",
    "name": "A deep joint behind the left spur",
    "demo": "chase",
    "time": 7.7,
    "release": "0.201.0",
    "before": "0.200.0",
    "after": "0.201.0",
    "note": "Carved through the first crest into a lower bench. The far rib rises across the return to the original terrain seat.",
    "tip": "Follow the front edge at 7.35 s, the opening at 7.7 s and the rear wall at 7.95 s. Check the river and lead aircraft through the turn.",
    "base": "8b4873cd3cf9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.9,
        "overBudget": 264,
        "frames": 1541
      },
      {
        "medianMs": 10.1,
        "p95Ms": 16.7,
        "overBudget": 213,
        "frames": 1707
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 4,
          "frames": 2555,
          "systemBusy": 57.3
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.9,
          "overBudget": 264,
          "frames": 1541,
          "systemBusy": 81.4
        },
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 367,
          "frames": 1349,
          "systemBusy": 92.3
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 18,
          "frames": 2381,
          "systemBusy": 55.4
        },
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 213,
          "frames": 1707,
          "systemBusy": 77.9
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 508,
          "frames": 1270,
          "systemBusy": 94.7
        }
      ]
    ],
    "render": [
      {
        "draws": 263,
        "triangles": 2538021,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 254,
        "triangles": 2533143,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 1189,
        "low": 659
      },
      "intervals": 1848,
      "median": 10,
      "p95": 16.7,
      "missed": 94
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 312,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 1544,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 1544,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 520
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 412
      },
      {
        "level": "high",
        "p95Ms": 20.1,
        "frames": 229
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 224
      }
    ]
  },
  {
    "id": "202",
    "topic": "Mountain pursuit",
    "name": "Paired gullies on the right bank",
    "demo": "chase",
    "time": 7.95,
    "release": "0.202.0",
    "before": "0.201.0",
    "after": "0.202.0",
    "note": "Joined a stepped exposure and a second fan of fallen stone to the right bank. The downstream failures lean back against the earlier dip.",
    "tip": "Follow the two cuts across the bright slope at 7.95 s. Compare the wet toe near 9.8 s and the reversed break at 14.25 s.",
    "base": "48752768830d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.7,
        "overBudget": 97,
        "frames": 1813
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.9,
        "overBudget": 264,
        "frames": 1518
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 6,
          "frames": 2207,
          "systemBusy": 71.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 97,
          "frames": 1813,
          "systemBusy": 69.2
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 318,
          "frames": 1445,
          "systemBusy": 84.8
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 19,
          "frames": 2101,
          "systemBusy": 66.7
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.9,
          "overBudget": 264,
          "frames": 1518,
          "systemBusy": 83.7
        },
        {
          "medianMs": 16.7,
          "p95Ms": 23.4,
          "overBudget": 699,
          "frames": 1131,
          "systemBusy": 96.3
        }
      ]
    ],
    "render": [
      {
        "draws": 241,
        "triangles": 2478641,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 253,
        "triangles": 2686749,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 1193,
        "high": 527
      },
      "intervals": 1720,
      "median": 10,
      "p95": 16.7,
      "missed": 148
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2318,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2318,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2318,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 4610,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.2,
        "frames": 449
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 356
      },
      {
        "level": "high",
        "p95Ms": 20.2,
        "frames": 225
      },
      {
        "level": "ultra",
        "p95Ms": 23.4,
        "frames": 211
      }
    ]
  },
  {
    "id": "203",
    "topic": "Ice Run",
    "name": "A second ridge behind the pass",
    "demo": "rally",
    "time": 12.8,
    "release": "0.203.0",
    "before": "0.202.0",
    "after": "0.203.0",
    "note": "Set a second folded range behind the snow, valley and port routes. The same drainage field exposes ribs and retains snow inside the cuts. Coastal hills retain a lower dry profile.",
    "tip": "Trace the snow recess above the road at 12.8 s. Find the second silhouette through the saddle, then follow its line towards the trees.",
    "base": "9a48d6a2ac91",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13,
        "overBudget": 27,
        "frames": 2587
      },
      {
        "medianMs": 3.5,
        "p95Ms": 10,
        "overBudget": 2,
        "frames": 3782
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4288,
          "systemBusy": 66.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13,
          "overBudget": 27,
          "frames": 2587,
          "systemBusy": 87.1
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 113,
          "frames": 1943,
          "systemBusy": 97.5
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 9.9,
          "overBudget": 2,
          "frames": 3885,
          "systemBusy": 67.6
        },
        {
          "medianMs": 3.5,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3782,
          "systemBusy": 65.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 123,
          "frames": 1854,
          "systemBusy": 98.6
        }
      ]
    ],
    "render": [
      {
        "draws": 251,
        "triangles": 1968162,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 253,
        "triangles": 1984402,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 554,
        "high": 1920
      },
      "intervals": 2474,
      "median": 6.8,
      "p95": 13.3,
      "missed": 43
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.4,
        "frames": 522
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 518
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 559
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 476
      }
    ]
  },
  {
    "id": "204",
    "topic": "Mountain pursuit",
    "name": "Stone beds that end at a fault",
    "demo": "chase",
    "time": 7.7,
    "release": "0.204.0",
    "before": "0.203.0",
    "after": "0.204.0",
    "note": "Turned mineral breaks with the rock plane on both routes. Short seams end at the displaced joint and fade before they become thinner than a pixel. Vary the fold and fade exposed beds across the scan to avoid regular rows on the sunlit bank.",
    "tip": "Look at the large left face near 7.7 s and the return above the water. Rotate the sun to distinguish mineral colour from normal response.",
    "base": "652e7bcc7fc9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 19.9,
        "p95Ms": 26.8,
        "overBudget": 807,
        "frames": 993
      },
      {
        "medianMs": 20,
        "p95Ms": 26.7,
        "overBudget": 825,
        "frames": 956
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 16.6,
          "p95Ms": 23.3,
          "overBudget": 579,
          "frames": 1184,
          "systemBusy": 100
        },
        {
          "medianMs": 19.9,
          "p95Ms": 26.8,
          "overBudget": 807,
          "frames": 993,
          "systemBusy": 100
        },
        {
          "medianMs": 19.9,
          "p95Ms": 30,
          "overBudget": 802,
          "frames": 985,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 16.7,
          "p95Ms": 26.6,
          "overBudget": 761,
          "frames": 1069,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 29.9,
          "overBudget": 842,
          "frames": 959,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 26.7,
          "overBudget": 825,
          "frames": 956,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 269,
        "triangles": 2786247,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 269,
        "triangles": 2786247,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 23,
        "medium": 1020,
        "low": 593
      },
      "intervals": 1636,
      "median": 10.2,
      "p95": 16.8,
      "missed": 155
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.5,
        "frames": 359
      },
      {
        "level": "medium",
        "p95Ms": 20,
        "frames": 305
      },
      {
        "level": "high",
        "p95Ms": 26.7,
        "frames": 188
      },
      {
        "level": "ultra",
        "p95Ms": 30,
        "frames": 175
      }
    ]
  },
  {
    "id": "205",
    "topic": "Port flight",
    "name": "Stone and silt at the waterline",
    "demo": "coast",
    "time": 0.6,
    "release": "0.205.0",
    "before": "0.204.0",
    "after": "0.205.0",
    "note": "Linked damp colour, roughness and surface relief to a single irregular wetting height. Sheltered ledges retain a lighter sediment fringe.",
    "tip": "Follow the boundary across the near inlet wall. Compare the shelf and vertical face under the same light, then turn off water reflections.",
    "base": "3fe7a22cb06b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 9.9,
        "p95Ms": 13.4,
        "overBudget": 54,
        "frames": 2209
      },
      {
        "medianMs": 9.9,
        "p95Ms": 16.5,
        "overBudget": 68,
        "frames": 2165
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 19,
          "frames": 2351,
          "systemBusy": 84.9
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 54,
          "frames": 2209,
          "systemBusy": 76.7
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.5,
          "overBudget": 67,
          "frames": 2182,
          "systemBusy": 79.5
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 16.5,
          "overBudget": 68,
          "frames": 2165,
          "systemBusy": 86.9
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 30,
          "frames": 2074,
          "systemBusy": 83.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 110,
          "frames": 1889,
          "systemBusy": 85.9
        }
      ]
    ],
    "render": [
      {
        "draws": 378,
        "triangles": 2917104,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 378,
        "triangles": 2917104,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2277
      },
      "intervals": 2277,
      "median": 9.9,
      "p95": 13.4,
      "missed": 26
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 898
      },
      {
        "level": "medium",
        "p95Ms": 10.1,
        "frames": 558
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 424
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 389
      }
    ]
  },
  {
    "id": "206",
    "topic": "Mountain pursuit",
    "name": "Dark nozzle collars and weathered paint",
    "demo": "chase",
    "time": 2.6,
    "release": "0.206.0",
    "before": "0.205.0",
    "after": "0.206.0",
    "note": "Separated the hot core from the darker segmented collar. Panel wear changes the paint response, while the car picks up salt near its wheel arches.",
    "tip": "Check the engine rims at 2.6 and 14.25 s. Follow panel joins through a bank and compare the winter rocker panels below the rear lights.",
    "base": "78785d87e7b6",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.9,
        "overBudget": 317,
        "frames": 1472
      },
      {
        "medianMs": 13.3,
        "p95Ms": 20,
        "overBudget": 345,
        "frames": 1438
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 13,
          "frames": 2324,
          "systemBusy": 59.2
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.9,
          "overBudget": 317,
          "frames": 1472,
          "systemBusy": 83.1
        },
        {
          "medianMs": 13.3,
          "p95Ms": 19.9,
          "overBudget": 325,
          "frames": 1470,
          "systemBusy": 80
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 138,
          "frames": 1832,
          "systemBusy": 67.8
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 345,
          "frames": 1438,
          "systemBusy": 85.3
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20.1,
          "overBudget": 593,
          "frames": 1232,
          "systemBusy": 88.6
        }
      ]
    ],
    "render": [
      {
        "draws": 264,
        "triangles": 3742045,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 3742045,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 1618,
        "high": 240
      },
      "intervals": 1858,
      "median": 10,
      "p95": 16.7,
      "missed": 141
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.2,
        "frames": 444
      },
      {
        "level": "medium",
        "p95Ms": 16.7,
        "frames": 338
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 221
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 238
      }
    ]
  },
  {
    "id": "207",
    "topic": "Mountain pursuit",
    "name": "Wooded benches and open chutes",
    "demo": "chase",
    "time": 9.8,
    "release": "0.207.0",
    "before": "0.206.0",
    "after": "0.207.0",
    "note": "Grouped dark adult stands on the sheltered side and shorter crowns along broken edges. The paired gullies and steepest terrain remain bare.",
    "tip": "Trace the break between stand and chute at 7.95 and 9.8 s. Compare the canopy alone against the terrain at two distances.",
    "base": "905c119a495d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 20,
        "overBudget": 353,
        "frames": 1462
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 212,
        "frames": 1562
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10.1,
          "p95Ms": 16.6,
          "overBudget": 86,
          "frames": 1724,
          "systemBusy": 79.2
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 353,
          "frames": 1462,
          "systemBusy": 83.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 343,
          "frames": 1513,
          "systemBusy": 81.5
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 168,
          "frames": 1587,
          "systemBusy": 83
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 212,
          "frames": 1562,
          "systemBusy": 80.3
        },
        {
          "medianMs": 13.4,
          "p95Ms": 19.9,
          "overBudget": 353,
          "frames": 1411,
          "systemBusy": 84.3
        }
      ]
    ],
    "render": [
      {
        "draws": 270,
        "triangles": 3039572,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 272,
        "triangles": 3179657,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 840,
        "medium": 1200
      },
      "intervals": 2040,
      "median": 10,
      "p95": 16.7,
      "missed": 113
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 531
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 416
      },
      {
        "level": "high",
        "p95Ms": 20.1,
        "frames": 258
      },
      {
        "level": "ultra",
        "p95Ms": 20.1,
        "frames": 237
      }
    ]
  },
  {
    "id": "208",
    "topic": "Ice Run",
    "name": "Snow pockets on split fir sprays",
    "demo": "rally",
    "time": 8.1,
    "release": "0.208.0",
    "before": "0.207.0",
    "after": "0.208.0",
    "note": "Cut deeper gaps between asymmetrical tips, keeping each original branch root. Upward shelves carry snow while the underside stays dark.",
    "tip": "Compare the fir on the left at 8.1 s. Follow its edges against the sky and compare the ground shadows, motion blur and bough weather separately.",
    "base": "276a4b7bc2fa",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 5196
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4787
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5196,
          "systemBusy": 42.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4922,
          "systemBusy": 40.8
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.8,
          "overBudget": 6,
          "frames": 4136,
          "systemBusy": 53.2
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5314,
          "systemBusy": 36.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4787,
          "systemBusy": 44.6
        },
        {
          "medianMs": 3.5,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3798,
          "systemBusy": 58.6
        }
      ]
    ],
    "render": [
      {
        "draws": 321,
        "triangles": 2677583,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 321,
        "triangles": 2869883,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4365
      },
      "intervals": 4365,
      "median": 3.4,
      "p95": 6.8,
      "missed": 3
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1121
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 920
      },
      {
        "level": "high",
        "p95Ms": 6.8,
        "frames": 841
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 717
      }
    ]
  },
  {
    "id": "209",
    "topic": "Port flight",
    "name": "Sheltered groves and seasonal quay trees",
    "demo": "coast",
    "time": 1.5,
    "release": "0.209.0",
    "before": "0.208.0",
    "after": "0.209.0",
    "note": "Darker stands gather behind the headland. Drier crowns turn amber, and the quay uses broad irregular trees on the original planting beds. The glass samples the same gaps, tree heights and warm colours as the planted quay.",
    "tip": "Follow the gap above the inlet rocks from 0.86 to 1.5 s. Compare the streets at 3.9 and 5.8 s with the same trees in reflection.",
    "base": "d2a8a416d0db",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.5,
        "p95Ms": 9.9,
        "overBudget": 1,
        "frames": 3787
      },
      {
        "medianMs": 3.6,
        "p95Ms": 6.9,
        "overBudget": 0,
        "frames": 3871
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4381,
          "systemBusy": 35.3
        },
        {
          "medianMs": 6.5,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3787,
          "systemBusy": 38.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 15,
          "frames": 3238,
          "systemBusy": 49.1
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4050,
          "systemBusy": 39.3
        },
        {
          "medianMs": 3.6,
          "p95Ms": 6.9,
          "overBudget": 0,
          "frames": 3871,
          "systemBusy": 41.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3653,
          "systemBusy": 39.6
        }
      ]
    ],
    "render": [
      {
        "draws": 369,
        "triangles": 2404740,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 374,
        "triangles": 2394476,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3645
      },
      "intervals": 3645,
      "median": 6.6,
      "p95": 10,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 250,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1143
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 852
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 673
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 593
      }
    ]
  },
  {
    "id": "210",
    "topic": "Port flight",
    "name": "The port skyline by district",
    "demo": "coast",
    "time": 5.8,
    "release": "0.210.0",
    "before": "0.209.0",
    "after": "0.210.0",
    "note": "Gave the working port long roof monitors, the business core offset crowns and the marina open pergolas. The matching profile follows these silhouettes into the water.",
    "tip": "Compare the three neighbourhoods without glazing. Look through the open terraces at 9.1 s and check the taller roofline and its reflection at 5.8 s.",
    "base": "cf53bf2c212a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3366
      },
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 0,
        "frames": 3754
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4052,
          "systemBusy": 47
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3366,
          "systemBusy": 48
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 24,
          "frames": 2484,
          "systemBusy": 66.6
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4280,
          "systemBusy": 33.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3754,
          "systemBusy": 44.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 19,
          "frames": 3055,
          "systemBusy": 57.1
        }
      ]
    ],
    "render": [
      {
        "draws": 300,
        "triangles": 1376170,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 306,
        "triangles": 1418842,
        "estimatedImmutable2DMiB": 41.4
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3206
      },
      "intervals": 3206,
      "median": 6.6,
      "p95": 13.2,
      "missed": 19
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 68,
        "peak": 59
      },
      {
        "count": 3,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1098
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 804
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 682
      },
      {
        "level": "ultra",
        "p95Ms": 10.1,
        "frames": 637
      }
    ]
  },
  {
    "id": "211",
    "topic": "Port flight",
    "name": "Window returns around the corner",
    "demo": "coast",
    "time": 5.8,
    "release": "0.211.0",
    "before": "0.210.0",
    "after": "0.211.0",
    "note": "Wrapped the corners of near bays with physical returns. Brick, aluminium and terrace openings use different widths. Room lighting groups by floor and neighbouring bays. Roof volumes receive filtered metal screens and inset service glazing.",
    "tip": "Track a corner from 3.9 through 6.5 s. Inspect walls, rooms and glints separately. The room remains on the same side of the frame as the sky slides across the pane.",
    "base": "276746530dd8",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 12,
        "frames": 2813
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.2,
        "overBudget": 6,
        "frames": 2918
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4166,
          "systemBusy": 35.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 12,
          "frames": 2813,
          "systemBusy": 61.2
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 27,
          "frames": 2157,
          "systemBusy": 76.2
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3201,
          "systemBusy": 56.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.2,
          "overBudget": 6,
          "frames": 2918,
          "systemBusy": 57.6
        },
        {
          "medianMs": 6.8,
          "p95Ms": 16.6,
          "overBudget": 79,
          "frames": 2318,
          "systemBusy": 73.9
        }
      ]
    ],
    "render": [
      {
        "draws": 306,
        "triangles": 1418842,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 309,
        "triangles": 1430146,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2167,
        "medium": 420
      },
      "intervals": 2587,
      "median": 6.7,
      "p95": 13.4,
      "missed": 61
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 3,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 3,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 3,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 938
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 534
      },
      {
        "level": "high",
        "p95Ms": 13.5,
        "frames": 442
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 444
      }
    ]
  },
  {
    "id": "212",
    "topic": "Port flight",
    "name": "Canopies, service bays and drain runs",
    "demo": "coast",
    "time": 9.1,
    "release": "0.212.0",
    "before": "0.211.0",
    "after": "0.212.0",
    "note": "Joined shade canopies and weathered apron paving to the 29 entry axes. The roof plant follows the available shoulder of the occupied slab.",
    "tip": "Follow the canopy through to the drain on the quay. Pick a warehouse roof and compare its vents with the taller office equipment.",
    "base": "4f47eba63197",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 15,
        "frames": 2665
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 23,
        "frames": 2581
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3558,
          "systemBusy": 51.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 15,
          "frames": 2665,
          "systemBusy": 67.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 19,
          "frames": 2565,
          "systemBusy": 68
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 40,
          "frames": 2975,
          "systemBusy": 60.9
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 40,
          "frames": 2394,
          "systemBusy": 70.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 23,
          "frames": 2581,
          "systemBusy": 63.9
        }
      ]
    ],
    "render": [
      {
        "draws": 298,
        "triangles": 1361270,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 313,
        "triangles": 1403858,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2635
      },
      "intervals": 2635,
      "median": 6.7,
      "p95": 13.3,
      "missed": 38
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 74,
        "peak": 1
      },
      {
        "count": 13,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1128
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 620
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 525
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 517
      }
    ]
  },
  {
    "id": "213",
    "topic": "Port flight",
    "name": "Long swell, crossing ripples and eddies",
    "demo": "coast",
    "time": 17,
    "release": "0.213.0",
    "before": "0.212.0",
    "after": "0.213.0",
    "note": "Separated broad rollers from the short waves that break up highlights away from the sun path. River chop turns with the local channel.",
    "tip": "Compare long bright rows at 17 s, the sheltered side of the bridge at 6.5 s and the river margin at 7.95 s. Check the reflection separately.",
    "base": "bedc96df8af7",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 26,
        "frames": 2822
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 22,
        "frames": 2999
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.5,
          "p95Ms": 10.1,
          "overBudget": 32,
          "frames": 3531,
          "systemBusy": 57
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 26,
          "frames": 2822,
          "systemBusy": 60.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 32,
          "frames": 2620,
          "systemBusy": 63.9
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3754,
          "systemBusy": 40.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 22,
          "frames": 2999,
          "systemBusy": 60.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 23,
          "frames": 2722,
          "systemBusy": 58.8
        }
      ]
    ],
    "render": [
      {
        "draws": 120,
        "triangles": 564554,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 120,
        "triangles": 564554,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2515
      },
      "intervals": 2515,
      "median": 6.7,
      "p95": 13.4,
      "missed": 32
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1162
      },
      {
        "level": "medium",
        "p95Ms": 9.9,
        "frames": 733
      },
      {
        "level": "high",
        "p95Ms": 10.1,
        "frames": 533
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 483
      }
    ]
  },
  {
    "id": "214",
    "topic": "Ice Run",
    "name": "Clear central ice and pressure ridges",
    "demo": "rally",
    "time": 10.4,
    "release": "0.214.0",
    "before": "0.213.0",
    "after": "0.214.0",
    "note": "Opened a calmer centre between rough shoulders. Compressed tyre paths retain their occlusion, loose snow catches on the edges and the car reflection loses red saturation.",
    "tip": "Follow both wheel marks from 8.1 to 12.8 s. Compare the red reflection, the dark tyre contact and the matte ridges with spray, blur and reflection isolated.",
    "base": "f450199ef46f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 16,
        "frames": 3117
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.9,
        "overBudget": 2,
        "frames": 4325
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5015,
          "systemBusy": 44.9
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 24,
          "frames": 3081,
          "systemBusy": 75.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 16,
          "frames": 3117,
          "systemBusy": 69.8
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.9,
          "overBudget": 2,
          "frames": 4325,
          "systemBusy": 60.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4550,
          "systemBusy": 49.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 9.7,
          "overBudget": 1,
          "frames": 3924,
          "systemBusy": 55.1
        }
      ]
    ],
    "render": [
      {
        "draws": 322,
        "triangles": 2780130,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 322,
        "triangles": 2780130,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3460
      },
      "intervals": 3460,
      "median": 6.6,
      "p95": 10.1,
      "missed": 7
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 9.9,
        "frames": 826
      },
      {
        "level": "medium",
        "p95Ms": 12.9,
        "frames": 584
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 572
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 597
      }
    ]
  },
  {
    "id": "215",
    "topic": "Mountain pursuit",
    "name": "Projected detail across three games",
    "demo": "chase",
    "time": 7.95,
    "release": "0.215.0",
    "before": "0.214.0",
    "after": "0.215.0",
    "note": "Tuned the smallest resolved surface feature per route, reduced rock tessellation below Ultra and tested host overrides. Rebuilt the offline gallery for all three routes.",
    "tip": "Check the stepped river, the harbour corners and the ice around the wheels. Compare with both the previous release and the starting build.",
    "base": "c2508689cc92",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10.2,
        "p95Ms": 16.7,
        "overBudget": 119,
        "frames": 1714
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 88,
        "frames": 1871
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 0,
          "frames": 2570,
          "systemBusy": 51
        },
        {
          "medianMs": 10.2,
          "p95Ms": 16.7,
          "overBudget": 119,
          "frames": 1714,
          "systemBusy": 75.9
        },
        {
          "medianMs": 16.5,
          "p95Ms": 20,
          "overBudget": 421,
          "frames": 1361,
          "systemBusy": 89.1
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 1,
          "frames": 2456,
          "systemBusy": 49.4
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 88,
          "frames": 1871,
          "systemBusy": 66.1
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 483,
          "frames": 1340,
          "systemBusy": 87.2
        }
      ]
    ],
    "render": [
      {
        "draws": 260,
        "triangles": 2931346,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 260,
        "triangles": 2752306,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 1296,
        "medium": 540
      },
      "intervals": 1836,
      "median": 10,
      "p95": 16.7,
      "missed": 153
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 535
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 418
      },
      {
        "level": "high",
        "p95Ms": 16.9,
        "frames": 274
      },
      {
        "level": "ultra",
        "p95Ms": 23.2,
        "frames": 237
      }
    ]
  },
  {
    "id": "216",
    "topic": "Mountain pursuit",
    "name": "An oblique recess in the right bank",
    "demo": "chase",
    "time": 9.8,
    "release": "0.216.0",
    "before": "0.215.0",
    "after": "0.216.0",
    "note": "The sunlit wall drops from a high nose through a diagonal cut to a lower bench. Smaller rock steps follow the fold. Stones are seated on the revised faces.",
    "tip": "Follow the approach at 7.95 s, the recess at 8.4 and 9.1 s and the cap above the right wing at 9.8 s. Compare the dark return in the water.",
    "base": "c7c41b31f884",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.4,
        "p95Ms": 16.9,
        "overBudget": 346,
        "frames": 1414
      },
      {
        "medianMs": 10,
        "p95Ms": 16.7,
        "overBudget": 183,
        "frames": 1808
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 29,
          "frames": 2395,
          "systemBusy": 59.1
        },
        {
          "medianMs": 13.4,
          "p95Ms": 16.9,
          "overBudget": 346,
          "frames": 1414,
          "systemBusy": 83.9
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 465,
          "frames": 1341,
          "systemBusy": 85.3
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 20,
          "frames": 2143,
          "systemBusy": 69
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 183,
          "frames": 1808,
          "systemBusy": 73
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 524,
          "frames": 1283,
          "systemBusy": 89.6
        }
      ]
    ],
    "render": [
      {
        "draws": 272,
        "triangles": 3000617,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 272,
        "triangles": 3035057,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 250,
        "medium": 1620
      },
      "intervals": 1870,
      "median": 10,
      "p95": 16.7,
      "missed": 110
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 4938,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 453
      },
      {
        "level": "medium",
        "p95Ms": 13.5,
        "frames": 363
      },
      {
        "level": "high",
        "p95Ms": 16.8,
        "frames": 297
      },
      {
        "level": "ultra",
        "p95Ms": 23.3,
        "frames": 225
      }
    ]
  },
  {
    "id": "217",
    "topic": "Mountain pursuit",
    "name": "Two cross joints in the left spur",
    "demo": "chase",
    "time": 7.7,
    "release": "0.217.0",
    "before": "0.216.0",
    "after": "0.217.0",
    "note": "Offset the back face of the left spur and cut two sloping breaks across its projecting edge. The lower apron and its buried boundary stay in place.",
    "tip": "Watch the overlap change at 7.35, 7.7 and 7.95 s. Follow both edges under the wing and around the existing cut.",
    "base": "8b843a7308dc",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 13.3,
        "p95Ms": 16.7,
        "overBudget": 248,
        "frames": 1554
      },
      {
        "medianMs": 10,
        "p95Ms": 16.7,
        "overBudget": 132,
        "frames": 1789
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 47,
          "frames": 1954,
          "systemBusy": 61.8
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 248,
          "frames": 1554,
          "systemBusy": 73.4
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 323,
          "frames": 1488,
          "systemBusy": 76.1
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 88,
          "frames": 1800,
          "systemBusy": 68.6
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 132,
          "frames": 1789,
          "systemBusy": 67.4
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20.1,
          "overBudget": 565,
          "frames": 1242,
          "systemBusy": 88.4
        }
      ]
    ],
    "render": [
      {
        "draws": 269,
        "triangles": 2841853,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 275,
        "triangles": 2844637,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 1511,
        "high": 240
      },
      "intervals": 1751,
      "median": 10,
      "p95": 16.7,
      "missed": 104
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2462,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2462,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2462,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 3709,
        "peak": 2
      },
      {
        "count": 3667,
        "peak": 2
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 453
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 415
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 264
      },
      {
        "level": "ultra",
        "p95Ms": 23.4,
        "frames": 211
      }
    ]
  },
  {
    "id": "218",
    "topic": "Ice Run",
    "name": "Branching gullies and sheltered snow",
    "demo": "rally",
    "time": 12.8,
    "release": "0.218.0",
    "before": "0.217.0",
    "after": "0.218.0",
    "note": "Cut connected channels into the broad ridge faces. The darkest rock stays exposed on steep ground. Snow gathers on the sheltered side and rounds the tops of roadside stones.",
    "tip": "Compare the crest on the left and the shoulder stone on the right at 12.8 s. Inspect the distant saddle in pursuit at 5.75 s.",
    "base": "0a0c967d3ba3",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 32,
        "frames": 2859
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 8,
        "frames": 3037
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5254,
          "systemBusy": 37.9
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 54,
          "frames": 2311,
          "systemBusy": 89.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 32,
          "frames": 2859,
          "systemBusy": 77.7
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4637,
          "systemBusy": 51.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 8,
          "frames": 3037,
          "systemBusy": 75.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 28,
          "frames": 2661,
          "systemBusy": 81.2
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 2123242,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 253,
        "triangles": 2179242,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3814
      },
      "intervals": 3814,
      "median": 3.5,
      "p95": 10,
      "missed": 5
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 2,
        "peak": 1
      },
      {
        "count": 2,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 9.9,
        "frames": 831
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 674
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 619
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 581
      }
    ]
  },
  {
    "id": "219",
    "topic": "Mountain pursuit",
    "name": "Mineral fronts across wet rock",
    "demo": "chase",
    "time": 7.7,
    "release": "0.219.0",
    "before": "0.218.0",
    "after": "0.219.0",
    "note": "Turned the grain across the ridge and varied oxidation, recessed seams and roughness on the canyon and inlet. Exposed faces fade to cooler wet stone near the water.",
    "tip": "Check the stripe around the left nose at 7.7 s, the broad right mass at 9.8 s and the first inlet wall. Inspect the diffuse, normal and roughness outputs under a second sun angle.",
    "base": "8bda553fe248",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.7,
        "p95Ms": 20.1,
        "overBudget": 642,
        "frames": 1203
      },
      {
        "medianMs": 16.7,
        "p95Ms": 20.1,
        "overBudget": 646,
        "frames": 1204
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 479,
          "frames": 1292,
          "systemBusy": 94.5
        },
        {
          "medianMs": 16.7,
          "p95Ms": 20.1,
          "overBudget": 642,
          "frames": 1203,
          "systemBusy": 86.7
        },
        {
          "medianMs": 19.9,
          "p95Ms": 23.3,
          "overBudget": 792,
          "frames": 1082,
          "systemBusy": 96.1
        }
      ],
      [
        {
          "medianMs": 13.4,
          "p95Ms": 20,
          "overBudget": 365,
          "frames": 1378,
          "systemBusy": 83.5
        },
        {
          "medianMs": 16.7,
          "p95Ms": 20.1,
          "overBudget": 646,
          "frames": 1204,
          "systemBusy": 91.8
        },
        {
          "medianMs": 19.9,
          "p95Ms": 23.3,
          "overBudget": 879,
          "frames": 1037,
          "systemBusy": 99.5
        }
      ]
    ],
    "render": [
      {
        "draws": 275,
        "triangles": 2936477,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 275,
        "triangles": 2936477,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 37,
        "medium": 240,
        "low": 1010
      },
      "intervals": 1287,
      "median": 10.1,
      "p95": 40,
      "missed": 249
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 245,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 245,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 245,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.4,
        "frames": 407
      },
      {
        "level": "medium",
        "p95Ms": 26.6,
        "frames": 283
      },
      {
        "level": "high",
        "p95Ms": 36.6,
        "frames": 175
      },
      {
        "level": "ultra",
        "p95Ms": 40,
        "frames": 155
      }
    ]
  },
  {
    "id": "220",
    "topic": "Ice Run",
    "name": "Snow islands in the wheel tracks",
    "demo": "rally",
    "time": 10.4,
    "release": "0.220.0",
    "before": "0.219.0",
    "after": "0.220.0",
    "note": "Wind-packed snow interrupts the broad car reflection. The pressed surface, raised loose edges and polished ice respond separately to wheel pressure.",
    "tip": "Follow the red reflection from 9.5 through 11.24 s and the broken rims at 12.8 s. Compare motion and spray at the same wheel position.",
    "base": "9bd8c9359f48",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 10,
        "overBudget": 10,
        "frames": 4026
      },
      {
        "medianMs": 3.4,
        "p95Ms": 10,
        "overBudget": 5,
        "frames": 4176
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 14,
          "frames": 3955,
          "systemBusy": 72.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 10,
          "frames": 4026,
          "systemBusy": 57.4
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.2,
          "overBudget": 36,
          "frames": 3119,
          "systemBusy": 74.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 4,
          "frames": 4679,
          "systemBusy": 53.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 4176,
          "systemBusy": 56.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 20,
          "frames": 3760,
          "systemBusy": 59
        }
      ]
    ],
    "render": [
      {
        "draws": 322,
        "triangles": 2892130,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 322,
        "triangles": 2892130,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2496
      },
      "intervals": 2496,
      "median": 6.7,
      "p95": 13.4,
      "missed": 47
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 726
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 567
      },
      {
        "level": "high",
        "p95Ms": 13.3,
        "frames": 655
      },
      {
        "level": "ultra",
        "p95Ms": 16.5,
        "frames": 578
      }
    ]
  },
  {
    "id": "221",
    "topic": "Ice Run",
    "name": "Patchy slush and brushed exhaust panels",
    "demo": "rally",
    "time": 12,
    "release": "0.221.0",
    "before": "0.220.0",
    "after": "0.221.0",
    "note": "Built a broken slush edge along the lower body using separate wheel pickup. Rubber, exposed metal and paint have distinct responses. On the jets the panel edges catch light across darkened exhaust paths.",
    "tip": "Check the bumper and wheel arches at 10.4 and 12 s. Follow soot through the banking wing at 7.7 s and check the second jet near the bridge.",
    "base": "03ed732dc155",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 13.3,
        "overBudget": 32,
        "frames": 3265
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 34,
        "frames": 2545
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 24,
          "frames": 2812,
          "systemBusy": 81
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 55,
          "frames": 2585,
          "systemBusy": 80.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 32,
          "frames": 3265,
          "systemBusy": 68.4
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 34,
          "frames": 2545,
          "systemBusy": 83.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 67,
          "frames": 2374,
          "systemBusy": 89.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 48,
          "frames": 2923,
          "systemBusy": 72.7
        }
      ]
    ],
    "render": [
      {
        "draws": 327,
        "triangles": 3005153,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 327,
        "triangles": 3005153,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3895
      },
      "intervals": 3895,
      "median": 3.4,
      "p95": 10,
      "missed": 9
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 749
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 577
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 543
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 526
      }
    ]
  },
  {
    "id": "222",
    "topic": "Mountain pursuit",
    "name": "Saplings rooted in the new rock shelves",
    "demo": "chase",
    "time": 14.25,
    "release": "0.222.0",
    "before": "0.221.0",
    "after": "0.222.0",
    "note": "Reassigned distant plants to the sheltered faces of the rock aprons. Clusters include short growth, taller young trees and open gaps along the exposed cuts.",
    "tip": "Follow the trees on the right bank from 7.95 through 9.8 s. Check the second deposit at 14.25 s. Use the isolated grove to separate ground cover from background trees.",
    "base": "4a3d92441c4d",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 16.6,
        "p95Ms": 20.1,
        "overBudget": 607,
        "frames": 1217
      },
      {
        "medianMs": 16.7,
        "p95Ms": 23.2,
        "overBudget": 734,
        "frames": 1132
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 105,
          "frames": 1902,
          "systemBusy": 68.3
        },
        {
          "medianMs": 16.6,
          "p95Ms": 20.1,
          "overBudget": 607,
          "frames": 1217,
          "systemBusy": 91.9
        },
        {
          "medianMs": 19.9,
          "p95Ms": 23.3,
          "overBudget": 809,
          "frames": 1075,
          "systemBusy": 96.2
        }
      ],
      [
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 133,
          "frames": 1857,
          "systemBusy": 66.6
        },
        {
          "medianMs": 16.7,
          "p95Ms": 23.2,
          "overBudget": 734,
          "frames": 1132,
          "systemBusy": 95.5
        },
        {
          "medianMs": 20,
          "p95Ms": 26.7,
          "overBudget": 902,
          "frames": 952,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 261,
        "triangles": 2932496,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 261,
        "triangles": 3085708,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 740,
        "medium": 1105
      },
      "intervals": 1845,
      "median": 10,
      "p95": 19.9,
      "missed": 254
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 13.3,
        "frames": 405
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 364
      },
      {
        "level": "high",
        "p95Ms": 20.1,
        "frames": 249
      },
      {
        "level": "ultra",
        "p95Ms": 20,
        "frames": 290
      }
    ]
  },
  {
    "id": "223",
    "topic": "Ice Run",
    "name": "Drooping branch tips on winter firs",
    "demo": "rally",
    "time": 8.1,
    "release": "0.223.0",
    "before": "0.222.0",
    "after": "0.223.0",
    "note": "Split broad evergreen edges into uneven sprays. Narrow openings let the sky show through and the lowest needles catch light under a snow pocket.",
    "tip": "Study the silhouettes against the snow at 5 and 8.1 s. Compare the shadow boundary through the curve and the thin tips before and after the detail transition.",
    "base": "46bfd49c60c2",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 32,
        "frames": 3071
      },
      {
        "medianMs": 6.6,
        "p95Ms": 13.3,
        "overBudget": 48,
        "frames": 2844
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3523,
          "systemBusy": 70.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 32,
          "frames": 3071,
          "systemBusy": 69.8
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 31,
          "frames": 3045,
          "systemBusy": 69.5
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 28,
          "frames": 2925,
          "systemBusy": 80.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 48,
          "frames": 2844,
          "systemBusy": 75
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 102,
          "frames": 1941,
          "systemBusy": 94.7
        }
      ]
    ],
    "render": [
      {
        "draws": 321,
        "triangles": 2981883,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 321,
        "triangles": 3174183,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 783,
        "high": 1500
      },
      "intervals": 2283,
      "median": 6.9,
      "p95": 13.4,
      "missed": 59
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 16.5,
        "frames": 460
      },
      {
        "level": "medium",
        "p95Ms": 16.6,
        "frames": 408
      },
      {
        "level": "high",
        "p95Ms": 20.2,
        "frames": 328
      },
      {
        "level": "ultra",
        "p95Ms": 26.6,
        "frames": 263
      }
    ]
  },
  {
    "id": "224",
    "topic": "Port flight",
    "name": "Salt exposure from inlet to quay",
    "demo": "coast",
    "time": 1.5,
    "release": "0.224.0",
    "before": "0.223.0",
    "after": "0.224.0",
    "note": "Lower wind-battered growth borders taller pockets on the shore. Groups of trees shade the quay while the same surveyed beds control reflected position, height and seasonal colour.",
    "tip": "Inspect the exposed bank at 0.86 s and the change to the first urban trees at 1.5 and 3.9 s. Follow the reflections under the bridge.",
    "base": "b8d77a1ca436",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 54,
        "frames": 2108
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.4,
        "overBudget": 57,
        "frames": 2551
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3340,
          "systemBusy": 52
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 54,
          "frames": 2108,
          "systemBusy": 74.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 62,
          "frames": 2550,
          "systemBusy": 66.5
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 3050,
          "systemBusy": 55.3
        },
        {
          "medianMs": 9.9,
          "p95Ms": 16.5,
          "overBudget": 75,
          "frames": 2189,
          "systemBusy": 76.7
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 57,
          "frames": 2551,
          "systemBusy": 61.3
        }
      ]
    ],
    "render": [
      {
        "draws": 395,
        "triangles": 2479736,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 395,
        "triangles": 2480432,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3009
      },
      "intervals": 3009,
      "median": 6.7,
      "p95": 13.2,
      "missed": 21
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1099
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 594
      },
      {
        "level": "high",
        "p95Ms": 20,
        "frames": 363
      },
      {
        "level": "ultra",
        "p95Ms": 13.3,
        "frames": 498
      }
    ]
  },
  {
    "id": "225",
    "topic": "Port flight",
    "name": "Open courts and offset towers along the canal",
    "demo": "coast",
    "time": 9.1,
    "release": "0.225.0",
    "before": "0.224.0",
    "after": "0.225.0",
    "note": "Replaced repeated receding floors with long warehouse spans, narrow offset office towers and low open courts overlooking the marina. The three navigation landmarks retain their profiles.",
    "tip": "Compare the first roofs at 3.9 s, the tower group at 5.8 s and the marina at 9.1 s. Check the negative space between wings in the flat views.",
    "base": "e74c72288eb6",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.7,
        "overBudget": 104,
        "frames": 1774
      },
      {
        "medianMs": 6.8,
        "p95Ms": 13.4,
        "overBudget": 29,
        "frames": 2334
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 13.3,
          "overBudget": 9,
          "frames": 3085,
          "systemBusy": 62.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 104,
          "frames": 1774,
          "systemBusy": 85.6
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 187,
          "frames": 1761,
          "systemBusy": 87.1
        }
      ],
      [
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 29,
          "frames": 2334,
          "systemBusy": 75.9
        },
        {
          "medianMs": 6.9,
          "p95Ms": 13.3,
          "overBudget": 26,
          "frames": 2301,
          "systemBusy": 71.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 16.6,
          "overBudget": 115,
          "frames": 2303,
          "systemBusy": 69.4
        }
      ]
    ],
    "render": [
      {
        "draws": 313,
        "triangles": 1403858,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 316,
        "triangles": 1319438,
        "estimatedImmutable2DMiB": 41.4
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "medium": 1059,
        "low": 840
      },
      "intervals": 1899,
      "median": 10,
      "p95": 20,
      "missed": 172
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 47,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.8,
        "frames": 856
      },
      {
        "level": "medium",
        "p95Ms": 29.8,
        "frames": 234
      },
      {
        "level": "high",
        "p95Ms": 30.2,
        "frames": 206
      },
      {
        "level": "ultra",
        "p95Ms": 33.3,
        "frames": 225
      }
    ]
  },
  {
    "id": "226",
    "topic": "Port flight",
    "name": "Room-scale blinds and inset window heads",
    "demo": "coast",
    "time": 5.8,
    "release": "0.226.0",
    "before": "0.225.0",
    "after": "0.226.0",
    "note": "Grouped blind heights by floor and occupancy. Recessed the near glazing behind physical heads and sills along the channel. Distant floors filter down to broad bands.",
    "tip": "Watch bay depth at 3.9 and 5.8 s. Rotate the reflected sky without moving the blinds. Check the far grid for shimmer at 6.5 and 7.7 s.",
    "base": "277ff3098c81",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 3747
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 3578
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 3631,
          "systemBusy": 51.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 3747,
          "systemBusy": 34.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3844,
          "systemBusy": 33.3
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 21,
          "frames": 3297,
          "systemBusy": 58.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 3578,
          "systemBusy": 41.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3406,
          "systemBusy": 41.5
        }
      ]
    ],
    "render": [
      {
        "draws": 324,
        "triangles": 1400698,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 327,
        "triangles": 1407466,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2827,
        "medium": 420
      },
      "intervals": 3247,
      "median": 6.6,
      "p95": 13.3,
      "missed": 79
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 100,
        "peak": 1
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1147
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 888
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 667
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 661
      }
    ]
  },
  {
    "id": "227",
    "topic": "Port flight",
    "name": "Sheltered shop walks and loading platforms",
    "demo": "coast",
    "time": 11.5,
    "release": "0.227.0",
    "before": "0.226.0",
    "after": "0.227.0",
    "note": "Extended the doorway approaches with shaded walks, low planting beds and raised warehouse loading platforms. Each pair of structures leaves a central opening.",
    "tip": "Trace the service side of the street beneath the towers at 5.8 s and the marina entrances at 9.1 and 11.5 s. Check that the new overhangs cast shadows onto the paths.",
    "base": "30546662762e",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10.1,
        "overBudget": 3,
        "frames": 3083
      },
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 4,
        "frames": 2856
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.5,
          "p95Ms": 6.8,
          "overBudget": 3,
          "frames": 3906,
          "systemBusy": 39
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10.1,
          "overBudget": 3,
          "frames": 3083,
          "systemBusy": 49.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 296,
          "frames": 1528,
          "systemBusy": 93.1
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 4,
          "frames": 2856,
          "systemBusy": 59.6
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3634,
          "systemBusy": 41.8
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.4,
          "overBudget": 39,
          "frames": 2511,
          "systemBusy": 64.5
        }
      ]
    ],
    "render": [
      {
        "draws": 308,
        "triangles": 1259214,
        "estimatedImmutable2DMiB": 41.35
      },
      {
        "draws": 314,
        "triangles": 1296366,
        "estimatedImmutable2DMiB": 41.35
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2873
      },
      "intervals": 2873,
      "median": 6.7,
      "p95": 13.3,
      "missed": 44
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1050
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 705
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 467
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 451
      }
    ]
  },
  {
    "id": "228",
    "topic": "Mountain pursuit",
    "name": "Broken reflections at the river edge",
    "demo": "chase",
    "time": 7.95,
    "release": "0.228.0",
    "before": "0.227.0",
    "after": "0.228.0",
    "note": "Steered short ripples across the current near irregular banks. Shaded water near the rock foot interrupts the reflected sky. The harbour pass breaks highlights at the pier lines.",
    "tip": "Follow the right shore from 7.7 to 9.8 s. Compare the shaded water at 16.7 s and the coast near the bridge. Look for reflection breakup without a dark line at the screen edge.",
    "base": "f1053f1d15cb",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.8,
        "p95Ms": 10.1,
        "overBudget": 13,
        "frames": 2369
      },
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 72,
        "frames": 1934
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 5,
          "frames": 2707,
          "systemBusy": 30.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 161,
          "frames": 1864,
          "systemBusy": 65.4
        },
        {
          "medianMs": 6.8,
          "p95Ms": 10.1,
          "overBudget": 13,
          "frames": 2369,
          "systemBusy": 38.8
        }
      ],
      [
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 51,
          "frames": 2186,
          "systemBusy": 54.7
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 72,
          "frames": 1934,
          "systemBusy": 61.1
        },
        {
          "medianMs": 10.1,
          "p95Ms": 20,
          "overBudget": 361,
          "frames": 1590,
          "systemBusy": 70.9
        }
      ]
    ],
    "render": [
      {
        "draws": 267,
        "triangles": 3108280,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 267,
        "triangles": 3108280,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2211
      },
      "intervals": 2211,
      "median": 9.9,
      "p95": 13.4,
      "missed": 25
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 5332,
        "peak": 10
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 483
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 584
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 358
      },
      {
        "level": "ultra",
        "p95Ms": 16.6,
        "frames": 381
      }
    ]
  },
  {
    "id": "229",
    "topic": "Ice Run",
    "name": "Sunlit tips and cool shadows under the canopy",
    "demo": "rally",
    "time": 16.7,
    "release": "0.229.0",
    "before": "0.228.0",
    "after": "0.229.0",
    "note": "Balanced direct light with the ambient fill using solar elevation. Warm branch tips, car highlights and powder contrast with cooler shaded ruts. Both flights follow the cloud transmission.",
    "tip": "Follow the shadow line at 8.1 and 16.7 s. Compare the lamps, marker posts, aircraft and opposing banks. Inspect highlight clipping and silhouette contrast in motion.",
    "base": "8b1662b1334a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4871
      },
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 2,
        "frames": 4856
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5429,
          "systemBusy": 32.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4871,
          "systemBusy": 37.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4601,
          "systemBusy": 45
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 2,
          "frames": 4856,
          "systemBusy": 47.8
        },
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5026,
          "systemBusy": 42.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.9,
          "overBudget": 2,
          "frames": 4297,
          "systemBusy": 49.7
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 2303394,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 253,
        "triangles": 2303394,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3924
      },
      "intervals": 3924,
      "median": 3.4,
      "p95": 10,
      "missed": 12
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 978
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 713
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 838
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 805
      }
    ]
  },
  {
    "id": "230",
    "topic": "Mountain pursuit",
    "name": "Reflection budgets and adaptive hold",
    "demo": "chase",
    "time": 7.95,
    "release": "0.230.0",
    "before": "0.229.0",
    "after": "0.230.0",
    "note": "Scaled reflection targets below Ultra, shortened the distant branch transition and delayed upgrades after heavy turns. The subject, simulation, contact samples and full-resolution reference remain unchanged.",
    "tip": "Check shoreline detail, window reflections and wheel contact across the three routes. Compare response through a long turn on fixed High and Auto.",
    "base": "d82018d57c6a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10.1,
        "overBudget": 2,
        "frames": 2706
      },
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 1,
        "frames": 2844
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2953,
          "systemBusy": 25
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 2,
          "frames": 2706,
          "systemBusy": 38.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 1,
          "frames": 2674,
          "systemBusy": 31.3
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3133,
          "systemBusy": 26
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 25,
          "frames": 2731,
          "systemBusy": 39.4
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 2844,
          "systemBusy": 31.5
        }
      ]
    ],
    "render": [
      {
        "draws": 267,
        "triangles": 3108280,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 267,
        "triangles": 3108280,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2839
      },
      "intervals": 2839,
      "median": 6.7,
      "p95": 10,
      "missed": 1
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 5336,
        "peak": 10
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1014
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 866
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 567
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 451
      }
    ]
  },
  {
    "id": "231",
    "topic": "Mountain pursuit",
    "name": "A cleft through the right crest",
    "demo": "chase",
    "time": 9.8,
    "release": "0.231.0",
    "before": "0.230.0",
    "after": "0.231.0",
    "note": "A forward rock blade separates from a lower shoulder on the upper right bank. The cut recedes into the mountain above the existing bench. Loose stones and trees follow the selected triangles.",
    "tip": "Compare the two overlapping walls at 9.1 s and the crest above the wing at 9.8 s. Follow the notch through 10.2 s with the surface colour disabled.",
    "base": "3f9e249a1776",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 19.9,
        "p95Ms": 26.6,
        "overBudget": 797,
        "frames": 1035
      },
      {
        "medianMs": 19.9,
        "p95Ms": 30,
        "overBudget": 734,
        "frames": 989
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 16.6,
          "p95Ms": 23.4,
          "overBudget": 554,
          "frames": 1135,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 43.4,
          "overBudget": 728,
          "frames": 822,
          "systemBusy": 100
        },
        {
          "medianMs": 19.9,
          "p95Ms": 26.6,
          "overBudget": 797,
          "frames": 1035,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 19.9,
          "p95Ms": 30,
          "overBudget": 734,
          "frames": 989,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 33.3,
          "overBudget": 803,
          "frames": 926,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 26.5,
          "overBudget": 867,
          "frames": 997,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 274,
        "triangles": 3927766,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 276,
        "triangles": 3914948,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 12,
        "medium": 480,
        "low": 1252
      },
      "intervals": 1744,
      "median": 10,
      "p95": 23.1,
      "missed": 141
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 1540,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2517,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2517,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 16.6,
        "frames": 383
      },
      {
        "level": "medium",
        "p95Ms": 16.7,
        "frames": 309
      },
      {
        "level": "high",
        "p95Ms": 23.4,
        "frames": 208
      },
      {
        "level": "ultra",
        "p95Ms": 26.7,
        "frames": 186
      }
    ]
  },
  {
    "id": "232",
    "topic": "Mountain pursuit",
    "name": "A recessed saddle beyond the foreground scarp",
    "demo": "chase",
    "time": 14.25,
    "release": "0.232.0",
    "before": "0.231.0",
    "after": "0.232.0",
    "note": "The near ledge passes in front of two uneven planes in the rear deposit. A diagonal channel drops between them while fallen blocks retain their seats.",
    "tip": "Follow the second bend from 13.8 to 14.7 s. Compare the moving gap between the foreground scarp and the back wall in clay and silhouette. Use 16.7 s to check the next bank.",
    "base": "40f78cf90e6c",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10.1,
        "p95Ms": 16.7,
        "overBudget": 91,
        "frames": 1751
      },
      {
        "medianMs": 13.3,
        "p95Ms": 16.8,
        "overBudget": 291,
        "frames": 1515
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 10.1,
          "p95Ms": 16.7,
          "overBudget": 91,
          "frames": 1751,
          "systemBusy": 76.5
        },
        {
          "medianMs": 13.3,
          "p95Ms": 20,
          "overBudget": 332,
          "frames": 1452,
          "systemBusy": 81.9
        },
        {
          "medianMs": 10,
          "p95Ms": 16.7,
          "overBudget": 133,
          "frames": 1737,
          "systemBusy": 67.5
        }
      ],
      [
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 291,
          "frames": 1515,
          "systemBusy": 80.9
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.7,
          "overBudget": 209,
          "frames": 1606,
          "systemBusy": 69.8
        },
        {
          "medianMs": 13.3,
          "p95Ms": 16.8,
          "overBudget": 287,
          "frames": 1500,
          "systemBusy": 74.8
        }
      ]
    ],
    "render": [
      {
        "draws": 261,
        "triangles": 3085708,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 261,
        "triangles": 3330868,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 598,
        "medium": 1761
      },
      "intervals": 2359,
      "median": 6.7,
      "p95": 16.7,
      "missed": 189
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": false,
        "count": 2513,
        "peak": 1
      },
      {
        "from": 13,
        "exact": false,
        "count": 2513,
        "peak": 1
      },
      {
        "from": 16.7,
        "exact": false,
        "count": 2513,
        "peak": 1
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 7410,
        "peak": 7
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 620
      },
      {
        "level": "medium",
        "p95Ms": 10.2,
        "frames": 533
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 388
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 376
      }
    ]
  },
  {
    "id": "233",
    "topic": "Mountain pursuit",
    "name": "Broken grain along displaced rock joints",
    "demo": "chase",
    "time": 7.7,
    "release": "0.233.0",
    "before": "0.232.0",
    "after": "0.233.0",
    "note": "The near rock grain shifts at each fracture while the colour, normal and packed surface maps stay registered. Edges darken inside the crack and fine relief fades with distance.",
    "tip": "Watch the near left wall at 7.7 s and the bright face across the bend at 8.4 s. Check the right crest at 9.8 s, then compare the isolated material channels and the second sun angle.",
    "base": "dd64c61cf981",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 20,
        "p95Ms": 30,
        "overBudget": 847,
        "frames": 905
      },
      {
        "medianMs": 20,
        "p95Ms": 26.5,
        "overBudget": 928,
        "frames": 941
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 556,
          "frames": 1240,
          "systemBusy": 96.5
        },
        {
          "medianMs": 23.2,
          "p95Ms": 33.4,
          "overBudget": 806,
          "frames": 842,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 30,
          "overBudget": 847,
          "frames": 905,
          "systemBusy": 100
        }
      ],
      [
        {
          "medianMs": 16.8,
          "p95Ms": 23.4,
          "overBudget": 792,
          "frames": 1064,
          "systemBusy": 97.9
        },
        {
          "medianMs": 20,
          "p95Ms": 30,
          "overBudget": 844,
          "frames": 908,
          "systemBusy": 100
        },
        {
          "medianMs": 20,
          "p95Ms": 26.5,
          "overBudget": 928,
          "frames": 941,
          "systemBusy": 100
        }
      ]
    ],
    "render": [
      {
        "draws": 261,
        "triangles": 2876118,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 261,
        "triangles": 2876118,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 27,
        "medium": 1513
      },
      "intervals": 1540,
      "median": 13.3,
      "p95": 16.7,
      "missed": 121
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 23.3,
        "frames": 321
      },
      {
        "level": "medium",
        "p95Ms": 20,
        "frames": 268
      },
      {
        "level": "high",
        "p95Ms": 30,
        "frames": 177
      },
      {
        "level": "ultra",
        "p95Ms": 26.8,
        "frames": 171
      }
    ]
  },
  {
    "id": "234",
    "topic": "Mountain pursuit",
    "name": "Wet stone at the measured river edge",
    "demo": "chase",
    "time": 16.7,
    "release": "0.234.0",
    "before": "0.233.0",
    "after": "0.234.0",
    "note": "Sampled the meeting line of the terrain and the water on both sides of the river. Broken ripples and darker reflections follow the bank. Shallow grit settles on the flatter shelves.",
    "tip": "Compare the sunlit toe at 8.4 s, the overlapping shelf at 14.25 s and the last bright bank at 16.7 s. Disable the river to see the damp stone without its reflection.",
    "base": "5ccec1f7e00b",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 19.9,
        "p95Ms": 23.4,
        "overBudget": 799,
        "frames": 1040
      },
      {
        "medianMs": 16.7,
        "p95Ms": 20.2,
        "overBudget": 774,
        "frames": 1112
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 13.4,
          "p95Ms": 16.8,
          "overBudget": 337,
          "frames": 1389,
          "systemBusy": 86
        },
        {
          "medianMs": 19.9,
          "p95Ms": 23.4,
          "overBudget": 799,
          "frames": 1040,
          "systemBusy": 95.9
        },
        {
          "medianMs": 20,
          "p95Ms": 26.6,
          "overBudget": 859,
          "frames": 1003,
          "systemBusy": 96.9
        }
      ],
      [
        {
          "medianMs": 16.6,
          "p95Ms": 20,
          "overBudget": 474,
          "frames": 1290,
          "systemBusy": 89.3
        },
        {
          "medianMs": 16.7,
          "p95Ms": 20.2,
          "overBudget": 774,
          "frames": 1112,
          "systemBusy": 96.6
        },
        {
          "medianMs": 19.9,
          "p95Ms": 26.6,
          "overBudget": 779,
          "frames": 1054,
          "systemBusy": 96.3
        }
      ]
    ],
    "render": [
      {
        "draws": 242,
        "triangles": 3253247,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 242,
        "triangles": 3253247,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 20,
        "medium": 360,
        "low": 1097
      },
      "intervals": 1477,
      "median": 10,
      "p95": 26.7,
      "missed": 179
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 468
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 372
      },
      {
        "level": "high",
        "p95Ms": 23.3,
        "frames": 220
      },
      {
        "level": "ultra",
        "p95Ms": 33.3,
        "frames": 192
      }
    ]
  },
  {
    "id": "235",
    "topic": "Mountain pursuit",
    "name": "Sheltered groves and open drainage channels",
    "demo": "chase",
    "time": 12,
    "release": "0.235.0",
    "before": "0.234.0",
    "after": "0.235.0",
    "note": "Shifted young trees from exposed ground into sheltered groups on the same mountain banks. Older crowns rise above a shorter fringe. The planted shelf and open channels remain distinct.",
    "tip": "Follow the forest edge above the right wing at 12 s, then check the opposite side and the open end of the valley. Use the grove views to separate small crowns from the rock.",
    "base": "edc325efa18f",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 13.4,
        "overBudget": 28,
        "frames": 2140
      },
      {
        "medianMs": 9.6,
        "p95Ms": 13.3,
        "overBudget": 2,
        "frames": 2343
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2858,
          "systemBusy": 41.1
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 28,
          "frames": 2140,
          "systemBusy": 53.2
        },
        {
          "medianMs": 10,
          "p95Ms": 13.4,
          "overBudget": 17,
          "frames": 2149,
          "systemBusy": 50.9
        }
      ],
      [
        {
          "medianMs": 9.6,
          "p95Ms": 13.3,
          "overBudget": 2,
          "frames": 2343,
          "systemBusy": 49.4
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 8,
          "frames": 2293,
          "systemBusy": 47.6
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.3,
          "overBudget": 11,
          "frames": 2234,
          "systemBusy": 44.9
        }
      ]
    ],
    "render": [
      {
        "draws": 264,
        "triangles": 3159414,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 264,
        "triangles": 3145775,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2401
      },
      "intervals": 2401,
      "median": 6.7,
      "p95": 13.3,
      "missed": 22
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 849
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 638
      },
      {
        "level": "high",
        "p95Ms": 13.4,
        "frames": 409
      },
      {
        "level": "ultra",
        "p95Ms": 13.1,
        "frames": 442
      }
    ]
  },
  {
    "id": "236",
    "topic": "Port flight",
    "name": "Sheltered autumn crowns at the inlet",
    "demo": "coast",
    "time": 1.5,
    "release": "0.236.0",
    "before": "0.235.0",
    "after": "0.236.0",
    "note": "Low scrub opens up the windward rock. Taller olive crowns and groups of rusty leaves carry the sheltered bank into the first roofs without moving paths or quay beds.",
    "tip": "Compare the two headlands at 0.6 and 0.86 s and the groups on the left at 1.5 s. Pass the first bridge to check that the distant inlet leaves the city view clean.",
    "base": "dd6e07ca480a",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 4,
        "frames": 3348
      },
      {
        "medianMs": 6.6,
        "p95Ms": 13.2,
        "overBudget": 16,
        "frames": 3049
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 3579,
          "systemBusy": 46.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.2,
          "overBudget": 17,
          "frames": 3023,
          "systemBusy": 50.7
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 4,
          "frames": 3348,
          "systemBusy": 40
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3251,
          "systemBusy": 45.6
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 7,
          "frames": 2634,
          "systemBusy": 57.1
        },
        {
          "medianMs": 6.6,
          "p95Ms": 13.2,
          "overBudget": 16,
          "frames": 3049,
          "systemBusy": 48.2
        }
      ]
    ],
    "render": [
      {
        "draws": 401,
        "triangles": 2474456,
        "estimatedImmutable2DMiB": 40.68
      },
      {
        "draws": 399,
        "triangles": 2424335,
        "estimatedImmutable2DMiB": 40.68
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2361,
        "medium": 720
      },
      "intervals": 3081,
      "median": 6.6,
      "p95": 13.3,
      "missed": 55
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 915
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 504
      },
      {
        "level": "high",
        "p95Ms": 16.6,
        "frames": 476
      },
      {
        "level": "ultra",
        "p95Ms": 13.5,
        "frames": 490
      }
    ]
  },
  {
    "id": "237",
    "topic": "Ice Run",
    "name": "Daylight through the winter firs",
    "demo": "rally",
    "time": 5,
    "release": "0.237.0",
    "before": "0.236.0",
    "after": "0.237.0",
    "note": "Divided broad branch fans into three tufts with uneven droop and open gaps. The near tree and its shadow share the same geometry without increasing the number of triangles.",
    "tip": "Study the nearest right branches at 5 s, the shaded left edge at 8.1 s and the bright gaps through the turn. Compare with motion blur, shadows and the branch layer individually disabled.",
    "base": "a8aceb445623",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.9,
        "overBudget": 7,
        "frames": 4457
      },
      {
        "medianMs": 3.4,
        "p95Ms": 10,
        "overBudget": 8,
        "frames": 4360
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4834,
          "systemBusy": 49.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 13,
          "frames": 3808,
          "systemBusy": 57.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.9,
          "overBudget": 7,
          "frames": 4457,
          "systemBusy": 48.8
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 3,
          "frames": 4535,
          "systemBusy": 51.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 8,
          "frames": 4360,
          "systemBusy": 54.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 10,
          "overBudget": 7,
          "frames": 4020,
          "systemBusy": 53.1
        }
      ]
    ],
    "render": [
      {
        "draws": 321,
        "triangles": 3068410,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 321,
        "triangles": 3068410,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3752
      },
      "intervals": 3752,
      "median": 3.4,
      "p95": 10,
      "missed": 11
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 1012
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 863
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 650
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 821
      }
    ]
  },
  {
    "id": "238",
    "topic": "Ice Run",
    "name": "Wind-blown snow around buried stones",
    "demo": "rally",
    "time": 12.8,
    "release": "0.238.0",
    "before": "0.237.0",
    "after": "0.238.0",
    "note": "Partially buried the winter rocks according to their local height. One side catches soft snow and the exposed facet loses its rigid cap. The same wind breaks up the high white range.",
    "tip": "Follow the near rock edges at 8.1 s and 12 s. Look past the left trees at 12.8 s for the revised mountain outline and compare with the neutral views.",
    "base": "fcf43adf7978",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4953
      },
      {
        "medianMs": 3.3,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 5263
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5419,
          "systemBusy": 33.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4953,
          "systemBusy": 38.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 4,
          "frames": 4900,
          "systemBusy": 37
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5179,
          "systemBusy": 37
        },
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5263,
          "systemBusy": 32
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4814,
          "systemBusy": 37.7
        }
      ]
    ],
    "render": [
      {
        "draws": 253,
        "triangles": 2318082,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 253,
        "triangles": 2318082,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4583
      },
      "intervals": 4583,
      "median": 3.4,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.6,
        "frames": 1123
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 830
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 793
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 699
      }
    ]
  },
  {
    "id": "239",
    "topic": "Ice Run",
    "name": "Short glints between compacted tire tracks",
    "demo": "rally",
    "time": 10.4,
    "release": "0.239.0",
    "before": "0.238.0",
    "after": "0.239.0",
    "note": "Separated the polished patches from the dry centre of the tread and softened the white raised rims. The reflected bumper breaks up as the wheels leave the ice.",
    "tip": "Follow the wet transition from 9.5 to 11.24 s. Compare the bumper and the raised rim with spray disabled. At 12.8 s check that the exit restores dry tread and that the steering still matches.",
    "base": "51571355fb70",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.3,
        "overBudget": 24,
        "frames": 2946
      },
      {
        "medianMs": 6.6,
        "p95Ms": 10,
        "overBudget": 3,
        "frames": 3650
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 13,
          "frames": 3327,
          "systemBusy": 76.3
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 34,
          "frames": 2810,
          "systemBusy": 79.5
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 24,
          "frames": 2946,
          "systemBusy": 74.2
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 9,
          "frames": 3280,
          "systemBusy": 75.3
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 3,
          "frames": 3650,
          "systemBusy": 64
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10.1,
          "overBudget": 15,
          "frames": 2977,
          "systemBusy": 73.7
        }
      ]
    ],
    "render": [
      {
        "draws": 322,
        "triangles": 3065260,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 322,
        "triangles": 3065260,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 3418
      },
      "intervals": 3418,
      "median": 6.6,
      "p95": 10.1,
      "missed": 13
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10,
        "frames": 819
      },
      {
        "level": "medium",
        "p95Ms": 10,
        "frames": 694
      },
      {
        "level": "high",
        "p95Ms": 10.2,
        "frames": 662
      },
      {
        "level": "ultra",
        "p95Ms": 13.4,
        "frames": 536
      }
    ]
  },
  {
    "id": "240",
    "topic": "Ice Run",
    "name": "Wet bumper streaks and heat-stained jet panels",
    "demo": "rally",
    "time": 11.24,
    "release": "0.240.0",
    "before": "0.239.0",
    "after": "0.240.0",
    "note": "Wheel pickup breaks the slush into dry islands and wet drainage streaks. On the aircraft a filtered heat pattern surrounds the exhaust and the exposed panel edges reflect the sky.",
    "tip": "Compare the lower bumper and wheels at 10.4 and 11.24 s. On the aircraft, check the edge glints at 7.95 s in the valley and 5.8 s over the channel.",
    "base": "0b373998a919",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 13.2,
        "overBudget": 23,
        "frames": 2672
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 1,
        "frames": 4495
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5374,
          "systemBusy": 33.1
        },
        {
          "medianMs": 6.7,
          "p95Ms": 13.2,
          "overBudget": 23,
          "frames": 2672,
          "systemBusy": 82.2
        },
        {
          "medianMs": 9.9,
          "p95Ms": 13.4,
          "overBudget": 36,
          "frames": 2192,
          "systemBusy": 93.1
        }
      ],
      [
        {
          "medianMs": 3.3,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 5468,
          "systemBusy": 30.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 1,
          "frames": 4495,
          "systemBusy": 47
        },
        {
          "medianMs": 9.9,
          "p95Ms": 16.4,
          "overBudget": 67,
          "frames": 2095,
          "systemBusy": 95.5
        }
      ]
    ],
    "render": [
      {
        "draws": 321,
        "triangles": 3163030,
        "estimatedImmutable2DMiB": 18.2
      },
      {
        "draws": 321,
        "triangles": 3163030,
        "estimatedImmutable2DMiB": 18.2
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2074
      },
      "intervals": 2074,
      "median": 9.9,
      "p95": 14.3,
      "missed": 81
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 10.1,
        "frames": 604
      },
      {
        "level": "medium",
        "p95Ms": 13.3,
        "frames": 497
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 400
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 395
      }
    ]
  },
  {
    "id": "241",
    "topic": "Port flight",
    "name": "Rounded office wings and split towers",
    "demo": "coast",
    "time": 3.9,
    "release": "0.241.0",
    "before": "0.240.0",
    "after": "0.241.0",
    "note": "Rounded office wings share the channel with narrow paired towers, stepped mechanical cores and long warehouse skylights. The three navigation landmarks and street-level plinths hold their original positions.",
    "tip": "Compare silhouettes approaching the first bridge at 2.55 s and passing the cluster at 3.9 and 5.8 s. Look back down the canal from the marina view at 9.1 s.",
    "base": "1389fb05d4c9",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 1,
        "frames": 4186
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.8,
        "overBudget": 0,
        "frames": 4010
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4224,
          "systemBusy": 42
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4487,
          "systemBusy": 25.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 1,
          "frames": 4186,
          "systemBusy": 31
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 3725,
          "systemBusy": 44.3
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4010,
          "systemBusy": 35.5
        },
        {
          "medianMs": 6.6,
          "p95Ms": 10,
          "overBudget": 1,
          "frames": 3414,
          "systemBusy": 44.7
        }
      ]
    ],
    "render": [
      {
        "draws": 335,
        "triangles": 1437615,
        "estimatedImmutable2DMiB": 40.68
      },
      {
        "draws": 337,
        "triangles": 1469895,
        "estimatedImmutable2DMiB": 40.73
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4178
      },
      "intervals": 4178,
      "median": 3.4,
      "p95": 6.7,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1134
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 974
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 615
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 686
      }
    ]
  },
  {
    "id": "242",
    "topic": "Port flight",
    "name": "Occupied floors and dark service belts",
    "demo": "coast",
    "time": 5.8,
    "release": "0.242.0",
    "before": "0.241.0",
    "after": "0.242.0",
    "note": "Grouped warm residential rooms and brighter offices around a fixed floor key. Recessed service strips absorb sky light and the near frames stay rougher than glass. The filter fades the pattern at distance.",
    "tip": "Watch the tower on the right at 3.9, 5.8 and 6.5 s. Check the room-only and sky-only views as the reflection turns. Follow the distant floor bands through 7.7 s.",
    "base": "2aadcec00cb5",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 10,
        "p95Ms": 16.6,
        "overBudget": 85,
        "frames": 2055
      },
      {
        "medianMs": 6.8,
        "p95Ms": 13.3,
        "overBudget": 12,
        "frames": 2315
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 3,
          "frames": 2820,
          "systemBusy": 68.5
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 85,
          "frames": 2055,
          "systemBusy": 83.2
        },
        {
          "medianMs": 10,
          "p95Ms": 16.6,
          "overBudget": 93,
          "frames": 2102,
          "systemBusy": 82.2
        }
      ],
      [
        {
          "medianMs": 6.7,
          "p95Ms": 13.3,
          "overBudget": 4,
          "frames": 2587,
          "systemBusy": 72
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.3,
          "overBudget": 12,
          "frames": 2315,
          "systemBusy": 75.1
        },
        {
          "medianMs": 6.8,
          "p95Ms": 13.4,
          "overBudget": 29,
          "frames": 2366,
          "systemBusy": 71.1
        }
      ]
    ],
    "render": [
      {
        "draws": 339,
        "triangles": 1478878,
        "estimatedImmutable2DMiB": 40.69
      },
      {
        "draws": 339,
        "triangles": 1478878,
        "estimatedImmutable2DMiB": 40.69
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2136
      },
      "intervals": 2136,
      "median": 9.9,
      "p95": 16.6,
      "missed": 68
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 842
      },
      {
        "level": "medium",
        "p95Ms": 13.4,
        "frames": 453
      },
      {
        "level": "high",
        "p95Ms": 16.7,
        "frames": 352
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 359
      }
    ]
  },
  {
    "id": "243",
    "topic": "Port flight",
    "name": "Stepped terraces and stone quay caps",
    "demo": "coast",
    "time": 9.1,
    "release": "0.243.0",
    "before": "0.242.0",
    "after": "0.243.0",
    "note": "Lateral steps, narrow runoff channels and planting beds separate the service side of the podiums from the long banks. Inset skirts support segmented coping stones at the water.",
    "tip": "Track the water edge through 5.8, 7.7 and 9.1 s. Follow one crossing from the cap to the entrance and check the narrow breaks in the parapet at 11.5 s.",
    "base": "d16be39b9eff",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4373
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4156
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4672,
          "systemBusy": 32.5
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4373,
          "systemBusy": 28.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 4,
          "frames": 4125,
          "systemBusy": 31.1
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4509,
          "systemBusy": 32.4
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.8,
          "overBudget": 0,
          "frames": 4343,
          "systemBusy": 33.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4156,
          "systemBusy": 28.2
        }
      ]
    ],
    "render": [
      {
        "draws": 328,
        "triangles": 1410290,
        "estimatedImmutable2DMiB": 40.69
      },
      {
        "draws": 334,
        "triangles": 1437938,
        "estimatedImmutable2DMiB": 40.69
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4080
      },
      "intervals": 4080,
      "median": 3.4,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 19,
        "peak": 1
      },
      {
        "count": 22,
        "peak": 1
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.4,
        "frames": 1134
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 960
      },
      {
        "level": "high",
        "p95Ms": 6.9,
        "frames": 749
      },
      {
        "level": "ultra",
        "p95Ms": 6.8,
        "frames": 764
      }
    ]
  },
  {
    "id": "244",
    "topic": "Port flight",
    "name": "Depth support for channel reflections",
    "demo": "coast",
    "time": 6.5,
    "release": "0.244.0",
    "before": "0.243.0",
    "after": "0.244.0",
    "note": "Sample the reflection depth at integer texels. Check four neighbours at a hit, filter the colour along a short axis and fade unsupported edges below bridges and rooflines. The separate return probe reads the linear passes, depth and displayed output.",
    "tip": "Follow the bridge at 6.5 s and the reflection at 7 s. Return from 13 s. Check the edge of the open sea at 17 s with and without reflection.",
    "base": "8424743d0ff6",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4431
      },
      {
        "medianMs": 3.4,
        "p95Ms": 6.7,
        "overBudget": 0,
        "frames": 4521
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4816,
          "systemBusy": 28.6
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4431,
          "systemBusy": 27.7
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4232,
          "systemBusy": 31.2
        }
      ],
      [
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4489,
          "systemBusy": 32.2
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4521,
          "systemBusy": 29.9
        },
        {
          "medianMs": 3.4,
          "p95Ms": 6.7,
          "overBudget": 0,
          "frames": 4258,
          "systemBusy": 27
        }
      ]
    ],
    "render": [
      {
        "draws": 341,
        "triangles": 1472134,
        "estimatedImmutable2DMiB": 40.69
      },
      {
        "draws": 341,
        "triangles": 1472134,
        "estimatedImmutable2DMiB": 40.69
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 4002
      },
      "intervals": 4002,
      "median": 3.4,
      "p95": 6.8,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 3.5,
        "frames": 1131
      },
      {
        "level": "medium",
        "p95Ms": 6.7,
        "frames": 992
      },
      {
        "level": "high",
        "p95Ms": 6.7,
        "frames": 788
      },
      {
        "level": "ultra",
        "p95Ms": 10,
        "frames": 679
      }
    ]
  },
  {
    "id": "245",
    "topic": "Mountain pursuit",
    "name": "Earlier fallback on slow starts",
    "demo": "chase",
    "time": 7.95,
    "release": "0.245.0",
    "before": "0.244.0",
    "after": "0.245.0",
    "note": "Respond to sustained overload inside the first twelve samples. Reduce reflection dimensions below Ultra and draw the Low scene at half the canvas width and height before compositing at full output size.",
    "tip": "Follow the canyon reflection at 7.95 s, the bridge at 5.8 s and exposed ice at 10.4 s. Compare fixed Low and both Auto sessions on each measured adapter.",
    "base": "de3d2fddcda8",
    "browser": "159.0.8154.113",
    "runs": [
      {
        "medianMs": 6.7,
        "p95Ms": 10,
        "overBudget": 0,
        "frames": 2987
      },
      {
        "medianMs": 6.6,
        "p95Ms": 9.9,
        "overBudget": 1,
        "frames": 3186
      }
    ],
    "highPairs": [
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 0,
          "frames": 3202,
          "systemBusy": 25
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2987,
          "systemBusy": 29.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 2,
          "frames": 2919,
          "systemBusy": 27.3
        }
      ],
      [
        {
          "medianMs": 6.6,
          "p95Ms": 9.8,
          "overBudget": 0,
          "frames": 3250,
          "systemBusy": 23.2
        },
        {
          "medianMs": 6.6,
          "p95Ms": 9.9,
          "overBudget": 1,
          "frames": 3186,
          "systemBusy": 25.2
        },
        {
          "medianMs": 6.7,
          "p95Ms": 10,
          "overBudget": 0,
          "frames": 2997,
          "systemBusy": 24
        }
      ]
    ],
    "render": [
      {
        "draws": 267,
        "triangles": 2997969,
        "estimatedImmutable2DMiB": 44.3
      },
      {
        "draws": 267,
        "triangles": 2997969,
        "estimatedImmutable2DMiB": 44.3
      }
    ],
    "automatic": {
      "level": "auto",
      "levels": {
        "high": 2820
      },
      "intervals": 2820,
      "median": 6.7,
      "p95": 10,
      "missed": 0
    },
    "returnChecks": [
      {
        "from": 4.9,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 13,
        "exact": true,
        "count": 0,
        "peak": 0
      },
      {
        "from": 16.7,
        "exact": true,
        "count": 0,
        "peak": 0
      }
    ],
    "stationaryChecks": [
      {
        "count": 0,
        "peak": 0
      },
      {
        "count": 0,
        "peak": 0
      }
    ],
    "acceleratedTiers": [
      {
        "level": "low",
        "p95Ms": 6.7,
        "frames": 796
      },
      {
        "level": "medium",
        "p95Ms": 6.8,
        "frames": 755
      },
      {
        "level": "high",
        "p95Ms": 10,
        "frames": 568
      },
      {
        "level": "ultra",
        "p95Ms": 16.7,
        "frames": 465
      }
    ]
  }
];
