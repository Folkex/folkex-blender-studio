# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Project a four-ray solar bundle through the evaluated Littoral bank."""

import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cfd import Program
from entrainment import ready

W, H = 1200, 1400
DX = 0.02
X0, Y0 = 52.0, 122.0


def optics(cosine, ior=1.333):
    """Scalar reference for the CUDA unpolarised transmittance."""
    if not 0 <= cosine <= 1 or ior <= 1:
        raise ValueError("Invalid water interface")
    ct = (1 - (1 - cosine * cosine) / (ior * ior)) ** 0.5
    s = (cosine - ior * ct) / (cosine + ior * ct)
    p = (ior * cosine - ct) / (ior * cosine + ct)
    return ct, 1 - 0.5 * (s * s + p * p)


def rock_faces(src):
    for name, matrix in json.loads((src / "Stones.json").read_text()):
        if name[-2:] not in ("01", "03"):
            raise ValueError(name)
        with np.load(src / ("Stone" + name[-2:] + ".npz")) as data:
            transform = np.asarray(matrix, dtype="f4")
            vertices = data["verts"] @ transform[:3, :3].T + transform[:3, 3]
            if (vertices.min(0) > [76.0, 150.0, 12.0]).any() or (
                vertices.max(0) < [52.0, 122.0, -16.0]
            ).any():
                continue
            yield vertices[data["tris"]].astype("f4")


def slopes(z, phase):
    import cv2

    h = cv2.GaussianBlur(np.maximum(z, -3.19), (0, 0), 1.35)
    gy, gx = np.gradient(h, DX)
    # Millimetre waves affect only the light normals. The liquid mesh remains unchanged.
    y, x = np.ogrid[:H, :W]
    for dx, dy, amp, angle in (
        (42.0, -17.0, 0.00087, 1.4),
        (-23.0, 29.0, 0.00143, 3.25),
        (16.0, 18.0, 0.00158, 0.17),
    ):
        k = np.hypot(dx, dy)
        omega = np.sqrt(9.81 * k + 0.072 / 998 * k**3)
        wave = amp * np.cos((x * dx + y * dy) * DX - phase * omega + angle)
        gx += wave * dx
        gy += wave * dy
    return np.stack((gx, gy)).astype("f4")


def bake(src, d):
    import cv2
    import torch

    cv2.setNumThreads(3)
    folder = d / "Surface"
    sun = json.loads((folder / "Sun.json").read_text())
    light = sun["incoming"]
    if light[2] >= 0 or abs(np.linalg.norm(light) - 1) > 0.001:
        raise ValueError("Expected a downward sun")
    values = dict(
        W=W, H=H, DX=DX, X0=X0, Y0=Y0, LX=light[0], LY=light[1], LZ=light[2], SUN=sun["angle"]
    )
    defines = "".join(
        f"#define {k} ({v}" + ("f" if type(v) == float else "") + ")\n" for k, v in values.items()
    )
    pr = Program(defines, caustics=True)
    new = lambda *s: torch.zeros(s, device="cuda", dtype=torch.float32)
    water, bed, white, lightmap = [new(H, W) for _ in range(4)]
    slope = new(2, H, W)
    vertices = new(1000000, 3, 3)
    count = torch.zeros(1, device="cuda", dtype=torch.int32)
    raster = pr.kernel("upper", len(vertices), vertices, bed, count)
    upper = pr.kernel("upper", len(vertices), vertices, water, count)
    focus = pr.kernel("focus", W * H, water, bed, slope, white, lightmap)

    def draw(tri, kernel):
        if not np.isfinite(tri).all():
            raise ValueError("Invalid triangles")
        for sub in range(0, len(tri), len(vertices)):
            batch = tri[sub : sub + len(vertices)]
            vertices[: len(batch)].copy_(torch.from_numpy(np.ascontiguousarray(batch)))
            count.fill_(len(batch))
            kernel()

    draw(np.load(folder / "Bed.npy"), raster)
    for tri in rock_faces(src):
        draw(tri, raster)
    bed -= 64.0
    receiver = bed.cpu().numpy()
    if np.any(receiver < -20.0):
        raise ArithmeticError("Receiver holes")
    target = d / "Light"
    target.mkdir(exist_ok=False)
    height = d / "Heights"
    height.mkdir(exist_ok=False)

    def save(name, buf):
        if not cv2.imwrite(
            str(target / name), np.ascontiguousarray(buf[::-1]), [cv2.IMWRITE_PNG_COMPRESSION, 3]
        ):
            raise IOError(name)

    save("Receiver.png", np.clip((receiver + 16.0) / 32.0 * 65535 + 0.5, 0, 65535).astype("u2"))
    np.save(height / "Bed.npy", receiver)
    t0 = time.time()
    stats = []
    for f in range(1, 481):
        path = folder / f"Top-{f:04}.npy"
        ready(path)
        water.zero_()
        draw(np.load(path), upper)
        water -= 64.0
        z = water.cpu().numpy()
        a = cv2.imread(str(src / f"Surface/White/White-{f:04}.png"), cv2.IMREAD_GRAYSCALE)
        if a.shape != (384, 320):
            raise ValueError("Whitewater map")
        white.copy_(
            torch.from_numpy(
                cv2.resize(a[::-1][28:308, 40:280], (W, H), interpolation=cv2.INTER_LINEAR).astype(
                    "f4"
                )
                / 255
            )
        )
        slope.copy_(torch.from_numpy(slopes(z, (f - 1) / 24)))
        lightmap.zero_()
        focus()
        flux = lightmap.cpu().numpy()
        if not np.isfinite(flux).all() or flux.min() < 0:
            raise ArithmeticError("Nonfinite flux")
        flux = cv2.GaussianBlur(flux, (0, 0), 0.84)
        flux[receiver > z - 0.022] = 0
        signal = np.sqrt(np.clip(flux / 2.0, 0, 1))
        save(f"Focus-{f:04}.png", (signal * 255 + 0.5).astype("u1"))
        # Signed heights in 0.25 mm increments for free-surface contact tests.
        tmp = height / "frame.npy"
        np.save(tmp, (np.clip(z, -8.0, 8.0) * 4000).round().astype("i2"))
        tmp.rename(height / f"Z-{f:04}.npy")
        stats.append(
            [
                f,
                int((flux > 0.003).sum()),
                round(float(flux.max()), 6),
                round(float(flux.sum()), 4),
                int((flux >= 2).sum()),
            ]
        )
        if f == 1 or f % 24 == 0:
            print(stats[-1], round(time.time() - t0, 1), flush=True)
    pr.close()
    (target / "Light.json").write_text(
        json.dumps(
            dict(
                sun=sun,
                dimensions=[W, H],
                metres_per_texel=DX,
                columns=["frame", "lit", "peak", "sum", "clipped"],
                values=stats,
            )
        )
    )
    print("PASS 480 maps")


if __name__ == "__main__":
    bake(Path(sys.argv[1]), Path(sys.argv[2]))
