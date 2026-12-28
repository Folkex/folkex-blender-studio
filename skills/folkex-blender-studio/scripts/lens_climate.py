# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Compose registered two-plane focus, breathing and condensate on the locked flight."""

import hashlib
import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lens_optics import (
    HEIGHT,
    MIDDLE,
    WIDTH,
    apply,
    film,
    height_field,
    opencv,
    optics,
    save,
)
from lens_spray import COUNT, FPS

SIZE = (WIDTH, HEIGHT)
LINEAR = (np.arange(256, dtype="f4") / 255) ** 2.2


def disk(radius):
    size = int(np.ceil(radius + 0.5))
    y, x = np.mgrid[-size : size + 1, -size : size + 1]
    k = np.clip(radius + 0.5 - np.hypot(x, y), 0.0, 1.0)
    if radius < 0:
        raise ValueError("Negative pupil")
    return (k / k.sum()).astype("f4")


def encode(a):
    return np.rint(np.clip(a, 0.0, 1.0) ** (1.0 / 2.2) * 255).astype("u1")


def defocus(img, radius):
    if radius < 0.51:
        return img
    cv = opencv()
    scale = 2 if radius > 5 else 1
    a = LINEAR[img]
    if scale > 1:
        a = cv.resize(a, (WIDTH // scale, HEIGHT // scale), interpolation=cv.INTER_AREA)
    # Expand the clipped specular highlights a little before integrating the pupil.
    peaks = np.clip((a[:, :, 2] - 0.84) * 6, 0, 1)
    a *= 1.0 + 0.72 * min(1.0, radius / 10) ** 2 * peaks[:, :, None] ** 3
    soft = cv.filter2D(a, -1, disk(radius / scale))
    if scale > 1:
        soft = cv.resize(soft, SIZE, interpolation=cv.INTER_CUBIC)
    return encode(soft)


def breathe(img, scale):
    if scale == 1:
        return img
    if not 1 <= scale < 1.10:
        raise ValueError("Expected modest inward breathing")
    cv = opencv()
    matrix = cv.getRotationMatrix2D(tuple(MIDDLE), 0.0, scale)
    return cv.warpAffine(img, matrix, SIZE, flags=cv.INTER_CUBIC, borderMode=cv.BORDER_REPLICATE)


def texture():
    """Fixed nucleation sites. Density and brightness change continuously with local mass."""
    cv = opencv()
    rng = np.random.default_rng(23764)

    def noise(h, w):
        return cv.resize(rng.normal(size=(h, w)).astype("f4"), SIZE, interpolation=cv.INTER_CUBIC)

    grain = 0.10 * noise(69, 123) + 0.16 * noise(195, 348) + 0.09 * noise(HEIGHT, WIDTH)
    small = rng.uniform(size=(HEIGHT, WIDTH)).astype("f4")
    beads = cv.GaussianBlur(np.clip(small - 0.986, 0, 0.014) * 450, (0, 0), 0.87)
    speck = cv.Sobel(beads, cv.CV_32F, 1, 0) + cv.Sobel(beads, cv.CV_32F, 0, 1)
    return grain, beads, speck


def scatter(img, mass, pull, scale, patterns, *, scene_linear=False):
    cv = opencv()
    overlay = np.zeros((HEIGHT, WIDTH, 4), "f4" if scene_linear else "u1")
    if np.max(mass) < 0.12:
        return overlay
    grain, beads, speck = patterns
    strength = np.clip(cv.resize(mass, SIZE, interpolation=cv.INTER_CUBIC), 0, 100)
    # Optical depth is estimated from the film mass on the same physical pane.
    depth = strength * (0.019 + 0.006 * pull) * np.maximum(0.3, 1.0 + grain + 0.39 * beads)
    light = 1 - np.exp(-depth)
    blur = 2.15 - pull * 1.43
    light = cv.GaussianBlur(light, (0, 0), blur)
    light = np.clip(breathe(light, scale), 0, 0.91)
    if light.max() < 1 / 510:
        return overlay
    highlights = breathe(cv.GaussianBlur(speck, (0, 0), blur), scale)
    # Broad forward scattering picks up the moving sun, water and exhaust on the source plate.
    low = cv.resize(img, (160, 90), interpolation=cv.INTER_AREA)
    bgr = low if scene_linear else LINEAR[low]
    close = cv.GaussianBlur(bgr, (0, 0), 1.9)
    broad = cv.GaussianBlur(bgr, (0, 0), 12.0)
    airlight = bgr[:23].mean((0, 1)) * np.array([1.03, 1.02, 0.96], "f4")
    diffuse = 0.41 * close + 0.265 * broad + 0.325 * airlight[None, None, :]
    scatter = cv.resize(diffuse, SIZE, interpolation=cv.INTER_CUBIC)
    scatter += 0.064 * highlights[:, :, None]
    if scene_linear:
        overlay[:, :, :3] = np.maximum(scatter,0) * light[:, :, None]
        overlay[:, :, 3] = light
        return overlay
    overlay[:, :, :3] = encode(scatter)
    overlay[:, :, 3] = np.rint(light * 255).astype("u1")
    overlay[overlay[:, :, 3] == 0, :3] = 0
    return overlay


def open_film(source, name):
    cv = opencv()
    path = source / f"Final/{name}.mp4"
    check = json.loads((source / "Final/Checks.json").read_text())["videos"][name]
    if hashlib.sha256(path.read_bytes()).hexdigest() != check["sha256"]:
        raise ValueError("Flight checksum")
    v = cv.VideoCapture(str(path))
    if [
        v.get(key)
        for key in (
            cv.CAP_PROP_FRAME_COUNT,
            cv.CAP_PROP_FPS,
            cv.CAP_PROP_FRAME_WIDTH,
            cv.CAP_PROP_FRAME_HEIGHT,
        )
    ] != [COUNT, FPS, *SIZE]:
        raise ValueError("Plate registration")
    return v


def render(source, d, only=(), framing_test=False):
    cv = opencv()
    cv.setNumThreads(3)
    parent = source / "Slipstream"
    controls = json.loads((d / "Focus.json").read_text())["values"]
    dew = {
        n: np.load(d / (n + ".npy"), mmap_mode="r", allow_pickle=False)
        for n in ["Dew", "NoHeat", "NoFlow"]
    }
    fork = json.loads((d / "Dew.json").read_text())["fork_after_frame"]
    if len(controls) != COUNT or any(v.shape != (COUNT, 180, 320) for v in dew.values()):
        raise ValueError("Missing controls")
    baseline = open_film(parent, "After")
    dry = open_film(parent, "Previous-After")
    root = d / "Preview" if only else d
    if framing_test:
        if only:
            raise ValueError("Choose a preview or a framing test")
        only = range(201, 273)
        (d / "Fixed").mkdir(exist_ok=True)
    for n in ("Focus", "Veil", "Output", "NoHeat", "NoFlow"):
        (root / n).mkdir(exist_ok=True, parents=True)
    pond = np.zeros((HEIGHT, WIDTH), "f4")
    patterns = texture()
    cache = np.load(parent / "Wet.npz", allow_pickle=False)
    audit = []
    for i, ctrl in enumerate(controls):
        f = i + 1
        if ctrl[0] != f:
            raise ValueError("Invalid focus record")
        if only and f > max(only):
            break
        if not dry.grab() or not baseline.grab():
            raise IOError(f"Flight decode {f}")
        film(pond, cache[f"film{f}"])
        if only and f not in only:
            continue
        ok, clean = dry.retrieve()
        ok2, previous = baseline.retrieve()
        if not ok or not ok2:
            raise OSError(f)
        near, _, scale, radius = ctrl[8:12]
        # Keep the exact Slipstream frame at the far stop. For a pull, resolve the
        # original dry plate and refracting caps separately, never blur a flattened shot.
        sharp = previous
        if near > 0:
            h, field = height_field(cache[f"beads{f}"], pond)
            layer, _, _ = optics(clean, h, field, near)
            composite = apply(defocus(clean, radius), layer)
            # Smooth entry into the uncompressed layer reconstruction.
            if near < 0.045:
                composite = cv.addWeighted(previous, 1 - near / 0.045, composite, near / 0.045, 0.0)
            sharp = breathe(composite, scale)
        if framing_test:
            # Isolate magnification alone. Keep the same aperture radius and focus decision.
            fixed = composite if near > 0 else previous
            veil = scatter(fixed, dew["Dew"][i], near, 1.0, patterns)
            save(d / f"Fixed/Fixed-{f:04}.png", apply(fixed, veil))
            continue
        screen = scatter(sharp, dew["Dew"][i], near, scale, patterns)
        final = apply(sharp, screen)
        if only:
            save(root / f"Before-{f:04}.png", previous)
        save(root / f"Focus/Focus-{f:04}.png", sharp)
        save(root / f"Veil/Veil-{f:04}.png", screen)
        save(root / f"Output/Output-{f:04}.png", final)
        if fork <= f < fork + 96:
            for mode in ("NoHeat", "NoFlow"):
                fog = scatter(sharp, dew[mode][i], near, scale, patterns)
                save(root / f"{mode}/{mode}-{f:04}.png", apply(sharp, fog))
        audit.append(
            [
                f,
                near,
                float(screen[:, :, 3].mean() / 255),
                float(cv.absdiff(previous, sharp).mean()),
                float(cv.absdiff(sharp, final).mean()),
            ]
        )
        if f % 40 == 0 or only:
            print("Frame", *np.round(audit[-1], 4), flush=True)
    baseline.release()
    dry.release()
    cache.close()
    if not framing_test:
        (root / "Composites.json").write_text(json.dumps(audit))


if __name__ == "__main__":
    framing = sys.argv[3:] == ["--framing-test"]
    render(
        Path(sys.argv[1]), Path(sys.argv[2]), () if framing else list(map(int, sys.argv[3:])), framing
    )
