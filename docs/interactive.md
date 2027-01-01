# Make It Real · interactive graphics

These are original WebGL studies. Each pair uses one clock, one camera and the same simulation state. The release studies below show 960 × 540 images per side. The performance figures below measure browser callback intervals on the specified desktop. They include scheduling and refresh effects. They cannot establish GPU time or phone performance.

[See the full upgrade in all three games](../README.md#make-it-real) · [Capture a before and after film](../examples/make-it-real/README.md#before-and-after-for-each-release)

## Release comparisons

[0.200 to 0.215 with films](#from-0200-to-0215) · [0.215 desktop and input](#0215-desktop-and-input-checks) · [0.185 to 0.200 with films](#from-0185-to-0200) · [0.200 desktop and input](#0200-desktop-and-input-checks) · [0.170 to 0.185 with films](#from-0170-to-0185) · [0.185 desktop and input](#0185-desktop-and-input-checks) · [0.155 to 0.170 with films](#from-0155-to-0170) · [0.170 performance and input](#0170-desktop-and-input-checks) · [0.140 to 0.155 with films](#from-0140-to-0155) · [0.155 performance and input](#0155-desktop-and-input-checks) · [0.125 to 0.140 with films](#from-0125-to-0140) · [0.140 performance and input](#0140-desktop-and-input-checks) · [0.110 to 0.125 with films](#from-0110-to-0125) · [0.125 performance and input](#0125-desktop-and-input-checks) · [0.95 to 0.110 with films](#from-095-to-0110) · [0.110 performance and input](#0110-desktop-and-input-checks) · [0.80 to 0.95 with films](#from-080-to-095) · [0.95 performance and input](#095-desktop-and-input-checks) · [0.65 to 0.80](#from-065-to-080) · [0.80 performance and input tests](#080-desktop-and-input-checks) · [0.50 to 0.65](#from-050-to-065) · [0.65 measurements](#final-desktop-and-input-checks) · [Offline gallery](../downloads/make-it-real-gallery.zip?raw=1)

Each row compares the previous release with the next on the same enhanced route. The offline Chrome tests use Windows, an RTX 2080 Super, Three.js r180 and 1280 × 720. Each version runs alone for 20 seconds after two seconds of warm-up. The fixed High tier applies wherever quality tiers are available. Timings measure browser animation intervals, including scheduling. Compare within a row. Through 0.80 each row uses one pair. From 0.81 the summary shows the median-p95 run for each side across three alternating pairs. Small differences can still reflect scheduling noise. The target p95 is at most 16.67 ms.

The separate capture pass uses two live WebGL scenes at 24 fps, explicitly seeking each simulation time. It checks vehicle transforms, camera, game state and HUD text before encoding. The 1280 × 400 silent MP4 places 640 × 360 views side by side with instrument readings above them. Download a movie if the browser cannot preview it. Videos demonstrate motion at a fixed capture rate. The timing tables measure real playback.

| Build | Study | Evidence | p95 ms before → after |
| --- | --- | --- | ---: |
| [0.37.0](#v37) | Alpine terrain | [Still](preview/mir-37.png) · [Movie](video/mir-37.mp4?raw=1) | 10.1 → 10.1 |
| [0.38.0](#v38) | Wind in the pines | [Still](preview/mir-38.png) · [Movie](video/mir-38.mp4?raw=1) | 6.8 → 6.8 |
| [0.39.0](#v39) | Blender vehicle details | [Still](preview/mir-39.png) · [Movie](video/mir-39.mp4?raw=1) | 9.9 → 6.9 |
| [0.40.0](#v40) | Weathered vehicle finishes | [Still](preview/mir-40.png) · [Movie](video/mir-40.mp4?raw=1) | 10.0 → 9.9 |
| [0.41.0](#v41) | Valley lighting | [Still](preview/mir-41.png) · [Movie](video/mir-41.mp4?raw=1) | 10.0 → 10.2 |
| [0.42.0](#v42) | Atmospheric perspective | [Still](preview/mir-42.png) · [Movie](video/mir-42.mp4?raw=1) | 16.8 → 16.8 |
| [0.43.0](#v43) | Low valley clouds | [Still](preview/mir-43.png) · [Movie](video/mir-43.mp4?raw=1) | 13.4 → 16.9 |
| [0.44.0](#v44) | Coastal swell | [Still](preview/mir-44.png) · [Movie](video/mir-44.mp4?raw=1) | 10.1 → 10.1 |
| [0.45.0](#v45) | Fresh snow tracks | [Still](preview/mir-45.png) · [Movie](video/mir-45.mp4?raw=1) | 10.0 → 10.0 |
| [0.46.0](#v46) | Wingtip vapour | [Still](preview/mir-46.png) · [Movie](video/mir-46.mp4?raw=1) | 33.3 → 40.0 |
| [0.47.0](#v47) | Moving aircraft exposure | [Still](preview/mir-47.png) · [Movie](video/mir-47.mp4?raw=1) | 13.4 → 13.5 |
| [0.48.0](#v48) | Port traffic and skyline | [Still](preview/mir-48.png) · [Movie](video/mir-48.mp4?raw=1) | 9.9 → 9.9 |
| [0.49.0](#v49) | Filmic highlights | [Still](preview/mir-49.png) · [Movie](video/mir-49.mp4?raw=1) | 13.4 → 16.7 |
| [0.50.0](#v50) | Adaptive scene controls | [Still](preview/mir-50.png) · [Movie](video/mir-50.mp4?raw=1) | 16.7 → 17.1 |
| [0.51.0](#v51) | Terrain distance bands | [Still](preview/mir-51.png) · [Movie](video/mir-51.mp4?raw=1) | 10.0 → 10.0 |
| [0.52.0](#v52) | Jointed valley cliffs | [Still](preview/mir-52.png) · [Movie](video/mir-52.mp4?raw=1) | 6.8 → 13.3 |
| [0.53.0](#v53) | Triplanar mineral relief | [Still](preview/mir-53.png) · [Movie](video/mir-53.mp4?raw=1) | 10.4 → 13.4 |
| [0.54.0](#v54) | Riverbank boulders and scree | [Still](preview/mir-54.png) · [Movie](video/mir-54.mp4?raw=1) | 10.0 → 13.2 |
| [0.55.0](#v55) | Wet stone and alpine deposits | [Still](preview/mir-55.png) · [Movie](video/mir-55.mp4?raw=1) | 16.8 → 20.0 |
| [0.56.0](#v56) | Surface planting | [Still](preview/mir-56.png) · [Movie](video/mir-56.mp4?raw=1) | 10.0 → 10.0 |
| [0.57.0](#v57) | Alpine conifer varieties | [Still](preview/mir-57.png) · [Movie](video/mir-57.mp4?raw=1) | 6.7 → 6.7 |
| [0.58.0](#v58) | Riparian shrubs and grasses | [Still](preview/mir-58.png) · [Movie](video/mir-58.mp4?raw=1) | 16.5 → 16.8 |
| [0.59.0](#v59) | Snow-laden branches | [Still](preview/mir-59.png) · [Movie](video/mir-59.mp4?raw=1) | 6.7 → 6.8 |
| [0.60.0](#v60) | Continuous tree transitions | [Still](preview/mir-60.png) · [Movie](video/mir-60.mp4?raw=1) | 6.7 → 6.7 |
| [0.61.0](#v61) | Waterfront districts | [Still](preview/mir-61.png) · [Movie](video/mir-61.mp4?raw=1) | 6.7 → 6.8 |
| [0.62.0](#v62) | Five architectural profiles | [Still](preview/mir-62.png) · [Movie](video/mir-62.mp4?raw=1) | 6.7 → 6.8 |
| [0.63.0](#v63) | Parallax rooms and glazing | [Still](preview/mir-63.png) · [Movie](video/mir-63.mp4?raw=1) | 6.8 → 10.0 |
| [0.64.0](#v64) | Bridge spans and promenades | [Still](preview/mir-64.png) · [Movie](video/mir-64.mp4?raw=1) | 6.7 → 6.7 |
| [0.65.0](#v65) | Valley clarity and environment gallery | [Still](preview/mir-65.png) · [Movie](video/mir-65.mp4?raw=1) · [Ice Run](#snowy-escarpments) | 10.0 → 6.8 |
| [0.66.0](#v66) | Scanned stone at metre scale | [Still](preview/mir-66.png) · [Movie](video/mir-66.mp4?raw=1) | 10.0 → 10.1 |
| [0.67.0](#v67) | Fractured valley ridges | [Still](preview/mir-67.png) · [Movie](video/mir-67.mp4?raw=1) | 10.1 → 10.1 |
| [0.68.0](#v68) | Cross-grain mineral layers | [Still](preview/mir-68.png) · [Movie](video/mir-68.mp4?raw=1) | 10.1 → 10.1 |
| [0.69.0](#v69) | Broken stone and snow caps | [Still](preview/mir-69.png) · [Movie](video/mir-69.mp4?raw=1) | 10.1 → 13.3 |
| [0.70.0](#v70) | Enamel, glazing and exposed alloy | [Still](preview/mir-70.png) · [Movie](video/mir-70.mp4?raw=1) | 10.1 → 10.2 |
| [0.71.0](#v71) | Granular snow and compacted ruts | [Still](preview/mir-71.png) · [Movie](video/mir-71.mp4?raw=1) | 10.0 → 10.3 |
| [0.72.0](#v72) | Blender branch library | [Still](preview/mir-72.png) · [Movie](video/mir-72.mp4?raw=1) | 6.9 → 10.0 |
| [0.73.0](#v73) | Slope and moisture stands | [Still](preview/mir-73.png) · [Movie](video/mir-73.mp4?raw=1) | 10.0 → 10.0 |
| [0.74.0](#v74) | Frosted branches and winter light | [Still](preview/mir-74.png) · [Movie](video/mir-74.mp4?raw=1) | 10.0 → 10.1 |
| [0.75.0](#v75) | District facade materials | [Still](preview/mir-75.png) · [Movie](video/mir-75.mp4?raw=1) | 10.1 → 10.2 |
| [0.76.0](#v76) | Window surrounds and roof plant | [Still](preview/mir-76.png) · [Movie](video/mir-76.mp4?raw=1) | 10.1 → 13.4 |
| [0.77.0](#v77) | Reflected banks and room blinds | [Still](preview/mir-77.png) · [Movie](video/mir-77.mp4?raw=1) | 13.4 → 13.4 |
| [0.78.0](#v78) | Quay trees and bridge decks | [Still](preview/mir-78.png) · [Movie](video/mir-78.mp4?raw=1) | 10.2 → 13.3 |
| [0.79.0](#v79) | Depth separation and steady sunlight | [Still](preview/mir-79.png) · [Movie](video/mir-79.mp4?raw=1) | 6.8 → 10.0 |
| [0.80.0](#v80) | Harbour sunlight and route budgets | [Still](preview/mir-80.png) · [Movie](video/mir-80.mp4?raw=1) | 6.8 → 6.8 |
| [0.81.0](#v81) | Metric stone across both banks | [Still](preview/mir-81.png) · [Movie](video/mir-81.mp4?raw=1) | 10.0 → 10.0 |
| [0.82.0](#v82) | Continuous cliff beds and notched crests | [Still](preview/mir-82.png) · [Movie](video/mir-82.mp4?raw=1) | 12.5 → 10.1 |
| [0.83.0](#v83) | Jointed slabs and river sediment | [Still](preview/mir-83.png) · [Movie](video/mir-83.mp4?raw=1) | 10.0 → 10.0 |
| [0.84.0](#v84) | Coastal rock and winter caps | [Still](preview/mir-84.png) · [Movie](video/mir-84.mp4?raw=1) | 6.9 → 6.7 |
| [0.85.0](#v85) | Fitted airframe and rally finishes | [Still](preview/mir-85.png) · [Movie](video/mir-85.mp4?raw=1) | 10.1 → 10.1 |
| [0.86.0](#v86) | Mixed ages in the mountain forest | [Still](preview/mir-86.png) · [Movie](video/mir-86.mp4?raw=1) | 10.1 → 10.3 |
| [0.87.0](#v87) | Sheltered brush and tidal grass | [Still](preview/mir-87.png) · [Movie](video/mir-87.mp4?raw=1) | 10.1 → 10.1 |
| [0.88.0](#v88) | Windward snow and a shorter shutter | [Still](preview/mir-88.png) · [Movie](video/mir-88.mp4?raw=1) | 10.0 → 10.0 |
| [0.89.0](#v89) | Window bays by actual wall span | [Still](preview/mir-89.png) · [Movie](video/mir-89.mp4?raw=1) | 6.8 → 6.8 |
| [0.90.0](#v90) | District rooflines and three crossings | [Still](preview/mir-90.png) · [Movie](video/mir-90.mp4?raw=1) | 6.7 → 6.7 |
| [0.91.0](#v91) | Construction courses and service roofs | [Still](preview/mir-91.png) · [Movie](video/mir-91.mp4?raw=1) | 6.7 → 6.7 |
| [0.92.0](#v92) | Glazing and occupied rooms | [Still](preview/mir-92.png) · [Movie](video/mir-92.mp4?raw=1) | 6.7 → 6.7 |
| [0.93.0](#v93) | Doorsteps and quay waterlines | [Still](preview/mir-93.png) · [Movie](video/mir-93.mp4?raw=1) | 6.7 → 6.7 |
| [0.94.0](#v94) | Shared sky light and snow in the beams | [Still](preview/mir-94.png) · [Movie](video/mir-94.mp4?raw=1) | 13.3 → 10.1 |
| [0.95.0](#v95) | Distance budgets and the 64-pair gallery | [Still](preview/mir-95.png) · [Movie](video/mir-95.mp4?raw=1) | 13.4 → 13.3 |
| [0.96.0](#v96) | Side valleys and broken mountain profiles | [Still](preview/mir-96.png) · [Movie](video/mir-96.mp4?raw=1) | 10.1 → 13.3 |
| [0.97.0](#v97) | Bedding, fresh faces and sediment | [Still](preview/mir-97.png) · [Movie](video/mir-97.mp4?raw=1) | 10.0 → 13.3 |
| [0.98.0](#v98) | Slab footprints and sheltered gravel | [Still](preview/mir-98.png) · [Movie](video/mir-98.mp4?raw=1) | 10.0 → 10.0 |
| [0.99.0](#v99) | Sea ledges and wind-cut snow caps | [Still](preview/mir-99.png) · [Movie](video/mir-99.mp4?raw=1) | 10.1 → 6.7 |
| [0.100.0](#v100) | Aircraft paint, glazing and exhaust collars | [Still](preview/mir-100.png) · [Movie](video/mir-100.mp4?raw=1) | 10.0 → 10.0 |
| [0.101.0](#v101) | Grass, brush and low moss | [Still](preview/mir-101.png) · [Movie](video/mir-101.mp4?raw=1) | 16.4 → 13.5 |
| [0.102.0](#v102) | Sheltered groves and saplings | [Still](preview/mir-102.png) · [Movie](video/mir-102.mp4?raw=1) | 10.1 → 10.2 |
| [0.103.0](#v103) | Forked winter crowns and snow load | [Still](preview/mir-103.png) · [Movie](video/mir-103.mp4?raw=1) | 13.4 → 13.3 |
| [0.104.0](#v104) | Glaze, tread and rear deposits | [Still](preview/mir-104.png) · [Movie](video/mir-104.mp4?raw=1) | 10.2 → 13.3 |
| [0.105.0](#v105) | Three distinct waterfront profiles | [Still](preview/mir-105.png) · [Movie](video/mir-105.mp4?raw=1) | 10.1 → 10.0 |
| [0.106.0](#v106) | Deep window returns and service floors | [Still](preview/mir-106.png) · [Movie](video/mir-106.mp4?raw=1) | 10.0 → 10.1 |
| [0.107.0](#v107) | Rooms by floor and moving reflections | [Still](preview/mir-107.png) · [Movie](video/mir-107.mp4?raw=1) | 10.0 → 9.9 |
| [0.108.0](#v108) | Street contact and launch wakes | [Still](preview/mir-108.png) · [Movie](video/mir-108.mp4?raw=1) | 6.9 → 10.0 |
| [0.109.0](#v109) | Sun transmission across the landscape | [Still](preview/mir-109.png) · [Movie](video/mir-109.mp4?raw=1) | 10.0 → 10.1 |
| [0.110.0](#v110) | Visible detail budgets and the 79-pair gallery | [Still](preview/mir-110.png) · [Movie](video/mir-110.mp4?raw=1) | 10.0 → 10.0 |
| [0.111.0](#v111) | Overlapping ridges at the river bend | [Still](preview/mir-111.png) · [Movie](video/mir-111.mp4?raw=1) | 13.4 → 16.6 |
| [0.112.0](#v112) | Cross joints and ledge breaks | [Still](preview/mir-112.png) · [Movie](video/mir-112.mp4?raw=1) | 13.5 → 13.4 |
| [0.113.0](#v113) | Rocky ground and gravel on the banks | [Still](preview/mir-113.png) · [Movie](video/mir-113.mp4?raw=1) | 13.4 → 13.4 |
| [0.114.0](#v114) | Runoff, mineral stains and lichen | [Still](preview/mir-114.png) · [Movie](video/mir-114.mp4?raw=1) | 13.4 → 13.4 |
| [0.115.0](#v115) | Contrasting headlands and coves | [Still](preview/mir-115.png) · [Movie](video/mir-115.mp4?raw=1) | 10.1 → 10.1 |
| [0.116.0](#v116) | Frost breaks on clear ice | [Still](preview/mir-116.png) · [Movie](video/mir-116.mp4?raw=1) | 6.7 → 6.8 |
| [0.117.0](#v117) | Wheel spray and rear snow pickup | [Still](preview/mir-117.png) · [Movie](video/mir-117.mp4?raw=1) | 10.0 → 10.1 |
| [0.118.0](#v118) | Wooded gullies and exposed chutes | [Still](preview/mir-118.png) · [Movie](video/mir-118.mp4?raw=1) | 10.1 → 13.3 |
| [0.119.0](#v119) | A wooded approach to the port | [Still](preview/mir-119.png) · [Movie](video/mir-119.mp4?raw=1) | 10.2 → 10.0 |
| [0.120.0](#v120) | Lower snow-laden boughs | [Still](preview/mir-120.png) · [Movie](video/mir-120.mp4?raw=1) | 10.0 → 10.0 |
| [0.121.0](#v121) | Quay setbacks and a signal gallery | [Still](preview/mir-121.png) · [Movie](video/mir-121.mp4?raw=1) | 13.4 → 16.6 |
| [0.122.0](#v122) | Physical reveals around curved windows | [Still](preview/mir-122.png) · [Movie](video/mir-122.mp4?raw=1) | 13.2 → 10.2 |
| [0.123.0](#v123) | Reflected traffic and grouped rooms | [Still](preview/mir-123.png) · [Movie](video/mir-123.mp4?raw=1) | 16.5 → 16.6 |
| [0.124.0](#v124) | Cloud shade and surface highlights | [Still](preview/mir-124.png) · [Movie](video/mir-124.mp4?raw=1) | 16.7 → 16.7 |
| [0.125.0](#v125) | Projected detail and the 94-pair gallery | [Still](preview/mir-125.png) · [Movie](video/mir-125.mp4?raw=1) | 16.7 → 13.4 |
| [0.126.0](#v126) | Recessed walls above the river | [Still](preview/mir-126.png) · [Movie](video/mir-126.mp4?raw=1) | 13.4 → 13.5 |
| [0.127.0](#v127) | Rockfall fans along the banks | [Still](preview/mir-127.png) · [Movie](video/mir-127.mp4?raw=1) | 13.3 → 13.3 |
| [0.128.0](#v128) | Aligned cliff and gravel materials | [Still](preview/mir-128.png) · [Movie](video/mir-128.mp4?raw=1) | 13.1 → 13.3 |
| [0.129.0](#v129) | Snow chutes and damp seams | [Still](preview/mir-129.png) · [Movie](video/mir-129.mp4?raw=1) | 13.3 → 13.3 |
| [0.130.0](#v130) | Mixed-age stands and clearings | [Still](preview/mir-130.png) · [Movie](video/mir-130.mp4?raw=1) | 13.2 → 13.4 |
| [0.131.0](#v131) | Weathered rock at the tide line | [Still](preview/mir-131.png) · [Movie](video/mir-131.mp4?raw=1) | 10.0 → 10.0 |
| [0.132.0](#v132) | A sheltered landing before the city | [Still](preview/mir-132.png) · [Movie](video/mir-132.mp4?raw=1) | 13.3 → 10.2 |
| [0.133.0](#v133) | Distinct plots and podiums by district | [Still](preview/mir-133.png) · [Movie](video/mir-133.mp4?raw=1) | 10.0 → 10.0 |
| [0.134.0](#v134) | Blue glass, warm masonry and metal | [Still](preview/mir-134.png) · [Movie](video/mir-134.mp4?raw=1) | 10.0 → 10.0 |
| [0.135.0](#v135) | Shop thresholds, awnings and service bays | [Still](preview/mir-135.png) · [Movie](video/mir-135.mp4?raw=1) | 16.6 → 16.6 |
| [0.136.0](#v136) | Sheltered waves and reflected sunlight | [Still](preview/mir-136.png) · [Movie](video/mir-136.mp4?raw=1) | 13.4 → 13.4 |
| [0.137.0](#v137) | Asymmetric snow loads on conifers | [Still](preview/mir-137.png) · [Movie](video/mir-137.mp4?raw=1) | 13.3 → 13.3 |
| [0.138.0](#v138) | Compressed tracks and broken ice | [Still](preview/mir-138.png) · [Movie](video/mir-138.mp4?raw=1) | 6.7 → 6.8 |
| [0.139.0](#v139) | Wheel shadows and separate powder plumes | [Still](preview/mir-139.png) · [Movie](video/mir-139.mp4?raw=1) | 6.8 → 6.8 |
| [0.140.0](#v140) | Projected detail and the 109-pair gallery | [Still](preview/mir-140.png) · [Movie](video/mir-140.mp4?raw=1) | 16.8 → 16.7 |
| [0.141.0](#v141) | Undercut walls at river level | [Still](preview/mir-141.png) · [Movie](video/mir-141.mp4?raw=1) | 16.6 → 13.4 |
| [0.142.0](#v142) | Oblique fractures and anchored rubble | [Still](preview/mir-142.png) · [Movie](video/mir-142.mp4?raw=1) | 13.4 → 13.3 |
| [0.143.0](#v143) | Shared mineral beds and damp edges | [Still](preview/mir-143.png) · [Movie](video/mir-143.mp4?raw=1) | 13.5 → 16.6 |
| [0.144.0](#v144) | Uneven branch tips and crown gaps | [Still](preview/mir-144.png) · [Movie](video/mir-144.mp4?raw=1) | 16.7 → 19.9 |
| [0.145.0](#v145) | Broken moss cushions and sheltered ground cover | [Still](preview/mir-145.png) · [Movie](video/mir-145.mp4?raw=1) | 13.4 → 13.3 |
| [0.146.0](#v146) | Wave-cut steps at the harbour mouth | [Still](preview/mir-146.png) · [Movie](video/mir-146.mp4?raw=1) | 13.4 → 13.4 |
| [0.147.0](#v147) | Woodland walk and three stepped workshops | [Still](preview/mir-147.png) · [Movie](video/mir-147.mp4?raw=1) | 16.5 → 16.8 |
| [0.148.0](#v148) | Working roofs, stepped towers and open courts | [Still](preview/mir-148.png) · [Movie](video/mir-148.mp4?raw=1) | 13.4 → 16.6 |
| [0.149.0](#v149) | Metal edges and weathered facade materials | [Still](preview/mir-149.png) · [Movie](video/mir-149.mp4?raw=1) | 13.3 → 13.3 |
| [0.150.0](#v150) | Recessed suites and moving reflections | [Still](preview/mir-150.png) · [Movie](video/mir-150.mp4?raw=1) | 13.2 → 13.3 |
| [0.151.0](#v151) | Quay paving and shop thresholds | [Still](preview/mir-151.png) · [Movie](video/mir-151.mp4?raw=1) | 9.9 → 10.0 |
| [0.152.0](#v152) | Rooted winter cuts and uneven snow loads | [Still](preview/mir-152.png) · [Movie](video/mir-152.mp4?raw=1) | 10.1 → 10.0 |
| [0.153.0](#v153) | Broken tread edges and canopy shade | [Still](preview/mir-153.png) · [Movie](video/mir-153.mp4?raw=1) | 10.1 → 10.1 |
| [0.154.0](#v154) | River fragment budgets and repeatability probes | [Still](preview/mir-154.png) · [Movie](video/mir-154.mp4?raw=1) | 13.3 → 13.4 |
| [0.155.0](#v155) | Route detail limits and the 124-pair gallery | [Still](preview/mir-155.png) · [Movie](video/mir-155.mp4?raw=1) | 9.9 → 9.9 |
| [0.156.0](#v156) | Fins, shelves and fans on both banks | [Still](preview/mir-156.png) · [Movie](video/mir-156.mp4?raw=1) | 20.0 → 23.4 |
| [0.157.0](#v157) | Fractures across the river ledges | [Still](preview/mir-157.png) · [Movie](video/mir-157.mp4?raw=1) | 20.0 → 27.3 |
| [0.158.0](#v158) | Mineral grain follows the river dip | [Still](preview/mir-158.png) · [Movie](video/mir-158.mp4?raw=1) | 20.0 → 20.1 |
| [0.159.0](#v159) | Broken rock at the waterline | [Still](preview/mir-159.png) · [Movie](video/mir-159.mp4?raw=1) | 20.0 → 20.2 |
| [0.160.0](#v160) | Wind-shaped tree crowns | [Still](preview/mir-160.png) · [Movie](video/mir-160.mp4?raw=1) | 16.7 → 16.7 |
| [0.161.0](#v161) | Sheltered groves above the channel | [Still](preview/mir-161.png) · [Movie](video/mir-161.mp4?raw=1) | 16.7 → 16.7 |
| [0.162.0](#v162) | Eroded headland and sheltered tide pools | [Still](preview/mir-162.png) · [Movie](video/mir-162.mp4?raw=1) | 10.1 → 10.1 |
| [0.163.0](#v163) | Terraces and workshop access | [Still](preview/mir-163.png) · [Movie](video/mir-163.mp4?raw=1) | 10.0 → 10.0 |
| [0.164.0](#v164) | District rooflines and open courts | [Still](preview/mir-164.png) · [Movie](video/mir-164.mp4?raw=1) | 10.3 → 10.1 |
| [0.165.0](#v165) | Window returns and paired floors | [Still](preview/mir-165.png) · [Movie](video/mir-165.mp4?raw=1) | 10.1 → 13.3 |
| [0.166.0](#v166) | Shaded shopfronts and a gradual detail transition | [Still](preview/mir-166.png) · [Movie](video/mir-166.mp4?raw=1) | 10.0 → 10.0 |
| [0.167.0](#v167) | Loaded winter branches and broken shelves | [Still](preview/mir-167.png) · [Movie](video/mir-167.mp4?raw=1) | 10.0 → 10.0 |
| [0.168.0](#v168) | Ice between the wheel tracks | [Still](preview/mir-168.png) · [Movie](video/mir-168.mp4?raw=1) | 10.1 → 10.1 |
| [0.169.0](#v169) | Projected near branches and repeatable frame probes | [Still](preview/mir-169.png) · [Movie](video/mir-169.mp4?raw=1) | 19.9 → 16.7 |
| [0.170.0](#v170) | Projected feature widths and host integration | [Still](preview/mir-170.png) · [Movie](video/mir-170.mp4?raw=1) | 16.6 → 13.4 |
| [0.171.0](#v171) | A lower spur at the left bend | [Still](preview/mir-171.png) · [Movie](video/mir-171.mp4?raw=1) | 16.8 → 16.7 |
| [0.172.0](#v172) | Cross fractures and broken returns | [Still](preview/mir-172.png) · [Movie](video/mir-172.mp4?raw=1) | 16.7 → 16.7 |
| [0.173.0](#v173) | Fault offsets and mineral beds | [Still](preview/mir-173.png) · [Movie](video/mir-173.mp4?raw=1) | 10.0 → 10.1 |
| [0.174.0](#v174) | Runoff channels and supported river debris | [Still](preview/mir-174.png) · [Movie](video/mir-174.mp4?raw=1) | 13.3 → 13.3 |
| [0.175.0](#v175) | Open branch ends through the flight pass | [Still](preview/mir-175.png) · [Movie](video/mir-175.mp4?raw=1) | 10.1 → 10.0 |
| [0.176.0](#v176) | Sheltered stands and litter along the slopes | [Still](preview/mir-176.png) · [Movie](video/mir-176.mp4?raw=1) | 10.0 → 10.0 |
| [0.177.0](#v177) | Connected gullies and sheltered snow | [Still](preview/mir-177.png) · [Movie](video/mir-177.mp4?raw=1) | 10.1 → 10.0 |
| [0.178.0](#v178) | Broken salt benches and a sheltered inlet | [Still](preview/mir-178.png) · [Movie](video/mir-178.mp4?raw=1) | 10.0 → 10.1 |
| [0.179.0](#v179) | Warehouse runs, office atria and open courts | [Still](preview/mir-179.png) · [Movie](video/mir-179.mp4?raw=1) | 6.7 → 6.7 |
| [0.180.0](#v180) | Brick courses, concrete slabs and rooftop services | [Still](preview/mir-180.png) · [Movie](video/mir-180.mp4?raw=1) | 6.7 → 6.8 |
| [0.181.0](#v181) | Interior returns behind moving glass | [Still](preview/mir-181.png) · [Movie](video/mir-181.mp4?raw=1) | 13.4 → 16.5 |
| [0.182.0](#v182) | From each entrance to the quay | [Still](preview/mir-182.png) · [Movie](video/mir-182.mp4?raw=1) | 13.3 → 13.4 |
| [0.183.0](#v183) | Broken winter shelves and branch snow | [Still](preview/mir-183.png) · [Movie](video/mir-183.mp4?raw=1) | 13.1 → 10.1 |
| [0.184.0](#v184) | Powder, compacted tracks and clear ice | [Still](preview/mir-184.png) · [Movie](video/mir-184.mp4?raw=1) | 9.9 → 10.0 |
| [0.185.0](#v185) | Physical surface sizes across three routes | [Still](preview/mir-185.png) · [Movie](video/mir-185.mp4?raw=1) | 13.4 → 13.4 |
| [0.186.0](#v186) | A divided crest at the left bend | [Still](preview/mir-186.png) · [Movie](video/mir-186.mp4?raw=1) | 19.9 → 16.7 |
| [0.187.0](#v187) | Dipping fracture planes on both banks | [Still](preview/mir-187.png) · [Movie](video/mir-187.mp4?raw=1) | 16.7 → 16.6 |
| [0.188.0](#v188) | Ridges cut by branching snow gullies | [Still](preview/mir-188.png) · [Movie](video/mir-188.mp4?raw=1) | 13.3 → 10.1 |
| [0.189.0](#v189) | Fracture patina and moisture at the inlet | [Still](preview/mir-189.png) · [Movie](video/mir-189.mp4?raw=1) | 10.1 → 10.0 |
| [0.190.0](#v190) | Heat tint, painted wings and canopy reflections | [Still](preview/mir-190.png) · [Movie](video/mir-190.mp4?raw=1) | 10.1 → 13.3 |
| [0.191.0](#v191) | Forest openings along drainage lines | [Still](preview/mir-191.png) · [Movie](video/mir-191.mp4?raw=1) | 10.1 → 10.1 |
| [0.192.0](#v192) | Forked boughs and snow pockets | [Still](preview/mir-192.png) · [Movie](video/mir-192.mp4?raw=1) | 6.7 → 6.7 |
| [0.193.0](#v193) | Lichen and litter on supported ledges | [Still](preview/mir-193.png) · [Movie](video/mir-193.mp4?raw=1) | 10.1 → 10.1 |
| [0.194.0](#v194) | A low working harbour and two groups of towers | [Still](preview/mir-194.png) · [Movie](video/mir-194.mp4?raw=1) | 6.8 → 6.7 |
| [0.195.0](#v195) | Brick piers, balcony slabs and inset glass | [Still](preview/mir-195.png) · [Movie](video/mir-195.mp4?raw=1) | 6.8 → 6.8 |
| [0.196.0](#v196) | Rooftop services, door shadows and a tidal edge | [Still](preview/mir-196.png) · [Movie](video/mir-196.mp4?raw=1) | 6.8 → 6.7 |
| [0.197.0](#v197) | Crosswind on the open sea and rough river margins | [Still](preview/mir-197.png) · [Movie](video/mir-197.mp4?raw=1) | 9.9 → 6.8 |
| [0.198.0](#v198) | Wheel contact across the frozen stream | [Still](preview/mir-198.png) · [Movie](video/mir-198.mp4?raw=1) | 9.9 → 6.8 |
| [0.199.0](#v199) | Sun across fir shadows and airborne snow | [Still](preview/mir-199.png) · [Movie](video/mir-199.mp4?raw=1) | 9.9 → 10.0 |
| [0.200.0](#v200) | Surface scale across three routes | [Still](preview/mir-200.png) · [Movie](video/mir-200.mp4?raw=1) | 10.1 → 10.0 |
| [0.201.0](#v201) | A deep joint behind the left spur | [Still](preview/mir-201.png) · [Movie](video/mir-201.mp4?raw=1) | 16.9 → 16.7 |
| [0.202.0](#v202) | Paired gullies on the right bank | [Still](preview/mir-202.png) · [Movie](video/mir-202.mp4?raw=1) | 16.7 → 16.9 |
| [0.203.0](#v203) | A second ridge behind the pass | [Still](preview/mir-203.png) · [Movie](video/mir-203.mp4?raw=1) | 13.0 → 10.0 |
| [0.204.0](#v204) | Stone beds that end at a fault | [Still](preview/mir-204.png) · [Movie](video/mir-204.mp4?raw=1) | 26.8 → 26.7 |
| [0.205.0](#v205) | Stone and silt at the waterline | [Still](preview/mir-205.png) · [Movie](video/mir-205.mp4?raw=1) | 13.4 → 16.5 |
| [0.206.0](#v206) | Dark nozzle collars and weathered paint | [Still](preview/mir-206.png) · [Movie](video/mir-206.mp4?raw=1) | 16.9 → 20.0 |
| [0.207.0](#v207) | Wooded benches and open chutes | [Still](preview/mir-207.png) · [Movie](video/mir-207.mp4?raw=1) | 20.0 → 16.7 |
| [0.208.0](#v208) | Snow pockets on split fir sprays | [Still](preview/mir-208.png) · [Movie](video/mir-208.mp4?raw=1) | 6.7 → 6.7 |
| [0.209.0](#v209) | Sheltered groves and seasonal quay trees | [Still](preview/mir-209.png) · [Movie](video/mir-209.mp4?raw=1) | 9.9 → 6.9 |
| [0.210.0](#v210) | The port skyline by district | [Still](preview/mir-210.png) · [Movie](video/mir-210.mp4?raw=1) | 10.0 → 9.9 |
| [0.211.0](#v211) | Window returns around the corner | [Still](preview/mir-211.png) · [Movie](video/mir-211.mp4?raw=1) | 13.3 → 10.2 |
| [0.212.0](#v212) | Canopies, service bays and drain runs | [Still](preview/mir-212.png) · [Movie](video/mir-212.mp4?raw=1) | 13.3 → 13.3 |
| [0.213.0](#v213) | Long swell, crossing ripples and eddies | [Still](preview/mir-213.png) · [Movie](video/mir-213.mp4?raw=1) | 13.3 → 10.1 |
| [0.214.0](#v214) | Clear central ice and pressure ridges | [Still](preview/mir-214.png) · [Movie](video/mir-214.mp4?raw=1) | 10.1 → 6.9 |
| [0.215.0](#v215) | Projected detail across three games | [Still](preview/mir-215.png) · [Movie](video/mir-215.mp4?raw=1) | 16.7 → 16.6 |
| [0.216.0](#v216) | An oblique recess in the right bank | [Still](preview/mir-216.png) · [Movie](video/mir-216.mp4?raw=1) | 16.9 → 16.7 |
| [0.217.0](#v217) | Two cross joints in the left spur | [Still](preview/mir-217.png) · [Movie](video/mir-217.mp4?raw=1) | 16.7 → 16.7 |
| [0.218.0](#v218) | Branching gullies and sheltered snow | [Still](preview/mir-218.png) · [Movie](video/mir-218.mp4?raw=1) | 13.3 → 10.1 |
| [0.219.0](#v219) | Mineral fronts across wet rock | [Still](preview/mir-219.png) · [Movie](video/mir-219.mp4?raw=1) | 20.1 → 20.1 |
| [0.220.0](#v220) | Snow islands in the wheel tracks | [Still](preview/mir-220.png) · [Movie](video/mir-220.mp4?raw=1) | 10.0 → 10.0 |
| [0.221.0](#v221) | Patchy slush and brushed exhaust panels | [Still](preview/mir-221.png) · [Movie](video/mir-221.mp4?raw=1) | 13.3 → 13.3 |
| [0.222.0](#v222) | Saplings rooted in the new rock shelves | [Still](preview/mir-222.png) · [Movie](video/mir-222.mp4?raw=1) | 20.1 → 23.2 |
| [0.223.0](#v223) | Drooping branch tips on winter firs | [Still](preview/mir-223.png) · [Movie](video/mir-223.mp4?raw=1) | 10.1 → 13.3 |
| [0.224.0](#v224) | Salt exposure from inlet to quay | [Still](preview/mir-224.png) · [Movie](video/mir-224.mp4?raw=1) | 13.4 → 13.4 |
| [0.225.0](#v225) | Open courts and offset towers along the canal | [Still](preview/mir-225.png) · [Movie](video/mir-225.mp4?raw=1) | 16.7 → 13.4 |
| [0.226.0](#v226) | Room-scale blinds and inset window heads | [Still](preview/mir-226.png) · [Movie](video/mir-226.mp4?raw=1) | 6.8 → 10.0 |
| [0.227.0](#v227) | Sheltered shop walks and loading platforms | [Still](preview/mir-227.png) · [Movie](video/mir-227.mp4?raw=1) | 10.1 → 13.3 |
| [0.228.0](#v228) | Broken reflections at the river edge | [Still](preview/mir-228.png) · [Movie](video/mir-228.mp4?raw=1) | 10.1 → 16.6 |
<!-- ledger -->

## From 0.110 to 0.125

Start with the earlier build on the left, [0.110.0](https://github.com/Folkex/folkex-blender-studio/commit/9a163e005f66e2e799d646eedeaf94f6df1d02d1). Each film follows the same 20 s timeline on High. The renderer checked all 480 poses, cameras and instrument readings per film before encoding. The [individual changes](#v111) and [performance results](#0125-desktop-and-input-checks) separate quality and cost. Extract the [offline gallery](../downloads/make-it-real-archive.zip?raw=1) to inspect the individual release pairs and play the archived scenes.

### Overlapping mountain ridges

[Watch Mountain pursuit](video/mir-110-125-chase.mp4?raw=1). At 6 s, look past the lead aircraft to the second ridge. The [depth study](#v111) isolates the opening, the [ground maps](#v113) separate the materials and the [canopy mask](#v118) shows which trees survive occlusion. Sunlight now falls across both slopes and the water.

![River bend with consecutive ridges, earlier build left, updated right](preview/mir-110-125-chase.png)

### Port approach and marina

[Watch Coastal flight](video/mir-110-125-coast.mp4?raw=1). Compare the headlands first, then the [signal gallery at 2.55 s](preview/mir-121-approach.png), the business district and the [curved bays](#v122) on the left. The [glass study](#v123) isolates interior lighting and short reflections. The filtered proxies do not include every occluder. Repeated bands remain visible in the water.

![Initial coast at 0.6 s, earlier build left, updated right](preview/mir-110-125-coast.png)

### Winter road and wheel contact

[Watch Ice Run](video/mir-110-125-rally.mp4?raw=1). Look at the snow under the [lower boughs at 8.1 s](preview/mir-120-sharp.png), the [ice breaks](#v116) at 10.4 s and the [spray](#v117) at 12.8 s. The new snow and glazing are visual layers. The recorded car follows the same driving model.

![Ice and wheel paths at 10.4 s, earlier build left, updated right](preview/mir-110-125-rally.png)

## From 0.95 to 0.110

The left side uses [0.95.0](https://github.com/Folkex/folkex-blender-studio/commit/c0ee9280730a794a2dbc27d5510ef73d5cb36710). The right side uses 0.110.0 at the same High preset. Every 20-second film compares 480 simulation states, camera transforms and interface readings. The release ledger above separates individual changes. The desktop sweep below measures playback independently of recording.

### Side valleys and exposed stone

[Watch mountain pursuit](video/mir-95-110-chase.mp4?raw=1). Follow the river toe, openings between the spurs and groups of trees. The geometry study at [0.96](#v96) separates relief from the [material views](#v97). Check the transition to the far bank at speed. The footprint probes cover the detailed slabs.

![Valley approach at six seconds](preview/mir-95-110-chase.png)

### Snow on the trees, road and car

[Watch Ice Run](video/mir-95-110-rally.mp4?raw=1). Compare chipped rock, windward gaps in branches and wheel deposits as the car crosses the icy stretch. Use the [sharp view](#v103) to distinguish moving branches from the shutter.

![Rally surface at 10.4 seconds](preview/mir-95-110-rally.png)

### Waterfront scale

[Watch port flight](video/mir-95-110-coast.mp4?raw=1). Inspect the inlet, the roofline through the bridge, window returns and small wakes. The [facade study](#v106) separates actual fins and sills from the [glazing approximation](#v107). The reflection lookup omits small objects and does not trace every surface.

![Port skyline at 6.5 seconds](preview/mir-95-110-coast.png)

All frames come from the project examples. The terrain uses [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers under [CC0](https://polyhaven.com/license). [Reproduce the studies](../examples/make-it-real/README.md#terrain-habitats-and-the-working-port).

## From 0.80 to 0.95

[0.80.0](https://github.com/Folkex/folkex-blender-studio/commit/83652155b0547175e5e8970e49d665ce0aad4e66) is on the left, 0.95.0 on the right. Both sides run High on the enhanced route. Every film matches 480 simulation, camera and HUD readings, one per frame. At 24 fps each side-by-side replay takes 20 seconds. The summary films have no audio. Open the individual releases above to isolate a change.

### Mountain pursuit at 6 seconds

[Watch the mountain film](video/mir-80-95-chase.mp4?raw=1). Read the scanned stone across the bank and cliff, then follow the mixed crowns through the bend. The regional cuts change the profile. The damp line, shade and vegetation affect the surfaces. The high-speed pass still hides fine rock detail in the distance. [Check the shadow at 16.7 seconds](preview/mir-95-shadow.png). In that additional 0.94 to 0.95 pair the grass on the right now receives the cliff shadow.

![Pursuit river and cliff comparison](preview/mir-80-95-chase.png)

### Ice Run at 8.1 seconds

[Watch the rally film](video/mir-80-95-rally.mp4?raw=1). Compare the road markers, tyre lines, rear body and right-hand trees. The shutter rejects strong depth changes. Ice is broken into patches and loose powder appears in the headlight cones. The reflection remains confined to a fixed stretch of road.

![Winter corner comparison](preview/mir-80-95-rally.png)

### Port flight at 6.5 seconds

[Watch the harbour film](video/mir-80-95-coast.mp4?raw=1). Watch the entrance stone first, then the rooflines, building sides, crossings and moorings. The nearest 77 box sections use measured bay counts. The ten-row reflection map is a static skyline estimate. It omits undercuts and moving vessels.

![Port skyline and glass comparison](preview/mir-80-95-coast.png)

The rock source in all three studies is [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers, released under [CC0](https://polyhaven.com/license). The comparison frames come from the original WebGL examples. [Reproduction commands](../examples/make-it-real/README.md#surface-scale-vegetation-and-architecture).

## From 0.65 to 0.80

Same pose on both sides. The left side comes from [0.65.0](https://github.com/Folkex/folkex-blender-studio/commit/88299ec0b7828530ad49133a3f474e5a7d77a19a). The right side comes from 0.80.0. These stills are cumulative and use the enhanced High preset. Use the individual films above to isolate each change.

**Mountain pursuit at 6 s.** Follow the right bank from the low boulders to the cliff. The close wall uses the [Rock Face 03 scan](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers under [CC0](https://polyhaven.com/license). Branches, cliff geometry and distribution are original. Near mist and distant scattering are controlled separately.

![Mountain pursuit with matched flight state, 0.65 and 0.80](preview/mir-materials-chase.png)

**Ice Run at 5 s.** Inspect the loose snow at the edge of the tyre tracks and the gaps below the canopy. The road shading follows wheel history. Physical steering, grip and collisions stay in the host simulation.

![Ice Run with matched steering and camera, 0.65 and 0.80](preview/mir-materials-rally.png)

**Port flight at 6.5 s.** Compare window frames, glass tints, roadside trees and the bridge. A two-row atlas models the opposite bank in glass. The room interiors are ray-box approximations and exclude moving vehicles from the reflected skyline.

![Port flight over the bridge, 0.65 and 0.80](preview/mir-materials-coast.png)

[Rebuild the cumulative comparisons](../examples/make-it-real/README.md#outdoor-materials-and-visibility) · [Run the four offline demos](../downloads/make-it-real-archive.zip?raw=1)

## From 0.50 to 0.65

These three stills show the cumulative change from the same 0.50 source revision. Both sides use the same High setting, simulation, camera and HUD. The release films above compare consecutive versions. Videos use the capture clock. The interval tests run separately.

### Mountain pursuit at 6 s

![Valley at 6 seconds, 0.50 left and 0.65 right](preview/mir-environment-chase.png)

### Ice Run at 5 s

![Snow road at 5 seconds, 0.50 left and 0.65 right](preview/mir-environment-rally.png)

### Port flight at 6.5 s

![Channel at 6.5 seconds, 0.50 left and 0.65 right](preview/mir-environment-coast.png)

## From 0.36 to 0.50

Each still compares two enhanced views at the same point in the same input tape. The camera, vehicle transforms, simulation state and instruments are matched. Each row in the release table above has a separate 20-second movie and timing run. These three summary stills are visual checks only.

### Mountain pursuit at 10 s

![Mountain pursuit, 0.36 on the left and 0.50 on the right](preview/mir-overall-chase.png)

### Ice Run at 5 s

![Ice Run, 0.36 on the left and 0.50 on the right](preview/mir-overall-rally.png)

### Port flight at 6 s

![Port flight, 0.36 on the left and 0.50 on the right](preview/mir-overall-coast.png)

## Original studies

**[Download the 0.65 offline gallery](https://github.com/Folkex/folkex-blender-studio/blob/88299ec0b7828530ad49133a3f474e5a7d77a19a/downloads/make-it-real-gallery.zip?raw=1)** · Extract everything and open the top-level `index.html`. Choose a release in the menu or a tab for an earlier study. The desktop reports describe the named versions. The demos run the current code. Select **Open demo** for live rendering or **Save desktop report** for recorded measurements.

| Study | Original p95 | Enhanced p95 | Check |
| --- | ---: | ---: | --- |
| [Glacial flight](#v30) | 3.4 ms | 13.4 ms | Cloud volume |
| [Snow rally](#v31) | 6.7 ms | 16.7 ms | Contact and spray |
| [Port flight](#v32) | 3.5 ms | 6.8 ms | Reflections |
| [Mountain pursuit](#v33) | 6.8 ms | 10.0 ms | Camera velocity |
| [Forest detail](#v34) | 6.7 ms (Ultra) | 6.7 ms (High) | Geometry budget |

[Inspect a project](#v35) · [Gallery checks](#v36) · [Run the examples](../examples/make-it-real/README.md#interactive-review) · [Workflow](../skills/folkex-blender-studio/references/make-it-real.md#interactive-scenes-games-and-web-graphics)

<a id="v30"></a>

## 0.30.0 · Matched replay

Previously, only the cabin exposed replay timing. North Passage now checks five camera and airframe poses per run, including both ends. At 2.8 s the baseline returned pixel for pixel. The upgrade reveals the sun in the water and separates the snow line from the woods. The timing control uses Studio with camera shake off.

Headless Chrome 159, Windows, RTX 2080 Super, 1280 × 720, two seconds of warm-up per 20-second run.

| View | Intervals | Median ms | p95 ms |
| --- | ---: | ---: | ---: |
| Original | 5,992 | 3.3 | 3.4 |
| Studio | 1,725 | 10.2 | 13.4 |
| Without physical finishes | 1,693 | 13.2 | 13.4 |
| Without cloud volume | 4,838 | 3.4 | 6.7 |
| Without displaced waves | 1,655 | 13.3 | 13.4 |

Dropping volume reduced p95 by 6.7 ms. The other changes left p95 effectively unchanged. Their negative median deltas warrant repeated runs. One complete-view interval exceeded 16.67 ms. This study uses a scripted flight. No live controls or mobile GPU were tested here. The portable guide now links to the two camera recipes on GitHub.

![North Passage before and after Studio at 2.8 s](preview/mir-replay.png)

<a id="v31"></a>

## 0.31.0 · Snow rally

A plain road and uncoated pines become rutted snow with shaded banks and warm light. Twelve individual switch tests changed pixels, preserved the vehicle, HUD and camera, then restored the enhanced frame exactly. We tested the reflector at 10 s and other layers at 6 s. The automated drive steered right and the 390 px layout fit the viewport. Unit tests exercise contact, finish time, stationary spray and tape repeatability.

The floating sky is original. Treads are pre-existing grooves, independent of the player's path. The depth-neighbour occlusion, lit cones, rim transmission and radial blur are low-cost approximations. The latter protects a central area and needs adjustment for other cameras. The crossing uses a planar reflection masked by the snow. We reduced its intensity to keep the trail visible. This is a timed driving exercise with boundary contacts.

On Windows with headless Chrome 159 and an RTX 2080 Super at 1280 × 720, the two 20-second passes followed separate two-second warm-ups. Median / p95 intervals changed from 3.3 / 6.7 ms to 6.7 / 16.7 ms. The enhanced pass exceeded 16.67 ms on 126 of 2334 intervals.

![Juniper before and after snow banks, cloudy sky, tracks and directional light](preview/mir-rally.png)

<a id="v32"></a>

## 0.32.0 · Coastal city

At 6 s, bare quays become a waterfront with lit towers, streets, bridges and reflected light. Nine switches changed the image individually and returned to the exact starting pixels with the same pose and HUD. The flight follows a fixed channel. Screen-space rays can miss hidden towers or produce streaks near the waterline. Engine glow has its own switch. The city renders into a single-sample target to keep repeated frames stable.

On Windows with headless Chrome 159 and an RTX 2080 Super at 1280 × 720, the two 20-second passes followed separate two-second warm-ups. Median / p95 intervals changed from 3.3 / 3.5 ms to 3.4 / 6.8 ms. The enhanced pass exceeded 16.67 ms on 1 of 4172 intervals.

![The same flight changes from bare quays to a lit city with bridges and water reflections](preview/mir-harbour.png)

<a id="v33"></a>

## 0.33.0 · Mountain pursuit

At the same six-second turn, the flat river gains reflections, banks show rock and trees, and exhaust particles stream behind the twin engines. All six switches made a visible change and returned the exact pixels, with both planes, camera and HUD unchanged. Steering and a 390 px viewport passed in the offline browser.

The GPU updates 1,800 points from fixed seeds, speed and time. A 1/35 s shutter uses the earlier route position at the current speed and lateral offset. Nine taps include the centre. The first 34 metres stay sharp, including nearby scenery. Blur describes camera motion through the landscape. It omits the lead plane’s independent velocity and lateral steering speed. Unit tests cover pauses, jumps, stationary camera, cuts and render target recovery.

On Windows with headless Chrome 159 and an RTX 2080 Super at 1280 × 720, the two 20-second passes followed separate two-second warm-ups. Median / p95 intervals changed from 3.4 / 6.8 ms to 6.7 / 10.0 ms. The enhanced pass exceeded 16.67 ms on 14 of 3028 intervals.

![The same mountain turn with GPU exhaust, textured rock and velocity blur](preview/mir-pursuit.png)

<a id="v34"></a>

## 0.34.0 · Adaptive forest detail

The left view uses the full 0.31 forest (Ultra). The right view locks High on the same frame, retaining the vehicle, HUD, camera, 1280 × 720 output and twelve effects. At six seconds the renderer submitted 3,023,892 triangles in 264 calls on Ultra and 1,040,344 in 268 on High, a 65.6% reduction in triangles across passes. Medium submitted 910,200 and Low 611,888. Distant branches simplify to cones and distant trees stop casting shadows. Transitions can pop at cluster boundaries.

A first implementation submitted 352 calls on High and p95 rose to 10.0 ms. Repacking five batches when a cluster changes tier reduced that overhead. The final fixed-tier comparison on Windows, headless Chrome 159 and RTX 2080 Super used a two-second warm-up per 20-second pass. Ultra recorded 3.3 / 6.7 ms median / p95 and one interval over 16.67 ms in 5,049. High recorded 3.4 / 6.7 ms and nine in 4,632. The reduction in geometry produced no measured p95 speedup here.

All twelve switches passed again. Chromium touch emulation at 360 × 800, 390 × 844 and 844 × 390 verified press, steering, release, 44 px keys, viewport fit and HUD separation. Governor tests exercised overload, recovery, ceilings and pauses. No physical phone was available. Thermals, mobile frame timing and real touch latency remain unverified.

![At the same corner Ultra draws every branch and High reduces detail on trees in the distance](preview/mir-forest.png)

<a id="v35"></a>

## 0.35.0 · Three.js project inspection

Earlier demos only exposed effect switches and replay timing. Inspect scene now produces a local summary with checks for lighting, UVs, transparency, repeated meshes and render load. The source scan found seven categories across 27 example files at this revision. It executed none of them. Browser checks on the original and enhanced views at 6 s produced identical pixels and state before and after each inspection. The table compares the two visual treatments, counting all submitted passes.

| Scene | Visible meshes before → after | Draws before → after | Triangles before → after |
| --- | ---: | ---: | ---: |
| [Rally · High](#v31) | 54 → 59 | 55 → 268 | 232,349 → 1,040,344 |
| [Harbour](#v32) | 164 → 173 | 165 → 346 | 39,848 → 107,292 |
| [Pursuit](#v33) | 325 → 327 | 326 → 496 | 181,292 → 1,580,186 |

The rally’s environment and shadow lights removed two initial prompts. The higher triangle count triggered a distance review. Juniper already uses custom tiers, which the generic LOD check cannot recognize. The pursuit submitted 3,600 points from 1,800 seeds across the reflection and camera passes. Counters describe submitted work. Measure elapsed time separately. All 27 switches passed restoration and state checks.

<a id="v36"></a>

## 0.36.0 · Offline comparison gallery

Before this release the five pairs were static figures with separate timing notes. The [offline gallery](../downloads/make-it-real-archive.zip?raw=1) displays the same original shots at a shared scale, with a divider, labels and recorded desktop metrics. Each exported report retains the source version, treatment names and interval counts. The glacial study includes three extra isolation runs. The gallery ships independently of the personal and plugin ZIPs.

After extraction, headless Chrome with networking disabled opened all four demos. Five image pairs decoded at 1920 × 584. All five reports matched the published p95 values. Tests checked clicks, dragging, keyboard endpoints, 25% touch placement and viewport fit at 360, 390 and 844 px. The package test compares the PNGs byte for byte with the published pairs and checks the complete membership list and both licenses. The gallery is a still comparison. Open a demo to judge movement and measure the current device.

![Offline gallery with the same registered flight on either side of the slider](preview/mir-gallery.png)

<a id="v37"></a>

## 0.37.0 · Alpine terrain

**[chase · 20 s comparison video](video/mir-37.mp4?raw=1)** · 0.36.0 → 0.37.0 · Still at 6 s.

The uniform valley walls gain varying setbacks, terraces, outcrops, scree and a high snow line. The planted areas follow surface normals. The 24 m minimum offset protects the original route. The erosion pattern is procedural. Peaks use the same topology at every distance. The second aircraft and the route stay fixed.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.36.0 | 6.7 | 10.1 | 25 / 2859 |
| 0.37.0 | 6.7 | 10.1 | 13 / 2829 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `ridges` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check37 2cbcdfcf8284 0.37.0 6 ridges`.

![Alpine terrain at 6 s, 0.36.0 on the left and 0.37.0 on the right](preview/mir-37.png)

<a id="v38"></a>

## 0.38.0 · Wind in the pines

**[chase · 20 s comparison video](video/mir-38.mp4?raw=1)** · 0.37.0 → 0.38.0 · Still at 10 s.

The left bank at 10 s shows the change from repeating narrow cones to broader, irregular crowns. Look toward the upper right for stems and gaps between branches. Far stands use a simpler mesh. Detail changes by stand, so a transition may be visible in slow flight.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.37.0 | 6.6 | 6.8 | 0 / 3728 |
| 0.38.0 | 6.6 | 6.8 | 0 / 3647 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `wood` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check38 af111772428b 0.38.0 10 wood`.

![Wind in the pines at 10 s, 0.37.0 on the left and 0.38.0 on the right](preview/mir-38.png)

<a id="v39"></a>

## 0.39.0 · Blender vehicle details

**[rally · 20 s comparison video](video/mir-39.mp4?raw=1)** · 0.38.0 → 0.39.0 · Still at 6 s.

At 6 s the coupe gains louvres, segmented tail lamps, a badge, diffuser fins and recessed tailpipes. The jet kit is available in both flight studies. The comparison measures the rally only. The kits add detail to existing bodies and retain their silhouettes.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.38.0 | 3.4 | 9.9 | 12 / 4318 |
| 0.39.0 | 3.4 | 6.9 | 15 / 4290 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `trim` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `rally build/check39 51c5940a717c 0.39.0 6 trim`.

![Blender vehicle details at 6 s, 0.38.0 on the left and 0.39.0 on the right](preview/mir-39.png)

<a id="v40"></a>

## 0.40.0 · Weathered vehicle finishes

**[chase · 20 s comparison video](video/mir-40.mp4?raw=1)** · 0.39.0 → 0.40.0 · Still at 4 s.

Look along the engine panels, leading edges and enamel during a bank. Variation in reflectivity and local scratches breaks up the continuous painted surfaces. The tile uses a fixed local projection, so expect some stretching on curved areas. The car adds salt residue near the lower body.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.39.0 | 6.6 | 10.0 | 0 / 3360 |
| 0.40.0 | 6.6 | 9.9 | 1 / 3482 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `wear` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check40 677806db9d87 0.40.0 4 wear`.

![Weathered vehicle finishes at 4 s, 0.39.0 on the left and 0.40.0 on the right](preview/mir-40.png)

<a id="v41"></a>

## 0.41.0 · Valley lighting

**[chase · 20 s comparison video](video/mir-41.mp4?raw=1)** · 0.40.0 → 0.41.0 · Still at 7 s.

Check the shaded river bank and engine rims during the bank. A moving shadow box adds tree and terrain occlusion, and the analytic environment gives cool highlights on exposed metal. The probe approximates sky and ground bounce. Distant cliffs fall outside the local shadow map.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.40.0 | 6.7 | 10.0 | 10 / 2864 |
| 0.41.0 | 6.7 | 10.2 | 2 / 2589 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `light` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check41 77534ddd53dc 0.41.0 7 light`.

![Valley lighting at 7 s, 0.40.0 on the left and 0.41.0 on the right](preview/mir-41.png)

<a id="v42"></a>

## 0.42.0 · Atmospheric perspective

**[chase · 20 s comparison video](video/mir-42.mp4?raw=1)** · 0.41.0 → 0.42.0 · Still at 10 s.

The low bend now recedes through cooler air with a directional warm haze near the sun. Check separation of high ridges from nearer banks. The depth pass leaves the sky, the nearest 32 metres and the separately drawn instruments alone. Single scattering is an approximation. An initial trial washed out the upper slopes. A lower optical density and a capped in-scattering term recover the ridgeline in the published run.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.41.0 | 13.3 | 16.8 | 176 / 1447 |
| 0.42.0 | 13.3 | 16.8 | 181 / 1448 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `air` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check42 832af17ac753 0.42.0 10 air`.

![Atmospheric perspective at 10 s, 0.41.0 on the left and 0.42.0 on the right](preview/mir-42.png)

<a id="v43"></a>

## 0.43.0 · Low valley clouds

**[chase · 20 s comparison video](video/mir-43.mp4?raw=1)** · 0.42.0 → 0.43.0 · Still at 6 s.

Watch how the low cloud changes visibility along the water without washing out the jet. The volume stops at the first opaque surface and starts 35 metres from the camera. Sample counts are capped. Thin banks may show stepping on low settings.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.42.0 | 9.9 | 13.4 | 36 / 2179 |
| 0.43.0 | 13.3 | 16.9 | 217 / 1458 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `mist` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check43 f7fbb4efc4cb 0.43.0 6 mist`.

![Low valley clouds at 6 s, 0.42.0 on the left and 0.43.0 on the right](preview/mir-43.png)

<a id="v44"></a>

## 0.44.0 · Coastal swell

**[coast · 20 s comparison video](video/mir-44.mp4?raw=1)** · 0.43.0 → 0.44.0 · Still at 6 s.

The water now breaks up the tower reflections with travelling swells. Look for white caps and a thin line of foam where waves meet the quay. The grid follows the camera. The foam is procedural and off-screen reflection rays still fall back to the sky.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.43.0 | 6.7 | 10.1 | 27 / 2683 |
| 0.44.0 | 6.7 | 10.1 | 30 / 2677 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `surf` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `coast build/check44 8d15b9e1bc8e 0.44.0 6 surf`.

![Coastal swell at 6 s, 0.43.0 on the left and 0.44.0 on the right](preview/mir-44.png)

<a id="v45"></a>

## 0.45.0 · Fresh snow tracks

**[rally · 20 s comparison video](video/mir-45.mp4?raw=1)** · 0.44.0 → 0.45.0 · Still at 5 s.

Follow the grooves behind the rear wheels as the driver crosses the older parallel tracks. Raised edges frame darker, compacted snow. The strip stores a local visual impression, leaving traction and collision geometry unchanged. The older grooves remain visible ahead.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.44.0 | 6.6 | 10.0 | 7 / 3483 |
| 0.45.0 | 6.6 | 10.0 | 14 / 3402 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `ruts` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `rally build/check45 3d920f5e681c 0.45.0 5 ruts`.

![Fresh snow tracks at 5 s, 0.44.0 on the left and 0.45.0 on the right](preview/mir-45.png)

<a id="v46"></a>

## 0.46.0 · Wingtip vapour

**[chase · 20 s comparison video](video/mir-46.mp4?raw=1)** · 0.45.0 → 0.46.0 · Still at 4 s.

Thin trails unroll behind the lead aircraft and follow the bank through a turn. Thirty-two historical samples per wing cover 0.64 seconds, with widening and drift on the GPU. This is a visual condensation model. It does not feed forces back into flight. The first run recorded p95 of 13.6 → 37.2 ms, with 56 / 1,717 → 214 / 1,212 intervals over budget. Because of the large change, the table below repeats the test on the same code, route and device. Both runs count when evaluating stability.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.45.0 | 13.1 | 33.3 | 188 / 1357 |
| 0.46.0 | 13.3 | 40.0 | 293 / 1154 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `vapor` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check46 c60fcf91cbb7 0.46.0 4 vapor`.

![Wingtip vapour at 4 s, 0.45.0 on the left and 0.46.0 on the right](preview/mir-46.png)

<a id="v47"></a>

## 0.47.0 · Moving aircraft exposure

**[chase · 20 s comparison video](video/mir-47.mp4?raw=1)** · 0.46.0 → 0.47.0 · Still at 7 s.

Look at the distant aircraft and the pine silhouettes at the sides of the frame. A 1/30 s recorded pose and a 15-pixel streak cap retain more edge detail in the turn. Occlusion rejection uses the current depth buffer. Thin or transparent objects do not carry independent velocity. Six consecutive five-second system samples during launch and playback ranged from 78.9% to 84.9% CPU usage. This partial observation cannot apportion cost by version.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.46.0 | 10.0 | 13.4 | 27 / 1979 |
| 0.47.0 | 10.0 | 13.5 | 48 / 1872 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `rigid` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check47 c53d6ed36339 0.47.0 7 rigid`.

![Moving aircraft exposure at 7 s, 0.46.0 on the left and 0.47.0 on the right](preview/mir-47.png)

<a id="v48"></a>

## 0.48.0 · Port traffic and skyline

**[coast · 20 s comparison video](video/mir-48.mp4?raw=1)** · 0.47.0 → 0.48.0 · Still at 9 s.

Look at the roofline, horizontal floor bands, street lamps and boats below the bridges. Vehicles follow fixed lanes with deterministic time offsets. The animation supports scrubbing and uses the existing reflection pass. Traffic is decorative and has no collision response.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.47.0 | 6.6 | 9.9 | 4 / 3381 |
| 0.48.0 | 6.6 | 9.9 | 6 / 3395 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `life` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `coast build/check48 fea86283f473 0.48.0 9 life`.

Whole-system CPU occupancy during warm-up and playback was 84.0% → 81.1%. Other processes can contribute to this figure. It is separate from the browser timing above.

![Port traffic and skyline at 9 s, 0.47.0 on the left and 0.48.0 on the right](preview/mir-48.png)

<a id="v49"></a>

## 0.49.0 · Filmic highlights

**[chase · 20 s comparison video](video/mir-49.mp4?raw=1)** · 0.48.0 → 0.49.0 · Still at 12 s.

Look at the brightest engine cores, glints and shaded fuselage in the turn. Highlights compress gently while the bright-pass halo spreads into nearby pixels. The edge filter operates on a single frame and cannot remove all temporal shimmer. The named effect excludes the HUD.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.48.0 | 10.0 | 13.4 | 34 / 1920 |
| 0.49.0 | 10.2 | 16.7 | 97 / 1718 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `film` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check49 84de31401c7d 0.49.0 12 film`.

Whole-system CPU occupancy during warm-up and playback was 86.5% → 85.8%. Other processes can contribute to this figure. It is separate from the browser timing above.

![Filmic highlights at 12 s, 0.48.0 on the left and 0.49.0 on the right](preview/mir-49.png)

<a id="v50"></a>

## 0.50.0 · Adaptive scene controls

**[chase · 20 s comparison video](video/mir-50.mp4?raw=1)** · 0.49.0 → 0.50.0 · Still at 6 s.

The high setting now integrates the valley cloud in eight samples, with lighter haze, shorter tree range, fewer particles and reduced bloom. Both passes lock high for comparability. Use Auto while playing to allow reductions after sustained slow frames. Low settings also limit expensive reflections. Automatic changes are disabled during measurements.

| Version | Median ms | p95 ms | Over 16.67 ms / intervals |
| --- | ---: | ---: | ---: |
| 0.49.0 | 13.3 | 16.7 | 130 / 1553 |
| 0.50.0 | 13.3 | 17.1 | 186 / 1474 |

Matched 480 poses, cameras and instrument readings. Verified the original return and the `balance` switch. [Run the procedure](../examples/make-it-real/README.md#release-comparisons) with `chase build/check50 91338dc6b3be 0.50.0 6 balance`.

Whole-system CPU occupancy during warm-up and playback was 93.6% → 93.2%. Other processes can contribute to this figure. It is separate from the browser timing above.

![Adaptive scene controls at 6 s, 0.49.0 on the left and 0.50.0 on the right](preview/mir-50.png)

### Quality tiers on the final pursuit

This separate run used the extracted gallery in an offline Chrome window with no recording. Each fixed tier ran the same enhanced route for 20 s after 2 s of warm-up. All four poses, cameras and instrument readings matched at 6 s. Draw calls and submitted triangles include every pass at that instant. CPU figures cover the whole computer over each run. Read the rows in execution order.

| Tier | Median ms | p95 ms | Over 16.67 ms / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| High | 10.1 | 16.5 | 55 / 1778 | 2,557,938 | 862 | 86.8% |
| Low | 3.4 | 6.8 | 5 / 4000 | 673,111 | 341 | 82.0% |
| Ultra | 10.0 | 16.7 | 95 / 1850 | 2,758,526 | 872 | 77.3% |
| Medium | 10.0 | 13.4 | 46 / 2040 | 1,529,610 | 675 | 90.3% |

A single run is sensitive to scheduling, competing CPU demand and shader warm-up. Use the local report to choose a tier. A repeatable 60 fps on every device remains unverified.

### Offline and touch checks

The extracted archive opened all four demos without network requests. The reviewer loaded all 14 release comparisons and checked the five earlier dividers with pointer and keyboard input. Across the three adaptive demos, 47 effect switches were exercised. Each demo recovered its enhanced canvas exactly after cycling switches, visiting the original and seeking away and back. This check caught a material override on the port jet. Removing weathering now restores inherited material hooks.

Chromium touch emulation at 360 × 800, 390 × 844 and 844 × 390 checked steering and release, HUD separation and button size on all three routes. Physical phone performance, thermal stability and battery use remain unmeasured. The capture scripts and gallery use original scenes and assets.

The release check passed 52 Node tests. Python ran 154 tests with 150 passes and four camera-runtime skips. The dedicated camera environment then passed all 19 tests in those suites, including the four skipped by the first interpreter. The personal ZIP and both plugin packages passed archive verification.

<a id="v51"></a>

## 0.51.0 · Terrain distance bands

**[chase · 20 s comparison video](video/mir-51.mp4?raw=1)** · 0.50.0 → 0.51.0 · Still at 6 s.

Keep continuous riverbank seams while thinning distant terrain and skipping the valley behind the camera. Compare the distant ridge above the lead jet. The near banks retain their original samples. Check the draw table for the reduction in submitted geometry.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.50.0 | 6.6 | 10.0 | 0 / 3489 | 2,557,938 | 862 | 56.5% |
| 0.51.0 | 6.7 | 10.0 | 0 / 3142 | 1,742,994 | 862 | 55.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bands` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check51 fa41777b93cc 0.51.0 6 bands`.

![Terrain distance bands at 6 s, 0.50.0 left and 0.51.0 right](preview/mir-51.png)

<a id="v52"></a>

## 0.52.0 · Jointed valley cliffs

**[chase · 20 s comparison video](video/mir-52.mp4?raw=1)** · 0.51.0 → 0.52.0 · Still at 1.5 s.

Lift broken rock walls above the river with exposed ledges, recessed joints and a stepped shoulder. Check the upper right cliff. On the full source meshes along the replay, area steeper than 75 degrees between elevations 0 and 120 m rose from 1.14% to 42.32% by triangle area. These figures describe the study geometry, not a universal terrain target.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.51.0 | 6.6 | 6.8 | 0 / 3596 | 2,519,604 | 862 | 45.7% |
| 0.52.0 | 6.7 | 13.3 | 8 / 2781 | 1,281,847 | 862 | 62.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `scarps` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check52 7b640e87dd89 0.52.0 1.5 scarps`.

![Jointed valley cliffs at 1.5 s, 0.51.0 left and 0.52.0 right](preview/mir-52.png)

<a id="v53"></a>

## 0.53.0 · Triplanar mineral relief

**[chase · 20 s comparison video](video/mir-53.mp4?raw=1)** · 0.52.0 → 0.53.0 · Still at 14 s.

Blend two scales of packed mineral relief across the three world axes for slope detail, veins and spatially varying roughness. Check the shaded wall on the left for dark seams and rough highlights. The surface pass leaves the cliff profile and draw count intact.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.52.0 | 6.7 | 10.4 | 4 / 2877 | 946,481 | 863 | 68.4% |
| 0.53.0 | 6.7 | 13.4 | 15 / 2397 | 946,481 | 863 | 66.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 14 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `minerals` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check53 86ac5a3b0e7f 0.53.0 14 minerals`.

![Triplanar mineral relief at 14 s, 0.52.0 left and 0.53.0 right](preview/mir-53.png)

<a id="v54"></a>

## 0.54.0 · Riverbank boulders and scree

**[chase · 20 s comparison video](video/mir-54.mp4?raw=1)** · 0.53.0 → 0.54.0 · Still at 16.7 s.

Anchor grouped stones, fractured blocks and smaller debris to the high resolution riverbanks. Look at the outcrops below the right pine stand and the exposed left wall. Instancing groups separate small fragments from blocks. Steep attachments remain exposed and distant terrain simplification can shift the contact point.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.53.0 | 6.6 | 10.0 | 0 / 3320 | 1,050,707 | 863 | 56.8% |
| 0.54.0 | 6.7 | 13.2 | 4 / 2880 | 1,141,143 | 900 | 57.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `scree` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check54 5d72fc53886e 0.54.0 16.7 scree`.

![Riverbank boulders and scree at 16.7 s, 0.53.0 left and 0.54.0 right](preview/mir-54.png)

<a id="v55"></a>

## 0.55.0 · Wet stone and alpine deposits

**[chase · 20 s comparison video](video/mir-55.mp4?raw=1)** · 0.54.0 → 0.55.0 · Still at 16.7 s.

Carry a wet line from the channel onto the boulders and vary moss, erosion marks and snow across cliff shelves. Compare the darker foreground stones and green benches. The wetness assumes a river at zero elevation. Snow gathers on high upward faces, with visibility dependent on weather and camera elevation.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.54.0 | 13.4 | 16.8 | 271 / 1415 | 1,141,143 | 900 | 99.7% |
| 0.55.0 | 16.6 | 20.0 | 514 / 1266 | 1,141,143 | 900 | 98.3% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `deposits` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check55 ccbd59ebfc9d 0.55.0 16.7 deposits`.

![Wet stone and alpine deposits at 16.7 s, 0.54.0 left and 0.55.0 right](preview/mir-55.png)

A second timed comparison of the same offline bundles, without video encoding, measured 13.3 / 16.7 ms on 0.54 and 13.4 / 16.8 ms on 0.55 (median / p95). Over-budget intervals were 155 / 1,536 and 356 / 1,368. System CPU was 96.9% and 99.0%. Both runs exceeded the 60 Hz target. The difference between runs warrants a quieter machine for attribution.

<a id="v56"></a>

## 0.56.0 · Surface planting

**[rally · 20 s comparison video](video/mir-56.mp4?raw=1)** · 0.55.0 → 0.56.0 · Still at 5 s.

Redistribute stands along the bends and anchor each trunk and crown to the actual triangulated snow bank. Follow the row of trees on the right. `node examples/make-it-real/verify-roots.mjs` raycasts the centre and twelve rim samples per trunk. Bases with a gap exceeding 10 cm at every sample fell from 172 to zero across 1,760 trees. The count includes off-camera trees.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.55.0 | 6.6 | 10.0 | 3 / 3422 | 1,054,964 | 275 | 99.9% |
| 0.56.0 | 6.6 | 10.0 | 8 / 3201 | 1,054,964 | 275 | 98.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `roots` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check56 1ba4a1a130f5 0.56.0 5 roots`.

![Surface planting at 5 s, 0.55.0 left and 0.56.0 right](preview/mir-56.png)

<a id="v57"></a>

## 0.57.0 · Alpine conifer varieties

**[rally · 20 s comparison video](video/mir-57.mp4?raw=1)** · 0.56.0 → 0.57.0 · Still at 5 s.

Grow three evergreen habits in juvenile and adult forms with separate stem profiles, drooping fans and sparse distant crowns. Compare the crown widths, lower branch spacing and snow gaps above the left markers. Faceted sprays remain visible up close. The distant representation is intentionally sparse.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.56.0 | 3.4 | 6.7 | 0 / 4852 | 1,054,964 | 275 | 84.0% |
| 0.57.0 | 3.4 | 6.7 | 1 / 4572 | 1,763,794 | 298 | 77.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `species` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check57 3eedf5087193 0.57.0 5 species`.

![Alpine conifer varieties at 5 s, 0.56.0 left and 0.57.0 right](preview/mir-57.png)

<a id="v58"></a>

## 0.58.0 · Riparian shrubs and grasses

**[chase · 20 s comparison video](video/mir-58.mp4?raw=1)** · 0.57.0 → 0.58.0 · Still at 3 s.

Grow patchy grasses and broad shrubs between trees on the lower valley banks. Inspect the low green clumps along the left waterline. An earlier 23-blade design took p95 from 16.6 to 16.9 ms with 428,076 extra submitted triangles at 16.7 s. The published pass uses twelve broader blades, a shorter range and local shadows. Timings span the same route.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.57.0 | 10.1 | 16.5 | 56 / 1729 | 1,466,843 | 900 | 87.2% |
| 0.58.0 | 13.3 | 16.8 | 222 / 1561 | 1,569,947 | 911 | 87.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `cover` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check58 b8dff9ed76be 0.58.0 3 cover`.

![Riparian shrubs and grasses at 3 s, 0.57.0 left and 0.58.0 right](preview/mir-58.png)

<a id="v59"></a>

## 0.59.0 · Snow-laden branches

**[rally · 20 s comparison video](video/mir-59.mp4?raw=1)** · 0.58.0 → 0.59.0 · Still at 5 s.

Weight individual tree fans with patchy snow, bend their tips in passing gusts and add backlit edges. Look for broken snow patches on the near trees. Branches bend about the planted base, with the same gust phase in the shadow pass. The light transmission is an approximate rim response.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.58.0 | 3.4 | 6.7 | 0 / 4882 | 1,763,794 | 298 | 74.6% |
| 0.59.0 | 3.4 | 6.8 | 10 / 4294 | 1,763,794 | 298 | 80.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `boughs` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check59 57bdb946998c 0.59.0 5 boughs`.

![Snow-laden branches at 5 s, 0.58.0 left and 0.59.0 right](preview/mir-59.png)

<a id="v60"></a>

## 0.60.0 · Continuous tree transitions

**[rally · 20 s comparison video](video/mir-60.mp4?raw=1)** · 0.59.0 → 0.60.0 · Still at 8 s.

Blend conifer detail per tree across a 26 m interval and dissolve the outermost stands over 48 m. Follow the trees beside the next bend. Complementary screen samples share the near and distant meshes instead of switching an entire stand at once. The shadow pass receives the same distance thresholds.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.59.0 | 3.3 | 6.7 | 0 / 5247 | 1,751,673 | 298 | 67.7% |
| 0.60.0 | 3.3 | 6.7 | 1 / 5023 | 1,776,377 | 298 | 65.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fade` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check60 33b592d2762c 0.60.0 8 fade`.

![Continuous tree transitions at 8 s, 0.59.0 left and 0.60.0 right](preview/mir-60.png)

<a id="v61"></a>

## 0.61.0 · Waterfront districts

**[coast · 20 s comparison video](video/mir-61.mp4?raw=1)** · 0.60.0 → 0.61.0 · Still at 6 s.

Lay out an old port, a business centre and a marina along the two banks, leaving eleven sites for small public squares. Follow the stepped height profile towards the sea. The city now has 169 occupied parcels and 11 public spaces. Check the left plaza while crossing the bridge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.60.0 | 3.4 | 6.7 | 0 / 4265 | 338,962 | 388 | 77.1% |
| 0.61.0 | 3.4 | 6.8 | 4 / 4267 | 334,714 | 394 | 70.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `districts` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check61 1747c398d094 0.61.0 6 districts`.

![Waterfront districts at 6 s, 0.60.0 left and 0.61.0 right](preview/mir-61.png)

<a id="v62"></a>

## 0.62.0 · Five architectural profiles

**[coast · 20 s comparison video](video/mir-62.mp4?raw=1)** · 0.61.0 → 0.62.0 · Still at 5 s.

Give each block its own combination of occupied podiums, cylindrical balconies, stepped roofs, linked twin wings and tapered towers. Watch the tapered side on the left and staggered waterfront facades on the right. Profiles reuse instanced cylinders, prisms and box sections. Balconies project past their supporting walls.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.61.0 | 3.4 | 6.7 | 1 / 4233 | 334,714 | 394 | 77.2% |
| 0.62.0 | 6.6 | 6.8 | 1 / 3799 | 359,282 | 396 | 75.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shapes` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check62 1a7051dcf07c 0.62.0 5 shapes`.

![Five architectural profiles at 5 s, 0.61.0 left and 0.62.0 right](preview/mir-62.png)

<a id="v63"></a>

## 0.63.0 · Parallax rooms and glazing

**[coast · 20 s comparison video](video/mir-63.mp4?raw=1)** · 0.62.0 → 0.63.0 · Still at 6 s.

Place view-dependent interiors behind window grids with blinds, warm and cool lighting, frames and angle-dependent sky highlights. Watch how the interiors recede behind the mullions near both edges. A directional sky approximation supplies glass highlights. Interiors are visual only and do not contain navigable rooms or reflected neighbouring geometry.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.62.0 | 6.6 | 6.8 | 0 / 3865 | 359,282 | 396 | 68.8% |
| 0.63.0 | 6.6 | 10.0 | 7 / 3213 | 359,282 | 396 | 82.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `rooms` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check63 8a69dfde9a1c 0.63.0 6 rooms`.

![Parallax rooms and glazing at 6 s, 0.62.0 left and 0.63.0 right](preview/mir-63.png)

<a id="v64"></a>

## 0.64.0 · Bridge spans and promenades

**[coast · 20 s comparison video](video/mir-64.mp4?raw=1)** · 0.63.0 → 0.64.0 · Still at 6.5 s.

Connect the bridge towers with stays, hangers and deck markings, then add planted walks, railings, shelters and lit shop fronts. Compare the bridge supports, lower windows and planted edge below the buildings. Small street features are static decoration. The channel, traffic timing and flight route are preserved.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.63.0 | 3.4 | 6.7 | 0 / 4448 | 359,282 | 396 | 67.8% |
| 0.64.0 | 3.4 | 6.7 | 0 / 4580 | 416,882 | 410 | 55.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `streets` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check64 794513895157 0.64.0 6.5 streets`.

![Bridge spans and promenades at 6.5 s, 0.63.0 left and 0.64.0 right](preview/mir-64.png)

<a id="v65"></a>

## 0.65.0 · Valley clarity and environment gallery

**[chase · 20 s comparison video](video/mir-65.mp4?raw=1)** · 0.64.0 → 0.65.0 · Still at 6 s.

Reveal near cliffs and river plants through lighter mist, tune sunlight and cap chase streaks at ten pixels. Batch the two aircraft by material and refresh all three routes in the gallery. Look through the mist at the lead aircraft and both banks. Rigid batching retains material groups and vehicle transforms, with exhaust rendered separately. Low detail also omits small river plants, parallax rooms and the detailed promenade.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.64.0 | 6.6 | 10.0 | 0 / 3314 | 1,132,322 | 903 | 51.8% |
| 0.65.0 | 6.6 | 6.8 | 0 / 3452 | 1,132,322 | 163 | 39.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `definition` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check65 6b207cab9d15 0.65.0 6 definition`.

![Valley clarity and environment gallery at 6 s, 0.64.0 left and 0.65.0 right](preview/mir-65.png)

### Snowy escarpments

**[Ice Run · 20 s comparison](video/mir-65-rally.mp4?raw=1)** · 0.64.0 → 0.65.0 · Still at 5 s.

The winter route now uses folded ridges with slope-driven snow and 320 seeded bank stones. Inspect the profile against the sun and look for dark rock through the snow along the verge. The mountain light is baked into vertex colours with a distance fade. This layer leaves road geometry and contact rules unchanged.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.64.0 | 3.4 | 9.9 | 2 / 3927 | 1,788,706 | 298 | 87.6% |
| 0.65.0 | 6.6 | 10.0 | 18 / 3474 | 1,952,518 | 305 | 95.3% |

This extra run uses the same fixed High method and desktop as the pursuit pair. Matched 480 camera, car and HUD states. Tested steering, the original view and the alpine switch. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check65snow 6b207cab9d15 0.65.0 5 alpine`. The offline gallery stores the main comparison per release.

![Ice Run ridges at 5 s, 0.64 on the left and 0.65 on the right](preview/mir-65-rally.png)

### Final desktop and input checks

The 0.65 release includes fifteen consecutive updates from 0.50. Their fifteen primary films and the extra winter film each contain 480 matched frames at 24 fps. FFmpeg decoded every 20-second movie. The three [cumulative stills](#from-050-to-065) share state with the 0.50 starting point. Inspect the published files at full size to judge silhouettes and branch transitions.

The table below is a separate performance test of the extracted 0.65 gallery on Windows with Chrome, Three.js r180 and an RTX 2080 Super. Each route ran at 1280 × 720 in the order shown, using a two-second warm-up and a twenty-second measurement per fixed tier. The controller and video capture were inactive during timing. Geometry counts include all passes at six seconds. The camera, vehicle state and instruments matched across tiers at that point. Use [the quality sweep](../examples/make-it-real/README.md#quality-sweep) to repeat the test.

| Study | Tier | Median ms | p95 ms | Over 16.67 ms / intervals | Triangles | Draws | System CPU |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mountain pursuit | High | 6.6 | 6.8 | 2 / 3597 | 1,132,322 | 163 | 65.8% |
| Mountain pursuit | Low | 3.3 | 3.4 | 4 / 5824 | 288,134 | 57 | 65.6% |
| Mountain pursuit | Ultra | 6.6 | 10.0 | 2 / 3163 | 1,230,986 | 175 | 59.3% |
| Mountain pursuit | Medium | 3.4 | 6.8 | 9 / 4059 | 644,383 | 107 | 99.4% |
| Ice Run | High | 3.4 | 10.0 | 8 / 3877 | 1,921,149 | 305 | 80.0% |
| Ice Run | Low | 3.3 | 6.6 | 1 / 5537 | 385,672 | 72 | 83.7% |
| Ice Run | Ultra | 3.4 | 10.0 | 13 / 4019 | 5,628,644 | 293 | 77.0% |
| Ice Run | Medium | 3.4 | 6.8 | 9 / 4163 | 1,114,270 | 242 | 82.3% |
| Port flight | High | 6.7 | 10.1 | 9 / 2576 | 416,882 | 410 | 93.4% |
| Port flight | Low | 3.5 | 10.0 | 25 / 3790 | 95,210 | 187 | 96.6% |
| Port flight | Ultra | 6.9 | 13.3 | 43 / 2325 | 513,650 | 410 | 94.8% |
| Port flight | Medium | 6.8 | 13.2 | 28 / 2350 | 294,002 | 410 | 91.6% |

These are browser animation intervals. System CPU includes other processes and varied during the run. Individual slow frames remain possible even with a low p95. The 0.55 and 0.58 comparisons exceeded the target. Avoid estimating GPU time or guaranteed frame rate from these results.

The offline archive contained 41 files. All four demos loaded without external requests. Checked 29 successive comparisons, movie destinations, keyboard and pointer controls, five earlier examples, and 63 effect switches across the three adaptive routes. Switching to the original, seeking and returning recovered the enhanced pixels. Simulated touch input at 360 × 800, 390 × 844 and 844 × 390 passed steering, release, control size and HUD checks on each route. Physical mobile performance, battery life and thermal behaviour remain unmeasured.

The release checks passed 69 Node tests. Python ran 154 tests in the primary suite with four optional camera skips. All 19 cases in the camera suites passed in the local OpenCV environment, including those four. The additional release-ledger check and the archive test also passed. The personal skill and both plugin packages matched their sources.

<a id="v66"></a>

## 0.66.0 · Scanned stone at metre scale

**[chase · 20 s comparison video](video/mir-66.mp4?raw=1)** · 0.65.0 → 0.66.0 · Still at 0.4 s.

Project calibrated colour, relief, occlusion, roughness and height onto the pursuit cliffs. Keep surface maps fixed to the terrain as the aircraft banks. Inspect the right wall. The example uses [Rock Face 03](https://polyhaven.com/a/rock_face_03) by Dario Barresi and Rico Cilliers under [CC0](https://polyhaven.com/license), 2.7 m per repeat. Height darkens recesses. Mip filtering averages very small details at flight distance. Regular repeats are visible on the near bank. Keep this view as a stress test for tile blending.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.65.0 | 6.7 | 10.0 | 8 / 2807 | 1,400,533 | 172 | 83.6% |
| 0.66.0 | 6.8 | 10.1 | 5 / 2432 | 1,400,533 | 172 | 81.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (916 frames) · Medium 6.8 ms (815 frames) · Ultra 10.1 ms (495 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `scan` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check66 88299ec0b782 0.66.0 0.4 scan`.

![Scanned stone at metre scale at 0.4 s, 0.65.0 left and 0.66.0 right](preview/mir-66.png)

<a id="v67"></a>

## 0.67.0 · Fractured valley ridges

**[chase · 20 s comparison video](video/mir-67.mp4?raw=1)** · 0.66.0 → 0.67.0 · Still at 0.4 s.

Grow broken rock ribs from steep terrain samples. Vary bedding angles, ledges and exposed end faces along both banks. Look at the outline of the right cliff and the recessed transitions in side light. These fins are render geometry, with the original route and contact rules intact.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.66.0 | 6.7 | 10.1 | 3 / 2619 | 1,400,533 | 172 | 73.4% |
| 0.67.0 | 9.9 | 10.1 | 5 / 2330 | 1,479,691 | 188 | 78.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (912 frames) · Medium 7.0 ms (750 frames) · Ultra 13.3 ms (433 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fins` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check67 98b3542fd44a 0.67.0 0.4 fins`.

![Fractured valley ridges at 0.4 s, 0.66.0 left and 0.67.0 right](preview/mir-67.png)

<a id="v68"></a>

## 0.68.0 · Cross-grain mineral layers

**[chase · 20 s comparison video](video/mir-68.mp4?raw=1)** · 0.67.0 → 0.68.0 · Still at 0.4 s.

Break up repeating rock with continuous deformation and two broader cross-grain deposits. Carry relief and roughness through the same blend. Compare the regular pattern near the right riverbank with clustered fissures on the same wall. Macro layers are an approximation and rely on the scanned stone switch.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.67.0 | 6.8 | 10.1 | 4 / 2436 | 1,479,691 | 188 | 79.8% |
| 0.68.0 | 9.9 | 10.1 | 9 / 2339 | 1,479,691 | 188 | 79.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (905 frames) · Medium 6.8 ms (751 frames) · Ultra 10.4 ms (437 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `stratum` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check68 5b7ee30135c5 0.68.0 0.4 stratum`.

![Cross-grain mineral layers at 0.4 s, 0.67.0 left and 0.68.0 right](preview/mir-68.png)

<a id="v69"></a>

## 0.69.0 · Broken stone and snow caps

**[chase · 20 s comparison video](video/mir-69.mp4?raw=1)** · 0.68.0 → 0.69.0 · Still at 5.15 s.

Replace the closest rounded debris with layered, angular boulders and carry the same rock shaping to the snow course. Inspect the angular blocks at the water on the right. The winter variant uses raised faces in the stone coordinates. Distant pursuit batches retain their light meshes.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.68.0 | 9.5 | 10.1 | 3 / 2397 | 1,431,382 | 190 | 86.4% |
| 0.69.0 | 9.9 | 13.3 | 21 / 2222 | 1,593,382 | 190 | 91.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.15 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 7.0 ms (782 frames) · Medium 10.3 ms (535 frames) · Ultra 20.0 ms (372 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `talus` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check69 2162ce4ad56f 0.69.0 5.15 talus`.

![Broken stone and snow caps at 5.15 s, 0.68.0 left and 0.69.0 right](preview/mir-69.png)

<a id="v70"></a>

## 0.70.0 · Enamel, glazing and exposed alloy

**[chase · 20 s comparison video](video/mir-70.mp4?raw=1)** · 0.69.0 → 0.70.0 · Still at 6 s.

Separate the moving reflections of canopy glass, heated alloy and worn enamel. Accumulate coarse frost on low painted panels of the winter car. Follow changes in the wing panels, canopy and trim during the turn. Additional sky highlights use an analytic horizon. Frost is a position mask, without retained driving history.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.69.0 | 9.8 | 10.1 | 6 / 2360 | 1,350,736 | 178 | 85.6% |
| 0.70.0 | 9.9 | 10.2 | 20 / 2236 | 1,350,736 | 178 | 78.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (866 frames) · Medium 9.9 ms (706 frames) · Ultra 13.3 ms (415 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `lacquer` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check70 3472fbefa32e 0.70.0 6 lacquer`.

![Enamel, glazing and exposed alloy at 6 s, 0.69.0 left and 0.70.0 right](preview/mir-70.png)

<a id="v71"></a>

## 0.71.0 · Granular snow and compacted ruts

**[rally · 20 s comparison video](video/mir-71.mp4?raw=1)** · 0.70.0 → 0.71.0 · Still at 5 s.

Resolve irregular packed grooves, granular shoulders and chipped tread beneath each wheel. Soften the crystal detail with distance. Follow the darker grooves ahead of the car and compare the loose edges in the rear. The snow relief is optical. The original tyre history still drives the fresh dents.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.70.0 | 6.6 | 10.0 | 11 / 3477 | 2,336,518 | 305 | 89.4% |
| 0.71.0 | 6.7 | 10.3 | 34 / 2969 | 2,336,518 | 305 | 95.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (877 frames) · Medium 13.3 ms (545 frames) · Ultra 16.6 ms (455 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `powder` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check71 c1bfdac0d1a7 0.71.0 5 powder`.

![Granular snow and compacted ruts at 5 s, 0.70.0 left and 0.71.0 right](preview/mir-71.png)

<a id="v72"></a>

## 0.72.0 · Blender branch library

**[chase · 20 s comparison video](video/mir-72.mp4?raw=1)** · 0.71.0 → 0.72.0 · Still at 4.9 s.

Give nearby pursuit trees open tiers of branches, marked bark and varied sprays from a four-tree Blender kit. Look at the gaps between sprays beside the river. The near library uses folded needle groups. Distant stands keep the simpler canopy. The fourth tree is for broadleaf streets.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.71.0 | 6.6 | 6.9 | 3 / 3334 | 1,511,736 | 184 | 76.3% |
| 0.72.0 | 6.7 | 10.0 | 9 / 3072 | 1,912,446 | 184 | 65.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1134 frames) · Medium 6.7 ms (1000 frames) · Ultra 10.0 ms (548 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `needles` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check72 901a219edf86 0.72.0 4.9 needles`.

![Blender branch library at 4.9 s, 0.71.0 left and 0.72.0 right](preview/mir-72.png)

<a id="v73"></a>

## 0.73.0 · Slope and moisture stands

**[chase · 20 s comparison video](video/mir-73.mp4?raw=1)** · 0.72.0 → 0.73.0 · Still at 4.9 s.

Break up repetitive belts of evergreens with gaps on exposed rock and taller, greener stands by the water. Compare the right bank and the canopy line on both sides. This uses a river-relative height and patch mask as a moisture estimate. It keeps the original root positions and compacts each batch once.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.72.0 | 6.7 | 10.0 | 8 / 2982 | 1,912,446 | 184 | 77.7% |
| 0.73.0 | 6.7 | 10.0 | 6 / 2863 | 1,440,348 | 184 | 77.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (979 frames) · Medium 6.8 ms (786 frames) · Ultra 10.1 ms (475 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `habitat` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check73 61d3bcd1b8e4 0.73.0 4.9 habitat`.

![Slope and moisture stands at 4.9 s, 0.72.0 left and 0.73.0 right](preview/mir-73.png)

<a id="v74"></a>

## 0.74.0 · Frosted branches and winter light

**[rally · 20 s comparison video](video/mir-74.mp4?raw=1)** · 0.73.0 → 0.74.0 · Still at 8.1 s.

Fit the Blender tree set to the rally, bend loaded tips in wind and let light filter through exposed foliage. Compare the sunlit tops and gaps between dark tips approaching the bend. The light through needles uses a directional approximation. Ultra retains distant sprays in the fade band instead of drawing the whole route at full detail.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.73.0 | 6.6 | 10.0 | 12 / 3396 | 2,332,340 | 305 | 93.5% |
| 0.74.0 | 6.7 | 10.1 | 24 / 2859 | 2,656,460 | 305 | 96.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (752 frames) · Medium 13.4 ms (510 frames) · Ultra 17.2 ms (407 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `canopy` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check74 12d4382c030f 0.74.0 8.1 canopy`.

![Frosted branches and winter light at 8.1 s, 0.73.0 left and 0.74.0 right](preview/mir-74.png)

<a id="v75"></a>

## 0.75.0 · District facade materials

**[coast · 20 s comparison video](video/mir-75.mp4?raw=1)** · 0.74.0 → 0.75.0 · Still at 6.5 s.

Separate fired brick, mineral render, metal rain screens and light tiles by urban zone. Filter mortar and panel seams at distance. Watch the density of glass and width of masonry at the sides of the frame. The materials are generated in the shader. Round sections use local tangents, with reduced seam accuracy on bends.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.74.0 | 6.7 | 10.1 | 4 / 2625 | 416,882 | 410 | 94.3% |
| 0.75.0 | 6.8 | 10.2 | 9 / 2385 | 416,882 | 410 | 96.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (860 frames) · Medium 10.1 ms (473 frames) · Ultra 10.1 ms (508 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `cladding` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check75 cce97e8942c3 0.75.0 6.5 cladding`.

![District facade materials at 6.5 s, 0.74.0 left and 0.75.0 right](preview/mir-75.png)

<a id="v76"></a>

## 0.76.0 · Window surrounds and roof plant

**[coast · 20 s comparison video](video/mir-76.mp4?raw=1)** · 0.75.0 → 0.76.0 · Still at 5.8 s.

Give the front rows projecting mullions, sills, balcony rails, dark soffits and rooftop service equipment. Check the shadow line below the balcony slabs and the side profile as the aircraft passes. New relief covers the nearest two rows of box sections. Curved façades keep their projecting rims.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.75.0 | 6.7 | 10.1 | 14 / 2545 | 416,882 | 410 | 100.0% |
| 0.76.0 | 10.0 | 13.4 | 47 / 2090 | 508,922 | 416 | 100.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (614 frames) · Medium 16.7 ms (377 frames) · Ultra 13.4 ms (391 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `reveals` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check76 9f3a1b87e77d 0.76.0 5.8 reveals`.

![Window surrounds and roof plant at 5.8 s, 0.75.0 left and 0.76.0 right](preview/mir-76.png)

<a id="v77"></a>

## 0.77.0 · Reflected banks and room blinds

**[coast · 20 s comparison video](video/mir-77.mp4?raw=1)** · 0.76.0 → 0.77.0 · Still at 6.5 s.

Trace the first two opposite rows in a compact height atlas, fade back to the sky above the skyline and vary the slatted blinds by room. Follow the darker building shapes on the glass at a grazing angle. The two-row atlas captures heights, tints and setbacks. It omits moving traffic, detailed silhouettes and multiple reflections.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.76.0 | 9.9 | 13.4 | 42 / 2212 | 508,922 | 416 | 100.0% |
| 0.77.0 | 10.0 | 13.4 | 32 / 2110 | 508,922 | 416 | 100.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 9.9 ms (691 frames) · Medium 13.4 ms (417 frames) · Ultra 13.5 ms (384 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `glints` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check77 a4ca021629e5 0.77.0 6.5 glints`.

![Reflected banks and room blinds at 6.5 s, 0.76.0 left and 0.77.0 right](preview/mir-77.png)

<a id="v78"></a>

## 0.78.0 · Quay trees and bridge decks

**[coast · 20 s comparison video](video/mir-78.mp4?raw=1)** · 0.77.0 → 0.78.0 · Still at 6.5 s.

Integrate alder meshes, tree grates, zebra crossings, asphalt wear, deck beams and safety rails with the existing street and bridge plan. Compare the deck surface, span edges and trees along the walk. The fine street details are easier to see during the approach. The crossings and wear are visual only.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.77.0 | 9.8 | 10.2 | 19 / 2334 | 508,922 | 416 | 99.8% |
| 0.78.0 | 9.9 | 13.3 | 30 / 2238 | 626,834 | 424 | 100.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (848 frames) · Medium 10.1 ms (489 frames) · Ultra 13.1 ms (505 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quays` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check78 5c65d41fcbfd 0.78.0 6.5 quays`.

![Quay trees and bridge decks at 6.5 s, 0.77.0 left and 0.78.0 right](preview/mir-78.png)

<a id="v79"></a>

## 0.79.0 · Depth separation and steady sunlight

**[chase · 20 s comparison video](video/mir-79.mp4?raw=1)** · 0.78.0 → 0.79.0 · Still at 6 s.

Open the river sightline, keep cooler scattering in distant valleys and stabilize the sun shadow against lateral motion. Compare the rock and branches on both banks with the background ridges. Shadow snapping reduces movement in the light plane. It cannot remove every alias at the moving edge of the shadow camera.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.78.0 | 6.6 | 6.8 | 6 / 3549 | 1,243,498 | 178 | 70.6% |
| 0.79.0 | 6.6 | 10.0 | 2 / 3298 | 1,243,498 | 178 | 75.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1112 frames) · Medium 6.7 ms (946 frames) · Ultra 10.0 ms (580 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `depthSun` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check79 ece8d5fc94e4 0.79.0 6 depthSun`.

![Depth separation and steady sunlight at 6 s, 0.78.0 left and 0.79.0 right](preview/mir-79.png)

<a id="v80"></a>

## 0.80.0 · Harbour sunlight and route budgets

**[coast · 20 s comparison video](video/mir-80.mp4?raw=1)** · 0.79.0 → 0.80.0 · Still at 5 s.

Anchor the afternoon sun to the coast, reuse one shadow across the two views, batch rigid aircraft parts and limit expensive rock and tree geometry by range. Watch the lit and shaded sides of each block and the bridge. Low and Medium retain directional lighting without local port shadows while scaling is enabled. Timings include rigid batching and all enabled layers.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.79.0 | 6.6 | 6.8 | 1 / 3724 | 626,834 | 424 | 78.0% |
| 0.80.0 | 3.4 | 6.8 | 7 / 4150 | 768,810 | 186 | 83.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. A single pair cannot isolate small differences or predict phone performance.

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1172 frames) · Medium 6.8 ms (830 frames) · Ultra 7.0 ms (686 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `portLight` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check80 bb9c96f46d99 0.80.0 5 portLight`.

![Harbour sunlight and route budgets at 5 s, 0.79.0 left and 0.80.0 right](preview/mir-80.png)

## 0.80 desktop and input checks

The fifteen new releases have a still and a 20-second film each. The comparison runner checked 480 paired simulation, camera and HUD samples per film at 24 fps. FFmpeg decoded each film. The gallery stores 44 consecutive release pairs and five earlier studies. Film links open online. The four demos, 49 stills and saved reports work offline.

These separate normal-speed runs used the extracted archive on Windows with Chrome, Three.js r180, an RTX 2080 Super and a 1280 × 720 drawing buffer. The order below is the order within each route. We measured each tier for 20 seconds after two seconds of warm-up, with video capture off. Geometry and draw counts include the passes at six seconds. CPU load covers all processes on the desktop.

| Study | Tier | Median ms | p95 ms | Over 16.67 ms / intervals | Triangles | Draws | System CPU |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mountain pursuit | High | 6.7 | 10.1 | 32 / 2623 | 1,196,398 | 178 | 92.5% |
| Mountain pursuit | Low | 3.4 | 6.7 | 23 / 4565 | 296,129 | 60 | 93.6% |
| Mountain pursuit | Ultra | 6.8 | 13.3 | 29 / 2350 | 1,277,702 | 192 | 95.0% |
| Mountain pursuit | Medium | 3.5 | 6.8 | 35 / 3749 | 677,306 | 114 | 95.1% |
| Ice Run | High | 6.6 | 10.0 | 16 / 3235 | 2,631,084 | 305 | 87.9% |
| Ice Run | Low | 3.4 | 6.7 | 9 / 4813 | 497,218 | 72 | 91.0% |
| Ice Run | Ultra | 6.6 | 10.1 | 30 / 3082 | 3,112,204 | 305 | 88.7% |
| Ice Run | Medium | 6.5 | 9.9 | 14 / 3755 | 1,613,990 | 242 | 86.0% |
| Port flight | High | 6.7 | 10.0 | 20 / 2967 | 771,294 | 186 | 96.4% |
| Port flight | Low | 3.3 | 6.6 | 3 / 5508 | 105,938 | 42 | 98.0% |
| Port flight | Ultra | 6.6 | 10.0 | 15 / 3307 | 892,182 | 186 | 90.5% |
| Port flight | Medium | 6.6 | 10.0 | 50 / 3342 | 447,626 | 128 | 96.5% |

All twelve measured p95 values were below 16.67 ms. Browser callback intervals include scheduling and display effects. Individual late frames remain visible in the counts. The short accelerated checks in each release serve a different purpose and can give different numbers.

The offline test opened all four demos, checked the comparison slider, movie targets and earlier reports, and exercised 81 layer switches across the three adaptive routes.

Two checks in a shared browser reported different PNGs on return to 7 s, first on the coast and later in the rally. Individual replays of the unchanged archive recovered the exact images, including seven rally checks. The [return test](../examples/make-it-real/verify-scenes.cjs) now launches a fresh browser for each route and checks both the WebGL framebuffer and the PNG byte for byte. The first isolated run passed on all three routes, including seeks from 4.9, 13 and 16.7 s. In the second run, the coast differed by one intensity level in one 8-bit channel at one pixel after the 13 s seek. Sixteen additional PNG comparisons each for the coast and rally matched exactly, including repeated draws at 7 s. The third and fourth full isolated runs passed without changes to the archive or comparison criteria. The camera, game state and HUD remained matched. The cause of the intermittent pixel differences is unconfirmed. Retain the strict checks when testing on another device.

Simulated touch at 360 × 800, 390 × 844 and 844 × 390 covered steering, release, HUD space and control layout on all three routes. A physical phone was unavailable. Mobile frame times, thermals and power consumption remain open.

[Method and rebuild commands](../examples/make-it-real/README.md#quality-sweep) · [Skill workflow](../skills/folkex-blender-studio/references/make-it-real.md#materials-and-visibility)

<a id="v81"></a>

## 0.81.0 · Metric stone across both banks

**[chase · 20 s comparison video](video/mir-81.mp4?raw=1)** · 0.80.0 → 0.81.0 · Still at 6 s.

Fallen blocks share the cliff scan, mineral scale and surface relief. Moisture keeps the shore darker and smoother. Follow broken rock at the river edge. The meshes and mist are unchanged. The three 1K plates already loaded in 0.80 occupy about 16 MiB including mipmaps.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.80.0 | 6.7 | 10.0 | 14 / 3015 | 1,196,398 | 178 | 47.8% |
| 0.81.0 | 6.7 | 10.0 | 2 / 3120 | 1,196,398 | 178 | 41.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 16.8 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.80.0 | 1 | 6.6 | 10.0 | 4 / 3286 | 37.9% |
| 0.80.0 | 2 | 6.7 | 10.0 | 14 / 3015 | 47.8% |
| 0.80.0 | 3 | 6.7 | 10.0 | 4 / 2919 | 68.8% |
| 0.81.0 | 1 | 6.6 | 10.0 | 33 / 3222 | 42.9% |
| 0.81.0 | 2 | 6.7 | 10.0 | 2 / 3120 | 41.9% |
| 0.81.0 | 3 | 6.7 | 10.0 | 1 / 2889 | 49.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1069 frames) · Medium 6.7 ms (941 frames) · Ultra 10.0 ms (551 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `slabs` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check81 83652155b054 0.81.0 6 slabs`.

![Metric stone across both banks at 6 s, 0.80.0 left and 0.81.0 right](preview/mir-81.png)

<a id="v82"></a>

## 0.82.0 · Continuous cliff beds and notched crests

**[chase · 20 s comparison video](video/mir-82.mp4?raw=1)** · 0.81.0 → 0.82.0 · Still at 0.4 s.

Regional bedding cuts shelves, rifts and uneven crests directly into the pursuit cliffs. Compare the upper profile and alternating recesses. The first 21 m and plantable faces below 120 m retain their source vertices.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.81.0 | 9.7 | 12.5 | 11 / 2326 | 1,491,102 | 188 | 97.2% |
| 0.82.0 | 6.7 | 10.1 | 14 / 2733 | 1,491,102 | 188 | 80.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 13, 16.7 s.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.81.0 | 1 | 6.6 | 6.8 | 2 / 3472 | 49.3% |
| 0.81.0 | 2 | 9.9 | 13.4 | 60 / 2164 | 98.8% |
| 0.81.0 | 3 | 9.7 | 12.5 | 11 / 2326 | 97.2% |
| 0.82.0 | 1 | 6.6 | 9.9 | 2 / 3308 | 61.5% |
| 0.82.0 | 2 | 6.7 | 10.1 | 14 / 2733 | 80.0% |
| 0.82.0 | 3 | 6.8 | 13.0 | 31 / 2367 | 94.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (965 frames) · Medium 6.7 ms (954 frames) · Ultra 10.0 ms (577 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `benches` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check82 aba28be4f4c7 0.82.0 0.4 benches`.

![Continuous cliff beds and notched crests at 0.4 s, 0.81.0 left and 0.82.0 right](preview/mir-82.png)

<a id="v83"></a>

## 0.83.0 · Jointed slabs and river sediment

**[chase · 20 s comparison video](video/mir-83.mp4?raw=1)** · 0.82.0 → 0.83.0 · Still at 4.9 s.

Bank debris follows regional bedding. Low fine stones, buried slabs and blocks share a wet line with the cliff. Look for flattened stones below upright blocks and glints close to the river. The support audit measures pivots on source triangles. It does not prove contact for every exposed edge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.82.0 | 6.7 | 10.0 | 1 / 2960 | 1,403,548 | 184 | 54.8% |
| 0.83.0 | 6.7 | 10.0 | 5 / 2959 | 1,390,528 | 256 | 70.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Tested 14,540 rock pivots. Burial 0.0019–1.2470 m, 0 above the source surface, maximum vertical packing error 0.00000095 m.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.82.0 | 1 | 6.6 | 9.9 | 1 / 3450 | 49.9% |
| 0.82.0 | 2 | 6.7 | 10.0 | 1 / 2960 | 54.8% |
| 0.82.0 | 3 | 6.7 | 10.0 | 3 / 2979 | 44.0% |
| 0.83.0 | 1 | 6.6 | 10.0 | 4 / 3155 | 63.5% |
| 0.83.0 | 2 | 6.7 | 10.0 | 5 / 2959 | 70.5% |
| 0.83.0 | 3 | 6.7 | 10.0 | 5 / 2965 | 45.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1102 frames) · Medium 6.7 ms (915 frames) · Ultra 10.0 ms (555 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `debris` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check83 ae65e8ce7500 0.83.0 4.9 debris`.

![Jointed slabs and river sediment at 4.9 s, 0.82.0 left and 0.83.0 right](preview/mir-83.png)

<a id="v84"></a>

## 0.84.0 · Coastal rock and winter caps

**[coast · 20 s comparison video](video/mir-84.mp4?raw=1)** · 0.83.0 → 0.84.0 · Still at 0.6 s.

The coastal inlet gains eroded ledges and tide staining. The rally reuses the measured stone where foreground caps leave rock exposed. Check the inlet at 0.6 and 1.5 s and the rally at 5 and 8.1 s. Each additional route carries three 1K maps, about 16 MiB with mipmaps.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.83.0 | 6.5 | 6.9 | 13 / 3764 | 701,478 | 185 | 65.4% |
| 0.84.0 | 3.4 | 6.7 | 2 / 4259 | 701,478 | 185 | 50.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 5.6 → 17.9 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.83.0 | 1 | 3.4 | 6.7 | 2 / 4917 | 55.9% |
| 0.83.0 | 2 | 6.5 | 6.9 | 13 / 3764 | 65.4% |
| 0.83.0 | 3 | 6.6 | 10.0 | 10 / 3182 | 91.2% |
| 0.84.0 | 1 | 3.4 | 6.7 | 1 / 4573 | 51.6% |
| 0.84.0 | 2 | 3.4 | 6.7 | 2 / 4259 | 50.3% |
| 0.84.0 | 3 | 6.6 | 7.0 | 0 / 3427 | 85.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1172 frames) · Medium 6.8 ms (762 frames) · High 6.8 ms (685 frames) · Ultra 9.7 ms (664 frames). The normal-speed High runs are above.

[Rally at 5 s](preview/mir-84-rally.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.0 · High 16.6 · Ultra 16.7. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `outcrops` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check84 6a1879542574 0.84.0 0.6 outcrops`.

![Coastal rock and winter caps at 0.6 s, 0.83.0 left and 0.84.0 right](preview/mir-84.png)

<a id="v85"></a>

## 0.85.0 · Fitted airframe and rally finishes

**[rally · 20 s comparison video](video/mir-85.mp4?raw=1)** · 0.84.0 → 0.85.0 · Still at 8.1 s.

Wing panels follow the swept planform. Engine rings gain heat tint, the canopy catches a narrower rim and winter deposits collect behind the wheels. Compare the upper glass and low rear corners. Scratches stay in vehicle space through both banks. These are fitted model masks and an analytic sky response.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.84.0 | 6.6 | 10.1 | 17 / 3249 | 2,656,460 | 305 | 97.8% |
| 0.85.0 | 6.6 | 10.1 | 20 / 3211 | 2,656,460 | 305 | 97.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.84.0 | 1 | 6.6 | 10.1 | 17 / 3249 | 97.8% |
| 0.84.0 | 2 | 6.6 | 10.1 | 16 / 3078 | 98.5% |
| 0.84.0 | 3 | 6.6 | 10.1 | 28 / 3060 | 99.8% |
| 0.85.0 | 1 | 6.6 | 10.1 | 20 / 3211 | 97.2% |
| 0.85.0 | 2 | 6.6 | 10.1 | 16 / 3069 | 98.6% |
| 0.85.0 | 3 | 6.7 | 10.1 | 19 / 2969 | 98.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1032 frames) · Medium 10.0 ms (718 frames) · High 16.6 ms (486 frames) · Ultra 16.6 ms (487 frames). The normal-speed High runs are above.

[Chase at 0.4 s](preview/mir-85-chase.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 6.8 · High 10.3 · Ultra 10.1. Three exact returns.

[Coast at 6.5 s](preview/mir-85-coast.png) · Additional route, accelerated p95 in ms. Low 6.6 · Medium 6.7 · High 10.1 · Ultra 10.2. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `panels` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check85 4c20b3ac32ed 0.85.0 8.1 panels`.

![Fitted airframe and rally finishes at 8.1 s, 0.84.0 left and 0.85.0 right](preview/mir-85.png)

<a id="v86"></a>

## 0.86.0 · Mixed ages in the mountain forest

**[chase · 20 s comparison video](video/mir-86.mp4?raw=1)** · 0.85.0 → 0.86.0 · Still at 4.9 s.

Four additional original Blender crowns introduce saplings, missing branches, old bark and wind-shaped trees. Seven conifer variants mix inside each 55 m group. Look above the turn for young and broken crowns interleaved within individual stands. Detailed forms remain near the camera. The route audit found 2,933 planted conifers and a maximum root-height error of 0 m. Counts by kit index were 648, 826, 555, 0, 159, 289, 173, 283. Triangles per crown were 728, 728, 728, 628, 688, 608, 708, 558. The packed module is 193,700 bytes. Blender 5.3 reopened the local editable file with no external library or image links.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.85.0 | 6.7 | 10.1 | 4 / 2589 | 1,390,528 | 256 | 78.5% |
| 0.86.0 | 6.8 | 10.3 | 1 / 2396 | 1,343,976 | 307 | 85.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.85.0 | 1 | 9.9 | 12.5 | 1 / 2301 | 97.2% |
| 0.85.0 | 2 | 6.7 | 10.1 | 2 / 2697 | 72.5% |
| 0.85.0 | 3 | 6.7 | 10.1 | 4 / 2589 | 78.5% |
| 0.86.0 | 1 | 10.0 | 13.4 | 3 / 2046 | 96.0% |
| 0.86.0 | 2 | 6.8 | 10.3 | 1 / 2396 | 85.0% |
| 0.86.0 | 3 | 6.7 | 10.1 | 2 / 2526 | 73.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (915 frames) · Medium 6.9 ms (663 frames) · High 10.1 ms (485 frames) · Ultra 10.1 ms (477 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `families` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check86 62295ff1c427 0.86.0 4.9 families`.

![Mixed ages in the mountain forest at 4.9 s, 0.85.0 left and 0.86.0 right](preview/mir-86.png)

<a id="v87"></a>

## 0.87.0 · Sheltered brush and tidal grass

**[chase · 20 s comparison video](video/mir-87.mp4?raw=1)** · 0.86.0 → 0.87.0 · Still at 6 s.

Mixed shore communities replace uniformly spaced sprays. Shelter, elevation, surface slope and proximity to water control patch size and species. Inspect the open bend, damp pockets and upper rock. The inlet uses a different seed, larger patches and lower density at equivalent exposure. Counts cover generated terrain, including areas outside the frame.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.86.0 | 6.7 | 10.1 | 1 / 2480 | 1,192,692 | 292 | 76.5% |
| 0.87.0 | 6.7 | 10.1 | 1 / 2592 | 1,210,788 | 290 | 71.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Chase generated 12,008 grasses, 13,486 shrubs and 4,926 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots. Coast generated 781 grasses, 1,155 shrubs and 42 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.86.0 | 1 | 6.7 | 10.0 | 1 / 2998 | 61.8% |
| 0.86.0 | 2 | 6.7 | 10.1 | 1 / 2480 | 76.5% |
| 0.86.0 | 3 | 9.7 | 10.1 | 7 / 2367 | 78.4% |
| 0.87.0 | 1 | 6.7 | 10.0 | 1 / 2735 | 61.1% |
| 0.87.0 | 2 | 6.7 | 10.1 | 1 / 2592 | 71.2% |
| 0.87.0 | 3 | 6.7 | 10.1 | 0 / 2518 | 67.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (978 frames) · Medium 6.7 ms (793 frames) · High 10.1 ms (504 frames) · Ultra 10.1 ms (475 frames). The normal-speed High runs are above.

[Coast at 0.6 s](preview/mir-87-coast.png) · Additional route, accelerated p95 in ms. Low 3.8 · Medium 6.7 · High 10.0 · Ultra 9.6. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `colonies` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check87 feedfd33ec73 0.87.0 6 colonies`.

![Sheltered brush and tidal grass at 6 s, 0.86.0 left and 0.87.0 right](preview/mir-87.png)

<a id="v88"></a>

## 0.88.0 · Windward snow and a shorter shutter

**[rally · 20 s comparison video](video/mir-88.mp4?raw=1)** · 0.87.0 → 0.88.0 · Still at 8.1 s.

Tree detail follows apparent size. Wind and snow load share the shadow deformation, the ice thins near its edges and the road blur respects depth. Compare the roadside at 5, 8.1 and 12 s. The old radial pass could smear edges by more than 24 pixels. The revised pass caps travel at nine pixels. Dithered branches can still shimmer in motion.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.87.0 | 6.5 | 10.0 | 16 / 3614 | 2,656,460 | 305 | 81.9% |
| 0.88.0 | 6.6 | 10.0 | 19 / 3398 | 2,917,740 | 305 | 82.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.87.0 | 1 | 3.4 | 6.7 | 2 / 4735 | 70.2% |
| 0.87.0 | 2 | 6.7 | 10.1 | 28 / 2916 | 95.9% |
| 0.87.0 | 3 | 6.5 | 10.0 | 16 / 3614 | 81.9% |
| 0.88.0 | 1 | 3.4 | 6.9 | 1 / 4147 | 75.1% |
| 0.88.0 | 2 | 6.6 | 10.1 | 19 / 3397 | 85.7% |
| 0.88.0 | 3 | 6.6 | 10.0 | 19 / 3398 | 82.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1026 frames) · Medium 9.8 ms (802 frames) · High 13.3 ms (600 frames) · Ultra 16.4 ms (503 frames). The normal-speed High runs are above.

[Chase at 4.9 s](preview/mir-88-chase.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 6.8 · High 10.1 · Ultra 10.2. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `spindrift` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check88 baeddffb69e2 0.88.0 8.1 spindrift`.

![Windward snow and a shorter shutter at 8.1 s, 0.87.0 left and 0.88.0 right](preview/mir-88.png)

<a id="v89"></a>

## 0.89.0 · Window bays by actual wall span

**[coast · 20 s comparison video](video/mir-89.mp4?raw=1)** · 0.88.0 → 0.89.0 · Still at 6.5 s.

Every rectangular wall now uses its own span for the room grid and vertical frames. Curved facades follow the length of each polygon edge. Check the narrow wings. Wide entrance openings are separate from the repeated upper window grid. On the 77 rectangular waterfront sections the flank pitch changed from 1.75–12.43 m to 3.00–3.86 m. Flanks over 5 m fell from 25 to zero. All 308 wall pitches are within 2.97–3.88 m.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.88.0 | 6.6 | 6.8 | 1 / 3540 | 776,298 | 186 | 73.4% |
| 0.89.0 | 6.6 | 6.8 | 0 / 3543 | 832,854 | 186 | 65.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 17.9 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.88.0 | 1 | 3.6 | 6.8 | 1 / 3986 | 75.6% |
| 0.88.0 | 2 | 6.6 | 6.8 | 1 / 3540 | 73.4% |
| 0.88.0 | 3 | 6.6 | 10.0 | 7 / 3122 | 93.9% |
| 0.89.0 | 1 | 6.6 | 6.8 | 1 / 3667 | 68.5% |
| 0.89.0 | 2 | 6.6 | 6.8 | 0 / 3543 | 65.2% |
| 0.89.0 | 3 | 6.7 | 10.0 | 11 / 3066 | 88.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1134 frames) · Medium 6.8 ms (714 frames) · High 10.0 ms (662 frames) · Ultra 10.0 ms (611 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bays` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check89 65197dbee0b7 0.89.0 6.5 bays`.

![Window bays by actual wall span at 6.5 s, 0.88.0 left and 0.89.0 right](preview/mir-89.png)

<a id="v90"></a>

## 0.90.0 · District rooflines and three crossings

**[coast · 20 s comparison video](video/mir-90.mp4?raw=1)** · 0.89.0 → 0.90.0 · Still at 9.1 s.

Port warehouses gain pitched roofs and a watchtower. The business core gains taller stepped towers and a crown. Marina terraces frame a lookout. Each fixed deck has a distinct structure. Compare the old port, central skyline and marina at 2.55, 6.5 and 9.1 s. Follow the arch, stayed span and low truss. The decks retain their positions.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.89.0 | 3.4 | 6.7 | 1 / 4094 | 816,258 | 186 | 54.7% |
| 0.90.0 | 3.4 | 6.7 | 0 / 4242 | 781,002 | 187 | 52.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 17.9 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.89.0 | 1 | 6.5 | 6.8 | 2 / 3871 | 77.7% |
| 0.89.0 | 2 | 3.4 | 6.7 | 0 / 4200 | 40.6% |
| 0.89.0 | 3 | 3.4 | 6.7 | 1 / 4094 | 54.7% |
| 0.90.0 | 1 | 6.5 | 6.8 | 1 / 3844 | 69.0% |
| 0.90.0 | 2 | 3.4 | 6.7 | 0 / 4294 | 51.6% |
| 0.90.0 | 3 | 3.4 | 6.7 | 0 / 4242 | 52.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1140 frames) · Medium 6.7 ms (884 frames) · High 6.7 ms (839 frames) · Ultra 6.7 ms (852 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quarters` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check90 d090b9113f9e 0.90.0 9.1 quarters`.

![District rooflines and three crossings at 9.1 s, 0.89.0 left and 0.90.0 right](preview/mir-90.png)

<a id="v91"></a>

## 0.91.0 · Construction courses and service roofs

**[coast · 20 s comparison video](video/mir-91.mp4?raw=1)** · 0.90.0 → 0.91.0 · Still at 5.8 s.

Joints align with bays across brick, render, metal and ceramic. Runoff collects below edges, balconies gain railings and service boxes sit on roof curbs. Watch the grid across oblique walls and the setback above each balcony. Fine surface variation fades with distance.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.90.0 | 3.4 | 6.7 | 0 / 4131 | 853,230 | 189 | 66.7% |
| 0.91.0 | 3.4 | 6.7 | 0 / 4353 | 855,426 | 189 | 34.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 17.9 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.90.0 | 1 | 3.4 | 6.7 | 0 / 4851 | 58.3% |
| 0.90.0 | 2 | 3.4 | 6.7 | 0 / 4131 | 66.7% |
| 0.90.0 | 3 | 3.5 | 6.8 | 1 / 3998 | 67.2% |
| 0.91.0 | 1 | 3.4 | 6.7 | 0 / 4581 | 50.3% |
| 0.91.0 | 2 | 3.4 | 6.7 | 0 / 4353 | 34.5% |
| 0.91.0 | 3 | 3.4 | 6.7 | 0 / 4179 | 40.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1197 frames) · Medium 6.7 ms (899 frames) · High 6.8 ms (839 frames) · Ultra 6.8 ms (836 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `facades` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check91 a2ef639538cd 0.91.0 5.8 facades`.

![Construction courses and service roofs at 5.8 s, 0.90.0 left and 0.91.0 right](preview/mir-91.png)

<a id="v92"></a>

## 0.92.0 · Glazing and occupied rooms

**[coast · 20 s comparison video](video/mir-92.mp4?raw=1)** · 0.91.0 → 0.92.0 · Still at 6.5 s.

Building use now sets room depth, curtain heights and occupancy. Reflection rays test five rows on the opposite bank with a second lookup at the actual setback. Follow a window to the edge of the screen. Rooms stay tied to the parcel. The lookup still approximates each vertical column with a height and setback, so undercuts and moving traffic are absent.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.91.0 | 3.4 | 6.7 | 0 / 4252 | 853,986 | 189 | 33.5% |
| 0.92.0 | 3.4 | 6.7 | 0 / 4310 | 853,986 | 189 | 43.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.91.0 | 1 | 3.4 | 6.7 | 0 / 4889 | 51.2% |
| 0.91.0 | 2 | 3.4 | 6.7 | 0 / 4252 | 33.5% |
| 0.91.0 | 3 | 3.4 | 6.7 | 0 / 4242 | 29.6% |
| 0.92.0 | 1 | 3.4 | 6.7 | 0 / 4600 | 48.5% |
| 0.92.0 | 2 | 3.4 | 6.7 | 0 / 4310 | 43.2% |
| 0.92.0 | 3 | 3.4 | 6.7 | 0 / 4178 | 41.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1165 frames) · Medium 6.7 ms (917 frames) · High 6.7 ms (839 frames) · Ultra 10.0 ms (635 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `interiors` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check92 d192f9240bc7 0.92.0 6.5 interiors`.

![Glazing and occupied rooms at 6.5 s, 0.91.0 left and 0.92.0 right](preview/mir-92.png)

<a id="v93"></a>

## 0.93.0 · Doorsteps and quay waterlines

**[coast · 20 s comparison video](video/mir-93.mp4?raw=1)** · 0.92.0 → 0.93.0 · Still at 3.9 s.

Recessed shop entrances, sills, tree surrounds and warm canopy lights meet the promenade. Segmented stone, timber piles and bridge footings carry the tide mark into the harbour. Check the quay at 3.9, 6.5 and 11.5 s. The kit has 29 entry thresholds and 336 waterside facing panels. It retains the boat lanes, road and flight deck elevations.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.92.0 | 3.4 | 6.7 | 0 / 4267 | 826,182 | 191 | 47.4% |
| 0.93.0 | 3.4 | 6.7 | 0 / 4161 | 885,402 | 212 | 52.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.92.0 | 1 | 3.4 | 6.7 | 0 / 4886 | 44.9% |
| 0.92.0 | 2 | 3.4 | 6.7 | 0 / 4267 | 47.4% |
| 0.92.0 | 3 | 3.4 | 6.8 | 0 / 4046 | 54.0% |
| 0.93.0 | 1 | 3.4 | 6.7 | 0 / 4227 | 63.7% |
| 0.93.0 | 2 | 3.4 | 6.7 | 0 / 4161 | 52.5% |
| 0.93.0 | 3 | 3.5 | 6.8 | 0 / 3923 | 56.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1199 frames) · Medium 6.7 ms (836 frames) · High 6.7 ms (849 frames) · Ultra 6.8 ms (770 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quay` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check93 c005b0d48146 0.93.0 3.9 quay`.

![Doorsteps and quay waterlines at 3.9 s, 0.92.0 left and 0.93.0 right](preview/mir-93.png)

<a id="v94"></a>

## 0.94.0 · Shared sky light and snow in the beams

**[chase · 20 s comparison video](video/mir-94.mp4?raw=1)** · 0.93.0 → 0.94.0 · Still at 4.9 s.

Sun and bounce respond to the outdoor cloud field. Pursuit mist preserves the far gap. The winter panorama follows the cascade axis and moving snow catches both headlights. Review the far aircraft, illuminated bank, snowy turn and quay glass. The light probe is local to the vehicle. The beam particles are a visual layer and leave tyre and steering state intact.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.93.0 | 6.7 | 13.3 | 33 / 2455 | 1,445,772 | 328 | 78.7% |
| 0.94.0 | 6.7 | 10.1 | 8 / 2804 | 1,445,772 | 328 | 77.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. In the 480 pursuit frames the largest successive change in sampled mean display luma was 2.20/255 at 17.04 s. Samples at 249/255 or higher peaked at 1.06% at 5.71 s. These screen-space probes include water and camera motion. Small local shadow jumps can escape the mean.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.93.0 | 1 | 6.7 | 10.0 | 7 / 3030 | 66.6% |
| 0.93.0 | 2 | 6.7 | 13.3 | 33 / 2455 | 78.7% |
| 0.93.0 | 3 | 9.9 | 13.3 | 37 / 2279 | 81.7% |
| 0.94.0 | 1 | 6.7 | 10.1 | 8 / 2804 | 77.6% |
| 0.94.0 | 2 | 6.7 | 10.0 | 4 / 3022 | 60.7% |
| 0.94.0 | 3 | 10.0 | 13.4 | 32 / 2144 | 84.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (894 frames) · Medium 10.0 ms (645 frames) · High 13.4 ms (362 frames) · Ultra 13.3 ms (471 frames). The normal-speed High runs are above.

[Coast at 6.5 s](preview/mir-94-coast.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.0 · High 10.2 · Ultra 10.0. Three exact returns.

[Rally at 8.1 s](preview/mir-94-rally.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.1 · High 13.3 · Ultra 10.0. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sunlight` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check94 afa04a7f8db9 0.94.0 4.9 sunlight`.

![Shared sky light and snow in the beams at 4.9 s, 0.93.0 left and 0.94.0 right](preview/mir-94.png)

<a id="v95"></a>

## 0.95.0 · Distance budgets and the 64-pair gallery

**[chase · 20 s comparison video](video/mir-95.mp4?raw=1)** · 0.94.0 → 0.95.0 · Still at 6 s.

Visible rock groups share instance buffers, projected tree sizes trim redundant winter geometry and facade detail scales with quality. New shore plants receive terrain shadows. The refreshed gallery contains 59 release pairs and five earlier studies. Compare the far bank at 6 s. Much of this change is visible in the draw count. Check the cumulative route comparisons for the complete visual difference. At 16.7 s check the low grass inside the cliff shadow.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.94.0 | 10.0 | 13.4 | 24 / 2061 | 1,236,002 | 307 | 89.4% |
| 0.95.0 | 9.9 | 13.3 | 11 / 2212 | 1,270,614 | 217 | 74.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.94.0 | 1 | 10.0 | 13.4 | 24 / 2061 | 89.4% |
| 0.94.0 | 2 | 10.0 | 16.7 | 106 / 1720 | 96.5% |
| 0.94.0 | 3 | 9.9 | 12.9 | 12 / 2272 | 76.9% |
| 0.95.0 | 1 | 10.0 | 13.3 | 28 / 2118 | 85.7% |
| 0.95.0 | 2 | 9.9 | 13.3 | 9 / 2224 | 87.4% |
| 0.95.0 | 3 | 9.9 | 13.3 | 11 / 2212 | 74.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (831 frames) · Medium 10.0 ms (676 frames) · High 13.4 ms (385 frames) · Ultra 13.5 ms (372 frames). The normal-speed High runs are above.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `range` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check95 24402d54b8b5 0.95.0 6 range`.

![Distance budgets and the 64-pair gallery at 6 s, 0.94.0 left and 0.95.0 right](preview/mir-95.png)

## 0.95 desktop and input checks

Fifteen successive releases include fifteen stills and films plus the three cumulative route pairs above. All 18 films passed a full decode and 8,640 matched frame checks in total. The extracted offline gallery contains 59 release pairs, five earlier studies and four playable demos. It retains the six High samples and the return checks per new release in the downloadable report. Videos open on GitHub.

The separate sweep used Windows, headless Chrome, Three.js r180 and an RTX 2080 Super at 1280 × 720. Each run sampled 20 seconds after a two-second warm-up with encoding disabled. Calls and geometry include every pass at six seconds. System CPU includes other processes. Presets ran in the order shown per route.

| Study | Preset | Median ms | p95 ms | Late / intervals | Triangles | Draws | System CPU |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chase | High | 10.0 | 16.6 | 78 / 1,888 | 1,270,614 | 217 | 100.0% |
| Chase | Low | 6.6 | 10.0 | 33 / 3,494 | 274,267 | 66 | 100.0% |
| Chase | Ultra | 10.1 | 16.6 | 67 / 1,706 | 1,405,866 | 234 | 100.0% |
| Chase | Medium | 6.7 | 13.4 | 78 / 2,437 | 711,673 | 135 | 100.0% |
| Rally | High | 6.7 | 13.3 | 48 / 2,633 | 2,621,284 | 307 | 99.4% |
| Rally | Low | 3.4 | 6.9 | 4 / 4,389 | 492,586 | 72 | 99.8% |
| Rally | Ultra | 6.7 | 13.3 | 43 / 2,492 | 3,120,644 | 307 | 99.9% |
| Rally | Medium | 6.7 | 10.2 | 24 / 2,688 | 1,573,642 | 243 | 99.9% |
| Coast | High | 6.7 | 10.1 | 11 / 2,635 | 887,718 | 210 | 99.5% |
| Coast | Low | 3.4 | 6.8 | 18 / 4,430 | 113,618 | 44 | 98.8% |
| Coast | Ultra | 6.7 | 13.2 | 25 / 2,461 | 1,043,562 | 210 | 99.1% |
| Coast | Medium | 6.6 | 10.0 | 17 / 3,188 | 503,762 | 144 | 99.3% |

12 of 12 fixed runs met the 16.67 ms p95 goal based on the displayed tenths. Late counts use the original intervals. All 45 normal-speed High runs on the new builds met the target in the fifteen release comparisons. Frame scheduling, display cadence and background load affect results.

The automatic test runs the visible replay with the governor sampling actual frame intervals. The tier column counts intervals spent at each selected level.

| Study | Tier intervals | Median ms | p95 ms | Late / intervals |
| --- | --- | ---: | ---: | ---: |
| Chase | High 1,785 | 10.0 | 13.5 | 54 / 1,785 |
| Rally | High 2,540 | 6.7 | 13.3 | 34 / 2,540 |
| Coast | High 2,394 | 6.7 | 12.3 | 25 / 2,394 |

The primary release checks retained the same pose on return to 7 s. In 0.82, the returns from 13 s and 16.7 s had pixel differences. These observations are separate from the final archive checks.

On the extracted 0.95 ZIP, the first isolated pursuit check at seven seconds after a seek to 13 s differed in 42 colour channels, with a maximum difference of one level out of 255. The first changed byte was 44,628. A full repeat passed exact framebuffer and PNG checks in both fresh browsers and a shared context. All 105 rendering controls across the three routes preserved state on those passes.

A separate [pursuit diagnostic](../examples/make-it-real/diagnose-pixels.cjs) compared the raw buffer on three static frames, 41 off/on cycles and nine returns. Five off/on cycles differed by one level in the green channel of the same pixel at (1052, 201) from the upper left. All three static frames and all nine returns matched exactly. All 53 checks preserved game state. A second diagnostic pass on the same archive matched all 53 frames exactly. The cause of the intermittent pixel differences remains open.

The governor stayed at High for all three automatic sweeps. System load during the fixed runs was 98.8–100%, so small differences versus previous visits cannot establish a speed gain.

Emulated touch at 360 × 800, 390 × 844 and 844 × 390 covers steering, release, HUD space and layout. No authorized Android device was attached. Phone performance, sustained heat and battery consumption remain unmeasured.

[Method](../examples/make-it-real/README.md#surface-scale-vegetation-and-architecture) · [Skill guide](../skills/folkex-blender-studio/references/make-it-real.md#route-review)

<a id="v96"></a>

## 0.96.0 · Side valleys and broken mountain profiles

**[chase · 20 s comparison video](video/mir-96.mp4?raw=1)** · 0.95.0 → 0.96.0 · Still at 6 s.

A sequence of side valleys opens the pursuit route between high buttresses and lower forested shoulders. The new visual bank has its own planting and debris samples. Look past the right wing at the lower shelf and follow the trees around the left bend. The sampled terrain check covers both aircraft paths at all 480 replay poses on 105 points per bank. It checks a lateral envelope and the river toe. It does not simulate wing collisions.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.95.0 | 9.8 | 10.1 | 2 / 2369 | 1,270,614 | 217 | 79.4% |
| 0.96.0 | 9.9 | 13.3 | 10 / 2221 | 2,566,768 | 229 | 86.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.6 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.95.0 | 1 | 6.7 | 10.1 | 6 / 2565 | 87.0% |
| 0.95.0 | 2 | 9.7 | 10.2 | 7 / 2367 | 84.5% |
| 0.95.0 | 3 | 9.8 | 10.1 | 2 / 2369 | 79.4% |
| 0.96.0 | 1 | 9.9 | 13.3 | 10 / 2221 | 86.1% |
| 0.96.0 | 2 | 9.9 | 13.2 | 2 / 2240 | 81.2% |
| 0.96.0 | 3 | 10.0 | 13.3 | 13 / 2104 | 79.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.9 ms (740 frames) · Medium 10.1 ms (568 frames) · High 13.4 ms (387 frames) · Ultra 16.7 ms (377 frames). The normal-speed High runs are above.

Geometry checks at the same camera pose. [Clay 0.95.0](preview/mir-96-clay-a.png) · [Clay 0.96.0](preview/mir-96-clay-b.png) · [Outline 0.95.0](preview/mir-96-outline-a.png) · [Outline 0.96.0](preview/mir-96-outline-b.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `profile` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check96 c0ee9280730a 0.96.0 6 profile`.

![Side valleys and broken mountain profiles at 6 s, 0.95.0 left and 0.96.0 right](preview/mir-96.png)

<a id="v97"></a>

## 0.97.0 · Bedding, fresh faces and sediment

**[chase · 20 s comparison video](video/mir-97.mp4?raw=1)** · 0.96.0 → 0.97.0 · Still at 6 s.

Fracture edges, weathered seams and sheltered silt respond separately to light on valley walls and loose blocks. Follow the warm rind beside the pale bands on the approach to the right bank. Stone diagnostics retain the surrounding scene, fog and display transform. They illustrate the response and are unsuitable for extracting numeric map values. Two separate 55-check pixel diagnostics reported changes in 52 and 54 frames, including static redraws. The difference reached one 8-bit level. State checks passed. Exact repeated pixel recovery remains open.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.96.0 | 6.7 | 10.0 | 4 / 2791 | 2,566,768 | 229 | 65.5% |
| 0.97.0 | 9.8 | 13.3 | 15 / 2364 | 2,566,768 | 229 | 84.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 16.7 (64 channels, peak 1) s.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.96.0 | 1 | 10.0 | 13.4 | 12 / 2036 | 93.1% |
| 0.96.0 | 2 | 6.7 | 10.0 | 9 / 2849 | 66.4% |
| 0.96.0 | 3 | 6.7 | 10.0 | 4 / 2791 | 65.5% |
| 0.97.0 | 1 | 10.0 | 13.4 | 18 / 2000 | 93.9% |
| 0.97.0 | 2 | 9.8 | 13.3 | 15 / 2364 | 84.2% |
| 0.97.0 | 3 | 6.7 | 10.1 | 2 / 2728 | 62.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1030 frames) · Medium 6.7 ms (884 frames) · High 10.0 ms (575 frames) · Ultra 16.5 ms (499 frames). The normal-speed High runs are above. The independently tested 0.96 automatic mode had a 9.9 ms p95. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3281. Tier counts {'high': 3281}. · [Stone albedo](preview/mir-97-albedo.png) · [Stone normal](preview/mir-97-normal.png) · [Stone roughness](preview/mir-97-roughness.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `facies` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check97 b5fdb3733427 0.97.0 6 facies`.

![Bedding, fresh faces and sediment at 6 s, 0.96.0 left and 0.97.0 right](preview/mir-97.png)

<a id="v98"></a>

## 0.98.0 · Slab footprints and sheltered gravel

**[chase · 20 s comparison video](video/mir-98.mp4?raw=1)** · 0.97.0 → 0.98.0 · Still at 4.9 s.

Near slabs follow the cut bank, with joint-dependent burial and longer fragments. Gravel spreads in sheltered pockets. The wet band varies with exposure. Inspect the broken wet edge and pale blocks along the turn. Four vertical probes per primary slab use the detailed mesh and the full-resolution cut bank, including pieces outside the camera. Signed distances below zero indicate burial. This does not cover every point on a block or the simplified distant terrain.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.97.0 | 6.7 | 10.0 | 1 / 2946 | 2,044,390 | 241 | 54.6% |
| 0.98.0 | 6.7 | 10.0 | 0 / 2955 | 2,044,390 | 241 | 66.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Across 5,471 slabs, 21,884 finite footprint samples found 27 positive edge gaps above 1 mm and 0 completely unsupported slabs. Ranges in the 125 m ahead of the aircraft: 4.9 s (162 slabs, -5.19 to -0.19 m), 9.8 s (129 slabs, -6.13 to 0.21 m), 16.7 s (127 slabs, -5.22 to 0.15 m). Tested 16,652 rock pivots. Burial 0.0019–1.2470 m, 0 above the source surface, maximum vertical packing error 0.00000095 m.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.97.0 | 1 | 6.6 | 6.9 | 2 / 3371 | 41.7% |
| 0.97.0 | 2 | 6.7 | 10.0 | 1 / 2946 | 54.6% |
| 0.97.0 | 3 | 6.7 | 10.1 | 5 / 2716 | 64.8% |
| 0.98.0 | 1 | 6.6 | 6.9 | 0 / 3321 | 29.1% |
| 0.98.0 | 2 | 6.7 | 10.0 | 0 / 2955 | 66.1% |
| 0.98.0 | 3 | 6.7 | 10.0 | 4 / 2771 | 72.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1076 frames) · Medium 6.7 ms (889 frames) · High 10.0 ms (566 frames) · Ultra 13.4 ms (516 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 1 late intervals in 2872. Tier counts {'high': 2872}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `footprints` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check98 283d506d8762 0.98.0 4.9 footprints`.

![Slab footprints and sheltered gravel at 4.9 s, 0.97.0 left and 0.98.0 right](preview/mir-98.png)

<a id="v99"></a>

## 0.99.0 · Sea ledges and wind-cut snow caps

**[coast · 20 s comparison video](video/mir-99.mp4?raw=1)** · 0.98.0 → 0.99.0 · Still at 0.6 s.

Deep inlets break the coastal slope above a fixed waterline. Slabs beside the winter road carry partial snow caps. Inspect the horizontal breaks above the water, then the blue-grey faces directly beside the snow road. Broad folds remain on the distant range. Only the existing coastal mesh is reshaped. The minimum lateral vertex offset was 6.10 m over 307,200 transformed vertices from 320 snow rocks on the example centreline. This covers rock vertices, not triangles between them. Under grazing light a regular band remains visible on the left slope.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.98.0 | 6.7 | 10.1 | 16 / 2904 | 818,410 | 219 | 90.6% |
| 0.99.0 | 3.4 | 6.7 | 4 / 4484 | 818,074 | 219 | 46.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.98.0 | 1 | 3.4 | 6.7 | 0 / 4943 | 63.7% |
| 0.98.0 | 2 | 6.7 | 10.1 | 16 / 2904 | 90.6% |
| 0.98.0 | 3 | 6.7 | 10.3 | 26 / 2666 | 93.1% |
| 0.99.0 | 1 | 3.4 | 6.7 | 1 / 4880 | 54.3% |
| 0.99.0 | 2 | 3.4 | 6.7 | 4 / 4484 | 46.2% |
| 0.99.0 | 3 | 6.7 | 10.2 | 26 / 2707 | 95.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1068 frames) · Medium 7.0 ms (677 frames) · High 13.3 ms (452 frames) · Ultra 13.4 ms (448 frames). The normal-speed High runs are above. · [Snow rocks on the turn at 8.1 s](preview/mir-99-rally-turn.png) Normal-speed Auto p95 was 13.4 ms with 52 late intervals in 2246. Tier counts {'high': 2246}.

[Rally additional 480-frame comparison](video/mir-99-rally.mp4?raw=1)

[Rally at 5 s](preview/mir-99-rally.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.0 · High 13.4 · Ultra 16.6 · Auto 10.1 at normal speed. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `localStone` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check99 a604b50dbb3c 0.99.0 0.6 localStone`.

![Sea ledges and wind-cut snow caps at 0.6 s, 0.98.0 left and 0.99.0 right](preview/mir-99.png)

<a id="v100"></a>

## 0.100.0 · Aircraft paint, glazing and exhaust collars

**[chase · 20 s comparison video](video/mir-100.mp4?raw=1)** · 0.99.0 → 0.100.0 · Still at 6 s.

Paint, exposed edges and the six collars on each nozzle carry different highlights. A lower glass rim keeps the sky reflection controlled. Track the exposed aft wing panel, canopy rim and the six metal collars as the jet rolls. Exhaust light is part of the original effect. In the 960 × 540 pursuit image, the 370 × 204 rectangle at (297,236) including background had 0.362% → 0.354% of pixels at luma 249/255 or higher at 6 s, and zero on both sides at 4.9 and 9.8 s. This is a display probe, not a canopy-only measurement.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.99.0 | 6.7 | 10.0 | 5 / 2832 | 2,566,768 | 229 | 59.5% |
| 0.100.0 | 6.7 | 10.0 | 7 / 2955 | 2,566,768 | 229 | 47.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.99.0 | 1 | 6.6 | 10.0 | 0 / 3232 | 56.8% |
| 0.99.0 | 2 | 6.7 | 10.1 | 2 / 2708 | 62.3% |
| 0.99.0 | 3 | 6.7 | 10.0 | 5 / 2832 | 59.5% |
| 0.100.0 | 1 | 6.6 | 10.0 | 0 / 3131 | 49.4% |
| 0.100.0 | 2 | 6.7 | 10.0 | 7 / 2955 | 47.6% |
| 0.100.0 | 3 | 6.7 | 10.1 | 6 / 2624 | 66.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1080 frames) · Medium 6.8 ms (884 frames) · High 10.0 ms (551 frames) · Ultra 13.8 ms (509 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 2 late intervals in 2646. Tier counts {'high': 2646}.

[Coast additional 480-frame comparison](video/mir-100-coast.mp4?raw=1)

[Coast at 5.8 s](preview/mir-100-coast.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.1 · High 16.6 · Ultra 13.4 · Auto 13.4 at normal speed. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `optics` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check100 fbaa67ff72c3 0.100.0 6 optics`.

![Aircraft paint, glazing and exhaust collars at 6 s, 0.99.0 left and 0.100.0 right](preview/mir-100.png)

<a id="v101"></a>

## 0.101.0 · Grass, brush and low moss

**[chase · 20 s comparison video](video/mir-101.mp4?raw=1)** · 0.100.0 → 0.101.0 · Still at 6 s.

Tapered blades, branching woody shrubs and low pads take separate shapes on the final valley and coastal surfaces. Compare the verge near the right wing and the upper coastal terraces. Unlit colour is removed from the separate geometry study. The census counts roots inside the camera frustum, including roots behind rocks.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.100.0 | 10.0 | 16.4 | 62 / 1773 | 2,566,768 | 229 | 100.0% |
| 0.101.0 | 10.0 | 13.5 | 57 / 1772 | 2,563,014 | 249 | 99.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (1509 channels, peak 1), 13 (1509 channels, peak 1), 16.7 (1573 channels, peak 1) s. Chase root counts by type at 6 s, active {'grass': 1587, 'brush': 2314, 'moss': 235}, in the frustum {'grass': 748, 'brush': 930, 'moss': 171}. Chase generated 23,738 grasses, 32,060 shrubs and 5,358 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots. Coast root counts by type at 0.6 s, active {'grass': 365, 'brush': 783, 'moss': 16}, in the frustum {'grass': 104, 'brush': 189, 'moss': 6}. Coast generated 721 grasses, 1,049 shrubs and 31 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.100.0 | 1 | 6.7 | 10.1 | 9 / 2544 | 87.8% |
| 0.100.0 | 2 | 10.0 | 16.4 | 62 / 1773 | 100.0% |
| 0.100.0 | 3 | 10.0 | 16.6 | 87 / 1762 | 99.5% |
| 0.101.0 | 1 | 10.0 | 13.3 | 30 / 1978 | 95.4% |
| 0.101.0 | 2 | 10.1 | 16.7 | 107 / 1671 | 99.9% |
| 0.101.0 | 3 | 10.0 | 13.5 | 57 / 1772 | 99.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.4 ms (527 frames) · Medium 16.4 ms (449 frames) · High 16.7 ms (327 frames) · Ultra 16.7 ms (326 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 30 late intervals in 1833. Tier counts {'high': 1833}.

[Coast additional 480-frame comparison](video/mir-101-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-101-coast.png) · Additional route, accelerated p95 in ms. Low 9.9 · Medium 10.1 · High 13.2 · Ultra 13.2 · Auto 10.0 at normal speed. Three exact returns. · [Chase neutral vegetation](preview/mir-101-plants.png) · [Coast neutral vegetation](preview/mir-101-coast-plants.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `forms` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check101 e2938893fb07 0.101.0 6 forms`.

![Grass, brush and low moss at 6 s, 0.100.0 left and 0.101.0 right](preview/mir-101.png)

<a id="v102"></a>

## 0.102.0 · Sheltered groves and saplings

**[chase · 20 s comparison video](video/mir-102.mp4?raw=1)** · 0.101.0 → 0.102.0 · Still at 6 s.

Small, seeded groups of mature trees and saplings occupy sheltered ledges and selected coastal terraces. Local folds interrupt the regular coastal bands. Compare open stretches with the denser sheltered steps, and follow the coastal turn from 0.6 to 1.5 s. The added stand mask uses the current camera with the bank as occluder, static foliage and both active transition meshes. Existing trees and vehicles do not occlude this isolated diagnostic.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.101.0 | 6.7 | 10.1 | 1 / 2681 | 2,563,014 | 249 | 53.7% |
| 0.102.0 | 6.7 | 10.2 | 10 / 2665 | 3,036,721 | 349 | 47.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Chase root counts by type at 6 s, active {'grass': 1587, 'brush': 2314, 'moss': 235}, in the frustum {'grass': 748, 'brush': 930, 'moss': 171}. Chase generated 23,738 grasses, 32,060 shrubs and 5,358 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots. Coast root counts by type at 0.6 s, active {'grass': 365, 'brush': 783, 'moss': 16}, in the frustum {'grass': 104, 'brush': 189, 'moss': 6}. Coast generated 721 grasses, 1,049 shrubs and 31 moss patches. Water / steep face / road exclusions violated by 0 / 0 / 0 accepted roots.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.101.0 | 1 | 6.6 | 10.0 | 0 / 3259 | 53.1% |
| 0.101.0 | 2 | 6.7 | 10.1 | 1 / 2681 | 53.7% |
| 0.101.0 | 3 | 10.0 | 13.4 | 25 / 2133 | 76.6% |
| 0.102.0 | 1 | 6.7 | 10.0 | 5 / 2957 | 38.1% |
| 0.102.0 | 2 | 6.7 | 10.2 | 10 / 2665 | 47.7% |
| 0.102.0 | 3 | 10.1 | 16.6 | 61 / 1751 | 85.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 7.0 ms (718 frames) · Medium 13.4 ms (437 frames) · High 19.9 ms (280 frames) · Ultra 16.8 ms (290 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 77 late intervals in 2086. Tier counts {'high': 1006, 'medium': 660, 'low': 420}.

[Coast additional 480-frame comparison](video/mir-102-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-102-coast.png) · Additional route, accelerated p95 in ms. Low 6.4 · Medium 6.7 · High 6.8 · Ultra 10.1 · Auto 9.9 at normal speed. Three exact returns.

Added trees on a 640 × 360 mask. Counts within each slope class cover distances under 100 m, 100–235 m and beyond, in pixels. Pursuit at 2.6 s, 5.21% overall, surface normal Y magnitude up to 0.8 [0, 1800, 269], above 0.8 [0, 9524, 414]. Pursuit at 6 s, 3.11% overall, surface normal Y magnitude up to 0.8 [0, 0, 224], above 0.8 [0, 4754, 2197]. Coast at 0.6 s, 3.05% overall, surface normal Y magnitude up to 0.8 [0, 807, 113], above 0.8 [0, 5957, 153]. Coast at 1.5 s, 5.80% overall, surface normal Y magnitude up to 0.8 [0, 516, 0], above 0.8 [808, 12043, 0].

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `groves` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check102 1d276cbe5dcf 0.102.0 6 groves`.

![Sheltered groves and saplings at 6 s, 0.101.0 left and 0.102.0 right](preview/mir-102.png)

<a id="v103"></a>

## 0.103.0 · Forked winter crowns and snow load

**[rally · 20 s comparison video](video/mir-103.mp4?raw=1)** · 0.102.0 → 0.103.0 · Still at 8.1 s.

Three new editable Blender crowns add split tips, snapped limbs and irregular snow load, with matching colour and depth deformation. Track the boughs at the right edge on approach. Compare the sharp image with the shuttered view at 8.1 s. Fine sprays can still alias at distance.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.102.0 | 6.7 | 13.4 | 64 / 2441 | 2,608,036 | 307 | 100.0% |
| 0.103.0 | 6.7 | 13.3 | 41 / 2543 | 2,757,366 | 307 | 99.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.102.0 | 1 | 6.7 | 13.3 | 33 / 2710 | 99.8% |
| 0.102.0 | 2 | 6.7 | 13.4 | 64 / 2441 | 100.0% |
| 0.102.0 | 3 | 6.7 | 13.4 | 57 / 2461 | 100.0% |
| 0.103.0 | 1 | 6.7 | 13.3 | 40 / 2689 | 99.1% |
| 0.103.0 | 2 | 6.7 | 13.3 | 41 / 2543 | 99.9% |
| 0.103.0 | 3 | 6.7 | 13.4 | 72 / 2432 | 100.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (613 frames) · Medium 13.3 ms (483 frames) · High 20.0 ms (375 frames) · Ultra 16.8 ms (407 frames). The normal-speed High runs are above. · [Without the shutter at 8.1 s](preview/mir-103-sharp.png) Normal-speed Auto p95 was 13.4 ms with 55 late intervals in 2508. Tier counts {'high': 2400, 'medium': 108}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `tips` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check103 7817740c939a 0.103.0 8.1 tips`.

![Forked winter crowns and snow load at 8.1 s, 0.102.0 left and 0.103.0 right](preview/mir-103.png)

<a id="v104"></a>

## 0.104.0 · Glaze, tread and rear deposits

**[rally · 20 s comparison video](video/mir-104.mp4?raw=1)** · 0.103.0 → 0.104.0 · Still at 10.4 s.

Snow pickup on the rear body follows wheel contact, recent slip and distance on ice. Ruts and ridges interrupt the road reflection. Compare the clean start with the rear body at entry, mid-patch and exit. The tape is sampled at 60 Hz for the existing replay. The reflection stays separate from body deposits. The normalized deposit factor rose from zero to 0.69233 at 240.4 m, fell to 0.42669 at 312.3 m, and rose to 0.66323 at 387.6 m. Seeking back to 312.3 m produced 0.42669 again. These are visual coefficients.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.103.0 | 6.6 | 10.2 | 36 / 3153 | 2,815,494 | 308 | 86.3% |
| 0.104.0 | 6.7 | 13.3 | 49 / 2580 | 2,815,494 | 308 | 95.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.103.0 | 1 | 6.6 | 10.0 | 8 / 3443 | 87.6% |
| 0.103.0 | 2 | 6.6 | 10.2 | 36 / 3153 | 86.3% |
| 0.103.0 | 3 | 6.7 | 10.2 | 31 / 2867 | 90.4% |
| 0.104.0 | 1 | 6.7 | 13.3 | 49 / 2580 | 95.1% |
| 0.104.0 | 2 | 6.7 | 13.3 | 42 / 2712 | 94.5% |
| 0.104.0 | 3 | 3.4 | 6.8 | 2 / 4514 | 60.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1119 frames) · Medium 6.7 ms (995 frames) · High 10.0 ms (810 frames) · Ultra 9.9 ms (836 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 2 late intervals in 4493. Tier counts {'high': 4493}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `glaze` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check104 46e33ba9c590 0.104.0 10.4 glaze`.

![Glaze, tread and rear deposits at 10.4 s, 0.103.0 left and 0.104.0 right](preview/mir-104.png)

<a id="v105"></a>

## 0.105.0 · Three distinct waterfront profiles

**[coast · 20 s comparison video](video/mir-105.mp4?raw=1)** · 0.104.0 → 0.105.0 · Still at 6.5 s.

The old port has lower pitched roofs, the business district a twin tower with a signal gallery, and the marina receding oval terraces. Narrow plots open gaps between clusters. Compare the upper third and the openings between towers. The neutral geometry and silhouettes are provided for review. No independent blind identification score was collected. The [480-pose envelope check](../examples/make-it-real/verify-channel.mjs) measured a minimum 49.48 m lateral gap to the occupied building sections. Clearance over conservative full-width bridge envelopes was 19.23, 1.84 and 31.87 m in replay order. This does not assess free flight.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.104.0 | 6.7 | 10.1 | 16 / 2741 | 896,430 | 210 | 94.7% |
| 0.105.0 | 6.7 | 10.0 | 5 / 2979 | 876,234 | 210 | 89.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.104.0 | 1 | 6.6 | 10.0 | 8 / 3462 | 83.0% |
| 0.104.0 | 2 | 6.7 | 10.1 | 16 / 2741 | 94.7% |
| 0.104.0 | 3 | 9.7 | 13.4 | 48 / 2297 | 99.9% |
| 0.105.0 | 1 | 6.7 | 10.0 | 5 / 3061 | 86.1% |
| 0.105.0 | 2 | 6.7 | 10.0 | 5 / 2979 | 89.1% |
| 0.105.0 | 3 | 6.7 | 10.3 | 21 / 2806 | 92.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (914 frames) · Medium 6.9 ms (723 frames) · High 13.3 ms (470 frames) · Ultra 13.2 ms (482 frames). The normal-speed High runs are above.

[Review the three shuffled upper thirds](preview/mir-105-review.png) before reading the camera order. Match each view to the old port, marina or business district.

<details><summary>Camera order</summary>

A at 9.1 s, B at 2.55 s and C at 6.5 s. More than one district can appear along a sightline. No independent score was collected.

</details> Normal-speed Auto p95 was 10 ms with 8 late intervals in 3136. Tier counts {'high': 3136}.

Geometry checks at the same camera pose. [Clay 0.104.0](preview/mir-105-clay-a.png) · [Clay 0.105.0](preview/mir-105-clay-b.png) · [Outline 0.104.0](preview/mir-105-outline-a.png) · [Outline 0.105.0](preview/mir-105-outline-b.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `districtForm` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check105 84c453fdbb67 0.105.0 6.5 districtForm`.

![Three distinct waterfront profiles at 6.5 s, 0.104.0 left and 0.105.0 right](preview/mir-105.png)

<a id="v106"></a>

## 0.106.0 · Deep window returns and service floors

**[coast · 20 s comparison video](video/mir-106.mp4?raw=1)** · 0.105.0 → 0.106.0 · Still at 5.8 s.

Masonry sills, facade fins, balcony partitions and screened service floors change the shadows on the nearest waterfront buildings. Follow grazing edges beside the bridge. The closest straight elevations have instanced hardware. Inset glass is an optical depth cue. The curved walls do not carry individual physical jambs. The new grid covers 1,956 straight faces and 127 curved wraps with 15,014 horizontal bays counted once per section wall. The regression case retains the previous 308 first-row box faces. The instanced kit includes 994 fins, 1,484 masonry pieces, 16 dividers and 296 service louvres before distance selection.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.105.0 | 6.6 | 10.0 | 11 / 3112 | 869,826 | 210 | 88.5% |
| 0.106.0 | 6.7 | 10.1 | 15 / 2879 | 910,938 | 219 | 92.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.105.0 | 1 | 3.4 | 6.8 | 1 / 4234 | 73.6% |
| 0.105.0 | 2 | 6.7 | 10.1 | 6 / 2956 | 92.4% |
| 0.105.0 | 3 | 6.6 | 10.0 | 11 / 3112 | 88.5% |
| 0.106.0 | 1 | 6.6 | 10.0 | 2 / 3492 | 82.7% |
| 0.106.0 | 2 | 6.7 | 10.1 | 15 / 2879 | 92.6% |
| 0.106.0 | 3 | 6.8 | 13.3 | 37 / 2387 | 99.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.9 ms (912 frames) · Medium 13.5 ms (502 frames) · High 13.4 ms (396 frames) · Ultra 16.7 ms (429 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 12 late intervals in 2788. Tier counts {'high': 2788}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `depthBays` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check106 7dfeee15229f 0.106.0 5.8 depthBays`.

![Deep window returns and service floors at 5.8 s, 0.105.0 left and 0.106.0 right](preview/mir-106.png)

<a id="v107"></a>

## 0.107.0 · Rooms by floor and moving reflections

**[coast · 20 s comparison video](video/mir-107.mp4?raw=1)** · 0.106.0 → 0.107.0 · Still at 6.5 s.

Nearby glazing follows the traffic lanes and shades under projecting edges. Blinds and lamps form groups of three bays per floor. Track the same bay as it leaves the frame. Moving reflections approximate vehicle roofs on a plane. Small trees, boats and the sides of vehicles are absent from this lookup. The bank atlas supplies off-screen building masses. Diagnostic views isolate the two light contributions within panes, leaving the substrate lit. The grouping is easiest to see on the right of the crossing at 6.5 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.106.0 | 6.6 | 10.0 | 4 / 3367 | 917,526 | 222 | 79.8% |
| 0.107.0 | 6.6 | 9.9 | 0 / 3712 | 917,526 | 222 | 74.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.106.0 | 1 | 6.6 | 10.0 | 7 / 3336 | 89.2% |
| 0.106.0 | 2 | 6.6 | 10.0 | 4 / 3367 | 79.8% |
| 0.106.0 | 3 | 6.6 | 10.0 | 9 / 3291 | 77.1% |
| 0.107.0 | 1 | 6.6 | 9.9 | 0 / 3712 | 74.0% |
| 0.107.0 | 2 | 6.6 | 10.0 | 2 / 3573 | 70.5% |
| 0.107.0 | 3 | 3.4 | 6.8 | 4 / 3937 | 60.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1158 frames) · Medium 6.7 ms (888 frames) · High 6.8 ms (795 frames) · Ultra 6.8 ms (790 frames). The normal-speed High runs are above. · [Window rooms](preview/mir-107-rooms.png) · [Window glints](preview/mir-107-glints.png) Normal-speed Auto p95 was 9.9 ms with 1 late intervals in 3748. Tier counts {'high': 3748}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `closeGlass` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check107 1b1260108c92 0.107.0 6.5 closeGlass`.

![Rooms by floor and moving reflections at 6.5 s, 0.106.0 left and 0.107.0 right](preview/mir-107.png)

<a id="v108"></a>

## 0.108.0 · Street contact and launch wakes

**[coast · 20 s comparison video](video/mir-108.mp4?raw=1)** · 0.107.0 → 0.108.0 · Still at 6.5 s.

Wheels, contact patches, entrance mats, planting grates and mooring fittings ground the promenade. Launch wakes disperse reflected light near the quay. Follow the wake behind the launch and the shadow under the crossing. Wakes are analytic surface normals and foam. Vehicle contact uses dark support patches. At 6.5 s the first test missed exact image recovery after water reflections and glazing toggles. That run recorded no difference magnitude. Both switches passed on a fresh run. The initial and repeated comparison PNGs matched byte for byte. A separate check at the same time matched all 42 frames, including ten cycles of contact, water reflections and close glass. Checks remain exact.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.107.0 | 3.4 | 6.9 | 4 / 3949 | 917,526 | 222 | 63.9% |
| 0.108.0 | 6.6 | 10.0 | 11 / 3301 | 974,886 | 237 | 71.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 17.6 → 18.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.107.0 | 1 | 3.4 | 6.7 | 0 / 4882 | 50.0% |
| 0.107.0 | 2 | 6.6 | 6.9 | 6 / 3716 | 75.6% |
| 0.107.0 | 3 | 3.4 | 6.9 | 4 / 3949 | 63.9% |
| 0.108.0 | 1 | 3.4 | 6.8 | 0 / 4165 | 61.2% |
| 0.108.0 | 2 | 6.6 | 10.0 | 11 / 3301 | 71.0% |
| 0.108.0 | 3 | 6.6 | 10.0 | 7 / 3654 | 62.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1133 frames) · Medium 6.7 ms (864 frames) · High 10.0 ms (628 frames) · Ultra 10.0 ms (675 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 7 late intervals in 3663. Tier counts {'high': 3663}. · [Launch wake at 7.7 s](preview/mir-108-wake.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `contact,reflections,closeGlass` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check108 68e6a4f2d7a9 0.108.0 6.5 contact,reflections,closeGlass`.

![Street contact and launch wakes at 6.5 s, 0.107.0 left and 0.108.0 right](preview/mir-108.png)

<a id="v109"></a>

## 0.109.0 · Sun transmission across the landscape

**[chase · 20 s comparison video](video/mir-109.mp4?raw=1)** · 0.108.0 → 0.109.0 · Still at 6 s.

A projected cloud sheet modulates opaque materials and water highlights across the valley and port. The winter course uses a softer overcast field. Follow the dark bend, reflective ice and bright port skyline. The valley and coastal fields sample the volume once at start. The winter backdrop has no volume and uses an analytic overcast model. Reflected geometry receives the same lighting. Only local water highlights get a second lookup. The three diagnostic views show the direct diffuse and specular light on receivers, transmission normalized from 0.64 to 1, and the valley with atmospheric layers disabled at 6 s. The first pursuit pass before trimming the High range used 349 calls and 3,036,721 triangles at 6 s. Its three initial p95 readings for 0.108 were 13.4, 16.7 and 20.0 ms, compared with 16.7, 16.9 and 19.9 ms for the initial change. System CPU was 84.3–99.7%. All three returns differed by one level across 1,512, 1,573 and 1,573 channels. The final High run below uses a smaller distant stone and tree budget with the sheet, and clearer valley air under direct sun. Ultra retains the full range.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.108.0 | 6.7 | 10.0 | 7 / 2779 | 3,036,721 | 349 | 41.2% |
| 0.109.0 | 6.7 | 10.1 | 10 / 2805 | 3,001,873 | 345 | 56.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. In the 480 pursuit frames the largest successive change in sampled mean display luma was 2.43/255 at 19.04 s. Samples at 249/255 or higher peaked at 1.07% at 5.71 s. These screen-space probes include water and camera motion. Small local shadow jumps can escape the mean. Coast reached 3.19% at or above 249/255 at 9.67 s and a largest mean step of 2.34/255 at 10.71 s. Rally reached 0.02% at or above 249/255 at 9.17 s and a largest mean step of 3.37/255 at 3.04 s.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
[{'t': 0, 'mean': 177.61379750778835, 'hot': 0}, {'t': 0.041666666666666664, 'mean': 177.76008255451708, 'hot': 0}, {'t': 0.08333333333333333, 'mean': 177.38819781931485, 'hot': 0}, {'t': 0.125, 'mean': 176.75034267912764, 'hot': 0}, {'t': 0.16666666666666666, 'mean': 176.0091947040498, 'hot': 0}, {'t': 0.20833333333333334, 'mean': 176.42617445482858, 'hot': 0}, {'t': 0.25, 'mean': 176.70695482866068, 'hot': 0}, {'t': 0.2916666666666667, 'mean': 176.7598037383175, 'hot': 0}, {'t': 0.3333333333333333, 'mean': 176.29552647975, 'hot': 0}, {'t': 0.375, 'mean': 175.57200000000006, 'hot': 0}, {'t': 0.4166666666666667, 'mean': 174.8575545171341, 'hot': 0}, {'t': 0.4583333333333333, 'mean': 174.14988473520276, 'hot': 0}, {'t': 0.5, 'mean': 173.6443457943924, 'hot': 0}, {'t': 0.5416666666666666, 'mean': 173.20751557632414, 'hot': 0}, {'t': 0.5833333333333334, 'mean': 172.167023364486, 'hot': 0}, {'t': 0.625, 'mean': 170.7507803738318, 'hot': 0}, {'t': 0.6666666666666666, 'mean': 169.9679454828657, 'hot': 0}, {'t': 0.7083333333333334, 'mean': 169.53039719626187, 'hot': 0}, {'t': 0.75, 'mean': 170.05527102803677, 'hot': 0}, {'t': 0.7916666666666666, 'mean': 170.59061682242995, 'hot': 0}, {'t': 0.8333333333333334, 'mean': 170.62831619937702, 'hot': 0}, {'t': 0.875, 'mean': 170.78512928348943, 'hot': 0}, {'t': 0.9166666666666666, 'mean': 171.3538115264791, 'hot': 0}, {'t': 0.9583333333333334, 'mean': 171.07052180685315, 'hot': 0}, {'t': 1, 'mean': 170.78082866043644, 'hot': 0}, {'t': 1.0416666666666667, 'mean': 171.4673489096572, 'hot': 0}, {'t': 1.0833333333333333, 'mean': 171.85329127725888, 'hot': 0}, {'t': 1.125, 'mean': 173.32774610591895, 'hot': 0}, {'t': 1.1666666666666667, 'mean': 173.27853894080994, 'hot': 0}, {'t': 1.2083333333333333, 'mean': 173.74253738317753, 'hot': 0}, {'t': 1.25, 'mean': 173.44123208722814, 'hot': 0}, {'t': 1.2916666666666667, 'mean': 172.03858411214873, 'hot': 0}, {'t': 1.3333333333333333, 'mean': 171.67624299065417, 'hot': 0}, {'t': 1.375, 'mean': 171.07487538940765, 'hot': 0}, {'t': 1.4166666666666667, 'mean': 170.660719626168, 'hot': 0}, {'t': 1.4583333333333333, 'mean': 170.88686604361268, 'hot': 0}, {'t': 1.5, 'mean': 172.03829127725757, 'hot': 0}, {'t': 1.5416666666666667, 'mean': 172.6228006230531, 'hot': 0}, {'t': 1.5833333333333333, 'mean': 172.67599221183744, 'hot': 0}, {'t': 1.625, 'mean': 171.94395482866017, 'hot': 0}, {'t': 1.6666666666666667, 'mean': 171.32654517133898, 'hot': 0}, {'t': 1.7083333333333333, 'mean': 170.68723208722702, 'hot': 0}, {'t': 1.75, 'mean': 170.80584267912693, 'hot': 0}, {'t': 1.7916666666666667, 'mean': 170.69229439252325, 'hot': 0}, {'t': 1.8333333333333333, 'mean': 170.74805919003177, 'hot': 0}, {'t': 1.875, 'mean': 170.3852227414332, 'hot': 0}, {'t': 1.9166666666666667, 'mean': 170.15171806853604, 'hot': 0}, {'t': 1.9583333333333333, 'mean': 169.40234267912777, 'hot': 0}, {'t': 2, 'mean': 169.1603411214952, 'hot': 0}, {'t': 2.0416666666666665, 'mean': 169.1546573208722, 'hot': 0}, {'t': 2.0833333333333335, 'mean': 169.19122118380056, 'hot': 0}, {'t': 2.125, 'mean': 169.9055373831773, 'hot': 0}, {'t': 2.1666666666666665, 'mean': 170.3476433021804, 'hot': 0}, {'t': 2.2083333333333335, 'mean': 170.35050623052987, 'hot': 0}, {'t': 2.25, 'mean': 169.8834454828658, 'hot': 0}, {'t': 2.2916666666666665, 'mean': 169.44832398753886, 'hot': 0}, {'t': 2.3333333333333335, 'mean': 170.67827414330208, 'hot': 0}, {'t': 2.375, 'mean': 170.3445685358252, 'hot': 0}, {'t': 2.4166666666666665, 'mean': 169.649926791277, 'hot': 0}, {'t': 2.4583333333333335, 'mean': 169.08712305295958, 'hot': 0}, {'t': 2.5, 'mean': 169.36946105919031, 'hot': 0}, {'t': 2.5416666666666665, 'mean': 167.51922274143257, 'hot': 0}, {'t': 2.5833333333333335, 'mean': 167.6919844236768, 'hot': 0}, {'t': 2.625, 'mean': 166.69170249221295, 'hot': 0}, {'t': 2.6666666666666665, 'mean': 167.03003115264875, 'hot': 0}, {'t': 2.7083333333333335, 'mean': 168.12029439252362, 'hot': 0}, {'t': 2.75, 'mean': 167.62243457943933, 'hot': 0}, {'t': 2.7916666666666665, 'mean': 168.78392056074728, 'hot': 0}, {'t': 2.8333333333333335, 'mean': 170.39024454828632, 'hot': 0}, {'t': 2.875, 'mean': 171.268819314642, 'hot': 0}, {'t': 2.9166666666666665, 'mean': 172.02691744548244, 'hot': 0}, {'t': 2.9583333333333335, 'mean': 170.6502336448593, 'hot': 0}, {'t': 3, 'mean': 172.1172538940805, 'hot': 0}, {'t': 3.0416666666666665, 'mean': 175.48307165108903, 'hot': 0}, {'t': 3.0833333333333335, 'mean': 176.53419158878526, 'hot': 0}, {'t': 3.125, 'mean': 177.26833333333275, 'hot': 0}, {'t': 3.1666666666666665, 'mean': 177.43744704049766, 'hot': 0}, {'t': 3.2083333333333335, 'mean': 175.4448800623049, 'hot': 0}, {'t': 3.25, 'mean': 176.00596573208725, 'hot': 0}, {'t': 3.2916666666666665, 'mean': 176.03380685358212, 'hot': 0}, {'t': 3.3333333333333335, 'mean': 175.12629906542006, 'hot': 0}, {'t': 3.375, 'mean': 174.51782710280327, 'hot': 0}, {'t': 3.4166666666666665, 'mean': 173.70325856697858, 'hot': 0}, {'t': 3.4583333333333335, 'mean': 172.4224532710281, 'hot': 0}, {'t': 3.5, 'mean': 172.9621043613702, 'hot': 0}, {'t': 3.5416666666666665, 'mean': 174.8656417445477, 'hot': 0}, {'t': 3.5833333333333335, 'mean': 173.06261682242985, 'hot': 0}, {'t': 3.625, 'mean': 173.72926168224285, 'hot': 0}, {'t': 3.6666666666666665, 'mean': 174.19020872274055, 'hot': 0}, {'t': 3.7083333333333335, 'mean': 174.31329283489072, 'hot': 0}, {'t': 3.75, 'mean': 172.7083037383176, 'hot': 0}, {'t': 3.7916666666666665, 'mean': 171.93643302180618, 'hot': 0}, {'t': 3.8333333333333335, 'mean': 171.6063816199379, 'hot': 0}, {'t': 3.875, 'mean': 170.34599844236718, 'hot': 0}, {'t': 3.9166666666666665, 'mean': 169.94212461059163, 'hot': 0}, {'t': 3.9583333333333335, 'mean': 170.50628504672906, 'hot': 0}, {'t': 4, 'mean': 169.26746728971983, 'hot': 0}, {'t': 4.041666666666667, 'mean': 169.92254361370712, 'hot': 0}, {'t': 4.083333333333333, 'mean': 171.111437694704, 'hot': 0}, {'t': 4.125, 'mean': 171.06722897196215, 'hot': 0}, {'t': 4.166666666666667, 'mean': 170.98906853582508, 'hot': 0}, {'t': 4.208333333333333, 'mean': 171.6240327102801, 'hot': 0}, {'t': 4.25, 'mean': 171.21512149532708, 'hot': 0}, {'t': 4.291666666666667, 'mean': 171.89355451713342, 'hot': 0}, {'t': 4.333333333333333, 'mean': 171.15956853582566, 'hot': 0}, {'t': 4.375, 'mean': 170.72672897196253, 'hot': 0}, {'t': 4.416666666666667, 'mean': 170.24471339563829, 'hot': 0}, {'t': 4.458333333333333, 'mean': 168.4690591900313, 'hot': 0}, {'t': 4.5, 'mean': 168.52335046728945, 'hot': 0}, {'t': 4.541666666666667, 'mean': 169.55443302180606, 'hot': 0}, {'t': 4.583333333333333, 'mean': 170.2510685358257, 'hot': 0}, {'t': 4.625, 'mean': 169.2185778816204, 'hot': 0}, {'t': 4.666666666666667, 'mean': 168.0156028037382, 'hot': 0}, {'t': 4.708333333333333, 'mean': 168.1557710280375, 'hot': 0}, {'t': 4.75, 'mean': 167.62835358255413, 'hot': 0}, {'t': 4.791666666666667, 'mean': 166.95152180685358, 'hot': 0}, {'t': 4.833333333333333, 'mean': 166.22903582554483, 'hot': 0}, {'t': 4.875, 'mean': 165.2532585669776, 'hot': 0}, {'t': 4.916666666666667, 'mean': 164.8795358255447, 'hot': 0}, {'t': 4.958333333333333, 'mean': 164.1384096573207, 'hot': 0}, {'t': 5, 'mean': 164.21049532710214, 'hot': 0}, {'t': 5.041666666666667, 'mean': 164.82137850467277, 'hot': 0}, {'t': 5.083333333333333, 'mean': 165.53496105918944, 'hot': 0}, {'t': 5.125, 'mean': 165.25907009345784, 'hot': 0}, {'t': 5.166666666666667, 'mean': 166.1960202492207, 'hot': 0}, {'t': 5.208333333333333, 'mean': 166.21792367601205, 'hot': 0}, {'t': 5.25, 'mean': 166.11059034267825, 'hot': 0}, {'t': 5.291666666666667, 'mean': 165.2019439252338, 'hot': 0}, {'t': 5.333333333333333, 'mean': 165.13083800623, 'hot': 0}, {'t': 5.375, 'mean': 164.7235124610587, 'hot': 0}, {'t': 5.416666666666667, 'mean': 163.87806074766354, 'hot': 0}, {'t': 5.458333333333333, 'mean': 164.31403426791204, 'hot': 0}, {'t': 5.5, 'mean': 164.09857632398777, 'hot': 0}, {'t': 5.541666666666667, 'mean': 164.2423084112148, 'hot': 0}, {'t': 5.583333333333333, 'mean': 164.19739563862905, 'hot': 0}, {'t': 5.625, 'mean': 165.7774252336443, 'hot': 0}, {'t': 5.666666666666667, 'mean': 166.5818582554516, 'hot': 0}, {'t': 5.708333333333333, 'mean': 168.49173208722715, 'hot': 0}, {'t': 5.75, 'mean': 168.7131059190034, 'hot': 0}, {'t': 5.791666666666667, 'mean': 168.61772274143254, 'hot': 0}, {'t': 5.833333333333333, 'mean': 167.7141417445477, 'hot': 0}, {'t': 5.875, 'mean': 166.69031775700944, 'hot': 0}, {'t': 5.916666666666667, 'mean': 166.62609034267902, 'hot': 0}, {'t': 5.958333333333333, 'mean': 165.464143302181, 'hot': 0}, {'t': 6, 'mean': 166.16369626168216, 'hot': 0}, {'t': 6.041666666666667, 'mean': 166.51152492211799, 'hot': 0}, {'t': 6.083333333333333, 'mean': 166.05583800623066, 'hot': 0}, {'t': 6.125, 'mean': 165.9342523364482, 'hot': 0}, {'t': 6.166666666666667, 'mean': 164.8408052959502, 'hot': 0}, {'t': 6.208333333333333, 'mean': 164.25346105919016, 'hot': 0}, {'t': 6.25, 'mean': 165.56460124610624, 'hot': 0}, {'t': 6.291666666666667, 'mean': 165.16822897196312, 'hot': 0}, {'t': 6.333333333333333, 'mean': 165.97614485981313, 'hot': 0}, {'t': 6.375, 'mean': 166.15541433021792, 'hot': 0}, {'t': 6.416666666666667, 'mean': 166.5521121495327, 'hot': 0}, {'t': 6.458333333333333, 'mean': 166.96996728972002, 'hot': 0}, {'t': 6.5, 'mean': 166.8662461059191, 'hot': 0}, {'t': 6.541666666666667, 'mean': 166.1387538940806, 'hot': 0}, {'t': 6.583333333333333, 'mean': 166.3899937694704, 'hot': 0}, {'t': 6.625, 'mean': 167.70904672897208, 'hot': 0}, {'t': 6.666666666666667, 'mean': 168.9395996884743, 'hot': 0}, {'t': 6.708333333333333, 'mean': 168.46609657320874, 'hot': 0}, {'t': 6.75, 'mean': 168.28040342679157, 'hot': 0}, {'t': 6.791666666666667, 'mean': 167.31811526479729, 'hot': 0}, {'t': 6.833333333333333, 'mean': 166.9543411214957, 'hot': 0}, {'t': 6.875, 'mean': 168.23764485981292, 'hot': 0}, {'t': 6.916666666666667, 'mean': 168.64006386292846, 'hot': 0}, {'t': 6.958333333333333, 'mean': 167.08908566978235, 'hot': 0}, {'t': 7, 'mean': 166.73615109034196, 'hot': 0}, {'t': 7.041666666666667, 'mean': 167.10966043613737, 'hot': 0}, {'t': 7.083333333333333, 'mean': 167.52911059190004, 'hot': 0}, {'t': 7.125, 'mean': 167.93804205607427, 'hot': 0}, {'t': 7.166666666666667, 'mean': 169.15354672897226, 'hot': 0}, {'t': 7.208333333333333, 'mean': 169.8685249221188, 'hot': 0}, {'t': 7.25, 'mean': 169.25355140186852, 'hot': 0}, {'t': 7.291666666666667, 'mean': 170.62561370716506, 'hot': 0}, {'t': 7.333333333333333, 'mean': 169.81019158878465, 'hot': 0}, {'t': 7.375, 'mean': 170.6698987538947, 'hot': 0}, {'t': 7.416666666666667, 'mean': 171.68464641744592, 'hot': 0}, {'t': 7.458333333333333, 'mean': 172.25726791277268, 'hot': 0}, {'t': 7.5, 'mean': 171.20245638629277, 'hot': 0}, {'t': 7.541666666666667, 'mean': 170.14582398753925, 'hot': 0}, {'t': 7.583333333333333, 'mean': 169.6273847352026, 'hot': 0}, {'t': 7.625, 'mean': 169.45688629283453, 'hot': 0}, {'t': 7.666666666666667, 'mean': 169.47243925233636, 'hot': 0}, {'t': 7.708333333333333, 'mean': 169.36504361370706, 'hot': 0}, {'t': 7.75, 'mean': 170.02473364485988, 'hot': 0}, {'t': 7.791666666666667, 'mean': 171.02945950155754, 'hot': 0}, {'t': 7.833333333333333, 'mean': 171.28687538940753, 'hot': 0}, {'t': 7.875, 'mean': 171.3943504672898, 'hot': 0}, {'t': 7.916666666666667, 'mean': 171.6907523364482, 'hot': 0}, {'t': 7.958333333333333, 'mean': 170.38630218068457, 'hot': 0}, {'t': 8, 'mean': 169.4562928348909, 'hot': 0}, {'t': 8.041666666666666, 'mean': 169.42707009345773, 'hot': 0}, {'t': 8.083333333333334, 'mean': 168.77154049844256, 'hot': 0}, {'t': 8.125, 'mean': 168.15138006230512, 'hot': 0}, {'t': 8.166666666666666, 'mean': 168.23129439252327, 'hot': 0}, {'t': 8.208333333333334, 'mean': 168.25489252336425, 'hot': 0}, {'t': 8.25, 'mean': 167.99953426791268, 'hot': 0}, {'t': 8.291666666666666, 'mean': 168.2799828660436, 'hot': 0}, {'t': 8.333333333333334, 'mean': 168.7112507788163, 'hot': 0}, {'t': 8.375, 'mean': 168.5952850467291, 'hot': 0}, {'t': 8.416666666666666, 'mean': 168.56914485981397, 'hot': 0}, {'t': 8.458333333333334, 'mean': 167.77814641744595, 'hot': 0}, {'t': 8.5, 'mean': 168.54557788161995, 'hot': 0}, {'t': 8.541666666666666, 'mean': 169.41443457943873, 'hot': 0}, {'t': 8.583333333333334, 'mean': 169.80999376947102, 'hot': 0}, {'t': 8.625, 'mean': 170.56942056074752, 'hot': 0}, {'t': 8.666666666666666, 'mean': 170.58378348909662, 'hot': 0}, {'t': 8.708333333333334, 'mean': 169.0789984423678, 'hot': 0}, {'t': 8.75, 'mean': 169.6552788162001, 'hot': 0}, {'t': 8.791666666666666, 'mean': 169.46428660436166, 'hot': 0}, {'t': 8.833333333333334, 'mean': 168.5939984423676, 'hot': 0}, {'t': 8.875, 'mean': 166.72608255451672, 'hot': 0}, {'t': 8.916666666666666, 'mean': 167.102347352025, 'hot': 0}, {'t': 8.958333333333334, 'mean': 165.09235825545184, 'hot': 0}, {'t': 9, 'mean': 165.22233489096567, 'hot': 0}, {'t': 9.041666666666666, 'mean': 165.85340031152697, 'hot': 0}, {'t': 9.083333333333334, 'mean': 166.73260124610624, 'hot': 0}, {'t': 9.125, 'mean': 168.21029439252376, 'hot': 0}, {'t': 9.166666666666666, 'mean': 167.1905514018696, 'hot': 0.01557632398753894}, {'t': 9.208333333333334, 'mean': 165.97350000000057, 'hot': 0.01557632398753894}, {'t': 9.25, 'mean': 166.27475700934576, 'hot': 0}, {'t': 9.291666666666666, 'mean': 167.5165856697818, 'hot': 0}, {'t': 9.333333333333334, 'mean': 167.64125545171345, 'hot': 0}, {'t': 9.375, 'mean': 168.38082866043655, 'hot': 0}, {'t': 9.416666666666666, 'mean': 168.57869781931487, 'hot': 0}, {'t': 9.458333333333334, 'mean': 169.14882087227403, 'hot': 0.01557632398753894}, {'t': 9.5, 'mean': 169.65521495327138, 'hot': 0}, {'t': 9.541666666666666, 'mean': 169.91133489096575, 'hot': 0}, {'t': 9.583333333333334, 'mean': 169.8727928348909, 'hot': 0}, {'t': 9.625, 'mean': 169.49715264797518, 'hot': 0}, {'t': 9.666666666666666, 'mean': 170.0765373831773, 'hot': 0}, {'t': 9.708333333333334, 'mean': 169.3614299065428, 'hot': 0}, {'t': 9.75, 'mean': 169.26640342679204, 'hot': 0.01557632398753894}, {'t': 9.791666666666666, 'mean': 168.37209968847358, 'hot': 0}, {'t': 9.833333333333334, 'mean': 167.19607165109025, 'hot': 0}, {'t': 9.875, 'mean': 165.73711682242947, 'hot': 0}, {'t': 9.916666666666666, 'mean': 165.8182897196259, 'hot': 0}, {'t': 9.958333333333334, 'mean': 166.59470249221155, 'hot': 0}, {'t': 10, 'mean': 167.2190965732086, 'hot': 0}, {'t': 10.041666666666666, 'mean': 166.65305140186925, 'hot': 0.01557632398753894}, {'t': 10.083333333333334, 'mean': 166.37770093457974, 'hot': 0}, {'t': 10.125, 'mean': 166.31968691588736, 'hot': 0}, {'t': 10.166666666666666, 'mean': 166.0019984423675, 'hot': 0}, {'t': 10.208333333333334, 'mean': 164.6025124610588, 'hot': 0}, {'t': 10.25, 'mean': 163.6674906542058, 'hot': 0}, {'t': 10.291666666666666, 'mean': 164.3539517133959, 'hot': 0}, {'t': 10.333333333333334, 'mean': 165.31439252336472, 'hot': 0}, {'t': 10.375, 'mean': 166.23748130841105, 'hot': 0}, {'t': 10.416666666666666, 'mean': 166.40360436137044, 'hot': 0.01557632398753894}, {'t': 10.458333333333334, 'mean': 166.8192834890965, 'hot': 0}, {'t': 10.5, 'mean': 166.48945171339528, 'hot': 0}, {'t': 10.541666666666666, 'mean': 166.3764049844229, 'hot': 0}, {'t': 10.583333333333334, 'mean': 166.5484485981306, 'hot': 0}, {'t': 10.625, 'mean': 166.67182866043615, 'hot': 0.01557632398753894}, {'t': 10.666666666666666, 'mean': 165.64404049844285, 'hot': 0}, {'t': 10.708333333333334, 'mean': 166.92979906542047, 'hot': 0}, {'t': 10.75, 'mean': 166.77798442367572, 'hot': 0}, {'t': 10.791666666666666, 'mean': 166.17975856697842, 'hot': 0}, {'t': 10.833333333333334, 'mean': 165.43828971962648, 'hot': 0}, {'t': 10.875, 'mean': 165.44527570093456, 'hot': 0.01557632398753894}, {'t': 10.916666666666666, 'mean': 164.72718068535818, 'hot': 0}, {'t': 10.958333333333334, 'mean': 164.00254672897168, 'hot': 0}, {'t': 11, 'mean': 164.0951853582549, 'hot': 0.01557632398753894}, {'t': 11.041666666666666, 'mean': 166.16128037383163, 'hot': 0}, {'t': 11.083333333333334, 'mean': 165.58268224299073, 'hot': 0}, {'t': 11.125, 'mean': 164.02537227414356, 'hot': 0}, {'t': 11.166666666666666, 'mean': 164.17935981308426, 'hot': 0}, {'t': 11.208333333333334, 'mean': 164.33472274143293, 'hot': 0}, {'t': 11.25, 'mean': 163.97475545171284, 'hot': 0}, {'t': 11.291666666666666, 'mean': 165.8577476635516, 'hot': 0}, {'t': 11.333333333333334, 'mean': 166.04672429906526, 'hot': 0}, {'t': 11.375, 'mean': 165.28378348909573, 'hot': 0}, {'t': 11.416666666666666, 'mean': 165.61919470405016, 'hot': 0}, {'t': 11.458333333333334, 'mean': 164.82084423676, 'hot': 0}, {'t': 11.5, 'mean': 164.50468691588787, 'hot': 0}, {'t': 11.541666666666666, 'mean': 162.13574299065434, 'hot': 0}, {'t': 11.583333333333334, 'mean': 161.75173364485985, 'hot': 0}, {'t': 11.625, 'mean': 162.1364844236762, 'hot': 0}, {'t': 11.666666666666666, 'mean': 163.4695887850466, 'hot': 0}, {'t': 11.708333333333334, 'mean': 163.5435919003113, 'hot': 0}, {'t': 11.75, 'mean': 163.4215093457942, 'hot': 0}, {'t': 11.791666666666666, 'mean': 163.73580685358243, 'hot': 0}, {'t': 11.833333333333334, 'mean': 164.30387538940772, 'hot': 0}, {'t': 11.875, 'mean': 165.58970872274145, 'hot': 0}, {'t': 11.916666666666666, 'mean': 165.8591105919003, 'hot': 0}, {'t': 11.958333333333334, 'mean': 166.11468224299048, 'hot': 0}, {'t': 12, 'mean': 166.1738193146417, 'hot': 0}, {'t': 12.041666666666666, 'mean': 168.47964641744676, 'hot': 0}, {'t': 12.083333333333334, 'mean': 170.10723676012523, 'hot': 0}, {'t': 12.125, 'mean': 171.761521806854, 'hot': 0}, {'t': 12.166666666666666, 'mean': 171.52356853582594, 'hot': 0}, {'t': 12.208333333333334, 'mean': 170.66849688473525, 'hot': 0}, {'t': 12.25, 'mean': 169.85857009345827, 'hot': 0}, {'t': 12.291666666666666, 'mean': 168.30914485981293, 'hot': 0}, {'t': 12.333333333333334, 'mean': 167.42603115264785, 'hot': 0}, {'t': 12.375, 'mean': 168.21400934579376, 'hot': 0}, {'t': 12.416666666666666, 'mean': 168.5014345794388, 'hot': 0}, {'t': 12.458333333333334, 'mean': 169.6444750778819, 'hot': 0}, {'t': 12.5, 'mean': 170.94111370716598, 'hot': 0}, {'t': 12.541666666666666, 'mean': 172.5615623052961, 'hot': 0}, {'t': 12.583333333333334, 'mean': 172.747412772586, 'hot': 0}, {'t': 12.625, 'mean': 170.91033644859814, 'hot': 0}, {'t': 12.666666666666666, 'mean': 169.07048909657337, 'hot': 0}, {'t': 12.708333333333334, 'mean': 168.74847352024995, 'hot': 0}, {'t': 12.75, 'mean': 170.1085872274149, 'hot': 0}, {'t': 12.791666666666666, 'mean': 170.54535514018687, 'hot': 0}, {'t': 12.833333333333334, 'mean': 172.4993940809973, 'hot': 0}, {'t': 12.875, 'mean': 172.04804049844304, 'hot': 0}, {'t': 12.916666666666666, 'mean': 171.1371246105929, 'hot': 0}, {'t': 12.958333333333334, 'mean': 170.27260280373866, 'hot': 0}, {'t': 13, 'mean': 169.4127305295953, 'hot': 0}, {'t': 13.041666666666666, 'mean': 170.56805140186893, 'hot': 0}, {'t': 13.083333333333334, 'mean': 171.10115264797489, 'hot': 0}, {'t': 13.125, 'mean': 169.7083831775707, 'hot': 0}, {'t': 13.166666666666666, 'mean': 169.25895638629353, 'hot': 0}, {'t': 13.208333333333334, 'mean': 170.34587538940835, 'hot': 0}, {'t': 13.25, 'mean': 170.50585825545124, 'hot': 0}, {'t': 13.291666666666666, 'mean': 170.5954953271029, 'hot': 0}, {'t': 13.333333333333334, 'mean': 170.37472585669767, 'hot': 0}, {'t': 13.375, 'mean': 170.83681775700987, 'hot': 0}, {'t': 13.416666666666666, 'mean': 170.71830373831764, 'hot': 0}, {'t': 13.458333333333334, 'mean': 171.51241588785098, 'hot': 0}, {'t': 13.5, 'mean': 171.9972881619942, 'hot': 0}, {'t': 13.541666666666666, 'mean': 172.579528037383, 'hot': 0}, {'t': 13.583333333333334, 'mean': 173.08554205607442, 'hot': 0}, {'t': 13.625, 'mean': 173.4658130841117, 'hot': 0}, {'t': 13.666666666666666, 'mean': 174.04088006230526, 'hot': 0}, {'t': 13.708333333333334, 'mean': 174.98421028037353, 'hot': 0}, {'t': 13.75, 'mean': 175.01240186915834, 'hot': 0}, {'t': 13.791666666666666, 'mean': 175.00660591900288, 'hot': 0}, {'t': 13.833333333333334, 'mean': 175.20941433021784, 'hot': 0}, {'t': 13.875, 'mean': 173.76243457943858, 'hot': 0}, {'t': 13.916666666666666, 'mean': 174.08250311526461, 'hot': 0}, {'t': 13.958333333333334, 'mean': 174.27852803738256, 'hot': 0}, {'t': 14, 'mean': 173.26715109034208, 'hot': 0}, {'t': 14.041666666666666, 'mean': 172.14890654205527, 'hot': 0}, {'t': 14.083333333333334, 'mean': 172.93956542056023, 'hot': 0}, {'t': 14.125, 'mean': 173.52217601246065, 'hot': 0}, {'t': 14.166666666666666, 'mean': 173.48985046728967, 'hot': 0}, {'t': 14.208333333333334, 'mean': 172.85515264797468, 'hot': 0}, {'t': 14.25, 'mean': 171.96725233644813, 'hot': 0}, {'t': 14.291666666666666, 'mean': 171.15031464174436, 'hot': 0}, {'t': 14.333333333333334, 'mean': 172.36433333333284, 'hot': 0}, {'t': 14.375, 'mean': 172.61928971962607, 'hot': 0}, {'t': 14.416666666666666, 'mean': 172.09937538940838, 'hot': 0}, {'t': 14.458333333333334, 'mean': 171.09868847351981, 'hot': 0}, {'t': 14.5, 'mean': 170.43234890965758, 'hot': 0}, {'t': 14.541666666666666, 'mean': 170.70994392523406, 'hot': 0}, {'t': 14.583333333333334, 'mean': 170.8959890965731, 'hot': 0}, {'t': 14.625, 'mean': 171.74430996884738, 'hot': 0}, {'t': 14.666666666666666, 'mean': 171.19978660436124, 'hot': 0}, {'t': 14.708333333333334, 'mean': 170.85700311526418, 'hot': 0}, {'t': 14.75, 'mean': 170.7961370716508, 'hot': 0}, {'t': 14.791666666666666, 'mean': 171.61224610591884, 'hot': 0}, {'t': 14.833333333333334, 'mean': 172.02836137071637, 'hot': 0}, {'t': 14.875, 'mean': 172.43309034267912, 'hot': 0}, {'t': 14.916666666666666, 'mean': 172.9898271028035, 'hot': 0}, {'t': 14.958333333333334, 'mean': 173.32090342679112, 'hot': 0}, {'t': 15, 'mean': 173.83751090342665, 'hot': 0}, {'t': 15.041666666666666, 'mean': 174.13935046728895, 'hot': 0}, {'t': 15.083333333333334, 'mean': 173.73922585669717, 'hot': 0}, {'t': 15.125, 'mean': 173.73983021806828, 'hot': 0}, {'t': 15.166666666666666, 'mean': 173.69442990654122, 'hot': 0}, {'t': 15.208333333333334, 'mean': 173.31747196261622, 'hot': 0}, {'t': 15.25, 'mean': 173.30313239875343, 'hot': 0}, {'t': 15.291666666666666, 'mean': 172.89980685358245, 'hot': 0}, {'t': 15.333333333333334, 'mean': 172.4559781931462, 'hot': 0}, {'t': 15.375, 'mean': 172.00399532710298, 'hot': 0}, {'t': 15.416666666666666, 'mean': 170.99028660436133, 'hot': 0}, {'t': 15.458333333333334, 'mean': 170.25099376946966, 'hot': 0}, {'t': 15.5, 'mean': 169.8328161993769, 'hot': 0}, {'t': 15.541666666666666, 'mean': 168.7739454828661, 'hot': 0}, {'t': 15.583333333333334, 'mean': 167.89236292834883, 'hot': 0}, {'t': 15.625, 'mean': 168.11176168224347, 'hot': 0}, {'t': 15.666666666666666, 'mean': 168.15627414330268, 'hot': 0}, {'t': 15.708333333333334, 'mean': 168.1395482866043, 'hot': 0}, {'t': 15.75, 'mean': 168.4863021806857, 'hot': 0}, {'t': 15.791666666666666, 'mean': 169.60982866043545, 'hot': 0}, {'t': 15.833333333333334, 'mean': 171.5990295950159, 'hot': 0}, {'t': 15.875, 'mean': 172.63358255451797, 'hot': 0}, {'t': 15.916666666666666, 'mean': 173.76965264797548, 'hot': 0}, {'t': 15.958333333333334, 'mean': 173.17080373831743, 'hot': 0}, {'t': 16, 'mean': 172.16601090342684, 'hot': 0}, {'t': 16.041666666666668, 'mean': 171.71759813084043, 'hot': 0}, {'t': 16.083333333333332, 'mean': 171.71838629283516, 'hot': 0}, {'t': 16.125, 'mean': 171.36629439252292, 'hot': 0}, {'t': 16.166666666666668, 'mean': 170.91697196261703, 'hot': 0}, {'t': 16.208333333333332, 'mean': 170.61905763239858, 'hot': 0}, {'t': 16.25, 'mean': 169.30504361370689, 'hot': 0}, {'t': 16.291666666666668, 'mean': 169.7852928348907, 'hot': 0}, {'t': 16.333333333333332, 'mean': 170.28712616822438, 'hot': 0}, {'t': 16.375, 'mean': 169.52529750778714, 'hot': 0}, {'t': 16.416666666666668, 'mean': 168.97347196261617, 'hot': 0}, {'t': 16.458333333333332, 'mean': 168.0889158878505, 'hot': 0}, {'t': 16.5, 'mean': 168.8036775700929, 'hot': 0}, {'t': 16.541666666666668, 'mean': 168.42139563862833, 'hot': 0}, {'t': 16.583333333333332, 'mean': 168.02490498442344, 'hot': 0}, {'t': 16.625, 'mean': 168.2992165109035, 'hot': 0}, {'t': 16.666666666666668, 'mean': 168.344501557632, 'hot': 0}, {'t': 16.708333333333332, 'mean': 167.5360062305294, 'hot': 0}, {'t': 16.75, 'mean': 168.21633956386256, 'hot': 0}, {'t': 16.791666666666668, 'mean': 167.8443878504672, 'hot': 0}, {'t': 16.833333333333332, 'mean': 168.9224844236755, 'hot': 0}, {'t': 16.875, 'mean': 168.90685825545125, 'hot': 0}, {'t': 16.916666666666668, 'mean': 169.09101090342676, 'hot': 0}, {'t': 16.958333333333332, 'mean': 169.39916978193108, 'hot': 0}, {'t': 17, 'mean': 169.6601635514025, 'hot': 0}, {'t': 17.041666666666668, 'mean': 169.73621806853635, 'hot': 0}, {'t': 17.083333333333332, 'mean': 169.3325638629284, 'hot': 0}, {'t': 17.125, 'mean': 167.76509657320904, 'hot': 0}, {'t': 17.166666666666668, 'mean': 166.17035046728927, 'hot': 0}, {'t': 17.208333333333332, 'mean': 164.8329470404984, 'hot': 0}, {'t': 17.25, 'mean': 164.6480981308408, 'hot': 0}, {'t': 17.291666666666668, 'mean': 165.0452538940813, 'hot': 0}, {'t': 17.333333333333332, 'mean': 164.2800015576322, 'hot': 0}, {'t': 17.375, 'mean': 165.64647040498443, 'hot': 0}, {'t': 17.416666666666668, 'mean': 166.66826168224281, 'hot': 0}, {'t': 17.458333333333332, 'mean': 168.02158099688384, 'hot': 0}, {'t': 17.5, 'mean': 167.83294236760122, 'hot': 0}, {'t': 17.541666666666668, 'mean': 167.9917087227425, 'hot': 0}, {'t': 17.583333333333332, 'mean': 166.88916666666597, 'hot': 0}, {'t': 17.625, 'mean': 167.1245031152641, 'hot': 0}, {'t': 17.666666666666668, 'mean': 166.6964190031145, 'hot': 0}, {'t': 17.708333333333332, 'mean': 166.362602803738, 'hot': 0}, {'t': 17.75, 'mean': 166.85039875389415, 'hot': 0}, {'t': 17.791666666666668, 'mean': 167.04105919003104, 'hot': 0}, {'t': 17.833333333333332, 'mean': 167.01560903426747, 'hot': 0}, {'t': 17.875, 'mean': 166.92275856697808, 'hot': 0}, {'t': 17.916666666666668, 'mean': 168.01270093457876, 'hot': 0}, {'t': 17.958333333333332, 'mean': 167.03292834890937, 'hot': 0}, {'t': 18, 'mean': 167.1010778816191, 'hot': 0}, {'t': 18.041666666666668, 'mean': 168.60142056074727, 'hot': 0}, {'t': 18.083333333333332, 'mean': 169.4486713395638, 'hot': 0}, {'t': 18.125, 'mean': 170.51772741432984, 'hot': 0}, {'t': 18.166666666666668, 'mean': 170.10516978193124, 'hot': 0}, {'t': 18.208333333333332, 'mean': 170.31832087227357, 'hot': 0}, {'t': 18.25, 'mean': 170.20569314641733, 'hot': 0}, {'t': 18.291666666666668, 'mean': 169.9167289719629, 'hot': 0}, {'t': 18.333333333333332, 'mean': 168.7220233644856, 'hot': 0}, {'t': 18.375, 'mean': 167.2740794392523, 'hot': 0}, {'t': 18.416666666666668, 'mean': 168.4299174454829, 'hot': 0}, {'t': 18.458333333333332, 'mean': 169.6044610591903, 'hot': 0}, {'t': 18.5, 'mean': 170.21183644859772, 'hot': 0}, {'t': 18.541666666666668, 'mean': 169.34715887850518, 'hot': 0}, {'t': 18.583333333333332, 'mean': 168.29678348909644, 'hot': 0}, {'t': 18.625, 'mean': 168.7897336448595, 'hot': 0}, {'t': 18.666666666666668, 'mean': 169.0579750778818, 'hot': 0}, {'t': 18.708333333333332, 'mean': 169.07911214953305, 'hot': 0}, {'t': 18.75, 'mean': 167.8330436137074, 'hot': 0}, {'t': 18.791666666666668, 'mean': 167.69274454828698, 'hot': 0}, {'t': 18.833333333333332, 'mean': 167.89347040498504, 'hot': 0}, {'t': 18.875, 'mean': 167.5734688473522, 'hot': 0}, {'t': 18.916666666666668, 'mean': 168.90530996884777, 'hot': 0}, {'t': 18.958333333333332, 'mean': 168.8227850467293, 'hot': 0}, {'t': 19, 'mean': 169.17420093457983, 'hot': 0}, {'t': 19.041666666666668, 'mean': 169.43182242990662, 'hot': 0}, {'t': 19.083333333333332, 'mean': 169.8930249221193, 'hot': 0}, {'t': 19.125, 'mean': 168.08415109034257, 'hot': 0}, {'t': 19.166666666666668, 'mean': 167.56140186915894, 'hot': 0}, {'t': 19.208333333333332, 'mean': 167.51233333333406, 'hot': 0}, {'t': 19.25, 'mean': 167.59069158878455, 'hot': 0}, {'t': 19.291666666666668, 'mean': 166.6618271028031, 'hot': 0}, {'t': 19.333333333333332, 'mean': 164.64317289719668, 'hot': 0}, {'t': 19.375, 'mean': 165.11354828660464, 'hot': 0}, {'t': 19.416666666666668, 'mean': 165.55790654205637, 'hot': 0}, {'t': 19.458333333333332, 'mean': 165.3034922118379, 'hot': 0}, {'t': 19.5, 'mean': 164.78278037383126, 'hot': 0}, {'t': 19.541666666666668, 'mean': 164.58687383177562, 'hot': 0}, {'t': 19.583333333333332, 'mean': 164.9188084112146, 'hot': 0}, {'t': 19.625, 'mean': 165.08992523364495, 'hot': 0}, {'t': 19.666666666666668, 'mean': 165.19425545171316, 'hot': 0}, {'t': 19.708333333333332, 'mean': 165.54551869158882, 'hot': 0}, {'t': 19.75, 'mean': 165.77677725856708, 'hot': 0}, {'t': 19.791666666666668, 'mean': 165.94982398753842, 'hot': 0}, {'t': 19.833333333333332, 'mean': 166.0040358255447, 'hot': 0}, {'t': 19.875, 'mean': 166.3406838006228, 'hot': 0}, {'t': 19.916666666666668, 'mean': 166.71550155763245, 'hot': 0}, {'t': 19.958333333333332, 'mean': 166.78290809968777, 'hot': 0}]

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (987 frames) · Medium 6.8 ms (839 frames) · High 13.2 ms (516 frames) · Ultra 13.4 ms (446 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 8 late intervals in 2581. Tier counts {'high': 2581}.

[Coast additional 480-frame comparison](video/mir-109-coast.mp4?raw=1)

[Coast at 6.5 s](preview/mir-109-coast.png) · Additional route, accelerated p95 in ms. Low 3.5 · Medium 6.8 · High 6.7 · Ultra 10.1 · Auto 9.6 at normal speed. Three exact returns.

[Rally additional 480-frame comparison](video/mir-109-rally.mp4?raw=1)

[Rally at 10.4 s](preview/mir-109-rally.png) · Additional route, accelerated p95 in ms. Low 6.6 · Medium 6.7 · High 9.9 · Ultra 6.8 · Auto 6.7 at normal speed. Three exact returns. · [Receiver direct](preview/mir-109-direct.png) · [Receiver transmission](preview/mir-109-transmission.png) · [Receiver clear](preview/mir-109-clear.png)

Valley transmission at two right-bank probes, 95 and 320 m ahead and 17 m above river level. 0.4 s (0.941, 0.987), 4.9 s (0.971, 0.992), 6 s (0.971, 0.999), 16.7 s (0.924, 0.849). Values use the continuous source field before grid filtering.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sheet` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check109 ebb3f2c9a24f 0.109.0 6 sheet`.

![Sun transmission across the landscape at 6 s, 0.108.0 left and 0.109.0 right](preview/mir-109.png)

<a id="v110"></a>

## 0.110.0 · Visible detail budgets and the 79-pair gallery

**[chase · 20 s comparison video](video/mir-110.mp4?raw=1)** · 0.109.0 → 0.110.0 · Still at 6 s.

Visible tree clusters share instance buffers. The three routes spend less on distant foliage, stone and facade details. The gallery packages 79 lossless comparisons and four demos. Inspect the main bend for canopy density and the distant verge for signs of switching. Instanced buffers reserve spare capacity. Fewer draw calls do not guarantee a faster frame. Automatic quality can fall below High under load. At 8.1 s the snow study dropped from 2,757,366 to 2,620,568 triangles at 307 calls. At 0.6 s the coastal pass went from 353 to 276 calls with 2,657,838 and 2,643,086 triangles. The 11.5 s offshore still was unchanged. The inlet strata still look regularly spaced in places.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.109.0 | 6.7 | 10.0 | 3 / 2902 | 3,001,873 | 345 | 31.7% |
| 0.110.0 | 6.7 | 10.0 | 11 / 3005 | 2,921,259 | 219 | 36.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.109.0 | 1 | 6.6 | 6.9 | 2 / 3231 | 40.2% |
| 0.109.0 | 2 | 6.7 | 10.0 | 3 / 2902 | 31.7% |
| 0.109.0 | 3 | 6.7 | 10.2 | 8 / 2730 | 51.2% |
| 0.110.0 | 1 | 6.7 | 9.9 | 3 / 3181 | 33.6% |
| 0.110.0 | 2 | 6.7 | 10.0 | 11 / 3005 | 36.6% |
| 0.110.0 | 3 | 6.7 | 10.0 | 6 / 2860 | 54.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1114 frames) · Medium 6.8 ms (938 frames) · High 20.1 ms (556 frames) · Ultra 20.0 ms (510 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 10 late intervals in 2805. Tier counts {'high': 2805}.

[Coast additional 480-frame comparison](video/mir-110-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-110-coast.png) · Additional route, accelerated p95 in ms. Low 3.4 · Medium 6.7 · High 6.7 · Ultra 6.7 · Auto 6.7 at normal speed. Three exact returns.

[Rally additional 480-frame comparison](video/mir-110-rally.mp4?raw=1)

[Rally at 8.1 s](preview/mir-110-rally.png) · Additional route, accelerated p95 in ms. Low 3.4 · Medium 6.7 · High 6.7 · Ultra 6.7 · Auto 6.7 at normal speed. Three exact returns.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `compact` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check110 0a9812e7e9a4 0.110.0 6 compact`.

![Visible detail budgets and the 79-pair gallery at 6 s, 0.109.0 left and 0.110.0 right](preview/mir-110.png)

## 0.110 desktop and input checks

Fifteen releases include fifteen primary films, eight additional route films and the three cumulative comparisons. All 26 films passed a full decode and 12,480 matched frame checks in total. The extracted offline gallery contains 74 release pairs, five earlier studies and four playable demos. It retains the six High samples and the return checks per new release in the downloadable report. Videos open on GitHub.

The separate sweep used Windows, headless Chrome, Three.js r180 and an RTX 2080 Super at 1280 × 720. Each run sampled 20 seconds after a two-second warm-up with encoding disabled. Calls and geometry include every pass at six seconds. System CPU includes other processes. Presets ran in the order shown per route.

| Study | Preset | Median ms | p95 ms | Late / intervals | Triangles | Draws | System CPU |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chase | High | 6.6 | 10.0 | 2 / 3,246 | 2,921,259 | 219 | 36.2% |
| Chase | Low | 3.3 | 3.4 | 0 / 6,000 | 670,725 | 64 | 35.7% |
| Chase | Ultra | 6.7 | 10.0 | 1 / 2,866 | 3,574,494 | 229 | 27.3% |
| Chase | Medium | 3.3 | 6.7 | 0 / 5,089 | 1,692,567 | 146 | 36.8% |
| Rally | High | 3.4 | 6.7 | 0 / 4,972 | 2,592,284 | 307 | 49.9% |
| Rally | Low | 3.3 | 3.4 | 0 / 5,997 | 489,068 | 72 | 32.1% |
| Rally | Ultra | 3.3 | 6.7 | 0 / 5,447 | 3,317,134 | 307 | 34.9% |
| Rally | Medium | 3.3 | 3.4 | 0 / 5,901 | 1,581,266 | 243 | 35.1% |
| Coast | High | 3.4 | 6.7 | 0 / 4,482 | 945,942 | 234 | 42.0% |
| Coast | Low | 3.3 | 3.4 | 0 / 5,911 | 114,482 | 47 | 44.3% |
| Coast | Ultra | 3.4 | 6.7 | 0 / 4,212 | 1,129,902 | 234 | 40.8% |
| Coast | Medium | 3.4 | 6.7 | 1 / 4,507 | 539,842 | 160 | 36.6% |

12 of 12 fixed runs met the 16.67 ms p95 goal based on the displayed tenths. Late counts use the original intervals. The following High runs on the new builds exceeded the target across the fifteen release comparisons. 0.101 pair 2 (16.7 ms). Frame scheduling, display cadence and background load affect results.

The automatic test runs the visible replay with the governor sampling actual frame intervals. The tier column counts intervals spent at each selected level.

| Study | Tier intervals | Median ms | p95 ms | Late / intervals |
| --- | --- | ---: | ---: | ---: |
| Chase | High 2,778 | 6.7 | 10.1 | 8 / 2,778 |
| Rally | High 5,291 | 3.3 | 6.7 | 0 / 5,291 |
| Coast | High 4,210 | 3.4 | 6.7 | 0 / 4,210 |

### Two minutes of continuous Auto playback

Pursuit ran in one visible offline browser context for 120 s after a two-second warm-up. Every row describes the preceding 20 s. Geometry and texture columns are Three.js allocation counts. Instance storage includes typed arrays for transformations and colours on inactive batches. It excludes render targets, image data and driver allocation overhead. Returning to the original view and back to 6 s preserved the pose.

| End s | p95 ms | Late / intervals | Tier intervals | Geometries | Textures | Instance MiB |
| ---: | ---: | ---: | --- | ---: | ---: | ---: |
| 20 | 10.0 | 1 / 3,083 | High 3,083 | 93 | 16 | 31.04 |
| 40 | 10.0 | 18 / 2,901 | High 2,901 | 93 | 16 | 31.04 |
| 60 | 10.1 | 11 / 2,719 | High 2,719 | 93 | 16 | 31.04 |
| 80 | 10.1 | 18 / 2,833 | High 2,833 | 93 | 16 | 31.04 |
| 100 | 10.0 | 21 / 2,804 | High 2,804 | 93 | 16 | 31.04 |
| 120 | 10.0 | 13 / 2,782 | High 2,782 | 93 | 16 | 31.04 |

The initial 6 s view registered 77 geometries, 16 textures and 30.05 MiB of instance arrays. Opening the original view and returning after the session raised renderer allocation counts to 406 geometries and 18 textures. Instance arrays then totalled 31.04 MiB. Hosts that retain both visual sets should budget for both.

### Recovery and input

The primary release checks retained the same pose on return to 7 s. Pixel discrepancies occurred at 0.97 from 16.7 s (64 channels, peak 1), 0.101 from 4.9 s (1509 channels, peak 1), 0.101 from 13 s (1509 channels, peak 1), 0.101 from 16.7 s (1573 channels, peak 1). These observations are separate from the final archive checks. The cold archive test stopped on pursuit when returning from 13 s. In separate and shared contexts 1,459 channels changed by at most one 8-bit step. Repeats changed 1,535 and 1,536 channels respectively. The state and camera matched. A diagnostic found differences in 59 of 61 comparisons, including a static redraw. Two 64-frame stationary series found 63 and 64 differing frames. Both ended with 1,459 one-step channel differences from the initial image. This also occurs with all switches untouched. The cause is unresolved. A separate cold check passed on rally. The coast return from 13 s first differed in 28 channels by one step, then passed on repeat. In a separate stationary coast series 57 of 64 frames differed by one step in 166 channels.

Both [warmed runs](../examples/make-it-real/README.md#cold-and-warmed-pixel-checks) passed exact RGBA and PNG return checks on all three routes after 40 stationary draws, in separate browser processes and a shared context. They exercised 49 pursuit switches, 35 rally switches and 44 coast switches. Cold-start pixel equality remains open. The three cumulative comparison captures had exact returns at all nine checkpoints.

All nine touch checks covered steering, release, HUD bounds and control sizes across three emulated viewports per route. Inspect the [coast at 360 × 800](preview/mir-110-touch-coast.png), [pursuit at 390 × 844](preview/mir-110-touch-chase.png) and [rally at 844 × 390](preview/mir-110-touch-rally.png). No authorized Android device was attached. Phone performance, sustained heat and battery consumption remain unmeasured.

[Method](../examples/make-it-real/README.md#terrain-habitats-and-the-working-port) · [Skill guide](../skills/folkex-blender-studio/references/make-it-real.md#route-review)

<a id="v111"></a>

## 0.111.0 · Overlapping ridges at the river bend

**[chase · 20 s comparison video](video/mir-111.mp4?raw=1)** · 0.110.0 → 0.111.0 · Still at 6 s.

Two offset ridgelines and a lower saddle expose the next reach of the valley. The river toe and aircraft trajectories stay fixed. Follow the left ridge behind the lead aircraft from 5.75 to 6.25 s. More exposed slopes admit more trees. The second High pair reached 20.0 ms on the new build under 96.1% system CPU load. Inspect all three samples before using the summary.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.110.0 | 10.0 | 13.4 | 30 / 1856 | 2,921,259 | 219 | 92.1% |
| 0.111.0 | 10.1 | 16.6 | 68 / 1714 | 4,138,901 | 208 | 85.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.6 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.110.0 | 1 | 6.8 | 10.3 | 29 / 2406 | 73.3% |
| 0.110.0 | 2 | 10.0 | 13.4 | 30 / 1856 | 92.1% |
| 0.110.0 | 3 | 10.0 | 13.6 | 53 / 1860 | 84.4% |
| 0.111.0 | 1 | 10.0 | 13.4 | 32 / 2009 | 81.9% |
| 0.111.0 | 2 | 13.2 | 20.0 | 153 / 1520 | 96.1% |
| 0.111.0 | 3 | 10.1 | 16.6 | 68 / 1714 | 85.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (686 frames) · Medium 13.3 ms (544 frames) · High 26.6 ms (322 frames) · Ultra 16.8 ms (286 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 80 late intervals in 1603. Tier counts {'high': 1603}.

Geometry checks at the same camera pose. [Clay 0.110.0](preview/mir-111-clay-a.png) · [Clay 0.111.0](preview/mir-111-clay-b.png) · [Outline 0.110.0](preview/mir-111-outline-a.png) · [Outline 0.111.0](preview/mir-111-outline-b.png)    Depth along the turn. [5.75 s](preview/mir-111-depth-5.75.png) · [6 s](preview/mir-111-depth-6.png) · [6.25 s](preview/mir-111-depth-6.25.png) · [16.7 s](preview/mir-111-depth-16.7.png)

The light background in the top 240 rows of the 1280 px outline, counting green values of at least 128, occupies 0.4 s (9.01% → 42.45%), 4.9 s (9.41% → 38.43%), 6 s (10.97% → 47.14%), 16.7 s (8.02% → 37.73%). The depth study shades distant surfaces a lighter blue over the 40–1250 m range. These diagnostic views exclude instanced trees, small meshes and transparent or shader-based materials.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `crests` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check111 9a163e005f66 0.111.0 6 crests`.

![Overlapping ridges at the river bend at 6 s, 0.110.0 left and 0.111.0 right](preview/mir-111.png)

<a id="v112"></a>

## 0.112.0 · Cross joints and ledge breaks

**[chase · 20 s comparison video](video/mir-112.mp4?raw=1)** · 0.111.0 → 0.112.0 · Still at 4.9 s.

Intersecting fractures cut recesses and projecting lips into steep faces. Distant stands across the mountainside use the simpler crown even when abeam of the aircraft. Inspect the overhang on the upper right at 4.9 s, then follow it in the clay view. The switch isolates joints. The paired builds also include the lateral tree budget. The existing four-point probes cover detailed debris only. They cannot certify every low-detail overhang.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.111.0 | 10.0 | 13.5 | 46 / 1979 | 3,968,671 | 219 | 78.4% |
| 0.112.0 | 9.9 | 13.4 | 41 / 2137 | 2,949,660 | 219 | 70.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 20.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Across 5,473 slabs, 21,892 finite footprint samples found 26 positive edge gaps above 1 mm and 0 completely unsupported slabs. Ranges in the 125 m ahead of the aircraft: 4.9 s (162 slabs, -5.19 to -0.19 m), 9.8 s (129 slabs, -6.13 to 0.21 m), 16.7 s (127 slabs, -5.22 to 0.15 m). Tested 16,657 rock pivots. Burial 0.0019–1.2470 m, 0 above the source surface, maximum vertical packing error 0.00000095 m.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.111.0 | 1 | 10.0 | 13.4 | 24 / 1962 | 86.1% |
| 0.111.0 | 2 | 10.0 | 13.5 | 46 / 1979 | 78.4% |
| 0.111.0 | 3 | 10.0 | 13.5 | 43 / 1876 | 80.9% |
| 0.112.0 | 1 | 9.4 | 13.3 | 18 / 2328 | 70.4% |
| 0.112.0 | 2 | 9.9 | 13.4 | 41 / 2137 | 70.5% |
| 0.112.0 | 3 | 10.0 | 13.4 | 22 / 2030 | 77.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (839 frames) · Medium 10.0 ms (692 frames) · High 16.7 ms (415 frames) · Ultra 20.0 ms (380 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 47 late intervals in 2191. Tier counts {'high': 2191}.

Geometry checks at the same camera pose. [Clay 0.111.0](preview/mir-112-clay-a.png) · [Clay 0.112.0](preview/mir-112-clay-b.png) · [Outline 0.111.0](preview/mir-112-outline-a.png) · [Outline 0.112.0](preview/mir-112-outline-b.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `faults` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check112 b35f3d41bc02 0.112.0 4.9 faults`.

![Cross joints and ledge breaks at 4.9 s, 0.111.0 left and 0.112.0 right](preview/mir-112.png)

<a id="v113"></a>

## 0.113.0 · Rocky ground and gravel on the banks

**[chase · 20 s comparison video](video/mir-113.mp4?raw=1)** · 0.112.0 → 0.113.0 · Still at 0.4 s.

Two additional CC0 scans distinguish mixed rocky ground from gravel beside the river and tidal inlet. The original cliff scan remains on the vertical faces. Inspect the right shoulder above the wing and the gravel near the river. The channel views include lighting transforms and haze. The two extra sets add about 24 MiB of estimated uncompressed texture storage at High. [Source assets and repacking](../examples/make-it-real/README.md#outdoor-materials-and-visibility).

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.112.0 | 10.0 | 13.4 | 20 / 1999 | 3,700,934 | 220 | 77.6% |
| 0.113.0 | 10.0 | 13.4 | 27 / 2050 | 3,700,934 | 220 | 75.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 20.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.112.0 | 1 | 9.9 | 13.3 | 11 / 2203 | 81.4% |
| 0.112.0 | 2 | 10.1 | 13.5 | 30 / 1783 | 87.9% |
| 0.112.0 | 3 | 10.0 | 13.4 | 20 / 1999 | 77.6% |
| 0.113.0 | 1 | 9.9 | 13.4 | 21 / 2211 | 75.2% |
| 0.113.0 | 2 | 10.0 | 13.4 | 27 / 2050 | 75.7% |
| 0.113.0 | 3 | 10.0 | 13.4 | 60 / 2118 | 60.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.9 ms (868 frames) · Medium 10.1 ms (682 frames) · High 16.7 ms (408 frames) · Ultra 20.1 ms (375 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 62 late intervals in 2150. Tier counts {'high': 2150}. · [Stone albedo](preview/mir-113-albedo.png) · [Stone normal](preview/mir-113-normal.png) · [Stone roughness](preview/mir-113-roughness.png)

[Coast additional 480-frame comparison](video/mir-113-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-113-coast.png) · Additional route, accelerated p95 in ms. Low 6.3 · Medium 6.8 · High 10.0 · Ultra 10.0 · Auto 10.1 at normal speed. Pixel return drift from 4.9 s (1 channels, peak 1), 13 s (1 channels, peak 1).

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `substrate` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check113 8577bf48b502 0.113.0 0.4 substrate`.

![Rocky ground and gravel on the banks at 0.4 s, 0.112.0 left and 0.113.0 right](preview/mir-113.png)

<a id="v114"></a>

## 0.114.0 · Runoff, mineral stains and lichen

**[chase · 20 s comparison video](video/mir-114.mp4?raw=1)** · 0.113.0 → 0.114.0 · Still at 6 s.

Irregular water paths now connect exposed joints, damp shelves and the dark edge of loose stone. Thin patches of lichen follow the sheltered margins. Watch for seams that remain attached to the rock as the jet turns. Compare the roughness view to the colour and normal views on the bend and inspect the inlet in the additional film.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.113.0 | 9.9 | 13.4 | 30 / 2202 | 2,920,710 | 208 | 68.9% |
| 0.114.0 | 9.9 | 13.4 | 43 / 2223 | 2,920,710 | 208 | 60.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.113.0 | 1 | 6.8 | 10.3 | 10 / 2441 | 69.6% |
| 0.113.0 | 2 | 9.9 | 13.4 | 30 / 2202 | 68.9% |
| 0.113.0 | 3 | 10.0 | 13.4 | 49 / 2132 | 70.0% |
| 0.114.0 | 1 | 9.8 | 13.3 | 31 / 2288 | 70.8% |
| 0.114.0 | 2 | 9.9 | 13.4 | 43 / 2223 | 60.4% |
| 0.114.0 | 3 | 9.9 | 13.4 | 50 / 2148 | 62.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (730 frames) · Medium 10.0 ms (591 frames) · High 16.6 ms (346 frames) · Ultra 16.7 ms (281 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.7 ms with 52 late intervals in 1820. Tier counts {'high': 1820}. · [Stone albedo](preview/mir-114-albedo.png) · [Stone normal](preview/mir-114-normal.png) · [Stone roughness](preview/mir-114-roughness.png)

[Coast additional 480-frame comparison](video/mir-114-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-114-coast.png) · Additional route, accelerated p95 in ms. Low 6.6 · Medium 10.1 · High 13.3 · Ultra 10.1 · Auto 10.1 at normal speed. Three exact returns. Stationary old/new channel changes after 40 redraws 0 (peak 0), 0 (peak 0).

The initial unwarmed control test at 6 s failed exact recovery for stains, polish and growth. Each comparison differed in 359 colour channels with a peak of two 8-bit steps. This run was held. The comparison tool now records a stationary readback before and after 40 identical draws on each side and tests exact switch recovery on warmed frames. The warm-up isolates one source of variation. It does not resolve cold-start drift.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `runoff,iron,polish,growth` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check114 5d73429caa2e 0.114.0 6 runoff,iron,polish,growth`.

![Runoff, mineral stains and lichen at 6 s, 0.113.0 left and 0.114.0 right](preview/mir-114.png)

<a id="v115"></a>

## 0.115.0 · Contrasting headlands and coves

**[coast · 20 s comparison video](video/mir-115.mp4?raw=1)** · 0.114.0 → 0.115.0 · Still at 0.6 s.

A recessed headland and a steeper exposed bank break the matching flights of steps at the harbour entrance. Trees and ground cover use the new triangles. Compare the left recess to the steeper right bank between 0.6 and 1.5 s. The measured aircraft envelope covers the example replay. Host collisions still require a separate check.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.114.0 | 6.7 | 10.1 | 6 / 2655 | 2,643,086 | 276 | 80.0% |
| 0.115.0 | 6.7 | 10.1 | 7 / 2974 | 1,880,233 | 281 | 71.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.114.0 | 1 | 6.7 | 10.1 | 5 / 2766 | 86.5% |
| 0.114.0 | 2 | 6.7 | 10.1 | 6 / 2655 | 80.0% |
| 0.114.0 | 3 | 6.7 | 10.4 | 17 / 2619 | 82.4% |
| 0.115.0 | 1 | 6.7 | 10.1 | 13 / 2810 | 80.9% |
| 0.115.0 | 2 | 6.7 | 10.1 | 7 / 2974 | 71.4% |
| 0.115.0 | 3 | 6.7 | 10.1 | 5 / 2856 | 79.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1094 frames) · Medium 9.8 ms (704 frames) · High 10.1 ms (604 frames) · Ultra 10.1 ms (611 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 3 late intervals in 2924. Tier counts {'high': 2924}.

Geometry checks at the same camera pose. [Clay 0.114.0](preview/mir-115-clay-a.png) · [Clay 0.115.0](preview/mir-115-clay-b.png) · [Outline 0.114.0](preview/mir-115-outline-a.png) · [Outline 0.115.0](preview/mir-115-outline-b.png)

An earlier unshipped subdivision created too many tree candidates and drew 8,952,244 triangles at the same entrance pose. Weighting candidates by the child triangle area and assigning distant crowns by lateral position brought the measured count down to 1,880,233. Fine bands remain visible near the water. The nearest bank vertex is 45.16 m from the centre. The 480-pose aircraft box stayed 22.42 m inside the conservative 43 m inlet limit. Minimum clearance at the three crossings was 1.84 m.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `inletShape` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check115 d9c76314e689 0.115.0 0.6 inletShape`.

![Contrasting headlands and coves at 0.6 s, 0.114.0 left and 0.115.0 right](preview/mir-115.png)

<a id="v116"></a>

## 0.116.0 · Frost breaks on clear ice

**[rally · 20 s comparison video](video/mir-116.mp4?raw=1)** · 0.115.0 → 0.116.0 · Still at 10.4 s.

Wheel pressure, frost grain and a broad drift field now cut through the road reflection. Glaze and loose powder take separate roughness and relief. Look under the bumper at 10.4 s. Follow the reflection through the broken frost at entry and verify that it disappears once the wheels leave the patch.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.115.0 | 3.4 | 6.7 | 4 / 4588 | 2,648,832 | 308 | 61.0% |
| 0.116.0 | 3.4 | 6.8 | 4 / 4532 | 2,648,832 | 308 | 61.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.115.0 | 1 | 3.3 | 6.7 | 0 / 5173 | 51.6% |
| 0.115.0 | 2 | 3.4 | 6.7 | 4 / 4588 | 61.0% |
| 0.115.0 | 3 | 3.4 | 6.7 | 1 / 4685 | 58.9% |
| 0.116.0 | 1 | 3.4 | 6.8 | 4 / 4532 | 61.2% |
| 0.116.0 | 2 | 3.4 | 10.0 | 11 / 4072 | 67.9% |
| 0.116.0 | 3 | 3.4 | 6.8 | 2 / 4399 | 62.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 9.9 ms (843 frames) · Medium 10.1 ms (600 frames) · High 16.7 ms (459 frames) · Ultra 16.6 ms (497 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 13 late intervals in 3162. Tier counts {'high': 3162}. · [Ice without the planar reflection at 9.5 s](preview/mir-116-matte-9.5.png) · [Ice without the planar reflection at 10.4 s](preview/mir-116-matte-10.4.png) · [Ice without the planar reflection at 12 s](preview/mir-116-matte-12.png)

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `blackIce` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check116 a046802e6880 0.116.0 10.4 blackIce`.

![Frost breaks on clear ice at 10.4 s, 0.115.0 left and 0.116.0 right](preview/mir-116.png)

<a id="v117"></a>

## 0.117.0 · Wheel spray and rear snow pickup

**[rally · 20 s comparison video](video/mir-117.mp4?raw=1)** · 0.116.0 → 0.117.0 · Still at 12.8 s.

Left and right contact histories drive deposits on the rear body. Four wheel plumes rise and fall under gravity, with lateral drift and a load-dependent spread. Compare the rear arches at 5 and 12.8 s with the ice crossing at 10.4 s. The two-sided history uses 2.25 seconds of contact. The spray is a local ballistic approximation and does not alter wheel forces.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.116.0 | 6.6 | 10.0 | 7 / 3435 | 2,005,770 | 243 | 79.4% |
| 0.117.0 | 6.6 | 10.1 | 6 / 3091 | 2,005,770 | 243 | 85.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.116.0 | 1 | 3.4 | 10.0 | 5 / 3921 | 76.4% |
| 0.116.0 | 2 | 6.6 | 10.0 | 7 / 3435 | 79.4% |
| 0.116.0 | 3 | 6.7 | 10.1 | 14 / 2886 | 94.2% |
| 0.117.0 | 1 | 6.6 | 10.1 | 12 / 3064 | 86.6% |
| 0.117.0 | 2 | 6.6 | 10.1 | 6 / 3091 | 85.0% |
| 0.117.0 | 3 | 6.6 | 10.1 | 8 / 3280 | 81.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (899 frames) · Medium 10.0 ms (622 frames) · High 13.3 ms (547 frames) · Ultra 10.1 ms (680 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 1 late intervals in 3541. Tier counts {'high': 3541}.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `throwSnow` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check117 85236a6d0d25 0.117.0 12.8 throwSnow`.

![Wheel spray and rear snow pickup at 12.8 s, 0.116.0 left and 0.117.0 right](preview/mir-117.png)

<a id="v118"></a>

## 0.118.0 · Wooded gullies and exposed chutes

**[chase · 20 s comparison video](video/mir-118.mp4?raw=1)** · 0.117.0 → 0.118.0 · Still at 6 s.

Groups of tall pines and younger trees follow the shoulders of drainage paths between clear rocky slopes. Watch the left shoulder at 2.6 s and the next turn at 6 s. The diagnostic counts the replacement grove layer in isolation against the bank, excluding the base forest.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.117.0 | 6.7 | 10.1 | 7 / 2553 | 2,920,710 | 208 | 69.5% |
| 0.118.0 | 9.8 | 13.3 | 8 / 2330 | 2,712,936 | 206 | 76.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1209 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.117.0 | 1 | 6.7 | 10.0 | 0 / 2952 | 67.2% |
| 0.117.0 | 2 | 6.7 | 10.1 | 7 / 2553 | 69.5% |
| 0.117.0 | 3 | 9.9 | 13.4 | 14 / 2200 | 79.0% |
| 0.118.0 | 1 | 9.9 | 10.1 | 1 / 2340 | 81.7% |
| 0.118.0 | 2 | 9.8 | 13.3 | 8 / 2330 | 76.6% |
| 0.118.0 | 3 | 9.9 | 13.4 | 10 / 2239 | 72.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (766 frames) · Medium 9.9 ms (685 frames) · High 13.4 ms (420 frames) · Ultra 13.4 ms (394 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 11 late intervals in 2289. Tier counts {'high': 2289}.

Visible pixels in the isolated grove pass at 640 × 360, grouped by root height below 24 m, 24–56 m and above 56 m. These are stationary crowns with bank occlusion. The rest of the scene is excluded.

| Time | Earlier | Updated |
| --- | --- | --- |
| 2.6 s | 9314 · 4212 · 99 | 18443 · 7988 · 287 |
| 6 s | 3697 · 3533 · 1006 | 16799 · 2553 · 1779 |
| 16.7 s | 13594 · 4081 · 465 | 14123 · 4488 · 1112 |


Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `treeline` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check118 5393c862e324 0.118.0 6 treeline`.

![Wooded gullies and exposed chutes at 6 s, 0.117.0 left and 0.118.0 right](preview/mir-118.png)

<a id="v119"></a>

## 0.119.0 · A wooded approach to the port

**[coast · 20 s comparison video](video/mir-119.mp4?raw=1)** · 0.118.0 → 0.119.0 · Still at 0.6 s.

A sheltered grove moves across the old port on approach. Broader crowns and clustered colour follow the slope. The exposed bank retains larger gaps. Watch the skyline above the left bank at 0.6 and 1.5 s. Compare the amount of visible tree cover with the first crossing at 2.55 s. The centre of the port remains open for navigation.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.118.0 | 6.7 | 10.2 | 15 / 2553 | 1,880,233 | 281 | 84.2% |
| 0.119.0 | 6.7 | 10.0 | 2 / 2953 | 2,770,131 | 278 | 74.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 14 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.118.0 | 1 | 3.5 | 9.9 | 2 / 3851 | 70.9% |
| 0.118.0 | 2 | 6.7 | 10.2 | 15 / 2553 | 84.2% |
| 0.118.0 | 3 | 10.0 | 13.4 | 46 / 1999 | 97.7% |
| 0.119.0 | 1 | 6.6 | 10.0 | 2 / 3364 | 75.5% |
| 0.119.0 | 2 | 6.7 | 10.0 | 2 / 2953 | 74.0% |
| 0.119.0 | 3 | 9.9 | 13.3 | 11 / 2246 | 92.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (947 frames) · Medium 10.1 ms (554 frames) · High 13.4 ms (392 frames) · Ultra 13.4 ms (394 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 27 late intervals in 1957. Tier counts {'high': 1957}.

The [canopy check](../examples/make-it-real/verify-inlet.mjs) examined eight crown geometries in 106,941 instance samples every 7 m on approach. It bounded the animated inner edge at 43.43 m from the channel centre. The [aircraft box](../examples/make-it-real/verify-channel.mjs) remained inside 21 m. The plant count is 7,074 candidates. The stand mask falls to zero after the headland passes behind the camera. The central tower skyline can already be seen on approach.

Visible pixels in the isolated grove pass at 640 × 360, grouped by root height below 24 m, 24–56 m and above 56 m. These are stationary crowns with bank occlusion. The rest of the scene is excluded.

| Time | Earlier | Updated |
| --- | --- | --- |
| 0.6 s | 8298 · 1063 · 0 | 19527 · 8492 · 2327 |
| 1.5 s | 9159 · 0 · 0 | 21501 · 129 · 0 |
| 2.55 s | 0 · 0 · 0 | 0 · 0 · 0 |
| 3.9 s | 0 · 0 · 0 | 0 · 0 · 0 |


Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `screenTrees` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check119 44fe3f037c8b 0.119.0 0.6 screenTrees`.

![A wooded approach to the port at 0.6 s, 0.118.0 left and 0.119.0 right](preview/mir-119.png)

<a id="v120"></a>

## 0.120.0 · Lower snow-laden boughs

**[rally · 20 s comparison video](video/mir-120.mp4?raw=1)** · 0.119.0 → 0.120.0 · Still at 8.1 s.

Three editable winter trees now carry broken lower whorls and forked tips with unequal snow loads. Trees keep their original roots, upper crown and silhouette at distance. Look for the shadowed branches just above the snowbank at 8.1 s. The three new streams each begin with the entire corresponding broken crown. Inspect high-contrast fine tips for distant aliasing.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.119.0 | 6.6 | 10.0 | 10 / 3573 | 2,620,568 | 307 | 77.4% |
| 0.120.0 | 3.4 | 10.0 | 9 / 3792 | 3,010,038 | 307 | 78.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.119.0 | 1 | 6.5 | 10.0 | 6 / 3659 | 84.3% |
| 0.119.0 | 2 | 6.6 | 10.0 | 10 / 3573 | 77.4% |
| 0.119.0 | 3 | 3.4 | 10.0 | 8 / 4090 | 67.9% |
| 0.120.0 | 1 | 3.4 | 10.0 | 9 / 3792 | 78.6% |
| 0.120.0 | 2 | 3.4 | 6.8 | 1 / 4239 | 66.7% |
| 0.120.0 | 3 | 6.6 | 10.0 | 17 / 3475 | 75.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1018 frames) · Medium 6.9 ms (841 frames) · High 10.1 ms (725 frames) · Ultra 13.3 ms (599 frames). The normal-speed High runs are above. · [Without the shutter at 8.1 s](preview/mir-120-sharp.png) Normal-speed Auto p95 was 13.2 ms with 33 late intervals in 2709. Tier counts {'high': 2709}.

The shutter-off view exposes a low fork against the snow at the base of the left foreground tree. At speed the difference is smaller. The CPU check decoded the packed stone maps, ray-tested all 1,760 trunk bases and counted 172 floating trees with the old root placement and zero with ground attachment. Exact attachment does not guarantee that each branch touches snow.

The table reports a complete repeat after variable timings on the first pass. In that first pass, High p95 was 13.3, 20.0 and 13.4 ms before and 13.4, 16.7 and 23.3 ms after, with measured CPU busy time of 99.2–100%. Auto reached 23.3 ms and spent 1,212 of 1,946 intervals on Low. The added triangles still cost work. Allow for this spread under load.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `skirts` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check120 887d0c855d00 0.120.0 8.1 skirts`.

![Lower snow-laden boughs at 8.1 s, 0.119.0 left and 0.120.0 right](preview/mir-120.png)

<a id="v121"></a>

## 0.121.0 · Quay setbacks and a signal gallery

**[coast · 20 s comparison video](video/mir-121.mp4?raw=1)** · 0.120.0 → 0.121.0 · Still at 6.5 s.

Shallower blocks open a sightline to a copper signal gallery over the twin tower. Different setbacks and roof heights separate the three harbour districts. Watch the business skyline at 2.55 s on approach, then compare the old port, central towers and marina in silhouette. The viewing deck is an original harbour feature.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.120.0 | 9.9 | 13.4 | 35 / 2203 | 1,070,226 | 234 | 94.7% |
| 0.121.0 | 10.0 | 16.6 | 84 / 2016 | 1,048,842 | 236 | 95.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.120.0 | 1 | 6.8 | 12.9 | 24 / 2459 | 94.0% |
| 0.120.0 | 2 | 10.0 | 23.3 | 174 / 1812 | 99.6% |
| 0.120.0 | 3 | 9.9 | 13.4 | 35 / 2203 | 94.7% |
| 0.121.0 | 1 | 10.0 | 16.6 | 84 / 2016 | 95.7% |
| 0.121.0 | 2 | 10.0 | 19.9 | 153 / 1832 | 98.8% |
| 0.121.0 | 3 | 9.9 | 13.4 | 26 / 2234 | 93.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (945 frames) · Medium 10.1 ms (556 frames) · High 13.3 ms (457 frames) · Ultra 13.3 ms (453 frames). The normal-speed High runs are above. · [Signal gallery on approach at 2.55 s](preview/mir-121-approach.png)

[Review the three shuffled upper thirds](preview/mir-121-review.png) before reading the camera order. Match each view to the old port, marina or business district.

<details><summary>Camera order</summary>

A at 9.1 s, B at 2.55 s and C at 6.5 s. More than one district can appear along a sightline. No independent score was collected.

</details> Normal-speed Auto p95 was 13.4 ms with 62 late intervals in 2009. Tier counts {'high': 2009}.

Geometry checks at the same camera pose. [Clay 0.120.0](preview/mir-121-clay-a.png) · [Clay 0.121.0](preview/mir-121-clay-b.png) · [Outline 0.120.0](preview/mir-121-outline-a.png) · [Outline 0.121.0](preview/mir-121-outline-b.png)

The new gallery separates most clearly against the sky at 2.55 s. The foreground towers still overlap the far marina at 6.5 s. In a 480-pose sweep, the aircraft box kept 47.36 m of lateral clearance to the building and gallery envelope and 22.42 m to the inlet limit. Each crossing had six overlapping samples. Minimum vertical gaps in route order were 19.23 m, 1.84 m and 31.87 m. The second bridge has the smallest margin. These are sampled bounds along the demonstration path.

The High samples varied from 12.9 to 23.3 ms on the prior build and from 13.4 to 19.9 ms on the candidate under heavy CPU load. The middle observation meets the target. Both versions also crossed it. The change removes 21,384 triangles in the reference pose and adds two draws.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `beacon` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check121 6f49d4d217d3 0.121.0 6.5 beacon`.

![Quay setbacks and a signal gallery at 6.5 s, 0.120.0 left and 0.121.0 right](preview/mir-121.png)

<a id="v122"></a>

## 0.122.0 · Physical reveals around curved windows

**[coast · 20 s comparison video](video/mir-122.mp4?raw=1)** · 0.121.0 → 0.122.0 · Still at 9.1 s.

Tall metal jambs and projecting stone sills follow the curved marina facades. The nearest sections show physical returns as the jet passes. Double doors sit behind sheltered entrances on the quay side. Follow the edge of the nearest oval terrace. The window recess is implied by projecting physical frames around the existing glass surface. Compare metal and stone at grazing angles.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.121.0 | 6.8 | 13.2 | 6 / 2424 | 1,004,262 | 234 | 88.2% |
| 0.122.0 | 6.7 | 10.2 | 4 / 2563 | 1,030,722 | 243 | 87.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.121.0 | 1 | 6.7 | 10.1 | 1 / 2901 | 82.9% |
| 0.121.0 | 2 | 6.8 | 13.2 | 6 / 2424 | 88.2% |
| 0.121.0 | 3 | 6.8 | 13.3 | 13 / 2367 | 90.2% |
| 0.122.0 | 1 | 6.7 | 10.2 | 4 / 2563 | 87.0% |
| 0.122.0 | 2 | 6.7 | 10.1 | 5 / 2613 | 84.4% |
| 0.122.0 | 3 | 6.7 | 10.9 | 6 / 2613 | 83.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1059 frames) · Medium 10.1 ms (535 frames) · High 13.3 ms (468 frames) · Ultra 13.4 ms (399 frames). The normal-speed High runs are above. · [Earlier view of the marina at 7.7 s](preview/mir-122-side.png) Normal-speed Auto p95 was 13.4 ms with 18 late intervals in 2274. Tier counts {'high': 2274}.

The first two rows contain 21 eligible curved sections with 406 jambs and 660 sill segments before range culling. Nine podiums receive a sheltered doorway. Check the left bank at 7.7 s and 9.1 s. The door on the nearest oval block and the jambs against the sky are easiest to see at 9.1 s. The glazing remains a twenty-sided wrap. The measured sample adds nine draws across all passes. The test does not measure per-fragment overdraw.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `wraps` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check122 9ac1240c1d33 0.122.0 9.1 wraps`.

![Physical reveals around curved windows at 9.1 s, 0.121.0 left and 0.122.0 right](preview/mir-122.png)

<a id="v123"></a>

## 0.123.0 · Reflected traffic and grouped rooms

**[coast · 20 s comparison video](video/mir-123.mp4?raw=1)** · 0.122.0 → 0.123.0 · Still at 6.5 s.

Near panes include moving vehicle sides, launch hulls and tree silhouettes. Lighting and blinds group by building use and floor. Compare room lighting and reflected light separately through the business district. Watch the nearest window groups pass at a grazing angle. The short rays approximate silhouettes and cannot match every reflected pixel.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.122.0 | 6.7 | 16.5 | 94 / 2478 | 1,048,842 | 236 | 85.4% |
| 0.123.0 | 10.0 | 16.6 | 79 / 1982 | 1,048,842 | 236 | 95.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.122.0 | 1 | 6.9 | 13.2 | 16 / 2389 | 90.1% |
| 0.122.0 | 2 | 10.0 | 16.6 | 86 / 1871 | 96.3% |
| 0.122.0 | 3 | 6.7 | 16.5 | 94 / 2478 | 85.4% |
| 0.123.0 | 1 | 10.0 | 16.6 | 79 / 1982 | 95.5% |
| 0.123.0 | 2 | 10.0 | 16.6 | 80 / 1845 | 96.9% |
| 0.123.0 | 3 | 6.6 | 10.1 | 3 / 3122 | 69.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1116 frames) · Medium 10.1 ms (543 frames) · High 13.3 ms (430 frames) · Ultra 10.2 ms (545 frames). The normal-speed High runs are above. · [Window rooms](preview/mir-123-rooms.png) · [Window glints](preview/mir-123-glints.png) Normal-speed Auto p95 was 13.3 ms with 13 late intervals in 2619. Tier counts {'high': 2619}.

With the room groups fixed, disabling only the local proxies changed 25–775 pixels by more than one channel step across 34 High frames at 1280 × 720 between 5.8 and 9.1 s. The local reflections make a small contribution. The launches include the direction of travel and hull heave. The boxes omit roll.

Run `node examples/make-it-real/verify-glass.mjs build/env123b/glass.json` on a fresh comparison. For car 14 at the left business frontage, block 8, section 1, the planar reference crosses bays 9 to 5. In a 17 × 17 window about the predicted point, 23 pixels changed at 6.5 s and 99 at 7.2 s. The centre moved from (14, 388) at 7.2 s to (−28, 400) at 7.3 s. The first window at 6.3 s had no changes over one step. A projection can fall on a frame or behind other geometry. These windows count all local proxy contributions without assigning an object ID to each pixel.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `movingGlass` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check123 5d618902f5fd 0.123.0 6.5 movingGlass`.

![Reflected traffic and grouped rooms at 6.5 s, 0.122.0 left and 0.123.0 right](preview/mir-123.png)

<a id="v124"></a>

## 0.124.0 · Cloud shade and surface highlights

**[chase · 20 s comparison video](video/mir-124.mp4?raw=1)** · 0.123.0 → 0.124.0 · Still at 6 s.

Sunlit rock, shaded vegetation, glazing and snow receive a common contrast response. A shoulder on direct specular light reduces bright peaks. The port and river now vary chop across the surface. Follow the sun patch across the river and the jet. Compare reflections off the quay and the shaded edge of the snow road in the two other films. Bright-pixel counts include the sky and water as well as the subject.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.123.0 | 13.2 | 16.7 | 135 / 1629 | 2,712,936 | 206 | 90.5% |
| 0.124.0 | 13.3 | 16.7 | 111 / 1551 | 2,712,936 | 206 | 92.5% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws. In the 480 pursuit frames the largest successive change in sampled mean display luma was 2.75/255 at 7.29 s. Samples at 249/255 or higher peaked at 1.07% at 5.71 s. These screen-space probes include water and camera motion. Small local shadow jumps can escape the mean. Coast reached 3.16% at or above 249/255 at 9.08 s and a largest mean step of 2.58/255 at 7.54 s. Rally reached 0.00% at or above 249/255 at 0.00 s and a largest mean step of 3.05/255 at 11.29 s.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
[{'t': 0, 'mean': 178.55167601246117, 'hot': 0}, {'t': 0.041666666666666664, 'mean': 178.93103271028022, 'hot': 0}, {'t': 0.08333333333333333, 'mean': 178.44900934579437, 'hot': 0}, {'t': 0.125, 'mean': 177.7744953271023, 'hot': 0}, {'t': 0.16666666666666666, 'mean': 177.0383551401868, 'hot': 0}, {'t': 0.20833333333333334, 'mean': 177.37527258566953, 'hot': 0}, {'t': 0.25, 'mean': 177.6561915887847, 'hot': 0}, {'t': 0.2916666666666667, 'mean': 177.50799221183783, 'hot': 0}, {'t': 0.3333333333333333, 'mean': 177.3597616822431, 'hot': 0}, {'t': 0.375, 'mean': 176.73074766355128, 'hot': 0}, {'t': 0.4166666666666667, 'mean': 176.02643457943938, 'hot': 0}, {'t': 0.4583333333333333, 'mean': 175.12742834891043, 'hot': 0}, {'t': 0.5, 'mean': 174.60923987539, 'hot': 0}, {'t': 0.5416666666666666, 'mean': 174.14945327102822, 'hot': 0}, {'t': 0.5833333333333334, 'mean': 173.0810763239874, 'hot': 0}, {'t': 0.625, 'mean': 171.71986292834924, 'hot': 0}, {'t': 0.6666666666666666, 'mean': 170.86884890965771, 'hot': 0}, {'t': 0.7083333333333334, 'mean': 170.186037383178, 'hot': 0}, {'t': 0.75, 'mean': 170.36599065420572, 'hot': 0}, {'t': 0.7916666666666666, 'mean': 170.57620716510897, 'hot': 0}, {'t': 0.8333333333333334, 'mean': 170.5603364485979, 'hot': 0}, {'t': 0.875, 'mean': 170.50836604361297, 'hot': 0}, {'t': 0.9166666666666666, 'mean': 171.06334579439383, 'hot': 0}, {'t': 0.9583333333333334, 'mean': 171.47943769470467, 'hot': 0}, {'t': 1, 'mean': 171.50815732087327, 'hot': 0}, {'t': 1.0416666666666667, 'mean': 172.02671028037363, 'hot': 0}, {'t': 1.0833333333333333, 'mean': 172.53545482866087, 'hot': 0}, {'t': 1.125, 'mean': 174.04441900311525, 'hot': 0}, {'t': 1.1666666666666667, 'mean': 174.39699376947, 'hot': 0}, {'t': 1.2083333333333333, 'mean': 174.91293925233614, 'hot': 0}, {'t': 1.25, 'mean': 174.47629750778808, 'hot': 0}, {'t': 1.2916666666666667, 'mean': 173.01744548286607, 'hot': 0}, {'t': 1.3333333333333333, 'mean': 172.61681775700964, 'hot': 0}, {'t': 1.375, 'mean': 172.0362943925232, 'hot': 0}, {'t': 1.4166666666666667, 'mean': 171.5337725856694, 'hot': 0}, {'t': 1.4583333333333333, 'mean': 171.7913800623054, 'hot': 0}, {'t': 1.5, 'mean': 172.7615062305291, 'hot': 0}, {'t': 1.5416666666666667, 'mean': 173.61214485981282, 'hot': 0}, {'t': 1.5833333333333333, 'mean': 173.71082866043625, 'hot': 0}, {'t': 1.625, 'mean': 172.99529906542082, 'hot': 0}, {'t': 1.6666666666666667, 'mean': 172.4497601246111, 'hot': 0}, {'t': 1.7083333333333333, 'mean': 171.7982180685358, 'hot': 0}, {'t': 1.75, 'mean': 171.97495327102857, 'hot': 0}, {'t': 1.7916666666666667, 'mean': 171.69907320872278, 'hot': 0}, {'t': 1.8333333333333333, 'mean': 171.8726012461068, 'hot': 0}, {'t': 1.875, 'mean': 171.33990965732147, 'hot': 0}, {'t': 1.9166666666666667, 'mean': 171.15602492211892, 'hot': 0}, {'t': 1.9583333333333333, 'mean': 170.34470249221224, 'hot': 0}, {'t': 2, 'mean': 170.04087383177622, 'hot': 0}, {'t': 2.0416666666666665, 'mean': 169.91754984423721, 'hot': 0}, {'t': 2.0833333333333335, 'mean': 170.20746261682334, 'hot': 0}, {'t': 2.125, 'mean': 171.3210529595022, 'hot': 0}, {'t': 2.1666666666666665, 'mean': 171.89828971962638, 'hot': 0}, {'t': 2.2083333333333335, 'mean': 171.786412772586, 'hot': 0}, {'t': 2.25, 'mean': 171.44211526479702, 'hot': 0}, {'t': 2.2916666666666665, 'mean': 170.69185514018665, 'hot': 0}, {'t': 2.3333333333333335, 'mean': 171.70432087227442, 'hot': 0}, {'t': 2.375, 'mean': 171.56334267912695, 'hot': 0}, {'t': 2.4166666666666665, 'mean': 170.79460124610543, 'hot': 0}, {'t': 2.4583333333333335, 'mean': 170.33245638629268, 'hot': 0}, {'t': 2.5, 'mean': 170.42509034267832, 'hot': 0}, {'t': 2.5416666666666665, 'mean': 169.28133800623067, 'hot': 0}, {'t': 2.5833333333333335, 'mean': 169.5261931464181, 'hot': 0}, {'t': 2.625, 'mean': 168.36692523364474, 'hot': 0}, {'t': 2.6666666666666665, 'mean': 168.47526168224377, 'hot': 0}, {'t': 2.7083333333333335, 'mean': 169.48162305296012, 'hot': 0}, {'t': 2.75, 'mean': 169.08169314641776, 'hot': 0}, {'t': 2.7916666666666665, 'mean': 169.65549376947047, 'hot': 0}, {'t': 2.8333333333333335, 'mean': 171.0746028037383, 'hot': 0}, {'t': 2.875, 'mean': 171.82033021806865, 'hot': 0}, {'t': 2.9166666666666665, 'mean': 173.01791277258533, 'hot': 0}, {'t': 2.9583333333333335, 'mean': 171.8355591900309, 'hot': 0}, {'t': 3, 'mean': 173.00281308411186, 'hot': 0}, {'t': 3.0416666666666665, 'mean': 175.96221651090346, 'hot': 0}, {'t': 3.0833333333333335, 'mean': 177.3696199376944, 'hot': 0}, {'t': 3.125, 'mean': 178.2790280373828, 'hot': 0}, {'t': 3.1666666666666665, 'mean': 178.5458629283486, 'hot': 0}, {'t': 3.2083333333333335, 'mean': 177.0189704049834, 'hot': 0}, {'t': 3.25, 'mean': 177.30462305295922, 'hot': 0}, {'t': 3.2916666666666665, 'mean': 177.4006884735198, 'hot': 0}, {'t': 3.3333333333333335, 'mean': 176.48267133956372, 'hot': 0}, {'t': 3.375, 'mean': 175.50145015576257, 'hot': 0}, {'t': 3.4166666666666665, 'mean': 174.81746728971896, 'hot': 0}, {'t': 3.4583333333333335, 'mean': 173.77114953271004, 'hot': 0}, {'t': 3.5, 'mean': 174.25042990654143, 'hot': 0}, {'t': 3.5416666666666665, 'mean': 176.0235669781929, 'hot': 0}, {'t': 3.5833333333333335, 'mean': 174.42621962616792, 'hot': 0}, {'t': 3.625, 'mean': 175.0953193146413, 'hot': 0}, {'t': 3.6666666666666665, 'mean': 175.83464641744558, 'hot': 0}, {'t': 3.7083333333333335, 'mean': 175.6501853582548, 'hot': 0}, {'t': 3.75, 'mean': 174.1622461059184, 'hot': 0}, {'t': 3.7916666666666665, 'mean': 172.89053894080965, 'hot': 0}, {'t': 3.8333333333333335, 'mean': 172.3738177570086, 'hot': 0}, {'t': 3.875, 'mean': 171.10277102803812, 'hot': 0}, {'t': 3.9166666666666665, 'mean': 170.83114330218032, 'hot': 0}, {'t': 3.9583333333333335, 'mean': 171.33490809968848, 'hot': 0}, {'t': 4, 'mean': 169.92764485981346, 'hot': 0}, {'t': 4.041666666666667, 'mean': 170.75426791277295, 'hot': 0}, {'t': 4.083333333333333, 'mean': 171.8399283489099, 'hot': 0}, {'t': 4.125, 'mean': 172.0823271028038, 'hot': 0}, {'t': 4.166666666666667, 'mean': 171.9200420560746, 'hot': 0}, {'t': 4.208333333333333, 'mean': 172.694490654206, 'hot': 0}, {'t': 4.25, 'mean': 172.03944859813146, 'hot': 0}, {'t': 4.291666666666667, 'mean': 172.63895638629282, 'hot': 0}, {'t': 4.333333333333333, 'mean': 171.94281464174426, 'hot': 0}, {'t': 4.375, 'mean': 171.37892056074773, 'hot': 0}, {'t': 4.416666666666667, 'mean': 170.56150311526386, 'hot': 0}, {'t': 4.458333333333333, 'mean': 168.860339563863, 'hot': 0}, {'t': 4.5, 'mean': 168.81102959501553, 'hot': 0}, {'t': 4.541666666666667, 'mean': 169.6534034267907, 'hot': 0}, {'t': 4.583333333333333, 'mean': 170.9301853582561, 'hot': 0}, {'t': 4.625, 'mean': 170.283590342679, 'hot': 0}, {'t': 4.666666666666667, 'mean': 169.02410280373863, 'hot': 0}, {'t': 4.708333333333333, 'mean': 169.11360591900288, 'hot': 0}, {'t': 4.75, 'mean': 168.75053426791288, 'hot': 0}, {'t': 4.791666666666667, 'mean': 168.2384065420563, 'hot': 0}, {'t': 4.833333333333333, 'mean': 167.66267912772636, 'hot': 0}, {'t': 4.875, 'mean': 166.42104517133944, 'hot': 0}, {'t': 4.916666666666667, 'mean': 166.1193208722741, 'hot': 0}, {'t': 4.958333333333333, 'mean': 165.21646105919027, 'hot': 0}, {'t': 5, 'mean': 165.48839875389422, 'hot': 0}, {'t': 5.041666666666667, 'mean': 165.85465887850518, 'hot': 0}, {'t': 5.083333333333333, 'mean': 166.34912772585693, 'hot': 0}, {'t': 5.125, 'mean': 166.17229906542096, 'hot': 0}, {'t': 5.166666666666667, 'mean': 166.6489080996889, 'hot': 0}, {'t': 5.208333333333333, 'mean': 166.45604517133987, 'hot': 0}, {'t': 5.25, 'mean': 166.58307943925269, 'hot': 0}, {'t': 5.291666666666667, 'mean': 166.68427881619982, 'hot': 0}, {'t': 5.333333333333333, 'mean': 166.50981464174487, 'hot': 0}, {'t': 5.375, 'mean': 166.2357647975071, 'hot': 0}, {'t': 5.416666666666667, 'mean': 165.4001199376943, 'hot': 0}, {'t': 5.458333333333333, 'mean': 165.8986355140188, 'hot': 0}, {'t': 5.5, 'mean': 165.57097507788208, 'hot': 0}, {'t': 5.541666666666667, 'mean': 165.03111682242965, 'hot': 0}, {'t': 5.583333333333333, 'mean': 164.76431464174507, 'hot': 0}, {'t': 5.625, 'mean': 165.83499844236752, 'hot': 0}, {'t': 5.666666666666667, 'mean': 166.63904049844294, 'hot': 0}, {'t': 5.708333333333333, 'mean': 168.93933333333297, 'hot': 0}, {'t': 5.75, 'mean': 169.83135046729024, 'hot': 0}, {'t': 5.791666666666667, 'mean': 169.2485996884735, 'hot': 0}, {'t': 5.833333333333333, 'mean': 168.51370404984402, 'hot': 0}, {'t': 5.875, 'mean': 167.4405046728969, 'hot': 0}, {'t': 5.916666666666667, 'mean': 167.39985981308445, 'hot': 0}, {'t': 5.958333333333333, 'mean': 166.20491433021814, 'hot': 0}, {'t': 6, 'mean': 166.66203115264815, 'hot': 0}, {'t': 6.041666666666667, 'mean': 166.81514953271028, 'hot': 0}, {'t': 6.083333333333333, 'mean': 166.76605763239908, 'hot': 0}, {'t': 6.125, 'mean': 166.45686760124622, 'hot': 0}, {'t': 6.166666666666667, 'mean': 165.650294392523, 'hot': 0}, {'t': 6.208333333333333, 'mean': 165.1371510903426, 'hot': 0}, {'t': 6.25, 'mean': 166.2162336448593, 'hot': 0}, {'t': 6.291666666666667, 'mean': 165.45585825545194, 'hot': 0}, {'t': 6.333333333333333, 'mean': 165.46188161993828, 'hot': 0}, {'t': 6.375, 'mean': 165.078644859813, 'hot': 0}, {'t': 6.416666666666667, 'mean': 166.02234735202498, 'hot': 0}, {'t': 6.458333333333333, 'mean': 167.06103738317694, 'hot': 0}, {'t': 6.5, 'mean': 167.44684267912808, 'hot': 0}, {'t': 6.541666666666667, 'mean': 166.69402803738245, 'hot': 0}, {'t': 6.583333333333333, 'mean': 166.87963084112207, 'hot': 0}, {'t': 6.625, 'mean': 167.8015373831777, 'hot': 0}, {'t': 6.666666666666667, 'mean': 168.3488286604362, 'hot': 0}, {'t': 6.708333333333333, 'mean': 168.47246105919046, 'hot': 0}, {'t': 6.75, 'mean': 168.7062975077887, 'hot': 0}, {'t': 6.791666666666667, 'mean': 167.7296105919003, 'hot': 0}, {'t': 6.833333333333333, 'mean': 167.4954252336454, 'hot': 0}, {'t': 6.875, 'mean': 168.61338473520294, 'hot': 0}, {'t': 6.916666666666667, 'mean': 169.5169361370717, 'hot': 0}, {'t': 6.958333333333333, 'mean': 167.16124143302198, 'hot': 0}, {'t': 7, 'mean': 166.68211526479783, 'hot': 0}, {'t': 7.041666666666667, 'mean': 166.75884112149546, 'hot': 0}, {'t': 7.083333333333333, 'mean': 167.25354517133968, 'hot': 0}, {'t': 7.125, 'mean': 168.6011105919003, 'hot': 0}, {'t': 7.166666666666667, 'mean': 169.8805373831774, 'hot': 0}, {'t': 7.208333333333333, 'mean': 170.37321495327137, 'hot': 0}, {'t': 7.25, 'mean': 170.15031464174493, 'hot': 0}, {'t': 7.291666666666667, 'mean': 171.32824143302207, 'hot': 0}, {'t': 7.333333333333333, 'mean': 170.72695950155807, 'hot': 0}, {'t': 7.375, 'mean': 171.43387538940806, 'hot': 0}, {'t': 7.416666666666667, 'mean': 172.3184236760126, 'hot': 0}, {'t': 7.458333333333333, 'mean': 172.5736915887855, 'hot': 0}, {'t': 7.5, 'mean': 171.73357009345804, 'hot': 0}, {'t': 7.541666666666667, 'mean': 171.21270249221232, 'hot': 0}, {'t': 7.583333333333333, 'mean': 170.5750249221182, 'hot': 0}, {'t': 7.625, 'mean': 170.07751557632395, 'hot': 0}, {'t': 7.666666666666667, 'mean': 169.75918068535842, 'hot': 0}, {'t': 7.708333333333333, 'mean': 169.42014018691577, 'hot': 0}, {'t': 7.75, 'mean': 170.24043302180675, 'hot': 0}, {'t': 7.791666666666667, 'mean': 170.94219626168194, 'hot': 0}, {'t': 7.833333333333333, 'mean': 170.92638161993756, 'hot': 0}, {'t': 7.875, 'mean': 170.8764859813082, 'hot': 0}, {'t': 7.916666666666667, 'mean': 171.55772741432978, 'hot': 0}, {'t': 7.958333333333333, 'mean': 170.85470872274183, 'hot': 0}, {'t': 8, 'mean': 170.00026947040485, 'hot': 0}, {'t': 8.041666666666666, 'mean': 169.9791401869159, 'hot': 0}, {'t': 8.083333333333334, 'mean': 169.38710280373846, 'hot': 0}, {'t': 8.125, 'mean': 168.3512866043607, 'hot': 0}, {'t': 8.166666666666666, 'mean': 168.455230529595, 'hot': 0}, {'t': 8.208333333333334, 'mean': 168.43556230529634, 'hot': 0}, {'t': 8.25, 'mean': 168.31514485981305, 'hot': 0}, {'t': 8.291666666666666, 'mean': 168.59576635514082, 'hot': 0}, {'t': 8.333333333333334, 'mean': 169.45759813084126, 'hot': 0}, {'t': 8.375, 'mean': 168.9337445482869, 'hot': 0}, {'t': 8.416666666666666, 'mean': 168.8025311526483, 'hot': 0}, {'t': 8.458333333333334, 'mean': 168.17300155763274, 'hot': 0}, {'t': 8.5, 'mean': 168.75029283489195, 'hot': 0}, {'t': 8.541666666666666, 'mean': 169.48301869158874, 'hot': 0}, {'t': 8.583333333333334, 'mean': 169.87771806853607, 'hot': 0}, {'t': 8.625, 'mean': 171.07616822429944, 'hot': 0}, {'t': 8.666666666666666, 'mean': 170.98546728972045, 'hot': 0}, {'t': 8.708333333333334, 'mean': 169.1179034267919, 'hot': 0}, {'t': 8.75, 'mean': 169.47519626168318, 'hot': 0}, {'t': 8.791666666666666, 'mean': 169.528496884736, 'hot': 0}, {'t': 8.833333333333334, 'mean': 168.27445171339647, 'hot': 0}, {'t': 8.875, 'mean': 165.6717242990659, 'hot': 0}, {'t': 8.916666666666666, 'mean': 165.84230996884781, 'hot': 0}, {'t': 8.958333333333334, 'mean': 164.4489174454831, 'hot': 0}, {'t': 9, 'mean': 163.7282834890978, 'hot': 0}, {'t': 9.041666666666666, 'mean': 162.97432242990666, 'hot': 0}, {'t': 9.083333333333334, 'mean': 163.67185825545235, 'hot': 0}, {'t': 9.125, 'mean': 165.86470560747767, 'hot': 0}, {'t': 9.166666666666666, 'mean': 165.18501557632504, 'hot': 0}, {'t': 9.208333333333334, 'mean': 163.85419781931554, 'hot': 0}, {'t': 9.25, 'mean': 164.5260482866055, 'hot': 0}, {'t': 9.291666666666666, 'mean': 165.659014018692, 'hot': 0}, {'t': 9.333333333333334, 'mean': 165.6860389408104, 'hot': 0}, {'t': 9.375, 'mean': 165.5983193146419, 'hot': 0}, {'t': 9.416666666666666, 'mean': 166.15299688473576, 'hot': 0}, {'t': 9.458333333333334, 'mean': 167.53156697819378, 'hot': 0}, {'t': 9.5, 'mean': 168.01516510903429, 'hot': 0}, {'t': 9.541666666666666, 'mean': 167.52692990654236, 'hot': 0}, {'t': 9.583333333333334, 'mean': 168.04983021806953, 'hot': 0}, {'t': 9.625, 'mean': 168.49123052959476, 'hot': 0}, {'t': 9.666666666666666, 'mean': 168.82843146417537, 'hot': 0}, {'t': 9.708333333333334, 'mean': 168.31350155763258, 'hot': 0}, {'t': 9.75, 'mean': 167.58746573208742, 'hot': 0}, {'t': 9.791666666666666, 'mean': 166.94497196261764, 'hot': 0}, {'t': 9.833333333333334, 'mean': 166.10765109034324, 'hot': 0}, {'t': 9.875, 'mean': 164.6880576323998, 'hot': 0}, {'t': 9.916666666666666, 'mean': 164.51195015576332, 'hot': 0}, {'t': 9.958333333333334, 'mean': 164.43698753894148, 'hot': 0}, {'t': 10, 'mean': 164.35429439252385, 'hot': 0}, {'t': 10.041666666666666, 'mean': 164.37440186915956, 'hot': 0}, {'t': 10.083333333333334, 'mean': 164.2938940809983, 'hot': 0}, {'t': 10.125, 'mean': 164.14530218068592, 'hot': 0}, {'t': 10.166666666666666, 'mean': 163.62198442367657, 'hot': 0}, {'t': 10.208333333333334, 'mean': 161.81625856697886, 'hot': 0}, {'t': 10.25, 'mean': 160.76072274143425, 'hot': 0}, {'t': 10.291666666666666, 'mean': 161.56473364486027, 'hot': 0}, {'t': 10.333333333333334, 'mean': 162.30211059190086, 'hot': 0}, {'t': 10.375, 'mean': 162.6870794392529, 'hot': 0}, {'t': 10.416666666666666, 'mean': 162.63254672897196, 'hot': 0}, {'t': 10.458333333333334, 'mean': 163.32899065420614, 'hot': 0}, {'t': 10.5, 'mean': 163.61747819314664, 'hot': 0}, {'t': 10.541666666666666, 'mean': 163.69840186915957, 'hot': 0}, {'t': 10.583333333333334, 'mean': 163.72602647975106, 'hot': 0}, {'t': 10.625, 'mean': 163.55759813084185, 'hot': 0}, {'t': 10.666666666666666, 'mean': 163.1777554517143, 'hot': 0}, {'t': 10.708333333333334, 'mean': 164.32768847352068, 'hot': 0}, {'t': 10.75, 'mean': 164.2402928348922, 'hot': 0}, {'t': 10.791666666666666, 'mean': 163.7122585669789, 'hot': 0}, {'t': 10.833333333333334, 'mean': 162.53565576324002, 'hot': 0}, {'t': 10.875, 'mean': 162.51034579439258, 'hot': 0}, {'t': 10.916666666666666, 'mean': 161.95527881619967, 'hot': 0}, {'t': 10.958333333333334, 'mean': 160.92676635514061, 'hot': 0}, {'t': 11, 'mean': 160.81746417445527, 'hot': 0}, {'t': 11.041666666666666, 'mean': 162.16690031152703, 'hot': 0}, {'t': 11.083333333333334, 'mean': 161.39804672897247, 'hot': 0}, {'t': 11.125, 'mean': 160.05689408099707, 'hot': 0}, {'t': 11.166666666666666, 'mean': 160.5396479750787, 'hot': 0}, {'t': 11.208333333333334, 'mean': 160.11846261682317, 'hot': 0}, {'t': 11.25, 'mean': 159.73135825545225, 'hot': 0}, {'t': 11.291666666666666, 'mean': 162.78300778816168, 'hot': 0}, {'t': 11.333333333333334, 'mean': 163.0057118380063, 'hot': 0}, {'t': 11.375, 'mean': 161.78676012461096, 'hot': 0}, {'t': 11.416666666666666, 'mean': 162.1194704049852, 'hot': 0}, {'t': 11.458333333333334, 'mean': 161.14360280373901, 'hot': 0}, {'t': 11.5, 'mean': 160.842277258567, 'hot': 0}, {'t': 11.541666666666666, 'mean': 159.28598598130895, 'hot': 0}, {'t': 11.583333333333334, 'mean': 158.69870249221256, 'hot': 0}, {'t': 11.625, 'mean': 157.81338473520321, 'hot': 0}, {'t': 11.666666666666666, 'mean': 158.85523987538974, 'hot': 0}, {'t': 11.708333333333334, 'mean': 159.82621339563937, 'hot': 0}, {'t': 11.75, 'mean': 160.76953582554637, 'hot': 0}, {'t': 11.791666666666666, 'mean': 160.74367601246178, 'hot': 0}, {'t': 11.833333333333334, 'mean': 161.8379641744551, 'hot': 0}, {'t': 11.875, 'mean': 162.53788785046788, 'hot': 0}, {'t': 11.916666666666666, 'mean': 163.3873224299068, 'hot': 0}, {'t': 11.958333333333334, 'mean': 164.37910591900405, 'hot': 0}, {'t': 12, 'mean': 164.85762616822538, 'hot': 0}, {'t': 12.041666666666666, 'mean': 166.9935124610603, 'hot': 0}, {'t': 12.083333333333334, 'mean': 168.5764626168227, 'hot': 0}, {'t': 12.125, 'mean': 169.93970560747763, 'hot': 0}, {'t': 12.166666666666666, 'mean': 170.1664657320882, 'hot': 0}, {'t': 12.208333333333334, 'mean': 170.8981619937702, 'hot': 0}, {'t': 12.25, 'mean': 170.11577102803844, 'hot': 0}, {'t': 12.291666666666666, 'mean': 169.09697352024992, 'hot': 0}, {'t': 12.333333333333334, 'mean': 168.54006230529666, 'hot': 0}, {'t': 12.375, 'mean': 169.56359190031253, 'hot': 0}, {'t': 12.416666666666666, 'mean': 169.7845233644863, 'hot': 0}, {'t': 12.458333333333334, 'mean': 169.966485981308, 'hot': 0}, {'t': 12.5, 'mean': 170.8907289719632, 'hot': 0}, {'t': 12.541666666666666, 'mean': 171.77963084112176, 'hot': 0}, {'t': 12.583333333333334, 'mean': 171.9523847352027, 'hot': 0}, {'t': 12.625, 'mean': 171.4018473520257, 'hot': 0}, {'t': 12.666666666666666, 'mean': 169.67371806853635, 'hot': 0}, {'t': 12.708333333333334, 'mean': 169.10675389408144, 'hot': 0}, {'t': 12.75, 'mean': 170.34485825545195, 'hot': 0}, {'t': 12.791666666666666, 'mean': 170.7081651090346, 'hot': 0}, {'t': 12.833333333333334, 'mean': 172.7077897196265, 'hot': 0}, {'t': 12.875, 'mean': 172.4728878504678, 'hot': 0}, {'t': 12.916666666666666, 'mean': 171.5825763239886, 'hot': 0}, {'t': 12.958333333333334, 'mean': 170.66979595015692, 'hot': 0}, {'t': 13, 'mean': 169.86129439252423, 'hot': 0}, {'t': 13.041666666666666, 'mean': 170.52542679127794, 'hot': 0}, {'t': 13.083333333333334, 'mean': 170.9425311526485, 'hot': 0}, {'t': 13.125, 'mean': 169.60853426791357, 'hot': 0}, {'t': 13.166666666666666, 'mean': 168.9421666666672, 'hot': 0}, {'t': 13.208333333333334, 'mean': 169.3705747663565, 'hot': 0}, {'t': 13.25, 'mean': 169.32547507788254, 'hot': 0}, {'t': 13.291666666666666, 'mean': 169.10607165109147, 'hot': 0}, {'t': 13.333333333333334, 'mean': 168.86957632398818, 'hot': 0}, {'t': 13.375, 'mean': 169.59647352024967, 'hot': 0}, {'t': 13.416666666666666, 'mean': 170.2027320872279, 'hot': 0}, {'t': 13.458333333333334, 'mean': 170.47891900311535, 'hot': 0}, {'t': 13.5, 'mean': 171.275257009346, 'hot': 0}, {'t': 13.541666666666666, 'mean': 171.8621292834895, 'hot': 0}, {'t': 13.583333333333334, 'mean': 172.6522570093464, 'hot': 0}, {'t': 13.625, 'mean': 173.64401401869196, 'hot': 0}, {'t': 13.666666666666666, 'mean': 174.13534735202617, 'hot': 0}, {'t': 13.708333333333334, 'mean': 175.27717912772684, 'hot': 0}, {'t': 13.75, 'mean': 175.62959657320985, 'hot': 0}, {'t': 13.791666666666666, 'mean': 175.55723364486036, 'hot': 0}, {'t': 13.833333333333334, 'mean': 175.62272429906548, 'hot': 0}, {'t': 13.875, 'mean': 174.60026635514015, 'hot': 0}, {'t': 13.916666666666666, 'mean': 174.81352336448592, 'hot': 0}, {'t': 13.958333333333334, 'mean': 174.9666323987539, 'hot': 0}, {'t': 14, 'mean': 174.03315576324033, 'hot': 0}, {'t': 14.041666666666666, 'mean': 173.02205763239837, 'hot': 0}, {'t': 14.083333333333334, 'mean': 173.84374766355236, 'hot': 0}, {'t': 14.125, 'mean': 174.3739797507787, 'hot': 0}, {'t': 14.166666666666666, 'mean': 174.33076012461026, 'hot': 0}, {'t': 14.208333333333334, 'mean': 173.66307476635575, 'hot': 0}, {'t': 14.25, 'mean': 172.7626604361378, 'hot': 0}, {'t': 14.291666666666666, 'mean': 171.74866666666688, 'hot': 0}, {'t': 14.333333333333334, 'mean': 173.13237071651105, 'hot': 0}, {'t': 14.375, 'mean': 173.34653894081075, 'hot': 0}, {'t': 14.416666666666666, 'mean': 172.64571183800655, 'hot': 0}, {'t': 14.458333333333334, 'mean': 171.79544236760185, 'hot': 0}, {'t': 14.5, 'mean': 171.1164361370724, 'hot': 0}, {'t': 14.541666666666666, 'mean': 171.68467445482938, 'hot': 0}, {'t': 14.583333333333334, 'mean': 171.96361838006266, 'hot': 0}, {'t': 14.625, 'mean': 172.7576479750775, 'hot': 0}, {'t': 14.666666666666666, 'mean': 172.260250778816, 'hot': 0}, {'t': 14.708333333333334, 'mean': 171.90591588785045, 'hot': 0}, {'t': 14.75, 'mean': 171.81992367601202, 'hot': 0}, {'t': 14.791666666666666, 'mean': 172.45547975077892, 'hot': 0}, {'t': 14.833333333333334, 'mean': 172.7049236760121, 'hot': 0}, {'t': 14.875, 'mean': 173.59373676012459, 'hot': 0}, {'t': 14.916666666666666, 'mean': 174.160672897196, 'hot': 0}, {'t': 14.958333333333334, 'mean': 174.6057647975075, 'hot': 0}, {'t': 15, 'mean': 174.88291744548292, 'hot': 0}, {'t': 15.041666666666666, 'mean': 175.26493769470403, 'hot': 0}, {'t': 15.083333333333334, 'mean': 174.991154205607, 'hot': 0}, {'t': 15.125, 'mean': 175.00644704049816, 'hot': 0}, {'t': 15.166666666666666, 'mean': 174.9279844236759, 'hot': 0}, {'t': 15.208333333333334, 'mean': 174.39005919003117, 'hot': 0}, {'t': 15.25, 'mean': 174.12720404984393, 'hot': 0}, {'t': 15.291666666666666, 'mean': 173.58156386292882, 'hot': 0}, {'t': 15.333333333333334, 'mean': 173.20034890965744, 'hot': 0}, {'t': 15.375, 'mean': 172.5971323987541, 'hot': 0}, {'t': 15.416666666666666, 'mean': 171.41376168224377, 'hot': 0}, {'t': 15.458333333333334, 'mean': 170.76347040498507, 'hot': 0}, {'t': 15.5, 'mean': 170.4594688473523, 'hot': 0}, {'t': 15.541666666666666, 'mean': 169.17753115264878, 'hot': 0}, {'t': 15.583333333333334, 'mean': 168.46567445482927, 'hot': 0}, {'t': 15.625, 'mean': 168.7101183800635, 'hot': 0}, {'t': 15.666666666666666, 'mean': 168.565718068537, 'hot': 0}, {'t': 15.708333333333334, 'mean': 168.5711635514032, 'hot': 0}, {'t': 15.75, 'mean': 168.56598909657396, 'hot': 0}, {'t': 15.791666666666666, 'mean': 168.9252679127736, 'hot': 0}, {'t': 15.833333333333334, 'mean': 170.53144236760102, 'hot': 0}, {'t': 15.875, 'mean': 171.125133956386, 'hot': 0}, {'t': 15.916666666666666, 'mean': 171.3251495327108, 'hot': 0}, {'t': 15.958333333333334, 'mean': 170.7863535825539, 'hot': 0}, {'t': 16, 'mean': 170.3826479750781, 'hot': 0}, {'t': 16.041666666666668, 'mean': 170.6779267912775, 'hot': 0}, {'t': 16.083333333333332, 'mean': 170.80033956386316, 'hot': 0}, {'t': 16.125, 'mean': 170.19312305296023, 'hot': 0}, {'t': 16.166666666666668, 'mean': 169.6148909657322, 'hot': 0}, {'t': 16.208333333333332, 'mean': 169.30450155763316, 'hot': 0}, {'t': 16.25, 'mean': 168.4189766355138, 'hot': 0}, {'t': 16.291666666666668, 'mean': 168.84354517133926, 'hot': 0}, {'t': 16.333333333333332, 'mean': 169.21284579439273, 'hot': 0}, {'t': 16.375, 'mean': 168.177744548287, 'hot': 0}, {'t': 16.416666666666668, 'mean': 167.6022741433025, 'hot': 0}, {'t': 16.458333333333332, 'mean': 167.18351401869182, 'hot': 0}, {'t': 16.5, 'mean': 167.92956074766374, 'hot': 0}, {'t': 16.541666666666668, 'mean': 167.96035358255438, 'hot': 0}, {'t': 16.583333333333332, 'mean': 167.91097352024937, 'hot': 0}, {'t': 16.625, 'mean': 167.90667757009373, 'hot': 0}, {'t': 16.666666666666668, 'mean': 167.93609034267863, 'hot': 0}, {'t': 16.708333333333332, 'mean': 167.34016978193145, 'hot': 0}, {'t': 16.75, 'mean': 167.65141277258567, 'hot': 0}, {'t': 16.791666666666668, 'mean': 167.4803489096569, 'hot': 0}, {'t': 16.833333333333332, 'mean': 168.47260280373865, 'hot': 0}, {'t': 16.875, 'mean': 169.35034112149546, 'hot': 0}, {'t': 16.916666666666668, 'mean': 169.68340654205628, 'hot': 0}, {'t': 16.958333333333332, 'mean': 169.80546105918975, 'hot': 0}, {'t': 17, 'mean': 169.63949221183736, 'hot': 0}, {'t': 17.041666666666668, 'mean': 169.6513629283485, 'hot': 0}, {'t': 17.083333333333332, 'mean': 169.11437071651073, 'hot': 0}, {'t': 17.125, 'mean': 167.1366121495326, 'hot': 0}, {'t': 17.166666666666668, 'mean': 165.9206230529597, 'hot': 0}, {'t': 17.208333333333332, 'mean': 164.47265109034268, 'hot': 0}, {'t': 17.25, 'mean': 163.7374781931464, 'hot': 0}, {'t': 17.291666666666668, 'mean': 164.10950934579446, 'hot': 0}, {'t': 17.333333333333332, 'mean': 163.89834423675964, 'hot': 0}, {'t': 17.375, 'mean': 164.98497975077862, 'hot': 0}, {'t': 17.416666666666668, 'mean': 166.27248753894105, 'hot': 0}, {'t': 17.458333333333332, 'mean': 167.04022741433022, 'hot': 0}, {'t': 17.5, 'mean': 167.27620249221184, 'hot': 0}, {'t': 17.541666666666668, 'mean': 167.96322897196308, 'hot': 0}, {'t': 17.583333333333332, 'mean': 166.9344205607477, 'hot': 0}, {'t': 17.625, 'mean': 167.24306542056127, 'hot': 0}, {'t': 17.666666666666668, 'mean': 167.03328971962654, 'hot': 0}, {'t': 17.708333333333332, 'mean': 166.52159190031216, 'hot': 0}, {'t': 17.75, 'mean': 166.75343457943922, 'hot': 0}, {'t': 17.791666666666668, 'mean': 166.60961214953264, 'hot': 0}, {'t': 17.833333333333332, 'mean': 166.3000186915891, 'hot': 0}, {'t': 17.875, 'mean': 166.49745171339538, 'hot': 0}, {'t': 17.916666666666668, 'mean': 167.38607943925217, 'hot': 0}, {'t': 17.958333333333332, 'mean': 166.94489563862953, 'hot': 0}, {'t': 18, 'mean': 166.84517601246165, 'hot': 0}, {'t': 18.041666666666668, 'mean': 167.41208255451716, 'hot': 0}, {'t': 18.083333333333332, 'mean': 167.66459657320897, 'hot': 0}, {'t': 18.125, 'mean': 169.38392056074773, 'hot': 0}, {'t': 18.166666666666668, 'mean': 169.93072118380047, 'hot': 0}, {'t': 18.208333333333332, 'mean': 170.56119314641688, 'hot': 0}, {'t': 18.25, 'mean': 170.12425545171345, 'hot': 0}, {'t': 18.291666666666668, 'mean': 169.4961386292837, 'hot': 0}, {'t': 18.333333333333332, 'mean': 168.18816043613714, 'hot': 0}, {'t': 18.375, 'mean': 166.99093925233674, 'hot': 0}, {'t': 18.416666666666668, 'mean': 168.31004984423717, 'hot': 0}, {'t': 18.458333333333332, 'mean': 170.04133956386303, 'hot': 0}, {'t': 18.5, 'mean': 170.92112616822453, 'hot': 0}, {'t': 18.541666666666668, 'mean': 170.49780685358272, 'hot': 0}, {'t': 18.583333333333332, 'mean': 169.23489096573184, 'hot': 0}, {'t': 18.625, 'mean': 169.51484890965827, 'hot': 0}, {'t': 18.666666666666668, 'mean': 169.45604828660473, 'hot': 0}, {'t': 18.708333333333332, 'mean': 169.17781308411247, 'hot': 0}, {'t': 18.75, 'mean': 167.85872741433104, 'hot': 0}, {'t': 18.791666666666668, 'mean': 167.85131152648034, 'hot': 0}, {'t': 18.833333333333332, 'mean': 168.12116978193222, 'hot': 0}, {'t': 18.875, 'mean': 167.7546152647976, 'hot': 0}, {'t': 18.916666666666668, 'mean': 168.92819470404987, 'hot': 0}, {'t': 18.958333333333332, 'mean': 168.8326043613711, 'hot': 0}, {'t': 19, 'mean': 168.81755763239957, 'hot': 0}, {'t': 19.041666666666668, 'mean': 169.09054361370792, 'hot': 0}, {'t': 19.083333333333332, 'mean': 169.51962616822524, 'hot': 0}, {'t': 19.125, 'mean': 168.59142367601274, 'hot': 0}, {'t': 19.166666666666668, 'mean': 168.49257165109094, 'hot': 0}, {'t': 19.208333333333332, 'mean': 168.20548130841132, 'hot': 0}, {'t': 19.25, 'mean': 168.0799704049843, 'hot': 0}, {'t': 19.291666666666668, 'mean': 167.35300623053004, 'hot': 0}, {'t': 19.333333333333332, 'mean': 165.22724454828682, 'hot': 0}, {'t': 19.375, 'mean': 165.40332866043684, 'hot': 0}, {'t': 19.416666666666668, 'mean': 165.4353707165114, 'hot': 0}, {'t': 19.458333333333332, 'mean': 165.17669470405022, 'hot': 0}, {'t': 19.5, 'mean': 164.47167133956398, 'hot': 0}, {'t': 19.541666666666668, 'mean': 164.07119470405047, 'hot': 0}, {'t': 19.583333333333332, 'mean': 164.74153271028095, 'hot': 0}, {'t': 19.625, 'mean': 164.97157009345818, 'hot': 0}, {'t': 19.666666666666668, 'mean': 165.17615420560813, 'hot': 0}, {'t': 19.708333333333332, 'mean': 165.3412834890971, 'hot': 0}, {'t': 19.75, 'mean': 165.64037850467278, 'hot': 0}, {'t': 19.791666666666668, 'mean': 165.78814485981337, 'hot': 0}, {'t': 19.833333333333332, 'mean': 165.6412663551407, 'hot': 0}, {'t': 19.875, 'mean': 165.82249688473527, 'hot': 0}, {'t': 19.916666666666668, 'mean': 166.17760124610584, 'hot': 0}, {'t': 19.958333333333332, 'mean': 166.42544236760105, 'hot': 0}]

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (539 frames) · Medium 13.4 ms (425 frames) · High 20.0 ms (255 frames) · Ultra 23.1 ms (249 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 127 late intervals in 1563. Tier counts {'high': 1563}.

[Coast additional 480-frame comparison](video/mir-124-coast.mp4?raw=1)

[Coast at 0.6 s](preview/mir-124-coast.png) · Additional route, accelerated p95 in ms. Low 6.7 · Medium 10.0 · High 13.3 · Ultra 13.4 · Auto 13.4 at normal speed. Three exact returns. Stationary old/new channel changes after 40 redraws 0 (peak 0), 0 (peak 0).

[Rally additional 480-frame comparison](video/mir-124-rally.mp4?raw=1)

[Rally at 8.1 s](preview/mir-124-rally.png) · Additional route, accelerated p95 in ms. Low 10.0 · Medium 13.3 · High 13.4 · Ultra 13.5 · Auto 13.4 at normal speed. Three exact returns. Stationary old/new channel changes after 40 redraws 0 (peak 0), 0 (peak 0).

At 6 s the direct-light view separates the lit bank from the shaded left slope. The film pass still produces a bright reflection under the left wing. At 5.8 s in port the highlight broadens down the centre of the channel. Repeated wave bands remain visible on the approach. The wave model uses spatially varying chop and shelter, with no wind or current simulation. The frame trace is a screen-wide diagnostic. It cannot verify exposure independently for every surface. · [Chase without grade and motion blur](preview/mir-124-chase-ungraded.png) · [Rally without grade and motion blur](preview/mir-124-rally-ungraded.png) · [Receiver direct](preview/mir-124-direct.png) · [Receiver transmission](preview/mir-124-transmission.png) · [Receiver clear](preview/mir-124-clear.png)

Valley transmission at two right-bank probes, 95 and 320 m ahead and 17 m above river level. 0.4 s (0.941, 0.987), 4.9 s (0.971, 0.992), 6 s (0.971, 0.999), 16.7 s (0.924, 0.849). Values use the continuous source field before grid filtering.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `lightBalance` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check124 32c37dd240b5 0.124.0 6 lightBalance`.

![Cloud shade and surface highlights at 6 s, 0.123.0 left and 0.124.0 right](preview/mir-124.png)

<a id="v125"></a>

## 0.125.0 · Projected detail and the 94-pair gallery

**[chase · 20 s comparison video](video/mir-125.mp4?raw=1)** · 0.124.0 → 0.125.0 · Still at 6 s.

Screen-space limits adjust distant boughs and window hardware. The offline gallery adds fifteen matched comparisons and updated playable examples. Compare tree detail at the bend and watch the handoff while flying. Time the desktop demonstration separately from capture. The geometry policy does not measure device heat or memory pressure.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.124.0 | 13.3 | 16.7 | 93 / 1624 | 2,712,936 | 206 | 90.9% |
| 0.125.0 | 10.0 | 13.4 | 17 / 1907 | 2,572,852 | 204 | 81.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.124.0 | 1 | 10.0 | 13.4 | 16 / 2038 | 85.3% |
| 0.124.0 | 2 | 13.3 | 19.8 | 204 / 1420 | 99.7% |
| 0.124.0 | 3 | 13.3 | 16.7 | 93 / 1624 | 90.9% |
| 0.125.0 | 1 | 10.2 | 13.5 | 28 / 1720 | 92.0% |
| 0.125.0 | 2 | 10.0 | 13.4 | 17 / 1907 | 81.2% |
| 0.125.0 | 3 | 10.0 | 13.4 | 44 / 2015 | 72.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 7.0 ms (700 frames) · Medium 10.0 ms (550 frames) · High 16.7 ms (289 frames) · Ultra 16.8 ms (281 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 226 late intervals in 1555. Tier counts {'high': 1075, 'medium': 480}.

[Coast additional 480-frame comparison](video/mir-125-coast.mp4?raw=1)

[Coast at 9.1 s](preview/mir-125-coast.png) · Additional route, accelerated p95 in ms. Low 7.3 · Medium 13.0 · High 13.4 · Ultra 16.8 · Auto 16.6 at normal speed. Three exact returns. Stationary old/new channel changes after 40 redraws 0 (peak 0), 0 (peak 0). Normal-speed High p95 across three alternating pairs, middle observation before 16.2 ms and after 13.7 ms. All p95 readings in ms 16.6, 16.2, 16.2 and 13.3, 13.7, 16.7.

[Rally additional 480-frame comparison](video/mir-125-rally.mp4?raw=1)

[Rally at 8.1 s](preview/mir-125-rally.png) · Additional route, accelerated p95 in ms. Low 10.1 · Medium 13.4 · High 16.8 · Ultra 16.7 · Auto 13.4 at normal speed. Three exact returns. Stationary old/new channel changes after 40 redraws 0 (peak 0), 0 (peak 0). Normal-speed High p95 across three alternating pairs, middle observation before 16.5 ms and after 16.6 ms. All p95 readings in ms 16.5, 16.7, 13.4 and 16.7, 16.6, 13.4.

The High cutoffs at 720 rows are about 102 m for a 15.6 cm tree feature, 171 m for 19 cm window hardware and 56 m for an 8.8 cm winter branch detail. These are visual thresholds before per-tree adjustments. The Ultra policy remains unchanged.

At the selected High poses, submission decreased by 140,084 triangles at the mountain bend, 24,228 at the marina and 305,228 on the snow road. Draws changed from 206 to 204, 243 to 240 and 307 to 307 respectively. The snow comparisons measured 100% system CPU busy time in all six runs. Treat their small timing difference as inconclusive.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `pixels` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check125 f3b94e516d88 0.125.0 6 pixels`.

![Projected detail and the 94-pair gallery at 6 s, 0.124.0 left and 0.125.0 right](preview/mir-125.png)

## 0.125 desktop and input checks

The extracted [offline gallery](https://github.com/Folkex/folkex-blender-studio/blob/876e87405afdec1f6533b0aadf24f99fce1ccaae/downloads/make-it-real-gallery.zip?raw=1) contains 94 lossless comparisons, 89 release pairs plus five earlier studies, and four playable WebGL examples. Each pair was checked against its original PNG. Films are linked separately. The equipment was an RTX 2080 Super on Windows with Chrome 159.0.8154.113 and Three.js r180. All three scenes used a 1280 × 720 drawing buffer. No recording ran during playback tests.

### Normal-speed playback

Each fixed preset and Auto ran for 20 seconds after a two-second warm-up. Auto started in a fresh browser process. The interval statistics include browser scheduling. Late counts use 16.67 ms as the 60 Hz target. The two geometry columns describe a single pose at six seconds, including extra passes. CPU use covers the entire system.

| Route | Preset | Median ms | p95 ms | Late / total | Triangles | Draws | CPU | Auto tier intervals |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Mountain pursuit | Low | 3.4 | 6.7 | 2 / 4304 | 573,825 | 62 | 76.3% | – |
| Mountain pursuit | Medium | 6.7 | 10.1 | 21 / 2826 | 1,472,945 | 132 | 88.6% | – |
| Mountain pursuit | High | 10.0 | 13.4 | 33 / 2093 | 2,572,852 | 204 | 84.7% | – |
| Mountain pursuit | Ultra | 10.0 | 13.5 | 51 / 1902 | 3,353,803 | 220 | 70.9% | – |
| Mountain pursuit | Auto | 10.0 | 13.4 | 15 / 2129 | – | – | – | High 2129 |
| Coastal flight | Low | 3.3 | 6.7 | 4 / 5365 | 111,794 | 47 | 90.2% | – |
| Coastal flight | Medium | 6.7 | 10.1 | 5 / 2844 | 649,930 | 160 | 90.6% | – |
| Coastal flight | High | 6.7 | 10.2 | 1 / 2531 | 1,009,422 | 236 | 84.6% | – |
| Coastal flight | Ultra | 6.7 | 13.3 | 8 / 2421 | 1,222,002 | 236 | 83.6% | – |
| Coastal flight | Auto | 6.7 | 13.2 | 22 / 2335 | – | – | – | High 2335 |
| Ice Run | Low | 3.3 | 6.7 | 5 / 5387 | 515,382 | 72 | 68.7% | – |
| Ice Run | Medium | 6.7 | 10.1 | 20 / 2917 | 1,648,202 | 243 | 89.6% | – |
| Ice Run | High | 6.6 | 10.0 | 9 / 3271 | 2,570,356 | 307 | 76.1% | – |
| Ice Run | Ultra | 6.7 | 13.3 | 37 / 2784 | 3,870,284 | 307 | 85.1% | – |
| Ice Run | Auto | 3.4 | 9.9 | 4 / 4474 | – | – | – | High 4474 |

12 of 12 fixed-preset observations met the displayed p95 target. See [the isolated detail change](#v125) for alternating runs and accelerated route checks. A reduced submission count alone does not imply lower latency. Load varied across runs.

### High at the same six-second pose

The older figures come from the [0.110 report](#0110-desktop-and-input-checks). These sweeps took place at different times. High CPU busy readings were 36.2%, 42.0% and 49.9% on 0.110 versus 84.7%, 84.6% and 76.1% on 0.125 in table order. The timings cannot isolate the cost of rendering changes. Use the alternating pairs in the release records to investigate individual changes.

| Route | p95 ms 0.110 → 0.125 | Triangles 0.110 → 0.125 | Draws 0.110 → 0.125 |
| --- | ---: | ---: | ---: |
| Mountain pursuit | 10.0 → 13.4 | 2,921,259 → 2,572,852 | 219 → 204 |
| Coastal flight | 6.7 → 10.2 | 945,942 → 1,009,422 | 234 → 236 |
| Ice Run | 6.7 → 10.0 | 2,592,284 → 2,570,356 | 307 → 307 |

### Two minutes on Auto

Mountain pursuit ran continuously in six 20-second windows. Instance storage counts allocated transform and colour arrays. Geometry and texture numbers count renderer resources. Browser memory, driver allocations and temperature are outside these counters.

| End, s | p95 ms | Late / intervals | Tier intervals | Geometries | Textures | Instance bytes |
| ---: | ---: | ---: | --- | ---: | ---: | ---: |
| 20 | 13.5 | 64 / 1986 | High 1986 | 82 | 22 | 58,165,748 |
| 40 | 16.6 | 81 / 1989 | High 1989 | 82 | 22 | 58,165,748 |
| 60 | 16.7 | 93 / 1797 | High 1797 | 82 | 22 | 58,165,748 |
| 80 | 16.7 | 99 / 1670 | High 1670 | 82 | 22 | 58,165,748 |
| 100 | 13.5 | 52 / 1911 | High 1911 | 82 | 22 | 58,165,748 |
| 120 | 13.4 | 56 / 1974 | High 1974 | 82 | 22 | 58,165,748 |

Auto stayed on High. Four of six windows met the target. The other two reached 16.7 ms. The renderer started with 73 geometries and 22 textures. After travelling the route it held 82 and 22. On showing the original scene and returning it reported 395 and 24. In an independent fixed-pose test of twelve switches at 6 s, the first switch raised those counts from 73 and 22 to 386 and 24. Every subsequent switch kept the same counts and instance storage (57,471,792 bytes). The two tests cover different portions of the route.

### Image recovery and touch

Fresh browser runs passed strict pose, switch and pixel return checks on the coast and snow routes. The first cold pursuit run returned from 13 to 7 s with 343 different RGBA channel values, each off by one 8-bit step, first byte 6434. The PNG differed. A new cold process passed on repeat. A separate static-only series had zero differences over 64 redraws on each route.

In a further fresh pursuit process, the full diagnostic found one-step differences on 43 of 71 checks. The first six changes occurred on the third static redraw. The largest count was 1,162 channels. At that count the affected bounds extended from (1, 52) to (1279, 719). The cause remains unresolved. Every route passed after 40 warm-up draws in both fresh and shared browser tests with the strict pixel check intact. All matched film samples preserved the simulation, camera and HUD. The evidence supports repeatable poses and warmed images. It does not establish byte equality on every cold device.

On a 360 × 800, 390 × 844 and 844 × 390 simulated touchscreen, the three routes were checked for readable HUD bounds, label wrapping, 44 px controls, steering and release. Review the captured 390 px layouts for [pursuit](preview/mir-125-input-chase.png), [coast](preview/mir-125-input-coast.png) and [snow](preview/mir-125-input-rally.png). These are desktop emulations.

[Reproduce the checks](../examples/make-it-real/README.md#rebuild-the-0125-evidence). An adapter test used centimetres, camera zoom and a resized buffer. Physical phone performance, heat, independent recognition scores for the three districts, an external production host and full race or collision validation in that host remain open.

<a id="v126"></a>

## 0.126.0 · Recessed walls above the river

**[chase · 20 s comparison video](video/mir-126.mp4?raw=1)** · 0.125.0 → 0.126.0 · Still at 4.9 s.

Slanted ribs cut through the upper terraces. Narrow slots and shadowed lips break up the slope without adding triangles. Follow the upper right lip at 4.9 s. At 0.4 s the change reaches farther along the snow line. Look through the opening at 6 s and compare the outline and depth views. The broad lower shelf remains visible.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.125.0 | 10.0 | 13.4 | 54 / 2085 | 2,451,329 | 197 | 73.1% |
| 0.126.0 | 10.0 | 13.5 | 41 / 1895 | 2,451,329 | 197 | 86.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.125.0 | 1 | 10.0 | 13.4 | 34 / 2081 | 80.7% |
| 0.125.0 | 2 | 10.0 | 16.7 | 99 / 1799 | 84.8% |
| 0.125.0 | 3 | 10.0 | 13.4 | 54 / 2085 | 73.1% |
| 0.126.0 | 1 | 10.0 | 13.5 | 41 / 1895 | 86.2% |
| 0.126.0 | 2 | 10.0 | 13.5 | 38 / 1846 | 89.4% |
| 0.126.0 | 3 | 9.9 | 13.3 | 22 / 2225 | 72.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (864 frames) · Medium 10.0 ms (775 frames) · High 16.3 ms (356 frames) · Ultra 16.7 ms (325 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 23 late intervals in 2368. Tier counts {'high': 2368}.

[6 s](preview/mir-126-at-6.png) · [16.7 s](preview/mir-126-at-16.7.png) · [0.4 s](preview/mir-126-at-0.4.png) · [Clay 4.9 s on 0.125](preview/mir-126-clay-4.9-0.png) · [Clay 4.9 s on 0.126](preview/mir-126-clay-4.9-1.png) · [Outline 6 s on 0.125](preview/mir-126-outline-6-0.png) · [Outline 6 s on 0.126](preview/mir-126-outline-6-1.png) · [Depth 6 s on 0.125](preview/mir-126-depth-6-0.png) · [Depth 6 s on 0.126](preview/mir-126-depth-6-1.png)

At 4.9 s, 19,928 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.



The light background fraction in the upper 240 rows of the 1280 × 720 outline views measures the opening between the upper slopes. Threshold the green channel at 128. The study excludes instances, small meshes and custom shaders.

| Route time | 0.125 | 0.126 |
| --- | ---: | ---: |
| 0.4 s | 42.42% | 41.26% |
| 4.9 s | 38.09% | 36.70% |
| 5.75 s | 44.34% | 43.87% |
| 6 s | 47.08% | 46.74% |
| 6.25 s | 47.64% | 47.25% |
| 16.7 s | 37.68% | 37.13% |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 16 / 2554 | high 2554 | 58,165,748 |
| 40 | 13.4 | 36 / 2232 | high 2232 | 58,165,748 |
| 60 | 16.7 | 110 / 1961 | high 930, medium 1031 | 58,165,748 |
| 80 | 13.4 | 33 / 2263 | medium 169, high 2094 | 58,165,748 |
| 100 | 13.4 | 24 / 2287 | high 2287 | 58,165,748 |
| 120 | 13.4 | 26 / 2407 | high 2407 | 58,165,748 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `ribs` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check126 876e87405afd 0.126.0 4.9 ribs`.

![Recessed walls above the river at 4.9 s, 0.125.0 left and 0.126.0 right](preview/mir-126.png)

<a id="v127"></a>

## 0.127.0 · Rockfall fans along the banks

**[chase · 20 s comparison video](video/mir-127.mp4?raw=1)** · 0.126.0 → 0.127.0 · Still at 9.8 s.

The existing stones now grade from coarse inland blocks into finer debris at the river. Gaps between fans expose the bank, with occasional upright stones at the waterline. At 9.8 s follow the gaps between blocks on the right bank. At 16.7 s inspect the smaller stone groups on the dark left shoulder. The size pattern follows the same joint field used by the bedrock.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.126.0 | 6.8 | 13.3 | 32 / 2367 | 2,581,713 | 214 | 52.2% |
| 0.127.0 | 6.8 | 13.3 | 40 / 2375 | 2,581,713 | 214 | 48.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1445 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.126.0 | 1 | 6.7 | 13.1 | 11 / 2641 | 69.7% |
| 0.126.0 | 2 | 9.9 | 13.4 | 48 / 2304 | 48.0% |
| 0.126.0 | 3 | 6.8 | 13.3 | 32 / 2367 | 52.2% |
| 0.127.0 | 1 | 6.8 | 13.4 | 15 / 2348 | 77.4% |
| 0.127.0 | 2 | 6.7 | 13.3 | 22 / 2547 | 58.5% |
| 0.127.0 | 3 | 6.8 | 13.3 | 40 / 2375 | 48.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 7.0 ms (871 frames) · Medium 10.1 ms (646 frames) · High 16.6 ms (382 frames) · Ultra 20.0 ms (394 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 42 late intervals in 2361. Tier counts {'high': 2361}.

[0.4 s](preview/mir-127-at-0.4.png) · [16.7 s](preview/mir-127-at-16.7.png)

At 9.8 s, 70,023 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Across both detail meshes, all 10,946 tested slab instances touched their support at the anchor ray. The nearest sampled slab vertex stayed 26.17 m from the route centre. The scatter marked 47 candidates for taller shoreline stacks. These are placement counts across the route, including occluded and submerged sites. The checks cover anchors and vertices, not continuous hull clearance. Run `node examples/make-it-real/verify-bank.mjs` for the placement and pool checks. At station 1320.65 m, 1,611 active instances shrank in transform volume by more than ten percent and 156 grew by more than ten percent. These counts include fragments. Horizontal anchors survived all four test positions, and both toggling and returning from 500 m downstream restored the same active matrices. The new stationary view differed in 1,445 channels by a single 8-bit step after warm-up. All three return checks and the warmed layer toggle matched exactly. In the accelerated four-second check Ultra exceeded the 60 Hz budget. The normal-speed High runs are the paired cost comparison.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 31 / 2504 | high 2504 | 58,165,748 |
| 40 | 13.4 | 40 / 2218 | high 2218 | 58,165,748 |
| 60 | 13.4 | 56 / 2180 | high 2180 | 58,165,748 |
| 80 | 13.4 | 66 / 2263 | high 2263 | 58,165,748 |
| 100 | 13.3 | 54 / 2283 | high 2283 | 58,165,748 |
| 120 | 13.3 | 61 / 2283 | high 2283 | 58,165,748 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fans` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check127 98e105a47bb1 0.127.0 9.8 fans`.

![Rockfall fans along the banks at 9.8 s, 0.126.0 left and 0.127.0 right](preview/mir-127.png)

<a id="v128"></a>

## 0.128.0 · Aligned cliff and gravel materials

**[chase · 20 s comparison video](video/mir-128.mp4?raw=1)** · 0.127.0 → 0.128.0 · Still at 0.4 s.

Bedding, fractured rock and gravel share a world-space projection. The near bank shows a finer scale, with exposed ledges blending into gravel on the shallower margins. Inspect the right shoulder above the wing at 0.4 s and the passing bank at 9.8 s. Track a slab edge against its surrounding gravel in motion. Channel views still include the scene color transform, atmosphere and other visible layers.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.127.0 | 6.8 | 13.1 | 33 / 2408 | 3,148,841 | 218 | 48.4% |
| 0.128.0 | 6.8 | 13.3 | 43 / 2413 | 3,148,841 | 218 | 43.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.127.0 | 1 | 6.7 | 10.1 | 7 / 2655 | 64.5% |
| 0.127.0 | 2 | 6.8 | 13.1 | 33 / 2408 | 48.4% |
| 0.127.0 | 3 | 6.8 | 13.3 | 43 / 2417 | 49.1% |
| 0.128.0 | 1 | 10.0 | 13.4 | 17 / 2061 | 83.0% |
| 0.128.0 | 2 | 9.6 | 13.2 | 21 / 2345 | 64.4% |
| 0.128.0 | 3 | 6.8 | 13.3 | 43 / 2413 | 43.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (964 frames) · Medium 10.0 ms (811 frames) · High 23.3 ms (472 frames) · Ultra 20.0 ms (402 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 47 late intervals in 2349. Tier counts {'high': 2349}.

[4.9 s](preview/mir-128-at-4.9.png) · [9.8 s](preview/mir-128-at-9.8.png) · [Base color](preview/mir-128-albedo-0.4.png) · [World normals](preview/mir-128-normal-0.4.png) · [Roughness](preview/mir-128-roughness-0.4.png)

At 0.4 s, 160,598 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The same fifteen source maps are used for the three CC0 material sets. The shader reuses the existing texture reads. It changes the projection and how the channels contribute to the surface. Fine detail is reduced with viewing distance. Some low-angle close passes are softened by motion blur.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.2 | 23 / 2580 | high 2580 | 58,165,748 |
| 40 | 13.2 | 42 / 2465 | high 2465 | 58,165,748 |
| 60 | 13.2 | 60 / 2367 | high 2367 | 58,165,748 |
| 80 | 13.3 | 70 / 2289 | high 2289 | 58,165,748 |
| 100 | 13.3 | 82 / 2284 | high 2284 | 58,165,748 |
| 120 | 13.3 | 71 / 2292 | high 2292 | 58,165,748 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fabric` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check128 33ce8289f5b5 0.128.0 0.4 fabric`.

![Aligned cliff and gravel materials at 0.4 s, 0.127.0 left and 0.128.0 right](preview/mir-128.png)

<a id="v129"></a>

## 0.129.0 · Snow chutes and damp seams

**[chase · 20 s comparison video](video/mir-129.mp4?raw=1)** · 0.128.0 → 0.129.0 · Still at 16.7 s.

Broken snow ribbons follow sheltered channels down the mountain. Exposed spurs show bare stone, with darker damp seams at the foot. Trace the upper right slope at 16.7 s and compare the gaps at 4.9 s. Check the brightness of the snow and the darker seams in the roughness and cross-light views.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.128.0 | 6.7 | 13.3 | 23 / 2474 | 2,794,137 | 224 | 57.5% |
| 0.129.0 | 6.7 | 13.3 | 11 / 2414 | 2,794,137 | 224 | 60.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 16.7 (1220 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.128.0 | 1 | 9.9 | 13.3 | 10 / 2310 | 80.9% |
| 0.128.0 | 2 | 6.7 | 13.3 | 23 / 2474 | 57.5% |
| 0.128.0 | 3 | 6.8 | 13.4 | 14 / 2340 | 66.9% |
| 0.129.0 | 1 | 6.7 | 13.3 | 15 / 2505 | 62.2% |
| 0.129.0 | 2 | 9.8 | 13.4 | 17 / 2299 | 69.4% |
| 0.129.0 | 3 | 6.7 | 13.3 | 11 / 2414 | 60.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (843 frames) · Medium 10.3 ms (567 frames) · High 20.0 ms (268 frames) · Ultra 23.3 ms (255 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.6 ms with 51 late intervals in 2075. Tier counts {'high': 2075}.

[4.9 s](preview/mir-129-at-4.9.png) · [6 s](preview/mir-129-at-6.png) · [Alternate key direction](preview/mir-129-crosslight.png) · [Base color](preview/mir-129-albedo-16.7.png) · [Roughness](preview/mir-129-roughness-16.7.png)

At 16.7 s, 22,420 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The alternate lighting study changes the direct key only. Environment lighting, the sky and cloud direction remain locked. This is a material response check. The drainage field is an approximation and does not simulate melting or erosion. An early preview showed 1,220 channel differences of one 8-bit step when returning from 16.7 to 7 s. The final run is recorded separately above. The final run reproduced the same count on that return. The frame state and other two returns matched. Its stationary 16.7 s frame and the layer toggle also recovered exactly. The remaining one-step discrepancy at 7 s is unresolved.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 112 / 1645 | high 1645 | 58,165,748 |
| 40 | 13.4 | 51 / 2195 | high 2195 | 58,165,748 |
| 60 | 13.3 | 17 / 2455 | high 2455 | 58,165,748 |
| 80 | 13.4 | 29 / 2415 | high 2415 | 58,165,748 |
| 100 | 13.4 | 35 / 2149 | high 2149 | 58,165,748 |
| 120 | 13.4 | 37 / 2062 | high 2062 | 58,165,748 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `chutes` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check129 22856def11fe 0.129.0 16.7 chutes`.

![Snow chutes and damp seams at 16.7 s, 0.128.0 left and 0.129.0 right](preview/mir-129.png)

<a id="v130"></a>

## 0.130.0 · Mixed-age stands and clearings

**[chase · 20 s comparison video](video/mir-130.mp4?raw=1)** · 0.129.0 → 0.130.0 · Still at 2.6 s.

Low saplings and groups of mature crowns vary along sheltered shoulders. Warmer stands interrupt the long green bands and the rock chutes stay open. Compare the left bank at 2.6 s and the distant tree line through the gap at 6 s. At 16.7 s look at the spaces between the saplings and the first tall crowns.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.129.0 | 6.7 | 13.2 | 13 / 2632 | 3,232,247 | 214 | 50.7% |
| 0.130.0 | 10.0 | 13.4 | 16 / 2118 | 3,163,314 | 214 | 74.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 2.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 991 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.129.0 | 1 | 9.8 | 13.3 | 20 / 2344 | 71.9% |
| 0.129.0 | 2 | 6.7 | 13.2 | 15 / 2662 | 48.8% |
| 0.129.0 | 3 | 6.7 | 13.2 | 13 / 2632 | 50.7% |
| 0.130.0 | 1 | 10.0 | 13.4 | 34 / 1928 | 84.7% |
| 0.130.0 | 2 | 6.7 | 13.4 | 13 / 2348 | 71.1% |
| 0.130.0 | 3 | 10.0 | 13.4 | 16 / 2118 | 74.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (830 frames) · Medium 10.0 ms (738 frames) · High 13.4 ms (450 frames) · Ultra 16.6 ms (385 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 44 late intervals in 2439. Tier counts {'high': 2019, 'medium': 420}.

[6 s](preview/mir-130-at-6.png) · [16.7 s](preview/mir-130-at-16.7.png)

At 2.6 s, 66,748 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Run `node examples/make-it-real/verify-stands.mjs` against the full indexed planting surface. All 15,824 packed roots lay within 0.15 mm of a triangle in this test. The initial vertical instance scale was below 5 m for 5,908 and above 16 m for 2,125. The rendered crown kit can change the final height. Distant simplified bands approximate the source surface.

The 640 × 360 grove mask includes bank occlusion, excluding the base forest. At 2.6 s coverage from roots below 24 m fell from 18,276 to 9,470 pixels. At 6 s coverage from roots at or above 56 m rose from 1,496 to 1,871 pixels. The distinct clearings are visible in flight even though 338 more instances were planted across the valley.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 3 / 2623 | high 2623 | 59,435,860 |
| 40 | 10.1 | 5 / 2755 | high 2755 | 59,435,860 |
| 60 | 13.3 | 19 / 2575 | high 2575 | 59,435,860 |
| 80 | 10.1 | 7 / 2598 | high 2598 | 59,435,860 |
| 100 | 10.1 | 5 / 2689 | high 2689 | 59,435,860 |
| 120 | 13.4 | 14 / 2050 | high 2050 | 59,435,860 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `succession` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check130 2c98d2c59649 0.130.0 2.6 succession`.

![Mixed-age stands and clearings at 2.6 s, 0.129.0 left and 0.130.0 right](preview/mir-130.png)

<a id="v131"></a>

## 0.131.0 · Weathered rock at the tide line

**[coast · 20 s comparison video](video/mir-131.mp4?raw=1)** · 0.130.0 → 0.131.0 · Still at 0.6 s.

Eroded projections emerge from the surveyed waterline below a broken salt band. Dark wet bases contrast with dry faces and the two shores have different profiles. Start at 0.6 s and follow the foot of the right cliff toward the channel. Compare the much lower broken rock on the left and the dry upper face at 1.5 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.130.0 | 6.6 | 10.0 | 1 / 3468 | 2,770,611 | 282 | 68.4% |
| 0.131.0 | 6.7 | 10.0 | 6 / 3014 | 2,810,131 | 286 | 77.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.130.0 | 1 | 3.5 | 9.9 | 0 / 3856 | 69.3% |
| 0.130.0 | 2 | 6.6 | 10.0 | 1 / 3468 | 68.4% |
| 0.130.0 | 3 | 6.7 | 10.1 | 5 / 2837 | 80.8% |
| 0.131.0 | 1 | 3.4 | 10.0 | 1 / 4035 | 60.4% |
| 0.131.0 | 2 | 6.7 | 10.0 | 6 / 3014 | 77.2% |
| 0.131.0 | 3 | 6.6 | 10.1 | 5 / 3088 | 73.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.6 ms (1090 frames) · Medium 10.0 ms (689 frames) · High 10.1 ms (604 frames) · Ultra 13.3 ms (538 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 3 late intervals in 2881. Tier counts {'high': 2881}.

[1.5 s](preview/mir-131-at-1.5.png) · [Coast base color](preview/mir-131-albedo-0.6.png) · [Wet base roughness](preview/mir-131-roughness-0.6.png)

At 0.6 s, 19,617 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The seeded inlet has 134 placements on the left and 113 on the right. The conservative horizontal bound is 43.47 m or farther from the flight axis. Test the actual entry geometry and the crown envelopes with `node examples/make-it-real/verify-inlet.mjs`. The salt line references mean sea level, so a moving crest can temporarily cover it.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `tideline` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check131 d84d8e849d1a 0.131.0 0.6 tideline`.

![Weathered rock at the tide line at 0.6 s, 0.130.0 left and 0.131.0 right](preview/mir-131.png)

<a id="v132"></a>

## 0.132.0 · A sheltered landing before the city

**[coast · 20 s comparison video](video/mir-132.mp4?raw=1)** · 0.131.0 → 0.132.0 · Still at 1.5 s.

Four low workshops, pitched roofs and planted edges lead from the wooded inlet into the quay. A stepped walk connects the landing to the old port promenade. Follow the left edge into the port at 1.5 s. Look for the opening through the trees, alternating roof heights, pier posts and the lower walk leading to the first street.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.131.0 | 6.7 | 13.3 | 23 / 2546 | 2,243,362 | 286 | 82.9% |
| 0.132.0 | 6.6 | 10.2 | 9 / 3048 | 2,248,318 | 292 | 77.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.131.0 | 1 | 10.0 | 16.7 | 100 / 1833 | 99.4% |
| 0.131.0 | 2 | 6.7 | 10.2 | 27 / 2560 | 83.7% |
| 0.131.0 | 3 | 6.7 | 13.3 | 23 / 2546 | 82.9% |
| 0.132.0 | 1 | 10.0 | 13.4 | 48 / 1989 | 99.3% |
| 0.132.0 | 2 | 6.6 | 10.2 | 9 / 3048 | 77.2% |
| 0.132.0 | 3 | 3.4 | 10.0 | 4 / 3818 | 59.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1185 frames) · Medium 9.9 ms (800 frames) · High 10.0 ms (625 frames) · Ultra 13.6 ms (414 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 29 late intervals in 3000. Tier counts {'high': 3000}.

[0.6 s](preview/mir-132-at-0.6.png) · [2.55 s](preview/mir-132-at-2.55.png)

At 1.5 s, 8,448 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The route passes the workshops on the left, leaving only a roof edge at the bottom of the 2.55 s frame. The landing check verifies that each door meets a supporting deck and the path remains before the bridge. No new collision or traffic surface is added. The sampled aircraft envelope test, `node examples/make-it-real/verify-channel.mjs`, returned positive clearance at all three crossings. Its smallest sampled vertical gap was 1.84 m at the central bridge. This sample does not cover every possible input.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `hamlet` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check132 3def5acea009 0.132.0 1.5 hamlet`.

![A sheltered landing before the city at 1.5 s, 0.131.0 left and 0.132.0 right](preview/mir-132.png)

<a id="v133"></a>

## 0.133.0 · Distinct plots and podiums by district

**[coast · 20 s comparison video](video/mir-133.mp4?raw=1)** · 0.132.0 → 0.133.0 · Still at 5.8 s.

The old port has narrower frontages, the business district mixes tall curved and rectangular buildings, and the marina has lower setbacks. The original three landmarks keep their dimensions. Compare the old port at 2.55 s, the tower group at 5.8 s and the rounded marina at 9.1 s. Try to identify each district from its silhouette before checking the colored frames.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.132.0 | 6.4 | 10.0 | 1 / 3799 | 1,012,874 | 238 | 57.9% |
| 0.133.0 | 6.6 | 10.0 | 1 / 3277 | 1,019,450 | 244 | 71.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.1 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 1 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.132.0 | 1 | 3.4 | 6.8 | 0 / 4303 | 54.5% |
| 0.132.0 | 2 | 6.4 | 10.0 | 1 / 3799 | 57.9% |
| 0.132.0 | 3 | 6.6 | 10.0 | 2 / 3523 | 57.4% |
| 0.133.0 | 1 | 6.6 | 10.0 | 1 / 3277 | 71.5% |
| 0.133.0 | 2 | 6.7 | 10.1 | 11 / 2915 | 81.6% |
| 0.133.0 | 3 | 3.5 | 6.8 | 0 / 3895 | 52.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1154 frames) · Medium 6.7 ms (911 frames) · High 6.8 ms (790 frames) · Ultra 10.0 ms (694 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 4043. Tier counts {'high': 4043}.

[2.55 s](preview/mir-133-at-2.55.png) · [9.1 s](preview/mir-133-at-9.1.png) · [Shuffled skyline study](preview/mir-133-review.png) · [Earlier business district](preview/mir-133-outline-5.8-0.png) · [Current business district](preview/mir-133-outline-5.8-1.png)

At 5.8 s, 132,096 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The geometry checks cover the original plot boundaries and landmark shapes. Independent recognition by three viewers has not been tested. No viewer score is claimed.

<details><summary>Answer key for the neutral study</summary>

A is the marina exit at 9.1 s. B looks from the old port at 2.55 s. C crosses the business district at 6.5 s. Distances and camera angles also differ, so correct answers alone cannot identify the visual cue a viewer used.

</details>

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `parcels` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check133 97eb8997a5ba 0.133.0 5.8 parcels`.

![Distinct plots and podiums by district at 5.8 s, 0.132.0 left and 0.133.0 right](preview/mir-133.png)

<a id="v134"></a>

## 0.134.0 · Blue glass, warm masonry and metal

**[coast · 20 s comparison video](video/mir-134.mp4?raw=1)** · 0.133.0 → 0.134.0 · Still at 6.5 s.

Cool curtain walls contrast with opaque warm walls. Mineral joints, sill shadows and alloy spandrels stay aligned to the existing floor grid. At 3.9 s compare the rounded blue tower on the left with its shorter warm neighbor. At 6.5 s watch how sky and warm rooms occupy different bays through the turn. The reflection uses the existing sky and district proxy, with the same limitations at occlusions.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.133.0 | 6.5 | 10.0 | 0 / 3786 | 1,041,842 | 244 | 59.9% |
| 0.134.0 | 6.5 | 10.0 | 0 / 3662 | 1,041,842 | 244 | 62.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 19 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.133.0 | 1 | 3.4 | 10.0 | 0 / 3656 | 70.4% |
| 0.133.0 | 2 | 6.5 | 10.0 | 0 / 3786 | 59.9% |
| 0.133.0 | 3 | 6.6 | 10.0 | 2 / 3490 | 65.7% |
| 0.134.0 | 1 | 3.4 | 10.0 | 0 / 3854 | 66.4% |
| 0.134.0 | 2 | 6.5 | 10.0 | 0 / 3662 | 62.3% |
| 0.134.0 | 3 | 6.6 | 10.0 | 1 / 3488 | 65.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1027 frames) · Medium 10.0 ms (690 frames) · High 10.0 ms (627 frames) · Ultra 10.1 ms (515 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 9 late intervals in 2935. Tier counts {'high': 2935}.

[3.9 s](preview/mir-134-at-3.9.png) · [5.8 s](preview/mir-134-at-5.8.png) · [Room contribution](preview/mir-134-rooms-6.5.png) · [Reflection contribution](preview/mir-134-glints-6.5.png)

At 6.5 s, 72,608 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Across 34 samples from 5.8 to 9.1 s, toggling the existing local reflection proxies in isolation changed 6 to 620 pixels per 1280 × 720 view by more than one channel step. The larger paired differences include the building finish and the response to the sky.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `frontFinish` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check134 765425bf56f0 0.134.0 6.5 frontFinish`.

![Blue glass, warm masonry and metal at 6.5 s, 0.133.0 left and 0.134.0 right](preview/mir-134.png)

<a id="v135"></a>

## 0.135.0 · Shop thresholds, awnings and service bays

**[coast · 20 s comparison video](video/mir-135.mp4?raw=1)** · 0.134.0 → 0.135.0 · Still at 6.5 s.

Working shops and service shutters sit behind a paved approach. Planted seating areas flank the entrances, leaving the center clear. Mooring hardware follows the existing landings. Look below the nearest right building at 6.5 s. Compare the awning lengths, shuttered bays and open paving as the bridge passes. Contact patches are baked into the kit. They do not replace dynamic shadows.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.134.0 | 10.0 | 16.6 | 92 / 1848 | 1,041,842 | 244 | 99.9% |
| 0.135.0 | 10.0 | 16.6 | 80 / 1813 | 1,095,146 | 253 | 100.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.134.0 | 1 | 10.0 | 16.7 | 97 / 1881 | 100.0% |
| 0.134.0 | 2 | 10.0 | 16.6 | 92 / 1848 | 99.9% |
| 0.134.0 | 3 | 10.0 | 13.6 | 45 / 1932 | 98.1% |
| 0.135.0 | 1 | 10.0 | 16.6 | 80 / 1813 | 100.0% |
| 0.135.0 | 2 | 10.1 | 16.7 | 112 / 1744 | 99.7% |
| 0.135.0 | 3 | 10.0 | 13.4 | 38 / 2062 | 93.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (960 frames) · Medium 10.1 ms (532 frames) · High 13.3 ms (495 frames) · Ultra 13.3 ms (486 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 41 late intervals in 2152. Tier counts {'high': 2152}.

[3.9 s](preview/mir-135-at-3.9.png) · [7.7 s](preview/mir-135-at-7.7.png)

At 6.5 s, 14,885 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

There are 114 storefront bays, including nine service shutters and 105 light strips. Fifty-two small trees break up the wider forecourts. The minimum distance from the rotated shop boxes and paving to the road edge is 0.35 m on the revised lots. The separate dock fittings are outside this street test. The first clearance-correct High sweep measured 16.6 to 16.7 ms at p95. Four overlapping crown pieces on each small tree now use 20 faces each instead of 80, saving 12,480 triangles per full submission. The table uses the fresh run on this lighter kit. Both experiments include host scheduling.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shops` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check135 0e9d795708da 0.135.0 6.5 shops`.

![Shop thresholds, awnings and service bays at 6.5 s, 0.134.0 left and 0.135.0 right](preview/mir-135.png)

<a id="v136"></a>

## 0.136.0 · Sheltered waves and reflected sunlight

**[coast · 20 s comparison video](video/mir-136.mp4?raw=1)** · 0.135.0 → 0.136.0 · Still at 11.5 s.

Different wave trains cross at sea and soften beside the quay. Each moving stern leaves a short turbulent center inside its longer wake. The sun streak spreads along the view and distant capillary detail fades with the pixel footprint. Reflections fade into the environment at the screen edge. Follow the sunlight between 6.5 and 11.5 s, then inspect the water at 17 s. Compare the boat wake and the edge of the nearest building reflection. The low-frequency field uses analytic gravity-wave dispersion and a spatial envelope.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.135.0 | 6.8 | 13.4 | 23 / 2409 | 1,050,498 | 242 | 79.4% |
| 0.136.0 | 9.7 | 13.4 | 28 / 2308 | 1,050,498 | 242 | 86.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 11.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.135.0 | 1 | 9.9 | 13.4 | 27 / 2210 | 92.0% |
| 0.135.0 | 2 | 6.8 | 13.4 | 23 / 2409 | 79.4% |
| 0.135.0 | 3 | 6.7 | 13.3 | 18 / 2553 | 75.0% |
| 0.136.0 | 1 | 9.9 | 13.4 | 40 / 2133 | 93.9% |
| 0.136.0 | 2 | 9.7 | 13.4 | 28 / 2308 | 86.5% |
| 0.136.0 | 3 | 6.7 | 13.0 | 6 / 2596 | 73.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (905 frames) · Medium 10.1 ms (542 frames) · High 13.4 ms (454 frames) · Ultra 13.3 ms (500 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 29 late intervals in 2401. Tier counts {'high': 2401}.

[6.5 s](preview/mir-136-at-6.5.png) · [9.1 s](preview/mir-136-at-9.1.png) · [17 s](preview/mir-136-at-17.png)

At 11.5 s, 199,213 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The water is a procedural surface. It does not model bathymetry, diffraction or off-screen objects. The fragment normal approximates local slopes and suppresses unresolved short waves.

At 17 s, the strongest horizontal frequency accounts for 6.23% of the sampled power before and 2.40% after. An intermediate pass without the wave packets reached 7.39% and showed repeated rows. Use the open water at (522, 447) with width 292 and height 75 in each 960 × 540 half, excluding the header. Take luminance differences between adjacent horizontal pixels, apply a Hann window to each row, average the squared magnitudes of the real FFT, discard bins 0–4 and divide the largest remaining bin by their sum. This measures periodicity in one patch only.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fetchWaves` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check136 12adb7ca7fb9 0.136.0 11.5 fetchWaves`.

![Sheltered waves and reflected sunlight at 11.5 s, 0.135.0 left and 0.136.0 right](preview/mir-136.png)

<a id="v137"></a>

## 0.137.0 · Asymmetric snow loads on conifers

**[rally · 20 s comparison video](video/mir-137.mp4?raw=1)** · 0.136.0 → 0.137.0 · Still at 8.1 s.

The same local snow load changes branch spread, droop and exposed needles on the winter tree kits. Nearby boughs break the roof of the snow bank at different heights. Look at the trees on the left at 8.1 s. Follow the gaps under the snowy branches, then check the opposite side at 16.7 s. The sharp study disables motion blur on both builds.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.136.0 | 6.7 | 13.3 | 31 / 2580 | 2,704,810 | 307 | 92.6% |
| 0.137.0 | 6.7 | 13.3 | 33 / 2657 | 2,704,810 | 307 | 93.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.136.0 | 1 | 6.6 | 10.0 | 9 / 3139 | 89.9% |
| 0.136.0 | 2 | 6.7 | 13.3 | 31 / 2580 | 92.6% |
| 0.136.0 | 3 | 6.9 | 16.6 | 96 / 2143 | 98.9% |
| 0.137.0 | 1 | 6.7 | 13.3 | 28 / 2643 | 96.7% |
| 0.137.0 | 2 | 6.7 | 13.3 | 33 / 2657 | 93.1% |
| 0.137.0 | 3 | 6.8 | 13.4 | 65 / 2307 | 99.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (612 frames) · Medium 16.6 ms (438 frames) · High 20.0 ms (356 frames) · Ultra 23.3 ms (327 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 71 late intervals in 2254. Tier counts {'high': 2254}.

[5 s](preview/mir-137-at-5.png) · [16.7 s](preview/mir-137-at-16.7.png) · [Stationary branch comparison without motion blur](preview/mir-137-sharp-8.1.png)

At 8.1 s, 182,518 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The original editable winter kits are retained. The seasonal change is a runtime deformation and shading pass. The separate root test sampled 1,760 tree placements on the existing planted banks and found zero unsupported roots. This checks the existing planted layout under the new branch pass. At 8.1 s, the unblurred left stand retains gaps at the trunks while the upper boughs overlap. The accelerated High and Ultra sweeps exceeded 16.67 ms. See the real-time runs separately.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `snowLoad` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check137 b3c3d91d23e4 0.137.0 8.1 snowLoad`.

![Asymmetric snow loads on conifers at 8.1 s, 0.136.0 left and 0.137.0 right](preview/mir-137.png)

<a id="v138"></a>

## 0.138.0 · Compressed tracks and broken ice

**[rally · 20 s comparison video](video/mir-138.mp4?raw=1)** · 0.137.0 → 0.138.0 · Still at 10.4 s.

Wheel pressure opens a polished path through the frost. Powder at the rut edge breaks the reflection, with a softer reflected footprint on scuffed ice. At 9.5 s, trace one track from matte snow onto the ice. At 10.4 s, follow the red reflection and the powder on the raised edges. Track history stays in road coordinates.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.137.0 | 3.3 | 6.7 | 0 / 5245 | 2,600,286 | 308 | 41.1% |
| 0.138.0 | 3.4 | 6.8 | 1 / 4547 | 2,600,286 | 308 | 58.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.137.0 | 1 | 3.3 | 6.6 | 0 / 5559 | 44.0% |
| 0.137.0 | 2 | 3.3 | 6.7 | 0 / 5245 | 41.1% |
| 0.137.0 | 3 | 3.4 | 6.7 | 4 / 4664 | 53.5% |
| 0.138.0 | 1 | 3.4 | 6.7 | 1 / 4648 | 62.8% |
| 0.138.0 | 2 | 3.4 | 6.8 | 1 / 4547 | 58.2% |
| 0.138.0 | 3 | 3.4 | 10.0 | 11 / 3941 | 69.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1097 frames) · Medium 6.8 ms (851 frames) · High 10.0 ms (816 frames) · Ultra 10.0 ms (795 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 5 late intervals in 4282. Tier counts {'high': 4282}.

[8.1 s](preview/mir-138-at-8.1.png) · [9.5 s](preview/mir-138-at-9.5.png) · [Ice with motion blur disabled](preview/mir-138-sharp-10.4.png) · [Road roughness at 8.1 s](preview/mir-138-roughness-8.1.png) · [Road roughness at 9.5 s](preview/mir-138-roughness-9.5.png) · [Road roughness at 10.4 s](preview/mir-138-roughness-10.4.png)

At 10.4 s, 134,680 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The mirror uses four additional samples for its local softening pass. It cannot reproduce curved bank reflections away from the planar section. In the channel studies the isolated road writes the final material roughness to RGB before tone mapping. Darker values indicate smoother surfaces. The reflective cutout is disabled only on the diagnostic material copy.

An early channel study exposed rectangular breaks at the cell edges. The revised noise uses the same integer corner positions on both sides of each edge. On the first run with that change, a strict pressedIce toggle comparison stopped at one RGBA channel value differing by one step. The earlier stationary redraw check also differed at two values on the new build. The reported run uses a fresh browser with the same strict checks. The intermittent discrepancy remains open.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `pressedIce` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check138 2675fff592ed 0.138.0 10.4 pressedIce`.

![Compressed tracks and broken ice at 10.4 s, 0.137.0 left and 0.138.0 right](preview/mir-138.png)

<a id="v139"></a>

## 0.139.0 · Wheel shadows and separate powder plumes

**[rally · 20 s comparison video](video/mir-139.mp4?raw=1)** · 0.138.0 → 0.139.0 · Still at 12.8 s.

Contact shades follow the four wheels and break the reflected patch. Faster fine snow separates from heavier clumps. Lateral wind and slip change the wheel-local trajectories. Watch the shaded patch under each tire at 9.5 s and the settling plume at 12.8 s. Compare the lamp edges and roadside poles while the car moves.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.138.0 | 3.4 | 6.8 | 0 / 4506 | 2,040,718 | 243 | 65.5% |
| 0.139.0 | 3.4 | 6.8 | 2 / 4390 | 2,040,718 | 243 | 62.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.138.0 | 1 | 3.4 | 6.8 | 0 / 4506 | 65.5% |
| 0.138.0 | 2 | 3.4 | 9.9 | 3 / 4137 | 65.6% |
| 0.138.0 | 3 | 3.4 | 6.7 | 1 / 4747 | 53.9% |
| 0.139.0 | 1 | 3.4 | 6.8 | 2 / 4390 | 62.3% |
| 0.139.0 | 2 | 3.4 | 10.0 | 8 / 3896 | 69.1% |
| 0.139.0 | 3 | 3.3 | 6.7 | 1 / 4955 | 45.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1170 frames) · Medium 6.7 ms (1085 frames) · High 6.7 ms (978 frames) · Ultra 6.8 ms (951 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 7 ms with 3 late intervals in 4303. Tier counts {'high': 4303}.

[9.5 s](preview/mir-139-at-9.5.png) · [12 s](preview/mir-139-at-12.png) · [Wheel contact without motion blur](preview/mir-139-sharp-12.png) · [Coasting for 10 s](preview/mir-139-wheel-coast.png) · [Brake applied for the last third of a second](preview/mir-139-wheel-brake.png) · [Right steering for the last third of a second](preview/mir-139-wheel-slip.png) · [50 steps after releasing right steering](preview/mir-139-wheel-settled.png)

At 12.8 s, 22,191 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The ballistic clumps and approximate drag on fine powder reuse the existing particle budget. Contact shading is local to the road. The underlying tire forces and vehicle dynamics are unchanged. Four extra studies start in live mode with no input. Compare 600 coasting steps at 60 Hz with braking or steering right during the final 20 steps. The last view continues 50 steps after releasing the steering key. Each before/after pair checks identical camera, HUD and car state with zero wall contacts. Different maneuvers have different poses. The normalized slip samples were 0.144 (coast), 0.741 (braking), 0.792 (right turn) and 0.202 (after release). Braking reduced speed from 26 to 22.21 m/s.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `contactWake` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check139 07e6812ce515 0.139.0 12.8 contactWake`.

![Wheel shadows and separate powder plumes at 12.8 s, 0.138.0 left and 0.139.0 right](preview/mir-139.png)

<a id="v140"></a>

## 0.140.0 · Projected detail and the 109-pair gallery

**[chase · 20 s comparison video](video/mir-140.mp4?raw=1)** · 0.139.0 → 0.140.0 · Still at 6 s.

Distant rock relief, stones, tree shadows, window hardware and winter branches now scale with projected size. The offline gallery adds 15 release pairs and updates all four demos. Compare the right ridge and river opening at 6 s. At 4.9 s watch the sunlit tree above the right wing. Check the port windows and far firs in the two other route comparisons.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.139.0 | 13.2 | 16.8 | 142 / 1621 | 2,488,395 | 206 | 92.6% |
| 0.140.0 | 13.1 | 16.7 | 95 / 1694 | 2,441,895 | 206 | 89.6% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.139.0 | 1 | 10.0 | 13.4 | 15 / 2074 | 82.1% |
| 0.139.0 | 2 | 13.2 | 16.8 | 142 / 1621 | 92.6% |
| 0.139.0 | 3 | 13.1 | 20.0 | 201 / 1591 | 87.6% |
| 0.140.0 | 1 | 10.0 | 13.4 | 15 / 2084 | 79.4% |
| 0.140.0 | 2 | 13.1 | 16.7 | 95 / 1694 | 89.6% |
| 0.140.0 | 3 | 13.3 | 20.1 | 231 / 1416 | 95.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (435 frames) · Medium 13.4 ms (390 frames) · High 16.7 ms (312 frames) · Ultra 16.7 ms (322 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 24 late intervals in 1952. Tier counts {'high': 1952}.

[4.9 s](preview/mir-140-at-4.9.png) · [16.7 s](preview/mir-140-at-16.7.png)

At 6 s, 2,071 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The High policy at 720 rows shortens the large and small stone ranges from 563 and 263 m to 488 and 210 m. Nearby debris reaches 122 m instead of 151 m. The unadjusted facade cutoff changes from 171 to 104 m and the winter bough cutoff from 56 to 46 m. The full-resolution Ultra policy is unchanged. A gradual bias of up to 0.55 mip levels filters the finest cliff relief under minification. The albedo sampling is unchanged.

A trial at 91 m caused a sharp lighting change on an amber tree at 4.9 s. The revised policy keeps both shadow ranges at 110 m on High at 720 rows. Only the casting range shrinks at lower projected densities. Check the final [additional routes](#additional-0139-to-0140-comparisons) and the [three-route comparison to 0.125](#from-0125-to-0140). At 4.9 s the region from (731, 5) to (960, 263), excluding the header and the upper bounds, had 2,360 pixels with a change of 40 levels or more in any one channel in the trial, and three in the revised pass. Both comparisons use 0.139 on the left.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 20.0 | 115 / 1544 | high 822, medium 720, low 2 | 59,508,820 |
| 40 | 43.5 | 154 / 1128 | low 1128 | 59,508,820 |
| 60 | 16.7 | 107 / 1935 | low 375, medium 660, high 900 | 59,508,820 |
| 80 | 20.0 | 150 / 1996 | low 1996 | 59,508,820 |
| 100 | 16.6 | 97 / 2162 | low 399, medium 1560, high 203 | 59,508,820 |
| 120 | 26.7 | 232 / 1763 | high 37, medium 526, low 1200 | 59,508,820 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `reach` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check140 97bee628e84d 0.140.0 6 reach`.

![Projected detail and the 109-pair gallery at 6 s, 0.139.0 left and 0.140.0 right](preview/mir-140.png)

## Additional 0.139 to 0.140 comparisons

The [mountain test](#v140) uses the same protocol. Each additional route has three alternating pairs on High, with 20 s of playback after 2 s of warm-up. Each film has 480 matched frames. The geometry columns use the listed still pose. The middle p95 run per release is reported below. The two sides can have different system load.

### Coastal flight at 6.5 s

[Matched still](preview/mir-140-coast.png) · [20 s film](video/mir-140-coast.mp4?raw=1) · 41,160 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.139 | 6.8 | 13.4 | 16 / 2352 | 253 | 1,095,146 | 41.7 | 89.7% |
| 0.140 | 9.9 | 13.4 | 55 / 2081 | 253 | 1,054,466 | 42.0 | 95.1% |

High p95 in milliseconds over all three pairs, 0.139 to 0.140. 13.2 → 13.4 · 16.7 → 13.5 · 13.4 → 13.3. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 6.7 · Medium 10.1 · High 10.4 · Ultra 13.3. Auto at normal speed recorded 13.4 ms at p95.

Stationary redraws after 40 draws changed 0 values (peak 0) and 0 values (peak 0), respectively. All three returns preserved the pose. All three pixel returns matched.

### Ice Run at 8.1 s

[Matched still](preview/mir-140-rally.png) · [20 s film](video/mir-140-rally.mp4?raw=1) · 11,355 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.139 | 6.7 | 13.3 | 40 / 2509 | 307 | 2,704,810 | 18.2 | 93.5% |
| 0.140 | 9.9 | 16.7 | 127 / 2060 | 307 | 2,415,940 | 18.2 | 99.1% |

High p95 in milliseconds over all three pairs, 0.139 to 0.140. 13.2 → 16.7 · 13.3 → 13.4 · 16.7 → 17.2. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 10.0 · Medium 13.3 · High 16.7 · Ultra 16.7. Auto at normal speed recorded 13.3 ms at p95.

Stationary redraws after 40 draws changed 0 values (peak 0) and 0 values (peak 0), respectively. All three returns preserved the pose. All three pixel returns matched.

## From 0.125 to 0.140

Each comparison below uses the same camera, seed, simulation, input tape, time and HUD in both builds. The left side uses [0.125.0](https://github.com/Folkex/folkex-blender-studio/tree/876e87405afdec1f6533b0aadf24f99fce1ccaae). The right side uses 0.140.0. The silent films run for 20 s at 24 fps, with 480 matched states per route. Frame timings are measured separately. See the [host guide and reproduction commands](../examples/make-it-real/README.md#using-make-it-real-0140-in-a-host).

### Mountain pursuit from 0.125

[20 s film](video/mir-125-140-chase.mp4?raw=1) · [Full PNG pair at 6 s](preview/mir-125-140-chase.png)

Follow the breaks in the right wall down to the water at 4.9 s. At 6 s check the river opening and the lead aircraft. Then trace the treeline, wet seams and snow through the turn at 16.7 s.

More stills at [4.9 s](preview/mir-125-140-chase-4.9.png) · [16.7 s](preview/mir-125-140-chase-16.7.png).

After moving from 13 and 16.7 s back to 7 s, the 0.140 canvas differed at 335 RGBA channel values by one step each. The return from 4.9 s matched. The state and camera checks passed in all three cases.

![Mountain pursuit at 6 s with 0.125 left and 0.140 right](preview/mir-125-140-chase.png)

### Coastal flight from 0.125

[20 s film](video/mir-125-140-coast.mp4?raw=1) · [Full PNG pair at 3.9 s](preview/mir-125-140-coast.png)

Compare the headlands, landing and workshops at the inlet, the rhythm of the blocks at 3.9 s, then the street and windows at 6.5 s. Follow the sun path past the breakwater to 17 s.

More stills at [0.6 s](preview/mir-125-140-coast-0.6.png) · [11.5 s](preview/mir-125-140-coast-11.5.png).

![Coastal flight at 3.9 s with 0.125 left and 0.140 right](preview/mir-125-140-coast.png)

### Ice Run from 0.125

[20 s film](video/mir-125-140-rally.mp4?raw=1) · [Full PNG pair at 9.5 s](preview/mir-125-140-rally.png)

Follow the left stand at 8.1 s, the polished ruts at 9.5 s and the edge of the car reflection at 10.4 s. Check the tire contact, plume and marker poles as dry snow returns.

More stills at [8.1 s](preview/mir-125-140-rally-8.1.png) · [10.4 s](preview/mir-125-140-rally-10.4.png) · [12.8 s](preview/mir-125-140-rally-12.8.png).

The primary still and its strict control check use 9.5 s. Three fresh attempts at 10.4 s stopped on the pressedIce toggle, with 2, 1 and 2 changed RGBA values, respectively, each one step apart. The first changed pixel in each case was (789, 653) at 1280 × 720. The extra 10.4 s still and that portion of the film come from the full run starting its control check at 9.5 s. They show the view, and do not certify an exact toggle at 10.4 s. See the separate [return diagnostics](#return-diagnostics).

![Ice Run at 9.5 s with 0.125 left and 0.140 right](preview/mir-125-140-rally.png)

## 0.140 desktop and input checks

The [0.140 offline gallery](https://github.com/Folkex/folkex-blender-studio/blob/d84fb9d48d165d4e2abb929f7980aa4fffa8e661/downloads/make-it-real-gallery.zip?raw=1) contains four self-contained WebGL demos and 109 lossless comparisons, including 104 release pairs and five earlier studies. The WebP pairs were compared to the PNGs channel by channel. The [comparison page](preview/mir-gallery140.png) links to films on GitHub. Extract the whole archive before opening index.html.

These runs used Windows, an RTX 2080 Super, Chrome 159.0.8154.113, Three.js r180 and a 1280 × 720 buffer. High, Low, Ultra and Medium ran in that order on the extracted build. Each measured 20 s at normal speed after 2 s of warm-up. Auto ran separately in a fresh browser. The intervals include browser scheduling. A late interval exceeds 1000/60 ms. Counts include all passes at 6 s. Whole-system CPU load can differ between these runs and the alternating pairs in the release records.

| Route | Preset | Median ms | p95 ms | Late / frames | Draws | Triangles | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | High | 6.6 | 9.9 | 2 / 3270 | 206 | 2,441,895 | 40.6% |
| Mountain pursuit | Low | 3.3 | 6.7 | 1 / 5277 | 74 | 523,861 | 50.6% |
| Mountain pursuit | Ultra | 9.9 | 13.4 | 25 / 2196 | 222 | 3,280,943 | 71.7% |
| Mountain pursuit | Medium | 6.7 | 10.1 | 18 / 2948 | 132 | 1,357,590 | 82.6% |
| Mountain pursuit | Auto (high 2296) | 6.8 | 13.3 | 19 / 2296 | — | — | — |
| Coastal flight | High | 7.1 | 13.4 | 58 / 2258 | 253 | 1,050,830 | 91% |
| Coastal flight | Low | 3.4 | 10 | 47 / 3734 | 49 | 113,218 | 95.7% |
| Coastal flight | Ultra | 10 | 16.6 | 85 / 1821 | 253 | 1,267,910 | 98.5% |
| Coastal flight | Medium | 6.7 | 13.3 | 26 / 2470 | 170 | 679,914 | 94.8% |
| Coastal flight | Auto (medium 598, high 1384) | 7.1 | 13.4 | 55 / 1982 | — | — | — |
| Ice Run | High | 6.7 | 13.3 | 45 / 2441 | 307 | 2,368,657 | 93.8% |
| Ice Run | Low | 4.9 | 7.1 | 13 / 3835 | 72 | 501,639 | 94% |
| Ice Run | Ultra | 6.7 | 13.3 | 27 / 2554 | 307 | 3,870,284 | 88.8% |
| Ice Run | Medium | 6.7 | 10.7 | 25 / 2585 | 243 | 1,539,442 | 97.3% |
| Ice Run | Auto (high 2779) | 6.7 | 10.2 | 18 / 2779 | — | — | — |

The [0.125 measurements](#0125-desktop-and-input-checks) were recorded in an earlier session. Compare versions using the paired High runs above. The click-to-play films have fixed playback speed and cannot indicate frame cost.

### Two-minute automatic runs

Each row is one 20 s period after 2 s of warm-up. All three tests used the extracted gallery. Each boundary records whole-system CPU counters, sampled asynchronously without collecting individual process details. The earlier [source run](#v140) recorded p95 values of 20.0, 43.5, 16.7, 20.0, 16.6 and 26.7 ms. It had no per-window CPU sampling. The worst window ran at Low throughout. The initial page load timed out at 30 seconds before playback. Navigation was allowed up to 120 seconds on retry, without changing any timing or pixel criteria. Each returned to the starting pose. Memory observations count instance buffers and renderer resource entries. They exclude framebuffer storage, driver overhead and other process memory.

| Route | End s | p95 ms | Late / frames | Tiers | Instance bytes | Geometries | Textures | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 20 | 10 | 0 / 2888 | high 2888 | 59,435,860 | 82 | 22 | 53.4% |
| Mountain pursuit | 40 | 10.1 | 4 / 2749 | high 2749 | 59,435,860 | 82 | 22 | 46.1% |
| Mountain pursuit | 60 | 13.4 | 8 / 2231 | high 2231 | 59,435,860 | 82 | 22 | 71.6% |
| Mountain pursuit | 80 | 13.4 | 47 / 2100 | high 2100 | 59,435,860 | 82 | 22 | 74.9% |
| Mountain pursuit | 100 | 13.3 | 5 / 2467 | high 2467 | 59,435,860 | 82 | 22 | 67.5% |
| Mountain pursuit | 120 | 13.3 | 19 / 2318 | high 2318 | 59,435,860 | 82 | 22 | 71% |
| Coastal flight | 20 | 13.5 | 53 / 1878 | medium 958, high 920 | 10,597,940 | 115 | 24 | 94.8% |
| Coastal flight | 40 | 13.4 | 34 / 2138 | high 2138 | 10,597,940 | 115 | 24 | 90.4% |
| Coastal flight | 60 | 16.3 | 67 / 1884 | high 1884 | 10,597,940 | 115 | 24 | 99.2% |
| Coastal flight | 80 | 16.6 | 85 / 1904 | high 1778, medium 126 | 10,597,940 | 115 | 24 | 92.4% |
| Coastal flight | 100 | 13.4 | 42 / 2246 | medium 594, high 1652 | 10,597,940 | 115 | 24 | 89.6% |
| Coastal flight | 120 | 13.3 | 15 / 2311 | high 2311 | 10,597,940 | 115 | 24 | 85.2% |
| Ice Run | 20 | 16.6 | 83 / 1685 | high 3, medium 1680, low 2 | 1,996,992 | 83 | 17 | 96.8% |
| Ice Run | 40 | 10.1 | 36 / 2758 | low 478, medium 420, high 1860 | 1,996,992 | 83 | 17 | 84.4% |
| Ice Run | 60 | 13.3 | 59 / 2512 | high 2512 | 1,996,992 | 83 | 17 | 92.9% |
| Ice Run | 80 | 13.4 | 71 / 2383 | high 2383 | 1,996,992 | 83 | 17 | 91.8% |
| Ice Run | 100 | 10.1 | 19 / 2842 | high 2842 | 1,996,992 | 83 | 17 | 82.6% |
| Ice Run | 120 | 16.7 | 146 / 2537 | high 63, medium 314, low 2160 | 1,996,992 | 83 | 17 | 100% |

1 of 18 periods exceeded 16.67 ms at p95. Individual frames still missed the deadline. These runs cannot establish a locked 60 fps.

Switching to the original and back can initialize extra resources. Counts on return follow.

| Route | Geometries | Textures | Instance bytes |
| --- | --- | --- | --- |
| Mountain pursuit | 395 | 24 | 59,435,860 |
| Coastal flight | 164 | 25 | 10,597,940 |
| Ice Run | 88 | 17 | 1,996,992 |

### Steering and layout

The offline tests exercised touch steering and release in Chrome in both orientations, the HUD and mode boxes, layer labels and buttons at least 44 CSS pixels across. Viewport sizes were 360 × 800, 390 × 844 and 844 × 390 CSS pixels. Portrait samples show [Mountain pursuit](preview/mir-140-input-chase.png) · [Coastal flight](preview/mir-140-input-coast.png) · [Ice Run](preview/mir-140-input-rally.png). Landscape samples show [Mountain pursuit](preview/mir-140-input-chase-landscape.png) · [Coastal flight](preview/mir-140-input-coast-landscape.png) · [Ice Run](preview/mir-140-input-rally-landscape.png). These were emulated layouts. Sustained performance, temperature and controls on physical phones remain untested.

### Return diagnostics

On the extracted gallery, the strict 7 s test passed on all routes in three configurations. Each route ran in its own browser with no additional warm-up, then in its own browser after 40 redraws, then in one shared browser with 40 redraws per route. Each test exercised all four fixed presets, checked the gameplay state through the layer switches, visited the original view and compared the returned pixels after 4.9, 13 and 16.7 s. There were 65 switches for the pursuit, 63 for the port and 44 for the rally.

The separate frame probes below record every difference. The release checks still require exact control recovery. A successful return in one browser does not guarantee identical pixels in a fresh run.

- **Mountain pursuit.** With the camera fixed at 7 s, 17 of 64 redraws differed from the first image. The first 17 comparisons each differed at 1,236 RGBA values by one 8-bit step. The remaining 47 matched. A separate fresh session with stationary, switch and return checks matched on all 77 comparisons. The 0.129 study also recorded 1,220 single-step differences on one return. The [cumulative test](#mountain-pursuit-from-0125) recorded a smaller difference. Changes can occur without moving the vehicle or toggling a layer.
- **Ice Run.** Run the [ice probe](../examples/make-it-real/README.md#rebuild-the-0140-evidence) at 10.4 s on High. Warm up with 40 draws in each configuration. For each of 12 iterations compare a stationary redraw, then switch `pressedIce` off and back on and compare again. The isolated run used the packaged demo. The [cumulative film runner](#ice-run-from-0125) loads two versions in the same page and produced different results.

| Layer disabled during probe | Stationary differences / 12 | Toggle differences / 12 | Largest channel step |
| --- | ---: | ---: | ---: |
| None at start | 0 | 0 | 0 |
| Spray | 0 | 0 | 0 |
| Reflection | 0 | 0 | 0 |
| Motion blur | 0 | 0 | 0 |
| Wheel contact and split plumes | 7 | 8 | 1 |
| Shadows | 0 | 0 | 0 |
| None at end | 0 | 0 | 0 |

The differing frames in the isolated ice probe changed at most two values, with a first recorded location of (784, 664). Both full-effect runs matched. No state change accompanied the pixel differences. This does not isolate a single cause. Repeat on another GPU and driver before relying on pixel-exact capture.

### Resources and geometry

In the pursuit at 6 s, the first original and enhanced cycle increased renderer counts from 73 geometries and 22 textures to 386 and 24. All 12 cycles returned to the same pose and counts including 58,648,804 instance bytes. In the three separate two-minute trials, the instance byte counts stayed flat across all six windows on each route. These checks cover the observed intervals only.

- The bank check found 10,946 supported rock placements across the two geometry levels. The closest measured offset was 26.17 m. All 15,824 mountain planting points were within 0.15 mm of the sampled full-resolution banks.
- The port check found 247 tidal groups. Across 106,941 inlet station samples the nearest sampled edge was 43.43 m from the center. The smallest sampled vertical bridge clearance was 1.84 m.
- The winter bank check found no unsupported roots among 1,760 trees.
- The JavaScript suite passed all 155 tests. Python reported 161 tests with seven skips and no failures. Four optional camera checks need OpenCV and three effects checks need the local VDA runtime. All three install archives passed the package check.

The paired tests cover the original demo routes. They do not establish collision or race timing parity in another host. The [host checklist](../examples/make-it-real/README.md#using-make-it-real-0140-in-a-host) covers how to repeat the checks with live input and an independent simulation. No physical phone or external gameplay host was used.

<a id="v141"></a>

## 0.141.0 · Undercut walls at river level

**[chase · 20 s comparison video](video/mir-141.mp4?raw=1)** · 0.140.0 → 0.141.0 · Still at 0.4 s.

Twelve bedrock spurs extend into the lower valley. Recessed toes, projecting lips and sloping caps cast shadows and appear in the water. Watch the near right wall at 0.4 s and the target at 6 s. The first lip profiles still repeat along the bank.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.140.0 | 10.3 | 16.6 | 80 / 1747 | 3,131,344 | 218 | 89.0% |
| 0.141.0 | 9.9 | 13.4 | 9 / 2203 | 3,171,664 | 221 | 71.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.140.0 | 1 | 9.9 | 20.0 | 212 / 2018 | 86.1% |
| 0.140.0 | 2 | 10.0 | 13.4 | 23 / 1912 | 80.2% |
| 0.140.0 | 3 | 10.3 | 16.6 | 80 / 1747 | 89.0% |
| 0.141.0 | 1 | 6.7 | 10.1 | 1 / 2754 | 62.1% |
| 0.141.0 | 2 | 10.0 | 13.5 | 59 / 2056 | 80.1% |
| 0.141.0 | 3 | 9.9 | 13.4 | 9 / 2203 | 71.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (705 frames) · Medium 10.0 ms (624 frames) · High 16.6 ms (361 frames) · Ultra 16.7 ms (315 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 110 late intervals in 1652. Tier counts {'high': 1652}.

[4.9 s](preview/mir-141-at-4.9.png) · [6 s](preview/mir-141-at-6.png) · [16.7 s](preview/mir-141-at-16.7.png) · [Clay 4.9 s on 0.140](preview/mir-141-clay-4.9-0.png) · [Clay 4.9 s on 0.141](preview/mir-141-clay-4.9-1.png) · [Outline 6 s on 0.140](preview/mir-141-outline-6-0.png) · [Outline 6 s on 0.141](preview/mir-141-outline-6-1.png) · [Depth 6 s on 0.140](preview/mir-141-depth-6-0.png) · [Depth 6 s on 0.141](preview/mir-141-depth-6-1.png)

At 0.4 s, 88,894 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The added mesh contains 13,440 triangles before extra passes. The river test checks every triangle against the 22 m exclusion on both sides, allowing for curvature between vertices. The test covers this route. Existing planting and rock anchors stay on the original terrain. Check for stems passing through the new rock when adapting the sites. The water and directional shadow passes see the same wall geometry.

The light background fraction in the upper 240 rows of the 1280 × 720 outline views measures the opening between the upper slopes. Threshold the green channel at 128. The study excludes instances, small meshes and custom shaders. The final column counts pixels with any RGB change in the lower right quarter of the untextured clay view.

| Route time | 0.140 | 0.141 | Changed lower right pixels |
| --- | ---: | ---: | ---: |
| 0.4 s | 41.26% | 41.25% | 131,359 |
| 4.9 s | 36.70% | 36.67% | 141,076 |
| 5.75 s | 43.87% | 43.87% | 1,006 |
| 6 s | 46.74% | 46.74% | 2,054 |
| 6.25 s | 47.25% | 47.25% | 4,401 |
| 16.7 s | 37.13% | 36.92% | 126,194 |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 18 / 2079 | medium 367, high 1712 | 59,416,404 |
| 40 | 13.4 | 25 / 2060 | high 2060 | 59,494,228 |
| 60 | 13.6 | 55 / 1761 | high 1761 | 59,494,228 |
| 80 | 16.8 | 157 / 1496 | high 1247, medium 249 | 59,494,228 |
| 100 | 16.2 | 68 / 1929 | medium 411, high 1518 | 59,513,684 |
| 120 | 13.4 | 21 / 2324 | high 2324 | 59,513,684 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `riverScarps` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check141 d84fb9d48d16 0.141.0 0.4 riverScarps`.

![Undercut walls at river level at 0.4 s, 0.140.0 left and 0.141.0 right](preview/mir-141.png)

<a id="v142"></a>

## 0.142.0 · Oblique fractures and anchored rubble

**[chase · 20 s comparison video](video/mir-142.mp4?raw=1)** · 0.141.0 → 0.142.0 · Still at 9.8 s.

Opposing joint directions interrupt the arch of each river spur. Larger blocks and smaller chips break the foot of the wall. Look below the right wing at 9.8 s and follow the broken foot of the next wall. The pale fallen rock still contrasts strongly with the brown parent face.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.141.0 | 10.0 | 13.4 | 22 / 2055 | 2,470,065 | 216 | 75.5% |
| 0.142.0 | 6.8 | 13.3 | 11 / 2346 | 2,812,965 | 219 | 66.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.141.0 | 1 | 9.9 | 13.3 | 9 / 2318 | 77.0% |
| 0.141.0 | 2 | 10.0 | 13.4 | 22 / 2055 | 75.5% |
| 0.141.0 | 3 | 10.0 | 16.6 | 60 / 1881 | 81.7% |
| 0.142.0 | 1 | 9.8 | 13.3 | 8 / 2348 | 69.3% |
| 0.142.0 | 2 | 6.8 | 13.3 | 11 / 2346 | 66.9% |
| 0.142.0 | 3 | 10.0 | 13.4 | 27 / 2068 | 75.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (525 frames) · Medium 10.1 ms (517 frames) · High 16.7 ms (339 frames) · Ultra 16.7 ms (364 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 69 late intervals in 1700. Tier counts {'high': 1700}.

[0.4 s](preview/mir-142-at-0.4.png) · [2.6 s](preview/mir-142-at-2.6.png) · [16.7 s](preview/mir-142-at-16.7.png) · [Clay 4.9 s on 0.141](preview/mir-142-clay-4.9-0.png) · [Clay 4.9 s on 0.142](preview/mir-142-clay-4.9-1.png) · [Outline 6 s on 0.141](preview/mir-142-outline-6-0.png) · [Outline 6 s on 0.142](preview/mir-142-outline-6-1.png) · [Depth 6 s on 0.141](preview/mir-142-depth-6-0.png) · [Depth 6 s on 0.142](preview/mir-142-depth-6-1.png) · [0.141 depth at 0.4 s](preview/mir-142-debris-0.4-0.png) · [0.142 depth with fragments at 0.4 s](preview/mir-142-debris-0.4-1.png)

At 9.8 s, 91,343 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The geometry tests cover both wall variants, 635 fragment anchors within 1 mm of a face, and channel offsets at every transformed fragment vertex. A single additional instance batch is drawn in three passes at the main still. This costs 342,900 submitted triangles there. The debris depth view includes this batch and omits unrelated instanced objects. In [0.154](#v154) the depth shader was corrected to apply each instance transform. The linked 0.142 depth view was regenerated from the recorded revisions. The full-colour pair and the 0.141 depth view matched the original pixels exactly.

The light background fraction in the upper 240 rows of the 1280 × 720 outline views measures the opening between the upper slopes. Threshold the green channel at 128. The study excludes instances, small meshes and custom shaders. The final column counts pixels with any RGB change in the lower right quarter of the untextured clay view.

| Route time | 0.141 | 0.142 | Changed lower right pixels |
| --- | ---: | ---: | ---: |
| 0.4 s | 41.25% | 41.26% | 133,400 |
| 4.9 s | 36.67% | 36.69% | 142,580 |
| 5.75 s | 43.87% | 43.87% | 945 |
| 6 s | 46.74% | 46.74% | 2,122 |
| 6.25 s | 47.25% | 47.25% | 4,674 |
| 16.7 s | 36.92% | 37.04% | 132,019 |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 16 / 2221 | high 2221 | 59,484,120 |
| 40 | 13.3 | 3 / 2558 | high 2558 | 59,484,120 |
| 60 | 16.6 | 72 / 1637 | high 1637 | 59,484,120 |
| 80 | 13.5 | 39 / 1798 | high 1798 | 59,484,120 |
| 100 | 13.4 | 11 / 2118 | high 2118 | 59,484,120 |
| 120 | 16.7 | 106 / 2035 | high 896, medium 1139 | 59,561,944 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bankJoints` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check142 539ac14a7f6d 0.142.0 9.8 bankJoints`.

![Oblique fractures and anchored rubble at 9.8 s, 0.141.0 left and 0.142.0 right](preview/mir-142.png)

<a id="v143"></a>

## 0.143.0 · Shared mineral beds and damp edges

**[chase · 20 s comparison video](video/mir-143.mp4?raw=1)** · 0.142.0 → 0.143.0 · Still at 16.7 s.

Wall faces and loose fragments now sample one inclined mineral field. Soil and moss collect on upward ledges. Water darkens the rock and changes the width of its highlights. Compare the shadowed left bank with the right ledges at 16.7 s. The toe and broken fragments read more consistently. Some grassy patches remain bright at the opening.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.142.0 | 10.0 | 13.5 | 59 / 1955 | 3,052,143 | 230 | 66.2% |
| 0.143.0 | 10.0 | 16.6 | 71 / 1844 | 3,052,143 | 230 | 80.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.142.0 | 1 | 10.0 | 13.5 | 49 / 1875 | 88.8% |
| 0.142.0 | 2 | 10.0 | 13.5 | 59 / 1955 | 66.2% |
| 0.142.0 | 3 | 10.0 | 13.5 | 45 / 1916 | 74.1% |
| 0.143.0 | 1 | 9.9 | 13.4 | 14 / 2196 | 75.1% |
| 0.143.0 | 2 | 10.0 | 16.6 | 71 / 1844 | 80.5% |
| 0.143.0 | 3 | 10.0 | 16.6 | 74 / 1829 | 79.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (645 frames) · Medium 13.3 ms (446 frames) · High 16.7 ms (301 frames) · Ultra 20.0 ms (296 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 85 late intervals in 1751. Tier counts {'high': 1751}.

[0.4 s](preview/mir-143-at-0.4.png) · [6 s](preview/mir-143-at-6.png) · [Stone albedo](preview/mir-143-albedo-16.7.png) · [World normals](preview/mir-143-normal-16.7.png) · [Roughness](preview/mir-143-roughness-16.7.png) · [0.143 without ground cover on the right](preview/mir-143-bare.png)

At 16.7 s, 227,949 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

All 15 JPEG inputs for Rock Face 03, Rocky Terrain 02 and Sandy Gravel 02 matched their source digests. At 16.7 s the right bank review area spans x 560–959 and y 150–499 per 960 × 540 view. Pixels with green above 102, more than 8 above red and more than 40 above blue fell from 1,519 to 705. Disabling the new view’s ground cover leaves 480. The mask tracks a color range and cannot identify plants by itself. Both views submit the same number of triangles and draws at this pose.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.6 | 88 / 1841 | high 1121, medium 720 | 59,556,320 |
| 40 | 16.8 | 207 / 1584 | high 1044, medium 540 | 59,561,944 |
| 60 | 16.7 | 117 / 1917 | high 338, medium 1579 | 59,561,944 |
| 80 | 16.7 | 138 / 1695 | medium 701, high 994 | 59,561,944 |
| 100 | 16.7 | 182 / 1721 | high 686, medium 1035 | 59,561,944 |
| 120 | 16.7 | 193 / 1690 | medium 1005, high 685 | 59,561,944 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `riverFinish` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check143 afe6c4f7038e 0.143.0 16.7 riverFinish`.

![Shared mineral beds and damp edges at 16.7 s, 0.142.0 left and 0.143.0 right](preview/mir-143.png)

<a id="v144"></a>

## 0.144.0 · Uneven branch tips and crown gaps

**[chase · 20 s comparison video](video/mir-144.mp4?raw=1)** · 0.143.0 → 0.144.0 · Still at 0.4 s.

Near conifers flex away from the trunk by branch depth and tree position. Small clustered openings separate the needle sprays as a tree passes the wing. Inspect the pine on the right at 0.4 s with motion blur disabled, then watch the approach to 4.9 s. Tall distant crowns still simplify.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.143.0 | 13.3 | 16.7 | 199 / 1435 | 3,514,564 | 224 | 100.0% |
| 0.144.0 | 13.4 | 19.9 | 299 / 1398 | 3,514,564 | 224 | 99.8% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.143.0 | 1 | 13.3 | 16.7 | 125 / 1582 | 99.6% |
| 0.143.0 | 2 | 13.3 | 16.7 | 199 / 1435 | 100.0% |
| 0.143.0 | 3 | 13.3 | 16.7 | 134 / 1485 | 99.3% |
| 0.144.0 | 1 | 13.4 | 19.9 | 299 / 1398 | 99.8% |
| 0.144.0 | 2 | 13.3 | 16.8 | 228 / 1427 | 99.9% |
| 0.144.0 | 3 | 13.4 | 20.0 | 302 / 1348 | 99.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 20.1 ms (359 frames) · Medium 16.7 ms (369 frames) · High 20.0 ms (255 frames) · Ultra 20.1 ms (239 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 93 late intervals in 1961. Tier counts {'high': 161, 'medium': 1800}.

[2.6 s](preview/mir-144-at-2.6.png) · [4.9 s](preview/mir-144-at-4.9.png) · [0.4 s without blur](preview/mir-144-sharp-0.4.png) · [2.6 s without blur](preview/mir-144-sharp-2.6.png) · [4.9 s without blur](preview/mir-144-sharp-4.9.png)

At 0.4 s, 22,660 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The branch pass reuses the existing planted matrices, branch meshes and depth material. The still has the same draw and triangle counts on both sides. The fragment test adds shader work even when the geometry counts stay fixed.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 87 / 1602 | high 1602 | 59,484,120 |
| 40 | 13.4 | 18 / 2101 | high 2101 | 59,484,120 |
| 60 | 13.4 | 10 / 2266 | high 2266 | 59,484,120 |
| 80 | 13.3 | 5 / 2455 | high 2455 | 59,484,120 |
| 100 | 16.7 | 115 / 1725 | high 1725 | 59,484,120 |
| 120 | 16.7 | 153 / 1491 | high 1491 | 59,484,120 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sprayDepth` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check144 cd7e218ecf11 0.144.0 0.4 sprayDepth`.

![Uneven branch tips and crown gaps at 0.4 s, 0.143.0 left and 0.144.0 right](preview/mir-144.png)

<a id="v145"></a>

## 0.145.0 · Broken moss cushions and sheltered ground cover

**[chase · 20 s comparison video](video/mir-145.mp4?raw=1)** · 0.144.0 → 0.145.0 · Still at 6 s.

Short moss clusters break up the bright pads under the pines. Brush gathers in damp patches and thins over open chutes. Leaf litter darkens sheltered shelves. Watch the right bank at 6 s. The large yellow-green wedges give way to darker, irregular ground cover. Look for exposed ground as the bank turns at 16.7 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.144.0 | 9.9 | 13.4 | 20 / 2276 | 2,825,115 | 212 | 68.9% |
| 0.145.0 | 9.9 | 13.3 | 8 / 2290 | 2,903,261 | 212 | 64.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.144.0 | 1 | 13.3 | 16.7 | 158 / 1677 | 90.0% |
| 0.144.0 | 2 | 6.7 | 13.3 | 8 / 2470 | 62.7% |
| 0.144.0 | 3 | 9.9 | 13.4 | 20 / 2276 | 68.9% |
| 0.145.0 | 1 | 13.3 | 16.7 | 243 / 1465 | 97.2% |
| 0.145.0 | 2 | 6.7 | 13.3 | 1 / 2394 | 72.5% |
| 0.145.0 | 3 | 9.9 | 13.3 | 8 / 2290 | 64.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (698 frames) · Medium 10.0 ms (571 frames) · High 13.4 ms (442 frames) · Ultra 16.6 ms (365 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 25 late intervals in 1983. Tier counts {'high': 1983}.

[4.9 s](preview/mir-145-at-4.9.png) · [9.8 s](preview/mir-145-at-9.8.png) · [16.7 s](preview/mir-145-at-16.7.png) · [0.145 with cover off at 16.7 s](preview/mir-145-bare.png)

At 6 s, 70,626 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Using the 0.143 color mask on the same right-hand rectangle at 6 s, 6,024 pixels in 0.144 and 878 in 0.145 fall in the bright green range. At 16.7 s the count changes from 909 to 679. Lighting, motion and projected area all affect these counts. The planted surface check measures full-resolution support independently. The independent geometry check sampled 87,776 new ground-cover pivots and 15,824 mountain tree roots. Maximum distances to the detailed bank were 0.156 and 0.148 mm respectively, rounded up. Desktop touch layout and orientation checks passed.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 11 / 2298 | high 2298 | 66,155,096 |
| 40 | 13.3 | 7 / 2318 | high 2318 | 66,155,096 |
| 60 | 13.3 | 6 / 2413 | high 2413 | 66,155,096 |
| 80 | 13.3 | 11 / 2393 | high 2393 | 66,155,096 |
| 100 | 16.6 | 79 / 1915 | high 1915 | 66,155,096 |
| 120 | 16.7 | 225 / 1462 | high 1462 | 66,155,096 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `forestEdge` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check145 81d3e045c96a 0.145.0 6 forestEdge`.

![Broken moss cushions and sheltered ground cover at 6 s, 0.144.0 left and 0.145.0 right](preview/mir-145.png)

<a id="v146"></a>

## 0.146.0 · Wave-cut steps at the harbour mouth

**[coast · 20 s comparison video](video/mir-146.mp4?raw=1)** · 0.145.0 → 0.146.0 · Still at 0.6 s.

Cracked aprons break the lower outline of both headlands. The sea leaves a darker splash zone and pale mineral deposits that vary with exposure. Trace the edge of the right headland at 0.6 s and the irregular light along the left bank at 1.5 s. The upper wall still has long bedding bands.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.145.0 | 10.0 | 13.4 | 26 / 2117 | 2,884,375 | 302 | 91.7% |
| 0.146.0 | 10.0 | 13.4 | 20 / 2077 | 2,920,895 | 306 | 97.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.145.0 | 1 | 10.0 | 13.4 | 26 / 2117 | 91.7% |
| 0.145.0 | 2 | 10.0 | 13.4 | 34 / 2093 | 96.9% |
| 0.145.0 | 3 | 6.6 | 10.0 | 3 / 3206 | 72.9% |
| 0.146.0 | 1 | 10.0 | 13.4 | 20 / 2077 | 97.1% |
| 0.146.0 | 2 | 10.0 | 13.4 | 37 / 1918 | 99.4% |
| 0.146.0 | 3 | 6.6 | 10.1 | 7 / 3102 | 68.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1176 frames) · Medium 6.8 ms (850 frames) · High 10.0 ms (749 frames) · Ultra 10.0 ms (750 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 9.9 ms with 1 late intervals in 3765. Tier counts {'high': 3765}.

[1.5 s](preview/mir-146-at-1.5.png) · [17 s](preview/mir-146-at-17.png) · [0.145 clay](preview/mir-146-clay-0.6-0.png) · [0.146 clay](preview/mir-146-clay-0.6-1.png)

At 0.6 s, 73,547 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Both the fixed render and its water pass use the same site geometry. The inlet test checks the new vertices and retains the sea-plane and aircraft envelope checks. The far exit at 17 s is included as a control. The two aprons add 5,940 and 5,016 vertices. Their closest horizontal distances to the channel centre were 45.91 and 44.44 m. The existing 247 tidal groups also retained the 43 m exclusion.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 9.9 | 2 / 3577 | high 3577 | 10,597,940 |
| 40 | 13.3 | 11 / 2472 | high 2472 | 10,597,940 |
| 60 | 13.4 | 28 / 2216 | high 2216 | 10,597,940 |
| 80 | 13.5 | 36 / 1206 | high 786, medium 420 | 10,597,940 |
| 100 | 13.4 | 35 / 1956 | high 1956 | 10,597,940 |
| 120 | 16.6 | 82 / 1771 | high 1771 | 10,597,940 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `seaSteps` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check146 bfbab2744a6b 0.146.0 0.6 seaSteps`.

![Wave-cut steps at the harbour mouth at 0.6 s, 0.145.0 left and 0.146.0 right](preview/mir-146.png)

<a id="v147"></a>

## 0.147.0 · Woodland walk and three stepped workshops

**[coast · 20 s comparison video](video/mir-147.mp4?raw=1)** · 0.146.0 → 0.147.0 · Still at 1.5 s.

A timber boardwalk follows the western rock edge into the existing landing. Three small sheds and planted decks ease the change from the conifers to the first block. Watch the left shore at 1.5 s. The first roof now appears before the original landing, followed by smaller roof breaks at the woodland edge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.146.0 | 10.0 | 16.5 | 71 / 1975 | 2,350,022 | 300 | 100.0% |
| 0.147.0 | 10.0 | 16.8 | 132 / 1828 | 2,359,742 | 306 | 100.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.146.0 | 1 | 10.0 | 16.6 | 95 / 1912 | 100.0% |
| 0.146.0 | 2 | 10.0 | 16.5 | 71 / 1975 | 100.0% |
| 0.146.0 | 3 | 10.0 | 13.4 | 43 / 1990 | 100.0% |
| 0.147.0 | 1 | 10.0 | 16.8 | 132 / 1828 | 100.0% |
| 0.147.0 | 2 | 10.0 | 16.8 | 128 / 1738 | 100.0% |
| 0.147.0 | 3 | 9.9 | 13.4 | 35 / 2215 | 96.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1065 frames) · Medium 10.0 ms (641 frames) · High 13.3 ms (516 frames) · Ultra 10.2 ms (564 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 12 late intervals in 2923. Tier counts {'high': 2923}.

[0.6 s](preview/mir-147-at-0.6.png) · [2.55 s](preview/mir-147-at-2.55.png)

At 1.5 s, 44,916 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The first arrangement passed the doorstep check but intersected the rock. The revised locations and footprints were captured again. The inlet check tests boxes enclosing all three buildings and overhangs against the bank and wave apron triangles. The separate walk test checks each threshold, the landing datum and the 43 m channel offset. This is a visual walkway, without new collision surfaces.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 9 / 2701 | high 2701 | 10,631,228 |
| 40 | 10.0 | 1 / 3009 | high 3009 | 10,631,228 |
| 60 | 10.1 | 9 / 2817 | high 2817 | 10,631,228 |
| 80 | 13.3 | 22 / 2738 | high 2738 | 10,631,228 |
| 100 | 13.2 | 19 / 2680 | high 2680 | 10,631,228 |
| 120 | 10.1 | 7 / 2813 | high 2813 | 10,631,228 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `ridgeWalk` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check147 7dafab47ec78 0.147.0 1.5 ridgeWalk`.

![Woodland walk and three stepped workshops at 1.5 s, 0.146.0 left and 0.147.0 right](preview/mir-147.png)

<a id="v148"></a>

## 0.148.0 · Working roofs, stepped towers and open courts

**[coast · 20 s comparison video](video/mir-148.mp4?raw=1)** · 0.147.0 → 0.148.0 · Still at 3.9 s.

Warehouse bays, office setbacks and marina courts now have distinct upper volumes. The original podiums, street openings and three navigation landmarks stay in place. Compare the warehouse roofs near the first crossing at 3.9 s. Follow the broad office steps and the open marina wings as the aircraft reaches the sea.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.147.0 | 10.0 | 13.4 | 33 / 1866 | 1,062,400 | 251 | 98.0% |
| 0.148.0 | 10.0 | 16.6 | 88 / 1880 | 1,040,860 | 251 | 99.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.1 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.147.0 | 1 | 6.7 | 10.2 | 5 / 2824 | 75.9% |
| 0.147.0 | 2 | 10.0 | 13.4 | 33 / 1866 | 98.0% |
| 0.147.0 | 3 | 10.0 | 16.5 | 68 / 1935 | 97.2% |
| 0.148.0 | 1 | 10.1 | 16.7 | 99 / 1727 | 99.2% |
| 0.148.0 | 2 | 10.0 | 16.6 | 88 / 1880 | 99.2% |
| 0.148.0 | 3 | 6.8 | 13.4 | 79 / 2325 | 89.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1089 frames) · Medium 9.9 ms (769 frames) · High 10.1 ms (654 frames) · Ultra 10.2 ms (542 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 2 late intervals in 3626. Tier counts {'high': 3626}.

[2.55 s](preview/mir-148-at-2.55.png) · [9.1 s](preview/mir-148-at-9.1.png) · [11.5 s](preview/mir-148-at-11.5.png) · [Arrival clay before](preview/mir-148-clay-3.9-0.png) · [Arrival clay after](preview/mir-148-clay-3.9-1.png) · [Exit silhouette before](preview/mir-148-outline-11.5-0.png) · [Exit silhouette after](preview/mir-148-outline-11.5-1.png)

At 3.9 s, 79,906 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The seeded plan changes 51 old port lots, 34 office lots and 40 marina lots. The massing test checks the same podium on each lot, supported upper centres and unchanged landmarks. Existing road and bridge paths are retained.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 2 / 3433 | high 3433 | 12,051,280 |
| 40 | 10.0 | 0 / 3600 | high 3600 | 12,051,280 |
| 60 | 10.0 | 1 / 3506 | high 3506 | 12,051,280 |
| 80 | 6.8 | 1 / 3794 | high 3794 | 12,051,280 |
| 100 | 10.1 | 7 / 3246 | high 3246 | 12,051,280 |
| 120 | 10.1 | 2 / 3221 | high 3221 | 12,051,280 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `yards` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check148 a5091cdf275d 0.148.0 3.9 yards`.

![Working roofs, stepped towers and open courts at 3.9 s, 0.147.0 left and 0.148.0 right](preview/mir-148.png)

<a id="v149"></a>

## 0.149.0 · Metal edges and weathered facade materials

**[coast · 20 s comparison video](video/mir-149.mp4?raw=1)** · 0.148.0 → 0.149.0 · Still at 6.5 s.

Concrete, clay masonry, anodized edges and glazing respond differently to the same sun. Narrow joints and runoff below sills fade as the bay grid becomes too small to resolve. Follow the dark trim on the right tower as it passes into shade. Check the cooler glass near the bridge and the warmer opaque strip beneath each floor.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.148.0 | 6.7 | 13.3 | 19 / 2708 | 1,043,870 | 253 | 74.7% |
| 0.149.0 | 6.7 | 13.3 | 27 / 2791 | 1,043,870 | 253 | 74.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.148.0 | 1 | 3.4 | 6.7 | 0 / 4179 | 57.7% |
| 0.148.0 | 2 | 6.7 | 13.3 | 19 / 2708 | 74.7% |
| 0.148.0 | 3 | 6.7 | 13.3 | 21 / 2402 | 86.1% |
| 0.149.0 | 1 | 6.6 | 10.0 | 0 / 3669 | 62.6% |
| 0.149.0 | 2 | 6.7 | 13.3 | 27 / 2791 | 74.4% |
| 0.149.0 | 3 | 10.0 | 16.6 | 78 / 1895 | 97.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (978 frames) · Medium 13.3 ms (510 frames) · High 13.4 ms (440 frames) · Ultra 16.7 ms (358 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.2 ms with 17 late intervals in 2902. Tier counts {'high': 2902}.

[3.9 s](preview/mir-149-at-3.9.png) · [5.8 s](preview/mir-149-at-5.8.png) · [Roughness at 3.9 s](preview/mir-149-roughness-3.9.png) · [Roughness at 6.5 s](preview/mir-149-roughness-6.5.png) · [World normals at 6.5 s](preview/mir-149-normals-6.5.png)

At 6.5 s, 82,011 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The new views isolate only the building material. Lighting, water, atmosphere and all non-facade objects remain visible. On distant blocks the change is deliberately subtle.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 2 / 2633 | high 2633 | 12,051,280 |
| 40 | 10.2 | 5 / 2944 | high 2944 | 12,051,280 |
| 60 | 10.1 | 0 / 2912 | high 2912 | 12,051,280 |
| 80 | 10.1 | 1 / 2872 | high 2872 | 12,051,280 |
| 100 | 10.0 | 1 / 3030 | high 3030 | 12,051,280 |
| 120 | 10.1 | 2 / 2821 | high 2821 | 12,051,280 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `skinWear` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check149 91a44bdf8402 0.149.0 6.5 skinWear`.

![Metal edges and weathered facade materials at 6.5 s, 0.148.0 left and 0.149.0 right](preview/mir-149.png)

<a id="v150"></a>

## 0.150.0 · Recessed suites and moving reflections

**[coast · 20 s comparison video](video/mir-150.mp4?raw=1)** · 0.149.0 → 0.150.0 · Still at 5.8 s.

Office windows share wider bays, blind heights and return walls by floor. Near glass blends the view into the surroundings at shallow angles and at the end of the district. Watch the left facade at 6.5 to 7.2 s. Track the reflection between panes and compare the warm suites on the right with the reflection view.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.149.0 | 6.7 | 13.2 | 10 / 2596 | 1,044,518 | 255 | 81.4% |
| 0.150.0 | 6.7 | 13.3 | 22 / 2474 | 1,044,518 | 255 | 83.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.149.0 | 1 | 6.7 | 13.2 | 10 / 2596 | 81.4% |
| 0.149.0 | 2 | 9.8 | 13.4 | 23 / 2312 | 92.5% |
| 0.149.0 | 3 | 6.7 | 10.1 | 1 / 2914 | 73.1% |
| 0.150.0 | 1 | 9.9 | 13.4 | 39 / 2162 | 93.8% |
| 0.150.0 | 2 | 6.7 | 13.3 | 22 / 2474 | 83.8% |
| 0.150.0 | 3 | 6.7 | 13.3 | 6 / 2559 | 83.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1052 frames) · Medium 10.0 ms (662 frames) · High 13.3 ms (503 frames) · Ultra 13.3 ms (541 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.6 ms with 39 late intervals in 2038. Tier counts {'high': 2038}.

[6.5 s](preview/mir-150-at-6.5.png) · [7.7 s](preview/mir-150-at-7.7.png) · [Rooms at 6.5 s](preview/mir-150-rooms-6.5.png) · [Reflections at 6.5 s](preview/mir-150-glints-6.5.png) · [Combined at 6.5 s](preview/mir-150-combined-6.5.png)

At 5.8 s, 6,561 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

A planar reference moved from x = 165 at 6.5 s to x = 32 at 7.1 s, then x = -5 at 7.2 s. Each of seven visible 17 by 17 pixel patches showed a change above one RGB step against windowView 3. The whole frame exceeded that threshold at 33 of 34 samples from 5.8 to 9.1 s. The peak at 7.6 s was one step. This test does not cover every exit angle.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.6 | 59 / 1288 | high 1286, medium 2 | 12,041,552 |
| 40 | 13.3 | 16 / 1389 | medium 538, high 851 | 12,051,280 |
| 60 | 13.4 | 28 / 2160 | high 2160 | 12,051,280 |
| 80 | 13.4 | 28 / 2181 | high 2181 | 12,051,280 |
| 100 | 16.0 | 68 / 1942 | high 1942 | 12,051,280 |
| 120 | 16.7 | 98 / 1954 | high 1086, medium 868 | 12,051,280 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `suiteLights` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check150 7278363293ca 0.150.0 5.8 suiteLights`.

![Recessed suites and moving reflections at 5.8 s, 0.149.0 left and 0.150.0 right](preview/mir-150.png)

<a id="v151"></a>

## 0.151.0 · Quay paving and shop thresholds

**[coast · 20 s comparison video](video/mir-151.mp4?raw=1)** · 0.150.0 → 0.151.0 · Still at 6.5 s.

The waterfront now has individual coping stones, paved walks, drainage slots, planted edges and entry paths that match the shop setback. At 2.55 s follow the warm path beyond the landing. At 6.5 s trace the paving and entrances under the first tower. At 9.1 s follow the lighter promenade around the planted beds.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.150.0 | 6.6 | 9.9 | 0 / 3790 | 1,043,870 | 253 | 49.7% |
| 0.151.0 | 6.6 | 10.0 | 1 / 3695 | 1,136,894 | 262 | 57.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.150.0 | 1 | 3.4 | 6.7 | 0 / 4247 | 51.8% |
| 0.150.0 | 2 | 6.6 | 9.9 | 0 / 3790 | 49.7% |
| 0.150.0 | 3 | 6.5 | 10.0 | 0 / 3798 | 41.6% |
| 0.151.0 | 1 | 6.6 | 10.0 | 1 / 3695 | 57.7% |
| 0.151.0 | 2 | 6.6 | 10.0 | 2 / 3518 | 58.2% |
| 0.151.0 | 3 | 6.5 | 9.9 | 0 / 3793 | 40.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1133 frames) · Medium 6.7 ms (873 frames) · High 6.8 ms (809 frames) · Ultra 6.8 ms (785 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 7 late intervals in 3442. Tier counts {'high': 3442}.

[2.55 s](preview/mir-151-at-2.55.png) · [9.1 s](preview/mir-151-at-9.1.png)

At 6.5 s, 11,384 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The revised lot plan has 29 entrance paths, 72 drain grates and 102 tree beds. An initial check found raised slab bottoms and buried edging. The revised parts pass all eleven waterfront tests, including the measured contact heights and the 59.5 to 68.5 m traffic exclusion on each side. The structures are visual only.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.7 | 2 / 3803 | high 3803 | 12,444,048 |
| 40 | 6.8 | 0 / 3989 | high 3989 | 12,444,048 |
| 60 | 6.8 | 0 / 3858 | high 3858 | 12,444,048 |
| 80 | 6.8 | 0 / 3948 | high 3948 | 12,444,048 |
| 100 | 6.8 | 0 / 3907 | high 3907 | 12,444,048 |
| 120 | 6.8 | 0 / 3891 | high 3891 | 12,444,048 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quayPaving` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check151 4a977dee0bd9 0.151.0 6.5 quayPaving`.

![Quay paving and shop thresholds at 6.5 s, 0.150.0 left and 0.151.0 right](preview/mir-151.png)

<a id="v152"></a>

## 0.152.0 · Rooted winter cuts and uneven snow loads

**[rally · 20 s comparison video](video/mir-152.mp4?raw=1)** · 0.151.0 → 0.152.0 · Still at 8.1 s.

Dark rock breaks through the road cut beneath uneven snow caps. More needles show through the windward edges and the snow load bends individual branch tips. Watch the left shoulder at 8.1 s and the dark outcrop to the right at 16.7 s. Compare the sharp shot with moving playback and check both marker lines.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.151.0 | 6.7 | 10.1 | 21 / 2984 | 2,415,940 | 307 | 83.9% |
| 0.152.0 | 6.6 | 10.0 | 9 / 3407 | 2,469,940 | 312 | 74.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.151.0 | 1 | 3.4 | 9.9 | 3 / 4343 | 64.4% |
| 0.151.0 | 2 | 6.7 | 10.1 | 21 / 2984 | 83.9% |
| 0.151.0 | 3 | 6.7 | 10.1 | 20 / 2985 | 82.0% |
| 0.152.0 | 1 | 3.4 | 6.7 | 1 / 4434 | 58.6% |
| 0.152.0 | 2 | 6.7 | 10.1 | 14 / 3018 | 83.0% |
| 0.152.0 | 3 | 6.6 | 10.0 | 9 / 3407 | 74.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (776 frames) · Medium 13.3 ms (599 frames) · High 13.4 ms (495 frames) · Ultra 13.3 ms (611 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 16 late intervals in 3016. Tier counts {'high': 3016}.

[5 s](preview/mir-152-at-5.png) · [16.7 s](preview/mir-152-at-16.7.png) · [Without velocity blur at 8.1 s](preview/mir-152-sharp-8.1.png) · [Without velocity blur at 5 s](preview/mir-152-sharp-5.png)

At 8.1 s, 167,753 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

A prototype checked the original centres alone. The corrected layout reserves the rotated radius and the shifted planting positions. The geometry check covers 149 blocks and both sets of 1,760 trunks. The shallowest centre is 9.58 cm below the snow. The smallest gap to a projected trunk cylinder is 8.48 cm. Vertices stay at least 6.04 m from the road centre in lateral coordinates. The face check subtracts a curvature allowance. These are static placement tests.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.8 | 0 / 4340 | high 4340 | 2,006,528 |
| 40 | 6.9 | 2 / 4130 | high 4130 | 2,006,528 |
| 60 | 9.9 | 9 / 3984 | high 3984 | 2,006,528 |
| 80 | 10.0 | 11 / 3560 | high 3560 | 2,006,528 |
| 100 | 10.0 | 12 / 3521 | high 3521 | 2,006,528 |
| 120 | 10.0 | 8 / 3465 | high 3465 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `cutBanks` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check152 de92f1b292d1 0.152.0 8.1 cutBanks`.

![Rooted winter cuts and uneven snow loads at 8.1 s, 0.151.0 left and 0.152.0 right](preview/mir-152.png)

<a id="v153"></a>

## 0.153.0 · Broken tread edges and canopy shade

**[rally · 20 s comparison video](video/mir-153.mp4?raw=1)** · 0.152.0 → 0.153.0 · Still at 9.5 s.

Wheel history and slip vary the banks of each rut. Frost interrupts the ice gloss and the road takes a cooler tint where the canopy blocks direct light. Watch the wheel marks and reflection between 8.1 and 10.4 s, then follow the return to snow at 12.8 s. The roughness view hides the mirror to expose the broken edges.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.152.0 | 6.6 | 10.1 | 11 / 3066 | 2,438,829 | 319 | 89.9% |
| 0.153.0 | 6.7 | 10.1 | 13 / 3039 | 2,438,829 | 319 | 89.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 1 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.152.0 | 1 | 6.6 | 10.1 | 11 / 3066 | 89.9% |
| 0.152.0 | 2 | 6.6 | 10.0 | 8 / 3361 | 77.4% |
| 0.152.0 | 3 | 6.7 | 10.1 | 19 / 2945 | 86.9% |
| 0.153.0 | 1 | 6.7 | 10.1 | 19 / 2903 | 93.0% |
| 0.153.0 | 2 | 6.7 | 10.1 | 13 / 3039 | 89.0% |
| 0.153.0 | 3 | 6.6 | 10.0 | 7 / 3350 | 77.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (934 frames) · Medium 13.4 ms (496 frames) · High 16.8 ms (401 frames) · Ultra 16.7 ms (389 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 33 late intervals in 2418. Tier counts {'high': 2418}.

[8.1 s](preview/mir-153-at-8.1.png) · [10.4 s](preview/mir-153-at-10.4.png) · [12.8 s](preview/mir-153-at-12.8.png) · [Roughness at 8.1 s](preview/mir-153-roughness-8.1.png) · [Roughness at 9.5 s](preview/mir-153-roughness-9.5.png) · [Roughness at 10.4 s](preview/mir-153-roughness-10.4.png) · [Sharp view at 10.4 s](preview/mir-153-sharp-10.4.png) · [Coasting](preview/mir-153-wheel-coast.png) · [Braking](preview/mir-153-wheel-brake.png) · [Steering](preview/mir-153-wheel-slip.png) · [Recovery](preview/mir-153-wheel-settled.png)

At 9.5 s, 196,148 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Live comparisons cover coasting, braking, steering and recovery. The slip values at the four captures were 0.144, 0.741, 0.792 and 0.202. The scripted comparison reported zero edge contacts for these four cases. The High still retained 319 calls and 2,438,829 submitted triangles. The sharp image disables the motion pass.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 1 / 3310 | high 3310 | 2,006,528 |
| 40 | 10.0 | 6 / 3547 | high 3547 | 2,006,528 |
| 60 | 10.0 | 9 / 3580 | high 3580 | 2,006,528 |
| 80 | 10.1 | 13 / 2990 | high 2990 | 2,006,528 |
| 100 | 10.0 | 10 / 3175 | high 3175 | 2,006,528 |
| 120 | 10.1 | 11 / 3049 | high 3049 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `treadBreak` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check153 98d097b2a980 0.153.0 9.5 treadBreak`.

![Broken tread edges and canopy shade at 9.5 s, 0.152.0 left and 0.153.0 right](preview/mir-153.png)

<a id="v154"></a>

## 0.154.0 · River fragment budgets and repeatability probes

**[chase · 20 s comparison video](video/mir-154.mp4?raw=1)** · 0.153.0 → 0.154.0 · Still at 0.4 s.

Small river fragments taper towards their anchors at distance. Near rocks retain their placements. A source-colour probe separates redraw differences from final screen changes. Inspect the nearest recess at 0.4 s and look down the bank towards the next bend. Follow the silhouette while the small debris fades and compare the depth views.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.153.0 | 6.7 | 13.3 | 4 / 2500 | 3,641,100 | 224 | 60.3% |
| 0.154.0 | 9.9 | 13.4 | 8 / 2247 | 3,361,920 | 224 | 73.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 228 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.153.0 | 1 | 9.9 | 13.3 | 10 / 2255 | 72.6% |
| 0.153.0 | 2 | 6.7 | 13.3 | 4 / 2500 | 60.3% |
| 0.153.0 | 3 | 6.7 | 13.3 | 3 / 2539 | 57.9% |
| 0.154.0 | 1 | 9.9 | 13.4 | 8 / 2247 | 73.4% |
| 0.154.0 | 2 | 9.9 | 13.4 | 13 / 2185 | 71.1% |
| 0.154.0 | 3 | 6.7 | 10.1 | 9 / 2774 | 38.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1048 frames) · Medium 6.8 ms (898 frames) · High 16.6 ms (557 frames) · Ultra 16.7 ms (489 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 5 late intervals in 2798. Tier counts {'high': 2798}.

[4.9 s](preview/mir-154-at-4.9.png) · [6 s](preview/mir-154-at-6.png) · [16.7 s](preview/mir-154-at-16.7.png) · [Depth before at 0.4 s](preview/mir-154-debris-0.4-0.png) · [Depth after at 0.4 s](preview/mir-154-debris-0.4-1.png) · [Depth before at 6 s](preview/mir-154-debris-6-0.png) · [Depth after at 6 s](preview/mir-154-debris-6-1.png)

At 0.4 s, 309 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

At 0.4 s the High batch submits 118 of 635 fragments. The total over all passes falls by 279,180 triangles at the same 224 draw calls. Across 480 sampled stations the mean active counts were 35.0, 43.0, 57.1 and 635 on Low through Ultra. All active transforms and colours recovered exactly in the CPU test.

The debris diagnostic now applies the instance matrix. Replaying the recorded [0.141](https://github.com/Folkex/folkex-blender-studio/tree/539ac14a7f6d00da8e407cbbba2c90448dc537f9) and [0.142](https://github.com/Folkex/folkex-blender-studio/tree/afe6c4f7038e93249ead34d59a90ca06a7d8e78c) sources corrected 9,990 pixels in the [0.142 auxiliary depth image](preview/mir-142-debris-0.4-1.png). The 0.141 depth image and the 0.142 main pair matched their originals exactly. The earlier depth shader drew local coordinates for this batch.

#### Independent 0.154 return checks

The source demos were built separately from the comparison bundles. After the preset sequence the first 7 s High reference failed strict recovery from 13 s in Mountain pursuit (1,452 RGBA values) and Coastal flight (32), each by one step. Ice Run passed. Separate warmed browsers passed all three. In a separate pursuit run, 64 of 64 stationary redraws differed from the first reference by 1,132 values each. A separate layer and seek run found 40 differences in 83 checks, with a peak of one step. The pose, HUD and pixel checks are independent.

At 7 s the isolation probe found 7,780 changed colour values before post-processing (maximum absolute change 0.001953125), with 330 one-step differences on screen after 40 redraws. This places some drift in the scene render or its inputs. The probe does not read depth. For a fresh browser per row, run diagnose-pixels.cjs with the extracted folder, chase, --isolate and --first=all or --first= followed by the layer key. The table counts final RGBA differences against the warmed 7 s reference.

| Disabled layer | Return from 4.9 s | From 13 s | From 16.7 s |
| --- | ---: | ---: | ---: |
| None, first | 1132 | 1132 | 1132 |
| river | 1327 | 1327 | 1327 |
| particles | 1134 | 1134 | 1134 |
| light | 0 | 0 | 0 |
| depthSun | 1386 | 1386 | 1386 |
| forest | 1098 | 1098 | 1098 |
| motion | 1207 | 1207 | 1207 |
| film | 0 | 0 | 0 |
| bankBudget | 1132 | 1132 | 1132 |
| None, repeat | 0 | 0 | 0 |

Removing light or film coincided with exact returns. The unmasked repeat was exact too. These samples do not identify a unique shader or guarantee cold repeatability. At 10.4 s the independent pressedIce check passed against 0.152. Both full 12-sample sets returned exactly. With contactWake disabled, nine stationary redraws and eight toggles differed. With shadows disabled, one of each differed. Peak screen error was one step. The separate source probe also saw seven colour differences at 10.4 s with no final RGB difference on its initial redraw check.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 5 / 3036 | high 3036 | 66,155,096 |
| 40 | 10.0 | 4 / 2838 | high 2838 | 66,155,096 |
| 60 | 10.0 | 5 / 2765 | high 2765 | 66,155,096 |
| 80 | 10.0 | 5 / 2757 | high 2757 | 66,155,096 |
| 100 | 10.1 | 5 / 2682 | high 2682 | 66,155,096 |
| 120 | 10.0 | 6 / 2702 | high 2702 | 66,155,096 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bankBudget` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check154 bf7bcc5feb4c 0.154.0 0.4 bankBudget`.

![River fragment budgets and repeatability probes at 0.4 s, 0.153.0 left and 0.154.0 right](preview/mir-154.png)

<a id="v155"></a>

## 0.155.0 · Route detail limits and the 124-pair gallery

**[chase · 20 s comparison video](video/mir-155.mp4?raw=1)** · 0.154.0 → 0.155.0 · Still at 6 s.

The three routes use projected distances for rock fragments, tree shadows, winter tips and facade detail. The quay reuses the full tile buffer and stops drawing the section behind the approach. Watch the lead aircraft through the opening at 6 s. Compare the nearest rocks at 0.4 and 4.9 s, then check the branch tips, glass and pavement in the additional routes.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.154.0 | 6.7 | 9.9 | 1 / 3061 | 2,605,721 | 212 | 29.6% |
| 0.155.0 | 6.7 | 9.9 | 2 / 3144 | 2,580,581 | 212 | 39.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1582 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.154.0 | 1 | 6.6 | 7.1 | 0 / 3227 | 32.6% |
| 0.154.0 | 2 | 6.7 | 9.9 | 1 / 3061 | 29.6% |
| 0.154.0 | 3 | 6.7 | 10.0 | 3 / 2919 | 33.4% |
| 0.155.0 | 1 | 6.7 | 9.9 | 2 / 3144 | 39.0% |
| 0.155.0 | 2 | 6.7 | 9.9 | 1 / 3167 | 34.5% |
| 0.155.0 | 3 | 6.7 | 10.0 | 1 / 2878 | 30.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1102 frames) · Medium 6.8 ms (956 frames) · High 16.6 ms (573 frames) · Ultra 16.7 ms (510 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 2 late intervals in 2851. Tier counts {'high': 2851}.

[0.4 s](preview/mir-155-at-0.4.png) · [4.9 s](preview/mir-155-at-4.9.png) · [16.7 s](preview/mir-155-at-16.7.png)

At 6 s, 64 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The High pursuit pose at 6 s uses 25,140 fewer submitted triangles at the same 212 calls. The additional [immediate checks](#additional-0154-to-0155-comparisons), [cumulative pairs and films](#from-0140-to-0155) and [extracted gallery results](#0155-desktop-and-input-checks) cover all three routes. The [host guide](../examples/make-it-real/README.md#using-make-it-real-0155-in-a-host) lists layer dependencies and rollback controls.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 13 / 2061 | high 2061 | 66,232,920 |
| 40 | 13.4 | 34 / 1877 | high 1877 | 66,232,920 |
| 60 | 13.4 | 7 / 2171 | high 2171 | 66,232,920 |
| 80 | 13.3 | 7 / 2358 | high 2358 | 66,232,920 |
| 100 | 13.4 | 7 / 2109 | high 2109 | 66,232,920 |
| 120 | 13.4 | 16 / 2144 | high 2144 | 66,232,920 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `routeFit` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check155 9212c3be44ca 0.155.0 6 routeFit`.

![Route detail limits and the 124-pair gallery at 6 s, 0.154.0 left and 0.155.0 right](preview/mir-155.png)

## Additional 0.154 to 0.155 comparisons

The [mountain test](#v155) uses the same protocol. Each additional route has three alternating pairs on High, with 20 s of playback after 2 s of warm-up. Each film has 480 matched frames. The geometry columns use the listed still pose. The middle p95 run per release is reported below. The two sides can have different system load.

### Coastal flight at 6.5 s

An initial per-piece distance limit removed part of a nearby tower grid. The corrected pass assigns every post, sill, fin and curved reveal to the same lot edge before filtering. The results below use the rebuilt coastal comparison.

[Matched still](preview/mir-155-coast.png) · [20 s film](video/mir-155-coast.mp4?raw=1) · 1,327 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.154 | 3.4 | 6.7 | 2 / 4338 | 262 | 1,136,894 | 41.7 | 25% |
| 0.155 | 3.4 | 6.7 | 0 / 4356 | 262 | 1,135,130 | 42.0 | 39.9% |

High p95 in milliseconds over all three pairs, 0.154 to 0.155. 6.7 → 6.7 · 6.7 → 6.7 · 6.7 → 6.7. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 3.5 · Medium 6.8 · High 6.8 · Ultra 6.8. Auto at normal speed recorded 6.7 ms at p95.

Stationary redraws after 40 draws changed 0 values (peak 0) and 0 values (peak 0), respectively. All three returns preserved the pose. All three pixel returns matched.

### Ice Run at 8.1 s

[Matched still](preview/mir-155-rally.png) · [20 s film](video/mir-155-rally.mp4?raw=1) · 15,242 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.154 | 6.6 | 10.0 | 14 / 3381 | 312 | 2,469,940 | 18.2 | 73% |
| 0.155 | 6.7 | 10.1 | 16 / 3000 | 312 | 2,339,958 | 18.2 | 80% |

High p95 in milliseconds over all three pairs, 0.154 to 0.155. 6.7 → 10.0 · 10.1 → 10.1 · 10.0 → 10.1. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 9.9 · Medium 10.0 · High 10.2 · Ultra 13.3. Auto at normal speed recorded 10.0 ms at p95.

Stationary redraws after 40 draws changed 0 values (peak 0) and 0 values (peak 0), respectively. All three returns preserved the pose. All three pixel returns matched.

## From 0.140 to 0.155

Each comparison below uses the same camera, seed, simulation, input tape, time and HUD in both builds. The left side uses [0.140.0](https://github.com/Folkex/folkex-blender-studio/tree/d84fb9d48d165d4e2abb929f7980aa4fffa8e661). The right side uses 0.155.0. The silent films run for 20 s at 24 fps, with 480 matched states per route. Frame timings are measured separately. See the [host guide and reproduction commands](../examples/make-it-real/README.md#using-make-it-real-0155-in-a-host).

### Mountain pursuit from 0.140

[20 s film](video/mir-140-155-chase.mp4?raw=1) · [Full PNG pair at 0.4 s](preview/mir-140-155-chase.png)

Follow the breaks in the right wall down to the water at 4.9 s. At 6 s check the river opening and the lead aircraft. Then trace the treeline, wet seams and snow through the turn at 16.7 s.

More stills at [4.9 s](preview/mir-140-155-chase-4.9.png) · [6 s](preview/mir-140-155-chase-6.png) · [16.7 s](preview/mir-140-155-chase-16.7.png).

The main pair differs at 205,179 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Mountain pursuit at 0.4 s with 0.140 left and 0.155 right](preview/mir-140-155-chase.png)

### Coastal flight from 0.140

[20 s film](video/mir-140-155-coast.mp4?raw=1) · [Full PNG pair at 3.9 s](preview/mir-140-155-coast.png)

Compare the headlands, landing and workshops at the inlet, the rhythm of the blocks at 3.9 s, then the street and windows at 6.5 s. Follow the sun path past the breakwater to 17 s.

More stills at [0.6 s](preview/mir-140-155-coast-0.6.png) · [1.5 s](preview/mir-140-155-coast-1.5.png) · [6.5 s](preview/mir-140-155-coast-6.5.png) · [11.5 s](preview/mir-140-155-coast-11.5.png).

The main pair differs at 124,261 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Coastal flight at 3.9 s with 0.140 left and 0.155 right](preview/mir-140-155-coast.png)

### Ice Run from 0.140

[20 s film](video/mir-140-155-rally.mp4?raw=1) · [Full PNG pair at 8.1 s](preview/mir-140-155-rally.png)

Follow the left stand at 8.1 s, the polished ruts at 9.5 s and the edge of the car reflection at 10.4 s. Check the tire contact, plume and marker poles as dry snow returns.

More stills at [9.5 s](preview/mir-140-155-rally-9.5.png) · [10.4 s](preview/mir-140-155-rally-10.4.png) · [12.8 s](preview/mir-140-155-rally-12.8.png).

The main pair differs at 352,091 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Ice Run at 8.1 s with 0.140 left and 0.155 right](preview/mir-140-155-rally.png)

## 0.155 desktop and input checks

The [offline gallery](https://github.com/Folkex/folkex-blender-studio/blob/cdb27def74a01259d65238593893f933fae06850/downloads/make-it-real-gallery.zip?raw=1) contains four self-contained WebGL demos and 124 lossless comparisons, including 119 release pairs and five earlier studies. The WebP pairs were compared to the PNGs channel by channel. The [comparison page](preview/mir-gallery155.png) links to films on GitHub. Extract the whole archive before opening index.html.

These runs used Windows, an RTX 2080 Super, Chrome 159.0.8154.113, Three.js r180 and a 1280 × 720 buffer. High, Low, Ultra and Medium ran in that order on the extracted build. Each measured 20 s at normal speed after 2 s of warm-up. Auto ran separately in a fresh browser. The intervals include browser scheduling. A late interval exceeds 1000/60 ms. Counts include all passes at 6 s. Whole-system CPU load can differ between these runs and the alternating pairs in the release records.

| Route | Preset | Median ms | p95 ms | Late / frames | Draws | Triangles | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | High | 6.7 | 13.3 | 3 / 2519 | 212 | 2,580,581 | 65.6% |
| Mountain pursuit | Low | 3.4 | 6.7 | 2 / 4277 | 76 | 549,901 | 62.6% |
| Mountain pursuit | Ultra | 9.9 | 13.3 | 12 / 2231 | 228 | 3,781,057 | 64.2% |
| Mountain pursuit | Medium | 6.6 | 10 | 2 / 3432 | 136 | 1,434,914 | 67.6% |
| Mountain pursuit | Auto (high 2595) | 6.7 | 13.3 | 2 / 2595 | — | — | — |
| Coastal flight | High | 6.7 | 13.3 | 16 / 2580 | 264 | 1,138,910 | 80.4% |
| Coastal flight | Low | 3.3 | 3.7 | 5 / 5667 | 49 | 112,374 | 67.2% |
| Coastal flight | Ultra | 6.7 | 10.1 | 1 / 2910 | 264 | 1,368,410 | 67.4% |
| Coastal flight | Medium | 6.5 | 9.9 | 2 / 3832 | 176 | 730,954 | 62.1% |
| Coastal flight | Auto (high 3010) | 6.6 | 10 | 5 / 3010 | — | — | — |
| Ice Run | High | 3.3 | 6.7 | 0 / 5365 | 312 | 2,304,325 | 35.8% |
| Ice Run | Low | 3.3 | 3.4 | 0 / 5945 | 73 | 510,819 | 35.7% |
| Ice Run | Ultra | 3.4 | 9.9 | 6 / 4141 | 312 | 3,916,184 | 56.8% |
| Ice Run | Medium | 3.4 | 6.7 | 0 / 4507 | 247 | 1,492,214 | 60.6% |
| Ice Run | Auto (high 5348) | 3.3 | 6.7 | 0 / 5348 | — | — | — |

The [0.140 measurements](#0140-desktop-and-input-checks) were recorded in an earlier session. Compare versions using the paired High runs above. The click-to-play films have fixed playback speed and cannot indicate frame cost.

### Two-minute automatic runs

Each row is one 20 s period after 2 s of warm-up. All three tests used the extracted gallery. Each boundary records whole-system CPU counters, sampled asynchronously without collecting individual process details. The [source replay](#v155) also covers six periods of Mountain pursuit. Each returned to the starting pose. Memory observations count instance buffers and renderer resource entries. They exclude framebuffer storage, driver overhead and other process memory.

| Route | End s | p95 ms | Late / frames | Tiers | Instance bytes | Geometries | Textures | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 20 | 10.1 | 4 / 2881 | high 2881 | 66,232,920 | 84 | 22 | 46.5% |
| Mountain pursuit | 40 | 10 | 5 / 3043 | high 3043 | 66,232,920 | 84 | 22 | 31.8% |
| Mountain pursuit | 60 | 10 | 5 / 2914 | high 2914 | 66,232,920 | 84 | 22 | 29.2% |
| Mountain pursuit | 80 | 10 | 5 / 2883 | high 2883 | 66,232,920 | 84 | 22 | 27.8% |
| Mountain pursuit | 100 | 10 | 4 / 2840 | high 2840 | 66,232,920 | 84 | 22 | 33.7% |
| Mountain pursuit | 120 | 10 | 2 / 2829 | high 2829 | 66,232,920 | 84 | 22 | 25.7% |
| Coastal flight | 20 | 10 | 8 / 2947 | high 2947 | 12,444,048 | 121 | 24 | 64.1% |
| Coastal flight | 40 | 13.3 | 9 / 2747 | high 2747 | 12,444,048 | 121 | 24 | 74% |
| Coastal flight | 60 | 13.2 | 5 / 2691 | high 2691 | 12,444,048 | 121 | 24 | 73.8% |
| Coastal flight | 80 | 9.9 | 1 / 3853 | high 3853 | 12,444,048 | 121 | 24 | 37.8% |
| Coastal flight | 100 | 6.8 | 4 / 3899 | high 3899 | 12,444,048 | 121 | 24 | 36.1% |
| Coastal flight | 120 | 6.8 | 0 / 3901 | high 3901 | 12,444,048 | 121 | 24 | 36% |
| Ice Run | 20 | 6.7 | 0 / 5425 | high 5425 | 2,006,528 | 84 | 17 | 31.5% |
| Ice Run | 40 | 6.7 | 0 / 5377 | high 5377 | 2,006,528 | 84 | 17 | 32.7% |
| Ice Run | 60 | 6.7 | 0 / 5248 | high 5248 | 2,006,528 | 84 | 17 | 35.2% |
| Ice Run | 80 | 6.7 | 0 / 5356 | high 5356 | 2,006,528 | 84 | 17 | 31.6% |
| Ice Run | 100 | 6.7 | 0 / 5398 | high 5398 | 2,006,528 | 84 | 17 | 30.9% |
| Ice Run | 120 | 6.7 | 2 / 4671 | high 4671 | 2,006,528 | 84 | 17 | 46.3% |

All 18 periods met the 16.67 ms p95 target. Individual frames still missed the deadline. These runs cannot establish a locked 60 fps.

Switching to the original and back can initialize extra resources. Counts on return follow.

| Route | Geometries | Textures | Instance bytes |
| --- | --- | --- | --- |
| Mountain pursuit | 397 | 24 | 66,232,920 |
| Coastal flight | 170 | 25 | 12,444,048 |
| Ice Run | 89 | 17 | 2,006,528 |

### Steering and layout

The offline tests exercised touch steering and release in Chrome in both orientations, the HUD and mode boxes, layer labels and buttons at least 44 CSS pixels across. Screenshots show [Mountain pursuit](preview/mir-155-input-chase.png) · [Coastal flight](preview/mir-155-input-coast.png) · [Ice Run](preview/mir-155-input-rally.png). These were emulated layouts. Sustained performance, temperature and controls on physical phones remain untested.

### Route controls and frame recovery in 0.155

The extracted 0.140 and 0.155 examples used an additional 1,200 live simulation steps per route. The input sequence exercised acceleration, braking and both directions of steering. The comparison checked the full controller state at every step, the camera, vehicle and HUD every half second across five settings, the time cap and the reset. See [the input test](../examples/make-it-real/verify-inputs.cjs).

| Demo | Steps | Checked views | Boundary contacts | Time cap |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 1200 | 40 | 77 | 20 s |
| Coastal flight | 1200 | 40 | 77 | 20 s |
| Ice Run | 1200 | 40 | 77 | 20 s |

Boundary contacts belong to the demo controller. A separate production game host and its collision shapes, race clock and network behaviour were unavailable. Physical phone performance and latency also remain unmeasured.

Cold tests compare the first High reference after switching presets. Warmed tests add 40 fixed-pose draws. Every strict run stops on its first mismatch. A channel value is one component of an 8-bit RGBA pixel. The independent checks below do not relax this criterion.

| Browser run | Strict result |
| --- | --- |
| Mountain pursuit cold | Exact |
| Coastal flight cold | 32 values after 13 s, peak 1 |
| Ice Run cold | Exact |
| Warmed, separate browsers | Exact |
| Warmed, shared browser | Exact |

| Pursuit test | Different | Checks | Most changed values | Peak step |
| --- | --- | --- | --- | --- |
| Static redraws at 7 s | 0 | 64 | 0 | 0 |
| Pursuit toggles, redraws and returns | 40 | 84 | 1135 | 1 |

The 10.4 s Ice Run test uses twelve consecutive samples per row and pairs every unchanged redraw with a pressedIce disable and restore. All samples retain the controller state. Layer masks are sequential in a single browser.

| Layer off | Static differences / 12 | Toggle differences / 12 | Peak step |
| --- | --- | --- | --- |
| Full start | 1 | 0 | 1 |
| spray | 0 | 0 | 0 |
| reflection | 0 | 0 | 0 |
| blur | 0 | 0 | 0 |
| contactWake | 7 | 5 | 1 |
| shadows | 0 | 0 | 0 |
| Full end | 0 | 0 | 0 |

The isolation probe reads colour before the final full-screen pass and again on screen. Cold counts compare a first draw with the result after forty more. The final columns count how often a stationary draw or a return from 4.9, 13 or 16.7 s differed from the warmed reference. The probe does not read depth and cannot attribute a one-step change to a specific driver or shader.

| Demo | Layer off | Cold scene values | Cold screen values | Scene misses / 4 | Screen misses / 4 | Restored screen differences |
| --- | --- | --- | --- | --- | --- | --- |
| Pursuit at 7 s | Full start | 21832 | 1831 | 3 | 3 | 5 |
| Pursuit at 7 s | bankBudget | 0 | 0 | 1 | 2 | 1823 |
| Pursuit at 7 s | particles | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | light | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | river | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | motion | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | film | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | Full end | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | Full start | 25 | 1 | 3 | 2 | 0 |
| Ice Run at 10.4 s | spray | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | reflection | 19 | 1 | 0 | 0 | 0 |
| Ice Run at 10.4 s | blur | 15 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | contactWake | 7 | 1 | 3 | 2 | 0 |
| Ice Run at 10.4 s | shadows | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | treadBreak | 0 | 0 | 2 | 0 | 0 |
| Ice Run at 10.4 s | Full end | 7 | 0 | 1 | 0 | 0 |

The pursuit resource check ran 12 cycles. The last four reported 388 geometry entries, 24 textures and 65,368,040 instance bytes. External allocations and GPU driver caches are outside those counters. The repository checks passed 168 JavaScript tests and 154 Python tests with 7 Python skips, plus channel, stand, bank, inlet and winter planting reviews.

<a id="v156"></a>

## 0.156.0 · Fins, shelves and fans on both banks

**[chase · 20 s comparison video](video/mir-156.mp4?raw=1)** · 0.155.0 → 0.156.0 · Still at 0.4 s.

Twelve river sites now carry three distinct profiles. Tall fins lean into the valley, broken shelves return under a lip and low fans run into the water. Start below the right pine. Look to the left at 7.7 s, then follow the low shelf at 12 s. Check the opening and lead jet at 6 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.155.0 | 16.6 | 20.0 | 479 / 1255 | 3,318,120 | 224 | 100.0% |
| 0.156.0 | 15.0 | 23.4 | 432 / 1228 | 3,313,260 | 224 | 100.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.155.0 | 1 | 13.4 | 23.3 | 271 / 1287 | 100.0% |
| 0.155.0 | 2 | 13.5 | 20.0 | 417 / 1296 | 100.0% |
| 0.155.0 | 3 | 16.6 | 20.0 | 479 / 1255 | 100.0% |
| 0.156.0 | 1 | 15.0 | 23.4 | 432 / 1228 | 100.0% |
| 0.156.0 | 2 | 13.5 | 20.0 | 375 / 1283 | 100.0% |
| 0.156.0 | 3 | 16.6 | 23.4 | 550 / 1171 | 100.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 20.1 ms (365 frames) · Medium 16.7 ms (350 frames) · High 23.3 ms (236 frames) · Ultra 63.4 ms (139 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.6 ms with 80 late intervals in 1857. Tier counts {'high': 5, 'medium': 1852}.

[4.9 s](preview/mir-156-at-4.9.png) · [6 s](preview/mir-156-at-6.png) · [7.7 s](preview/mir-156-at-7.7.png) · [12 s](preview/mir-156-at-12.png) · [16.7 s](preview/mir-156-at-16.7.png) · [Clay 0.4 s on 0.155](preview/mir-156-clay-0.4-0.png) · [Clay 0.4 s on 0.156](preview/mir-156-clay-0.4-1.png) · [Clay 7.7 s on 0.155](preview/mir-156-clay-7.7-0.png) · [Clay 7.7 s on 0.156](preview/mir-156-clay-7.7-1.png) · [Outline 6 s on 0.155](preview/mir-156-outline-6-0.png) · [Outline 6 s on 0.156](preview/mir-156-outline-6-1.png) · [Depth 12 s on 0.155](preview/mir-156-depth-12-0.png) · [Depth 12 s on 0.156](preview/mir-156-depth-12-1.png)

At 0.4 s, 73,869 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The taller trial blocked too much sky at 7.7 s. The accepted profile compresses elevations above 28 m with a smooth 38 m limit. The geometry test checks every triangle against the curved 22 m half-channel. Clay and depth exclude water, small meshes and instanced fragments. The system CPU counter reached 100% during all six High samples. Retain the slow run and inspect the separate Auto trace before selecting the fixed detail level.

The light background fraction in the upper 240 rows of the 1280 × 720 outline views measures the opening between the upper slopes. Threshold the green channel at 128. The study excludes instances, small meshes and custom shaders. The final column counts pixels with any RGB change in the lower half of the untextured clay view.

| Route time | 0.155 | 0.156 | Changed lower pixels |
| --- | ---: | ---: | ---: |
| 0.4 s | 41.26% | 41.26% | 129,899 |
| 4.9 s | 36.69% | 36.70% | 146,254 |
| 5.75 s | 43.87% | 43.87% | 22,661 |
| 6 s | 46.74% | 46.74% | 6,055 |
| 6.25 s | 47.25% | 47.25% | 8,491 |
| 7.7 s | 40.91% | 38.61% | 166,232 |
| 12 s | 40.62% | 40.62% | 162,947 |
| 16.7 s | 37.04% | 37.13% | 124,873 |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.6 | 77 / 1602 | high 1602 | 66,275,024 |
| 40 | 23.3 | 143 / 1079 | high 537, medium 540, low 2 | 66,275,024 |
| 60 | 23.3 | 130 / 1561 | low 1561 | 66,352,848 |
| 80 | 16.6 | 105 / 2123 | low 1643, medium 480 | 66,352,848 |
| 100 | 13.4 | 58 / 2181 | low 1054, medium 540, high 587 | 66,352,848 |
| 120 | 16.7 | 124 / 1905 | high 1905 | 66,352,848 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bankForms` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check156 cdb27def74a0 0.156.0 0.4 bankForms`.

![Fins, shelves and fans on both banks at 0.4 s, 0.155.0 left and 0.156.0 right](preview/mir-156.png)

<a id="v157"></a>

## 0.157.0 · Fractures across the river ledges

**[chase · 20 s comparison video](video/mir-157.mp4?raw=1)** · 0.156.0 → 0.157.0 · Still at 7.7 s.

Long inclined joints now split the lip and crest while shorter cuts stop within the face. Each wall keeps a connected mesh. The rubble follows its new triangles. Follow the left wall at 7.7 and 12 s. Compare the upper break on the right at 0.4 and 4.9 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.156.0 | 13.3 | 20.0 | 273 / 1411 | 2,415,169 | 237 | 92.6% |
| 0.157.0 | 16.7 | 27.3 | 550 / 1099 | 2,470,369 | 237 | 100.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.156.0 | 1 | 13.3 | 20.0 | 273 / 1411 | 92.6% |
| 0.156.0 | 2 | 13.4 | 16.8 | 344 / 1343 | 98.3% |
| 0.156.0 | 3 | 13.4 | 20.0 | 351 / 1336 | 94.9% |
| 0.157.0 | 1 | 16.7 | 30.0 | 606 / 1010 | 99.9% |
| 0.157.0 | 2 | 16.7 | 27.3 | 550 / 1099 | 100.0% |
| 0.157.0 | 3 | 16.4 | 20.0 | 387 / 1274 | 98.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (436 frames) · Medium 16.7 ms (341 frames) · High 23.3 ms (220 frames) · Ultra 23.4 ms (222 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.8 ms with 181 late intervals in 1660. Tier counts {'high': 640, 'medium': 1020}.

[0.4 s](preview/mir-157-at-0.4.png) · [4.9 s](preview/mir-157-at-4.9.png) · [9.8 s](preview/mir-157-at-9.8.png) · [12 s](preview/mir-157-at-12.png) · [16.7 s](preview/mir-157-at-16.7.png) · [Clay 0.4 s on 0.156](preview/mir-157-clay-0.4-0.png) · [Clay 0.4 s on 0.157](preview/mir-157-clay-0.4-1.png) · [Clay 7.7 s on 0.156](preview/mir-157-clay-7.7-0.png) · [Clay 7.7 s on 0.157](preview/mir-157-clay-7.7-1.png) · [Outline 6 s on 0.156](preview/mir-157-outline-6-0.png) · [Outline 6 s on 0.157](preview/mir-157-outline-6-1.png) · [Depth 12 s on 0.156](preview/mir-157-depth-12-0.png) · [Depth 12 s on 0.157](preview/mir-157-depth-12-1.png)

At 7.7 s, 69,308 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The indexed mesh keeps adjacent sections connected. Both sides of the river use the same clearance test. The anchor test projects every piece onto a host triangle and measures the closest vertex to the curved channel.

The light background fraction in the upper 240 rows of the 1280 × 720 outline views measures the opening between the upper slopes. Threshold the green channel at 128. The study excludes instances, small meshes and custom shaders. The final column counts pixels with any RGB change in the lower half of the untextured clay view.

| Route time | 0.156 | 0.157 | Changed lower pixels |
| --- | ---: | ---: | ---: |
| 0.4 s | 41.26% | 41.26% | 105,339 |
| 4.9 s | 36.70% | 36.70% | 121,281 |
| 5.75 s | 43.87% | 43.87% | 22,659 |
| 6 s | 46.74% | 46.74% | 5,805 |
| 6.25 s | 47.25% | 47.25% | 7,249 |
| 7.7 s | 38.61% | 38.81% | 151,787 |
| 12 s | 40.62% | 40.62% | 142,575 |
| 16.7 s | 37.13% | 37.13% | 86,966 |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.5 | 58 / 1910 | high 1910 | 66,350,948 |
| 40 | 16.6 | 85 / 1942 | high 1942 | 66,350,948 |
| 60 | 16.7 | 97 / 1847 | high 1367, medium 480 | 66,350,948 |
| 80 | 19.9 | 121 / 1146 | high 281, medium 445, low 420 | 66,389,860 |
| 100 | 19.9 | 214 / 1721 | medium 875, high 600, low 246 | 66,428,772 |
| 120 | 16.7 | 105 / 1924 | low 594, medium 840, high 490 | 66,428,772 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `cleavage` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check157 4b6d51c6114c 0.157.0 7.7 cleavage`.

![Fractures across the river ledges at 7.7 s, 0.156.0 left and 0.157.0 right](preview/mir-157.png)

<a id="v158"></a>

## 0.158.0 · Mineral grain follows the river dip

**[chase · 20 s comparison video](video/mir-158.mp4?raw=1)** · 0.157.0 → 0.158.0 · Still at 16.7 s.

Mineral layers turn with the local wall slope and cross the attached stone. Fractures at intermediate scale interrupt broad bands and fade with distance. Watch the right wall at 16.7 s. Compare the left wall at 7.7 s, then check the alternate light and the three isolated channels.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.157.0 | 16.5 | 20.0 | 424 / 1268 | 2,854,029 | 230 | 100.0% |
| 0.158.0 | 16.2 | 20.1 | 398 / 1263 | 2,854,029 | 230 | 100.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.157.0 | 1 | 13.4 | 23.3 | 377 / 1312 | 94.1% |
| 0.157.0 | 2 | 16.5 | 20.0 | 424 / 1268 | 100.0% |
| 0.157.0 | 3 | 13.4 | 16.8 | 313 / 1367 | 95.5% |
| 0.158.0 | 1 | 16.6 | 23.3 | 464 / 1199 | 99.8% |
| 0.158.0 | 2 | 16.2 | 20.1 | 398 / 1263 | 100.0% |
| 0.158.0 | 3 | 13.3 | 16.8 | 236 / 1482 | 86.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (553 frames) · Medium 10.0 ms (606 frames) · High 16.6 ms (377 frames) · Ultra 16.7 ms (385 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 141 late intervals in 2008. Tier counts {'high': 1654, 'medium': 354}.

[0.4 s](preview/mir-158-at-0.4.png) · [4.9 s](preview/mir-158-at-4.9.png) · [7.7 s](preview/mir-158-at-7.7.png) · [12 s](preview/mir-158-at-12.png) · [Base colour](preview/mir-158-albedo-16.7.png) · [World normals](preview/mir-158-normal-16.7.png) · [Roughness](preview/mir-158-roughness-16.7.png) · [Second light direction](preview/mir-158-crosslight.png)

At 16.7 s, 116,099 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Diagnostic channels show the candidate alone. The alternate light moves only the direct source in both versions. The main film retains the common sky and light.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.6 | 73 / 1896 | high 1896 | 66,350,948 |
| 40 | 16.5 | 69 / 2026 | high 2026 | 66,350,948 |
| 60 | 16.7 | 105 / 1877 | high 1877 | 66,350,948 |
| 80 | 16.7 | 130 / 2082 | high 1662, medium 420 | 66,350,948 |
| 100 | 16.7 | 116 / 1944 | high 1944 | 66,350,948 |
| 120 | 16.7 | 133 / 1877 | high 753, medium 1124 | 66,350,948 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `dipGrain` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check158 e58bcee82bae 0.158.0 16.7 dipGrain`.

![Mineral grain follows the river dip at 16.7 s, 0.157.0 left and 0.158.0 right](preview/mir-158.png)

<a id="v159"></a>

## 0.159.0 · Broken rock at the waterline

**[chase · 20 s comparison video](video/mir-159.mp4?raw=1)** · 0.158.0 → 0.159.0 · Still at 9.8 s.

Three grades of debris follow the parent joints. Gravel sits low, shear plates tilt with the bank and wedges hold the larger contacts. Pockets darken according to shelter and stone structure. Follow the right toe at 9.8 s and compare the lower right bank at 4.9 s. Inspect the instanced fragments in the depth views.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.158.0 | 16.5 | 20.0 | 446 / 1339 | 2,612,609 | 219 | 86.6% |
| 0.159.0 | 16.6 | 20.2 | 524 / 1257 | 2,582,369 | 222 | 95.2% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.158.0 | 1 | 10.0 | 16.6 | 89 / 1852 | 79.0% |
| 0.158.0 | 2 | 16.5 | 20.0 | 446 / 1339 | 86.6% |
| 0.158.0 | 3 | 16.7 | 23.4 | 668 / 1104 | 99.4% |
| 0.159.0 | 1 | 10.0 | 20.0 | 218 / 1702 | 79.4% |
| 0.159.0 | 2 | 16.6 | 20.2 | 524 / 1257 | 95.2% |
| 0.159.0 | 3 | 16.7 | 23.4 | 613 / 1127 | 100.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (482 frames) · Medium 13.3 ms (406 frames) · High 23.2 ms (241 frames) · Ultra 20.1 ms (238 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 148 late intervals in 1702. Tier counts {'high': 1162, 'medium': 540}.

[0.4 s](preview/mir-159-at-0.4.png) · [4.9 s](preview/mir-159-at-4.9.png) · [16.7 s](preview/mir-159-at-16.7.png) · [Earlier fragment depth](preview/mir-159-debris-4.9-0.png) · [New fragment depth](preview/mir-159-debris-4.9-1.png)

At 9.8 s, 16,644 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.



Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 143 / 1831 | high 1411, medium 420 | 66,422,008 |
| 40 | 16.7 | 103 / 1894 | high 1474, medium 420 | 66,426,872 |
| 60 | 16.7 | 133 / 1732 | high 1732 | 66,426,872 |
| 80 | 16.7 | 177 / 1932 | high 852, medium 1080 | 66,426,872 |
| 100 | 16.7 | 105 / 1781 | high 99, medium 1680, low 2 | 66,426,872 |
| 120 | 13.4 | 36 / 1442 | low 718, medium 724 | 66,465,784 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sortedFoot` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check159 28227f82a31c 0.159.0 9.8 sortedFoot`.

![Broken rock at the waterline at 9.8 s, 0.158.0 left and 0.159.0 right](preview/mir-159.png)

<a id="v160"></a>

## 0.160.0 · Wind-shaped tree crowns

**[chase · 20 s comparison video](video/mir-160.mp4?raw=1)** · 0.159.0 → 0.160.0 · Still at 0.4 s.

Eight additional editable trees give young leaders, mature conifers and storm-damaged crowns distinct asymmetry. The original root frame, wind timing and shadow geometry are shared. Follow the foreground trees at 0.4 s and compare gaps against the sky near 4.9 s. Review the stills with camera blur disabled.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.159.0 | 13.3 | 16.7 | 227 / 1422 | 3,333,660 | 227 | 96.6% |
| 0.160.0 | 13.3 | 16.7 | 193 / 1467 | 3,598,776 | 227 | 95.9% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.159.0 | 1 | 13.3 | 16.7 | 87 / 1606 | 93.4% |
| 0.159.0 | 2 | 13.3 | 16.7 | 227 / 1422 | 96.6% |
| 0.159.0 | 3 | 13.4 | 16.8 | 327 / 1366 | 98.3% |
| 0.160.0 | 1 | 13.3 | 16.7 | 155 / 1497 | 95.8% |
| 0.160.0 | 2 | 13.3 | 16.7 | 193 / 1467 | 95.9% |
| 0.160.0 | 3 | 13.3 | 16.7 | 187 / 1587 | 86.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (546 frames) · Medium 10.2 ms (444 frames) · High 16.7 ms (281 frames) · Ultra 20.0 ms (267 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 158 late intervals in 1783. Tier counts {'high': 523, 'medium': 1260}.

[2.6 s](preview/mir-160-at-2.6.png) · [4.9 s](preview/mir-160-at-4.9.png) · [16.7 s](preview/mir-160-at-16.7.png) · [Early approach without blur](preview/mir-160-sharp-0.4.png) · [Near the fork without blur](preview/mir-160-sharp-4.9.png)

At 0.4 s, 30,010 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Blender 5.3 reopened 22 mesh objects with scripts disabled. The prior 14 packed meshes remain byte-identical. Each new mesh preserves the first 28 trunk triangles. The distance hull stays shared.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 104 / 1601 | high 1601 | 66,426,872 |
| 40 | 16.7 | 163 / 1546 | high 1546 | 66,426,872 |
| 60 | 16.7 | 190 / 1525 | high 1525 | 66,426,872 |
| 80 | 16.7 | 178 / 1650 | high 1050, medium 600 | 66,426,872 |
| 100 | 16.7 | 206 / 1570 | high 1150, medium 420 | 66,426,872 |
| 120 | 16.7 | 172 / 1724 | high 1004, medium 720 | 66,426,872 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `ridgeCrowns` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check160 73d17f9d0a67 0.160.0 0.4 ridgeCrowns`.

![Wind-shaped tree crowns at 0.4 s, 0.159.0 left and 0.160.0 right](preview/mir-160.png)

<a id="v161"></a>

## 0.161.0 · Sheltered groves above the channel

**[chase · 20 s comparison video](video/mir-161.mp4?raw=1)** · 0.160.0 → 0.161.0 · Still at 6 s.

Trees and shrubs take root on the actual fractured mesh. A shared shelter field breaks up litter on sloping ledges and reserves a clear chute through each grove. Inspect the bend at 6 s. Check rooted shrubs and the open centre of each stand at 4.9 and 16.7 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.160.0 | 13.3 | 16.7 | 163 / 1595 | 2,775,863 | 215 | 86.6% |
| 0.161.0 | 13.3 | 16.7 | 234 / 1509 | 2,782,985 | 223 | 87.7% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.160.0 | 1 | 10.0 | 16.6 | 67 / 1854 | 83.6% |
| 0.160.0 | 2 | 13.3 | 16.7 | 163 / 1595 | 86.6% |
| 0.160.0 | 3 | 13.3 | 16.7 | 144 / 1658 | 82.7% |
| 0.161.0 | 1 | 13.3 | 16.7 | 106 / 1658 | 82.3% |
| 0.161.0 | 2 | 13.3 | 16.7 | 234 / 1509 | 87.7% |
| 0.161.0 | 3 | 13.3 | 16.7 | 164 / 1633 | 82.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (541 frames) · Medium 13.3 ms (442 frames) · High 16.7 ms (311 frames) · Ultra 16.8 ms (295 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 133 late intervals in 1710. Tier counts {'high': 1710}.

[2.6 s](preview/mir-161-at-2.6.png) · [4.9 s](preview/mir-161-at-4.9.png) · [12 s](preview/mir-161-at-12.png) · [16.7 s](preview/mir-161-at-16.7.png) · [Right bank root candidates](preview/mir-161-shelf-0.4.png) · [Left bank root candidates](preview/mir-161-shelf-7.7.png) · [Tree and shrub sites at the exit](preview/mir-161-shelf-16.7.png)

At 6 s, 5,092 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The root test projects vertically from above the final mesh, checks support on the returned triangle, rejects slopes below 0.68 in normal Y and keeps at least 29 m from the route centre. Soil and shelter are procedural estimates. Green marks candidate trees and amber marks low plants. Pins are raised 27 cm above their anchor to avoid depth ties. Habitat filtering can reduce the final stand. The route yielded 108 candidate anchors across 12 scarps.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 90 / 1702 | high 1702 | 66,445,416 |
| 40 | 16.7 | 119 / 1685 | high 1685 | 66,445,416 |
| 60 | 16.5 | 58 / 1963 | high 1963 | 66,445,416 |
| 80 | 16.6 | 65 / 1843 | high 1843 | 66,445,416 |
| 100 | 16.7 | 213 / 1554 | high 1554 | 66,445,416 |
| 120 | 16.7 | 211 / 1545 | high 1545 | 66,445,416 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `ledgeGrowth` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check161 a99a8ab3cf21 0.161.0 6 ledgeGrowth`.

![Sheltered groves above the channel at 6 s, 0.160.0 left and 0.161.0 right](preview/mir-161.png)

<a id="v162"></a>

## 0.162.0 · Eroded headland and sheltered tide pools

**[coast · 20 s comparison video](video/mir-162.mp4?raw=1)** · 0.161.0 → 0.162.0 · Still at 0.6 s.

Exposed and sheltered banks now use different dips, crest heights and wet returns. Rock ledges fall below the water surface in pockets along the inlet. Follow the right headland at 0.6 s into the turn at 1.5 s. Inspect the crest against the clay view and the low waterline in roughness.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.161.0 | 6.6 | 10.1 | 5 / 3203 | 3,009,695 | 321 | 61.8% |
| 0.162.0 | 6.7 | 10.1 | 1 / 3029 | 3,038,911 | 321 | 63.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.161.0 | 1 | 6.6 | 10.0 | 12 / 3658 | 62.2% |
| 0.161.0 | 2 | 6.6 | 10.1 | 5 / 3203 | 61.8% |
| 0.161.0 | 3 | 6.6 | 13.4 | 57 / 2920 | 68.5% |
| 0.162.0 | 1 | 6.6 | 10.0 | 3 / 3308 | 64.2% |
| 0.162.0 | 2 | 6.7 | 13.3 | 19 / 2864 | 76.0% |
| 0.162.0 | 3 | 6.7 | 10.1 | 1 / 3029 | 63.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1067 frames) · Medium 9.9 ms (704 frames) · High 10.1 ms (628 frames) · Ultra 6.8 ms (718 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 9.9 ms with 0 late intervals in 3542. Tier counts {'high': 3542}.

[1.5 s](preview/mir-162-at-1.5.png) · [2.55 s](preview/mir-162-at-2.55.png) · [3.9 s](preview/mir-162-at-3.9.png) · [Earlier headland in clay](preview/mir-162-clay-0.6-0.png) · [Eroded apron in clay](preview/mir-162-clay-0.6-1.png) · [Salt and wet bands](preview/mir-162-roughness-0.6.png)

At 0.6 s, 35,925 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.



Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 4 / 2976 | high 2976 | 12,444,048 |
| 40 | 10.0 | 1 / 3258 | high 3258 | 12,444,048 |
| 60 | 10.0 | 2 / 3340 | high 3340 | 12,444,048 |
| 80 | 10.2 | 3 / 2837 | high 2837 | 12,444,048 |
| 100 | 10.0 | 5 / 3234 | high 3234 | 12,444,048 |
| 120 | 10.0 | 0 / 3454 | high 3454 | 12,444,048 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `surgePools` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check162 fa15e0d6e001 0.162.0 0.6 surgePools`.

![Eroded headland and sheltered tide pools at 0.6 s, 0.161.0 left and 0.162.0 right](preview/mir-162.png)

<a id="v163"></a>

## 0.163.0 · Terraces and workshop access

**[coast · 20 s comparison video](video/mir-163.mp4?raw=1)** · 0.162.0 → 0.163.0 · Still at 1.5 s.

Planted terraces meet the three workshop backs. Worn deck boards, separate ridge caps, awnings and posts draw the route to the pier. The trees above use the asymmetric nursery. Trace the dock past the three roofs at 1.5 s and watch the open passage at 2.55 s. Compare the woodland silhouettes on approach.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.162.0 | 6.6 | 10.0 | 0 / 3443 | 2,468,038 | 315 | 53.1% |
| 0.163.0 | 6.6 | 10.0 | 0 / 3309 | 2,666,316 | 321 | 52.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.162.0 | 1 | 6.5 | 6.8 | 1 / 3880 | 52.3% |
| 0.162.0 | 2 | 6.6 | 10.0 | 0 / 3443 | 53.1% |
| 0.162.0 | 3 | 6.6 | 10.0 | 0 / 3428 | 54.1% |
| 0.163.0 | 1 | 6.6 | 10.0 | 0 / 3351 | 60.7% |
| 0.163.0 | 2 | 6.6 | 10.0 | 0 / 3309 | 52.4% |
| 0.163.0 | 3 | 6.7 | 13.4 | 40 / 2578 | 75.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1123 frames) · Medium 9.9 ms (700 frames) · High 16.6 ms (441 frames) · Ultra 10.0 ms (666 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 0 late intervals in 3441. Tier counts {'high': 3441}.

[0.6 s](preview/mir-163-at-0.6.png) · [2.55 s](preview/mir-163-at-2.55.png) · [3.9 s](preview/mir-163-at-3.9.png)

At 1.5 s, 50,274 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.



Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 9 / 2690 | high 2690 | 12,497,400 |
| 40 | 10.0 | 4 / 3169 | high 3169 | 12,497,400 |
| 60 | 13.3 | 18 / 2918 | high 2918 | 12,497,400 |
| 80 | 10.1 | 8 / 3206 | high 3206 | 12,497,400 |
| 100 | 13.3 | 27 / 2908 | high 2908 | 12,497,400 |
| 120 | 13.3 | 35 / 3053 | high 3053 | 12,497,400 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `gableYards` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check163 e30668fb188e 0.163.0 1.5 gableYards`.

![Terraces and workshop access at 1.5 s, 0.162.0 left and 0.163.0 right](preview/mir-163.png)

<a id="v164"></a>

## 0.164.0 · District rooflines and open courts

**[coast · 20 s comparison video](video/mir-164.mp4?raw=1)** · 0.163.0 → 0.164.0 · Still at 3.9 s.

Adjoining warehouse roofs, offset office towers and terraced marina wings share their plot footprints. End blocks step down to the channel. The reflection profile follows the same volumes. Compare silhouettes at 3.9 s in clay, pass the business landmark and follow the staggered end blocks near 11.5 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.163.0 | 6.7 | 10.3 | 2 / 2992 | 1,141,768 | 262 | 63.8% |
| 0.164.0 | 6.6 | 10.1 | 2 / 3085 | 1,149,880 | 259 | 68.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.1 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.163.0 | 1 | 6.6 | 13.3 | 26 / 2992 | 75.4% |
| 0.163.0 | 2 | 6.7 | 10.3 | 2 / 2992 | 63.8% |
| 0.163.0 | 3 | 6.6 | 10.0 | 0 / 3275 | 57.5% |
| 0.164.0 | 1 | 6.6 | 10.1 | 2 / 3085 | 68.0% |
| 0.164.0 | 2 | 6.6 | 10.1 | 2 / 3097 | 65.1% |
| 0.164.0 | 3 | 6.6 | 10.1 | 5 / 3130 | 61.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1162 frames) · Medium 6.8 ms (762 frames) · High 10.0 ms (623 frames) · Ultra 10.1 ms (540 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 0 late intervals in 3094. Tier counts {'high': 3094}.

[2.55 s](preview/mir-164-at-2.55.png) · [6.5 s](preview/mir-164-at-6.5.png) · [9.1 s](preview/mir-164-at-9.1.png) · [11.5 s](preview/mir-164-at-11.5.png) · [Earlier district masses](preview/mir-164-clay-3.9-0.png) · [New district masses](preview/mir-164-clay-3.9-1.png) · [Terraced exit](preview/mir-164-clay-11.5-1.png)

At 3.9 s, 107,619 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.



Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 5 / 2774 | high 2774 | 14,155,100 |
| 40 | 13.4 | 20 / 2162 | high 2162 | 14,155,100 |
| 60 | 13.4 | 11 / 2330 | high 2330 | 14,155,100 |
| 80 | 13.3 | 32 / 2561 | high 2561 | 14,155,100 |
| 100 | 16.7 | 109 / 1836 | high 1836 | 14,155,100 |
| 120 | 10.0 | 1 / 3148 | high 3148 | 14,155,100 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `skyBlocks` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check164 662d5c76d0e5 0.164.0 3.9 skyBlocks`.

![District rooflines and open courts at 3.9 s, 0.163.0 left and 0.164.0 right](preview/mir-164.png)

<a id="v165"></a>

## 0.165.0 · Window returns and paired floors

**[coast · 20 s comparison video](video/mir-165.mp4?raw=1)** · 0.164.0 → 0.165.0 · Still at 6.5 s.

A second reveal shades the room behind a fixed mullion. Paired floors share light circuits. A separate reflection rolls off bright solar peaks and follows the viewing ray. Track the corner between 5.8 and 7.7 s. The frame stays with the opening while its reflection crosses the pane.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.164.0 | 6.7 | 10.1 | 5 / 2906 | 1,148,534 | 259 | 68.6% |
| 0.165.0 | 6.7 | 13.3 | 12 / 2718 | 1,148,534 | 259 | 76.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.164.0 | 1 | 6.6 | 10.0 | 0 / 3688 | 57.1% |
| 0.164.0 | 2 | 6.7 | 10.1 | 5 / 2906 | 68.6% |
| 0.164.0 | 3 | 6.7 | 13.3 | 16 / 2809 | 72.6% |
| 0.165.0 | 1 | 6.7 | 13.3 | 16 / 2957 | 71.6% |
| 0.165.0 | 2 | 6.7 | 13.3 | 12 / 2718 | 76.0% |
| 0.165.0 | 3 | 6.9 | 13.4 | 30 / 2325 | 80.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1169 frames) · Medium 10.0 ms (718 frames) · High 13.3 ms (508 frames) · Ultra 13.3 ms (483 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 12.7 ms with 0 late intervals in 2728. Tier counts {'high': 2728}.

[3.9 s](preview/mir-165-at-3.9.png) · [5.8 s](preview/mir-165-at-5.8.png) · [7.7 s](preview/mir-165-at-7.7.png) · [9.1 s](preview/mir-165-at-9.1.png) · [Room fill](preview/mir-165-rooms-6.5.png) · [Reflected light](preview/mir-165-glints-6.5.png) · [Combined window finish](preview/mir-165-combined-6.5.png)

At 6.5 s, 19,328 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The separate moving reflection check changed at least one pixel by more than one RGB level at 32 of 34 views from 5.8 to 9.1 s. The largest channel step was 54.

A second probe locks the camera, HUD, room lighting and simulation. Only the detail selection station moves from 1 mm below to 1 mm above the nearest 12 m rounding boundary and back. At 5.8 s, 2,271 pixels changed by more than one level (peak 98) at station -546 m. At 9.1 s, 5,735 changed (peak 106) at -882 m. Both directions agreed. The other five probes at 2.55, 3.9, 6.5, 7.7 and 11.5 s were identical. These two visible transitions remain open for the street pass.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 7 / 2789 | high 2789 | 14,155,100 |
| 40 | 13.3 | 9 / 2664 | high 2664 | 14,155,100 |
| 60 | 13.3 | 16 / 2513 | high 2513 | 14,155,100 |
| 80 | 13.3 | 33 / 2621 | high 2621 | 14,155,100 |
| 100 | 10.2 | 7 / 3052 | high 3052 | 14,155,100 |
| 120 | 10.1 | 3 / 3184 | high 3184 | 14,155,100 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `baySections` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check165 99f344760299 0.165.0 6.5 baySections`.

![Window returns and paired floors at 6.5 s, 0.164.0 left and 0.165.0 right](preview/mir-165.png)

<a id="v166"></a>

## 0.166.0 · Shaded shopfronts and a gradual detail transition

**[coast · 20 s comparison video](video/mir-166.mp4?raw=1)** · 0.165.0 → 0.166.0 · Still at 9.1 s.

Setback loading bays, awnings and low planting add depth along occupied streets. The measured jumps at two facade boundaries now use a shared transition across all parts of a building. Follow the edge of the right wing at 5.8 and 9.1 s. Check the opening between each pair of awnings and the continuous road under the bridges.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.165.0 | 6.6 | 10.0 | 0 / 3486 | 1,110,654 | 255 | 58.3% |
| 0.166.0 | 6.6 | 10.0 | 4 / 3463 | 1,169,622 | 264 | 51.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 52 changed channels (peak 1), 2 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.165.0 | 1 | 6.6 | 10.0 | 3 / 3439 | 65.5% |
| 0.165.0 | 2 | 6.6 | 10.0 | 0 / 3486 | 58.3% |
| 0.165.0 | 3 | 6.6 | 10.0 | 2 / 3306 | 59.2% |
| 0.166.0 | 1 | 6.6 | 10.0 | 0 / 3403 | 59.9% |
| 0.166.0 | 2 | 6.6 | 10.1 | 3 / 3218 | 64.4% |
| 0.166.0 | 3 | 6.6 | 10.0 | 4 / 3463 | 51.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.8 ms (1138 frames) · Medium 10.1 ms (669 frames) · High 6.8 ms (743 frames) · Ultra 6.8 ms (741 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 2 late intervals in 3697. Tier counts {'high': 3697}.

[2.55 s](preview/mir-166-at-2.55.png) · [5.8 s](preview/mir-166-at-5.8.png) · [6.5 s](preview/mir-166-at-6.5.png) · [7.7 s](preview/mir-166-at-7.7.png) · [11.5 s](preview/mir-166-at-11.5.png)

At 9.1 s, 2,692 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The probe in [0.165](#v165) moves only the selection station two millimetres across the nearest 12 m rounding boundary. The same camera, HUD and time are held fixed. Both directions gave the same counts. The two large transitions are gone in these samples. Small coverage differences remain at three other points. A pass here does not guarantee the absence of shimmer in motion.

| Time s | Cut m | Changed pixels before | After | Peak before | After |
| --- | --- | --- | --- | --- | --- |
| 2.55 | -234 | 0 | 0 | 0 | 0 |
| 3.9 | -354 | 0 | 1 | 0 | 14 |
| 5.8 | -546 | 2271 | 0 | 98 | 0 |
| 6.5 | -618 | 0 | 4 | 0 | 73 |
| 7.7 | -738 | 0 | 1 | 0 | 49 |
| 9.1 | -882 | 5735 | 0 | 106 | 0 |
| 11.5 | -1122 | 0 | 0 | 0 | 0 |

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 11 / 3159 | high 3159 | 14,227,300 |
| 40 | 13.3 | 16 / 2952 | high 2952 | 14,227,300 |
| 60 | 13.3 | 20 / 2775 | high 2775 | 14,227,300 |
| 80 | 10.1 | 7 / 2961 | high 2961 | 14,227,300 |
| 100 | 13.4 | 26 / 2452 | high 2452 | 14,227,300 |
| 120 | 10.0 | 2 / 3174 | high 3174 | 14,227,300 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `streetLinks` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check166 f131832fd127 0.166.0 9.1 streetLinks`.

![Shaded shopfronts and a gradual detail transition at 9.1 s, 0.165.0 left and 0.166.0 right](preview/mir-166.png)

<a id="v167"></a>

## 0.167.0 · Loaded winter branches and broken shelves

**[rally · 20 s comparison video](video/mir-167.mp4?raw=1)** · 0.166.0 → 0.167.0 · Still at 5 s.

Connected rock sections carry a separate narrow crust across the snow bank. Wind exposure and crown height change branch deflection and the amount of snow on individual sprays. Inspect the road edge at 5 s without blur. Compare the bright shelf, dark rock seam and gaps in the loaded trees near 8.1 and 12 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.166.0 | 6.6 | 10.0 | 9 / 3405 | 2,301,013 | 312 | 73.4% |
| 0.167.0 | 6.6 | 10.0 | 7 / 3607 | 2,337,193 | 317 | 62.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.166.0 | 1 | 6.6 | 10.0 | 14 / 3209 | 83.7% |
| 0.166.0 | 2 | 6.7 | 10.2 | 28 / 2891 | 85.2% |
| 0.166.0 | 3 | 6.6 | 10.0 | 9 / 3405 | 73.4% |
| 0.167.0 | 1 | 6.6 | 10.0 | 15 / 3091 | 82.0% |
| 0.167.0 | 2 | 6.8 | 13.4 | 51 / 2382 | 93.2% |
| 0.167.0 | 3 | 6.6 | 10.0 | 7 / 3607 | 62.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.2 ms (687 frames) · Medium 13.4 ms (526 frames) · High 13.3 ms (614 frames) · Ultra 13.2 ms (636 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 25 late intervals in 3205. Tier counts {'high': 3205}.

[8.1 s](preview/mir-167-at-8.1.png) · [12 s](preview/mir-167-at-12.png) · [12.8 s](preview/mir-167-at-12.8.png) · [Winter cut without blur](preview/mir-167-sharp-5.png) · [Branches without blur](preview/mir-167-sharp-8.1.png) · [Late turn without blur](preview/mir-167-sharp-12.png)

At 5 s, 178,509 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The initial shelf stopped abruptly at a tree gap. The corrected mesh folds both end rings below the sampled snow surface. The unit test checks both ends and the buried cross-section edges, plus a 5.93 m minimum lateral distance for each vertex.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 52 / 2810 | high 2390, medium 420 | 2,006,528 |
| 40 | 13.3 | 42 / 2740 | high 2734, medium 6 | 2,006,528 |
| 60 | 20.0 | 89 / 1145 | medium 425, low 720 | 2,006,528 |
| 80 | 10.1 | 29 / 2946 | medium 1069, high 1877 | 2,006,528 |
| 100 | 10.1 | 11 / 2886 | high 2886 | 2,006,528 |
| 120 | 10.1 | 26 / 2868 | high 2868 | 2,006,528 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `frostShelves` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check167 1361d16a963b 0.167.0 5 frostShelves`.

![Loaded winter branches and broken shelves at 5 s, 0.166.0 left and 0.167.0 right](preview/mir-167.png)

<a id="v168"></a>

## 0.168.0 · Ice between the wheel tracks

**[rally · 20 s comparison video](video/mir-168.mp4?raw=1)** · 0.167.0 → 0.168.0 · Still at 10.4 s.

A shared ice field breaks up polished tracks, scuffed islands and reflected markers. Existing wheel pressure and load control the wet core and displaced lip without affecting grip. Inspect the transition at 9.5 and 10.4 s. Compare the isolated surface channels and the live brake and steering samples.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.167.0 | 6.6 | 10.1 | 23 / 3136 | 2,304,727 | 318 | 73.4% |
| 0.168.0 | 6.6 | 10.1 | 30 / 3166 | 2,304,727 | 318 | 77.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.167.0 | 1 | 3.4 | 6.8 | 6 / 4340 | 61.3% |
| 0.167.0 | 2 | 6.6 | 10.1 | 23 / 3136 | 73.4% |
| 0.167.0 | 3 | 6.7 | 16.4 | 91 / 2301 | 93.0% |
| 0.168.0 | 1 | 6.6 | 10.1 | 30 / 3166 | 77.1% |
| 0.168.0 | 2 | 6.6 | 10.0 | 14 / 3529 | 70.7% |
| 0.168.0 | 3 | 6.6 | 10.1 | 16 / 3069 | 77.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 7.0 ms (833 frames) · Medium 10.1 ms (614 frames) · High 16.7 ms (413 frames) · Ultra 16.7 ms (453 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.5 ms with 65 late intervals in 2140. Tier counts {'high': 2140}.

[8.1 s](preview/mir-168-at-8.1.png) · [9.5 s](preview/mir-168-at-9.5.png) · [12 s](preview/mir-168-at-12.png) · [12.8 s](preview/mir-168-at-12.8.png) · [Road normals](preview/mir-168-normal-10.4.png) · [Road roughness](preview/mir-168-roughness-10.4.png) · [Reflection off](preview/mir-168-matte-10.4.png) · [Steady input](preview/mir-168-wheel-coast.png) · [Braking](preview/mir-168-wheel-brake.png) · [Steering input](preview/mir-168-wheel-slip.png)

At 10.4 s, 59,068 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Live samples begin with 580 fixed steps, apply the input for 20 steps, and include a separate 50-step recovery. No boundary contacts were recorded. Reported slip was 0.144 in steady travel, 0.741 under braking, 0.792 during the steering input and 0.202 after recovery. The normal and roughness views draw only the road, with reflection holes disabled.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 61 / 2468 | high 2194, medium 274 | 2,006,528 |
| 40 | 13.3 | 49 / 2478 | medium 806, high 1672 | 2,006,528 |
| 60 | 13.3 | 29 / 2762 | high 2762 | 2,006,528 |
| 80 | 9.9 | 6 / 3911 | high 3911 | 2,006,528 |
| 100 | 10.0 | 17 / 3341 | high 3341 | 2,006,528 |
| 120 | 10.5 | 28 / 2818 | high 2818 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `floeRelief` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check168 c57c0c3d179a 0.168.0 10.4 floeRelief`.

![Ice between the wheel tracks at 10.4 s, 0.167.0 left and 0.168.0 right](preview/mir-168.png)

<a id="v169"></a>

## 0.169.0 · Projected near branches and repeatable frame probes

**[chase · 20 s comparison video](video/mir-169.mp4?raw=1)** · 0.168.0 → 0.169.0 · Still at 6 s.

Detailed branches follow an independent projected width. Complete scarp runs behind a 215 m guard can leave the draw range. Distant crowns and the Ultra reference stay intact. Check branches around 6 s and the late approach at 16.7 s. Compare camera, HUD and frame recovery independently from timing.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.168.0 | 16.6 | 19.9 | 426 / 1300 | 2,782,985 | 223 | 98.4% |
| 0.169.0 | 13.4 | 16.7 | 310 / 1393 | 2,765,513 | 223 | 96.5% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.168.0 | 1 | 13.2 | 16.7 | 89 / 1695 | 88.1% |
| 0.168.0 | 2 | 16.6 | 19.9 | 426 / 1300 | 98.4% |
| 0.168.0 | 3 | 16.6 | 20.0 | 458 / 1297 | 97.1% |
| 0.169.0 | 1 | 13.3 | 16.7 | 196 / 1440 | 97.5% |
| 0.169.0 | 2 | 13.4 | 16.7 | 310 / 1393 | 96.5% |
| 0.169.0 | 3 | 13.4 | 19.9 | 407 / 1362 | 96.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (445 frames) · Medium 10.2 ms (537 frames) · High 20.0 ms (266 frames) · Ultra 20.0 ms (248 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.8 ms with 278 late intervals in 1401. Tier counts {'high': 1401}.

[0.4 s](preview/mir-169-at-0.4.png) · [4.9 s](preview/mir-169-at-4.9.png) · [7.7 s](preview/mir-169-at-7.7.png) · [16.7 s](preview/mir-169-at-16.7.png)

At 6 s, 9,115 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

### Cost by group

Each High run starts with 16 warm draws per mask. The 96 measured poses use one browser frame per draw. The controller, HUD and camera match the full pass at every sample. The coastal sequence covers 0.35 to 1.33 s and 5.9 to 6.88 s. The other routes cover about two seconds starting at 5.5 and 9.4 s respectively. Frame scheduling and power variations can mask tiny savings. The first and last rows of each route keep every layer on. The two-minute runs above are independent.

| Route | Layer off | Median ms | p95 ms | Mean draws | Mean triangles |
| --- | --- | --- | --- | --- | --- |
| Pursuit | Full start | 13.3 | 16.7 | 231 | 2,925,163 |
| Pursuit | crownBudget | 13.3 | 16.7 | 234 | 2,994,598 |
| Pursuit | forest | 10.1 | 16.6 | 145 | 1,252,438 |
| Pursuit | river | 6.7 | 10.1 | 158 | 1,863,498 |
| Pursuit | light | 10.1 | 19.9 | 164 | 2,111,332 |
| Pursuit | motion | 13.3 | 16.7 | 231 | 2,925,163 |
| Pursuit | film | 13.3 | 20 | 231 | 2,925,163 |
| Pursuit | Full end | 13.3 | 16.8 | 231 | 2,925,163 |
| Coast | Full start | 13.4 | 19.9 | 298 | 2,183,936 |
| Coast | skyBlocks | 13.3 | 16.7 | 302 | 2,171,451 |
| Coast | reflections | 10 | 13.4 | 196 | 1,438,404 |
| Coast | portLight | 10 | 13.5 | 207 | 1,663,097 |
| Coast | screenTrees | 13.4 | 20 | 300 | 1,684,428 |
| Coast | gableYards | 13.3 | 16.7 | 295 | 2,054,744 |
| Coast | streetLinks | 13.3 | 16.7 | 289 | 2,135,600 |
| Coast | baySections | 13.3 | 16.7 | 298 | 2,183,936 |
| Coast | Full end | 13.3 | 16.7 | 298 | 2,183,936 |
| Ice Run | Full start | 10.1 | 20 | 320 | 2,343,161 |
| Ice Run | frostShelves | 10 | 16.7 | 315 | 2,306,981 |
| Ice Run | reflection | 6.7 | 13.3 | 251 | 1,725,457 |
| Ice Run | shadows | 9.9 | 16.6 | 146 | 1,235,509 |
| Ice Run | spray | 10 | 16.7 | 316 | 2,343,161 |
| Ice Run | blur | 10 | 16.7 | 320 | 2,343,161 |
| Ice Run | floeRelief | 10 | 16.7 | 320 | 2,343,161 |
| Ice Run | Full end | 10 | 16.7 | 320 | 2,343,161 |

### Colour before and after the final pass

Read the full-sized perspective target and the screen at 7 s in pursuit and flight, and at 10.4 s on ice. Cold values count changed colour channels after 40 repeated draws. Four checks cover the fixed pose and returns from 4.9, 13 and 16.7 s against the warmed image. Restore counts are changed screen channels after an immediate layer off and on. Depth and driver internals are outside this probe.

| Route | Layer off | Cold source | Cold screen | Source differences / 4 | Screen differences / 4 | Restore |
| --- | --- | --- | --- | --- | --- | --- |
| Pursuit | Full start | 24546 | 1984 | 3 | 3 | 1984 |
| Pursuit | bankBudget | 0 | 0 | 0 | 0 | 0 |
| Pursuit | particles | 0 | 0 | 0 | 0 | 0 |
| Pursuit | light | 0 | 0 | 0 | 0 | 0 |
| Pursuit | river | 0 | 0 | 0 | 0 | 0 |
| Pursuit | motion | 0 | 0 | 0 | 0 | 0 |
| Pursuit | film | 0 | 0 | 0 | 0 | 0 |
| Pursuit | Full end | 0 | 0 | 0 | 0 | 0 |
| Coast | Full start | 657 | 33 | 3 | 3 | 33 |
| Coast | reflections | 0 | 0 | 0 | 0 | 0 |
| Coast | portLight | 0 | 0 | 3 | 3 | 33 |
| Coast | skyBlocks | 0 | 0 | 0 | 0 | 0 |
| Coast | streetLinks | 0 | 0 | 0 | 0 | 0 |
| Coast | baySections | 0 | 0 | 0 | 0 | 0 |
| Coast | Full end | 0 | 0 | 0 | 0 | 0 |
| Ice Run | Full start | 67 | 2 | 2 | 0 | 0 |
| Ice Run | spray | 0 | 0 | 0 | 0 | 0 |
| Ice Run | reflection | 0 | 0 | 0 | 0 | 0 |
| Ice Run | blur | 0 | 0 | 2 | 0 | 0 |
| Ice Run | contactWake | 0 | 0 | 1 | 0 | 0 |
| Ice Run | shadows | 11 | 0 | 3 | 0 | 0 |
| Ice Run | treadBreak | 7 | 0 | 3 | 0 | 0 |
| Ice Run | Full end | 0 | 0 | 2 | 0 | 0 |

Pursuit changed on 0 of 64 static draws and 0 of 91 layer and return checks. The table reports the independent 12-sample ice sequences.

| Layer off | Static differences / 12 | Toggle differences / 12 | Peak channel step |
| --- | --- | --- | --- |
| Full start | 0 | 0 | 0 |
| spray | 0 | 0 | 0 |
| reflection | 0 | 0 | 0 |
| blur | 0 | 0 | 0 |
| contactWake | 0 | 0 | 0 |
| shadows | 0 | 0 | 0 |
| Full end | 1 | 2 | 1 |

Across the 42 primary route returns in 0.156 through 0.169, the number of non-identical images was 0. All pixel returns matched. The stationary warm-up pairs had 2 differences. 0.166 before (52 channels, peak 1) · 0.166 after (2 channels, peak 1)

A local lossless image compression experiment overlapped part of the first sustained run. An independent two-minute repeat without that experiment recorded the following p95 frame times in consecutive 20 s windows, in milliseconds. 16.7, 13.4, 16.8, 16.6, 13.4, 16.7. Both runs are kept separate. The group timings above use independent runs.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 161 / 1519 | high 1519 | 66,401,640 |
| 40 | 16.7 | 121 / 1626 | high 1626 | 66,401,640 |
| 60 | 16.7 | 132 / 1777 | high 1177, medium 600 | 66,401,640 |
| 80 | 16.7 | 198 / 1532 | high 1280, medium 252 | 66,401,640 |
| 100 | 16.9 | 114 / 1134 | medium 888, high 240, low 6 | 66,401,640 |
| 120 | 16.7 | 109 / 2022 | low 774, medium 1020, high 228 | 66,441,768 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `crownBudget` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check169 22601ed3df9e 0.169.0 6 crownBudget`.

![Projected near branches and repeatable frame probes at 6 s, 0.168.0 left and 0.169.0 right](preview/mir-169.png)

<a id="v170"></a>

## 0.170.0 · Projected feature widths and host integration

**[coast · 20 s comparison video](video/mir-170.mp4?raw=1)** · 0.169.0 → 0.170.0 · Still at 11.5 s.

The runtime accepts measured widths for crown sprays, stone plates, facade frames and winter boughs. Each uses the active drawing buffer and camera projection, preserving the user switches and the Ultra reference. Watch the near facades through 11.5 s. Check the other two routes and the cumulative comparison before adjusting the widths.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.169.0 | 10.0 | 16.6 | 75 / 1935 | 1,125,426 | 251 | 95.9% |
| 0.170.0 | 10.0 | 13.4 | 43 / 2037 | 1,125,426 | 251 | 92.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 11.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.169.0 | 1 | 9.9 | 13.3 | 7 / 2346 | 87.4% |
| 0.169.0 | 2 | 10.0 | 16.6 | 75 / 1935 | 95.9% |
| 0.169.0 | 3 | 10.0 | 16.7 | 103 / 1922 | 95.7% |
| 0.170.0 | 1 | 9.9 | 13.4 | 16 / 2162 | 91.1% |
| 0.170.0 | 2 | 10.0 | 13.4 | 43 / 2037 | 92.6% |
| 0.170.0 | 3 | 10.0 | 16.6 | 82 / 1903 | 92.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (786 frames) · Medium 10.1 ms (482 frames) · High 13.6 ms (387 frames) · Ultra 16.6 ms (382 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 37 late intervals in 1920. Tier counts {'high': 1920}.

[0.6 s](preview/mir-170-at-0.6.png) · [3.9 s](preview/mir-170-at-3.9.png) · [6.5 s](preview/mir-170-at-6.5.png) · [9.1 s](preview/mir-170-at-9.1.png)

At 11.5 s, 2,327 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The coast pass uses stock widths at a 720 px buffer height. The controls preserve Ultra. At the same 6 s pursuit pose, submitted triangles decreased from 2,765,513 to 2,727,953. At the 8.1 s winter pose the wider branch limit increased the count from 2,376,138 to 2,548,953. The [additional timings](#additional-0169-to-0170-comparisons) and [cumulative films](#from-0155-to-0170) cover those routes. See the [host guide](../examples/make-it-real/README.md#using-make-it-real-0170-in-a-host) for feature widths and rollback.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 32 / 2126 | high 2126 | 14,227,300 |
| 40 | 13.4 | 42 / 2189 | high 2189 | 14,227,300 |
| 60 | 13.4 | 35 / 1424 | high 1341, medium 83 | 14,227,300 |
| 80 | 13.4 | 48 / 1431 | medium 651, high 780 | 14,227,300 |
| 100 | 13.4 | 36 / 2163 | medium 166, high 1997 | 14,227,300 |
| 120 | 16.6 | 82 / 2073 | high 1653, medium 420 | 14,227,300 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `detailScale` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check170 dee52542e6c1 0.170.0 11.5 detailScale`.

![Projected feature widths and host integration at 11.5 s, 0.169.0 left and 0.170.0 right](preview/mir-170.png)

## Additional 0.169 to 0.170 comparisons

The [coastal test](#v170) uses the same protocol. Each additional route has three alternating pairs on High, with 20 s of playback after 2 s of warm-up. Each film has 480 matched frames. The geometry columns use the listed still pose. The middle p95 run per release is reported below. The two sides can have different system load.

### Mountain pursuit at 6 s

[Matched still](preview/mir-170-chase.png) · [20 s film](video/mir-170-chase.mp4?raw=1) · 8,522 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.169 | 10.0 | 16.6 | 71 / 1886 | 223 | 2,765,513 | 44.3 | 73.7% |
| 0.170 | 7.0 | 16.6 | 78 / 2131 | 223 | 2,727,953 | 44.3 | 72.2% |

High p95 in milliseconds over all three pairs, 0.169 to 0.170. 10.0 → 16.6 · 16.6 → 13.4 · 16.7 → 16.6. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 10.0 · Medium 10.0 · High 16.6 · Ultra 16.6. Auto at normal speed recorded 13.3 ms at p95.

Stationary redraws after 40 draws changed 0 values (peak 0) and 0 values (peak 0), respectively. All three returns preserved the pose. All three pixel returns matched.

### Ice Run at 8.1 s

[Matched still](preview/mir-170-rally.png) · [20 s film](video/mir-170-rally.mp4?raw=1) · 17,228 pixels changed by five RGB levels or more in at least one channel.

| Release | Median ms | p95 ms | Late / intervals | Draws | Triangles | 2D MiB | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0.169 | 6.6 | 10.0 | 14 / 3490 | 317 | 2,376,138 | 18.2 | 72.9% |
| 0.170 | 3.4 | 10.0 | 6 / 3887 | 317 | 2,548,953 | 18.2 | 66.1% |

High p95 in milliseconds over all three pairs, 0.169 to 0.170. 10.0 → 10.1 · 10.0 → 10.0 · 10.0 → 9.9. Estimated memory covers immutable 2D texture storage only. Accelerated route p95 in ms. Low 10.0 · Medium 6.8 · High 10.0 · Ultra 10.0. Auto at normal speed recorded 10.0 ms at p95.

Stationary redraws after 40 draws changed 3 values (peak 1) and 3 values (peak 1), respectively. All three returns preserved the pose. All three pixel returns matched.

## From 0.155 to 0.170

Each comparison below uses the same camera, seed, simulation, input tape, time and HUD in both builds. The left side uses [0.155.0](https://github.com/Folkex/folkex-blender-studio/tree/cdb27def74a01259d65238593893f933fae06850). The right side uses 0.170.0. The silent films run for 20 s at 24 fps, with 480 matched states per route. Frame timings are measured separately. See the [host guide and reproduction commands](../examples/make-it-real/README.md#using-make-it-real-0170-in-a-host).

### Mountain pursuit from 0.155

[20 s film](video/mir-155-170-chase.mp4?raw=1) · [Full PNG pair at 0.4 s](preview/mir-155-170-chase.png)

Follow the three scarp families into the turn and compare the broken waterline at 4.9 s. At 6 s check the river opening and the lead aircraft. Then trace the treeline, wet seams and snow through the turn at 16.7 s.

More stills at [4.9 s](preview/mir-155-170-chase-4.9.png) · [6 s](preview/mir-155-170-chase-6.png) · [16.7 s](preview/mir-155-170-chase-16.7.png).

The main pair differs at 154,281 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Mountain pursuit at 0.4 s with 0.155 left and 0.170 right](preview/mir-155-170-chase.png)

### Coastal flight from 0.155

[20 s film](video/mir-155-170-coast.mp4?raw=1) · [Full PNG pair at 3.9 s](preview/mir-155-170-coast.png)

Compare the headlands, landing and workshops at the inlet, the changing roofline at 3.9 s, then the street and windows at 6.5 s. Follow the sun path past the breakwater to 17 s.

More stills at [0.6 s](preview/mir-155-170-coast-0.6.png) · [1.5 s](preview/mir-155-170-coast-1.5.png) · [6.5 s](preview/mir-155-170-coast-6.5.png) · [11.5 s](preview/mir-155-170-coast-11.5.png).

The main pair differs at 116,040 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Coastal flight at 3.9 s with 0.155 left and 0.170 right](preview/mir-155-170-coast.png)

### Ice Run from 0.155

[20 s film](video/mir-155-170-rally.mp4?raw=1) · [Full PNG pair at 8.1 s](preview/mir-155-170-rally.png)

Follow the left stand at 8.1 s, the polished ruts at 9.5 s and the edge of the car reflection at 10.4 s. Check the tire contact, plume and marker poles as dry snow returns.

More stills at [9.5 s](preview/mir-155-170-rally-9.5.png) · [10.4 s](preview/mir-155-170-rally-10.4.png) · [12.8 s](preview/mir-155-170-rally-12.8.png).

The main pair differs at 163,277 pixels by at least five RGB levels in one channel. All three returns preserved the pose. All three pixel returns matched at 7 s.

![Ice Run at 8.1 s with 0.155 left and 0.170 right](preview/mir-155-170-rally.png)

## 0.170 desktop and input checks

The [offline gallery](../downloads/make-it-real-archive.zip?raw=1) contains four self-contained WebGL demos and 139 lossless comparisons, including 134 release pairs and five earlier studies. Each full WebP or reconstructed RGB difference pair was checked channel by channel against its PNG. Chrome verified the decoded difference pairs again at native resolution. The [comparison page](preview/mir-gallery170.png) links to films on GitHub. Extract the whole archive before opening index.html.

These runs used Windows, an RTX 2080 Super, Chrome 159.0.8154.113, Three.js r180 and a 1280 × 720 buffer. High, Low, Ultra and Medium ran in that order on the extracted build. Each measured 20 s at normal speed after 2 s of warm-up. Auto ran separately in a fresh browser. The intervals include browser scheduling. A late interval exceeds 1000/60 ms. Counts include all passes at 6 s. Whole-system CPU load can differ between these runs and the alternating pairs in the release records.

| Route | Preset | Median ms | p95 ms | Late / frames | Draws | Triangles | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | High | 6.7 | 10.1 | 4 / 2477 | 223 | 2,727,953 | 65.7% |
| Mountain pursuit | Low | 3.4 | 6.8 | 6 / 4038 | 77 | 591,583 | 75.2% |
| Mountain pursuit | Ultra | 9.9 | 13.4 | 5 / 2191 | 242 | 3,908,703 | 66.5% |
| Mountain pursuit | Medium | 6.6 | 10 | 13 / 3352 | 145 | 1,542,789 | 68.6% |
| Mountain pursuit | Auto (high 2308) | 6.8 | 13.4 | 17 / 2308 | — | — | — |
| Coastal flight | High | 6.7 | 10.1 | 13 / 2875 | 272 | 1,262,474 | 71.4% |
| Coastal flight | Low | 3.3 | 3.5 | 6 / 5804 | 46 | 126,850 | 58.7% |
| Coastal flight | Ultra | 6.7 | 13.4 | 39 / 2516 | 272 | 1,458,998 | 82.8% |
| Coastal flight | Medium | 6.6 | 10 | 9 / 3415 | 176 | 799,362 | 70.9% |
| Coastal flight | Auto (high 2832) | 6.7 | 10 | 4 / 2832 | — | — | — |
| Ice Run | High | 3.4 | 9.9 | 5 / 3999 | 317 | 2,479,660 | 54.1% |
| Ice Run | Low | 3.3 | 3.6 | 1 / 5713 | 74 | 518,887 | 59.4% |
| Ice Run | Ultra | 3.4 | 6.8 | 0 / 4151 | 317 | 3,952,364 | 49.8% |
| Ice Run | Medium | 3.4 | 6.7 | 0 / 4904 | 251 | 1,624,554 | 44.6% |
| Ice Run | Auto (high 4405) | 3.4 | 6.7 | 1 / 4405 | — | — | — |

The [0.155 measurements](#0155-desktop-and-input-checks) were recorded in an earlier session. Compare versions using the paired High runs above. The click-to-play films have fixed playback speed and cannot indicate frame cost.

### Two-minute automatic runs

Each row is one 20 s period after 2 s of warm-up. All three tests used the extracted gallery. Each boundary records whole-system CPU counters, sampled asynchronously without collecting individual process details. The [source replay](#v170) also covers six periods of Coastal flight. Each returned to the starting pose. Memory observations count instance buffers and renderer resource entries. They exclude framebuffer storage, driver overhead and other process memory.

| Route | End s | p95 ms | Late / frames | Tiers | Instance bytes | Geometries | Textures | System CPU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 20 | 10.1 | 3 / 2787 | high 2787 | 66,401,640 | 94 | 22 | 51% |
| Mountain pursuit | 40 | 13.4 | 14 / 2261 | high 2261 | 66,401,640 | 94 | 22 | 67.4% |
| Mountain pursuit | 60 | 13.4 | 17 / 2194 | high 2194 | 66,401,640 | 94 | 22 | 67.9% |
| Mountain pursuit | 80 | 13.4 | 30 / 2061 | high 2061 | 66,401,640 | 94 | 22 | 69.8% |
| Mountain pursuit | 100 | 13.4 | 18 / 2158 | high 2158 | 66,401,640 | 94 | 22 | 66.7% |
| Mountain pursuit | 120 | 13.4 | 17 / 2143 | high 2143 | 66,401,640 | 94 | 22 | 67.3% |
| Coastal flight | 20 | 13.3 | 31 / 2512 | high 2512 | 14,227,300 | 126 | 24 | 74.4% |
| Coastal flight | 40 | 13.2 | 8 / 2649 | high 2649 | 14,227,300 | 126 | 24 | 74.2% |
| Coastal flight | 60 | 10.1 | 5 / 3000 | high 3000 | 14,227,300 | 126 | 24 | 65% |
| Coastal flight | 80 | 10 | 5 / 3351 | high 3351 | 14,227,300 | 126 | 24 | 55.2% |
| Coastal flight | 100 | 10.1 | 3 / 3118 | high 3118 | 14,227,300 | 126 | 24 | 61.9% |
| Coastal flight | 120 | 10.1 | 8 / 3067 | high 3067 | 14,227,300 | 126 | 24 | 63% |
| Ice Run | 20 | 9.9 | 1 / 3823 | high 3823 | 2,006,528 | 85 | 17 | 57.3% |
| Ice Run | 40 | 10 | 7 / 3759 | high 3759 | 2,006,528 | 85 | 17 | 57% |
| Ice Run | 60 | 6.8 | 1 / 4201 | high 4201 | 2,006,528 | 85 | 17 | 48.2% |
| Ice Run | 80 | 6.8 | 2 / 4254 | high 4254 | 2,006,528 | 85 | 17 | 48.2% |
| Ice Run | 100 | 6.8 | 2 / 4390 | high 4390 | 2,006,528 | 85 | 17 | 46.6% |
| Ice Run | 120 | 10 | 8 / 3757 | high 3757 | 2,006,528 | 85 | 17 | 56.9% |

All 18 periods met the 16.67 ms p95 target. The highest window p95 was 13.4 ms. Across all routes, 180 of 55,485 individual intervals exceeded 16.67 ms (0.32%). These runs cannot establish a locked 60 fps.

Switching to the original and back can initialize extra resources. Counts on return follow.

| Route | Geometries | Textures | Instance bytes |
| --- | --- | --- | --- |
| Mountain pursuit | 407 | 24 | 66,401,640 |
| Coastal flight | 175 | 25 | 14,227,300 |
| Ice Run | 90 | 17 | 2,006,528 |

### Steering and layout

The offline tests exercised touch steering and release in Chrome in both orientations, the HUD and mode boxes, layer labels and buttons at least 44 CSS pixels across. Screenshots show [Mountain pursuit](preview/mir-170-input-chase.png) · [Coastal flight](preview/mir-170-input-coast.png) · [Ice Run](preview/mir-170-input-rally.png). These were emulated layouts. Sustained performance, temperature and controls on physical phones remain untested.

### Route controls and frame recovery in 0.170

The extracted 0.155 and 0.170 examples used an additional 1,200 live simulation steps per route. The input sequence exercised acceleration, braking and both directions of steering. The comparison checked the full controller state at every step, the camera, vehicle and HUD every half second across five settings, the time cap and the reset. See [the input test](../examples/make-it-real/verify-inputs.cjs).

| Demo | Steps | Checked views | Boundary contacts | Time cap |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 1200 | 40 | 77 | 20 s |
| Coastal flight | 1200 | 40 | 77 | 20 s |
| Ice Run | 1200 | 40 | 77 | 20 s |

Boundary contacts belong to the demo controller. A separate production game host and its collision shapes, race clock and network behaviour were unavailable. Physical phone performance and latency also remain unmeasured.

Cold tests compare the first High reference after switching presets. Warmed tests add 40 fixed-pose draws. Every strict run stops on its first mismatch. A screen value is one component of an 8-bit RGBA pixel. Counts refer to channels, so several values can belong to the same pixel. The independent checks below do not relax this criterion.

| Browser run | Strict result |
| --- | --- |
| Mountain pursuit cold | 1,159 values after 13 s, peak 1 |
| Coastal flight cold | 45 values after 13 s, peak 1 |
| Ice Run cold | 1 value after 13 s, peak 1 |
| Warmed, separate browsers | Exact |
| Warmed, shared browser | Exact |

| Pursuit test | Different | Checks | Most changed values | Peak step |
| --- | --- | --- | --- | --- |
| Static redraws at 7 s | 0 | 64 | 0 | 0 |
| Pursuit toggles, redraws and returns | 0 | 92 | 0 | 0 |

The 10.4 s Ice Run test uses twelve consecutive samples per row and pairs every unchanged redraw with a pressedIce disable and restore. All samples retain the controller state. Layer masks are sequential in a single browser.

| Layer off | Static differences / 12 | Toggle differences / 12 | Peak step |
| --- | --- | --- | --- |
| Full start | 0 | 0 | 0 |
| spray | 0 | 0 | 0 |
| reflection | 0 | 0 | 0 |
| blur | 0 | 0 | 0 |
| contactWake | 0 | 0 | 0 |
| shadows | 0 | 0 | 0 |
| Full end | 0 | 0 | 0 |

The isolation probe reads colour before the final full-screen pass and again on screen. Cold counts compare a first draw with the result after forty more. The two miss columns count how often a stationary draw or a return from 4.9, 13 or 16.7 s differed from the warmed reference. The last two columns count changed screen channels after one layer toggle and the largest screen difference in that row. The source colour may be floating point. The probe does not read depth and cannot attribute a one-step change to a specific driver or shader.

| Demo | Layer off | Cold scene values | Cold screen values | Scene misses / 4 | Screen misses / 4 | Restored screen differences | Peak screen step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pursuit at 7 s | Full start | 24523 | 1977 | 3 | 3 | 1977 | 1 |
| Pursuit at 7 s | bankBudget | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | particles | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | light | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | river | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | motion | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | film | 0 | 0 | 0 | 0 | 0 | 0 |
| Pursuit at 7 s | Full end | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | Full start | 1816 | 78 | 3 | 3 | 78 | 1 |
| Coast at 7 s | reflections | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | portLight | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | skyBlocks | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | streetLinks | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | baySections | 0 | 0 | 0 | 0 | 0 | 0 |
| Coast at 7 s | Full end | 0 | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | Full start | 97 | 3 | 3 | 2 | 2 | 1 |
| Ice Run at 10.4 s | spray | 0 | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | reflection | 0 | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | blur | 0 | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | contactWake | 5 | 0 | 2 | 0 | 0 | 0 |
| Ice Run at 10.4 s | shadows | 0 | 0 | 1 | 0 | 0 | 0 |
| Ice Run at 10.4 s | treadBreak | 0 | 0 | 0 | 0 | 0 | 0 |
| Ice Run at 10.4 s | Full end | 15 | 0 | 3 | 0 | 0 | 0 |

In the first pursuit run, 24,523 scene values already differed before the final pass. The screen differed by at most one step across 1,977 channel values on the cold comparison. Three of the next four checks also changed the output. The final full run matched. This sequence reads back the scene buffer and starts on High without cycling through the presets. It does not reproduce the same sequence as the strict test above. The changing result with the full effect set prevents attributing the difference to any single layer.

The pursuit resource check ran 12 cycles. The last four reported 397 geometry entries, 24 textures and 65,571,340 instance bytes. External allocations and GPU driver caches are outside those counters. The repository checks passed 187 JavaScript tests and 154 Python tests, plus channel, stand, bank, inlet and winter planting reviews. The Python suite skipped four camera tests requiring OpenCV and three depth tests requiring the optional VDA interpreter.

<a id="v171"></a>

## 0.171.0 · A lower spur at the left bend

[![Original and fully enhanced chase](preview/mir-171-before-after.png)](video/mir-171-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-171-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-171.mp4?raw=1)** · 0.170.0 → 0.171.0 · Still at 7.7 s.

Cut a hollow across the upper fin, extended a lower spur into the left bank and resampled the shelf vegetation on the new surface. Track the left edge against the treetops as the wing passes. The shoulder comes into view before the recess behind the crest.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.170.0 | 13.4 | 16.8 | 262 / 1408 | 2,596,290 | 256 | 94.6% |
| 0.171.0 | 13.4 | 16.7 | 293 / 1427 | 2,601,180 | 253 | 87.5% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1906 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.170.0 | 1 | 13.4 | 16.8 | 262 / 1408 | 94.6% |
| 0.170.0 | 2 | 13.3 | 16.7 | 148 / 1559 | 80.4% |
| 0.170.0 | 3 | 13.4 | 17.1 | 385 / 1339 | 93.4% |
| 0.171.0 | 1 | 13.3 | 16.7 | 207 / 1469 | 89.3% |
| 0.171.0 | 2 | 13.4 | 16.7 | 293 / 1427 | 87.5% |
| 0.171.0 | 3 | 16.6 | 20.0 | 509 / 1239 | 99.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (433 frames) · Medium 13.4 ms (370 frames) · High 20.1 ms (236 frames) · Ultra 22.7 ms (224 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 144 late intervals in 1808. Tier counts {'high': 301, 'medium': 1507}.

[0.4 s](preview/mir-171-at-0.4.png) · [4.9 s](preview/mir-171-at-4.9.png) · [6 s](preview/mir-171-at-6.png) · [7.35 s](preview/mir-171-at-7.35.png) · [7.95 s](preview/mir-171-at-7.95.png) · [12 s](preview/mir-171-at-12.png) · [clay 7.35 s before](preview/mir-171-clay-7.35-0.png) · [clay 7.35 s after](preview/mir-171-clay-7.35-1.png) · [depth 7.35 s before](preview/mir-171-depth-7.35-0.png) · [depth 7.35 s after](preview/mir-171-depth-7.35-1.png) · [clay 7.7 s before](preview/mir-171-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-171-clay-7.7-1.png) · [depth 7.7 s before](preview/mir-171-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-171-depth-7.7-1.png) · [clay 7.95 s before](preview/mir-171-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-171-clay-7.95-1.png) · [depth 7.95 s before](preview/mir-171-depth-7.95-0.png) · [depth 7.95 s after](preview/mir-171-depth-7.95-1.png)

At 7.7 s, 56,566 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The backing row is seated below the highest triangle hit at each station. Both states share their index buffer layout. The initial trial left the lower spur behind the crest, so the accepted section also reshapes the upstream lip. Depth and clay exclude small instanced debris. The 0.170.1 presentation patch preserved the 0.170.0 game and is the exact Git parent of this study.

Checked 90 bank seats and 111 triangle-supported plants. Minimum lateral clearance was 23.500 m. The indexed mesh retains 12 scarps and 14,010 protected vertices.

After preset and layer cycling, cold return: 13 s changed 1482 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 24,703 input colour channels (peak 0.00292969) and 1,970 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.7, crownBudget 16.6, forest 13.4, river 10.1, light 13.4, motion 13.5, film 16.6, all 13.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 230 / 1449 | high 1449 | 66,410,228 |
| 40 | 16.7 | 122 / 1865 | high 273, medium 1592 | 66,410,228 |
| 60 | 13.6 | 73 / 1925 | medium 1925 | 66,410,228 |
| 80 | 16.7 | 227 / 1669 | medium 1009, high 660 | 66,410,228 |
| 100 | 16.7 | 117 / 1875 | medium 1635, high 240 | 66,410,228 |
| 120 | 16.7 | 278 / 1604 | medium 739, high 865 | 66,410,228 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `joinFin` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check171 70b3ddee5208 0.171.0 7.7 joinFin`.

![A lower spur at the left bend at 7.7 s, 0.170.0 left and 0.171.0 right](preview/mir-171.png)

</details>

<a id="v172"></a>

## 0.172.0 · Cross fractures and broken returns

[![Original and fully enhanced chase](preview/mir-172-before-after.png)](video/mir-172-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-172-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-172.mp4?raw=1)** · 0.171.0 → 0.172.0 · Still at 7.7 s.

Broke the broad fin, shelf and fan planes into uneven panels on both banks. The second joint direction continues behind the crest and leaves intact stone between losses. Follow the crest past the left wing, then compare the lower shelf and twin tips.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.171.0 | 13.3 | 16.7 | 210 / 1431 | 2,601,180 | 253 | 98.9% |
| 0.172.0 | 13.3 | 16.7 | 166 / 1478 | 2,608,933 | 264 | 95.3% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1759 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.171.0 | 1 | 13.2 | 16.6 | 84 / 1681 | 87.5% |
| 0.171.0 | 2 | 13.3 | 16.7 | 210 / 1431 | 98.9% |
| 0.171.0 | 3 | 13.4 | 16.9 | 388 / 1321 | 99.3% |
| 0.172.0 | 1 | 10.0 | 13.4 | 29 / 1821 | 83.2% |
| 0.172.0 | 2 | 13.3 | 16.7 | 166 / 1478 | 95.3% |
| 0.172.0 | 3 | 13.4 | 16.8 | 322 / 1362 | 99.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (434 frames) · Medium 13.4 ms (393 frames) · High 23.3 ms (235 frames) · Ultra 20.1 ms (233 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.9 ms with 299 late intervals in 1521. Tier counts {'high': 948, 'medium': 573}.

[0.4 s](preview/mir-172-at-0.4.png) · [4.9 s](preview/mir-172-at-4.9.png) · [5.75 s](preview/mir-172-at-5.75.png) · [6 s](preview/mir-172-at-6.png) · [6.25 s](preview/mir-172-at-6.25.png) · [12 s](preview/mir-172-at-12.png) · [14.25 s](preview/mir-172-at-14.25.png) · [16.7 s](preview/mir-172-at-16.7.png) · [clay 0.4 s before](preview/mir-172-clay-0.4-0.png) · [clay 0.4 s after](preview/mir-172-clay-0.4-1.png) · [clay 7.7 s before](preview/mir-172-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-172-clay-7.7-1.png) · [clay 12 s before](preview/mir-172-clay-12-0.png) · [clay 12 s after](preview/mir-172-clay-12-1.png) · [depth 0.4 s before](preview/mir-172-depth-0.4-0.png) · [depth 0.4 s after](preview/mir-172-depth-0.4-1.png) · [depth 7.7 s before](preview/mir-172-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-172-depth-7.7-1.png) · [depth 12 s before](preview/mir-172-depth-12-0.png) · [depth 12 s after](preview/mir-172-depth-12-1.png) · [low at 5.75 s](preview/mir-172-opening-low-5.75.png) · [low at 6 s](preview/mir-172-opening-low-6.png) · [low at 6.25 s](preview/mir-172-opening-low-6.25.png) · [high at 5.75 s](preview/mir-172-opening-high-5.75.png) · [high at 6 s](preview/mir-172-opening-high-6.png) · [high at 6.25 s](preview/mir-172-opening-high-6.25.png)

At 7.7 s, 82,773 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Low and High shared the same camera, HUD and controller state at 5.75, 6 and 6.25 s. The three comparison stills per tier are linked below.

After preset and layer cycling, cold return: 13 s changed 1482 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 14,785 input colour channels (peak 0.00292969) and 592 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 54 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.6, crownBudget 13.5, forest 13.4, river 10.1, light 13.4, motion 13.4, film 13.4, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 180 / 1461 | high 1461 | 66,423,908 |
| 40 | 16.7 | 221 / 1426 | high 1426 | 66,423,908 |
| 60 | 16.8 | 329 / 1363 | high 1363 | 66,423,908 |
| 80 | 16.7 | 314 / 1508 | high 1028, medium 480 | 66,423,908 |
| 100 | 16.8 | 393 / 1333 | high 1333 | 66,423,908 |
| 120 | 16.7 | 257 / 1568 | high 928, medium 640 | 66,423,908 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `blockBreak` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check172 7d1bd50927de 0.172.0 7.7 blockBreak`.

![Cross fractures and broken returns at 7.7 s, 0.171.0 left and 0.172.0 right](preview/mir-172.png)

</details>

<a id="v173"></a>

## 0.173.0 · Fault offsets and mineral beds

[![Original and fully enhanced chase](preview/mir-173-before-after.png)](video/mir-173-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-173-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-173.mp4?raw=1)** · 0.172.0 → 0.173.0 · Still at 7.7 s.

Changed mineral colour and bed thickness along the river. Narrow seams disappear between outcrops and lose contrast as their projected width shrinks. Look across the near left face, then compare the broken beds with only geometry or only the material enabled.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.172.0 | 6.7 | 10.0 | 0 / 2784 | 2,608,933 | 264 | 51.7% |
| 0.173.0 | 6.7 | 10.1 | 1 / 2640 | 2,608,933 | 264 | 58.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 860 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.172.0 | 1 | 6.7 | 10.0 | 0 / 3033 | 46.8% |
| 0.172.0 | 2 | 6.7 | 10.0 | 0 / 2784 | 51.7% |
| 0.172.0 | 3 | 6.7 | 13.3 | 16 / 2634 | 54.3% |
| 0.173.0 | 1 | 6.7 | 10.0 | 1 / 3058 | 41.7% |
| 0.173.0 | 2 | 6.7 | 10.1 | 1 / 2640 | 58.1% |
| 0.173.0 | 3 | 6.7 | 13.3 | 7 / 2665 | 42.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1018 frames) · Medium 9.9 ms (702 frames) · High 13.3 ms (516 frames) · Ultra 13.4 ms (408 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 27 late intervals in 2208. Tier counts {'high': 2208}.

[0.4 s](preview/mir-173-at-0.4.png) · [4.9 s](preview/mir-173-at-4.9.png) · [6 s](preview/mir-173-at-6.png) · [12 s](preview/mir-173-at-12.png) · [16.7 s](preview/mir-173-at-16.7.png) · [original](preview/mir-173-original.png) · [geometry](preview/mir-173-geometry.png) · [material](preview/mir-173-material.png) · [combined](preview/mir-173-combined.png) · [crosslight](preview/mir-173-crosslight.png) · [albedo](preview/mir-173-albedo-7.7.png) · [normal](preview/mir-173-normal-7.7.png) · [roughness](preview/mir-173-roughness-7.7.png) · [lit](preview/mir-173-lit-7.7.png)

At 7.7 s, 127,178 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 24,018 input colour channels (peak 0.00878906) and 1,952 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 16.6, forest 13.2, river 6.7, light 16.6, motion 16.7, film 13.4, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 4 / 2503 | high 2503 | 66,423,908 |
| 40 | 13.4 | 17 / 2152 | high 2152 | 66,423,908 |
| 60 | 13.4 | 25 / 2270 | high 2270 | 66,423,908 |
| 80 | 13.3 | 6 / 2451 | high 2451 | 66,423,908 |
| 100 | 10.1 | 3 / 2693 | high 2693 | 66,423,908 |
| 120 | 10.1 | 2 / 2627 | high 2627 | 66,423,908 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `driftBeds` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check173 f3a173097034 0.173.0 7.7 driftBeds`.

![Fault offsets and mineral beds at 7.7 s, 0.172.0 left and 0.173.0 right](preview/mir-173.png)

</details>

<a id="v174"></a>

## 0.174.0 · Runoff channels and supported river debris

[![Original and fully enhanced chase](preview/mir-174-before-after.png)](video/mir-174-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-174-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-174.mp4?raw=1)** · 0.173.0 → 0.174.0 · Still at 4.9 s.

Linked the darkening, roughness and relief of wet rock to two runoff paths. Gravel, flat plates and wedges turn with the joint and slope. Look at pockets between the right-hand wedges and the wet return around the bend.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.173.0 | 6.7 | 13.3 | 8 / 2412 | 2,566,265 | 262 | 67.0% |
| 0.174.0 | 6.7 | 13.3 | 11 / 2493 | 2,566,265 | 262 | 61.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 4.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 777 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.173.0 | 1 | 6.7 | 10.0 | 1 / 3056 | 48.9% |
| 0.173.0 | 2 | 6.7 | 13.3 | 8 / 2412 | 67.0% |
| 0.173.0 | 3 | 9.9 | 13.3 | 4 / 2262 | 65.7% |
| 0.174.0 | 1 | 6.7 | 13.3 | 5 / 2464 | 65.5% |
| 0.174.0 | 2 | 6.7 | 13.3 | 11 / 2493 | 61.9% |
| 0.174.0 | 3 | 10.0 | 13.4 | 31 / 1835 | 81.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (648 frames) · Medium 10.0 ms (583 frames) · High 13.4 ms (348 frames) · Ultra 16.6 ms (350 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 17 late intervals in 2023. Tier counts {'high': 2023}.

[5.75 s](preview/mir-174-at-5.75.png) · [9.8 s](preview/mir-174-at-9.8.png) · [12 s](preview/mir-174-at-12.png) · [16.7 s](preview/mir-174-at-16.7.png) · [contactDepth at 4.9 s](preview/mir-174-contactDepth-4.9.png) · [contactDepth at 12 s](preview/mir-174-contactDepth-12.png) · [waterline at 4.9 s](preview/mir-174-waterline-4.9.png) · [waterline at 12 s](preview/mir-174-waterline-12.png) · [roughness](preview/mir-174-roughness-4.9.png)

At 4.9 s, 36,496 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Checked all 999 graded fragments against their original anchors. Gravel, plates and wedges retain 732, 17 and 250 centres respectively. Minimum sampled clearance from the route axis was 23.151 m. The depth and waterline views now use separate instance matrices. In an isolated test, disposing a survey that shared live instance buffers changed later colour frames. The corrected survey preserved the live buffers.

After preset and layer cycling, cold return: 13 s changed 1477 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 24,178 input colour channels (peak 0.0151367) and 1,979 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, crownBudget 9.9, forest 10, river 6.8, light 13.4, motion 10.1, film 10.1, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 13 / 2114 | high 2114 | 66,499,832 |
| 40 | 13.2 | 5 / 2498 | high 2498 | 66,499,832 |
| 60 | 13.3 | 13 / 2268 | high 2268 | 66,499,832 |
| 80 | 13.4 | 7 / 2199 | high 2199 | 66,499,832 |
| 100 | 13.3 | 9 / 2455 | high 2455 | 66,499,832 |
| 120 | 13.4 | 24 / 2270 | high 2270 | 66,499,832 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `seepFoot` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check174 78db9099692e 0.174.0 4.9 seepFoot`.

![Runoff channels and supported river debris at 4.9 s, 0.173.0 left and 0.174.0 right](preview/mir-174.png)

</details>

<a id="v175"></a>

## 0.175.0 · Open branch ends through the flight pass

[![Original and fully enhanced chase](preview/mir-175-before-after.png)](video/mir-175-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-175-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-175.mp4?raw=1)** · 0.174.0 → 0.175.0 · Still at 6 s.

Tapered the outer sprays and cut small gaps in the colour and shadow passes. The distant mesh takes its width at each height from the existing shaped nursery. Watch the edge against the river and follow the tree next to the right wing across the bend.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.174.0 | 6.7 | 10.1 | 2 / 2725 | 2,724,811 | 220 | 48.4% |
| 0.175.0 | 6.7 | 10.0 | 0 / 2900 | 2,724,811 | 220 | 49.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (2052 channels, peak 1), 13 (2052 channels, peak 1), 16.7 (2052 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1608 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.174.0 | 1 | 6.7 | 9.9 | 1 / 3137 | 41.0% |
| 0.174.0 | 2 | 6.7 | 10.1 | 2 / 2725 | 48.4% |
| 0.174.0 | 3 | 6.7 | 10.1 | 12 / 2554 | 56.1% |
| 0.175.0 | 1 | 6.7 | 10.0 | 4 / 3012 | 38.0% |
| 0.175.0 | 2 | 6.7 | 10.0 | 0 / 2900 | 49.0% |
| 0.175.0 | 3 | 6.7 | 10.1 | 5 / 2718 | 46.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (965 frames) · Medium 10.0 ms (639 frames) · High 13.3 ms (425 frames) · Ultra 16.6 ms (399 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 5 late intervals in 2426. Tier counts {'high': 2426}.

[0.4 s](preview/mir-175-at-0.4.png) · [2.6 s](preview/mir-175-at-2.6.png) · [5.75 s](preview/mir-175-at-5.75.png) · [6.25 s](preview/mir-175-at-6.25.png) · [16.7 s](preview/mir-175-at-16.7.png) · [root positions at 5.75 s](preview/mir-175-shelf-5.75.png) · [root positions at 6 s](preview/mir-175-shelf-6.png) · [root positions at 6.25 s](preview/mir-175-shelf-6.25.png)

At 6 s, 64,542 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

An isolated crown at fixed light and fixed wind was swept towards and away from the transition. Counts are covered colour pixels, mean summed RGB byte values over the covered region and depth-material coverage from the same direction. Each return matched its outward reading. This probe checks the caster silhouette, not a shadow receiver.

| Range (m) | 0.174.0 | 0.175.0 |
| --- | --- | --- |
| 112 | 3021 / 32 / 3021 | 3037 / 35 / 3037 |
| 140 | 2836 / 30 / 2836 | 2881 / 34 / 2881 |
| 162 | 2722 / 29 / 2722 | 2769 / 34 / 2769 |
| 180 | 2701 / 29 / 2701 | 2760 / 34 / 2760 |
| 208 | 2307 / 40 / 2307 | 2951 / 35 / 2951 |

After preset and layer cycling, cold return: 13 s changed 1557 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 23,915 input colour channels (peak 0.0151367) and 2,062 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 13.3, forest 13.3, river 9.9, light 13.2, motion 13.3, film 13.3, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 3 / 2637 | high 2637 | 66,499,832 |
| 40 | 13.3 | 15 / 2615 | high 2615 | 66,499,832 |
| 60 | 13.3 | 23 / 2465 | high 2465 | 66,499,832 |
| 80 | 13.4 | 35 / 2170 | high 2170 | 66,499,832 |
| 100 | 13.4 | 36 / 2238 | high 2238 | 66,499,832 |
| 120 | 13.3 | 23 / 2380 | high 2380 | 66,499,832 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `frayedTips` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check175 f6c1632cf909 0.175.0 6 frayedTips`.

![Open branch ends through the flight pass at 6 s, 0.174.0 left and 0.175.0 right](preview/mir-175.png)

</details>

<a id="v176"></a>

## 0.176.0 · Sheltered stands and litter along the slopes

[![Original and fully enhanced chase](preview/mir-176-before-after.png)](video/mir-176-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-176-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-176.mp4?raw=1)** · 0.175.0 → 0.176.0 · Still at 12 s.

Aligned the conifer groups, lower shrubs and leaf litter with a shared hillside contour. The dry chute stays open. A crown-area limit controls overlapping patches. Follow the right slope from the river up through the darker core and younger trees. The green strip breaks at the rock chute.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.175.0 | 6.7 | 10.0 | 2 / 2897 | 2,758,836 | 242 | 35.1% |
| 0.176.0 | 6.7 | 10.0 | 4 / 2800 | 2,640,039 | 242 | 30.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.175.0 | 1 | 6.7 | 10.0 | 3 / 3047 | 41.7% |
| 0.175.0 | 2 | 6.7 | 10.0 | 2 / 2897 | 35.1% |
| 0.175.0 | 3 | 6.7 | 10.0 | 6 / 2809 | 30.2% |
| 0.176.0 | 1 | 6.7 | 10.1 | 13 / 2778 | 52.0% |
| 0.176.0 | 2 | 6.7 | 10.0 | 2 / 2987 | 36.8% |
| 0.176.0 | 3 | 6.7 | 10.0 | 4 / 2800 | 30.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1055 frames) · Medium 6.8 ms (865 frames) · High 13.4 ms (538 frames) · Ultra 16.6 ms (479 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 2 late intervals in 2759. Tier counts {'high': 2759}.

[2.6 s](preview/mir-176-at-2.6.png) · [6 s](preview/mir-176-at-6.png) · [7.7 s](preview/mir-176-at-7.7.png) · [9.8 s](preview/mir-176-at-9.8.png) · [19.25 s](preview/mir-176-at-19.25.png) · [grove 6 s before](preview/mir-176-grove-6-0.png) · [grove 6 s after](preview/mir-176-grove-6-1.png) · [grove 12 s before](preview/mir-176-grove-12-0.png) · [grove 12 s after](preview/mir-176-grove-12-1.png) · [grove 19.25 s before](preview/mir-176-grove-19.25-0.png) · [grove 19.25 s after](preview/mir-176-grove-19.25-1.png) · [plants 6 s before](preview/mir-176-plants-6-0.png) · [plants 6 s after](preview/mir-176-plants-6-1.png) · [plants 12 s before](preview/mir-176-plants-12-0.png) · [plants 12 s after](preview/mir-176-plants-12-1.png) · [plants 19.25 s before](preview/mir-176-plants-19.25-0.png) · [plants 19.25 s after](preview/mir-176-plants-19.25-1.png) · [with understory](preview/mir-176-cover.png) · [without understory](preview/mir-176-bare.png)

At 12 s, 96,452 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 2.6 s | 48 / 16110 / 3432 | 74 / 19966 / 2645 |
| 6 s | 0 / 11038 / 7849 | 2413 / 7439 / 8590 |
| 16.7 s | 3771 / 10946 / 2370 | 102 / 13059 / 2286 |

After preset and layer cycling, cold return: 13 s changed 1131 channels, peak 1, first byte 18885, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 24,622 input colour channels (peak 0.0151367) and 2,004 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, crownBudget 10.1, forest 10, river 6.8, light 10, motion 10, film 9.9, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 1 / 2969 | high 2969 | 73,215,496 |
| 40 | 10.0 | 3 / 2775 | high 2775 | 73,215,496 |
| 60 | 13.3 | 8 / 2394 | high 2394 | 73,215,496 |
| 80 | 13.4 | 25 / 2045 | high 2045 | 73,215,496 |
| 100 | 16.6 | 82 / 1658 | high 1658 | 73,215,496 |
| 120 | 13.4 | 35 / 1756 | high 1756 | 73,215,496 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shelter` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check176 c6843d398e41 0.176.0 12 shelter`.

![Sheltered stands and litter along the slopes at 12 s, 0.175.0 left and 0.176.0 right](preview/mir-176.png)

</details>

<a id="v177"></a>

## 0.177.0 · Connected gullies and sheltered snow

[![Original and fully enhanced chase](preview/mir-177-before-after.png)](video/mir-177-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-177-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-177.mp4?raw=1)** · 0.176.0 → 0.177.0 · Still at 16.7 s.

Cut branching channels across the upper flanks. Snow collects inside sheltered gullies and thins on sunlit rock. Root triangles stay protected. Trace the snow across the upper third of the valley. The windward wall breaks the snow into patches as the route turns.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.176.0 | 6.7 | 10.1 | 1 / 2764 | 3,111,778 | 254 | 56.3% |
| 0.177.0 | 6.7 | 10.0 | 3 / 2889 | 3,111,778 | 254 | 40.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 16.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.176.0 | 1 | 6.7 | 10.1 | 1 / 2764 | 56.3% |
| 0.176.0 | 2 | 6.7 | 10.0 | 2 / 2773 | 38.3% |
| 0.176.0 | 3 | 6.7 | 10.2 | 7 / 2596 | 46.3% |
| 0.177.0 | 1 | 6.7 | 10.0 | 5 / 2945 | 41.0% |
| 0.177.0 | 2 | 6.7 | 10.0 | 3 / 2889 | 40.1% |
| 0.177.0 | 3 | 6.7 | 10.1 | 2 / 2587 | 43.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (707 frames) · Medium 6.8 ms (745 frames) · High 13.4 ms (406 frames) · Ultra 13.3 ms (439 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 4 late intervals in 2676. Tier counts {'high': 2676}.

[0.4 s](preview/mir-177-at-0.4.png) · [6 s](preview/mir-177-at-6.png) · [12 s](preview/mir-177-at-12.png) · [19.25 s](preview/mir-177-at-19.25.png) · [clay 0.4 s before](preview/mir-177-clay-0.4-0.png) · [clay 0.4 s after](preview/mir-177-clay-0.4-1.png) · [clay 6 s before](preview/mir-177-clay-6-0.png) · [clay 6 s after](preview/mir-177-clay-6-1.png) · [clay 12 s before](preview/mir-177-clay-12-0.png) · [clay 12 s after](preview/mir-177-clay-12-1.png) · [clay 16.7 s before](preview/mir-177-clay-16.7-0.png) · [clay 16.7 s after](preview/mir-177-clay-16.7-1.png) · [clay 19.25 s before](preview/mir-177-clay-19.25-0.png) · [clay 19.25 s after](preview/mir-177-clay-19.25-1.png) · [depth 0.4 s before](preview/mir-177-depth-0.4-0.png) · [depth 0.4 s after](preview/mir-177-depth-0.4-1.png) · [depth 6 s before](preview/mir-177-depth-6-0.png) · [depth 6 s after](preview/mir-177-depth-6-1.png) · [depth 12 s before](preview/mir-177-depth-12-0.png) · [depth 12 s after](preview/mir-177-depth-12-1.png) · [depth 16.7 s before](preview/mir-177-depth-16.7-0.png) · [depth 16.7 s after](preview/mir-177-depth-16.7-1.png) · [depth 19.25 s before](preview/mir-177-depth-19.25-0.png) · [depth 19.25 s after](preview/mir-177-depth-19.25-1.png)

At 16.7 s, 25,509 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The first drainage pass displaced a planted face. The final pass protects every triangle touching the planting band at 111 m on the ribbed geometry, including its upper corner. The support test plants first, switches to the drained surface and then measures root-to-triangle distances.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 1463 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 24,641 input colour channels (peak 0.0151367) and 2,010 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.6, crownBudget 13.2, forest 10, river 10, light 13.3, motion 10.1, film 10, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 0 / 2875 | high 2875 | 73,215,496 |
| 40 | 10.0 | 7 / 2700 | high 2700 | 73,215,496 |
| 60 | 13.3 | 12 / 2455 | high 2455 | 73,215,496 |
| 80 | 10.2 | 5 / 2464 | high 2464 | 73,215,496 |
| 100 | 10.1 | 7 / 2648 | high 2648 | 73,215,496 |
| 120 | 10.1 | 1 / 2644 | high 2644 | 73,215,496 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `alpineFlow` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check177 86ad99c90105 0.177.0 16.7 alpineFlow`.

![Connected gullies and sheltered snow at 16.7 s, 0.176.0 left and 0.177.0 right](preview/mir-177.png)

</details>

<a id="v178"></a>

## 0.178.0 · Broken salt benches and a sheltered inlet

[![Original and fully enhanced coast](preview/mir-178-before-after.png)](video/mir-178-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-178-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-178.mp4?raw=1)** · 0.177.0 → 0.178.0 · Still at 0.6 s.

The timing baseline is 0.177.0. The intervening 0.177.1 guide and test update retains the same route scripts and frame history. The packages include both changes.

Split the low notch and interrupted the long coastal seams. The exposed bank has lower scrub, visible roots and a setback beside the pier. Look at the right edge at water level, then follow the last trees near the workshops.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.177.0 | 6.6 | 10.0 | 1 / 3382 | 3,354,923 | 333 | 61.9% |
| 0.178.0 | 6.6 | 10.1 | 0 / 3220 | 2,965,204 | 332 | 71.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.177.0 | 1 | 6.6 | 10.0 | 0 / 3458 | 68.0% |
| 0.177.0 | 2 | 6.6 | 10.0 | 1 / 3382 | 61.9% |
| 0.177.0 | 3 | 6.7 | 10.1 | 3 / 2984 | 70.4% |
| 0.178.0 | 1 | 6.6 | 10.1 | 0 / 3220 | 71.2% |
| 0.178.0 | 2 | 6.6 | 10.0 | 0 / 3547 | 60.6% |
| 0.178.0 | 3 | 6.6 | 10.2 | 6 / 3092 | 68.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1024 frames) · Medium 9.9 ms (743 frames) · High 10.1 ms (589 frames) · Ultra 13.4 ms (435 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 10 late intervals in 2955. Tier counts {'high': 2955}.

[0.86 s](preview/mir-178-at-0.86.png) · [1.5 s](preview/mir-178-at-1.5.png) · [2.55 s](preview/mir-178-at-2.55.png) · [wet roughness](preview/mir-178-roughness-0.6.png) · [normal](preview/mir-178-normal-0.6.png) · [albedo](preview/mir-178-albedo-0.6.png) · [rock only](preview/mir-178-without-windEdge.png) · [vegetation only](preview/mir-178-without-splitTide.png)

At 0.6 s, 134,918 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 0.6 s | 0 / 28822 / 1598 | 0 / 25123 / 1702 |
| 1.5 s | 0 / 21863 / 0 | 0 / 14316 / 0 |
| 2.55 s | 0 / 0 / 0 | 0 / 0 / 0 |
| 3.9 s | 0 / 0 / 0 | 0 / 0 / 0 |

Right bank at 0.6 s. Each half of the lossless 960 x 540 comparison excludes the header. Sample rectangles use exclusive upper bounds. Pearson correlation compares first vertical differences of encoded RGB luma (0.2126, 0.7152, 0.0722) with their shifted values on overlapping rows. Peak covers lags 5 to 32 px. Standard deviation of the same first differences tracks local contrast. Areas overlap and include lighting, edges and foreground foliage.

| Sample | x, y | 10 px | 20 px | 30 px | Peak | Contrast |
| --- | --- | --- | --- | --- | --- | --- |
| Narrow Before | 855-899, 263-394 | 0.336 | 0.270 | 0.219 | 10 px (0.336) | 5.40 |
| Narrow After | 855-899, 263-394 | -0.011 | 0.001 | 0.009 | 26 px (0.059) | 4.77 |
| Wide Before | 844-929, 228-372 | 0.145 | 0.127 | 0.121 | 10 px (0.145) | 6.01 |
| Wide After | 844-929, 228-372 | -0.035 | 0.017 | -0.011 | 32 px (0.037) | 6.05 |
| Adjacent Before | 810-885, 250-365 | 0.266 | 0.144 | 0.103 | 10 px (0.266) | 5.31 |
| Adjacent After | 810-885, 250-365 | -0.013 | -0.013 | -0.027 | 18 px (0.040) | 4.82 |

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 37 input colour channels (peak 0.000976562) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, skyBlocks 9.8, reflections 6.7, portLight 9.9, screenTrees 6.8, gableYards 6.8, streetLinks 10, baySections 6.7, all 9.9. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 14 / 2408 | high 2408 | 14,645,376 |
| 40 | 13.3 | 13 / 2689 | high 2689 | 14,645,376 |
| 60 | 10.1 | 7 / 2838 | high 2838 | 14,645,376 |
| 80 | 13.3 | 12 / 2676 | high 2676 | 14,645,376 |
| 100 | 10.1 | 9 / 3103 | high 3103 | 14,645,376 |
| 120 | 10.1 | 13 / 3063 | high 3063 | 14,645,376 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `splitTide,windEdge` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check178 5b9aac37ac38 0.178.0 0.6 splitTide,windEdge`.

![Broken salt benches and a sheltered inlet at 0.6 s, 0.177.0 left and 0.178.0 right](preview/mir-178.png)

</details>

<a id="v179"></a>

## 0.179.0 · Warehouse runs, office atria and open courts

[![Original and fully enhanced coast](preview/mir-179-before-after.png)](video/mir-179-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-179-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-179.mp4?raw=1)** · 0.178.0 → 0.179.0 · Still at 3.9 s.

Linked stepped warehouse roofs, carved open office atria and set back the marina wings. Reflections sample the same volumes. All three landmarks and the street thresholds retain their positions. Read the adjoining port roofs, then the empty centre between office wings and the marina opening to the channel.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.178.0 | 3.4 | 6.7 | 1 / 4090 | 1,208,539 | 266 | 35.0% |
| 0.179.0 | 3.4 | 6.7 | 2 / 4382 | 1,234,663 | 264 | 33.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.1 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.178.0 | 1 | 3.4 | 6.8 | 0 / 4154 | 51.2% |
| 0.178.0 | 2 | 3.4 | 6.7 | 0 / 4265 | 32.9% |
| 0.178.0 | 3 | 3.4 | 6.7 | 1 / 4090 | 35.0% |
| 0.179.0 | 1 | 3.4 | 6.7 | 0 / 4309 | 41.4% |
| 0.179.0 | 2 | 3.4 | 6.7 | 2 / 4382 | 33.5% |
| 0.179.0 | 3 | 6.6 | 10.0 | 0 / 3568 | 53.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1165 frames) · Medium 6.7 ms (889 frames) · High 6.8 ms (799 frames) · Ultra 6.8 ms (765 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3952. Tier counts {'high': 3952}.

[2.55 s](preview/mir-179-at-2.55.png) · [6.5 s](preview/mir-179-at-6.5.png) · [7.7 s](preview/mir-179-at-7.7.png) · [9.1 s](preview/mir-179-at-9.1.png) · [clay 2.55 s before](preview/mir-179-clay-2.55-0.png) · [clay 2.55 s after](preview/mir-179-clay-2.55-1.png) · [clay 3.9 s before](preview/mir-179-clay-3.9-0.png) · [clay 3.9 s after](preview/mir-179-clay-3.9-1.png) · [clay 6.5 s before](preview/mir-179-clay-6.5-0.png) · [clay 6.5 s after](preview/mir-179-clay-6.5-1.png) · [clay 7.7 s before](preview/mir-179-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-179-clay-7.7-1.png) · [clay 9.1 s before](preview/mir-179-clay-9.1-0.png) · [clay 9.1 s after](preview/mir-179-clay-9.1-1.png) · [outline 2.55 s before](preview/mir-179-outline-2.55-0.png) · [outline 2.55 s after](preview/mir-179-outline-2.55-1.png) · [outline 3.9 s before](preview/mir-179-outline-3.9-0.png) · [outline 3.9 s after](preview/mir-179-outline-3.9-1.png) · [outline 6.5 s before](preview/mir-179-outline-6.5-0.png) · [outline 6.5 s after](preview/mir-179-outline-6.5-1.png) · [outline 7.7 s before](preview/mir-179-outline-7.7-0.png) · [outline 7.7 s after](preview/mir-179-outline-7.7-1.png) · [outline 9.1 s before](preview/mir-179-outline-9.1-0.png) · [outline 9.1 s after](preview/mir-179-outline-9.1-1.png)

At 3.9 s, 93,351 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The channel check covers 169 occupied plots, 11 open squares and three landmarks. It compares the sampled reflected height at each volume centre against the new massing.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 34 input colour channels (peak 0.000976562) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, skyBlocks 6.8, reflections 6.7, portLight 10, screenTrees 6.8, gableYards 10, streetLinks 10, baySections 6.8, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.8 | 1 / 3685 | high 3685 | 16,501,956 |
| 40 | 10.2 | 5 / 3073 | high 3073 | 16,501,956 |
| 60 | 10.0 | 2 / 3500 | high 3500 | 16,501,956 |
| 80 | 10.0 | 0 / 3610 | high 3610 | 16,501,956 |
| 100 | 10.0 | 1 / 3522 | high 3522 | 16,501,956 |
| 120 | 10.0 | 0 / 3593 | high 3593 | 16,501,956 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `courtyards` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check179 1a93f0f55aea 0.179.0 3.9 courtyards`.

![Warehouse runs, office atria and open courts at 3.9 s, 0.178.0 left and 0.179.0 right](preview/mir-179.png)

</details>

<a id="v180"></a>

## 0.180.0 · Brick courses, concrete slabs and rooftop services

[![Original and fully enhanced coast](preview/mir-180-before-after.png)](video/mir-180-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-180-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-180.mp4?raw=1)** · 0.179.0 → 0.180.0 · Still at 5.8 s.

Aligned masonry courses to floors and sill stains to bays. The exposed trim has a separate metal response. Gutter seams and roof plant break up large flat slabs. Compare the warehouse wall, pale concrete and dark roof drainage as the aircraft enters the business district.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.179.0 | 3.4 | 6.7 | 0 / 4160 | 1,264,298 | 266 | 34.3% |
| 0.180.0 | 3.4 | 6.8 | 0 / 4165 | 1,273,730 | 269 | 40.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (2 channels, peak 1), 13 (3 channels, peak 1), 16.7 (1 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 85 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.179.0 | 1 | 3.4 | 6.7 | 0 / 4354 | 39.3% |
| 0.179.0 | 2 | 3.4 | 6.7 | 0 / 4160 | 34.3% |
| 0.179.0 | 3 | 3.4 | 6.8 | 2 / 4011 | 35.8% |
| 0.180.0 | 1 | 3.4 | 6.8 | 0 / 4069 | 49.9% |
| 0.180.0 | 2 | 3.4 | 6.8 | 0 / 4165 | 40.0% |
| 0.180.0 | 3 | 6.6 | 6.8 | 0 / 3833 | 45.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1078 frames) · Medium 10.0 ms (723 frames) · High 10.0 ms (605 frames) · Ultra 9.9 ms (682 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3735. Tier counts {'high': 3735}.

[1.5 s](preview/mir-180-at-1.5.png) · [3.9 s](preview/mir-180-at-3.9.png) · [6.5 s](preview/mir-180-at-6.5.png) · [9.1 s](preview/mir-180-at-9.1.png) · [albedo at 3.9 s](preview/mir-180-albedo-3.9.png) · [albedo at 6.5 s](preview/mir-180-albedo-6.5.png) · [roughness at 3.9 s](preview/mir-180-roughness-3.9.png) · [roughness at 6.5 s](preview/mir-180-roughness-6.5.png) · [normals at 3.9 s](preview/mir-180-normals-3.9.png) · [normals at 6.5 s](preview/mir-180-normals-6.5.png)

At 5.8 s, 12,724 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 36 channels, peak 1, first byte 2023092, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 36 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, skyBlocks 6.7, reflections 6.7, portLight 6.8, screenTrees 6.7, gableYards 10, streetLinks 10, baySections 6.9, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 9.9 | 1 / 3439 | high 3439 | 16,518,724 |
| 40 | 10.0 | 3 / 3546 | high 3546 | 16,518,724 |
| 60 | 10.1 | 7 / 2755 | high 2755 | 16,518,724 |
| 80 | 10.1 | 10 / 3003 | high 3003 | 16,518,724 |
| 100 | 13.3 | 22 / 2699 | high 2699 | 16,518,724 |
| 120 | 13.4 | 34 / 2293 | high 2293 | 16,518,724 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `wallFinish` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check180 061c1d4d7aa1 0.180.0 5.8 wallFinish`.

![Brick courses, concrete slabs and rooftop services at 5.8 s, 0.179.0 left and 0.180.0 right](preview/mir-180.png)

</details>

<a id="v181"></a>

## 0.181.0 · Interior returns behind moving glass

[![Original and fully enhanced coast](preview/mir-181-before-after.png)](video/mir-181-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-181-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-181.mp4?raw=1)** · 0.180.0 → 0.181.0 · Still at 6.5 s.

Set bay divisions by building use and added visible ceiling, side wall and service-floor depth inside resolved rooms. The reflected sky moves with each panel while light groups stay anchored. Follow the lit office corner past the wing. The sky glides over fixed mullions and paired rooms.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.180.0 | 9.9 | 13.4 | 51 / 2245 | 1,251,518 | 265 | 82.7% |
| 0.181.0 | 9.9 | 16.5 | 68 / 2194 | 1,251,518 | 265 | 86.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.180.0 | 1 | 10.0 | 13.4 | 57 / 1959 | 96.9% |
| 0.180.0 | 2 | 6.8 | 13.4 | 22 / 2372 | 79.1% |
| 0.180.0 | 3 | 9.9 | 13.4 | 51 / 2245 | 82.7% |
| 0.181.0 | 1 | 10.0 | 16.6 | 72 / 1978 | 96.1% |
| 0.181.0 | 2 | 6.7 | 13.3 | 9 / 2891 | 70.1% |
| 0.181.0 | 3 | 9.9 | 16.5 | 68 / 2194 | 86.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (940 frames) · Medium 13.3 ms (506 frames) · High 16.7 ms (331 frames) · Ultra 16.6 ms (349 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 103 late intervals in 1966. Tier counts {'high': 1427, 'medium': 539}.

[3.9 s](preview/mir-181-at-3.9.png) · [5.8 s](preview/mir-181-at-5.8.png) · [7.7 s](preview/mir-181-at-7.7.png) · [9.1 s](preview/mir-181-at-9.1.png) · [combined at 5.8 s](preview/mir-181-combined-5.8.png) · [combined at 6.5 s](preview/mir-181-combined-6.5.png) · [combined at 7.7 s](preview/mir-181-combined-7.7.png) · [rooms at 5.8 s](preview/mir-181-rooms-5.8.png) · [rooms at 6.5 s](preview/mir-181-rooms-6.5.png) · [rooms at 7.7 s](preview/mir-181-rooms-7.7.png) · [glints at 5.8 s](preview/mir-181-glints-5.8.png) · [glints at 6.5 s](preview/mir-181-glints-6.5.png) · [glints at 7.7 s](preview/mir-181-glints-7.7.png)

At 6.5 s, 14,201 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Checked 348 frontage transitions across 167 distinct 12 m boundaries in both directions. The largest difference was 49 pixels over one RGB level and the largest channel change was 121.

Rotating the reflected direction alone at 6.5 s left the isolated room image identical and changed the reflected sky. During the moving pass 33 of 34 samples changed with local reflections.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 38 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, skyBlocks 10.1, reflections 6.7, portLight 10, screenTrees 10.1, gableYards 13.3, streetLinks 10.1, baySections 16.7, all 13.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

**Second High series on the same two builds.** The first run reached 96.9% system CPU utilization. In a new browser the middle p95 was 10.1 ms before and 10.0 ms after. The original series remains in the ledger. Total CPU activity includes other work on this computer. It cannot isolate shader cost.

| Build | Run | Median (ms) | p95 (ms) | Late / frames | CPU busy |
| --- | --- | --- | --- | --- | --- |
| 0.180 | 1 | 3.4 | 9.8 | 0 / 4028 | 54.1% |
| 0.180 | 2 | 6.6 | 10.1 | 9 / 3147 | 61.2% |
| 0.180 | 3 | 6.7 | 13.2 | 8 / 2726 | 64.2% |
| 0.181 | 1 | 6.6 | 10.0 | 0 / 3510 | 58.0% |
| 0.181 | 2 | 6.6 | 10.0 | 4 / 3173 | 62.7% |
| 0.181 | 3 | 6.7 | 13.2 | 5 / 2698 | 66.9% |

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 4 / 2715 | high 2715 | 16,518,724 |
| 40 | 16.6 | 71 / 1861 | high 1859, medium 2 | 16,518,724 |
| 60 | 13.3 | 25 / 1385 | medium 1078, high 307 | 16,518,724 |
| 80 | 13.9 | 57 / 2122 | high 2122 | 16,518,724 |
| 100 | 16.6 | 64 / 1901 | high 1901 | 16,518,724 |
| 120 | 13.5 | 75 / 2249 | high 1250, medium 579, low 420 | 16,518,724 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `recessView` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check181 c6c45dc6f8f9 0.181.0 6.5 recessView`.

![Interior returns behind moving glass at 6.5 s, 0.180.0 left and 0.181.0 right](preview/mir-181.png)

</details>

<a id="v182"></a>

## 0.182.0 · From each entrance to the quay

[![Original and fully enhanced coast](preview/mir-182-before-after.png)](video/mir-182-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-182-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-182.mp4?raw=1)** · 0.181.0 → 0.182.0 · Still at 9.1 s.

Connected door sills, sloping aprons and lowered curbs to the waterfront. Painted crossings stay flat. Warehouses have loading pads and the office and marina approaches have planted edges. Follow the crossings between planted pits and the marked paths to entrance ramps.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.181.0 | 6.7 | 13.3 | 6 / 2593 | 1,215,618 | 261 | 74.4% |
| 0.182.0 | 9.9 | 13.4 | 42 / 2266 | 1,238,778 | 270 | 84.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (3 channels, peak 1), 13 (3 channels, peak 1), 16.7 (1 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.181.0 | 1 | 6.7 | 10.1 | 10 / 2843 | 74.8% |
| 0.181.0 | 2 | 6.7 | 13.3 | 6 / 2593 | 74.4% |
| 0.181.0 | 3 | 6.7 | 13.5 | 67 / 2416 | 82.1% |
| 0.182.0 | 1 | 9.9 | 13.4 | 42 / 2266 | 84.0% |
| 0.182.0 | 2 | 6.7 | 13.3 | 15 / 2686 | 75.0% |
| 0.182.0 | 3 | 10.0 | 16.6 | 74 / 1968 | 93.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (894 frames) · Medium 13.3 ms (479 frames) · High 16.7 ms (341 frames) · Ultra 13.4 ms (397 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 47 late intervals in 2442. Tier counts {'high': 2022, 'medium': 420}.

[2.55 s](preview/mir-182-at-2.55.png) · [3.9 s](preview/mir-182-at-3.9.png) · [6.5 s](preview/mir-182-at-6.5.png) · [11.5 s](preview/mir-182-at-11.5.png) · [ground mask at 2.55 s](preview/mir-182-paving-2.55-1.png) · [ground mask at 3.9 s](preview/mir-182-paving-3.9-1.png) · [ground mask at 6.5 s](preview/mir-182-paving-6.5-1.png) · [ground mask at 9.1 s](preview/mir-182-paving-9.1-1.png) · [ground mask at 11.5 s](preview/mir-182-paving-11.5-1.png)

At 9.1 s, 1,622 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The first approach mesh submitted 1,256,238 triangles at this pose. Its middle High p95 changed from 13.4 to 16.6 ms. Drawing paint as a single face and trimming the approach batches at the existing distance reduced the count to 1,238,778 with all 29 crossing axes preserved. Timings below use the revised mesh. System load varied between runs.

Checked 14 frontage transitions across 7 distinct 12 m boundaries in both directions. The largest difference was 1 pixels over one RGB level and the largest channel change was 83.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, skyBlocks 10.1, reflections 6.7, portLight 10.1, screenTrees 16.8, gableYards 13.4, streetLinks 13.3, baySections 16.7, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 5 / 2446 | high 2446 | 16,618,968 |
| 40 | 10.1 | 5 / 2891 | high 2891 | 16,618,968 |
| 60 | 10.1 | 2 / 2793 | high 2793 | 16,618,968 |
| 80 | 10.0 | 0 / 3288 | high 3288 | 16,618,968 |
| 100 | 10.2 | 20 / 2910 | high 2910 | 16,618,968 |
| 120 | 13.3 | 14 / 2499 | high 2499 | 16,618,968 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quayDoors` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check182 92f6fd90618b 0.182.0 9.1 quayDoors`.

![From each entrance to the quay at 9.1 s, 0.181.0 left and 0.182.0 right](preview/mir-182.png)

</details>

<a id="v183"></a>

## 0.183.0 · Broken winter shelves and branch snow

[![Original and fully enhanced rally](preview/mir-183-before-after.png)](video/mir-183-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-183-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-183.mp4?raw=1)** · 0.182.0 → 0.183.0 · Still at 8.1 s.

Cut a second fracture across the roadside rock and seated the toe below the terrain. Snow accumulates by exposure on individual boughs. Gaps use the same clipping in the depth pass. Track the cap below the first pole, the shadow falling across the verge and the gaps in the lower branches.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.182.0 | 6.6 | 13.1 | 31 / 3035 | 2,548,953 | 317 | 85.7% |
| 0.183.0 | 6.7 | 10.1 | 20 / 2935 | 2,548,953 | 317 | 88.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.182.0 | 1 | 3.4 | 6.8 | 3 / 4232 | 65.5% |
| 0.182.0 | 2 | 6.7 | 13.3 | 61 / 2395 | 93.6% |
| 0.182.0 | 3 | 6.6 | 13.1 | 31 / 3035 | 85.7% |
| 0.183.0 | 1 | 6.7 | 10.1 | 20 / 2935 | 88.1% |
| 0.183.0 | 2 | 3.4 | 9.8 | 2 / 4253 | 63.2% |
| 0.183.0 | 3 | 6.6 | 13.3 | 25 / 3141 | 75.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.2 ms (602 frames) · Medium 23.4 ms (332 frames) · High 30.0 ms (279 frames) · Ultra 26.7 ms (312 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 78 late intervals in 2225. Tier counts {'high': 1745, 'medium': 480}.

[5 s](preview/mir-183-at-5.png) · [10.4 s](preview/mir-183-at-10.4.png) · [12 s](preview/mir-183-at-12.png) · [12.8 s](preview/mir-183-at-12.8.png) · [firGaps difference mask at 8.1 s](preview/mir-183-mask-firGaps-8.1.png) · [firGaps difference mask at 12 s](preview/mir-183-mask-firGaps-12.png) · [leeCaps difference mask at 8.1 s](preview/mir-183-mask-leeCaps-8.1.png) · [leeCaps difference mask at 12 s](preview/mir-183-mask-leeCaps-12.png) · [contactWake difference mask at 8.1 s](preview/mir-183-mask-contactWake-8.1.png) · [contactWake difference mask at 12 s](preview/mir-183-mask-contactWake-12.png) · [shadows difference mask at 8.1 s](preview/mir-183-mask-shadows-8.1.png) · [shadows difference mask at 12 s](preview/mir-183-mask-shadows-12.png) · [sharp at 5 s](preview/mir-183-sharp-5.png) · [sharp at 8.1 s](preview/mir-183-sharp-8.1.png) · [sharp at 10.4 s](preview/mir-183-sharp-10.4.png) · [sharp at 12 s](preview/mir-183-sharp-12.png) · [sharp at 12.8 s](preview/mir-183-sharp-12.8.png) · [without firGaps at 8.1 s](preview/mir-183-without-firGaps-8.1.png) · [without firGaps at 12 s](preview/mir-183-without-firGaps-12.png) · [without leeCaps at 8.1 s](preview/mir-183-without-leeCaps-8.1.png) · [without leeCaps at 12 s](preview/mir-183-without-leeCaps-12.png) · [without shadows at 8.1 s](preview/mir-183-without-shadows-8.1.png) · [without shadows at 12 s](preview/mir-183-without-shadows-12.png)

At 8.1 s, 147,990 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

White pixels in each mask changed by more than one RGB level with the named switch off. Counts include indirect effects such as shadows.

| Pose | Switch | Changed pixels |
| --- | --- | --- |
| 8.1 s | firGaps | 285,017 |
| 8.1 s | leeCaps | 15,438 |
| 8.1 s | contactWake | 56,769 |
| 8.1 s | shadows | 507,703 |
| 12 s | firGaps | 355,865 |
| 12 s | leeCaps | 38,206 |
| 12 s | contactWake | 43,798 |
| 12 s | shadows | 500,624 |

Loaded True, 7,236 faces, minimum road centre distance 6.157 m and minimum edge burial 0.230 m. Loaded False, 7,236 faces, minimum road centre distance 6.153 m and minimum edge burial 0.173 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 11 input colour channels (peak 0.000976562) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 0.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, frostShelves 16.6, reflection 6.7, shadows 13.3, spray 13.4, blur 13.3, floeRelief 10.1, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 11 / 3377 | high 3377 | 2,006,528 |
| 40 | 10.1 | 12 / 2991 | high 2991 | 2,006,528 |
| 60 | 13.4 | 54 / 2433 | high 2433 | 2,006,528 |
| 80 | 10.0 | 11 / 3265 | high 3265 | 2,006,528 |
| 100 | 10.0 | 4 / 3486 | high 3486 | 2,006,528 |
| 120 | 10.0 | 8 / 3212 | high 3212 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `leeCaps,firGaps` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check183 34fb00c336fe 0.183.0 8.1 leeCaps,firGaps`.

![Broken winter shelves and branch snow at 8.1 s, 0.182.0 left and 0.183.0 right](preview/mir-183.png)

</details>

<a id="v184"></a>

## 0.184.0 · Powder, compacted tracks and clear ice

[![Original and fully enhanced rally](preview/mir-184-before-after.png)](video/mir-184-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-184-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-184.mp4?raw=1)** · 0.183.0 → 0.184.0 · Still at 10.4 s.

Used the wheel history to shape loose ridges and compressed snow. The reflector and road share the same polished patches. Distant grain and spray are toned down. Track the grooves through the ice, then check the shadow behind the bumper and the spray under steering and braking.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.183.0 | 3.4 | 9.9 | 6 / 4082 | 2,487,955 | 318 | 61.6% |
| 0.184.0 | 6.6 | 10.0 | 11 / 3516 | 2,487,955 | 318 | 70.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 2 changed channels (peak 1), 1 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.183.0 | 1 | 6.6 | 10.0 | 3 / 3485 | 79.3% |
| 0.183.0 | 2 | 3.4 | 9.9 | 6 / 4132 | 64.3% |
| 0.183.0 | 3 | 3.4 | 9.9 | 6 / 4082 | 61.6% |
| 0.184.0 | 1 | 3.4 | 10.0 | 2 / 3858 | 69.9% |
| 0.184.0 | 2 | 6.7 | 13.3 | 40 / 2850 | 86.2% |
| 0.184.0 | 3 | 6.6 | 10.0 | 11 / 3516 | 70.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (744 frames) · Medium 10.1 ms (593 frames) · High 16.6 ms (495 frames) · Ultra 13.4 ms (555 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 14 late intervals in 3124. Tier counts {'high': 3124}.

[8.1 s](preview/mir-184-at-8.1.png) · [9.5 s](preview/mir-184-at-9.5.png) · [11.24 s](preview/mir-184-at-11.24.png) · [12 s](preview/mir-184-at-12.png) · [12.8 s](preview/mir-184-at-12.8.png) · [sharp at 10.4 s](preview/mir-184-sharp-10.4.png) · [matte at 10.4 s](preview/mir-184-matte-10.4.png) · [roughness at 10.4 s](preview/mir-184-roughness-10.4.png) · [normal at 10.4 s](preview/mir-184-normal-10.4.png) · [dry at 10.4 s](preview/mir-184-dry-10.4.png) · [wheel response: coast](preview/mir-184-wheel-coast.png) · [wheel response: brake](preview/mir-184-wheel-brake.png) · [wheel response: slip](preview/mir-184-wheel-slip.png) · [wheel response: settled](preview/mir-184-wheel-settled.png)

At 10.4 s, 30,795 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 18 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.6, frostShelves 13.4, reflection 13.3, shadows 9.9, spray 10.1, blur 16.8, floeRelief 19.9, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

**Full stop.** After 580 idle steps at 60 Hz, hold the brake to zero speed. Repeat with left and right steering for the first 12 braking steps. All three stops took 243 steps (4.05 s) and 40.330 m from 26 m/s, with zero impacts. The steering pulses moved the car 1.885 m to either side. Speed, slip, lateral position, contacts and clock matched [the 0.170 controller](https://github.com/Folkex/folkex-blender-studio/blob/5242b1316f3c3cb23cbbc8920d06ed196aa52261/examples/make-it-real/track.mjs) on every step. The [stop test](../tests/winter.test.mjs) keeps the baseline independent of the rendered tracks.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 3 / 3911 | high 3911 | 2,006,528 |
| 40 | 10.1 | 17 / 2815 | high 2815 | 2,006,528 |
| 60 | 10.0 | 13 / 3239 | high 3239 | 2,006,528 |
| 80 | 10.1 | 33 / 3114 | high 3114 | 2,006,528 |
| 100 | 13.3 | 37 / 2423 | high 2423 | 2,006,528 |
| 120 | 13.0 | 36 / 3106 | high 3106 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `rutGlaze` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check184 a9109ae76f26 0.184.0 10.4 rutGlaze`.

![Powder, compacted tracks and clear ice at 10.4 s, 0.183.0 left and 0.184.0 right](preview/mir-184.png)

</details>

<a id="v185"></a>

## 0.185.0 · Physical surface sizes across three routes

[![Original and fully enhanced chase](preview/mir-185-before-after.png)](video/mir-185-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-185-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-185.mp4?raw=1)** · 0.184.0 → 0.185.0 · Still at 7.7 s.

Added metre-based formation, seam and facade sizes, a stable per-root cover fraction and projected detail thresholds. Verified the original and enhanced recordings on each route. Compare the cliff and spray silhouettes, then check the inlet and winter road in the full-route report.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.184.0 | 6.8 | 13.4 | 23 / 2293 | 2,583,369 | 264 | 64.0% |
| 0.185.0 | 10.0 | 13.4 | 53 / 1994 | 2,583,369 | 264 | 78.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 111 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.184.0 | 1 | 6.8 | 13.4 | 32 / 2295 | 67.9% |
| 0.184.0 | 2 | 6.8 | 13.4 | 22 / 2294 | 63.2% |
| 0.184.0 | 3 | 6.8 | 13.4 | 23 / 2293 | 64.0% |
| 0.185.0 | 1 | 10.0 | 13.4 | 53 / 1994 | 78.8% |
| 0.185.0 | 2 | 10.0 | 13.4 | 50 / 1977 | 76.8% |
| 0.185.0 | 3 | 6.8 | 13.4 | 18 / 2287 | 61.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (533 frames) · Medium 10.0 ms (694 frames) · High 16.7 ms (342 frames) · Ultra 16.8 ms (298 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 10 late intervals in 2390. Tier counts {'high': 2390}.

[0.4 s](preview/mir-185-at-0.4.png) · [4.9 s](preview/mir-185-at-4.9.png) · [6 s](preview/mir-185-at-6.png) · [12 s](preview/mir-185-at-12.png) · [16.7 s](preview/mir-185-at-16.7.png) · [19.25 s](preview/mir-185-at-19.25.png)

At 7.7 s, 123,803 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 7,913 input colour channels (peak 0.0012207) and 331 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 2 and for a restored switch was 2.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, crownBudget 13.4, forest 13.3, river 10, light 10, motion 10.1, film 10.1, all 10.2. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

**Adapter and image regression.** The stone shader uses one reusable numeric vector for hosts that do not pass a graphics constructor to the material hook. The earlier draft required one. All 69 PNGs from the three public stills and the six technical sequences were compared across the two runs. The three public files matched byte for byte. One channel differed by one level on the 0.184 half of the coastal 0.86 s sample. The other 68 PNGs matched exactly. The [rock material tests](../tests/lithology.test.mjs) include a host without injected constructors. See [all three route films](#from-0170-to-0185) and the [independent test report](#0185-desktop-and-input-checks) for the shipping build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 3 / 2746 | high 2746 | 73,215,496 |
| 40 | 13.4 | 38 / 2349 | high 1929, medium 420 | 73,215,496 |
| 60 | 13.4 | 19 / 2169 | high 2169 | 73,215,496 |
| 80 | 13.4 | 18 / 2262 | high 2262 | 73,215,496 |
| 100 | 16.7 | 134 / 1777 | high 937, medium 840 | 73,215,496 |
| 120 | 16.7 | 102 / 1708 | high 1708 | 73,215,496 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `siteScale` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check185 fcca9b6bd2f2 0.185.0 7.7 siteScale`.

![Physical surface sizes across three routes at 7.7 s, 0.184.0 left and 0.185.0 right](preview/mir-185.png)

</details>

## From 0.170 to 0.185

Each eight-second clip shows the original game and the full upgrade in 0.185. Controls, camera, timing and framing match. Expand a route to compare 0.185 with 0.170 or 0.184 in a separate 20-second replay. [See the desktop checks](#0185-desktop-and-input-checks).

### Mountain pursuit before and after

[![Mountain pursuit, original and fully upgraded at the same pose](preview/mir-185-before-after.png)](video/mir-185-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-185-before-after.mp4?raw=1)

<details>
<summary>Compare releases at 7.7 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.184 to 0.185 | [Still](preview/mir-185.png) | [Film](video/mir-185.mp4?raw=1) |
| 0.170 to 0.185 | [Still](preview/mir-170-185-chase.png) | [Film](video/mir-170-185-chase.mp4?raw=1) |

</details>

### Coastal flight before and after

[![Coastal flight, original and fully upgraded at the same pose](preview/mir-185-coast-before-after.png)](video/mir-185-coast-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-185-coast-before-after.mp4?raw=1)

<details>
<summary>Compare releases at 5.8 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.184 to 0.185 | [Still](preview/mir-185-coast.png) | [Film](video/mir-185-coast.mp4?raw=1) |
| 0.170 to 0.185 | [Still](preview/mir-170-185-coast.png) | [Film](video/mir-170-185-coast.mp4?raw=1) |

</details>

### Ice Run before and after

[![Ice Run, original and fully upgraded at the same pose](preview/mir-185-rally-before-after.png)](video/mir-185-rally-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-185-rally-before-after.mp4?raw=1)

<details>
<summary>Compare releases at 10.4 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.184 to 0.185 | [Still](preview/mir-185-rally.png) | [Film](video/mir-185-rally.mp4?raw=1) |
| 0.170 to 0.185 | [Still](preview/mir-170-185-rally.png) | [Film](video/mir-170-185-rally.mp4?raw=1) |

</details>

## 0.185 desktop and input checks

High compares 0.184 to 0.185 on the same RTX 2080 Super. Each value is the median of three p95 frame times from alternating 20-second runs at 1280 x 720. Lower is faster. Preset columns use separate 20-second samples in the extracted demo code after a two-second warm-up. Each adaptive window is 20 seconds in a separate continuous two-minute run. A 16.67 ms goal applies to each window. Values are rounded to 0.1 ms. Counts refer to the immediate and cumulative technical films.

| Route | High p95 before / after (ms) | Low / Medium / High / Ultra (ms) | Six Auto p95 windows (ms) | Matched video frames |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 13.4 / 13.4 | 6.7 / 6.8 / 10.0 / 13.3 | 10.1 / 13.4 / 13.4 / 13.4 / 16.7 / 16.7 | 480 + 480 |
| Coastal flight | 13.4 / 10.1 | 3.4 / 6.7 / 10.0 / 10.0 | 13.2 / 10.1 / 10.0 / 10.0 / 10.1 / 10.1 | 480 + 480 |
| Ice Run | 6.7 / 6.8 | 3.4 / 6.7 / 6.7 / 6.7 | 6.8 / 10.0 / 10.0 / 6.9 / 6.8 / 6.7 | 480 + 480 |

16 of 18 Auto windows met the desktop p95 goal using the recorded precision. CPU utilization includes the whole system. Texture estimates cover immutable 2D levels and exclude driver overhead.

An earlier unpublished candidate returned 13.4 / 13.4 / 16.7 / 16.7 / 16.7 / 13.4 ms in pursuit. Three of its six windows exceeded 16.67 ms. The stone material then switched to a reusable numeric vector to preserve support for a host without injected constructors. All three routes, films and measurements above were rebuilt after the change. Machine load varied, so the two sets cannot isolate the cost of this adjustment.

A fresh browser repeated the mountain pursuit. Four of the six windows met the target again. The two 16.7 ms windows leave sustained 60 Hz unconfirmed.

<details>
<summary>Adaptive windows and whole-system load</summary>

| Route | Run | End (s) | p95 (ms) | Late / frames | System busy | Frames per active tier |
| --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | First | 20 | 10.1 | 3 / 2746 | 45.1% | high 2746 |
| Mountain pursuit | First | 40 | 13.4 | 38 / 2349 | 65.9% | high 1929, medium 420 |
| Mountain pursuit | First | 60 | 13.4 | 19 / 2169 | 65.2% | high 2169 |
| Mountain pursuit | First | 80 | 13.4 | 18 / 2262 | 59.8% | high 2262 |
| Mountain pursuit | First | 100 | 16.7 | 134 / 1777 | 93.1% | high 937, medium 840 |
| Mountain pursuit | First | 120 | 16.7 | 102 / 1708 | 85.0% | high 1708 |
| Mountain pursuit | Repeat | 20 | 13.3 | 9 / 2266 | 73.3% | high 2266 |
| Mountain pursuit | Repeat | 40 | 13.4 | 47 / 1869 | 82.4% | high 1869 |
| Mountain pursuit | Repeat | 60 | 16.7 | 112 / 1863 | 93.0% | high 962, medium 901 |
| Mountain pursuit | Repeat | 80 | 16.7 | 122 / 2021 | 87.8% | medium 1121, high 900 |
| Mountain pursuit | Repeat | 100 | 13.4 | 44 / 2183 | 72.5% | medium 558, high 1625 |
| Mountain pursuit | Repeat | 120 | 16.6 | 64 / 1977 | 70.8% | high 1977 |
| Coastal flight | First | 20 | 13.2 | 11 / 2232 | 72.5% | high 2232 |
| Coastal flight | First | 40 | 10.1 | 6 / 3138 | 63.1% | high 3138 |
| Coastal flight | First | 60 | 10.0 | 2 / 3256 | 58.8% | high 3256 |
| Coastal flight | First | 80 | 10.0 | 0 / 3322 | 59.6% | high 3322 |
| Coastal flight | First | 100 | 10.1 | 5 / 3113 | 64.8% | high 3113 |
| Coastal flight | First | 120 | 10.1 | 5 / 2887 | 69.5% | high 2887 |
| Ice Run | First | 20 | 6.8 | 0 / 4214 | 59.0% | high 4214 |
| Ice Run | First | 40 | 10.0 | 5 / 3380 | 73.4% | high 3380 |
| Ice Run | First | 60 | 10.0 | 4 / 3803 | 60.9% | high 3803 |
| Ice Run | First | 80 | 6.9 | 3 / 3950 | 57.5% | high 3950 |
| Ice Run | First | 100 | 6.8 | 2 / 3866 | 59.5% | high 3866 |
| Ice Run | First | 120 | 6.7 | 0 / 4715 | 43.8% | high 4715 |

</details>

<details>
<summary>All alternating High runs and independent fixed presets</summary>

| Route | Build | Run | Median / p95 (ms) | Late / frames | System busy | Calls / triangles at still | Texture estimate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 0.184 | 1 | 6.8 / 13.4 | 32 / 2295 | 67.9% | 264 / 2,583,369 | 44.30 MiB |
| Mountain pursuit | 0.184 | 2 | 6.8 / 13.4 | 22 / 2294 | 63.2% | 264 / 2,583,369 | 44.30 MiB |
| Mountain pursuit | 0.184 | 3 | 6.8 / 13.4 | 23 / 2293 | 64.0% | 264 / 2,583,369 | 44.30 MiB |
| Mountain pursuit | 0.185 | 1 | 10.0 / 13.4 | 53 / 1994 | 78.8% | 264 / 2,583,369 | 44.30 MiB |
| Mountain pursuit | 0.185 | 2 | 10.0 / 13.4 | 50 / 1977 | 76.8% | 264 / 2,583,369 | 44.30 MiB |
| Mountain pursuit | 0.185 | 3 | 6.8 / 13.4 | 18 / 2287 | 61.9% | 264 / 2,583,369 | 44.30 MiB |
| Coastal flight | 0.184 | 1 | 6.9 / 13.4 | 29 / 2433 | 87.4% | 278 / 1,301,426 | 41.68 MiB |
| Coastal flight | 0.184 | 2 | 6.7 / 13.4 | 26 / 2597 | 76.2% | 278 / 1,301,426 | 41.68 MiB |
| Coastal flight | 0.184 | 3 | 9.9 / 13.4 | 42 / 2222 | 68.5% | 278 / 1,301,426 | 41.68 MiB |
| Coastal flight | 0.185 | 1 | 6.7 / 13.3 | 13 / 2720 | 76.5% | 278 / 1,301,426 | 42.02 MiB |
| Coastal flight | 0.185 | 2 | 6.6 / 10.1 | 7 / 3297 | 63.2% | 278 / 1,301,426 | 42.02 MiB |
| Coastal flight | 0.185 | 3 | 6.7 / 10.1 | 23 / 2988 | 67.8% | 278 / 1,301,426 | 42.02 MiB |
| Ice Run | 0.184 | 1 | 3.3 / 6.7 | 0 / 5126 | 46.5% | 318 / 2,487,955 | 18.20 MiB |
| Ice Run | 0.184 | 2 | 3.4 / 6.8 | 1 / 4374 | 57.8% | 318 / 2,487,955 | 18.20 MiB |
| Ice Run | 0.184 | 3 | 3.4 / 6.7 | 0 / 4821 | 48.2% | 318 / 2,487,955 | 18.20 MiB |
| Ice Run | 0.185 | 1 | 3.3 / 6.7 | 1 / 5114 | 44.6% | 318 / 2,487,955 | 18.20 MiB |
| Ice Run | 0.185 | 2 | 3.4 / 6.8 | 2 / 4148 | 62.9% | 318 / 2,487,955 | 18.20 MiB |
| Ice Run | 0.185 | 3 | 6.6 / 10.0 | 7 / 3700 | 68.5% | 318 / 2,487,955 | 18.20 MiB |

| Route | Tier | Median / p95 (ms) | Late / frames | System busy | Draws / triangles at 6 s |
| --- | --- | --- | --- | --- | --- |
| Mountain pursuit | low | 3.4 / 6.7 | 3 / 4640 | 57.8% | 77 / 660,176 |
| Mountain pursuit | medium | 3.4 / 6.8 | 2 / 4002 | 54.7% | 140 / 1,608,786 |
| Mountain pursuit | high | 6.7 / 10.0 | 6 / 2929 | 38.7% | 218 / 2,808,622 |
| Mountain pursuit | ultra | 9.9 / 13.3 | 15 / 2322 | 53.4% | 237 / 3,985,296 |
| Coastal flight | low | 3.3 / 3.4 | 3 / 5936 | 46.4% | 47 / 139,290 |
| Coastal flight | medium | 3.4 / 6.7 | 0 / 4055 | 53.2% | 184 / 844,930 |
| Coastal flight | high | 3.4 / 10.0 | 8 / 3724 | 49.9% | 278 / 1,332,740 |
| Coastal flight | ultra | 6.6 / 10.0 | 0 / 3512 | 52.6% | 278 / 1,529,222 |
| Ice Run | low | 3.3 / 3.4 | 2 / 5953 | 37.4% | 74 / 518,887 |
| Ice Run | medium | 3.4 / 6.7 | 0 / 4815 | 52.6% | 251 / 1,624,554 |
| Ice Run | high | 3.3 / 6.7 | 0 / 5446 | 35.2% | 317 / 2,479,660 |
| Ice Run | ultra | 3.4 / 6.7 | 0 / 4936 | 39.4% | 317 / 3,952,364 |

</details>

Mountain pursuit group check. High p95 in ms over 96 frames with each named group disabled in turn, all 10, crownBudget 13.4, forest 13.3, river 10, light 10, motion 10.1, film 10.1, all 10.2. These are short runs across part of the route.

Mountain pursuit against 0.170. The largest change in matched mean luma was 3.83 levels. The maximum fraction at 249 or above was 1.07% before and 1.07% after.

Mountain pursuit against 0.184. The largest change in matched mean luma was 1.62 levels. The maximum fraction at 249 or above was 1.07% before and 1.07% after.

**Mountain pursuit.** The cold and warm return checks matched exactly. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.0012207 at source and 1 at screen. The final pass averaged between 91.6 and 129.2 encoded luma levels with a maximum adjacent change of 3.0 and a peak of 1.07% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

Coastal flight group check. High p95 in ms over 96 frames with each named group disabled in turn, all 10.1, skyBlocks 13.4, reflections 13.3, portLight 10, screenTrees 13.4, gableYards 10, streetLinks 10, baySections 13.3, all 10. These are short runs across part of the route.

Coastal repeatability. With every layer active the first probe differed in up to 1,810 source channels (peak 0.00195312) and 79 screen channels. The final probe with the same full settings differed in 0 source and 0 screen channels. A change already exists at the source on the first return. The ordered tests cannot identify a single causal layer.

**The first-cycle resource assertion failed in Coastal flight.** The strict test expects a flat count from the first switch. It read 24 textures before switching, 25 after the first cycle and 26 after the second. In the [separate 36-cycle test](../tests/coast-resources.cjs) both the extracted 0.170 archive and the current demo matched this sequence and held at 26 from the second cycle onward. Their WebGL texture creation and deletion call counts matched on every cycle. In cycles 3 through 36 each cycle created and deleted equal numbers of textures (3). This is a bounded count with continued allocation work on switching. GPU memory in bytes was not measured.

Coastal flight against 0.170. The largest change in matched mean luma was 3.23 levels. The maximum fraction at 249 or above was 3.43% before and 3.33% after.

Coastal flight against 0.184. The largest change in matched mean luma was 0.17 levels. The maximum fraction at 249 or above was 3.33% before and 3.33% after.

**Coastal flight.** The cold and warm return checks matched exactly. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.00195312 at source and 1 at screen. The final pass averaged between 123.3 and 166.4 encoded luma levels with a maximum adjacent change of 2.5 and a peak of 3.33% sampled values above 248. Renderer resource counts stabilized across 36 cycles.

Ice Run group check. High p95 in ms over 96 frames with each named group disabled in turn, all 10, frostShelves 6.8, reflection 6.7, shadows 6.7, spray 6.7, blur 6.8, floeRelief 6.7, all 6.7. These are short runs across part of the route.

Ice Run, 7 conditions. Among 84 stationary comparisons and 84 switch returns, 8 and 7 respectively changed any colour values. Peak channel steps were 1 and 1.

Ice Run against 0.170. The largest change in matched mean luma was 3.17 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

Ice Run against 0.184. The largest change in matched mean luma was 0.02 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

**Ice Run.** The cold and warm return checks matched exactly. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.000976562 at source and 1 at screen. The final pass averaged between 141.9 and 169.5 encoded luma levels with a maximum adjacent change of 4.8 and a peak of 0.00% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

Each 20-second input comparison covered 1,200 simulation steps, 40 camera samples and 77 contacts per route.

The full live input tape matched the archived 0.170 gallery on each route. The browser checks include touch, release, HUD and layout. North Passage ran as an independent local host through the adapter using 60 camera and plane poses and 300 draws, with disposal checked twice. It exercises the callback and parameter boundary. It does not measure a production game or a physical phone. The desktop readings cannot establish thermal behaviour on a handset.

[Current gallery, 0.171 to 0.185](../downloads/make-it-real-gallery.zip?raw=1) and [archive through 0.170](../downloads/make-it-real-archive.zip?raw=1) each include the five early studies and four playable demos. Both extracted independently and passed the offline browser checks. The movies open online.

<a id="v186"></a>

## 0.186.0 · A divided crest at the left bend

[![Original and fully enhanced chase](preview/mir-186-before-after.png)](video/mir-186-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-186-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-186.mp4?raw=1)** · 0.185.0 → 0.186.0 · Still at 7.7 s.

Carved an oblique saddle in the leading fin. A lower lip exposes the rear rib as the aircraft approaches the left bend. Follow the cap below the pine from 7.35 to 7.95 s. Check the dark cut against the second rib in the clay and depth views.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.185.0 | 13.4 | 19.9 | 368 / 1334 | 2,583,369 | 264 | 99.9% |
| 0.186.0 | 13.3 | 16.7 | 190 / 1438 | 2,590,218 | 264 | 95.6% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 2158 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.185.0 | 1 | 9.9 | 13.3 | 10 / 2290 | 70.7% |
| 0.185.0 | 2 | 13.4 | 19.9 | 325 / 1333 | 99.9% |
| 0.185.0 | 3 | 13.4 | 19.9 | 368 / 1334 | 99.9% |
| 0.186.0 | 1 | 10.0 | 16.5 | 51 / 1886 | 73.9% |
| 0.186.0 | 2 | 13.4 | 20.0 | 332 / 1333 | 96.4% |
| 0.186.0 | 3 | 13.3 | 16.7 | 190 / 1438 | 95.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (664 frames) · Medium 10.1 ms (530 frames) · High 16.8 ms (289 frames) · Ultra 13.5 ms (392 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 5 late intervals in 2309. Tier counts {'high': 2309}.

[6 s](preview/mir-186-at-6.png) · [7.35 s](preview/mir-186-at-7.35.png) · [7.95 s](preview/mir-186-at-7.95.png) · [14.25 s](preview/mir-186-at-14.25.png) · [clay 7.35 s before](preview/mir-186-clay-7.35-0.png) · [clay 7.35 s after](preview/mir-186-clay-7.35-1.png) · [clay 7.7 s before](preview/mir-186-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-186-clay-7.7-1.png) · [clay 7.95 s before](preview/mir-186-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-186-clay-7.95-1.png) · [depth 7.35 s before](preview/mir-186-depth-7.35-0.png) · [depth 7.35 s after](preview/mir-186-depth-7.35-1.png) · [depth 7.7 s before](preview/mir-186-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-186-depth-7.7-1.png) · [depth 7.95 s before](preview/mir-186-depth-7.95-0.png) · [depth 7.95 s after](preview/mir-186-depth-7.95-1.png)

At 7.7 s, 94,276 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The crest test checks unchanged toe and lip rows, the back seat, off-site vertices, index equality and a 23.5 m lateral limit within mesh precision. The clay and depth views isolate the large surfaces.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 1555 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 28,230 input colour channels (peak 0.0117188) and 2,084 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 10, forest 10, river 9.9, light 13.4, motion 13.3, film 10.1, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.1, 13.3, 13.4, 13.4, 13.4 ms. Machine load can differ between passes.

**Crest and return checks.** Of the edited vertices, 64 dropped by over 7 m and 35 rose by over 2 m. All original lip and toe rows, off-site positions and indices matched. The 90 seats and 23.5 m wall clearance were retained. The figures below count pixels differing by more than one byte level in any colour channel.

| Seconds | Clay | Depth |
| --- | ---: | ---: |
| 7.35 | 40031 | 2549 |
| 7.7 | 158463 | 9808 |
| 7.95 | 101468 | 11339 |

The cold layer cycle was repeated on both builds. The 0.185 game matched. The new game again differed in 1,555 channels by at most one level on the return from 13 s. The warmed check and 64 repeated static draws matched. Input replay and the isolated switch recovered exactly. This cold colour difference remains open. System load reached 99.9% in the timing series. The measured frame times cannot establish a speed gain.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 120 / 1526 | high 1526 | 73,223,704 |
| 40 | 16.8 | 182 / 1592 | high 981, medium 611 | 73,223,704 |
| 60 | 16.7 | 101 / 1820 | medium 409, high 1411 | 73,223,704 |
| 80 | 16.7 | 119 / 1695 | high 1695 | 73,223,704 |
| 100 | 13.4 | 35 / 2095 | high 2095 | 73,223,704 |
| 120 | 13.4 | 20 / 2195 | high 2195 | 73,223,704 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `splitSpur` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check186 2c6068a6db3d 0.186.0 7.7 splitSpur`.

![A divided crest at the left bend at 7.7 s, 0.185.0 left and 0.186.0 right](preview/mir-186.png)

</details>

<a id="v187"></a>

## 0.187.0 · Dipping fracture planes on both banks

[![Original and fully enhanced chase](preview/mir-187-before-after.png)](video/mir-187-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-187-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-187.mp4?raw=1)** · 0.186.0 → 0.187.0 · Still at 14.25 s.

Broke the right bank into leaning plates, cut intersecting grooves across the left spur and turned fallen slabs along local bedding. Follow the right edge at 14.25 s. Check the nearby cut below the left shoulder at 7.7 s and the plate fan below the right bank at 4.9 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.186.0 | 10.1 | 16.7 | 108 / 1763 | 2,642,633 | 232 | 80.5% |
| 0.187.0 | 10.1 | 16.6 | 89 / 1785 | 2,711,943 | 233 | 78.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 14.25 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 4353 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.186.0 | 1 | 6.7 | 10.1 | 4 / 2829 | 50.4% |
| 0.186.0 | 2 | 10.0 | 16.7 | 116 / 1847 | 73.0% |
| 0.186.0 | 3 | 10.1 | 16.7 | 108 / 1763 | 80.5% |
| 0.187.0 | 1 | 9.9 | 13.4 | 9 / 2244 | 72.0% |
| 0.187.0 | 2 | 10.1 | 16.6 | 89 / 1785 | 78.8% |
| 0.187.0 | 3 | 10.1 | 16.6 | 67 / 1781 | 81.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (596 frames) · Medium 10.0 ms (576 frames) · High 16.8 ms (271 frames) · Ultra 20.0 ms (251 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 159 late intervals in 1485. Tier counts {'high': 1485}.

[4.9 s](preview/mir-187-at-4.9.png) · [6 s](preview/mir-187-at-6.png) · [7.7 s](preview/mir-187-at-7.7.png) · [12 s](preview/mir-187-at-12.png) · [16.7 s](preview/mir-187-at-16.7.png) · [clay 7.7 s before](preview/mir-187-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-187-clay-7.7-1.png) · [clay 14.25 s before](preview/mir-187-clay-14.25-0.png) · [clay 14.25 s after](preview/mir-187-clay-14.25-1.png) · [depth 7.7 s before](preview/mir-187-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-187-depth-7.7-1.png) · [depth 14.25 s before](preview/mir-187-depth-14.25-0.png) · [depth 14.25 s after](preview/mir-187-depth-14.25-1.png)

At 14.25 s, 52,337 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The mesh check counts shared edges and tests every site boundary for culling. The deposit test compares all three families against their original barycentric centres.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 28,304 input colour channels (peak 0.0117188) and 2,079 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 13.3, forest 10, river 6.7, light 13.2, motion 13.3, film 13.4, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.187 on this route · [High pair](preview/mir-187-from-185.png) · [20-second replay](video/mir-187-from-185.mp4?raw=1)

Refinement added 26,419 shared vertex positions across five sites. Mesh tests checked 121,135 edges and complete-site draw offsets. Each new edge has two adjacent triangles. The minimum clearance of all transformed fragments was 23.179 m, compared with 23.151 m before. All 999 centres retained their anchors.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 44 / 2058 | high 2058 | 73,301,376 |
| 40 | 16.6 | 86 / 1779 | high 1779 | 73,301,376 |
| 60 | 16.6 | 78 / 1938 | high 1938 | 73,301,376 |
| 80 | 16.6 | 85 / 1976 | high 1976 | 73,301,376 |
| 100 | 13.4 | 52 / 2094 | high 2094 | 73,301,376 |
| 120 | 10.1 | 5 / 2561 | high 2561 | 73,301,376 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `plateScars` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check187 268233b2939f 0.187.0 14.25 plateScars`.

![Dipping fracture planes on both banks at 14.25 s, 0.186.0 left and 0.187.0 right](preview/mir-187.png)

</details>

<a id="v188"></a>

## 0.188.0 · Ridges cut by branching snow gullies

[![Original and fully enhanced chase](preview/mir-188-before-after.png)](video/mir-188-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-188-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-188.mp4?raw=1)** · 0.187.0 → 0.188.0 · Still at 6 s.

Extended the high channels into broken ribs across the valley. The same drainage field shapes the coastal hills and catches snow on the winter range. Read the upper snowline against the sky, then follow the shadow in each gully to its lower opening.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.187.0 | 6.7 | 13.3 | 2 / 2528 | 2,963,378 | 216 | 50.7% |
| 0.188.0 | 6.7 | 10.1 | 0 / 2556 | 2,963,378 | 216 | 58.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 357 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.187.0 | 1 | 6.7 | 10.1 | 0 / 2688 | 58.6% |
| 0.187.0 | 2 | 6.8 | 13.3 | 7 / 2329 | 61.8% |
| 0.187.0 | 3 | 6.7 | 13.3 | 2 / 2528 | 50.7% |
| 0.188.0 | 1 | 6.7 | 10.0 | 1 / 2835 | 48.4% |
| 0.188.0 | 2 | 6.7 | 10.1 | 0 / 2556 | 58.1% |
| 0.188.0 | 3 | 6.7 | 13.3 | 10 / 2393 | 60.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (860 frames) · Medium 10.0 ms (776 frames) · High 13.4 ms (398 frames) · Ultra 13.4 ms (455 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 4 late intervals in 2499. Tier counts {'high': 2499}.

[0.4 s](preview/mir-188-at-0.4.png) · [7.7 s](preview/mir-188-at-7.7.png) · [12 s](preview/mir-188-at-12.png) · [14.25 s](preview/mir-188-at-14.25.png) · [19.25 s](preview/mir-188-at-19.25.png) · [clay 6 s before](preview/mir-188-clay-6-0.png) · [clay 6 s after](preview/mir-188-clay-6-1.png) · [clay 19.25 s before](preview/mir-188-clay-19.25-0.png) · [clay 19.25 s after](preview/mir-188-clay-19.25-1.png) · [depth 6 s before](preview/mir-188-depth-6-0.png) · [depth 6 s after](preview/mir-188-depth-6-1.png) · [depth 19.25 s before](preview/mir-188-depth-19.25-0.png) · [depth 19.25 s after](preview/mir-188-depth-19.25-1.png) · [Coast 9.1 s](preview/mir-188-coast-9.1.png) · [Coast clay 9.1 s before](preview/mir-188-coast-clay-9.1-0.png) · [Coast clay 9.1 s after](preview/mir-188-coast-clay-9.1-1.png) · [Rally 12.8 s](preview/mir-188-rally-12.8.png) · [Rally clay 12.8 s before](preview/mir-188-rally-clay-12.8-0.png) · [Rally clay 12.8 s after](preview/mir-188-rally-clay-12.8-1.png)

At 6 s, 14,954 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 1537 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 28,495 input colour channels (peak 0.0117188) and 1,233 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.2, crownBudget 10.1, forest 9.9, river 6.8, light 13.3, motion 13.3, film 13.4, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.188 on this route · [High pair](preview/mir-188-from-185.png) · [20-second replay](video/mir-188-from-185.mp4?raw=1)

The two supplemental still comparisons use the same renderer and the previous release. At 9.1 s the coastal change is mostly on the left skyline. At 12.8 s the winter change is visible behind the near trees. On the main route the number of triangles and draw calls at 6 s was unchanged.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 4 / 2443 | high 2443 | 73,301,376 |
| 40 | 10.1 | 2 / 2524 | high 2524 | 73,301,376 |
| 60 | 13.2 | 6 / 2485 | high 2485 | 73,301,376 |
| 80 | 10.1 | 7 / 2535 | high 2535 | 73,301,376 |
| 100 | 13.3 | 4 / 2468 | high 2468 | 73,301,376 |
| 120 | 13.4 | 19 / 2141 | high 2141 | 73,301,376 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `drainage` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check188 f308ea72a4c2 0.188.0 6 drainage`.

![Ridges cut by branching snow gullies at 6 s, 0.187.0 left and 0.188.0 right](preview/mir-188.png)

</details>

<a id="v189"></a>

## 0.189.0 · Fracture patina and moisture at the inlet

[![Original and fully enhanced coast](preview/mir-189-before-after.png)](video/mir-189-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-189-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-189.mp4?raw=1)** · 0.188.0 → 0.189.0 · Still at 0.6 s.

Separated cool recessed rock, warmer exposed grain and a rough waterline on the coast and the river. The new finish reuses the three existing scans. Look at the lower right wall and the exposed faces above the waterline. Check the light grazing the shelves while the jet banks.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.188.0 | 6.6 | 10.1 | 6 / 3283 | 3,010,444 | 342 | 63.9% |
| 0.189.0 | 6.6 | 10.0 | 0 / 3405 | 3,010,444 | 342 | 60.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.188.0 | 1 | 6.5 | 6.8 | 0 / 3849 | 58.1% |
| 0.188.0 | 2 | 6.6 | 10.1 | 6 / 3283 | 63.9% |
| 0.188.0 | 3 | 6.7 | 13.3 | 12 / 2897 | 69.0% |
| 0.189.0 | 1 | 6.6 | 10.0 | 0 / 3536 | 62.5% |
| 0.189.0 | 2 | 6.6 | 10.0 | 0 / 3405 | 60.6% |
| 0.189.0 | 3 | 6.6 | 10.0 | 1 / 3328 | 57.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1113 frames) · Medium 6.7 ms (857 frames) · High 10.0 ms (624 frames) · Ultra 10.1 ms (544 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 0 late intervals in 3628. Tier counts {'high': 3628}.

[0.86 s](preview/mir-189-at-0.86.png) · [1.5 s](preview/mir-189-at-1.5.png) · [5.8 s](preview/mir-189-at-5.8.png) · [9.1 s](preview/mir-189-at-9.1.png) · [rotated key light](preview/mir-189-crosslight.png) · [lit](preview/mir-189-lit-0.6.png) · [albedo](preview/mir-189-albedo-0.6.png) · [normal](preview/mir-189-normal-0.6.png) · [roughness](preview/mir-189-roughness-0.6.png) · [Chase 7.7 s](preview/mir-189-chase-7.7.png) · [Chase 14.25 s](preview/mir-189-chase-14.25.png)

At 0.6 s, 51,334 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Right bank at 0.6 s. Each half of the lossless 960 x 540 comparison excludes the header. Sample rectangles use exclusive upper bounds. Pearson correlation compares first vertical differences of encoded RGB luma (0.2126, 0.7152, 0.0722) with their shifted values on overlapping rows. Peak covers lags 5 to 32 px. Standard deviation of the same first differences tracks local contrast. Areas overlap and include lighting, edges and foreground foliage.

| Sample | x, y | 10 px | 20 px | 30 px | Peak | Contrast |
| --- | --- | --- | --- | --- | --- | --- |
| Narrow Before | 855-899, 263-394 | 0.014 | -0.024 | 0.010 | 27 px (0.042) | 4.78 |
| Narrow After | 855-899, 263-394 | 0.014 | -0.032 | 0.010 | 26 px (0.044) | 5.02 |
| Wide Before | 844-929, 228-372 | -0.033 | -0.019 | -0.004 | 13 px (0.021) | 6.01 |
| Wide After | 844-929, 228-372 | -0.038 | -0.020 | -0.006 | 13 px (0.025) | 6.28 |
| Adjacent Before | 810-885, 250-365 | -0.010 | -0.026 | -0.011 | 27 px (0.057) | 4.79 |
| Adjacent After | 810-885, 250-365 | -0.010 | -0.032 | -0.008 | 27 px (0.055) | 5.06 |

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 1,019 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 77 channels, peak 1, first byte 133142, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 46 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, skyBlocks 10, reflections 6.7, portLight 10, screenTrees 6.7, gableYards 6.8, streetLinks 10, baySections 6.8, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.189 on this route · [High pair](preview/mir-189-from-185.png) · [20-second replay](video/mir-189-from-185.mp4?raw=1)

The absolute correlation at a 10 px lag stayed below 0.10 in all three test rectangles. Contrast increased in all three after the material change. The rotated key and isolated channel images below use identical geometry. At the river bend and the opposite plates the same switch returned the same camera and flight state.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.2 | 8 / 2414 | high 2414 | 16,618,968 |
| 40 | 10.0 | 6 / 3224 | high 3224 | 16,618,968 |
| 60 | 10.1 | 1 / 2859 | high 2859 | 16,618,968 |
| 80 | 13.3 | 6 / 2569 | high 2569 | 16,618,968 |
| 100 | 13.3 | 13 / 2766 | high 2766 | 16,618,968 |
| 120 | 13.3 | 16 / 2487 | high 2487 | 16,618,968 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `rind` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check189 82bcb6b497fa 0.189.0 0.6 rind`.

![Fracture patina and moisture at the inlet at 0.6 s, 0.188.0 left and 0.189.0 right](preview/mir-189.png)

</details>

<a id="v190"></a>

## 0.190.0 · Heat tint, painted wings and canopy reflections

[![Original and fully enhanced chase](preview/mir-190-before-after.png)](video/mir-190-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-190-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-190.mp4?raw=1)** · 0.189.0 → 0.190.0 · Still at 2.6 s.

Filtered fine aircraft details at flight distance and varied the heat tint of individual engine rings. The canopy follows the reflected horizon and paint retains a broader highlight. Look for a dark rim and separate inner glow on both nozzles. Follow the reflected highlight across the banked wing.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.189.0 | 6.7 | 10.1 | 2 / 2690 | 3,683,360 | 238 | 41.0% |
| 0.190.0 | 6.7 | 13.3 | 11 / 2521 | 3,683,360 | 238 | 43.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 2.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 224 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.189.0 | 1 | 6.7 | 10.0 | 1 / 2948 | 38.5% |
| 0.189.0 | 2 | 6.7 | 10.1 | 2 / 2690 | 41.0% |
| 0.189.0 | 3 | 6.7 | 10.1 | 4 / 2608 | 39.9% |
| 0.190.0 | 1 | 6.7 | 13.3 | 2 / 2529 | 61.3% |
| 0.190.0 | 2 | 6.7 | 10.1 | 0 / 2767 | 49.9% |
| 0.190.0 | 3 | 6.7 | 13.3 | 11 / 2521 | 43.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (922 frames) · Medium 6.8 ms (788 frames) · High 13.4 ms (485 frames) · Ultra 16.7 ms (452 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 11 late intervals in 2583. Tier counts {'high': 2583}.

[0.4 s](preview/mir-190-at-0.4.png) · [6 s](preview/mir-190-at-6.png) · [7.7 s](preview/mir-190-at-7.7.png) · [14.25 s](preview/mir-190-at-14.25.png) · [16.7 s](preview/mir-190-at-16.7.png) · [Filmic light and velocity blur disabled](preview/mir-190-ungraded.png) · [Coast 3.9 s](preview/mir-190-coast-3.9.png) · [Coast 5.8 s](preview/mir-190-coast-5.8.png)

At 2.6 s, 8,199 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 16,093 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 1476 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 36,183 input colour channels (peak 0.00390625) and 2,233 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.2, crownBudget 10.1, forest 10.1, river 6.7, light 13.4, motion 13.4, film 13.4, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.190 on this route · [High pair](preview/mir-190-from-185.png) · [20-second replay](video/mir-190-from-185.mp4?raw=1)

The first candidate increased near-white coverage over the left wing to 1,208 and 1,251 pixels. A continuous highlight roll-off on the outer panels brought this down to 0 and 4 pixels against 1,166 and 1,172 in 0.189. The check counts pixels with all RGB channels at least 249 in the same rectangle from (338, 270) to (458, 390), excluding the upper limits and the header, at 3.9 and 5.8 s in Coastal flight. The rectangle includes the background. The two matched views below show where the change occurs. The revised candidate was timed again. Its pursuit High p95 was 13.3 ms against 10.1 ms in 0.189.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 6 / 2865 | high 2865 | 73,301,376 |
| 40 | 10.1 | 4 / 2689 | high 2689 | 73,301,376 |
| 60 | 13.3 | 11 / 2473 | high 2473 | 73,301,376 |
| 80 | 13.2 | 3 / 2447 | high 2447 | 73,301,376 |
| 100 | 13.4 | 37 / 2229 | high 2229 | 73,301,376 |
| 120 | 13.3 | 14 / 2421 | high 2421 | 73,301,376 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `heatFinish` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check190 3d22b065e9c4 0.190.0 2.6 heatFinish`.

![Heat tint, painted wings and canopy reflections at 2.6 s, 0.189.0 left and 0.190.0 right](preview/mir-190.png)

</details>

<a id="v191"></a>

## 0.191.0 · Forest openings along drainage lines

[![Original and fully enhanced chase](preview/mir-191-before-after.png)](video/mir-191-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-191-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-191.mp4?raw=1)** · 0.190.0 → 0.191.0 · Still at 9.8 s.

Grouped age classes using a shared slope and moisture field. Broader overlapping crowns occupy sheltered ground while open gullies expose the underlying stone. Look for groups and gaps across the near bank and the pale slope opposite. Follow a clearing as it moves past the camera.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.190.0 | 6.7 | 10.1 | 5 / 2706 | 2,996,437 | 241 | 40.3% |
| 0.191.0 | 6.7 | 10.1 | 2 / 2878 | 2,696,686 | 237 | 47.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 3358 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.190.0 | 1 | 6.7 | 10.0 | 3 / 2948 | 46.1% |
| 0.190.0 | 2 | 6.7 | 10.1 | 5 / 2706 | 40.3% |
| 0.190.0 | 3 | 6.7 | 10.1 | 8 / 2694 | 39.3% |
| 0.191.0 | 1 | 6.7 | 10.1 | 2 / 2878 | 47.5% |
| 0.191.0 | 2 | 6.7 | 10.0 | 11 / 2884 | 32.7% |
| 0.191.0 | 3 | 6.7 | 13.3 | 16 / 2363 | 56.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (843 frames) · Medium 6.8 ms (833 frames) · High 13.4 ms (502 frames) · Ultra 16.7 ms (460 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 4 late intervals in 2653. Tier counts {'high': 2653}.

[2.6 s](preview/mir-191-at-2.6.png) · [6 s](preview/mir-191-at-6.png) · [7.7 s](preview/mir-191-at-7.7.png) · [14.25 s](preview/mir-191-at-14.25.png) · [16.7 s](preview/mir-191-at-16.7.png) · [grove 2.6 s before](preview/mir-191-grove-2.6-0.png) · [grove 2.6 s after](preview/mir-191-grove-2.6-1.png) · [grove 9.8 s before](preview/mir-191-grove-9.8-0.png) · [grove 9.8 s after](preview/mir-191-grove-9.8-1.png) · [Coast 1.5 s](preview/mir-191-coast-1.5.png)

At 9.8 s, 28,123 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 2.6 s | 74 / 19966 / 2645 | 3719 / 20292 / 4540 |
| 6 s | 2413 / 7439 / 8590 | 344 / 15361 / 5896 |
| 9.8 s | 0 / 6788 / 5789 | 0 / 4248 / 5456 |
| 16.7 s | 102 / 13059 / 2286 | 4341 / 14531 / 3047 |

After preset and layer cycling, cold return: 13 s changed 1504 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 35,872 input colour channels (peak 0.00390625) and 2,261 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 10.1, forest 10.1, river 6.8, light 16.7, motion 13.3, film 10.1, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.191 on this route · [High pair](preview/mir-191-from-185.png) · [20-second replay](video/mir-191-from-185.mp4?raw=1)

The valley audit found 12,630 linked trees against 16,093 in the previous build. The same seed repeated the counts and the maximum separation from the active surface. The inlet audit sampled 67,770 station placements across 4,533 candidates and found 29.87 m minimum lateral clearance. In the 640 by 360 mask the sum over the three ranges at 9.8 s fell from 12,577 to 9,704 pixels. At 16.7 s the sum rose from 15,447 to 21,919 pixels.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.2 | 8 / 2514 | high 2514 | 74,199,012 |
| 40 | 10.1 | 5 / 2682 | high 2682 | 74,199,012 |
| 60 | 10.1 | 8 / 2571 | high 2571 | 74,199,012 |
| 80 | 10.1 | 5 / 2550 | high 2550 | 74,199,012 |
| 100 | 10.1 | 8 / 2528 | high 2528 | 74,199,012 |
| 120 | 10.1 | 5 / 2492 | high 2492 | 74,199,012 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `forestPatches` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check191 7bb0a97a0327 0.191.0 9.8 forestPatches`.

![Forest openings along drainage lines at 9.8 s, 0.190.0 left and 0.191.0 right](preview/mir-191.png)

</details>

<a id="v192"></a>

## 0.192.0 · Forked boughs and snow pockets

[![Original and fully enhanced rally](preview/mir-192-before-after.png)](video/mir-192-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-192-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-192.mp4?raw=1)** · 0.191.0 → 0.192.0 · Still at 8.1 s.

Forked long outer edges on near crowns. A shared branch profile carries the snow load and wind phase through the winter detail transition, including the depth pass. Watch the gaps at the fir tips, the snow above the branch and the shaded underside as the car passes.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.191.0 | 3.3 | 6.7 | 0 / 5351 | 2,548,953 | 317 | 46.4% |
| 0.192.0 | 3.4 | 6.7 | 0 / 4886 | 2,645,103 | 317 | 46.7% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.191.0 | 1 | 3.3 | 6.7 | 0 / 5351 | 46.4% |
| 0.191.0 | 2 | 3.3 | 6.7 | 0 / 5125 | 41.3% |
| 0.191.0 | 3 | 3.4 | 6.8 | 7 / 4470 | 53.4% |
| 0.192.0 | 1 | 3.3 | 6.7 | 0 / 5519 | 35.0% |
| 0.192.0 | 2 | 3.4 | 6.7 | 0 / 4886 | 46.7% |
| 0.192.0 | 3 | 3.4 | 6.8 | 1 / 4387 | 57.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1088 frames) · Medium 6.7 ms (1053 frames) · High 6.8 ms (912 frames) · Ultra 6.8 ms (903 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.7 ms with 0 late intervals in 5097. Tier counts {'high': 5097}.

[5 s](preview/mir-192-at-5.png) · [9.5 s](preview/mir-192-at-9.5.png) · [10.4 s](preview/mir-192-at-10.4.png) · [12.8 s](preview/mir-192-at-12.8.png) · [16.7 s](preview/mir-192-at-16.7.png) · [Without motion blur at 5 s](preview/mir-192-sharp-5.png) · [Without motion blur at 8.1 s](preview/mir-192-sharp-8.1.png) · [Without motion blur at 12.8 s](preview/mir-192-sharp-12.8.png) · [Chase 7.35 s](preview/mir-192-chase-7.35.png)

At 8.1 s, 144,362 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

After preset and layer cycling, cold return: 13 s changed 2 channels, peak 1, first byte 1622946, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 10 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, frostShelves 6.7, reflection 3.4, shadows 6.8, spray 6.7, blur 6.8, floeRelief 6.7, all 6.7. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.192 on this route · [High pair](preview/mir-192-from-185.png) · [20-second replay](video/mir-192-from-185.mp4?raw=1)

The independent single-crown probe swept from 112 to 208 m in two-metre increments and back, using two fixed wind phases at 0 and 6 s. A 168 by 192 pixel target recorded coverage and mean summed RGB for both the colour material and the depth material. All 192 return positions across the two phases and both options reproduced their outward readings. With the new tips, the largest relative change between successive occupancy counts in either direction was 1.15% at 0 s and 1.08% at 6 s. Both materials retained nonzero coverage. These readings describe the caster silhouette. The winter shadows are visible in the paired driving capture.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.9 | 0 / 4155 | high 4155 | 2,006,528 |
| 40 | 7.0 | 1 / 4272 | high 4272 | 2,006,528 |
| 60 | 6.7 | 1 / 4654 | high 4654 | 2,006,528 |
| 80 | 6.7 | 0 / 4657 | high 4657 | 2,006,528 |
| 100 | 6.9 | 1 / 4451 | high 4451 | 2,006,528 |
| 120 | 6.8 | 1 / 4443 | high 4443 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `boughTips` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check192 6421da334520 0.192.0 8.1 boughTips`.

![Forked boughs and snow pockets at 8.1 s, 0.191.0 left and 0.192.0 right](preview/mir-192.png)

</details>

<a id="v193"></a>

## 0.193.0 · Lichen and litter on supported ledges

[![Original and fully enhanced chase](preview/mir-193-before-after.png)](video/mir-193-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-193-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-193.mp4?raw=1)** · 0.192.0 → 0.193.0 · Still at 0.4 s.

Kept the pale outer edges of moss patches and the darker centres below shrubs on their exact planting triangles. Reused the support on the wind-sheltered inlet. Check the green and brown pockets on the river ledges, then compare the slope at the entrance to the port.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.192.0 | 6.7 | 10.1 | 2 / 2622 | 3,623,681 | 248 | 47.8% |
| 0.193.0 | 6.7 | 10.1 | 2 / 2515 | 3,686,813 | 264 | 43.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (1096 channels, peak 1), 13 (2218 channels, peak 1), 16.7 (2218 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 936 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.192.0 | 1 | 6.7 | 10.0 | 1 / 2997 | 40.2% |
| 0.192.0 | 2 | 6.7 | 10.1 | 2 / 2622 | 47.8% |
| 0.192.0 | 3 | 6.7 | 13.3 | 3 / 2541 | 53.6% |
| 0.193.0 | 1 | 6.7 | 10.0 | 1 / 2819 | 39.8% |
| 0.193.0 | 2 | 9.9 | 13.4 | 17 / 2223 | 61.5% |
| 0.193.0 | 3 | 6.7 | 10.1 | 2 / 2515 | 43.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (605 frames) · Medium 6.8 ms (763 frames) · High 13.4 ms (419 frames) · Ultra 13.4 ms (443 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 19 late intervals in 2321. Tier counts {'high': 2321}.

[4.9 s](preview/mir-193-at-4.9.png) · [6 s](preview/mir-193-at-6.png) · [7.7 s](preview/mir-193-at-7.7.png) · [12 s](preview/mir-193-at-12.png) · [16.7 s](preview/mir-193-at-16.7.png) · [Plant study at 0.4 s](preview/mir-193-plants-0.4.png) · [Plant study at 4.9 s](preview/mir-193-plants-4.9.png) · [Plant study at 12 s](preview/mir-193-plants-12.png) · [Coast 0.86 s](preview/mir-193-coast-0.86.png)

At 0.4 s, 9,214 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 1484 channels, peak 1, first byte 6434, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 35,507 input colour channels (peak 0.00390625) and 2,229 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 13.4, forest 13.2, river 10, light 16.7, motion 13.3, film 10.1, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.193 on this route · [High pair](preview/mir-193-from-185.png) · [20-second replay](video/mir-193-from-185.mp4?raw=1)

The 56,333 fringes use 506,997 stored triangle corners. The closest active face was less than 0.176 mm from every corner. All corners stayed above 0.65 m and more than 24 m from the route axis. The initial diagnostic showed a one-level colour change on return to 7 s. The warmed replay, 64 stationary redraws and both independent captures of the new High view at 0.4 s matched exactly.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 5 / 2671 | high 2671 | 74,199,012 |
| 40 | 13.4 | 25 / 2273 | high 2273 | 74,199,012 |
| 60 | 13.3 | 13 / 2404 | high 2404 | 74,199,012 |
| 80 | 13.4 | 32 / 2228 | high 2228 | 74,199,012 |
| 100 | 13.3 | 8 / 2356 | high 2356 | 74,199,012 |
| 120 | 13.4 | 16 / 2286 | high 2286 | 74,199,012 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shelfLife` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check193 6636b2855b9c 0.193.0 0.4 shelfLife`.

![Lichen and litter on supported ledges at 0.4 s, 0.192.0 left and 0.193.0 right](preview/mir-193.png)

</details>

<a id="v194"></a>

## 0.194.0 · A low working harbour and two groups of towers

[![Original and fully enhanced coast](preview/mir-194-before-after.png)](video/mir-194-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-194-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-194.mp4?raw=1)** · 0.193.0 → 0.194.0 · Still at 3.9 s.

Rebuilt the upper blocks above the surveyed slabs. The warehouses have staggered roof lights, the marina steps down to the water and two tower clusters rise above courtyard blocks. Height strips use the same sections as the render. Read the change in height between the sheds, the inner canal and the open harbour. Follow the reflected skyline below the flight path.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.193.0 | 6.6 | 6.8 | 0 / 3832 | 1,272,823 | 280 | 40.0% |
| 0.194.0 | 3.4 | 6.7 | 0 / 4197 | 1,283,515 | 280 | 35.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 3.9 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.1 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.193.0 | 1 | 3.4 | 6.7 | 3 / 4385 | 37.1% |
| 0.193.0 | 2 | 6.6 | 6.8 | 0 / 3832 | 40.0% |
| 0.193.0 | 3 | 6.6 | 10.0 | 1 / 3234 | 56.0% |
| 0.194.0 | 1 | 3.4 | 6.7 | 0 / 4377 | 37.7% |
| 0.194.0 | 2 | 3.4 | 6.7 | 0 / 4197 | 35.9% |
| 0.194.0 | 3 | 6.6 | 10.0 | 0 / 3285 | 59.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1140 frames) · Medium 6.8 ms (839 frames) · High 6.8 ms (738 frames) · Ultra 6.8 ms (745 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3928. Tier counts {'high': 3928}.

[2.55 s](preview/mir-194-at-2.55.png) · [5.8 s](preview/mir-194-at-5.8.png) · [6.5 s](preview/mir-194-at-6.5.png) · [7.7 s](preview/mir-194-at-7.7.png) · [9.1 s](preview/mir-194-at-9.1.png) · [11.5 s](preview/mir-194-at-11.5.png) · [clay 2.55 s before](preview/mir-194-clay-2.55-0.png) · [clay 2.55 s after](preview/mir-194-clay-2.55-1.png) · [clay 3.9 s before](preview/mir-194-clay-3.9-0.png) · [clay 3.9 s after](preview/mir-194-clay-3.9-1.png) · [clay 5.8 s before](preview/mir-194-clay-5.8-0.png) · [clay 5.8 s after](preview/mir-194-clay-5.8-1.png) · [clay 9.1 s before](preview/mir-194-clay-9.1-0.png) · [clay 9.1 s after](preview/mir-194-clay-9.1-1.png) · [Unlabelled district silhouettes](preview/mir-194-review.png)

At 3.9 s, 118,729 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 57 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, skyBlocks 10, reflections 6.7, portLight 10.1, screenTrees 6.8, gableYards 6.7, streetLinks 6.8, baySections 9.8, all 6.8. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.194 on this route · [High pair](preview/mir-194-from-185.png) · [20-second replay](video/mir-194-from-185.mp4?raw=1)

The occupied plan includes 51 warehouses, 43 courtyard buildings, 12 towers and 60 terraces plus three unchanged markers. The warehouse tops span 14.80 to 25.21 m in world coordinates. The two high-rise groups range from 137.65 to 211.65 m. Each checked section centre samples a reflected height at least as high as the surface at that column. The narrowest sampled bridge clearance was 1.843 m. The silhouette sheet shows 9.1, 2.55 and 6.5 s in rows A, B and C.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.8 | 7 / 3324 | high 3324 | 18,805,456 |
| 40 | 6.9 | 1 / 3663 | high 3663 | 18,805,456 |
| 60 | 6.8 | 0 / 3805 | high 3805 | 18,805,456 |
| 80 | 6.8 | 0 / 3815 | high 3815 | 18,805,456 |
| 100 | 6.8 | 1 / 3687 | high 3687 | 18,805,456 |
| 120 | 6.8 | 0 / 3633 | high 3633 | 18,805,456 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `districtRise` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check194 ea995eb925c7 0.194.0 3.9 districtRise`.

![A low working harbour and two groups of towers at 3.9 s, 0.193.0 left and 0.194.0 right](preview/mir-194.png)

</details>

<a id="v195"></a>

## 0.195.0 · Brick piers, balcony slabs and inset glass

[![Original and fully enhanced coast](preview/mir-195-before-after.png)](video/mir-195-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-195-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-195.mp4?raw=1)** · 0.194.0 → 0.195.0 · Still at 5.8 s.

Extended real sills, masonry returns and balcony rails from the two nearest rows. Finish, roughness and recess shading now follow building use, with filtered glints over distant glass. Watch for the shadow below a balcony. Rotate the reflected direction at the corner and follow the fixed room behind the glass.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.194.0 | 3.5 | 6.8 | 0 / 3982 | 1,301,570 | 278 | 31.8% |
| 0.195.0 | 6.6 | 6.8 | 1 / 3842 | 1,309,814 | 284 | 32.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (2 channels, peak 1), 13 (2 channels, peak 1), 16.7 (2 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.194.0 | 1 | 3.4 | 6.7 | 0 / 4434 | 32.4% |
| 0.194.0 | 2 | 3.5 | 6.8 | 0 / 3985 | 34.5% |
| 0.194.0 | 3 | 3.5 | 6.8 | 0 / 3982 | 31.8% |
| 0.195.0 | 1 | 3.4 | 6.7 | 0 / 4331 | 32.3% |
| 0.195.0 | 2 | 3.4 | 6.8 | 0 / 3948 | 40.5% |
| 0.195.0 | 3 | 6.6 | 6.8 | 1 / 3842 | 32.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1160 frames) · Medium 6.7 ms (869 frames) · High 6.8 ms (741 frames) · Ultra 9.9 ms (729 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3878. Tier counts {'high': 3878}.

[2.55 s](preview/mir-195-at-2.55.png) · [3.9 s](preview/mir-195-at-3.9.png) · [6.5 s](preview/mir-195-at-6.5.png) · [7.7 s](preview/mir-195-at-7.7.png) · [9.1 s](preview/mir-195-at-9.1.png) · [albedo 3.9 s](preview/mir-195-albedo-3.9.png) · [albedo 5.8 s](preview/mir-195-albedo-5.8.png) · [albedo 6.5 s](preview/mir-195-albedo-6.5.png) · [rooms 3.9 s](preview/mir-195-rooms-3.9.png) · [rooms 5.8 s](preview/mir-195-rooms-5.8.png) · [rooms 6.5 s](preview/mir-195-rooms-6.5.png) · [glints 3.9 s](preview/mir-195-glints-3.9.png) · [glints 5.8 s](preview/mir-195-glints-5.8.png) · [glints 6.5 s](preview/mir-195-glints-6.5.png) · [roughness 3.9 s](preview/mir-195-roughness-3.9.png) · [roughness 5.8 s](preview/mir-195-roughness-5.8.png) · [roughness 6.5 s](preview/mir-195-roughness-6.5.png)

At 5.8 s, 99,547 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Checked 348 frontage transitions across 167 distinct 12 m boundaries in both directions. The largest difference was 104 pixels over one RGB level and the largest channel change was 110.

Rotating the reflected direction alone at 6.5 s left the isolated room image identical and changed the reflected sky. During the moving pass 33 of 34 samples changed with local reflections.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 85 channels, peak 1, first byte 133142, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 59 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, skyBlocks 6.8, reflections 6.7, portLight 13.3, screenTrees 10, gableYards 10, streetLinks 9.9, baySections 10, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.195 on this route · [High pair](preview/mir-195-from-185.png) · [20-second replay](video/mir-195-from-185.mp4?raw=1)

The two near rows gained 183 brick piers, 70 balcony slabs and 757 metal returns or rails in the full placement list. The closest of those bounds was 69.27 m from the canal centre. The High selection at 5.8 s added 8,244 triangles and six draws. The two captures against different baselines had identical RGB values for the new view.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 18 / 2276 | high 2276 | 18,870,096 |
| 40 | 10.0 | 4 / 3053 | high 3053 | 18,870,096 |
| 60 | 13.3 | 5 / 2842 | high 2842 | 18,870,096 |
| 80 | 13.3 | 36 / 2731 | high 2731 | 18,870,096 |
| 100 | 10.0 | 3 / 3244 | high 3244 | 18,870,096 |
| 120 | 10.1 | 3 / 3135 | high 3135 | 18,870,096 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bayDepth` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check195 b9cb35456c43 0.195.0 5.8 bayDepth`.

![Brick piers, balcony slabs and inset glass at 5.8 s, 0.194.0 left and 0.195.0 right](preview/mir-195.png)

</details>

<a id="v196"></a>

## 0.196.0 · Rooftop services, door shadows and a tidal edge

[![Original and fully enhanced coast](preview/mir-196-before-after.png)](video/mir-196-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-196-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-196.mp4?raw=1)** · 0.195.0 → 0.196.0 · Still at 9.1 s.

Seated rooftop service banks over the upper slabs and grouped covered entries at the 29 pedestrian approaches. A broken damp strip follows the quay below the fenders. Follow the pier edge to a door and then look past the roof parapets. Check the waterline on both sides of the canal.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.195.0 | 3.4 | 6.8 | 0 / 4034 | 1,240,614 | 273 | 33.9% |
| 0.196.0 | 3.4 | 6.7 | 0 / 4209 | 1,308,258 | 285 | 32.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 42.0 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 2 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.195.0 | 1 | 3.4 | 6.7 | 0 / 4412 | 35.7% |
| 0.195.0 | 2 | 3.4 | 6.8 | 0 / 4034 | 33.9% |
| 0.195.0 | 3 | 6.6 | 10.1 | 3 / 3345 | 57.2% |
| 0.196.0 | 1 | 3.4 | 6.7 | 0 / 4343 | 33.7% |
| 0.196.0 | 2 | 3.4 | 6.7 | 0 / 4209 | 32.8% |
| 0.196.0 | 3 | 6.6 | 10.0 | 0 / 3616 | 45.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1152 frames) · Medium 6.8 ms (853 frames) · High 6.8 ms (789 frames) · Ultra 6.8 ms (731 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 0 late intervals in 3895. Tier counts {'high': 3895}.

[2.55 s](preview/mir-196-at-2.55.png) · [3.9 s](preview/mir-196-at-3.9.png) · [5.8 s](preview/mir-196-at-5.8.png) · [7.7 s](preview/mir-196-at-7.7.png) · [11.5 s](preview/mir-196-at-11.5.png) · [paving 2.55 s before](preview/mir-196-paving-2.55-0.png) · [paving 2.55 s after](preview/mir-196-paving-2.55-1.png) · [paving 7.7 s before](preview/mir-196-paving-7.7-0.png) · [paving 7.7 s after](preview/mir-196-paving-7.7-1.png) · [paving 9.1 s before](preview/mir-196-paving-9.1-0.png) · [paving 9.1 s after](preview/mir-196-paving-9.1-1.png) · [paving 11.5 s before](preview/mir-196-paving-11.5-0.png) · [paving 11.5 s after](preview/mir-196-paving-11.5-1.png)

At 9.1 s, 2,758 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Checked 14 frontage transitions across 7 distinct 12 m boundaries in both directions. The largest difference was 1 pixels over one RGB level and the largest channel change was 71.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 96 channels, peak 1, first byte 133142, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 59 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, skyBlocks 6.8, reflections 6.7, portLight 9.9, screenTrees 9.9, gableYards 10.1, streetLinks 10.1, baySections 10.1, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.196 on this route · [High pair](preview/mir-196-from-185.png) · [20-second replay](video/mir-196-from-185.mp4?raw=1)

The roof audit counted 143 service units on occupied upper slabs. The two water edges share 1,134 tide and stain pieces. The entrance batches contain 115 elements and 58 local shadow patches. The first candidate had an initialization error on the legacy layout. A new regression test cycles the finish on both layouts. Both the matched film and all timing runs use the corrected build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 11 / 3030 | high 3030 | 19,104,836 |
| 40 | 9.7 | 0 / 3631 | high 3631 | 19,104,836 |
| 60 | 6.8 | 0 / 3750 | high 3750 | 19,104,836 |
| 80 | 6.8 | 0 / 3753 | high 3753 | 19,104,836 |
| 100 | 6.9 | 0 / 3660 | high 3660 | 19,104,836 |
| 120 | 9.9 | 0 / 3508 | high 3508 | 19,104,836 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `quayFinish` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check196 9f09852d0fcf 0.196.0 9.1 quayFinish`.

![Rooftop services, door shadows and a tidal edge at 9.1 s, 0.195.0 left and 0.196.0 right](preview/mir-196.png)

</details>

<a id="v197"></a>

## 0.197.0 · Crosswind on the open sea and rough river margins

[![Original and fully enhanced coast](preview/mir-197-before-after.png)](video/mir-197-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-197-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-197.mp4?raw=1)** · 0.196.0 → 0.197.0 · Still at 17 s.

Mixed two directional wind waves with a shorter train in the lee of piers. Reflections soften toward the bank and fade out at the edge of valid lookup coordinates. River chop follows the measured centreline. Follow the changing width of the sun trail, the water under a bridge and the rougher edge at the river bend.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.196.0 | 6.6 | 9.9 | 1 / 3755 | 519,762 | 113 | 44.0% |
| 0.197.0 | 3.4 | 6.8 | 0 / 4172 | 519,762 | 113 | 38.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 17 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.7 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.196.0 | 1 | 3.4 | 6.7 | 0 / 4403 | 36.2% |
| 0.196.0 | 2 | 6.6 | 9.9 | 1 / 3755 | 44.0% |
| 0.196.0 | 3 | 6.6 | 10.0 | 2 / 3389 | 51.2% |
| 0.197.0 | 1 | 3.4 | 6.7 | 0 / 4217 | 38.7% |
| 0.197.0 | 2 | 3.4 | 6.8 | 0 / 4172 | 38.1% |
| 0.197.0 | 3 | 6.6 | 10.0 | 0 / 3315 | 55.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1148 frames) · Medium 10.0 ms (719 frames) · High 13.2 ms (533 frames) · Ultra 15.0 ms (451 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 11 late intervals in 2838. Tier counts {'high': 2838}.

[0.86 s](preview/mir-197-at-0.86.png) · [3.9 s](preview/mir-197-at-3.9.png) · [6.5 s](preview/mir-197-at-6.5.png) · [9.1 s](preview/mir-197-at-9.1.png) · [11.5 s](preview/mir-197-at-11.5.png) · [Chase 7.95 s](preview/mir-197-chase-7.95.png)

At 17 s, 80,286 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 112 channels, peak 1, first byte 58064, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 62 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, skyBlocks 10, reflections 6.7, portLight 13.4, screenTrees 13.4, gableYards 10, streetLinks 10, baySections 13.3, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.197 on this route · [High pair](preview/mir-197-from-185.png) · [20-second replay](video/mir-197-from-185.mp4?raw=1)

**Coastal texture ownership.** A local instrumented replay of 0.196 identified two 256 × 256 RGBA8 wear maps that were uploaded again after a paint swap, one on each side of the switch. The 512 × 512 panel maps were released. The first repair kept 279 geometries after a cycle. Restoring the local panel geometry at unbind brought this back to 169, the 0.196 count. The stable owner now retains its uniform bindings and just one wear map until teardown.

The [36-cycle probe](../tests/coast-resources.cjs) ran on 0.185 and the current package. Renderer textures in 0.185 went from 24 to 25 to 26. The probe observed 40 wear-size uploads and 38 releases by teardown. Here the count stayed at 24 for every cycle. One matching texture was created and released once, with zero left after teardown. Each switch pair still created and released two panel textures. The strict first-cycle test passed. The test counts allocations and does not measure GPU bytes.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 7 / 2989 | high 2989 | 19,104,836 |
| 40 | 6.8 | 0 / 3793 | high 3793 | 19,104,836 |
| 60 | 6.8 | 0 / 3768 | high 3768 | 19,104,836 |
| 80 | 10.0 | 0 / 3263 | high 3263 | 19,104,836 |
| 100 | 10.0 | 0 / 3502 | high 3502 | 19,104,836 |
| 120 | 13.3 | 5 / 2562 | high 2562 | 19,104,836 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `waveFetch` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check197 2f476a0b3777 0.197.0 17 waveFetch`.

![Crosswind on the open sea and rough river margins at 17 s, 0.196.0 left and 0.197.0 right](preview/mir-197.png)

</details>

<a id="v198"></a>

## 0.198.0 · Wheel contact across the frozen stream

[![Original and fully enhanced rally](preview/mir-198-before-after.png)](video/mir-198-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-198-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-198.mp4?raw=1)** · 0.197.0 → 0.198.0 · Still at 10.4 s.

Linked the width of the exposed ice to wheel load, wind and displaced powder. Scuffed ice scatters the car reflection, the tyres retain a narrow contact shadow and dirty snow stays on the lower body. Follow both wheel marks from the first icy patches into packed snow. Inspect the broken red reflection below the rear wheels.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.197.0 | 3.4 | 9.9 | 6 / 4189 | 2,574,520 | 318 | 60.5% |
| 0.198.0 | 3.4 | 6.8 | 1 / 4478 | 2,574,520 | 318 | 60.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.197.0 | 1 | 3.3 | 6.7 | 0 / 5139 | 51.2% |
| 0.197.0 | 2 | 3.4 | 10.0 | 6 / 4121 | 62.4% |
| 0.197.0 | 3 | 3.4 | 9.9 | 6 / 4189 | 60.5% |
| 0.198.0 | 1 | 3.3 | 6.7 | 0 / 5186 | 45.6% |
| 0.198.0 | 2 | 3.4 | 6.8 | 1 / 4478 | 60.2% |
| 0.198.0 | 3 | 6.6 | 10.0 | 10 / 3387 | 75.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1092 frames) · Medium 6.7 ms (976 frames) · High 6.8 ms (843 frames) · Ultra 10.0 ms (814 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.7 ms with 2 late intervals in 4717. Tier counts {'high': 4717}.

[8.1 s](preview/mir-198-at-8.1.png) · [9.5 s](preview/mir-198-at-9.5.png) · [11.24 s](preview/mir-198-at-11.24.png) · [12 s](preview/mir-198-at-12.png) · [12.8 s](preview/mir-198-at-12.8.png) · [16.7 s](preview/mir-198-at-16.7.png) · [matte 9.5 s](preview/mir-198-matte-9.5.png) · [matte 10.4 s](preview/mir-198-matte-10.4.png) · [sharp 9.5 s](preview/mir-198-sharp-9.5.png) · [sharp 10.4 s](preview/mir-198-sharp-10.4.png) · [dry 9.5 s](preview/mir-198-dry-9.5.png) · [dry 10.4 s](preview/mir-198-dry-10.4.png)

At 10.4 s, 99,946 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

After preset and layer cycling, cold return matched exactly. warm return: 13 s changed 2 channels, peak 1, first byte 1622946, PNG equality false. Across 8 layer probes, the largest return differences were 18 input colour channels (peak 0.000488281) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 0.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, frostShelves 6.8, reflection 6.6, shadows 6.8, spray 10, blur 10.1, floeRelief 10, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.198 on this route · [High pair](preview/mir-198-from-185.png) · [20-second replay](video/mir-198-from-185.mp4?raw=1)

The seven checks at 10.4 s produced 84 identical stationary redraws and 84 identical switch returns. In the separate warmed full-scene check at 7 s, two channels initially changed by one level after the trip to 13 s. A fresh build of 0.197 from Git reproduced the same count, peak and first byte (1,622,946). Both independent reruns of 0.198 in new browsers and the 0.185 control returned exactly. This result is intermittent and does not identify the cause.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.7 | 0 / 4724 | high 4724 | 2,006,528 |
| 40 | 6.8 | 1 / 3978 | high 3978 | 2,006,528 |
| 60 | 6.7 | 0 / 4352 | high 4352 | 2,006,528 |
| 80 | 10.0 | 5 / 3391 | high 3391 | 2,006,528 |
| 100 | 6.9 | 1 / 4043 | high 4043 | 2,006,528 |
| 120 | 6.8 | 0 / 4095 | high 4095 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `iceVeil` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check198 e6e739edcfdb 0.198.0 10.4 iceVeil`.

![Wheel contact across the frozen stream at 10.4 s, 0.197.0 left and 0.198.0 right](preview/mir-198.png)

</details>

<a id="v199"></a>

## 0.199.0 · Sun across fir shadows and airborne snow

[![Original and fully enhanced rally](preview/mir-199-before-after.png)](video/mir-199-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-199-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-199.mp4?raw=1)** · 0.198.0 → 0.199.0 · Still at 12.8 s.

Softened individual tree shadows, retained cool light across the road and warmed the leading edges of airborne grains with slip. Valley mist tests the active depth buffer and port haze samples the actual city blocks. Check the shaded side of the car, powder lit above the wheels and the gaps between long tree shadows. Follow the target from open sky into the valley.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.198.0 | 3.4 | 9.9 | 2 / 3953 | 1,968,162 | 251 | 65.4% |
| 0.199.0 | 3.4 | 10.0 | 4 / 3807 | 1,968,162 | 251 | 72.8% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.198.0 | 1 | 3.3 | 6.7 | 1 / 4931 | 59.0% |
| 0.198.0 | 2 | 3.4 | 9.9 | 2 / 3953 | 65.4% |
| 0.198.0 | 3 | 6.6 | 10.0 | 12 / 3340 | 77.0% |
| 0.199.0 | 1 | 3.4 | 10.0 | 4 / 3807 | 72.8% |
| 0.199.0 | 2 | 6.6 | 10.0 | 7 / 3493 | 76.9% |
| 0.199.0 | 3 | 3.4 | 9.9 | 4 / 4027 | 59.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1028 frames) · Medium 6.8 ms (824 frames) · High 10.1 ms (656 frames) · Ultra 10.1 ms (634 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 4 late intervals in 3845. Tier counts {'high': 3845}.

[5 s](preview/mir-199-at-5.png) · [8.1 s](preview/mir-199-at-8.1.png) · [9.5 s](preview/mir-199-at-9.5.png) · [10.4 s](preview/mir-199-at-10.4.png) · [11.24 s](preview/mir-199-at-11.24.png) · [16.7 s](preview/mir-199-at-16.7.png) · [spray off 5 s](preview/mir-199-without-spray-5.png) · [spray off 12.8 s](preview/mir-199-without-spray-12.8.png) · [spray off 16.7 s](preview/mir-199-without-spray-16.7.png) · [shadows off 5 s](preview/mir-199-without-shadows-5.png) · [shadows off 12.8 s](preview/mir-199-without-shadows-12.8.png) · [shadows off 16.7 s](preview/mir-199-without-shadows-16.7.png) · [blur off 5 s](preview/mir-199-without-blur-5.png) · [blur off 12.8 s](preview/mir-199-without-blur-12.8.png) · [blur off 16.7 s](preview/mir-199-without-blur-16.7.png) · [Chase 6 s](preview/mir-199-chase-6.png) · [Chase 14.25 s](preview/mir-199-chase-14.25.png) · [Coast 11.5 s](preview/mir-199-coast-11.5.png) · [Chase air off 14.25 s](preview/mir-199-without-air-14.25.png) · [Chase air off 6 s](preview/mir-199-without-air-6.png) · [Chase mist off 14.25 s](preview/mir-199-without-mist-14.25.png) · [Chase mist off 6 s](preview/mir-199-without-mist-6.png) · [Chase motion off 14.25 s](preview/mir-199-without-motion-14.25.png) · [Chase motion off 6 s](preview/mir-199-without-motion-6.png) · [Coast sheet off 11.5 s](preview/mir-199-without-sheet-11.5.png)

At 12.8 s, 225,392 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

After preset and layer cycling, cold return: 13 s changed 2 channels, peak 1, first byte 1622946, PNG equality false. warm return: 13 s changed 2 channels, peak 1, first byte 1622946, PNG equality false. Across 8 layer probes, the largest return differences were 13 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 0.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.2, frostShelves 6.7, reflection 6.7, shadows 9.9, spray 6.7, blur 6.7, floeRelief 6.8, all 6.7. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.185 to 0.199 on this route · [High pair](preview/mir-199-from-185.png) · [20-second replay](video/mir-199-from-185.mp4?raw=1)

The initial development build changed the global shadow filter. At 12.8 s a switch round trip changed 2,262 channels, with a peak difference of four levels. The published receiver now uses a five-texel soft footprint on snow and keeps the original three-texel branch available in the same program. Switching sunAir off and back on restored the 12.8 s frame exactly. The comparisons use the corrected build.

The secondary views use the same camera and exposure on both sides. The changes in distant air are subtle. Counts below refer to the full 960 × 540 image below the labels, before any video encoding. The switch returned the 6 s and 11.5 s images exactly.

| Scene | Time (s) | Changed pixels | Largest RGB step |
| --- | --- | --- | --- |
| chase | 6 | 3,949 | 10 |
| chase | 14.25 | 3,375 | 14 |
| coast | 11.5 | 134,169 | 14 |

The separate full-scene sequence cycles all layers at 7 s before visiting 13 s. Its first cold and warm sessions both differed in two colour channels by one level, starting at the same byte as the intermittent change in 0.197 and 0.198. Both fresh-browser repeats returned exactly. The strict first results are retained above. These observations do not isolate a cause.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 10 / 3268 | high 3268 | 2,006,528 |
| 40 | 10.0 | 14 / 3164 | high 3164 | 2,006,528 |
| 60 | 6.8 | 3 / 4015 | high 4015 | 2,006,528 |
| 80 | 10.0 | 14 / 3479 | high 3479 | 2,006,528 |
| 100 | 10.0 | 9 / 3274 | high 3274 | 2,006,528 |
| 120 | 9.9 | 1 / 4023 | high 4023 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sunAir` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check199 b8ba42d1bed0 0.199.0 12.8 sunAir`.

![Sun across fir shadows and airborne snow at 12.8 s, 0.198.0 left and 0.199.0 right](preview/mir-199.png)

</details>

<a id="v200"></a>

## 0.200.0 · Surface scale across three routes

[![Original and fully enhanced chase](preview/mir-200-before-after.png)](video/mir-200-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-200-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-200.mp4?raw=1)** · 0.199.0 → 0.200.0 · Still at 7.95 s.

Calibrated the shared sceneDetail profile and its host overrides. Rebuilt the offline gallery, matched two baselines across all three routes and exercised the renderer adapter on a separate host. Check the split ridge and low trees on the inside turn. Open the other two routes for the lit window returns and the ice under the wheels.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.199.0 | 6.7 | 10.1 | 3 / 2657 | 2,481,893 | 247 | 36.0% |
| 0.200.0 | 6.7 | 10.0 | 3 / 2896 | 2,481,893 | 247 | 28.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.95 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 1017 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.199.0 | 1 | 6.7 | 10.0 | 1 / 2975 | 32.4% |
| 0.199.0 | 2 | 6.7 | 10.1 | 3 / 2657 | 36.0% |
| 0.199.0 | 3 | 6.7 | 13.2 | 8 / 2505 | 45.2% |
| 0.200.0 | 1 | 6.7 | 10.0 | 1 / 2955 | 29.7% |
| 0.200.0 | 2 | 6.7 | 10.0 | 3 / 2896 | 28.5% |
| 0.200.0 | 3 | 6.7 | 10.1 | 4 / 2666 | 29.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1022 frames) · Medium 6.9 ms (844 frames) · High 16.7 ms (516 frames) · Ultra 16.6 ms (454 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 6 late intervals in 2585. Tier counts {'high': 2585}.

[0.4 s](preview/mir-200-at-0.4.png) · [2.6 s](preview/mir-200-at-2.6.png) · [6 s](preview/mir-200-at-6.png) · [7.7 s](preview/mir-200-at-7.7.png) · [12 s](preview/mir-200-at-12.png) · [14.25 s](preview/mir-200-at-14.25.png) · [16.7 s](preview/mir-200-at-16.7.png) · [19.25 s](preview/mir-200-at-19.25.png)

At 7.95 s, 147,352 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 1226 channels, peak 1, first byte 37510, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 36,631 input colour channels (peak 0.00341797) and 1,528 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, crownBudget 13.4, forest 13.3, river 10, light 13.5, motion 16.6, film 13.4, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.185 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

[Three routes and 15 releases](make-it-real-200.md) · [Both baselines](#from-0185-to-0200) · [First draws and independent repeats](#matched-views-and-first-draws) · [Host controls](../examples/make-it-real/README.md#using-make-it-real-0200-in-a-host)

The two final captures of each High view matched exactly below the labels. First draws and full layer cycles showed smaller colour changes. The separate report includes the interrupted Ice Run capture, all retests and the limits of the mobile checks.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 4 / 2811 | high 2811 | 74,199,012 |
| 40 | 10.1 | 5 / 2617 | high 2617 | 74,199,012 |
| 60 | 10.1 | 4 / 2544 | high 2544 | 74,199,012 |
| 80 | 10.1 | 3 / 2498 | high 2498 | 74,199,012 |
| 100 | 13.4 | 33 / 2062 | high 2062 | 74,199,012 |
| 120 | 13.3 | 8 / 2210 | high 2210 | 74,199,012 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `sceneDetail` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check200 91dcf5276a87 0.200.0 7.95 sceneDetail`.

![Surface scale across three routes at 7.95 s, 0.199.0 left and 0.200.0 right](preview/mir-200.png)

</details>

## From 0.185 to 0.200

Choose the original and upgraded view or open a matched High comparison below it. The two views share the same input, pose and camera. The public clips run for eight seconds. Each technical comparison below is a separate 20-second replay.

### Mountain pursuit from 0.185

[![Mountain pursuit, original and fully upgraded at the same pose](preview/mir-200-before-after.png)](video/mir-200-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-200-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 7.95 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.199 to 0.200 | [Still](preview/mir-200.png) | [Film](video/mir-200.mp4?raw=1) |
| 0.185 to 0.200 | [Still](preview/mir-185-200-chase.png) | [Film](video/mir-185-200-chase.mp4?raw=1) |

</details>

### Coastal flight from 0.185

[![Coastal flight, original and fully upgraded at the same pose](preview/mir-200-coast-before-after.png)](video/mir-200-coast-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-200-coast-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 5.8 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.199 to 0.200 | [Still](preview/mir-200-coast.png) | [Film](video/mir-200-coast.mp4?raw=1) |
| 0.185 to 0.200 | [Still](preview/mir-185-200-coast.png) | [Film](video/mir-185-200-coast.mp4?raw=1) |

</details>

### Ice Run from 0.185

[![Ice Run, original and fully upgraded at the same pose](preview/mir-200-rally-before-after.png)](video/mir-200-rally-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-200-rally-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 10.4 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.199 to 0.200 | [Still](preview/mir-200-rally.png) | [Film](video/mir-200-rally.mp4?raw=1) |
| 0.185 to 0.200 | [Still](preview/mir-185-200-rally.png) | [Film](video/mir-185-200-rally.mp4?raw=1) |

</details>

[View all 15 releases side by side](make-it-real-200.md)

## 0.200 desktop and input checks

The High columns compare 0.199 to 0.200 on the same RTX 2080 Super. Each is the middle p95 of three alternating 20-second samples at 1280 x 720. Preset columns use separate 20-second samples in the extracted demo code after a two-second warm-up. Each of the two adaptive passes contains six consecutive 20-second windows. A 16.67 ms goal applies to each window. Values are rounded to 0.1 ms. Counts refer to the immediate and cumulative technical films.

| Route | High p95 before / after (ms) | Low / Medium / High / Ultra (ms) | Six Auto p95 windows (ms) | Matched video frames |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 10.1 / 10.0 | 6.7 / 9.6 / 10.1 / 13.3 | 10.1 / 10.1 / 10.1 / 10.1 / 13.4 / 13.3 | 480 + 480 |
| Coastal flight | 6.8 / 6.8 | 3.5 / 6.8 / 6.8 / 6.9 | 6.8 / 10.0 / 10.0 / 6.8 / 6.8 / 6.8 | 480 + 480 |
| Ice Run | 6.7 / 6.7 | 3.4 / 6.7 / 6.7 / 6.7 | 6.8 / 6.8 / 6.8 / 6.7 / 6.7 / 10.0 | 480 + 480 |

18 of 18 Auto windows met the desktop p95 goal using the recorded precision. The CPU column includes unrelated system load. Texture estimates cover immutable 2D levels and exclude driver overhead.

Across the two planned trials, **35 of 36 Auto windows** met the 60 Hz p95 budget. All three routes passed six of six in the first trial. The repeat passed five of six in Mountain pursuit and all six in each other route. The last pursuit window reached 16.70 ms with 77.5% whole-system CPU usage. This exceeds the 16.67 ms budget. The measurement does not identify the cause.

A separate two-minute confirmation on the same Mountain pursuit build met the target in 6 of six windows. Its p95 values were 10.0, 10.1, 10.1, 13.3, 10.2, 10.1 ms. The 36-window total excludes this additional run.

<details>
<summary>Adaptive windows and whole-system load</summary>

| Route | Run | End (s) | p95 (ms) | Late / frames | System busy | Frames per active tier |
| --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | First | 20 | 10.1 | 4 / 2811 | 34.9% | high 2811 |
| Mountain pursuit | First | 40 | 10.1 | 5 / 2617 | 36.6% | high 2617 |
| Mountain pursuit | First | 60 | 10.1 | 4 / 2544 | 37.4% | high 2544 |
| Mountain pursuit | First | 80 | 10.1 | 3 / 2498 | 41.4% | high 2498 |
| Mountain pursuit | First | 100 | 13.4 | 33 / 2062 | 60.4% | high 2062 |
| Mountain pursuit | First | 120 | 13.3 | 8 / 2210 | 55.1% | high 2210 |
| Mountain pursuit | Repeat | 20 | 10.1 | 5 / 2816 | 46.7% | high 2816 |
| Mountain pursuit | Repeat | 40 | 10.1 | 1 / 2745 | 44.8% | high 2745 |
| Mountain pursuit | Repeat | 60 | 13.3 | 4 / 2491 | 52.9% | high 2491 |
| Mountain pursuit | Repeat | 80 | 13.3 | 6 / 2480 | 50.0% | high 2480 |
| Mountain pursuit | Repeat | 100 | 13.5 | 56 / 2120 | 64.4% | high 2120 |
| Mountain pursuit | Repeat | 120 | 16.7 | 118 / 1829 | 77.5% | high 1829 |
| Coastal flight | First | 20 | 6.8 | 8 / 3636 | 34.3% | high 3636 |
| Coastal flight | First | 40 | 10.0 | 0 / 3214 | 54.4% | high 3214 |
| Coastal flight | First | 60 | 10.0 | 0 / 3291 | 50.2% | high 3291 |
| Coastal flight | First | 80 | 6.8 | 0 / 3743 | 35.8% | high 3743 |
| Coastal flight | First | 100 | 6.8 | 0 / 3682 | 34.5% | high 3682 |
| Coastal flight | First | 120 | 6.8 | 0 / 3626 | 35.5% | high 3626 |
| Coastal flight | Repeat | 20 | 10.0 | 9 / 3204 | 46.4% | high 3204 |
| Coastal flight | Repeat | 40 | 9.9 | 0 / 3593 | 44.1% | high 3593 |
| Coastal flight | Repeat | 60 | 10.0 | 0 / 3255 | 47.3% | high 3255 |
| Coastal flight | Repeat | 80 | 10.0 | 0 / 3387 | 46.4% | high 3387 |
| Coastal flight | Repeat | 100 | 13.3 | 21 / 2875 | 63.1% | high 2875 |
| Coastal flight | Repeat | 120 | 10.3 | 3 / 2702 | 66.0% | high 2702 |
| Ice Run | First | 20 | 6.8 | 0 / 4400 | 51.0% | high 4400 |
| Ice Run | First | 40 | 6.8 | 1 / 3981 | 55.2% | high 3981 |
| Ice Run | First | 60 | 6.8 | 0 / 4191 | 49.7% | high 4191 |
| Ice Run | First | 80 | 6.7 | 0 / 4259 | 47.8% | high 4259 |
| Ice Run | First | 100 | 6.7 | 0 / 4584 | 41.4% | high 4584 |
| Ice Run | First | 120 | 10.0 | 2 / 3519 | 63.9% | high 3519 |
| Ice Run | Repeat | 20 | 9.9 | 4 / 4399 | 50.3% | high 4399 |
| Ice Run | Repeat | 40 | 6.7 | 0 / 4302 | 49.2% | high 4302 |
| Ice Run | Repeat | 60 | 10.0 | 7 / 3806 | 61.7% | high 3806 |
| Ice Run | Repeat | 80 | 9.9 | 2 / 3711 | 61.0% | high 3711 |
| Ice Run | Repeat | 100 | 10.0 | 7 / 3606 | 63.3% | high 3606 |
| Ice Run | Repeat | 120 | 6.7 | 0 / 4436 | 44.6% | high 4436 |

</details>

<details>
<summary>All alternating High runs and independent fixed presets</summary>

| Route | Build | Run | Median / p95 (ms) | Late / frames | System busy | Calls / triangles at still | Texture estimate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 0.199 | 1 | 6.7 / 10.0 | 1 / 2975 | 32.4% | 247 / 2,481,893 | 44.30 MiB |
| Mountain pursuit | 0.199 | 2 | 6.7 / 10.1 | 3 / 2657 | 36.0% | 247 / 2,481,893 | 44.30 MiB |
| Mountain pursuit | 0.199 | 3 | 6.7 / 13.2 | 8 / 2505 | 45.2% | 247 / 2,481,893 | 44.30 MiB |
| Mountain pursuit | 0.200 | 1 | 6.7 / 10.0 | 1 / 2955 | 29.7% | 247 / 2,481,893 | 44.30 MiB |
| Mountain pursuit | 0.200 | 2 | 6.7 / 10.0 | 3 / 2896 | 28.5% | 247 / 2,481,893 | 44.30 MiB |
| Mountain pursuit | 0.200 | 3 | 6.7 / 10.1 | 4 / 2666 | 29.6% | 247 / 2,481,893 | 44.30 MiB |
| Coastal flight | 0.199 | 1 | 3.4 / 9.9 | 0 / 3891 | 51.4% | 296 / 1,377,458 | 41.35 MiB |
| Coastal flight | 0.199 | 2 | 6.6 / 6.8 | 0 / 3821 | 35.4% | 296 / 1,377,458 | 41.35 MiB |
| Coastal flight | 0.199 | 3 | 6.6 / 6.8 | 2 / 3785 | 34.4% | 296 / 1,377,458 | 41.35 MiB |
| Coastal flight | 0.200 | 1 | 6.4 / 6.8 | 1 / 3911 | 43.0% | 296 / 1,377,458 | 41.35 MiB |
| Coastal flight | 0.200 | 2 | 6.5 / 6.8 | 0 / 3947 | 33.8% | 296 / 1,377,458 | 41.35 MiB |
| Coastal flight | 0.200 | 3 | 6.6 / 10.0 | 0 / 3542 | 44.6% | 296 / 1,377,458 | 41.35 MiB |
| Ice Run | 0.199 | 1 | 3.3 / 6.7 | 0 / 5469 | 34.5% | 318 / 2,574,520 | 18.20 MiB |
| Ice Run | 0.199 | 2 | 3.4 / 6.7 | 1 / 4672 | 45.3% | 318 / 2,574,520 | 18.20 MiB |
| Ice Run | 0.199 | 3 | 6.6 / 10.0 | 4 / 3549 | 67.0% | 318 / 2,574,520 | 18.20 MiB |
| Ice Run | 0.200 | 1 | 3.3 / 6.7 | 0 / 5322 | 36.2% | 318 / 2,574,520 | 18.20 MiB |
| Ice Run | 0.200 | 2 | 3.3 / 6.7 | 0 / 5181 | 36.6% | 318 / 2,574,520 | 18.20 MiB |
| Ice Run | 0.200 | 3 | 3.4 / 6.7 | 1 / 4555 | 49.7% | 318 / 2,574,520 | 18.20 MiB |

| Route | Tier | Median / p95 (ms) | Late / frames | System busy | Draws / triangles at 6 s |
| --- | --- | --- | --- | --- | --- |
| Mountain pursuit | low | 3.3 / 6.7 | 4 / 5417 | 42.3% | 78 / 747,264 |
| Mountain pursuit | medium | 6.6 / 9.6 | 1 / 3646 | 59.2% | 142 / 1,789,858 |
| Mountain pursuit | high | 6.7 / 10.1 | 3 / 2817 | 45.5% | 230 / 3,119,685 |
| Mountain pursuit | ultra | 6.9 / 13.3 | 26 / 2313 | 46.6% | 256 / 4,229,006 |
| Coastal flight | low | 3.3 / 3.5 | 6 / 5918 | 38.5% | 50 / 147,582 |
| Coastal flight | medium | 3.5 / 6.8 | 0 / 4014 | 43.3% | 196 / 895,618 |
| Coastal flight | high | 3.4 / 6.8 | 2 / 4118 | 38.9% | 296 / 1,410,140 |
| Coastal flight | ultra | 6.6 / 6.9 | 0 / 3676 | 40.4% | 296 / 1,599,962 |
| Ice Run | low | 3.3 / 3.4 | 0 / 5969 | 31.7% | 74 / 530,377 |
| Ice Run | medium | 3.3 / 6.7 | 0 / 5366 | 39.9% | 251 / 1,680,602 |
| Ice Run | high | 3.4 / 6.7 | 0 / 4596 | 56.1% | 317 / 2,564,405 |
| Ice Run | ultra | 3.4 / 6.7 | 0 / 4709 | 39.6% | 317 / 4,130,284 |

</details>

Mountain pursuit group check. High p95 in ms over 96 frames with each named group disabled in turn, all 10.1, crownBudget 13.4, forest 13.3, river 10, light 13.5, motion 16.6, film 13.4, all 16.6. These are short runs across part of the route.

Mountain pursuit at 7 s. A separate test recorded 95 different frames across 111 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout. The first change followed drainage. The largest channel step was 1.

Mountain pursuit against 0.185. The largest change in matched mean luma was 6.07 levels. The maximum fraction at 249 or above was 1.07% before and 1.11% after.

Mountain pursuit against 0.199. The largest change in matched mean luma was 1.28 levels. The maximum fraction at 249 or above was 1.11% before and 1.11% after.

**Mountain pursuit.** The cold return from 13 s changed 1,226 colour channels by one step. The warm return was exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.00341797 at source and 1 at screen. The final pass averaged between 93.3 and 130.8 encoded luma levels with a maximum adjacent change of 3.2 and a peak of 1.11% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

Coastal flight group check. High p95 in ms over 96 frames with each named group disabled in turn, all 13.4, skyBlocks 10, reflections 6.8, portLight 10.1, screenTrees 10, gableYards 10, streetLinks 9.9, baySections 10, all 10.1. These are short runs across part of the route.

Coastal flight at 7 s. A separate test recorded 0 different frames across 106 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout.

Coastal texture counts were 24 at the first measured pose, 24 after the first round trip and 24 after two. They remained at 24 through round trip 36. The strict first-cycle test passed. See the [allocation probe](../tests/coast-resources.cjs) and [0.197 notes](#v197). Counts are renderer resources, not memory in bytes.

Coastal flight against 0.185. The largest change in matched mean luma was 4.29 levels. The maximum fraction at 249 or above was 3.33% before and 3.43% after.

Coastal flight against 0.199. The largest change in matched mean luma was 0.25 levels. The maximum fraction at 249 or above was 3.43% before and 3.43% after.

**Coastal flight.** The cold return from 13 s changed 120 colour channels by one step. The warm return was exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0 at source and 0 at screen. The final pass averaged between 122.2 and 166.3 encoded luma levels with a maximum adjacent change of 2.2 and a peak of 3.43% sampled values above 248. Renderer resource counts stabilized across 36 cycles.

Ice Run group check. High p95 in ms over 96 frames with each named group disabled in turn, all 13.4, frostShelves 13.3, reflection 13.3, shadows 9.9, spray 7.2, blur 10, floeRelief 9.8, all 10. These are short runs across part of the route.

Ice Run at 7 s. A separate test recorded 0 different frames across 71 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout.

Ice Run, 7 conditions. Among 84 stationary comparisons and 84 switch returns, 0 and 2 respectively changed any colour values. Peak channel steps were 0 and 1.

Ice Run against 0.185. The largest change in matched mean luma was 7.08 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

Ice Run against 0.199. The largest change in matched mean luma was 0.02 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

**Ice Run.** The cold return from 13 s changed 2 colour channels by one step. The warm return was exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.000488281 at source and 1 at screen. The final pass averaged between 148.6 and 173.3 encoded luma levels with a maximum adjacent change of 4.0 and a peak of 0.00% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

### Matched views and first draws

The two captures of the new High still on each route use independent browser sessions, one alongside 0.199 and one alongside 0.185. All three pairs of right-hand images matched at every RGB value below the labels. Each film was decoded to check the frame count. Time, camera and game state were compared before encoding.

| Route | Pose (s) | First draw vs 40 redraws, 0.200 alongside 0.199 | Alongside 0.185 | Difference between final stills |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 7.95 | 1,017 × 2 | 270 × 1 | Exact |
| Coastal flight | 5.8 | Exact | Exact | Exact |
| Ice Run | 10.4 | 1 × 1 | 1 × 1 | Exact |

Each entry reports changed colour channels × largest encoded step. Exact means zero. The following separate test cycles all layers and visits 13 s before returning to 7 s. Warm sessions first redraw 40 times. Each repeat used a fresh browser.

| Route | Cold | Cold repeat | Warm | Warm repeat |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 1,226 × 1 | 315 × 1 | Exact | Exact |
| Coastal flight | 120 × 1 | Exact | Exact | Exact |
| Ice Run | 2 × 1 | Exact | Exact | Exact |

At 10.4 s in Ice Run, the first attempt to switch sceneDetail off and on during the cumulative capture differed by one step in one channel at (782, 661). The strict assertion stopped the export. An independent run passed the same assertion without a code or threshold change. Its final still matched the 0.199 comparison. Two of the 84 dedicated ice switch returns also changed by one step. This variation has no confirmed cause. A successful warmed replay does not establish exact first-frame reproduction.

The independent input check compared 1,200 simulation steps, 40 camera samples, 77 contacts and the reset on each 20-second route. Viewports of 360 × 800, 390 × 844 and 844 × 390 were tested in desktop Chrome.

The full live input tape matched the archived 0.185 gallery on each route. The browser checks include touch, release, HUD and layout. North Passage ran as an independent local host through the adapter using 60 camera and plane poses and 300 draws, with disposal checked twice. It exercises the callback and parameter boundary. It does not measure a production game or a physical phone. The desktop readings cannot establish thermal behaviour on a handset. No physical phones or integrated GPUs were tested.

[Current gallery, 0.171 to 0.200](../downloads/make-it-real-gallery.zip?raw=1) and [archive through 0.170](../downloads/make-it-real-archive.zip?raw=1) each include the five early studies and four playable demos. The offline checks opened both downloads and the 0.185 baseline separately. The movies open online.

<a id="v201"></a>

## 0.201.0 · A deep joint behind the left spur

[![Original and fully enhanced chase](preview/mir-201-before-after.png)](video/mir-201-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-201-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-201.mp4?raw=1)** · 0.200.0 → 0.201.0 · Still at 7.7 s.

Carved through the first crest into a lower bench. The far rib rises across the return to the original terrain seat. Follow the front edge at 7.35 s, the opening at 7.7 s and the rear wall at 7.95 s. Check the river and lead aircraft through the turn.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.200.0 | 13.3 | 16.9 | 264 / 1541 | 2,538,021 | 263 | 81.4% |
| 0.201.0 | 10.1 | 16.7 | 213 / 1707 | 2,533,143 | 254 | 77.9% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (312 channels, peak 1), 13 (1544 channels, peak 1), 16.7 (1544 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.200.0 | 1 | 6.7 | 13.3 | 4 / 2555 | 57.3% |
| 0.200.0 | 2 | 13.3 | 16.9 | 264 / 1541 | 81.4% |
| 0.200.0 | 3 | 13.4 | 19.9 | 367 / 1349 | 92.3% |
| 0.201.0 | 1 | 6.7 | 13.3 | 18 / 2381 | 55.4% |
| 0.201.0 | 2 | 10.1 | 16.7 | 213 / 1707 | 77.9% |
| 0.201.0 | 3 | 16.6 | 20.0 | 508 / 1270 | 94.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (520 frames) · Medium 13.4 ms (412 frames) · High 20.1 ms (229 frames) · Ultra 20.1 ms (224 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 94 late intervals in 1848. Tier counts {'medium': 1189, 'low': 659}.

[7.35 s](preview/mir-201-at-7.35.png) · [7.95 s](preview/mir-201-at-7.95.png) · [9.8 s](preview/mir-201-at-9.8.png) · [clay 7.35 s before](preview/mir-201-clay-7.35-0.png) · [clay 7.35 s after](preview/mir-201-clay-7.35-1.png) · [clay 7.7 s before](preview/mir-201-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-201-clay-7.7-1.png) · [clay 7.95 s before](preview/mir-201-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-201-clay-7.95-1.png) · [depth 7.35 s before](preview/mir-201-depth-7.35-0.png) · [depth 7.35 s after](preview/mir-201-depth-7.35-1.png) · [depth 7.7 s before](preview/mir-201-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-201-depth-7.7-1.png) · [depth 7.95 s before](preview/mir-201-depth-7.95-0.png) · [depth 7.95 s after](preview/mir-201-depth-7.95-1.png)

At 7.7 s, 43,424 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The shoulder test checks the new cut and rear rise, unchanged contact rows, fixed site boundaries, shared triangle indices, tree seats and the 23.5 m lateral limit within mesh precision.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 80 registered owners. Counts do not measure total GPU memory.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 20.1, crownBudget 20, forest 16.9, river 13.4, light 19.8, motion 20, film 20, all 19.9. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.6, 13.5, 16.5, 16.5, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 8 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

At station 1103 the largest downward and upward changes are 19.28 and 23.50 m. The active surface supplies 61 shelf anchors. All 90 rear seats remain embedded.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.6 | 56 / 1177 | medium 218, low 959 | 74,049,216 |
| 40 | 16.6 | 82 / 2100 | low 661, medium 420, high 1019 | 74,273,264 |
| 60 | 16.7 | 181 / 1798 | high 661, medium 720, low 417 | 74,282,536 |
| 80 | 16.7 | 117 / 1983 | low 1083, medium 780, high 120 | 74,282,536 |
| 100 | 16.7 | 108 / 1902 | high 120, medium 900, low 882 | 74,282,536 |
| 120 | 13.4 | 53 / 2054 | low 1338, medium 716 | 74,282,536 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `spurReturn` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check201 8b4873cd3cf9 0.201.0 7.7 spurReturn`.

![A deep joint behind the left spur at 7.7 s, 0.200.0 left and 0.201.0 right](preview/mir-201.png)

</details>

<a id="v202"></a>

## 0.202.0 · Paired gullies on the right bank

[![Original and fully enhanced chase](preview/mir-202-before-after.png)](video/mir-202-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-202-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-202.mp4?raw=1)** · 0.201.0 → 0.202.0 · Still at 7.95 s.

Joined a stepped exposure and a second fan of fallen stone to the right bank. The downstream failures lean back against the earlier dip. Follow the two cuts across the bright slope at 7.95 s. Compare the wet toe near 9.8 s and the reversed break at 14.25 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.201.0 | 10.0 | 16.7 | 97 / 1813 | 2,478,641 | 241 | 69.2% |
| 0.202.0 | 13.3 | 16.9 | 264 / 1518 | 2,686,749 | 253 | 83.7% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.95 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (2318 channels, peak 1), 13 (2318 channels, peak 1), 16.7 (2318 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 4610 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.201.0 | 1 | 9.9 | 13.4 | 6 / 2207 | 71.4% |
| 0.201.0 | 2 | 10.0 | 16.7 | 97 / 1813 | 69.2% |
| 0.201.0 | 3 | 13.3 | 20.0 | 318 / 1445 | 84.8% |
| 0.202.0 | 1 | 10.0 | 13.4 | 19 / 2101 | 66.7% |
| 0.202.0 | 2 | 13.3 | 16.9 | 264 / 1518 | 83.7% |
| 0.202.0 | 3 | 16.7 | 23.4 | 699 / 1131 | 96.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.2 ms (449 frames) · Medium 13.4 ms (356 frames) · High 20.2 ms (225 frames) · Ultra 23.4 ms (211 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 148 late intervals in 1720. Tier counts {'medium': 1193, 'high': 527}.

[9.8 s](preview/mir-202-at-9.8.png) · [14.25 s](preview/mir-202-at-14.25.png) · [16.7 s](preview/mir-202-at-16.7.png) · [clay 7.95 s before](preview/mir-202-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-202-clay-7.95-1.png) · [clay 9.8 s before](preview/mir-202-clay-9.8-0.png) · [clay 9.8 s after](preview/mir-202-clay-9.8-1.png) · [clay 14.25 s before](preview/mir-202-clay-14.25-0.png) · [clay 14.25 s after](preview/mir-202-clay-14.25-1.png) · [clay 16.7 s before](preview/mir-202-clay-16.7-0.png) · [clay 16.7 s after](preview/mir-202-clay-16.7-1.png) · [depth 7.95 s before](preview/mir-202-depth-7.95-0.png) · [depth 7.95 s after](preview/mir-202-depth-7.95-1.png) · [depth 9.8 s before](preview/mir-202-depth-9.8-0.png) · [depth 9.8 s after](preview/mir-202-depth-9.8-1.png) · [depth 14.25 s before](preview/mir-202-depth-14.25-0.png) · [depth 14.25 s after](preview/mir-202-depth-14.25-1.png) · [depth 16.7 s before](preview/mir-202-depth-16.7-0.png) · [depth 16.7 s after](preview/mir-202-depth-16.7-1.png)

At 7.95 s, 61,352 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The test follows four exposures, verifies each buried centre against its own triangle and checks lateral clearance at every transformed rock vertex.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 81 registered owners. Counts do not measure total GPU memory.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return: 13 s changed 313 channels, peak 1, first byte 136198, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, crownBudget 10, forest 10, river 10, light 13.3, motion 13.3, film 13.4, all 10.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.202 on this route · [High pair](preview/mir-202-from-200.png) · [20-second replay](video/mir-202-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.7, 16.8, 16.6, 16.8, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 3 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Verified 373 attached deposits in four groups and at least 27.79 m lateral clearance at their transformed vertices.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 153 / 1722 | high 1302, medium 420 | 74,231,844 |
| 40 | 16.8 | 220 / 1671 | high 711, medium 960 | 74,231,844 |
| 60 | 16.6 | 77 / 1816 | high 152, medium 1664 | 74,231,844 |
| 80 | 13.4 | 28 / 1917 | medium 1917 | 74,231,844 |
| 100 | 16.7 | 180 / 1744 | medium 439, high 1305 | 74,231,844 |
| 120 | 16.7 | 194 / 1705 | high 1045, medium 660 | 74,231,844 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fallAprons` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check202 48752768830d 0.202.0 7.95 fallAprons`.

![Paired gullies on the right bank at 7.95 s, 0.201.0 left and 0.202.0 right](preview/mir-202.png)

</details>

<a id="v203"></a>

## 0.203.0 · A second ridge behind the pass

[![Original and fully enhanced rally](preview/mir-203-before-after.png)](video/mir-203-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-203-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-203.mp4?raw=1)** · 0.202.0 → 0.203.0 · Still at 12.8 s.

Set a second folded range behind the snow, valley and port routes. The same drainage field exposes ribs and retains snow inside the cuts. Coastal hills retain a lower dry profile. Trace the snow recess above the road at 12.8 s. Find the second silhouette through the saddle, then follow its line towards the trees.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.202.0 | 6.7 | 13.0 | 27 / 2587 | 1,968,162 | 251 | 87.1% |
| 0.203.0 | 3.5 | 10.0 | 2 / 3782 | 1,984,402 | 253 | 65.5% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.202.0 | 1 | 3.4 | 6.7 | 1 / 4288 | 66.5% |
| 0.202.0 | 2 | 6.7 | 13.0 | 27 / 2587 | 87.1% |
| 0.202.0 | 3 | 10.0 | 16.7 | 113 / 1943 | 97.5% |
| 0.203.0 | 1 | 3.4 | 9.9 | 2 / 3885 | 67.6% |
| 0.203.0 | 2 | 3.5 | 10.0 | 2 / 3782 | 65.5% |
| 0.203.0 | 3 | 10.0 | 16.7 | 123 / 1854 | 98.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.4 ms (522 frames) · Medium 13.3 ms (518 frames) · High 13.3 ms (559 frames) · Ultra 16.7 ms (476 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 43 late intervals in 2474. Tier counts {'medium': 554, 'high': 1920}.

[5 s](preview/mir-203-at-5.png) · [9.5 s](preview/mir-203-at-9.5.png) · [clay 5 s before](preview/mir-203-clay-5-0.png) · [clay 5 s after](preview/mir-203-clay-5-1.png) · [clay 9.5 s before](preview/mir-203-clay-9.5-0.png) · [clay 9.5 s after](preview/mir-203-clay-9.5-1.png) · [clay 12.8 s before](preview/mir-203-clay-12.8-0.png) · [clay 12.8 s after](preview/mir-203-clay-12.8-1.png) · [outline 5 s before](preview/mir-203-outline-5-0.png) · [outline 5 s after](preview/mir-203-outline-5-1.png) · [outline 9.5 s before](preview/mir-203-outline-9.5-0.png) · [outline 9.5 s after](preview/mir-203-outline-9.5-1.png) · [outline 12.8 s before](preview/mir-203-outline-12.8-0.png) · [outline 12.8 s after](preview/mir-203-outline-12.8-1.png) · [Chase at 6 s](preview/mir-203-chase-6.png) · [Chase at 19.25 s](preview/mir-203-chase-19.25.png) · [chase clay 6 1](preview/mir-203-chase-clay-6-1.png) · [chase clay 19.25 1](preview/mir-203-chase-clay-19.25-1.png) · [Coast at 9.1 s](preview/mir-203-coast-9.1.png) · [coast clay 9.1 1](preview/mir-203-coast-clay-9.1-1.png)

At 12.8 s, 32,222 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The three range checks cover both slopes, finite colours and vertices, and at least 100 m lateral distance to the new mesh. The same geometry is used at every preset.

Rally cold repeat in a fresh browser returned exactly. Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return: 13 s changed 2 channels, peak 1, first byte 1622946, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 14 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 0.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 40, frostShelves 20.2, reflection 16.7, shadows 16.6, spray 20.1, blur 19.9, floeRelief 53.3, all 33.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.203 on this route · [High pair](preview/mir-203-from-200.png) · [20-second replay](video/mir-203-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 20.0, 16.7, 13.4, 13.4, 16.6, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 9 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 32 / 2352 | high 2352 | 2,006,528 |
| 40 | 13.4 | 36 / 2244 | high 2244 | 2,006,528 |
| 60 | 16.6 | 86 / 2027 | high 1247, medium 780 | 2,006,528 |
| 80 | 16.6 | 72 / 2035 | high 1072, medium 963 | 2,006,528 |
| 100 | 16.6 | 74 / 2040 | medium 897, high 1143 | 2,006,528 |
| 120 | 13.4 | 66 / 2074 | high 57, medium 2017 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `rearRange` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check203 9a48d6a2ac91 0.203.0 12.8 rearRange`.

![A second ridge behind the pass at 12.8 s, 0.202.0 left and 0.203.0 right](preview/mir-203.png)

</details>

<a id="v204"></a>

## 0.204.0 · Stone beds that end at a fault

[![Original and fully enhanced chase](preview/mir-204-before-after.png)](video/mir-204-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-204-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-204.mp4?raw=1)** · 0.203.0 → 0.204.0 · Still at 7.7 s.

Turned mineral breaks with the rock plane on both routes. Short seams end at the displaced joint and fade before they become thinner than a pixel. Vary the fold and fade exposed beds across the scan to avoid regular rows on the sunlit bank. Look at the large left face near 7.7 s and the return above the water. Rotate the sun to distinguish mineral colour from normal response.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.203.0 | 19.9 | 26.8 | 807 / 993 | 2,786,247 | 269 | 100.0% |
| 0.204.0 | 20.0 | 26.7 | 825 / 956 | 2,786,247 | 269 | 100.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.203.0 | 1 | 16.6 | 23.3 | 579 / 1184 | 100.0% |
| 0.203.0 | 2 | 19.9 | 26.8 | 807 / 993 | 100.0% |
| 0.203.0 | 3 | 19.9 | 30.0 | 802 / 985 | 100.0% |
| 0.204.0 | 1 | 16.7 | 26.6 | 761 / 1069 | 100.0% |
| 0.204.0 | 2 | 20.0 | 29.9 | 842 / 959 | 100.0% |
| 0.204.0 | 3 | 20.0 | 26.7 | 825 / 956 | 100.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.5 ms (359 frames) · Medium 20.0 ms (305 frames) · High 26.7 ms (188 frames) · Ultra 30.0 ms (175 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.8 ms with 155 late intervals in 1636. Tier counts {'high': 23, 'medium': 1020, 'low': 593}.

[7.35 s](preview/mir-204-at-7.35.png) · [7.95 s](preview/mir-204-at-7.95.png) · [14.25 s](preview/mir-204-at-14.25.png) · [rotated sun](preview/mir-204-crosslight.png) · [lit](preview/mir-204-lit-7.7.png) · [albedo](preview/mir-204-albedo-7.7.png) · [normal](preview/mir-204-normal-7.7.png) · [roughness](preview/mir-204-roughness-7.7.png) · [clay 7.7 s before](preview/mir-204-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-204-clay-7.7-1.png) · [Coast at 0.6 s](preview/mir-204-coast-0.6.png) · [Coast at 0.86 s](preview/mir-204-coast-0.86.png) · [coast clay 0.6 1](preview/mir-204-coast-clay-0.6-1.png) · [coast roughness 0.6](preview/mir-204-coast-roughness-0.6.png) · [coast normal 0.6](preview/mir-204-coast-normal-0.6.png)

At 7.7 s, 105,864 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 82 registered owners. Counts do not measure total GPU memory.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 6,497 input colour channels (peak 0.0012207) and 284 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.7, crownBudget 13.4, forest 13.4, river 10.1, light 13.5, motion 16.7, film 16.7, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.204 on this route · [High pair](preview/mir-204-from-200.png) · [20-second replay](video/mir-204-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 13.4, 16.6, 16.6, 16.7, 13.4, 16.6 ms. Machine load can differ between passes.

Across both Auto passes 8 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The first pass produced a regular grid on the opposite bank. The published pass varies fault spacing, interrupts bed length with the surface scan and attenuates crossing seams. Review 7.7 and 7.95 s together. Measurements below use the revised material.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 29 / 1977 | high 15, medium 1962 | 74,222,572 |
| 40 | 13.4 | 26 / 1844 | medium 1844 | 74,225,688 |
| 60 | 16.6 | 63 / 1696 | medium 1696 | 74,225,688 |
| 80 | 16.7 | 93 / 1625 | medium 1625 | 74,225,688 |
| 100 | 16.7 | 104 / 1611 | medium 1611 | 74,225,688 |
| 120 | 16.7 | 40 / 754 | medium 334, low 420 | 74,265,816 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `faultFaces` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check204 652e7bcc7fc9 0.204.0 7.7 faultFaces`.

![Stone beds that end at a fault at 7.7 s, 0.203.0 left and 0.204.0 right](preview/mir-204.png)

</details>

<a id="v205"></a>

## 0.205.0 · Stone and silt at the waterline

[![Original and fully enhanced coast](preview/mir-205-before-after.png)](video/mir-205-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-205-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-205.mp4?raw=1)** · 0.204.0 → 0.205.0 · Still at 0.6 s.

Linked damp colour, roughness and surface relief to a single irregular wetting height. Sheltered ledges retain a lighter sediment fringe. Follow the boundary across the near inlet wall. Compare the shelf and vertical face under the same light, then turn off water reflections.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.204.0 | 9.9 | 13.4 | 54 / 2209 | 2,917,104 | 378 | 76.7% |
| 0.205.0 | 9.9 | 16.5 | 68 / 2165 | 2,917,104 | 378 | 86.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 0.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.204.0 | 1 | 6.8 | 13.3 | 19 / 2351 | 84.9% |
| 0.204.0 | 2 | 9.9 | 13.4 | 54 / 2209 | 76.7% |
| 0.204.0 | 3 | 9.9 | 13.5 | 67 / 2182 | 79.5% |
| 0.205.0 | 1 | 9.9 | 16.5 | 68 / 2165 | 86.9% |
| 0.205.0 | 2 | 10.0 | 13.4 | 30 / 2074 | 83.5% |
| 0.205.0 | 3 | 10.0 | 16.7 | 110 / 1889 | 85.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (898 frames) · Medium 10.1 ms (558 frames) · High 13.4 ms (424 frames) · Ultra 16.6 ms (389 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 26 late intervals in 2277. Tier counts {'high': 2277}.

[0.86 s](preview/mir-205-at-0.86.png) · [1.5 s](preview/mir-205-at-1.5.png) · [5.8 s](preview/mir-205-at-5.8.png) · [rotated sun](preview/mir-205-crosslight.png) · [lit](preview/mir-205-lit-0.6.png) · [albedo](preview/mir-205-albedo-0.6.png) · [normal](preview/mir-205-normal-0.6.png) · [roughness](preview/mir-205-roughness-0.6.png) · [no reflection at 0.6 s](preview/mir-205-without-reflections-0.6.png) · [no reflection at 0.86 s](preview/mir-205-without-reflections-0.86.png) · [no reflection at 1.5 s](preview/mir-205-without-reflections-1.5.png) · [Chase at 7.95 s](preview/mir-205-chase-7.95.png) · [Chase at 16.7 s](preview/mir-205-chase-16.7.png) · [chase without river 7.95](preview/mir-205-chase-without-river-7.95.png) · [chase without river 16.7](preview/mir-205-chase-without-river-16.7.png)

At 0.6 s, 3,455 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 28 registered owners. Counts do not measure total GPU memory.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 75 input colour channels (peak 0.000976562) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.7, skyBlocks 10.1, reflections 10, portLight 13.3, screenTrees 13.4, gableYards 13.4, streetLinks 10, baySections 13.4, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.205 on this route · [High pair](preview/mir-205-from-200.png) · [20-second replay](video/mir-205-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 13.4, 13.4, 13.4, 13.4, 16.5, 16.6 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 28 / 2252 | high 2252 | 19,104,836 |
| 40 | 13.3 | 29 / 2556 | high 2556 | 19,104,836 |
| 60 | 13.4 | 36 / 2297 | high 2297 | 19,104,836 |
| 80 | 13.4 | 57 / 1830 | high 1828, medium 2 | 19,104,836 |
| 100 | 13.4 | 14 / 807 | medium 478, high 329 | 19,104,836 |
| 120 | 13.4 | 45 / 2201 | high 2201 | 19,104,836 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `splashBand` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check205 3fe7a22cb06b 0.205.0 0.6 splashBand`.

![Stone and silt at the waterline at 0.6 s, 0.204.0 left and 0.205.0 right](preview/mir-205.png)

</details>

<a id="v206"></a>

## 0.206.0 · Dark nozzle collars and weathered paint

[![Original and fully enhanced chase](preview/mir-206-before-after.png)](video/mir-206-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-206-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-206.mp4?raw=1)** · 0.205.0 → 0.206.0 · Still at 2.6 s.

Separated the hot core from the darker segmented collar. Panel wear changes the paint response, while the car picks up salt near its wheel arches. Check the engine rims at 2.6 and 14.25 s. Follow panel joins through a bank and compare the winter rocker panels below the rear lights.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.205.0 | 13.3 | 16.9 | 317 / 1472 | 3,742,045 | 264 | 83.1% |
| 0.206.0 | 13.3 | 20.0 | 345 / 1438 | 3,742,045 | 264 | 85.3% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 2.6 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.205.0 | 1 | 6.7 | 13.4 | 13 / 2324 | 59.2% |
| 0.205.0 | 2 | 13.3 | 16.9 | 317 / 1472 | 83.1% |
| 0.205.0 | 3 | 13.3 | 19.9 | 325 / 1470 | 80.0% |
| 0.206.0 | 1 | 10.0 | 16.7 | 138 / 1832 | 67.8% |
| 0.206.0 | 2 | 13.3 | 20.0 | 345 / 1438 | 85.3% |
| 0.206.0 | 3 | 16.6 | 20.1 | 593 / 1232 | 88.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.2 ms (444 frames) · Medium 16.7 ms (338 frames) · High 23.3 ms (221 frames) · Ultra 20.1 ms (238 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 141 late intervals in 1858. Tier counts {'medium': 1618, 'high': 240}.

[7.7 s](preview/mir-206-at-7.7.png) · [14.25 s](preview/mir-206-at-14.25.png) · [16.7 s](preview/mir-206-at-16.7.png) · [without film at 2.6 s](preview/mir-206-without-film-2.6.png) · [without film at 14.25 s](preview/mir-206-without-film-14.25.png) · [Coast at 3.9 s](preview/mir-206-coast-3.9.png) · [Coast at 5.8 s](preview/mir-206-coast-5.8.png) · [Rally at 8.1 s](preview/mir-206-rally-8.1.png) · [Rally at 12.8 s](preview/mir-206-rally-12.8.png)

At 2.6 s, 10,998 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 82 registered owners. Counts do not measure total GPU memory.

Verified 12,630 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000169 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 42,322 input colour channels (peak 0.0065918) and 2,458 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 13.3, forest 13.3, river 10.1, light 13.4, motion 13.4, film 13.4, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.206 on this route · [High pair](preview/mir-206-from-200.png) · [20-second replay](video/mir-206-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.7, 16.7, 20.0, 16.8, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 1 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The coastal wear tile remained shared across 36 round trips. The allocation probe found no live wear tiles after shutdown.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 188 / 1660 | high 1240, medium 420 | 74,226,980 |
| 40 | 16.7 | 169 / 1775 | high 495, medium 1280 | 74,231,844 |
| 60 | 16.7 | 128 / 1859 | medium 1619, high 240 | 74,231,844 |
| 80 | 16.9 | 174 / 1776 | medium 1536, high 240 | 74,231,844 |
| 100 | 13.4 | 42 / 1447 | medium 1445, low 2 | 74,231,844 |
| 120 | 16.7 | 90 / 1569 | low 418, medium 911, high 240 | 74,231,844 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `wearZones` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check206 78785d87e7b6 0.206.0 2.6 wearZones`.

![Dark nozzle collars and weathered paint at 2.6 s, 0.205.0 left and 0.206.0 right](preview/mir-206.png)

</details>

<a id="v207"></a>

## 0.207.0 · Wooded benches and open chutes

[![Original and fully enhanced chase](preview/mir-207-before-after.png)](video/mir-207-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-207-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-207.mp4?raw=1)** · 0.206.0 → 0.207.0 · Still at 9.8 s.

Grouped dark adult stands on the sheltered side and shorter crowns along broken edges. The paired gullies and steepest terrain remain bare. Trace the break between stand and chute at 7.95 and 9.8 s. Compare the canopy alone against the terrain at two distances.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.206.0 | 13.3 | 20.0 | 353 / 1462 | 3,039,572 | 270 | 83.5% |
| 0.207.0 | 13.3 | 16.7 | 212 / 1562 | 3,179,657 | 272 | 80.3% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.206.0 | 1 | 10.1 | 16.6 | 86 / 1724 | 79.2% |
| 0.206.0 | 2 | 13.3 | 20.0 | 353 / 1462 | 83.5% |
| 0.206.0 | 3 | 13.3 | 20.0 | 343 / 1513 | 81.5% |
| 0.207.0 | 1 | 13.3 | 16.7 | 168 / 1587 | 83.0% |
| 0.207.0 | 2 | 13.3 | 16.7 | 212 / 1562 | 80.3% |
| 0.207.0 | 3 | 13.4 | 19.9 | 353 / 1411 | 84.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (531 frames) · Medium 13.3 ms (416 frames) · High 20.1 ms (258 frames) · Ultra 20.1 ms (237 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 113 late intervals in 2040. Tier counts {'high': 840, 'medium': 1200}.

[2.6 s](preview/mir-207-at-2.6.png) · [7.95 s](preview/mir-207-at-7.95.png) · [16.7 s](preview/mir-207-at-16.7.png) · [grove 2.6 s before](preview/mir-207-grove-2.6-0.png) · [grove 2.6 s after](preview/mir-207-grove-2.6-1.png) · [grove 7.95 s before](preview/mir-207-grove-7.95-0.png) · [grove 7.95 s after](preview/mir-207-grove-7.95-1.png) · [grove 9.8 s before](preview/mir-207-grove-9.8-0.png) · [grove 9.8 s after](preview/mir-207-grove-9.8-1.png) · [grove 16.7 s before](preview/mir-207-grove-16.7-0.png) · [grove 16.7 s after](preview/mir-207-grove-16.7-1.png)

At 9.8 s, 29,489 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase cold repeat in a fresh browser recorded 13 s changed 1483 channels, peak 1, first byte 37510, PNG equality false. Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 83 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 2.6 s | 3744 / 20093 / 4544 | 5212 / 27589 / 2634 |
| 6 s | 332 / 15239 / 5897 | 173 / 23219 / 7261 |
| 7.95 s | 0 / 7080 / 2612 | 0 / 14935 / 2459 |
| 9.8 s | 0 / 4191 / 5461 | 75 / 14701 / 5723 |
| 16.7 s | 4093 / 14352 / 3050 | 5203 / 19604 / 3065 |

After preset and layer cycling, cold return: 13 s changed 1231 channels, peak 1, first byte 37510, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, crownBudget 10, forest 10, river 6.7, light 13.4, motion 16.5, film 16.4, all 16.6. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.207 on this route · [High pair](preview/mir-207-from-200.png) · [20-second replay](video/mir-207-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.6, 16.6, 16.5, 16.7, 13.4, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 10 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The first export skipped the isolated canopy. A second capture with the diagnostic switch corrected matched all four paired stills and the projected tree measurements exactly. Root checks sampled 15,521 placements on the revised banks.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.4 | 44 / 2120 | high 2120 | 75,572,712 |
| 40 | 16.5 | 58 / 1997 | high 1997 | 75,572,712 |
| 60 | 13.4 | 46 / 2047 | high 2047 | 75,572,712 |
| 80 | 16.6 | 78 / 1982 | high 1562, medium 420 | 75,572,712 |
| 100 | 13.4 | 26 / 2163 | high 2163 | 75,572,712 |
| 120 | 16.7 | 114 / 2089 | high 1669, medium 420 | 75,572,712 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `forestBelt` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check207 905c119a495d 0.207.0 9.8 forestBelt`.

![Wooded benches and open chutes at 9.8 s, 0.206.0 left and 0.207.0 right](preview/mir-207.png)

</details>

<a id="v208"></a>

## 0.208.0 · Snow pockets on split fir sprays

[![Original and fully enhanced rally](preview/mir-208-before-after.png)](video/mir-208-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-208-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-208.mp4?raw=1)** · 0.207.0 → 0.208.0 · Still at 8.1 s.

Cut deeper gaps between asymmetrical tips, keeping each original branch root. Upward shelves carry snow while the underside stays dark. Compare the fir on the left at 8.1 s. Follow its edges against the sky and compare the ground shadows, motion blur and bough weather separately.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.207.0 | 3.3 | 6.7 | 0 / 5196 | 2,677,583 | 321 | 42.9% |
| 0.208.0 | 3.4 | 6.7 | 0 / 4787 | 2,869,883 | 321 | 44.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.207.0 | 1 | 3.3 | 6.7 | 0 / 5196 | 42.9% |
| 0.207.0 | 2 | 3.4 | 6.7 | 0 / 4922 | 40.8% |
| 0.207.0 | 3 | 3.4 | 9.8 | 6 / 4136 | 53.2% |
| 0.208.0 | 1 | 3.3 | 6.7 | 0 / 5314 | 36.5% |
| 0.208.0 | 2 | 3.4 | 6.7 | 0 / 4787 | 44.6% |
| 0.208.0 | 3 | 3.5 | 10.0 | 1 / 3798 | 58.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1121 frames) · Medium 6.7 ms (920 frames) · High 6.8 ms (841 frames) · Ultra 10.0 ms (717 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 6.8 ms with 3 late intervals in 4365. Tier counts {'high': 4365}.

[5 s](preview/mir-208-at-5.png) · [9.5 s](preview/mir-208-at-9.5.png) · [11.24 s](preview/mir-208-at-11.24.png) · [12.8 s](preview/mir-208-at-12.8.png) · [without shadows at 5 s](preview/mir-208-without-shadows-5.png) · [without shadows at 8.1 s](preview/mir-208-without-shadows-8.1.png) · [without shadows at 11.24 s](preview/mir-208-without-shadows-11.24.png) · [without blur at 5 s](preview/mir-208-without-blur-5.png) · [without blur at 8.1 s](preview/mir-208-without-blur-8.1.png) · [without blur at 11.24 s](preview/mir-208-without-blur-11.24.png) · [without boughs at 5 s](preview/mir-208-without-boughs-5.png) · [without boughs at 8.1 s](preview/mir-208-without-boughs-8.1.png) · [without boughs at 11.24 s](preview/mir-208-without-boughs-11.24.png)

At 8.1 s, 135,917 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 12 input colour channels (peak 0.000488281) and 2 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 0 and for a restored switch was 0.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, frostShelves 6.8, reflection 6.7, shadows 6.7, spray 6.8, blur 10, floeRelief 6.7, all 6.8. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.208 on this route · [High pair](preview/mir-208-from-200.png) · [20-second replay](video/mir-208-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 9.9, 10.0, 9.9, 9.9, 10.0, 9.9 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 1 / 3678 | high 3678 | 2,006,528 |
| 40 | 6.8 | 1 / 4089 | high 4089 | 2,006,528 |
| 60 | 6.7 | 0 / 4505 | high 4505 | 2,006,528 |
| 80 | 6.7 | 0 / 4422 | high 4422 | 2,006,528 |
| 100 | 6.7 | 1 / 4405 | high 4405 | 2,006,528 |
| 120 | 10.0 | 10 / 3247 | high 3247 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `openFir` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check208 276a4b7bc2fa 0.208.0 8.1 openFir`.

![Snow pockets on split fir sprays at 8.1 s, 0.207.0 left and 0.208.0 right](preview/mir-208.png)

</details>

<a id="v209"></a>

## 0.209.0 · Sheltered groves and seasonal quay trees

[![Original and fully enhanced coast](preview/mir-209-before-after.png)](video/mir-209-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-209-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-209.mp4?raw=1)** · 0.208.0 → 0.209.0 · Still at 1.5 s.

Darker stands gather behind the headland. Drier crowns turn amber, and the quay uses broad irregular trees on the original planting beds. The glass samples the same gaps, tree heights and warm colours as the planted quay. Follow the gap above the inlet rocks from 0.86 to 1.5 s. Compare the streets at 3.9 and 5.8 s with the same trees in reflection.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.208.0 | 6.5 | 9.9 | 1 / 3787 | 2,404,740 | 369 | 38.2% |
| 0.209.0 | 3.6 | 6.9 | 0 / 3871 | 2,394,476 | 374 | 41.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 250 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.208.0 | 1 | 3.4 | 6.7 | 0 / 4381 | 35.3% |
| 0.208.0 | 2 | 6.5 | 9.9 | 1 / 3787 | 38.2% |
| 0.208.0 | 3 | 6.6 | 10.1 | 15 / 3238 | 49.1% |
| 0.209.0 | 1 | 3.4 | 6.8 | 0 / 4050 | 39.3% |
| 0.209.0 | 2 | 3.6 | 6.9 | 0 / 3871 | 41.6% |
| 0.209.0 | 3 | 6.6 | 9.9 | 0 / 3653 | 39.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1143 frames) · Medium 6.8 ms (852 frames) · High 10.0 ms (673 frames) · Ultra 10.1 ms (593 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 0 late intervals in 3645. Tier counts {'high': 3645}.

[0.86 s](preview/mir-209-at-0.86.png) · [3.9 s](preview/mir-209-at-3.9.png) · [5.8 s](preview/mir-209-at-5.8.png) · [9.1 s](preview/mir-209-at-9.1.png) · [grove 0.86 s before](preview/mir-209-grove-0.86-0.png) · [grove 0.86 s after](preview/mir-209-grove-0.86-1.png) · [grove 1.5 s before](preview/mir-209-grove-1.5-0.png) · [grove 1.5 s after](preview/mir-209-grove-1.5-1.png) · [grove 3.9 s before](preview/mir-209-grove-3.9-0.png) · [grove 3.9 s after](preview/mir-209-grove-3.9-1.png)

At 1.5 s, 39,059 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The inlet sweep includes the wind allowance and the full aircraft envelope. The quay check uses the same 29 access routes.

Coast cold repeat in a fresh browser recorded 13 s changed 122 channels, peak 1, first byte 58064, PNG equality false. Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 0.6 s | 0 / 25743 / 1737 | 0 / 22559 / 2050 |
| 1.5 s | 0 / 14305 / 0 | 0 / 7551 / 0 |
| 2.55 s | 0 / 0 / 0 | 0 / 0 / 0 |
| 3.9 s | 0 / 0 / 0 | 0 / 0 / 0 |

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 120 channels, peak 1, first byte 58064, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 4 input colour channels (peak 0.000244141) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, skyBlocks 10, reflections 6.7, portLight 6.7, screenTrees 6.8, gableYards 6.7, streetLinks 10, baySections 9.9, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.209 on this route · [High pair](preview/mir-209-from-200.png) · [20-second replay](video/mir-209-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 13.3, 13.3, 13.2, 13.3, 10.1, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The first diagnostic saw only inlet trees at 3.9 s, which left the quay blank. The revised isolated pass includes the surveyed street beds on both builds. The distance table counts the inlet alone. A separate test checks every active planting slot against the seasonal reflection atlas.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 3 / 2642 | high 2642 | 19,445,620 |
| 40 | 10.1 | 3 / 2563 | high 2563 | 19,445,620 |
| 60 | 13.3 | 22 / 2604 | high 2604 | 19,445,620 |
| 80 | 13.4 | 31 / 2543 | high 2543 | 19,445,620 |
| 100 | 13.3 | 25 / 2687 | high 2687 | 19,445,620 |
| 120 | 16.6 | 78 / 2231 | high 2231 | 19,445,620 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shoreSeason` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check209 d2a8a416d0db 0.209.0 1.5 shoreSeason`.

![Sheltered groves and seasonal quay trees at 1.5 s, 0.208.0 left and 0.209.0 right](preview/mir-209.png)

</details>

<a id="v210"></a>

## 0.210.0 · The port skyline by district

[![Original and fully enhanced coast](preview/mir-210-before-after.png)](video/mir-210-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-210-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-210.mp4?raw=1)** · 0.209.0 → 0.210.0 · Still at 5.8 s.

Gave the working port long roof monitors, the business core offset crowns and the marina open pergolas. The matching profile follows these silhouettes into the water. Compare the three neighbourhoods without glazing. Look through the open terraces at 9.1 s and check the taller roofline and its reflection at 5.8 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.209.0 | 6.6 | 10.0 | 0 / 3366 | 1,376,170 | 300 | 48.0% |
| 0.210.0 | 6.6 | 9.9 | 0 / 3754 | 1,418,842 | 306 | 44.4% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 68 changed channels (peak 59), 3 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.209.0 | 1 | 3.4 | 6.8 | 0 / 4052 | 47.0% |
| 0.209.0 | 2 | 6.6 | 10.0 | 0 / 3366 | 48.0% |
| 0.209.0 | 3 | 6.7 | 13.4 | 24 / 2484 | 66.6% |
| 0.210.0 | 1 | 3.4 | 6.7 | 0 / 4280 | 33.3% |
| 0.210.0 | 2 | 6.6 | 9.9 | 0 / 3754 | 44.4% |
| 0.210.0 | 3 | 6.6 | 13.3 | 19 / 3055 | 57.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1098 frames) · Medium 10.0 ms (804 frames) · High 10.1 ms (682 frames) · Ultra 10.1 ms (637 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.2 ms with 19 late intervals in 3206. Tier counts {'high': 3206}.

[2.55 s](preview/mir-210-at-2.55.png) · [3.9 s](preview/mir-210-at-3.9.png) · [6.5 s](preview/mir-210-at-6.5.png) · [9.1 s](preview/mir-210-at-9.1.png) · [clay 2.55 s before](preview/mir-210-clay-2.55-0.png) · [clay 2.55 s after](preview/mir-210-clay-2.55-1.png) · [clay 3.9 s before](preview/mir-210-clay-3.9-0.png) · [clay 3.9 s after](preview/mir-210-clay-3.9-1.png) · [clay 5.8 s before](preview/mir-210-clay-5.8-0.png) · [clay 5.8 s after](preview/mir-210-clay-5.8-1.png) · [clay 9.1 s before](preview/mir-210-clay-9.1-0.png) · [clay 9.1 s after](preview/mir-210-clay-9.1-1.png) · [outline 2.55 s before](preview/mir-210-outline-2.55-0.png) · [outline 2.55 s after](preview/mir-210-outline-2.55-1.png) · [outline 3.9 s before](preview/mir-210-outline-3.9-0.png) · [outline 3.9 s after](preview/mir-210-outline-3.9-1.png) · [outline 5.8 s before](preview/mir-210-outline-5.8-0.png) · [outline 5.8 s after](preview/mir-210-outline-5.8-1.png) · [outline 9.1 s before](preview/mir-210-outline-9.1-0.png) · [outline 9.1 s after](preview/mir-210-outline-9.1-1.png)

At 5.8 s, 15,155 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast cold repeat in a fresh browser recorded 13 s changed 123 channels, peak 1, first byte 58064, PNG equality false. Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 123 channels, peak 1, first byte 58064, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 4 input colour channels (peak 0.000244141) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 9.9, skyBlocks 6.8, reflections 6.7, portLight 6.7, screenTrees 6.8, gableYards 6.8, streetLinks 6.8, baySections 6.8, all 6.8. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.210 on this route · [High pair](preview/mir-210-from-200.png) · [20-second replay](video/mir-210-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.0, 10.0, 10.0, 13.3, 10.0 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 8 / 2704 | high 2704 | 19,529,676 |
| 40 | 10.1 | 9 / 3168 | high 3168 | 19,529,676 |
| 60 | 10.2 | 15 / 3092 | high 3092 | 19,529,676 |
| 80 | 13.3 | 14 / 2725 | high 2725 | 19,529,676 |
| 100 | 13.3 | 26 / 2879 | high 2879 | 19,529,676 |
| 120 | 13.3 | 15 / 2689 | high 2689 | 19,529,676 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `portCrests` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check210 cf53bf2c212a 0.210.0 5.8 portCrests`.

![The port skyline by district at 5.8 s, 0.209.0 left and 0.210.0 right](preview/mir-210.png)

</details>

<a id="v211"></a>

## 0.211.0 · Window returns around the corner

[![Original and fully enhanced coast](preview/mir-211-before-after.png)](video/mir-211-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-211-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-211.mp4?raw=1)** · 0.210.0 → 0.211.0 · Still at 5.8 s.

Wrapped the corners of near bays with physical returns. Brick, aluminium and terrace openings use different widths. Room lighting groups by floor and neighbouring bays. Roof volumes receive filtered metal screens and inset service glazing. Track a corner from 3.9 through 6.5 s. Inspect walls, rooms and glints separately. The room remains on the same side of the frame as the sky slides across the pane.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.210.0 | 6.7 | 13.3 | 12 / 2813 | 1,418,842 | 306 | 61.2% |
| 0.211.0 | 6.7 | 10.2 | 6 / 2918 | 1,430,146 | 309 | 57.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (3 channels, peak 1), 13 (3 channels, peak 1), 16.7 (3 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.210.0 | 1 | 3.4 | 6.8 | 0 / 4166 | 35.8% |
| 0.210.0 | 2 | 6.7 | 13.3 | 12 / 2813 | 61.2% |
| 0.210.0 | 3 | 9.9 | 13.4 | 27 / 2157 | 76.2% |
| 0.211.0 | 1 | 6.6 | 10.0 | 1 / 3201 | 56.5% |
| 0.211.0 | 2 | 6.7 | 10.2 | 6 / 2918 | 57.6% |
| 0.211.0 | 3 | 6.8 | 16.6 | 79 / 2318 | 73.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (938 frames) · Medium 13.3 ms (534 frames) · High 13.5 ms (442 frames) · Ultra 13.4 ms (444 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 61 late intervals in 2587. Tier counts {'high': 2167, 'medium': 420}.

[2.55 s](preview/mir-211-at-2.55.png) · [3.9 s](preview/mir-211-at-3.9.png) · [6.5 s](preview/mir-211-at-6.5.png) · [9.1 s](preview/mir-211-at-9.1.png) · [albedo 3.9 s](preview/mir-211-albedo-3.9.png) · [albedo 5.8 s](preview/mir-211-albedo-5.8.png) · [albedo 6.5 s](preview/mir-211-albedo-6.5.png) · [rooms 3.9 s](preview/mir-211-rooms-3.9.png) · [rooms 5.8 s](preview/mir-211-rooms-5.8.png) · [rooms 6.5 s](preview/mir-211-rooms-6.5.png) · [glints 3.9 s](preview/mir-211-glints-3.9.png) · [glints 5.8 s](preview/mir-211-glints-5.8.png) · [glints 6.5 s](preview/mir-211-glints-6.5.png) · [roughness 3.9 s](preview/mir-211-roughness-3.9.png) · [roughness 5.8 s](preview/mir-211-roughness-5.8.png) · [roughness 6.5 s](preview/mir-211-roughness-6.5.png)

At 5.8 s, 62,602 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory.

Checked 348 frontage transitions across 167 distinct 12 m boundaries in both directions. The largest difference was 113 pixels over one RGB level and the largest channel change was 112.

Rotating the reflected direction alone at 6.5 s left the isolated room image identical and changed the reflected sky. During the moving pass 32 of 34 samples changed with local reflections.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.7, skyBlocks 16.6, reflections 10, portLight 10.1, screenTrees 13.3, gableYards 10.1, streetLinks 10.1, baySections 10.1, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.211 on this route · [High pair](preview/mir-211-from-200.png) · [20-second replay](video/mir-211-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.1, 13.2, 13.3, 13.3, 13.4, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.1 | 19 / 2827 | high 2827 | 19,588,044 |
| 40 | 13.3 | 6 / 2757 | high 2757 | 19,588,044 |
| 60 | 13.3 | 23 / 2816 | high 2816 | 19,588,044 |
| 80 | 13.3 | 28 / 2806 | high 2806 | 19,588,044 |
| 100 | 13.4 | 22 / 2455 | high 2455 | 19,588,044 |
| 120 | 13.3 | 15 / 2862 | high 2862 | 19,588,044 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `cornerBays` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check211 276746530dd8 0.211.0 5.8 cornerBays`.

![Window returns around the corner at 5.8 s, 0.210.0 left and 0.211.0 right](preview/mir-211.png)

</details>

<a id="v212"></a>

## 0.212.0 · Canopies, service bays and drain runs

[![Original and fully enhanced coast](preview/mir-212-before-after.png)](video/mir-212-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-212-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-212.mp4?raw=1)** · 0.211.0 → 0.212.0 · Still at 9.1 s.

Joined shade canopies and weathered apron paving to the 29 entry axes. The roof plant follows the available shoulder of the occupied slab. Follow the canopy through to the drain on the quay. Pick a warehouse roof and compare its vents with the taller office equipment.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.211.0 | 6.7 | 13.3 | 15 / 2665 | 1,361,270 | 298 | 67.2% |
| 0.212.0 | 6.7 | 13.3 | 23 / 2581 | 1,403,858 | 313 | 63.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 74 changed channels (peak 1), 13 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.211.0 | 1 | 6.6 | 10.0 | 1 / 3558 | 51.4% |
| 0.211.0 | 2 | 6.7 | 13.3 | 15 / 2665 | 67.2% |
| 0.211.0 | 3 | 6.7 | 13.4 | 19 / 2565 | 68.0% |
| 0.212.0 | 1 | 6.6 | 13.3 | 40 / 2975 | 60.9% |
| 0.212.0 | 2 | 6.7 | 13.4 | 40 / 2394 | 70.2% |
| 0.212.0 | 3 | 6.7 | 13.3 | 23 / 2581 | 63.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1128 frames) · Medium 10.0 ms (620 frames) · High 13.3 ms (525 frames) · Ultra 13.3 ms (517 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 38 late intervals in 2635. Tier counts {'high': 2635}.

[2.55 s](preview/mir-212-at-2.55.png) · [5.8 s](preview/mir-212-at-5.8.png) · [7.7 s](preview/mir-212-at-7.7.png) · [11.5 s](preview/mir-212-at-11.5.png) · [paving 2.55 s before](preview/mir-212-paving-2.55-0.png) · [paving 2.55 s after](preview/mir-212-paving-2.55-1.png) · [paving 7.7 s before](preview/mir-212-paving-7.7-0.png) · [paving 7.7 s after](preview/mir-212-paving-7.7-1.png) · [paving 9.1 s before](preview/mir-212-paving-9.1-0.png) · [paving 9.1 s after](preview/mir-212-paving-9.1-1.png) · [paving 11.5 s before](preview/mir-212-paving-11.5-0.png) · [paving 11.5 s after](preview/mir-212-paving-11.5-1.png)

At 9.1 s, 3,703 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory.

Checked 14 frontage transitions across 7 distinct 12 m boundaries in both directions. The largest difference was 3 pixels over one RGB level and the largest channel change was 73.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, skyBlocks 10, reflections 6.7, portLight 6.7, screenTrees 10, gableYards 10, streetLinks 6.8, baySections 10.1, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.212 on this route · [High pair](preview/mir-212-from-200.png) · [20-second replay](video/mir-212-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.1, 10.0, 10.0, 10.0, 10.0, 10.0 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The legacy promenade has 28 accesses. The active reshaped district has 29. The first test fed the old plot extents to the new layout. Both paths now have independent checks. All 29 canopies meet their own door axis and every post and drain clears the approach. The paving isolations include the additional service geometry.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 8 / 3237 | high 3237 | 19,741,688 |
| 40 | 10.0 | 1 / 3318 | high 3318 | 19,741,688 |
| 60 | 10.2 | 10 / 3049 | high 3049 | 19,741,688 |
| 80 | 13.4 | 29 / 2255 | high 2255 | 19,741,688 |
| 100 | 13.3 | 13 / 2611 | high 2611 | 19,741,688 |
| 120 | 10.0 | 0 / 3160 | high 3160 | 19,741,688 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `portWork` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check212 4f47eba63197 0.212.0 9.1 portWork`.

![Canopies, service bays and drain runs at 9.1 s, 0.211.0 left and 0.212.0 right](preview/mir-212.png)

</details>

<a id="v213"></a>

## 0.213.0 · Long swell, crossing ripples and eddies

[![Original and fully enhanced coast](preview/mir-213-before-after.png)](video/mir-213-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-213-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-213.mp4?raw=1)** · 0.212.0 → 0.213.0 · Still at 17 s.

Separated broad rollers from the short waves that break up highlights away from the sun path. River chop turns with the local channel. Compare long bright rows at 17 s, the sheltered side of the bridge at 6.5 s and the river margin at 7.95 s. Check the reflection separately.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.212.0 | 6.7 | 13.3 | 26 / 2822 | 564,554 | 120 | 60.8% |
| 0.213.0 | 6.7 | 10.1 | 22 / 2999 | 564,554 | 120 | 60.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 17 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.212.0 | 1 | 6.5 | 10.1 | 32 / 3531 | 57.0% |
| 0.212.0 | 2 | 6.7 | 13.3 | 26 / 2822 | 60.8% |
| 0.212.0 | 3 | 6.7 | 13.4 | 32 / 2620 | 63.9% |
| 0.213.0 | 1 | 6.6 | 9.9 | 0 / 3754 | 40.8% |
| 0.213.0 | 2 | 6.7 | 10.1 | 22 / 2999 | 60.6% |
| 0.213.0 | 3 | 6.7 | 13.3 | 23 / 2722 | 58.8% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.5 ms (1162 frames) · Medium 9.9 ms (733 frames) · High 10.1 ms (533 frames) · Ultra 13.4 ms (483 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 32 late intervals in 2515. Tier counts {'high': 2515}.

[0.86 s](preview/mir-213-at-0.86.png) · [5.8 s](preview/mir-213-at-5.8.png) · [6.5 s](preview/mir-213-at-6.5.png) · [11.5 s](preview/mir-213-at-11.5.png) · [without reflections at 6.5 s](preview/mir-213-without-reflections-6.5.png) · [without reflections at 17 s](preview/mir-213-without-reflections-17.png) · [Chase at 7.95 s](preview/mir-213-chase-7.95.png) · [Chase at 16.7 s](preview/mir-213-chase-16.7.png) · [chase without river 7.95](preview/mir-213-chase-without-river-7.95.png)

At 17 s, 232,747 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast cold repeat in a fresh browser returned exactly. Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 30 channels, peak 1, first byte 3105549, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 9.9, skyBlocks 6.8, reflections 6.7, portLight 6.8, screenTrees 6.7, gableYards 9.9, streetLinks 6.8, baySections 6.8, all 13.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.213 on this route · [High pair](preview/mir-213-from-200.png) · [20-second replay](video/mir-213-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.0, 10.0, 10.1, 10.1, 10.1 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Open water in the encoded High replay, 24 frames from 16.5 s. In the 640 × 360 image below each header, the left sample starts at (36, 193) and spans 96 × 56. The right starts at (526, 192) and spans 92 × 52. Mean absolute differences between adjacent row averages on a 0 to 255 scale went from 1.54 to 1.43 on the left and 1.43 to 1.63 on the right. Mean frame changes per pixel went from 6.27 to 7.79 and 5.75 to 6.79 respectively. Mean sunlight at (360, 110) over 71 × 42 pixels went from 216.91 to 210.47. These measurements include compression, camera motion and wave phase. They describe the film and cannot establish temporal aliasing on their own.

In the same two regions, take vertical differences of row averages, apply a Hann window and sum Fourier power across the 24 frames. Among frequencies of at least three cycles per patch, the strongest frequency contributed 26.5% to 23.7% on the left and 33.0% to 30.0% on the right. The right patch still has strong ripples and a higher adjacent-row difference. The reduction concerns concentration at one frequency, not overall contrast.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 13 / 2500 | high 2500 | 19,741,688 |
| 40 | 13.3 | 22 / 2687 | high 2687 | 19,741,688 |
| 60 | 10.0 | 2 / 3113 | high 3113 | 19,741,688 |
| 80 | 13.3 | 14 / 2735 | high 2735 | 19,741,688 |
| 100 | 13.3 | 9 / 2629 | high 2629 | 19,741,688 |
| 120 | 10.1 | 56 / 2593 | high 2591, medium 2 | 19,741,688 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `crossSwell` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check213 bedc96df8af7 0.213.0 17 crossSwell`.

![Long swell, crossing ripples and eddies at 17 s, 0.212.0 left and 0.213.0 right](preview/mir-213.png)

</details>

<a id="v214"></a>

## 0.214.0 · Clear central ice and pressure ridges

[![Original and fully enhanced rally](preview/mir-214-before-after.png)](video/mir-214-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-214-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-214.mp4?raw=1)** · 0.213.0 → 0.214.0 · Still at 10.4 s.

Opened a calmer centre between rough shoulders. Compressed tyre paths retain their occlusion, loose snow catches on the edges and the car reflection loses red saturation. Follow both wheel marks from 8.1 to 12.8 s. Compare the red reflection, the dark tyre contact and the matte ridges with spray, blur and reflection isolated.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.213.0 | 6.6 | 10.1 | 16 / 3117 | 2,780,130 | 322 | 69.8% |
| 0.214.0 | 3.4 | 6.9 | 2 / 4325 | 2,780,130 | 322 | 60.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.213.0 | 1 | 3.4 | 6.7 | 0 / 5015 | 44.9% |
| 0.213.0 | 2 | 6.6 | 13.3 | 24 / 3081 | 75.7% |
| 0.213.0 | 3 | 6.6 | 10.1 | 16 / 3117 | 69.8% |
| 0.214.0 | 1 | 3.4 | 6.9 | 2 / 4325 | 60.6% |
| 0.214.0 | 2 | 3.4 | 6.7 | 0 / 4550 | 49.3% |
| 0.214.0 | 3 | 3.4 | 9.7 | 1 / 3924 | 55.1% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 9.9 ms (826 frames) · Medium 12.9 ms (584 frames) · High 13.3 ms (572 frames) · Ultra 13.3 ms (597 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10.1 ms with 7 late intervals in 3460. Tier counts {'high': 3460}.

[8.1 s](preview/mir-214-at-8.1.png) · [9.5 s](preview/mir-214-at-9.5.png) · [11.24 s](preview/mir-214-at-11.24.png) · [12.8 s](preview/mir-214-at-12.8.png) · [16.7 s](preview/mir-214-at-16.7.png) · [matte 8.1 s](preview/mir-214-matte-8.1.png) · [matte 9.5 s](preview/mir-214-matte-9.5.png) · [matte 10.4 s](preview/mir-214-matte-10.4.png) · [matte 11.24 s](preview/mir-214-matte-11.24.png) · [matte 12.8 s](preview/mir-214-matte-12.8.png) · [sharp 8.1 s](preview/mir-214-sharp-8.1.png) · [sharp 9.5 s](preview/mir-214-sharp-9.5.png) · [sharp 10.4 s](preview/mir-214-sharp-10.4.png) · [sharp 11.24 s](preview/mir-214-sharp-11.24.png) · [sharp 12.8 s](preview/mir-214-sharp-12.8.png) · [dry 8.1 s](preview/mir-214-dry-8.1.png) · [dry 9.5 s](preview/mir-214-dry-9.5.png) · [dry 10.4 s](preview/mir-214-dry-10.4.png) · [dry 11.24 s](preview/mir-214-dry-11.24.png) · [dry 12.8 s](preview/mir-214-dry-12.8.png)

At 10.4 s, 46,519 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Rally cold repeat in a fresh browser recorded 13 s changed 1 channels, peak 1, first byte 639717, PNG equality false. Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return: 13 s changed 1 channels, peak 1, first byte 639717, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 8 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, frostShelves 6.9, reflection 6.8, shadows 6.8, spray 10.1, blur 10, floeRelief 10, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.200 to 0.214 on this route · [High pair](preview/mir-214-from-200.png) · [20-second replay](video/mir-214-from-200.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 13.4, 10.0, 10.5, 10.1, 13.7, 16.9 ms. Machine load can differ between passes.

Across both Auto passes 11 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 9.9 | 2 / 3986 | high 3986 | 2,006,528 |
| 40 | 10.0 | 6 / 3298 | high 3298 | 2,006,528 |
| 60 | 10.1 | 13 / 2803 | high 2803 | 2,006,528 |
| 80 | 10.1 | 10 / 3135 | high 3135 | 2,006,528 |
| 100 | 10.0 | 7 / 3503 | high 3503 | 2,006,528 |
| 120 | 10.0 | 4 / 3818 | high 3818 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `calmIce` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check214 f450199ef46f 0.214.0 10.4 calmIce`.

![Clear central ice and pressure ridges at 10.4 s, 0.213.0 left and 0.214.0 right](preview/mir-214.png)

</details>

<a id="v215"></a>

## 0.215.0 · Projected detail across three games

[![Original and fully enhanced chase](preview/mir-215-before-after.png)](video/mir-215-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-215-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-215.mp4?raw=1)** · 0.214.0 → 0.215.0 · Still at 7.95 s.

Tuned the smallest resolved surface feature per route, reduced rock tessellation below Ultra and tested host overrides. Rebuilt the offline gallery for all three routes. Check the stepped river, the harbour corners and the ice around the wheels. Compare with both the previous release and the starting build.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.214.0 | 10.2 | 16.7 | 119 / 1714 | 2,931,346 | 260 | 75.9% |
| 0.215.0 | 10.0 | 16.6 | 88 / 1871 | 2,752,306 | 260 | 66.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.95 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.214.0 | 1 | 6.7 | 10.1 | 0 / 2570 | 51.0% |
| 0.214.0 | 2 | 10.2 | 16.7 | 119 / 1714 | 75.9% |
| 0.214.0 | 3 | 16.5 | 20.0 | 421 / 1361 | 89.1% |
| 0.215.0 | 1 | 6.7 | 13.2 | 1 / 2456 | 49.4% |
| 0.215.0 | 2 | 10.0 | 16.6 | 88 / 1871 | 66.1% |
| 0.215.0 | 3 | 16.6 | 20.0 | 483 / 1340 | 87.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (535 frames) · Medium 13.4 ms (418 frames) · High 16.9 ms (274 frames) · Ultra 23.2 ms (237 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 153 late intervals in 1836. Tier counts {'high': 1296, 'medium': 540}.

[0.4 s](preview/mir-215-at-0.4.png) · [2.6 s](preview/mir-215-at-2.6.png) · [6 s](preview/mir-215-at-6.png) · [7.35 s](preview/mir-215-at-7.35.png) · [7.7 s](preview/mir-215-at-7.7.png) · [9.8 s](preview/mir-215-at-9.8.png) · [14.25 s](preview/mir-215-at-14.25.png) · [16.7 s](preview/mir-215-at-16.7.png) · [19.25 s](preview/mir-215-at-19.25.png)

At 7.95 s, 1,889 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase cold repeat in a fresh browser returned exactly. Coast cold repeat in a fresh browser returned exactly. Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 83 registered owners. Counts do not measure total GPU memory. Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 29 registered owners. Counts do not measure total GPU memory. Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 1487 channels, peak 1, first byte 21062, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 42,306 input colour channels (peak 0.0065918) and 2,472 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 20, crownBudget 13.4, forest 13.4, river 9.9, light 13.4, motion 13.4, film 13.3, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.200 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.8, 16.7, 16.7, 16.8, 16.5 ms. Machine load can differ between passes.

Across both Auto passes 5 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The game comparison uses 0.214.0 (c2508689cc92). The intervening Studio 0.214.1 update (548b219e3dbe) added the character and shot guide without changing the JavaScript, the gallery archive or the three demo fingerprints. The published packages include that guide. The coastal preset test was interrupted and restarted from the same source. Measurements span two sessions with varying system load.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 115 / 1918 | high 238, medium 1680 | 75,479,308 |
| 40 | 16.7 | 102 / 1807 | high 64, medium 1743 | 75,482,424 |
| 60 | 13.4 | 42 / 1079 | medium 1077, low 2 | 75,482,424 |
| 80 | 13.4 | 58 / 1716 | low 718, medium 998 | 75,522,552 |
| 100 | 16.6 | 93 / 1979 | medium 779, low 1200 | 75,561,464 |
| 120 | 16.6 | 83 / 1841 | medium 1583, low 258 | 75,561,464 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `routeFootprint` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check215 c2508689cc92 0.215.0 7.95 routeFootprint`.

![Projected detail across three games at 7.95 s, 0.214.0 left and 0.215.0 right](preview/mir-215.png)

</details>

## From 0.200 to 0.215

Choose the original and upgraded view or open a matched High comparison below it. The two views share the same input, pose and camera. The public clips run for eight seconds. Each technical comparison below is a separate 20-second replay.

### Mountain pursuit from 0.200

[![Mountain pursuit, original and fully upgraded at the same pose](preview/mir-215-before-after.png)](video/mir-215-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-215-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 7.95 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.214 to 0.215 | [Still](preview/mir-215.png) | [Film](video/mir-215.mp4?raw=1) |
| 0.200 to 0.215 | [Still](preview/mir-200-215-chase.png) | [Film](video/mir-200-215-chase.mp4?raw=1) |

</details>

### Coastal flight from 0.200

[![Coastal flight, original and fully upgraded at the same pose](preview/mir-215-coast-before-after.png)](video/mir-215-coast-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-215-coast-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 5.8 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.214 to 0.215 | [Still](preview/mir-215-coast.png) | [Film](video/mir-215-coast.mp4?raw=1) |
| 0.200 to 0.215 | [Still](preview/mir-200-215-coast.png) | [Film](video/mir-200-215-coast.mp4?raw=1) |

</details>

### Ice Run from 0.200

[![Ice Run, original and fully upgraded at the same pose](preview/mir-215-rally-before-after.png)](video/mir-215-rally-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-215-rally-before-after.mp4?raw=1)

<details>
<summary>Engineering comparisons at 10.4 s</summary>

| Change | Matched image | Synchronized video |
| --- | --- | --- |
| 0.214 to 0.215 | [Still](preview/mir-215-rally.png) | [Film](video/mir-215-rally.mp4?raw=1) |
| 0.200 to 0.215 | [Still](preview/mir-200-215-rally.png) | [Film](video/mir-200-215-rally.mp4?raw=1) |

</details>

[View all 15 releases side by side](make-it-real-215.md)

## 0.215 desktop and input checks

Auto met the 60 Hz target in 19 of 36 windows across both runs. Mountain pursuit reached it in 5 of 12 windows, coastal flight in 6 of 12 and Ice Run in 8 of 12. The first Ice Run timing in the table coincided with 100% system CPU use. The [repeat on the same builds](#ice-run-repeat-under-system-load) measured 10.1 ms on both. Cold returns in pursuit and flight showed one-level colour differences. Both matched exactly in a fresh browser.

The game comparison uses 0.214.0 (c2508689cc92). The intervening Studio 0.214.1 update (548b219e3dbe) added the character and shot guide without changing the JavaScript, the gallery archive or the three demo fingerprints. The published packages include that guide. The coastal preset test was interrupted and restarted from the same source. Measurements span two sessions with varying system load.

The High columns compare 0.214 to 0.215 on the same RTX 2080 Super. Each is the middle p95 of three alternating 20-second samples at 1280 x 720. Preset columns use separate 20-second samples in the extracted demo code after a two-second warm-up. Each of the two adaptive passes contains six consecutive 20-second windows. A 16.67 ms goal applies to each window. Values are rounded to 0.1 ms. Counts refer to the immediate and cumulative technical films.

| Route | High p95 before / after (ms) | Low / Medium / High / Ultra (ms) | Six Auto p95 windows (ms) | Matched video frames |
| --- | --- | --- | --- | --- |
| Mountain pursuit | 16.7 / 16.6 | 6.7 / 6.8 / 10.0 / 13.4 | 16.7 / 16.7 / 13.4 / 13.4 / 16.6 / 16.6 | 480 + 480 |
| Coastal flight | 13.4 / 13.3 | 6.7 / 13.4 / 26.6 / 20.1 | 13.4 / 13.4 / 16.7 / 13.4 / 16.7 / 16.7 | 480 + 480 |
| Ice Run | 33.3 / 66.7 | 10.0 / 13.2 / 20.0 / 16.6 | 13.4 / 13.4 / 16.6 / 20.0 / 43.3 / 36.6 | 480 + 480 |

10 of 18 Auto windows met the desktop p95 goal using the recorded precision. The CPU column includes unrelated system load. Texture estimates cover immutable 2D levels and exclude driver overhead.

A fresh browser repeated each route. Counts use unrounded intervals and the 60 Hz frame budget. Mountain pursuit met the target in 1 of six repeat windows. Coastal flight met the target in 3 of six repeat windows. Ice Run met the target in 5 of six repeat windows.

<details>
<summary>Adaptive windows and whole-system load</summary>

| Route | Run | End (s) | p95 (ms) | Late / frames | System busy | Frames per active tier |
| --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | First | 20 | 16.7 | 115 / 1918 | 98.2% | high 238, medium 1680 |
| Mountain pursuit | First | 40 | 16.7 | 102 / 1807 | 99.0% | high 64, medium 1743 |
| Mountain pursuit | First | 60 | 13.4 | 42 / 1079 | 98.9% | medium 1077, low 2 |
| Mountain pursuit | First | 80 | 13.4 | 58 / 1716 | 99.6% | low 718, medium 998 |
| Mountain pursuit | First | 100 | 16.6 | 93 / 1979 | 99.5% | medium 779, low 1200 |
| Mountain pursuit | First | 120 | 16.6 | 83 / 1841 | 98.1% | medium 1583, low 258 |
| Mountain pursuit | Repeat | 20 | 16.7 | 168 / 1647 | 95.3% | high 699, medium 948 |
| Mountain pursuit | Repeat | 40 | 16.8 | 180 / 1634 | 97.3% | medium 1392, high 240, low 2 |
| Mountain pursuit | Repeat | 60 | 16.7 | 59 / 1085 | 77.0% | low 418, medium 420, high 247 |
| Mountain pursuit | Repeat | 80 | 16.7 | 173 / 1780 | 74.2% | high 1240, medium 540 |
| Mountain pursuit | Repeat | 100 | 16.8 | 175 / 1816 | 89.0% | high 373, medium 1443 |
| Mountain pursuit | Repeat | 120 | 16.5 | 62 / 1840 | 88.8% | medium 1497, high 343 |
| Coastal flight | First | 20 | 13.4 | 21 / 1939 | 77.9% | high 1939 |
| Coastal flight | First | 40 | 13.4 | 45 / 2313 | 73.2% | high 2313 |
| Coastal flight | First | 60 | 16.7 | 124 / 1685 | 77.3% | high 1683, medium 2 |
| Coastal flight | First | 80 | 13.4 | 10 / 881 | 83.0% | medium 478, high 403 |
| Coastal flight | First | 100 | 16.7 | 154 / 1803 | 89.6% | high 1697, medium 106 |
| Coastal flight | First | 120 | 16.7 | 110 / 1977 | 86.4% | medium 794, high 1183 |
| Coastal flight | Repeat | 20 | 16.6 | 75 / 1639 | 79.9% | high 1639 |
| Coastal flight | Repeat | 40 | 16.6 | 29 / 698 | 85.5% | high 84, medium 614 |
| Coastal flight | Repeat | 60 | 16.7 | 92 / 1592 | 93.0% | medium 812, high 780 |
| Coastal flight | Repeat | 80 | 16.7 | 106 / 1941 | 99.9% | medium 1521, low 420 |
| Coastal flight | Repeat | 100 | 19.9 | 148 / 1806 | 93.0% | medium 833, high 973 |
| Coastal flight | Repeat | 120 | 16.6 | 65 / 2079 | 75.8% | high 2079 |
| Ice Run | First | 20 | 13.4 | 65 / 2142 | 100.0% | high 2142 |
| Ice Run | First | 40 | 13.4 | 65 / 2081 | 100.0% | high 226, medium 1855 |
| Ice Run | First | 60 | 16.6 | 95 / 1939 | 100.0% | medium 1339, high 600 |
| Ice Run | First | 80 | 20.0 | 74 / 768 | 100.0% | medium 766, low 2 |
| Ice Run | First | 100 | 43.3 | 157 / 1270 | 100.0% | low 1270 |
| Ice Run | First | 120 | 36.6 | 217 / 1727 | 100.0% | low 1727 |
| Ice Run | Repeat | 20 | 13.4 | 68 / 2289 | 92.4% | high 2289 |
| Ice Run | Repeat | 40 | 16.7 | 103 / 1986 | 99.5% | high 315, medium 1671 |
| Ice Run | Repeat | 60 | 13.5 | 71 / 2091 | 99.4% | medium 1449, high 642 |
| Ice Run | Repeat | 80 | 13.3 | 44 / 2564 | 85.2% | high 2144, medium 420 |
| Ice Run | Repeat | 100 | 13.4 | 55 / 2243 | 88.0% | high 2243 |
| Ice Run | Repeat | 120 | 13.4 | 47 / 2479 | 85.0% | high 2231, medium 248 |

</details>

<details>
<summary>All alternating High runs and independent fixed presets</summary>

| Route | Build | Run | Median / p95 (ms) | Late / frames | System busy | Calls / triangles at still | Texture estimate |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mountain pursuit | 0.214 | 1 | 6.7 / 10.1 | 0 / 2570 | 51.0% | 260 / 2,931,346 | 44.30 MiB |
| Mountain pursuit | 0.214 | 2 | 10.2 / 16.7 | 119 / 1714 | 75.9% | 260 / 2,931,346 | 44.30 MiB |
| Mountain pursuit | 0.214 | 3 | 16.5 / 20.0 | 421 / 1361 | 89.1% | 260 / 2,931,346 | 44.30 MiB |
| Mountain pursuit | 0.215 | 1 | 6.7 / 13.2 | 1 / 2456 | 49.4% | 260 / 2,752,306 | 44.30 MiB |
| Mountain pursuit | 0.215 | 2 | 10.0 / 16.6 | 88 / 1871 | 66.1% | 260 / 2,752,306 | 44.30 MiB |
| Mountain pursuit | 0.215 | 3 | 16.6 / 20.0 | 483 / 1340 | 87.2% | 260 / 2,752,306 | 44.30 MiB |
| Coastal flight | 0.214 | 1 | 3.4 / 6.8 | 0 / 4131 | 36.3% | 324 / 1,472,734 | 41.35 MiB |
| Coastal flight | 0.214 | 2 | 6.8 / 13.4 | 32 / 2358 | 74.4% | 324 / 1,472,734 | 41.35 MiB |
| Coastal flight | 0.214 | 3 | 6.7 / 13.4 | 49 / 2572 | 67.7% | 324 / 1,472,734 | 41.35 MiB |
| Coastal flight | 0.215 | 1 | 3.4 / 6.8 | 1 / 3931 | 36.6% | 324 / 1,472,734 | 41.35 MiB |
| Coastal flight | 0.215 | 2 | 6.7 / 13.3 | 8 / 2850 | 61.2% | 324 / 1,472,734 | 41.35 MiB |
| Coastal flight | 0.215 | 3 | 6.7 / 13.4 | 65 / 2536 | 66.2% | 324 / 1,472,734 | 41.35 MiB |
| Ice Run | 0.214 | 1 | 13.3 / 33.3 | 384 / 1256 | 100.0% | 322 / 2,780,130 | 18.20 MiB |
| Ice Run | 0.214 | 2 | 13.3 / 39.9 | 380 / 1222 | 100.0% | 322 / 2,780,130 | 18.20 MiB |
| Ice Run | 0.214 | 3 | 13.3 / 29.9 | 273 / 1374 | 100.0% | 322 / 2,780,130 | 18.20 MiB |
| Ice Run | 0.215 | 1 | 13.3 / 66.7 | 312 / 907 | 100.0% | 322 / 2,780,130 | 18.20 MiB |
| Ice Run | 0.215 | 2 | 19.9 / 116.6 | 342 / 569 | 100.0% | 322 / 2,780,130 | 18.20 MiB |
| Ice Run | 0.215 | 3 | 13.3 / 40.2 | 320 / 1063 | 100.0% | 322 / 2,780,130 | 18.20 MiB |

| Route | Tier | Median / p95 (ms) | Late / frames | System busy | Draws / triangles at 6 s |
| --- | --- | --- | --- | --- | --- |
| Mountain pursuit | low | 3.3 / 6.7 | 8 / 5419 | 34.8% | 85 / 736,669 |
| Mountain pursuit | medium | 3.4 / 6.8 | 0 / 4158 | 39.8% | 150 / 1,746,553 |
| Mountain pursuit | high | 6.7 / 10.0 | 2 / 2863 | 36.5% | 242 / 3,109,235 |
| Mountain pursuit | ultra | 10.0 / 13.4 | 27 / 2097 | 54.0% | 271 / 4,491,857 |
| Coastal flight | low | 3.4 / 6.7 | 0 / 4601 | 100.0% | 54 / 168,118 |
| Coastal flight | medium | 10.0 / 13.4 | 66 / 1997 | 100.0% | 216 / 967,722 |
| Coastal flight | high | 13.3 / 26.6 | 352 / 1441 | 100.0% | 324 / 1,507,792 |
| Coastal flight | ultra | 13.3 / 20.1 | 317 / 1499 | 100.0% | 324 / 1,697,794 |
| Ice Run | low | 6.6 / 10.0 | 31 / 3507 | 100.0% | 76 / 569,597 |
| Ice Run | medium | 6.7 / 13.2 | 28 / 2456 | 100.0% | 253 / 1,808,938 |
| Ice Run | high | 10.0 / 20.0 | 159 / 1848 | 100.0% | 321 / 2,766,375 |
| Ice Run | ultra | 9.9 / 16.6 | 93 / 2095 | 100.0% | 321 / 4,518,604 |

</details>

### Ice Run repeat under system load

The initial alternating High run measured 33.3 ms on 0.214 and 66.7 ms on 0.215. A fresh browser using the same render sources, camera, geometry and three samples per version measured 10.1 ms on 0.214 and 10.1 ms on 0.215. The first six samples ran at 100% system CPU use. The combined figures do not isolate the effect of the shader change. Keep both measurements when assessing frame stability.

| Session | Version | p95 in ms for three runs | System CPU busy in each run | Late / total intervals |
| --- | --- | --- | --- | --- |
| Initial | 0.214 | 33.3 / 39.9 / 29.9 | 100.0% / 100.0% / 100.0% | 1037 / 3852 |
| Initial | 0.215 | 66.7 / 116.6 / 40.2 | 100.0% / 100.0% / 100.0% | 974 / 2539 |
| Repeat | 0.214 | 10.0 / 10.1 / 10.1 | 70.4% / 71.0% / 67.9% | 57 / 10284 |
| Repeat | 0.215 | 10.1 / 10.0 / 13.3 | 72.7% / 68.2% / 73.4% | 49 / 9898 |

Mountain pursuit group check. High p95 in ms over 96 frames with each named group disabled in turn, all 20, crownBudget 13.4, forest 13.4, river 9.9, light 13.4, motion 13.4, film 13.3, all 10.1. These are short runs across part of the route.

Mountain pursuit at 7 s. A separate test recorded 0 different frames across 120 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout.

Mountain pursuit against 0.200. The largest change in matched mean luma was 7.31 levels. The maximum fraction at 249 or above was 1.11% before and 1.20% after.

Mountain pursuit against 0.214. The largest change in matched mean luma was 0.16 levels. The maximum fraction at 249 or above was 1.20% before and 1.20% after.

**Mountain pursuit.** cold return from 13 s changed 1487 channels, peak 1, first byte 21062, PNG equality false, warm exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.0065918 at source and 1 at screen. The final pass averaged between 93.6 and 128.7 encoded luma levels with a maximum adjacent change of 2.8 and a peak of 1.20% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

Coastal flight group check. High p95 in ms over 96 frames with each named group disabled in turn, all 13.4, skyBlocks 13.4, reflections 10.1, portLight 10.2, screenTrees 13.3, gableYards 10.1, streetLinks 13.3, baySections 13.3, all 16.7. These are short runs across part of the route.

Coastal flight at 7 s. A separate test recorded 0 different frames across 116 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout.

Coastal texture counts were 24 at the first measured pose, 24 after the first round trip and 24 after two. They remained at 24 through round trip 36. The strict first-cycle test passed. See the [allocation probe](../tests/coast-resources.cjs) and [0.197 notes](#v197). Counts are renderer resources, not memory in bytes.

Coastal flight against 0.200. The largest change in matched mean luma was 3.33 levels. The maximum fraction at 249 or above was 3.43% before and 3.10% after.

Coastal flight against 0.214. The largest change in matched mean luma was 0.08 levels. The maximum fraction at 249 or above was 3.10% before and 3.10% after.

**Coastal flight.** cold return from 13 s changed 30 channels, peak 1, first byte 3105549, PNG equality false, warm exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.00384521 at source and 2 at screen. The final pass averaged between 120.1 and 164.8 encoded luma levels with a maximum adjacent change of 2.0 and a peak of 3.10% sampled values above 248. Renderer resource counts stabilized across 36 cycles.

Ice Run group check. High p95 in ms over 96 frames with each named group disabled in turn, all 10, frostShelves 9.9, reflection 3.4, shadows 6.8, spray 10.1, blur 6.7, floeRelief 6.7, all 6.7. These are short runs across part of the route.

Ice Run at 7 s. A separate test recorded 0 different frames across 76 comparisons with the first High view after cycling the four tiers. It includes three static redraws, one return per layer toggle and nine trips to other poses. Simulation state matched throughout.

Ice Run, 7 conditions. Among 84 stationary comparisons and 84 switch returns, 7 and 6 respectively changed any colour values. Peak channel steps were 1 and 1.

Ice Run against 0.200. The largest change in matched mean luma was 8.19 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

Ice Run against 0.214. The largest change in matched mean luma was 0.04 levels. The maximum fraction at 249 or above was 0.00% before and 0.00% after.

**Ice Run.** cold exact, warm exact. Returns from 4.9, 13 and 16.7 s changed 0 (0) / 0 (0) / 0 (0) colour channels (peak step in parentheses). The layer probes recorded peak differences of 0.000488281 at source and 1 at screen. The final pass averaged between 140.6 and 171.0 encoded luma levels with a maximum adjacent change of 5.0 and a peak of 0.00% sampled values above 248. Renderer resource counts stabilized across 12 cycles.

### First draw and two independent captures

All three routes were rendered against each baseline in separate browser sessions. These counts are RGB channels, excluding the technical labels. The final column uses pixels with a difference of at least five in any one channel.

| Scene | Cold vs 40 draws beside 0.214 | Cold vs 40 draws beside 0.200 | Different channels between final stills | Peak step | Pixels at five or more |
| --- | --- | --- | --- | --- | --- |
| chase | 0 | 128 | 0 | 0 | 0 |
| coast | 3 | 0 | 0 | 0 | 0 |
| rally | 0 | 0 | 0 | 0 | 0 |

The independent input check reported the following counts.

- chase 1200 steps 40 views 77 contacts 20 seconds
- coast 1200 steps 40 views 77 contacts 20 seconds
- rally 1200 steps 40 views 77 contacts 20 seconds

The full live input tape matched the archived 0.200 gallery on each route. The browser checks include touch, release, HUD and layout. North Passage ran as an independent local host through the adapter using 60 camera and plane poses and 300 draws, with disposal checked twice. It exercises the callback and parameter boundary. It does not measure a production game or a physical phone. The desktop readings cannot establish thermal behaviour on a handset.

[Current gallery, 0.171 to 0.215](../downloads/make-it-real-gallery.zip?raw=1) and [archive through 0.170](../downloads/make-it-real-archive.zip?raw=1) each include the five early studies and four playable demos. The offline checks opened both downloads and the 0.200 baseline separately. The movies open online.

<a id="v216"></a>

## 0.216.0 · An oblique recess in the right bank

[![Original and fully enhanced chase](preview/mir-216-before-after.png)](video/mir-216-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-216-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-216.mp4?raw=1)** · 0.215.0 → 0.216.0 · Still at 9.8 s.

The sunlit wall drops from a high nose through a diagonal cut to a lower bench. Smaller rock steps follow the fold. Stones are seated on the revised faces. Follow the approach at 7.95 s, the recess at 8.4 and 9.1 s and the cap above the right wing at 9.8 s. Compare the dark return in the water.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.215.0 | 13.4 | 16.9 | 346 / 1414 | 3,000,617 | 272 | 83.9% |
| 0.216.0 | 10.0 | 16.7 | 183 / 1808 | 3,035,057 | 272 | 73.0% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 4938 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.215.0 | 1 | 6.7 | 13.4 | 29 / 2395 | 59.1% |
| 0.215.0 | 2 | 13.4 | 16.9 | 346 / 1414 | 83.9% |
| 0.215.0 | 3 | 16.6 | 20.0 | 465 / 1341 | 85.3% |
| 0.216.0 | 1 | 9.9 | 13.4 | 20 / 2143 | 69.0% |
| 0.216.0 | 2 | 10.0 | 16.7 | 183 / 1808 | 73.0% |
| 0.216.0 | 3 | 16.6 | 20.0 | 524 / 1283 | 89.6% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (453 frames) · Medium 13.5 ms (363 frames) · High 16.8 ms (297 frames) · Ultra 23.3 ms (225 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 110 late intervals in 1870. Tier counts {'high': 250, 'medium': 1620}.

[7.95 s](preview/mir-216-at-7.95.png) · [8.4 s](preview/mir-216-at-8.4.png) · [9.1 s](preview/mir-216-at-9.1.png) · [clay 7.95 s before](preview/mir-216-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-216-clay-7.95-1.png) · [clay 8.4 s before](preview/mir-216-clay-8.4-0.png) · [clay 8.4 s after](preview/mir-216-clay-8.4-1.png) · [clay 9.1 s before](preview/mir-216-clay-9.1-0.png) · [clay 9.1 s after](preview/mir-216-clay-9.1-1.png) · [clay 9.8 s before](preview/mir-216-clay-9.8-0.png) · [clay 9.8 s after](preview/mir-216-clay-9.8-1.png) · [outline 7.95 s before](preview/mir-216-outline-7.95-0.png) · [outline 7.95 s after](preview/mir-216-outline-7.95-1.png) · [outline 8.4 s before](preview/mir-216-outline-8.4-0.png) · [outline 8.4 s after](preview/mir-216-outline-8.4-1.png) · [outline 9.1 s before](preview/mir-216-outline-9.1-0.png) · [outline 9.1 s after](preview/mir-216-outline-9.1-1.png) · [outline 9.8 s before](preview/mir-216-outline-9.8-0.png) · [outline 9.8 s after](preview/mir-216-outline-9.8-1.png)

At 9.8 s, 140,060 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The bank probe checks the buried boundary, the two stone tiers and the lateral flight envelope. The input and flight models stay unchanged.

Chase cold repeat in a fresh browser returned exactly. Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 84 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

After preset and layer cycling, cold return: 13 s changed 1260 channels, peak 1, first byte 21062, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 10.1, forest 10.1, river 10, light 16.7, motion 16.7, film 16.7, all 23.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

A second sustained pass in a fresh browser recorded p95 values of 16.7, 20.0, 13.4, 13.4, 16.7, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 3 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested.

The bend has 375 stone anchors across four sites. Vertical changes at the original grid nodes range from -17.98 to +13.25 m. The closest tested vertex sits 25.45 m laterally from the flight axis.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 249 / 1509 | high 1509 | 75,601,212 |
| 40 | 17.0 | 184 / 1720 | high 317, medium 1403 | 75,601,212 |
| 60 | 13.4 | 21 / 690 | medium 270, low 420 | 75,641,340 |
| 80 | 20.0 | 271 / 1926 | medium 1207, high 719 | 75,641,340 |
| 100 | 19.9 | 158 / 1952 | high 212, medium 1740 | 75,641,340 |
| 120 | 20.0 | 183 / 1788 | high 329, medium 1459 | 75,641,340 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bendWall` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check216 c7c41b31f884 0.216.0 9.8 bendWall`.

![An oblique recess in the right bank at 9.8 s, 0.215.0 left and 0.216.0 right](preview/mir-216.png)

</details>

<a id="v217"></a>

## 0.217.0 · Two cross joints in the left spur

[![Original and fully enhanced chase](preview/mir-217-before-after.png)](video/mir-217-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-217-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-217.mp4?raw=1)** · 0.216.0 → 0.217.0 · Still at 7.7 s.

Offset the back face of the left spur and cut two sloping breaks across its projecting edge. The lower apron and its buried boundary stay in place. Watch the overlap change at 7.35, 7.7 and 7.95 s. Follow both edges under the wing and around the existing cut.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.216.0 | 13.3 | 16.7 | 248 / 1554 | 2,841,853 | 269 | 73.4% |
| 0.217.0 | 10.0 | 16.7 | 132 / 1789 | 2,844,637 | 275 | 67.4% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (2462 channels, peak 1), 13 (2462 channels, peak 1), 16.7 (2462 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 3709 changed channels (peak 2), 3667 changed channels (peak 2). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.216.0 | 1 | 10.0 | 13.4 | 47 / 1954 | 61.8% |
| 0.216.0 | 2 | 13.3 | 16.7 | 248 / 1554 | 73.4% |
| 0.216.0 | 3 | 13.3 | 20.0 | 323 / 1488 | 76.1% |
| 0.217.0 | 1 | 10.0 | 16.6 | 88 / 1800 | 68.6% |
| 0.217.0 | 2 | 10.0 | 16.7 | 132 / 1789 | 67.4% |
| 0.217.0 | 3 | 16.6 | 20.1 | 565 / 1242 | 88.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (453 frames) · Medium 13.4 ms (415 frames) · High 20.0 ms (264 frames) · Ultra 23.4 ms (211 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 16.7 ms with 104 late intervals in 1751. Tier counts {'medium': 1511, 'high': 240}.

[7.35 s](preview/mir-217-at-7.35.png) · [7.95 s](preview/mir-217-at-7.95.png) · [8.4 s](preview/mir-217-at-8.4.png) · [clay 7.35 s before](preview/mir-217-clay-7.35-0.png) · [clay 7.35 s after](preview/mir-217-clay-7.35-1.png) · [clay 7.7 s before](preview/mir-217-clay-7.7-0.png) · [clay 7.7 s after](preview/mir-217-clay-7.7-1.png) · [clay 7.95 s before](preview/mir-217-clay-7.95-0.png) · [clay 7.95 s after](preview/mir-217-clay-7.95-1.png) · [depth 7.35 s before](preview/mir-217-depth-7.35-0.png) · [depth 7.35 s after](preview/mir-217-depth-7.35-1.png) · [depth 7.7 s before](preview/mir-217-depth-7.7-0.png) · [depth 7.7 s after](preview/mir-217-depth-7.7-1.png) · [depth 7.95 s before](preview/mir-217-depth-7.95-0.png) · [depth 7.95 s after](preview/mir-217-depth-7.95-1.png)

At 7.7 s, 66,521 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The mesh test checks site isolation, the original hole-free index topology, fixed stone attachment rows, the backslope and the 23.5 m lateral envelope.

Chase cold repeat in a fresh browser recorded 13 s changed 1500 channels, peak 1, first byte 21062, PNG equality false. Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 86 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

After preset and layer cycling, cold return: 13 s changed 1500 channels, peak 1, first byte 21062, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 43,530 input colour channels (peak 0.00610352) and 2,466 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, crownBudget 10.1, forest 6.8, river 6.7, light 13.4, motion 10, film 13.3, all 16.7. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.217 on this route · [High pair](preview/mir-217-from-215.png) · [20-second replay](video/mir-217-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.7, 16.6, 16.6, 13.4, 13.3 ms. Machine load can differ between passes.

Across both Auto passes 4 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

The second surface retreats by up to 11.07 m with a maximum lift of 10.30 m. The shelf sampler found 63 support points.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 143 / 1671 | high 1251, medium 420 | 75,606,076 |
| 40 | 16.7 | 162 / 1815 | high 375, medium 1440 | 75,606,076 |
| 60 | 19.9 | 272 / 1558 | high 1078, medium 480 | 75,606,076 |
| 80 | 16.7 | 108 / 1972 | high 441, medium 1531 | 75,606,076 |
| 100 | 16.7 | 160 / 1887 | medium 1527, high 360 | 75,606,076 |
| 120 | 16.8 | 180 / 1719 | medium 1479, high 240 | 75,606,076 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `spurLedges` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check217 8b843a7308dc 0.217.0 7.7 spurLedges`.

![Two cross joints in the left spur at 7.7 s, 0.216.0 left and 0.217.0 right](preview/mir-217.png)

</details>

<a id="v218"></a>

## 0.218.0 · Branching gullies and sheltered snow

[![Original and fully enhanced rally](preview/mir-218-before-after.png)](video/mir-218-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-218-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-218.mp4?raw=1)** · 0.217.0 → 0.218.0 · Still at 12.8 s.

Cut connected channels into the broad ridge faces. The darkest rock stays exposed on steep ground. Snow gathers on the sheltered side and rounds the tops of roadside stones. Compare the crest on the left and the shoulder stone on the right at 12.8 s. Inspect the distant saddle in pursuit at 5.75 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.217.0 | 6.7 | 13.3 | 32 / 2859 | 2,123,242 | 253 | 77.7% |
| 0.218.0 | 6.7 | 10.1 | 8 / 3037 | 2,179,242 | 253 | 75.2% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 2 changed channels (peak 1), 2 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.217.0 | 1 | 3.3 | 6.7 | 0 / 5254 | 37.9% |
| 0.217.0 | 2 | 6.8 | 13.4 | 54 / 2311 | 89.2% |
| 0.217.0 | 3 | 6.7 | 13.3 | 32 / 2859 | 77.7% |
| 0.218.0 | 1 | 3.4 | 6.7 | 1 / 4637 | 51.7% |
| 0.218.0 | 2 | 6.7 | 10.1 | 8 / 3037 | 75.2% |
| 0.218.0 | 3 | 6.7 | 13.3 | 28 / 2661 | 81.2% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 9.9 ms (831 frames) · Medium 10.0 ms (674 frames) · High 13.3 ms (619 frames) · Ultra 13.3 ms (581 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 5 late intervals in 3814. Tier counts {'high': 3814}.

[5 s](preview/mir-218-at-5.png) · [8.1 s](preview/mir-218-at-8.1.png) · [10.4 s](preview/mir-218-at-10.4.png) · [clay 5 s before](preview/mir-218-clay-5-0.png) · [clay 5 s after](preview/mir-218-clay-5-1.png) · [clay 12.8 s before](preview/mir-218-clay-12.8-0.png) · [clay 12.8 s after](preview/mir-218-clay-12.8-1.png) · [Chase at 5.75 s](preview/mir-218-chase-5.75.png) · [Chase at 19.25 s](preview/mir-218-chase-19.25.png) · [chase clay 5.75 1](preview/mir-218-chase-clay-5.75-1.png) · [chase clay 19.25 1](preview/mir-218-chase-clay-19.25-1.png)

At 12.8 s, 33,076 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

The cross-slope refinement retains the host centreline and terrain edge. The driving surface comes from the unchanged road sampler.

Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 41 input colour channels (peak 0.000976562) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, frostShelves 10, reflection 6.7, shadows 6.8, spray 6.7, blur 10, floeRelief 6.7, all 6.7. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.218 on this route · [High pair](preview/mir-218-from-215.png) · [20-second replay](video/mir-218-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 6.8, 10.0, 10.0, 9.9, 10.0, 10.1 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 8 / 3743 | high 3743 | 2,006,528 |
| 40 | 10.0 | 18 / 3475 | high 3475 | 2,006,528 |
| 60 | 10.1 | 18 / 2863 | high 2863 | 2,006,528 |
| 80 | 10.0 | 11 / 3898 | high 3898 | 2,006,528 |
| 100 | 13.3 | 44 / 2532 | high 2112, medium 420 | 2,006,528 |
| 120 | 10.1 | 19 / 3351 | high 3351 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `snowCatchment` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check218 0a0c967d3ba3 0.218.0 12.8 snowCatchment`.

![Branching gullies and sheltered snow at 12.8 s, 0.217.0 left and 0.218.0 right](preview/mir-218.png)

</details>

<a id="v219"></a>

## 0.219.0 · Mineral fronts across wet rock

[![Original and fully enhanced chase](preview/mir-219-before-after.png)](video/mir-219-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-219-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-219.mp4?raw=1)** · 0.218.0 → 0.219.0 · Still at 7.7 s.

Turned the grain across the ridge and varied oxidation, recessed seams and roughness on the canyon and inlet. Exposed faces fade to cooler wet stone near the water. Check the stripe around the left nose at 7.7 s, the broad right mass at 9.8 s and the first inlet wall. Inspect the diffuse, normal and roughness outputs under a second sun angle.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.218.0 | 16.7 | 20.1 | 642 / 1203 | 2,936,477 | 275 | 86.7% |
| 0.219.0 | 16.7 | 20.1 | 646 / 1204 | 2,936,477 | 275 | 91.8% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.7 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. Pixels differed after 4.9 (245 channels, peak 1), 13 (245 channels, peak 1), 16.7 (245 channels, peak 1) s. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.218.0 | 1 | 16.6 | 20.0 | 479 / 1292 | 94.5% |
| 0.218.0 | 2 | 16.7 | 20.1 | 642 / 1203 | 86.7% |
| 0.218.0 | 3 | 19.9 | 23.3 | 792 / 1082 | 96.1% |
| 0.219.0 | 1 | 13.4 | 20.0 | 365 / 1378 | 83.5% |
| 0.219.0 | 2 | 16.7 | 20.1 | 646 / 1204 | 91.8% |
| 0.219.0 | 3 | 19.9 | 23.3 | 879 / 1037 | 99.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.4 ms (407 frames) · Medium 26.6 ms (283 frames) · High 36.6 ms (175 frames) · Ultra 40.0 ms (155 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 40 ms with 249 late intervals in 1287. Tier counts {'high': 37, 'medium': 240, 'low': 1010}.

[7.35 s](preview/mir-219-at-7.35.png) · [7.95 s](preview/mir-219-at-7.95.png) · [8.4 s](preview/mir-219-at-8.4.png) · [9.8 s](preview/mir-219-at-9.8.png) · [rotated sun](preview/mir-219-crosslight.png) · [lit](preview/mir-219-lit-7.7.png) · [albedo](preview/mir-219-albedo-7.7.png) · [normal](preview/mir-219-normal-7.7.png) · [roughness](preview/mir-219-roughness-7.7.png) · [Coast at 0.6 s](preview/mir-219-coast-0.6.png) · [Coast at 0.86 s](preview/mir-219-coast-0.86.png) · [coast normal 0.6](preview/mir-219-coast-normal-0.6.png) · [coast roughness 0.6](preview/mir-219-coast-roughness-0.6.png)

At 7.7 s, 194,861 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 87 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 20.1, crownBudget 20, forest 20, river 13.3, light 20, motion 16.7, film 16.7, all 16.7. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.219 on this route · [High pair](preview/mir-219-from-215.png) · [20-second replay](video/mir-219-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 13.4, 16.6, 13.5, 16.7, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 4 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 19.8 | 222 / 1676 | high 474, medium 1200, low 2 | 75,518,524 |
| 40 | 19.9 | 46 / 648 | low 648 | 75,597,564 |
| 60 | 26.7 | 162 / 1589 | low 1589 | 75,597,564 |
| 80 | 13.5 | 67 / 1928 | low 1928 | 75,597,564 |
| 100 | 23.3 | 182 / 1568 | low 1233, medium 335 | 75,597,564 |
| 120 | 16.7 | 99 / 1756 | medium 685, low 1071 | 75,597,564 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `mineralStrike` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check219 8bda553fe248 0.219.0 7.7 mineralStrike`.

![Mineral fronts across wet rock at 7.7 s, 0.218.0 left and 0.219.0 right](preview/mir-219.png)

</details>

<a id="v220"></a>

## 0.220.0 · Snow islands in the wheel tracks

[![Original and fully enhanced rally](preview/mir-220-before-after.png)](video/mir-220-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-220-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-220.mp4?raw=1)** · 0.219.0 → 0.220.0 · Still at 10.4 s.

Wind-packed snow interrupts the broad car reflection. The pressed surface, raised loose edges and polished ice respond separately to wheel pressure. Follow the red reflection from 9.5 through 11.24 s and the broken rims at 12.8 s. Compare motion and spray at the same wheel position.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.219.0 | 3.4 | 10.0 | 10 / 4026 | 2,892,130 | 322 | 57.4% |
| 0.220.0 | 3.4 | 10.0 | 5 / 4176 | 2,892,130 | 322 | 56.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 10.4 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.219.0 | 1 | 3.4 | 10.0 | 14 / 3955 | 72.3% |
| 0.219.0 | 2 | 3.4 | 10.0 | 10 / 4026 | 57.4% |
| 0.219.0 | 3 | 6.6 | 13.2 | 36 / 3119 | 74.2% |
| 0.220.0 | 1 | 3.4 | 6.7 | 4 / 4679 | 53.6% |
| 0.220.0 | 2 | 3.4 | 10.0 | 5 / 4176 | 56.9% |
| 0.220.0 | 3 | 3.4 | 10.0 | 20 / 3760 | 59.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (726 frames) · Medium 13.3 ms (567 frames) · High 13.3 ms (655 frames) · Ultra 16.5 ms (578 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 47 late intervals in 2496. Tier counts {'high': 2496}.

[8.1 s](preview/mir-220-at-8.1.png) · [9.5 s](preview/mir-220-at-9.5.png) · [11.24 s](preview/mir-220-at-11.24.png) · [12 s](preview/mir-220-at-12.png) · [12.8 s](preview/mir-220-at-12.8.png) · [matte 9.5 s](preview/mir-220-matte-9.5.png) · [matte 10.4 s](preview/mir-220-matte-10.4.png) · [matte 11.24 s](preview/mir-220-matte-11.24.png) · [matte 12.8 s](preview/mir-220-matte-12.8.png) · [sharp 9.5 s](preview/mir-220-sharp-9.5.png) · [sharp 10.4 s](preview/mir-220-sharp-10.4.png) · [sharp 11.24 s](preview/mir-220-sharp-11.24.png) · [sharp 12.8 s](preview/mir-220-sharp-12.8.png) · [dry 9.5 s](preview/mir-220-dry-9.5.png) · [dry 10.4 s](preview/mir-220-dry-10.4.png) · [dry 11.24 s](preview/mir-220-dry-11.24.png) · [dry 12.8 s](preview/mir-220-dry-12.8.png)

At 10.4 s, 52,520 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 11 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, frostShelves 10, reflection 6.7, shadows 6.8, spray 9.9, blur 10, floeRelief 9.9, all 10. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.220 on this route · [High pair](preview/mir-220-from-215.png) · [20-second replay](video/mir-220-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.1, 10.0, 13.4, 13.4, 13.3 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 6.8 | 5 / 4286 | high 4286 | 2,006,528 |
| 40 | 10.0 | 4 / 4372 | high 4372 | 2,006,528 |
| 60 | 10.0 | 12 / 3585 | high 3585 | 2,006,528 |
| 80 | 13.3 | 44 / 2865 | high 2865 | 2,006,528 |
| 100 | 10.1 | 23 / 3188 | high 3188 | 2,006,528 |
| 120 | 10.1 | 13 / 3225 | high 3225 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `brokenGlaze` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check220 9bd8c9359f48 0.220.0 10.4 brokenGlaze`.

![Snow islands in the wheel tracks at 10.4 s, 0.219.0 left and 0.220.0 right](preview/mir-220.png)

</details>

<a id="v221"></a>

## 0.221.0 · Patchy slush and brushed exhaust panels

[![Original and fully enhanced rally](preview/mir-221-before-after.png)](video/mir-221-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-221-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-221.mp4?raw=1)** · 0.220.0 → 0.221.0 · Still at 12 s.

Built a broken slush edge along the lower body using separate wheel pickup. Rubber, exposed metal and paint have distinct responses. On the jets the panel edges catch light across darkened exhaust paths. Check the bumper and wheel arches at 10.4 and 12 s. Follow soot through the banking wing at 7.7 s and check the second jet near the bridge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.220.0 | 6.6 | 13.3 | 32 / 3265 | 3,005,153 | 327 | 68.4% |
| 0.221.0 | 6.7 | 13.3 | 34 / 2545 | 3,005,153 | 327 | 83.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 12 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.220.0 | 1 | 6.7 | 13.2 | 24 / 2812 | 81.0% |
| 0.220.0 | 2 | 6.7 | 13.4 | 55 / 2585 | 80.2% |
| 0.220.0 | 3 | 6.6 | 13.3 | 32 / 3265 | 68.4% |
| 0.221.0 | 1 | 6.7 | 13.3 | 34 / 2545 | 83.6% |
| 0.221.0 | 2 | 6.7 | 13.4 | 67 / 2374 | 89.2% |
| 0.221.0 | 3 | 6.7 | 13.3 | 48 / 2923 | 72.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.0 ms (749 frames) · Medium 13.3 ms (577 frames) · High 13.4 ms (543 frames) · Ultra 13.4 ms (526 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 10 ms with 9 late intervals in 3895. Tier counts {'high': 3895}.

[8.1 s](preview/mir-221-at-8.1.png) · [10.4 s](preview/mir-221-at-10.4.png) · [12.8 s](preview/mir-221-at-12.8.png) · [16.7 s](preview/mir-221-at-16.7.png) · [Chase at 7.7 s](preview/mir-221-chase-7.7.png) · [Chase at 14.25 s](preview/mir-221-chase-14.25.png) · [Coast at 5.8 s](preview/mir-221-coast-5.8.png) · [Coast at 9.1 s](preview/mir-221-coast-9.1.png)

At 12 s, 2,409 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 13 input colour channels (peak 0.000488281) and 1 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, frostShelves 10.1, reflection 6.7, shadows 6.7, spray 10.1, blur 10.1, floeRelief 6.8, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.221 on this route · [High pair](preview/mir-221-from-215.png) · [20-second replay](video/mir-221-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.1, 6.8, 10.0, 10.1, 16.6, 13.3 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 9 / 3800 | high 3800 | 2,006,528 |
| 40 | 10.0 | 3 / 3670 | high 3670 | 2,006,528 |
| 60 | 6.8 | 1 / 4159 | high 4159 | 2,006,528 |
| 80 | 9.9 | 4 / 3823 | high 3823 | 2,006,528 |
| 100 | 7.5 | 4 / 3867 | high 3867 | 2,006,528 |
| 120 | 6.8 | 1 / 3870 | high 3870 | 2,006,528 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `runoffWear` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check221 03ed732dc155 0.221.0 12 runoffWear`.

![Patchy slush and brushed exhaust panels at 12 s, 0.220.0 left and 0.221.0 right](preview/mir-221.png)

</details>

<a id="v222"></a>

## 0.222.0 · Saplings rooted in the new rock shelves

[![Original and fully enhanced chase](preview/mir-222-before-after.png)](video/mir-222-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-222-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-222.mp4?raw=1)** · 0.221.0 → 0.222.0 · Still at 14.25 s.

Reassigned distant plants to the sheltered faces of the rock aprons. Clusters include short growth, taller young trees and open gaps along the exposed cuts. Follow the trees on the right bank from 7.95 through 9.8 s. Check the second deposit at 14.25 s. Use the isolated grove to separate ground cover from background trees.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.221.0 | 16.6 | 20.1 | 607 / 1217 | 2,932,496 | 261 | 91.9% |
| 0.222.0 | 16.7 | 23.2 | 734 / 1132 | 3,085,708 | 261 | 95.5% |

The new run exceeded the 16.67 ms p95 target. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 14.25 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.221.0 | 1 | 10.0 | 16.7 | 105 / 1902 | 68.3% |
| 0.221.0 | 2 | 16.6 | 20.1 | 607 / 1217 | 91.9% |
| 0.221.0 | 3 | 19.9 | 23.3 | 809 / 1075 | 96.2% |
| 0.222.0 | 1 | 10.0 | 16.7 | 133 / 1857 | 66.6% |
| 0.222.0 | 2 | 16.7 | 23.2 | 734 / 1132 | 95.5% |
| 0.222.0 | 3 | 20.0 | 26.7 | 902 / 952 | 100.0% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 13.3 ms (405 frames) · Medium 13.4 ms (364 frames) · High 20.1 ms (249 frames) · Ultra 20.0 ms (290 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 19.9 ms with 254 late intervals in 1845. Tier counts {'high': 740, 'medium': 1105}.

[6.25 s](preview/mir-222-at-6.25.png) · [7.95 s](preview/mir-222-at-7.95.png) · [9.8 s](preview/mir-222-at-9.8.png) · [16.7 s](preview/mir-222-at-16.7.png) · [grove 7.95 s before](preview/mir-222-grove-7.95-0.png) · [grove 7.95 s after](preview/mir-222-grove-7.95-1.png) · [grove 9.8 s before](preview/mir-222-grove-9.8-0.png) · [grove 9.8 s after](preview/mir-222-grove-9.8-1.png) · [grove 14.25 s before](preview/mir-222-grove-14.25-0.png) · [grove 14.25 s after](preview/mir-222-grove-14.25-1.png)

At 14.25 s, 1,230 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 88 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 2.6 s | 5212 / 27589 / 2634 | 5212 / 27589 / 2476 |
| 6 s | 173 / 23219 / 7261 | 173 / 23219 / 6478 |
| 7.95 s | 0 / 14935 / 2459 | 0 / 16870 / 3172 |
| 9.8 s | 75 / 14701 / 5723 | 2912 / 16010 / 5649 |
| 16.7 s | 5203 / 19604 / 3065 | 7210 / 19893 / 2816 |

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, crownBudget 13.4, forest 10, river 6.8, light 13.4, motion 10.1, film 13.3, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.222 on this route · [High pair](preview/mir-222-from-215.png) · [20-second replay](video/mir-222-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 19.9, 16.5, 16.6, 16.6, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 7 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 16.7 | 175 / 1749 | high 594, medium 1155 | 76,857,036 |
| 40 | 13.8 | 54 / 1771 | medium 1771 | 76,857,036 |
| 60 | 16.7 | 63 / 932 | medium 434, low 420, high 78 | 76,897,164 |
| 80 | 16.7 | 114 / 1655 | high 162, medium 1493 | 76,897,164 |
| 100 | 16.6 | 79 / 1669 | medium 1669 | 76,897,164 |
| 120 | 13.5 | 49 / 1694 | medium 1694 | 76,897,164 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `apronRoots` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check222 4a3d92441c4d 0.222.0 14.25 apronRoots`.

![Saplings rooted in the new rock shelves at 14.25 s, 0.221.0 left and 0.222.0 right](preview/mir-222.png)

</details>

<a id="v223"></a>

## 0.223.0 · Drooping branch tips on winter firs

[![Original and fully enhanced rally](preview/mir-223-before-after.png)](video/mir-223-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-223-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[rally · 20 s comparison video](video/mir-223.mp4?raw=1)** · 0.222.0 → 0.223.0 · Still at 8.1 s.

Split broad evergreen edges into uneven sprays. Narrow openings let the sky show through and the lowest needles catch light under a snow pocket. Study the silhouettes against the snow at 5 and 8.1 s. Compare the shadow boundary through the curve and the thin tips before and after the detail transition.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.222.0 | 6.6 | 10.1 | 32 / 3071 | 2,981,883 | 321 | 69.8% |
| 0.223.0 | 6.6 | 13.3 | 48 / 2844 | 3,174,183 | 321 | 75.0% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 8.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 18.2 → 18.2 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.222.0 | 1 | 6.6 | 10.0 | 3 / 3523 | 70.5% |
| 0.222.0 | 2 | 6.6 | 10.1 | 32 / 3071 | 69.8% |
| 0.222.0 | 3 | 6.6 | 13.3 | 31 / 3045 | 69.5% |
| 0.223.0 | 1 | 6.7 | 10.1 | 28 / 2925 | 80.6% |
| 0.223.0 | 2 | 6.6 | 13.3 | 48 / 2844 | 75.0% |
| 0.223.0 | 3 | 10.0 | 16.7 | 102 / 1941 | 94.7% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 16.5 ms (460 frames) · Medium 16.6 ms (408 frames) · High 20.2 ms (328 frames) · Ultra 26.6 ms (263 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 59 late intervals in 2283. Tier counts {'medium': 783, 'high': 1500}.

[5 s](preview/mir-223-at-5.png) · [9.5 s](preview/mir-223-at-9.5.png) · [11.24 s](preview/mir-223-at-11.24.png) · [12.8 s](preview/mir-223-at-12.8.png) · [without shadows at 5 s](preview/mir-223-without-shadows-5.png) · [without shadows at 8.1 s](preview/mir-223-without-shadows-8.1.png) · [without shadows at 11.24 s](preview/mir-223-without-shadows-11.24.png) · [without blur at 5 s](preview/mir-223-without-blur-5.png) · [without blur at 8.1 s](preview/mir-223-without-blur-8.1.png) · [without blur at 11.24 s](preview/mir-223-without-blur-11.24.png) · [without boughs at 5 s](preview/mir-223-without-boughs-5.png) · [without boughs at 8.1 s](preview/mir-223-without-boughs-8.1.png) · [without boughs at 11.24 s](preview/mir-223-without-boughs-11.24.png)

At 8.1 s, 102,838 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Rally held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 13 registered owners. Counts do not measure total GPU memory.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 8 layer probes, the largest return differences were 13 input colour channels (peak 0.000488281) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Winter repetition at 10.4 s, 12 samples per condition. Maximum channel count for a steady redraw was 1 and for a restored switch was 1.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, frostShelves 9.9, reflection 6.7, shadows 10, spray 10.1, blur 13.4, floeRelief 10.1, all 9.9. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.223 on this route · [High pair](preview/mir-223-from-215.png) · [20-second replay](video/mir-223-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 13.2, 13.5, 16.6, 13.4, 13.4, 13.3 ms. Machine load can differ between passes.

Across both Auto passes 10 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 4 / 3601 | high 3601 | 2,006,528 |
| 40 | 13.3 | 29 / 2916 | high 2916 | 2,006,528 |
| 60 | 16.9 | 72 / 1007 | high 465, medium 540, low 2 | 2,006,528 |
| 80 | 13.4 | 64 / 1680 | low 1438, medium 242 | 2,006,528 |
| 100 | 19.9 | 143 / 2099 | medium 178, low 1921 | 2,006,528 |
| 120 | 16.6 | 105 / 2112 | low 1092, medium 1020 | 2,006,528 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `fineFir` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `rally build/check223 46bfd49c60c2 0.223.0 8.1 fineFir`.

![Drooping branch tips on winter firs at 8.1 s, 0.222.0 left and 0.223.0 right](preview/mir-223.png)

</details>

<a id="v224"></a>

## 0.224.0 · Salt exposure from inlet to quay

[![Original and fully enhanced coast](preview/mir-224-before-after.png)](video/mir-224-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-224-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-224.mp4?raw=1)** · 0.223.0 → 0.224.0 · Still at 1.5 s.

Lower wind-battered growth borders taller pockets on the shore. Groups of trees shade the quay while the same surveyed beds control reflected position, height and seasonal colour. Inspect the exposed bank at 0.86 s and the change to the first urban trees at 1.5 and 3.9 s. Follow the reflections under the bridge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.223.0 | 10.0 | 13.4 | 54 / 2108 | 2,479,736 | 395 | 74.1% |
| 0.224.0 | 6.7 | 13.4 | 57 / 2551 | 2,480,432 | 395 | 61.3% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 1.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.223.0 | 1 | 6.6 | 10.0 | 4 / 3340 | 52.0% |
| 0.223.0 | 2 | 10.0 | 13.4 | 54 / 2108 | 74.1% |
| 0.223.0 | 3 | 6.7 | 13.4 | 62 / 2550 | 66.5% |
| 0.224.0 | 1 | 6.7 | 10.1 | 1 / 3050 | 55.3% |
| 0.224.0 | 2 | 9.9 | 16.5 | 75 / 2189 | 76.7% |
| 0.224.0 | 3 | 6.7 | 13.4 | 57 / 2551 | 61.3% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.6 ms (1099 frames) · Medium 10.0 ms (594 frames) · High 20.0 ms (363 frames) · Ultra 13.3 ms (498 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.2 ms with 21 late intervals in 3009. Tier counts {'high': 3009}.

[0.86 s](preview/mir-224-at-0.86.png) · [2.55 s](preview/mir-224-at-2.55.png) · [3.9 s](preview/mir-224-at-3.9.png) · [5.8 s](preview/mir-224-at-5.8.png) · [grove 0.86 s before](preview/mir-224-grove-0.86-0.png) · [grove 0.86 s after](preview/mir-224-grove-0.86-1.png) · [grove 1.5 s before](preview/mir-224-grove-1.5-0.png) · [grove 1.5 s after](preview/mir-224-grove-1.5-1.png) · [grove 3.9 s before](preview/mir-224-grove-3.9-0.png) · [grove 3.9 s after](preview/mir-224-grove-3.9-1.png)

At 1.5 s, 15,788 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 30 registered owners. Counts do not measure total GPU memory.

Projected opaque crown coverage against the bank in a 640 x 360 diagnostic. Counts by camera range below 100 m, 100 to 235 m and beyond 235 m.

| Pose | Before | After |
| --- | --- | --- |
| 0.6 s | 0 / 22559 / 2050 | 0 / 25396 / 1831 |
| 1.5 s | 0 / 7551 / 0 | 0 / 7399 / 0 |
| 2.55 s | 0 / 0 / 0 | 0 / 0 / 0 |
| 3.9 s | 0 / 0 / 0 | 0 / 0 / 0 |

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 16.7, skyBlocks 13.4, reflections 10.1, portLight 13.4, screenTrees 13.3, gableYards 10.1, streetLinks 13.4, baySections 13.3, all 13.4. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.224 on this route · [High pair](preview/mir-224-from-215.png) · [20-second replay](video/mir-224-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.1, 10.1, 13.3, 13.3, 13.4, 16.7 ms. Machine load can differ between passes.

Across both Auto passes 10 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 2 / 2914 | high 2914 | 20,077,836 |
| 40 | 10.0 | 4 / 3344 | high 3344 | 20,077,836 |
| 60 | 13.3 | 31 / 2687 | high 2687 | 20,077,836 |
| 80 | 13.3 | 70 / 3138 | high 3138 | 20,077,836 |
| 100 | 16.7 | 128 / 2052 | high 2052 | 20,077,836 |
| 120 | 13.4 | 64 / 2228 | high 2228 | 20,077,836 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `shorePockets` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check224 b8d77a1ca436 0.224.0 1.5 shorePockets`.

![Salt exposure from inlet to quay at 1.5 s, 0.223.0 left and 0.224.0 right](preview/mir-224.png)

</details>

<a id="v225"></a>

## 0.225.0 · Open courts and offset towers along the canal

[![Original and fully enhanced coast](preview/mir-225-before-after.png)](video/mir-225-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-225-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-225.mp4?raw=1)** · 0.224.0 → 0.225.0 · Still at 9.1 s.

Replaced repeated receding floors with long warehouse spans, narrow offset office towers and low open courts overlooking the marina. The three navigation landmarks retain their profiles. Compare the first roofs at 3.9 s, the tower group at 5.8 s and the marina at 9.1 s. Check the negative space between wings in the flat views.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.224.0 | 10.0 | 16.7 | 104 / 1774 | 1,403,858 | 313 | 85.6% |
| 0.225.0 | 6.8 | 13.4 | 29 / 2334 | 1,319,438 | 316 | 75.9% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 9.1 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 47 changed channels (peak 1). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.224.0 | 1 | 6.6 | 13.3 | 9 / 3085 | 62.5% |
| 0.224.0 | 2 | 10.0 | 16.7 | 104 / 1774 | 85.6% |
| 0.224.0 | 3 | 10.0 | 16.7 | 187 / 1761 | 87.1% |
| 0.225.0 | 1 | 6.8 | 13.4 | 29 / 2334 | 75.9% |
| 0.225.0 | 2 | 6.9 | 13.3 | 26 / 2301 | 71.1% |
| 0.225.0 | 3 | 6.7 | 16.6 | 115 / 2303 | 69.4% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.8 ms (856 frames) · Medium 29.8 ms (234 frames) · High 30.2 ms (206 frames) · Ultra 33.3 ms (225 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 20 ms with 172 late intervals in 1899. Tier counts {'medium': 1059, 'low': 840}.

[3.9 s](preview/mir-225-at-3.9.png) · [5.8 s](preview/mir-225-at-5.8.png) · [7.7 s](preview/mir-225-at-7.7.png) · [11.5 s](preview/mir-225-at-11.5.png) · [clay 3.9 s before](preview/mir-225-clay-3.9-0.png) · [clay 3.9 s after](preview/mir-225-clay-3.9-1.png) · [clay 5.8 s before](preview/mir-225-clay-5.8-0.png) · [clay 5.8 s after](preview/mir-225-clay-5.8-1.png) · [clay 9.1 s before](preview/mir-225-clay-9.1-0.png) · [clay 9.1 s after](preview/mir-225-clay-9.1-1.png) · [outline 3.9 s before](preview/mir-225-outline-3.9-0.png) · [outline 3.9 s after](preview/mir-225-outline-3.9-1.png) · [outline 5.8 s before](preview/mir-225-outline-5.8-0.png) · [outline 5.8 s after](preview/mir-225-outline-5.8-1.png) · [outline 9.1 s before](preview/mir-225-outline-9.1-0.png) · [outline 9.1 s after](preview/mir-225-outline-9.1-1.png)

At 9.1 s, 46,143 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Parcel checks retain the three landmarks and compare both reflected depth tables with and without the roof layer.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 30 registered owners. Counts do not measure total GPU memory.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10.1, skyBlocks 6.7, reflections 9.9, portLight 10, screenTrees 13.2, gableYards 10.1, streetLinks 13.2, baySections 13.3, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.225 on this route · [High pair](preview/mir-225-from-215.png) · [20-second replay](video/mir-225-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.8, 19.9, 16.1, 16.6, 20.0, 19.9 ms. Machine load can differ between passes.

Across both Auto passes 4 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

One Auto repeat was interrupted when a 20-second interval contained no frame samples. It did not produce six valid windows. The tables count the two complete runs and exclude that interrupted attempt.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 33 / 1671 | high 1669, medium 2 | 21,693,348 |
| 40 | 16.5 | 44 / 1362 | medium 538, high 824 | 21,693,956 |
| 60 | 16.7 | 139 / 1902 | high 1902 | 21,693,956 |
| 80 | 16.8 | 182 / 1943 | high 814, medium 600, low 529 | 21,693,956 |
| 100 | 16.7 | 127 / 2060 | low 980, medium 1080 | 21,693,956 |
| 120 | 20.0 | 176 / 2019 | low 1251, medium 768 | 21,693,956 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `blockShape` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check225 e74c72288eb6 0.225.0 9.1 blockShape`.

![Open courts and offset towers along the canal at 9.1 s, 0.224.0 left and 0.225.0 right](preview/mir-225.png)

</details>

<a id="v226"></a>

## 0.226.0 · Room-scale blinds and inset window heads

[![Original and fully enhanced coast](preview/mir-226-before-after.png)](video/mir-226-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-226-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-226.mp4?raw=1)** · 0.225.0 → 0.226.0 · Still at 5.8 s.

Grouped blind heights by floor and occupancy. Recessed the near glazing behind physical heads and sills along the channel. Distant floors filter down to broad bands. Watch bay depth at 3.9 and 5.8 s. Rotate the reflected sky without moving the blinds. Check the far grid for shimmer at 6.5 and 7.7 s.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.225.0 | 6.6 | 6.8 | 1 / 3747 | 1,400,698 | 324 | 34.2% |
| 0.226.0 | 6.6 | 10.0 | 0 / 3578 | 1,407,466 | 327 | 41.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 5.8 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 100 changed channels (peak 1), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.225.0 | 1 | 6.6 | 10.0 | 2 / 3631 | 51.5% |
| 0.225.0 | 2 | 6.6 | 6.8 | 1 / 3747 | 34.2% |
| 0.225.0 | 3 | 6.6 | 6.8 | 0 / 3844 | 33.3% |
| 0.226.0 | 1 | 6.6 | 10.0 | 21 / 3297 | 58.3% |
| 0.226.0 | 2 | 6.6 | 10.0 | 0 / 3578 | 41.6% |
| 0.226.0 | 3 | 6.6 | 10.0 | 1 / 3406 | 41.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 3.4 ms (1147 frames) · Medium 6.7 ms (888 frames) · High 10.0 ms (667 frames) · Ultra 10.0 ms (661 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 79 late intervals in 3247. Tier counts {'high': 2827, 'medium': 420}.

[3.9 s](preview/mir-226-at-3.9.png) · [6.5 s](preview/mir-226-at-6.5.png) · [7.7 s](preview/mir-226-at-7.7.png) · [9.1 s](preview/mir-226-at-9.1.png) · [albedo 3.9 s](preview/mir-226-albedo-3.9.png) · [albedo 5.8 s](preview/mir-226-albedo-5.8.png) · [albedo 6.5 s](preview/mir-226-albedo-6.5.png) · [rooms 3.9 s](preview/mir-226-rooms-3.9.png) · [rooms 5.8 s](preview/mir-226-rooms-5.8.png) · [rooms 6.5 s](preview/mir-226-rooms-6.5.png) · [glints 3.9 s](preview/mir-226-glints-3.9.png) · [glints 5.8 s](preview/mir-226-glints-5.8.png) · [glints 6.5 s](preview/mir-226-glints-6.5.png) · [roughness 3.9 s](preview/mir-226-roughness-3.9.png) · [roughness 5.8 s](preview/mir-226-roughness-5.8.png) · [roughness 6.5 s](preview/mir-226-roughness-6.5.png)

At 5.8 s, 42,837 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast cold repeat in a fresh browser recorded 13 s changed 30 channels, peak 1, first byte 3105549, PNG equality false. Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 30 registered owners. Counts do not measure total GPU memory.

Checked 348 frontage transitions across 167 distinct 12 m boundaries in both directions. The largest difference was 112 pixels over one RGB level and the largest channel change was 112.

Rotating the reflected direction alone at 6.5 s left the isolated room image identical and changed the reflected sky. During the moving pass 33 of 34 samples changed with local reflections.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return: 13 s changed 30 channels, peak 1, first byte 3105549, PNG equality false. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.4, skyBlocks 10.1, reflections 6.8, portLight 6.8, screenTrees 10, gableYards 10, streetLinks 10, baySections 13.4, all 10.1. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.226 on this route · [High pair](preview/mir-226-from-215.png) · [20-second replay](video/mir-226-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.0, 10.1, 10.0, 10.0, 10.0 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 10.0 | 2 / 2987 | high 2987 | 21,764,868 |
| 40 | 10.0 | 3 / 3320 | high 3320 | 21,764,868 |
| 60 | 10.0 | 2 / 3378 | high 3378 | 21,764,868 |
| 80 | 10.0 | 1 / 3205 | high 3205 | 21,764,868 |
| 100 | 10.0 | 1 / 3383 | high 3383 | 21,764,868 |
| 120 | 10.1 | 4 / 2697 | high 2697 | 21,764,868 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `roomGroups` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check226 277ff3098c81 0.226.0 5.8 roomGroups`.

![Room-scale blinds and inset window heads at 5.8 s, 0.225.0 left and 0.226.0 right](preview/mir-226.png)

</details>

<a id="v227"></a>

## 0.227.0 · Sheltered shop walks and loading platforms

[![Original and fully enhanced coast](preview/mir-227-before-after.png)](video/mir-227-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-227-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[coast · 20 s comparison video](video/mir-227.mp4?raw=1)** · 0.226.0 → 0.227.0 · Still at 11.5 s.

Extended the doorway approaches with shaded walks, low planting beds and raised warehouse loading platforms. Each pair of structures leaves a central opening. Trace the service side of the street beneath the towers at 5.8 s and the marina entrances at 9.1 and 11.5 s. Check that the new overhangs cast shadows onto the paths.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.226.0 | 6.6 | 10.1 | 3 / 3083 | 1,259,214 | 308 | 49.5% |
| 0.227.0 | 6.7 | 13.3 | 4 / 2856 | 1,296,366 | 314 | 59.6% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 11.5 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 41.4 → 41.4 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 0 changed channels (peak 0). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.226.0 | 1 | 3.5 | 6.8 | 3 / 3906 | 39.0% |
| 0.226.0 | 2 | 6.6 | 10.1 | 3 / 3083 | 49.5% |
| 0.226.0 | 3 | 13.3 | 16.8 | 296 / 1528 | 93.1% |
| 0.227.0 | 1 | 6.7 | 13.3 | 4 / 2856 | 59.6% |
| 0.227.0 | 2 | 6.6 | 10.0 | 4 / 3634 | 41.8% |
| 0.227.0 | 3 | 6.7 | 13.4 | 39 / 2511 | 64.5% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 6.7 ms (1050 frames) · Medium 10.0 ms (705 frames) · High 13.4 ms (467 frames) · Ultra 13.4 ms (451 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.3 ms with 44 late intervals in 2873. Tier counts {'high': 2873}.

[2.55 s](preview/mir-227-at-2.55.png) · [5.8 s](preview/mir-227-at-5.8.png) · [7.7 s](preview/mir-227-at-7.7.png) · [9.1 s](preview/mir-227-at-9.1.png) · [paving 2.55 s before](preview/mir-227-paving-2.55-0.png) · [paving 2.55 s after](preview/mir-227-paving-2.55-1.png) · [paving 7.7 s before](preview/mir-227-paving-7.7-0.png) · [paving 7.7 s after](preview/mir-227-paving-7.7-1.png) · [paving 9.1 s before](preview/mir-227-paving-9.1-0.png) · [paving 9.1 s after](preview/mir-227-paving-9.1-1.png) · [paving 11.5 s before](preview/mir-227-paving-11.5-0.png) · [paving 11.5 s after](preview/mir-227-paving-11.5-1.png)

At 11.5 s, 498 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Coast held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 30 registered owners. Counts do not measure total GPU memory.

Checked 14 frontage transitions across 7 distinct 12 m boundaries in both directions. The largest difference was 3 pixels over one RGB level and the largest channel change was 80.

Verified 29 clear approaches on the two banks with curbs lowered at the access points. The 11 open squares remain free.

Compared the bank profile with 976 individual mass centres on 169 occupied plots.

After preset and layer cycling, cold return matched exactly. warm return matched exactly. Across 7 layer probes, the largest return differences were 0 input colour channels (peak 0) and 0 final channels (peak 0). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 10, skyBlocks 9.9, reflections 6.8, portLight 10.1, screenTrees 10, gableYards 10.1, streetLinks 10.1, baySections 10, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.227 on this route · [High pair](preview/mir-227-from-215.png) · [20-second replay](video/mir-227-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 10.0, 10.0, 10.0, 13.3, 13.4, 13.4 ms. Machine load can differ between passes.

Across both Auto passes 12 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 26 / 2405 | high 2405 | 21,817,156 |
| 40 | 13.3 | 35 / 2947 | high 2947 | 21,817,156 |
| 60 | 13.3 | 29 / 3061 | high 3061 | 21,817,156 |
| 80 | 13.3 | 19 / 2970 | high 2970 | 21,817,156 |
| 100 | 10.1 | 16 / 3015 | high 3015 | 21,817,156 |
| 120 | 10.0 | 0 / 3148 | high 3148 | 21,817,156 |

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `entranceWalk` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `coast build/check227 30546662762e 0.227.0 11.5 entranceWalk`.

![Sheltered shop walks and loading platforms at 11.5 s, 0.226.0 left and 0.227.0 right](preview/mir-227.png)

</details>

<a id="v228"></a>

## 0.228.0 · Broken reflections at the river edge

[![Original and fully enhanced chase](preview/mir-228-before-after.png)](video/mir-228-before-after.mp4?raw=1)

[Watch the full upgrade](video/mir-228-before-after.mp4?raw=1)

<details>
<summary>Release comparison and measurements</summary>

**[chase · 20 s comparison video](video/mir-228.mp4?raw=1)** · 0.227.0 → 0.228.0 · Still at 7.95 s.

Steered short ripples across the current near irregular banks. Shaded water near the rock foot interrupts the reflected sky. The harbour pass breaks highlights at the pier lines. Follow the right shore from 7.7 to 9.8 s. Compare the shaded water at 16.7 s and the coast near the bridge. Look for reflection breakup without a dark line at the screen edge.

| Version | Median ms | p95 ms | Over budget / intervals | Triangles | Draws | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0.227.0 | 6.8 | 10.1 | 13 / 2369 | 3,108,280 | 267 | 38.8% |
| 0.228.0 | 10.0 | 16.6 | 72 / 1934 | 3,108,280 | 267 | 61.1% |

The new run met the 16.67 ms p95 target on this desktop. Chrome 159.0.8154.113, RTX 2080 Super, fixed High at 1280 × 720. Browser intervals cover 20 s per version after 2 s warm-up. Geometry includes all passes at 7.95 s. CPU measures the whole system. The summary selects the run with the middle p95 for each version. Estimated live immutable 2D texture storage after the checks was 44.3 → 44.3 MiB. This excludes other GPU resources and includes any targets retained after toggling. Return to 7 s preserved state from 4.9, 13 and 16.7 s. All three pixel comparisons matched. Stationary RGBA before and after 40 redraws at the still pose, old and new respectively. 0 changed channels (peak 0), 5332 changed channels (peak 10). Control recovery was tested after those draws.

<details>
<summary>All six High runs in three pairs, AB then BA then AB</summary>

| Version | Pair | Median ms | p95 ms | Over budget / intervals | System CPU |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.227.0 | 1 | 6.7 | 10.0 | 5 / 2707 | 30.5% |
| 0.227.0 | 2 | 10.0 | 16.7 | 161 / 1864 | 65.4% |
| 0.227.0 | 3 | 6.8 | 10.1 | 13 / 2369 | 38.8% |
| 0.228.0 | 1 | 9.9 | 13.4 | 51 / 2186 | 54.7% |
| 0.228.0 | 2 | 10.0 | 16.6 | 72 / 1934 | 61.1% |
| 0.228.0 | 3 | 10.1 | 20.0 | 361 / 1590 | 70.9% |

</details>

Additional preset checks on the new version, p95 intervals after 1 s warm-up, each sampling the full route in 4 s at accelerated playback. Low 10.1 ms (483 frames) · Medium 10.0 ms (584 frames) · High 16.6 ms (358 frames) · Ultra 16.6 ms (381 frames). The normal-speed High runs are above. Normal-speed Auto p95 was 13.4 ms with 25 late intervals in 2211. Tier counts {'high': 2211}.

[7.7 s](preview/mir-228-at-7.7.png) · [8.4 s](preview/mir-228-at-8.4.png) · [9.8 s](preview/mir-228-at-9.8.png) · [16.7 s](preview/mir-228-at-16.7.png) · [without river at 7.95 s](preview/mir-228-without-river-7.95.png) · [without river at 16.7 s](preview/mir-228-without-river-16.7.png) · [Coast at 6.5 s](preview/mir-228-coast-6.5.png) · [Coast at 0.86 s](preview/mir-228-coast-0.86.png) · [Coast at 17 s](preview/mir-228-coast-17.png) · [coast without reflections 6.5](preview/mir-228-coast-without-reflections-6.5.png) · [coast without reflections 17](preview/mir-228-coast-without-reflections-17.png)

At 7.95 s, 79,541 of 518,400 image pixels changed by at least five levels in one RGB channel in the lossless pair. This includes indirect changes from lighting and motion.

Chase cold repeat in a fresh browser recorded 13 s changed 1511 channels, peak 1, first byte 14562, PNG equality false. Chase held stable renderer counts from the second through the 36th original and enhanced round trip. Shutdown called all 88 registered owners. Counts do not measure total GPU memory.

Verified 15,521 linked tree positions and 72,918 ground plants. Largest root distance from the active triangles was 0.000156 m.

After preset and layer cycling, cold return: 13 s changed 1510 channels, peak 1, first byte 14562, PNG equality false. warm return matched exactly. Across 8 layer probes, the largest return differences were 48,125 input colour channels (peak 0.0057373) and 2,586 final channels (peak 1). The probe reads colour and leaves depth unmeasured. Input state equality is checked separately.

Pursuit static series: 0 of 64 redraws varied.

A separate 96-frame replay measured the cost of individual groups. High p95 in milliseconds was all 13.3, crownBudget 13.4, forest 10, river 6.7, light 13.4, motion 10.1, film 13.4, all 13.3. This shorter sequence covers a selected stretch. Physical phones and a production game were not measured.

The public film uses the original switch and all Ultra layers in the same build. The engineering pair below compares consecutive builds in High. The [offline review download](../downloads/make-it-real-gallery.zip?raw=1) is versioned separately.

Compared the live input replay with the 0.215 offline game. All 1,200 steps, 40 camera samples, 77 contacts and the reset matched.

From 0.215 to 0.228 on this route · [High pair](preview/mir-228-from-215.png) · [20-second replay](video/mir-228-from-215.mp4?raw=1)

A second sustained pass in a fresh browser recorded p95 values of 16.7, 16.6, 16.7, 16.7, 13.3, 10.1 ms. Machine load can differ between passes.

Across both Auto passes 7 of 12 windows met the 60 Hz p95 target before rounding. Integrated graphics and phone hardware remain untested for this build.

Two-minute Auto playback in a separate browser returned to the original pose. Each row covers one 20 s interval. The memory column counts instance buffers only.

| End (s) | p95 (ms) | Late / frames | Active tiers | Instance bytes |
| ---: | ---: | ---: | --- | ---: |
| 20 | 13.3 | 18 / 2458 | high 2458 | 76,857,036 |
| 40 | 16.7 | 118 / 1950 | high 1950 | 76,857,036 |
| 60 | 16.6 | 95 / 2042 | high 2042 | 76,857,036 |
| 80 | 16.6 | 92 / 2206 | high 1786, medium 420 | 76,857,036 |
| 100 | 16.7 | 130 / 2090 | high 1430, medium 660 | 76,857,036 |
| 120 | 16.6 | 71 / 2088 | high 2088 | 76,857,036 |

At least one Auto window exceeded 16.67 ms. Sustained 60 Hz remains unconfirmed on this system.

Matched 480 states, cameras and HUD readings. Verified steering, original recovery and the `bankCurrent` control. [Reproduce](../examples/make-it-real/README.md#release-comparisons) with `chase build/check228 f1053f1d15cb 0.228.0 7.95 bankCurrent`.

![Broken reflections at the river edge at 7.95 s, 0.227.0 left and 0.228.0 right](preview/mir-228.png)

</details>
