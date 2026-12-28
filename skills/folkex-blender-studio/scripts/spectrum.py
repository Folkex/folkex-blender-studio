# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Three-band sun transport on the registered Littoral bank."""

import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from caustic import DX, H, W, slopes
from cfd import Program

WAVELENGTHS = (650, 550, 450)
# Water-like reference indices and art-directed per-metre effective extinction.
INDICES = (1.331, 1.334, 1.340)
LOSS = (0.52, 0.255, 0.17)


def shift(cosine, depth):
    """Horizontal offsets of a collimated bundle under a flat interface, in metres."""
    if not (0 <= cosine <= 1 and depth >= 0):
        raise ValueError("Invalid incidence or depth")
    sine = np.sqrt(1.0 - cosine * cosine) / np.array(INDICES)
    return depth * sine / np.sqrt(1.0 - sine * sine)


def bake(parent, d):
    import cv2
    import torch

    cv2.setNumThreads(2)
    meta = json.loads((parent / "Light/Light.json").read_text())
    sun = meta["sun"]
    if (
        len(meta["values"]) != 480
        or meta["dimensions"] != [W, H]
        or meta["metres_per_texel"] != DX
        or sun != json.loads((parent / "Surface/Sun.json").read_text())
    ):
        raise ValueError("Review the original Littoral light bake")
    x, y, z = sun["incoming"]
    if z >= 0 or abs(np.linalg.norm([x, y, z]) - 1) > 0.001:
        raise ValueError("Expected downward sun")
    params = dict(W=W, H=H, DX=DX, X0=52.0, Y0=122.0, LX=x, LY=y, LZ=z, SUN=sun["angle"])
    for i in range(3):
        params["REF" + str(i)] = INDICES[i]
        params["LOSS" + str(i)] = LOSS[i]
    defines = "#define PRISM 1\n" + "".join(
        f"#define {k} ({v}" + ("f" if type(v) == float else "") + ")\n" for k, v in params.items()
    )
    pr = Program(defines, caustics=True)
    bed = np.load(parent / "Heights/Bed.npy")
    if bed.shape != (H, W) or not np.isfinite(bed).all():
        raise ValueError("Receiver")
    gpu = torch.as_tensor(bed, device="cuda", dtype=torch.float32)

    def alloc(*s):
        return torch.zeros(s, device="cuda", dtype=torch.float32)

    surface, normal, white, hits = alloc(H, W), alloc(2, H, W), alloc(H, W), alloc(3, H, W)
    cast = pr.kernel("focus", 3 * H * W, surface, gpu, normal, white, hits)
    out = d / "Bands"
    out.mkdir(exist_ok=False)
    stats = []
    start = time.monotonic()
    try:
        for k in range(1, 481):
            h = np.load(parent / f"Heights/Z-{k:04}.npy").astype("f4") * 0.00025
            a = cv2.imread(str(parent.parent / f"Spindrift/Surface/White/White-{k:04}.png"), 0)
            if h.shape != bed.shape or a is None or a.shape != (384, 320):
                raise ValueError(f"Wave frame {k}")
            surface.copy_(torch.from_numpy(h))
            normal.copy_(torch.from_numpy(slopes(h, (k - 1) / 24)))
            white.copy_(
                torch.from_numpy(
                    cv2.resize(a[::-1][28:308, 40:280], (W, H), interpolation=cv2.INTER_LINEAR).astype(
                        "f4"
                    )
                    / 255
                )
            )
            hits.zero_()
            cast()
            flux = hits.cpu().numpy()
            if not np.isfinite(flux).all() or flux.min() < 0:
                raise ArithmeticError("Bad flux")
            for channel in flux:
                cv2.GaussianBlur(channel, (0, 0), 0.84, dst=channel)
            flux[:, bed > h - 0.022] = 0
            rgb = np.rint(np.sqrt(np.clip(flux * 0.5, 0.0, 1.0)) * 255).astype("u1")
            if not cv2.imwrite(
                str(out / f"Bands-{k:04}.png"),
                np.ascontiguousarray(rgb[::-1, ::-1, :].transpose(1, 2, 0)),
                [cv2.IMWRITE_PNG_COMPRESSION, 2],
            ):
                raise IOError(k)
            stats.append(
                [
                    k,
                    *flux.sum((1, 2), dtype="f8").round(4).tolist(),
                    int((rgb[0] != rgb[2]).sum()),
                    int((flux >= 2).sum()),
                ]
            )
            if k == 1 or k % 24 == 0:
                print(stats[-1], round(time.monotonic() - start, 2), flush=True)
    finally:
        pr.close()
    if not all(r[4] for r in stats):
        raise ArithmeticError("No spectral separation")
    (out / "Bake.json").write_text(
        json.dumps(
            dict(
                wavelengths_nm=WAVELENGTHS,
                indices=INDICES,
                loss_per_metre=LOSS,
                sun=sun,
                columns=["frame", "r", "g", "b", "different_rb", "saturated_channels"],
                values=stats,
            )
        )
    )
    print("PASS 480 band maps")


if __name__ == "__main__":
    bake(Path(sys.argv[1]), Path(sys.argv[2]))
