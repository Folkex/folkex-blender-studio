# Make It Real · interactive graphics

These are original WebGL studies. Each pair uses one clock, one camera and the same simulation state. Images are shown at 960 × 540 per side. The performance figures below measure browser callback intervals on the specified desktop. They include scheduling and refresh effects. They cannot establish GPU time or phone performance.

[Run the examples](../examples/make-it-real/README.md#interactive-review) · [Workflow](../skills/folkex-blender-studio/references/make-it-real.md#interactive-scenes-games-and-web-graphics)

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
