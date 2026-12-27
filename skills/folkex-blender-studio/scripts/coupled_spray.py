# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Local two-way interface, air and spray model for the registered inlet in metres."""

import argparse
import json
import struct
from pathlib import Path

import numpy as np

# One square metre cells, 2 m effective air column, 0.82 m effective wave inertia.
AIR, WATER = 1.225 * 2.0, 1025.0 * 0.82
DT = 1 / 96
NX, NY = 96, 128


def exchange(a, w, dt=DT):
    """Return impulse from the lower air layer to the moving water in N s per cell."""
    rel = a - w
    rate = 0.5 * 1.225 * np.abs(rel[2]) + 0.036 * np.hypot(rel[0], rel[1])
    weights = np.array([0.084, 0.084, 1.0])[:, None, None]
    beta = dt * weights * rate
    return rel * beta / (1 + beta * (1 / AIR + 1 / WATER))


def transfer(a, w, impulse, feedback):
    """Apply a single impulse to the sheet and, in a coupled run, its opposite to the air."""
    w += impulse / WATER
    if feedback:
        a -= impulse / AIR


def deposit(ids, impulses):
    return np.stack([np.bincount(ids, weights=q, minlength=NX * NY).reshape(NY, NX) for q in impulses])


def surface(x, y, t, bands):
    height = 0.0
    for i, (a, b, length, w) in enumerate(bands[:5]):
        k = 2 * np.pi / length
        u = np.clip((5.0 - 0.25 * length) / (0.53 * length), 0, 1)
        amp = 0.94 * w * (1 - u * u * (3.0 - 2 * u))
        height += amp * np.sin(
            k * (a * x - b * y) / np.hypot(a, b) - np.sqrt(9.81 * k) * t + i * 2.456
        )
    return height


def write_wave(source, out, frame, cx, cy, eta):
    # Add the local slope to the prior global moving-pressure wave solution.
    buf = np.fromfile(source / f"wave-{frame:03d}.rgba", dtype="u1").reshape(576, 192, 4)
    sy, sx = np.gradient(eta)
    yy, xx = np.mgrid[0:NY, 0:NX]
    xd = xx + cx - NX // 2
    yd = yy + cy - 94
    z0 = 2 * int(np.floor((-80 - 102 * frame / 24) * 0.5 + 0.5))
    select = (xd % 2 == 0) & (yd % 2 == 0)
    rows = 288 + (-yd[select] - z0) // 2
    cols = 96 + xd[select] // 2
    offsets = np.stack([sx[select] * 5e4, -sy[select] * 5e4, eta[select] * 1e4], axis=-1)
    raw = buf[rows, cols, :3].astype(float) + offsets
    buf[rows, cols, :3] = np.rint(raw).clip(0, 255).astype("u1")
    buf.tofile(out / f"wave-{frame:03d}.rgba")
    return int(((raw[:, :2] < 0) | (raw[:, :2] > 255)).sum())


def wake_image(path, eta, water, foam):
    # Uncompressed bottom-left TGA. R stores the extra height and G stores aeration.
    pix = np.empty((NY, NX, 3), dtype=np.uint8)
    pix[:, :, 2] = np.rint(128 + eta * 4900).clip(0, 255)
    pix[:, :, 1] = np.rint(255 * np.minimum(1, foam) * np.minimum(1, abs(water[2]) * 12 + 0.21))
    pix[:, :, 0] = np.rint(np.abs(water[2]) * 1550).clip(0, 255)
    with path.open("xb") as file:
        file.write(struct.pack("<BBBHHBHHHHBB", 0, 0, 2, 0, 0, 0, 0, 0, NX, NY, 24, 0))
        file.write(pix.tobytes())


def solve(signal, bands, output=None, waves=None, frames=480, n=16000, feedback=True, forcing=True):
    if not 1 <= frames <= 480 or signal.shape != (480, 8) or not np.isfinite(signal).all():
        raise ValueError("Expected the original 480 x 8 flight driver")
    spectrum = np.asarray(bands, dtype=float)
    if (
        spectrum.ndim != 2
        or spectrum.shape[1] != 4
        or not np.isfinite(spectrum).all()
        or np.any(spectrum[:, 2] <= 0)
        or np.any(np.hypot(spectrum[:, 0], spectrum[:, 1]) == 0)
    ):
        raise ValueError("Check wave directions and wavelengths")
    if np.any(signal[:, 4] <= 0) or np.any(signal[:, 7] < 4) or len(bands) < 5 or n < 64:
        raise ValueError("Bad forcing or spectrum")
    rng = np.random.default_rng(10218)
    phase = rng.integers(0, 84, n)
    pos = np.zeros((3, n))
    vel = np.zeros_like(pos)
    age = np.full(n, 100.0)
    mass = np.zeros(n)
    drag = np.zeros(n)
    side = np.where(np.arange(n) % 2 == 0, -1.0, 1.0)
    # Dynamics evolve on a translating window with open inflow. Cells do not follow the jet.
    layer = np.zeros((8, NY, NX))
    rows, cols = np.mgrid[0:NY, 0:NX]
    edge = np.minimum.reduce([cols, rows, NX - 1 - cols, NY - 1 - rows])
    sponge = 0.9 + 0.1 * np.clip(edge / 9, 0, 1)
    log = []
    previous = None
    impact_count = 0
    injected = 0.0
    interface = 0.0
    escaped = 0.0
    deposited = 0.0
    reaction = 0.0
    mismatch = 0.0
    peak = 0.0
    clip = 0
    handle = None
    if output is not None:
        if waves is None or any(
            not (waves / f"wave-{f:03d}.rgba").is_file()
            or (waves / f"wave-{f:03d}.rgba").stat().st_size != 192 * 576 * 4
            for f in range(frames)
        ):
            raise ValueError("Check the aligned forward-pressure wave packets")
        output.mkdir(parents=True, exist_ok=False)
        (output / "waves").mkdir()
        (output / "Interface").mkdir()
        handle = (output / "Spray.mdd").open("xb")
        handle.write(struct.pack(">ii", frames, n))
        (np.arange(frames) / 24).astype(">f4").tofile(handle)
    try:
        for tick in range(-84, 4 * frames - 3):
            time = tick * DT
            j = max(0, tick // 4)
            fraction = (tick % 4) / 4 if tick > 0 else 0
            d = signal[j] * (1 - fraction) + signal[min(j + 1, 479)] * fraction
            px = 72.0 * np.sin(0.425 * time)
            py = 80 + 102 * time
            ax = 30.6 * np.cos(0.425 * time)
            speed = np.hypot(102.0, ax)
            fx, fy = ax / speed, 102.0 / speed
            cx, cy = int(np.rint(px)), int(np.rint(py))
            if previous is not None:
                du, dv = previous[0] - cx, previous[1] - cy
                layer = np.roll(layer, (dv, du), axis=(1, 2))
                if du < 0:
                    layer[:, :, du:] = 0
                elif du > 0:
                    layer[:, :, :du] = 0
                if dv < 0:
                    layer[:, dv:] = 0
            previous = cx, cy
            a, w, eta = layer[0:3], layer[3:6], layer[6]
            x = cols + (cx - NX // 2 - px)
            y = rows + (cy - 94 - py)
            u = fy * x - fx * y
            back = -fx * x - fy * y
            bank = 0.397 * np.sin(0.68 * time + 0.23)
            power = np.clip(
                (0.71 + 0.036 * np.where(u < 0, d[0], d[1]))
                * np.sqrt(d[4] / 530)
                * np.sqrt(5.4 / np.maximum(2.0, d[7] + u * np.sin(bank))),
                0.5,
                1.65,
            )
            jets = np.exp(-0.5 * ((np.abs(u) - 4.8) / 1.85) ** 2 - 0.5 * ((back - 6.1) / 4.2) ** 2)
            jet = power * jets * float(forcing)
            # Gas under the wings drives two impinging streaks. Relax to the prescribed far field.
            cross = jet * np.tanh(u) * 14.5
            a[0] += 0.205 * (d[2] + fy * cross - fx * jet * 8.0 - a[0])
            a[1] += 0.205 * (-d[3] - fx * cross - fy * jet * 8.0 - a[1])
            a[2] += 0.205 * (-27.0 * jet - a[2])
            # Explicit weak diffusion and an upwind transport of lower-layer velocity.
            for k, axis in ((0, 2), (1, 1)):
                fraction = (DT * a[k]).clip(-0.5, 0.5)
                a += np.maximum(fraction, 0) * (np.roll(a, 1, axis) - a) + np.maximum(-fraction, 0) * (
                    np.roll(a, -1, axis) - a
                )
            force = exchange(a, w)
            interface += np.abs(force[2]).sum()
            transfer(a, w, force, feedback)
            layer[7] *= 0.968
            layer[7] += np.maximum(0, -force[2] - 0.32) * 0.048
            # Gravity waves on a finite-inertia sheet. The original long swell is sampled separately.
            lap = eta[2:, 1:-1] + eta[:-2, 1:-1] + eta[1:-1, 2:] + eta[1:-1, :-2] - 4 * eta[1:-1, 1:-1]
            w[2, 1:-1, 1:-1] += DT * 9.81 * 0.82 * lap
            w *= 0.994
            eta += w[2] * DT
            layer *= sponge

            def indices(xx, yy):
                return (np.rint(yy).astype(int) - cy + 94).clip(0, NY - 1) * NX + (
                    np.rint(xx).astype(int) - cx + NX // 2
                ).clip(0, NX - 1)

            # Each parcel is a weighted cloud of drops. Sample the actual wave crest on release.
            idx = np.flatnonzero((tick + phase) % 84 == 0)
            m = len(idx)
            noise, radius, broad, kick, dice, depth = rng.random((6, m))
            burst = np.sin(time * 46 + 0.82 * side[idx]) + 0.6 * np.sin(93 * time + 2 * side[idx])
            tip = side[idx] * (4.6 + 2.8 * (noise - 0.5) + burst * 0.53)
            tail = 4.8 + depth * 4.1
            xx = px + fy * tip - fx * tail
            yy = py - fx * tip - fy * tail
            src = indices(xx, yy)
            crest = surface(xx, yy, time, bands) + eta.ravel()[src]
            wind = a.reshape(3, -1)[:, src]
            water = w.reshape(3, -1)[:, src]
            shear = np.hypot(*(wind - water)[:2])
            energy = np.maximum(0, -(wind - water)[2]) + 0.25 * shear
            amp = np.clip((energy - 2.5) / 17.0, 0, 1.65) * np.clip(
                0.95 + 0.28 * burst + 0.28 * crest, 0.32, 1.5
            )
            select = (dice < np.clip(amp * 1.12, 0.0, 0.975)) & forcing
            age[idx] = 100.0
            age[idx[select]] = 0.0
            pos[:, idx] = np.array([xx, yy, crest + 0.045])
            lift = (3.6 + 12.1 * broad**2) * np.sqrt(amp)
            outward = side[idx] * (1.5 + kick * 11.0) * np.sqrt(amp)
            rear = 2.0 + 7 * depth
            vel[:, idx] = water + np.array([fy * outward - fx * rear, -fx * outward - fy * rear, lift])
            mass[idx] = (0.00045 + 0.0014 * radius**2) * 16000 / n
            drag[idx] = 1.05 + 4.0 * (1 - radius)
            launch = mass[idx] * (vel[:, idx] - water)
            recoil = deposit(src[select], launch[:, select])
            w -= recoil / WATER
            injected += mass[idx[select]].sum()
            live = np.flatnonzero(age < 0.64)
            dest = indices(*pos[:2, live])
            # Analytic slip drag. Apply the opposite impulse to the sampled air cells.
            gas = a.reshape(3, -1)[:, dest].copy()
            gas[2] *= np.exp(-np.maximum(0, pos[2, live]) / 0.55)
            dv = (gas - vel[:, live]) * (-np.expm1(-drag[live] * DT))
            impulse = dv * mass[live]
            feedback_grid = deposit(dest, impulse)
            if feedback:
                a -= feedback_grid / AIR
                mismatch = max(
                    mismatch, float(abs(impulse.sum(axis=1) - feedback_grid.sum(axis=(1, 2))).max())
                )
            reaction += np.linalg.norm(impulse, axis=0).sum()
            vel[:, live] += dv
            vel[2, live] -= 9.81 * DT
            pos[:, live] += vel[:, live] * DT
            age[live] += DT
            hit = pos[2, live] <= surface(*pos[:2, live], time, bands) + eta.ravel()[dest]
            escaped += mass[live[~hit & (age[live] >= 0.64)]].sum()
            if hit.any():
                done = live[hit]
                place = dest[hit]
                returned = mass[done] * (vel[:, done] - w.reshape(3, -1)[:, place])
                w += deposit(place, returned) / WATER
                age[done] = 100.0
                impact_count += len(done)
                deposited += mass[done].sum()
            peak = max(peak, float(np.max(np.abs(eta))))
            if tick < 0 or tick % 4:
                continue
            if not np.isfinite(layer).all() or not np.isfinite(pos).all() or peak > 0.2:
                raise RuntimeError("Unstable interface")
            record = pos.copy()
            record[2, age >= 0.43] = -4
            active = age < 0.43
            if handle:
                record.T.astype(">f4").tofile(handle)
                wake_image(output / "Interface" / f"Wake-{j + 1:04d}.tga", eta, w, layer[7])
                clip += write_wave(waves, output / "waves", j, cx, cy, eta)
            log.append(
                [
                    j,
                    int(active.sum()),
                    float(np.max(abs(eta))),
                    float(np.min(a[2])),
                    float(pos[2, active].mean()) if active.any() else 0.0,
                    float(np.sum(w[2] ** 2)),
                ]
            )
    finally:
        if handle:
            handle.close()
    report = dict(
        frames=len(log),
        feedback=feedback,
        forced=forcing,
        substeps=4,
        parcels=n,
        returned=impact_count,
        emitted_kg=float(injected),
        deposited_kg=float(deposited),
        outside_lifetime_kg=float(escaped),
        live_kg=float(mass[age < 0.64].sum()),
        normal_exchange_Ns=float(interface),
        drag_exchange_Ns=float(reaction),
        peak_interface_m=peak,
        packed_slope_clips=clip,
        max_drag_scatter_residual_Ns=mismatch if feedback else None,
        columns=[
            "frame",
            "visible",
            "peak_interface_m",
            "min_vertical_air_m_s",
            "mean_visible_height_m",
            "vertical_water_speed_squared_sum",
        ],
        values=log,
    )
    if output is not None:
        (output / "exchange.json").write_text(json.dumps(report, indent=2))
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("signal", "film", "waves", "output"):
        parser.add_argument(name, type=Path)
    parser.add_argument("--frames", type=int, default=480)
    parser.add_argument("--open-loop", action="store_true")
    opt = parser.parse_args()
    if opt.signal.stat().st_size != 480 * 8 * 4:
        raise ValueError("Expected 480 single-precision driver rows")
    result = solve(
        np.fromfile(opt.signal, "<f4").reshape(480, 8),
        json.loads(opt.film.read_text())["bands"],
        opt.output,
        opt.waves,
        opt.frames,
        feedback=not opt.open_loop,
    )
    print({k: v for k, v in result.items() if k != "values"})
