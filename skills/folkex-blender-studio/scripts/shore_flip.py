# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Local MAC / FLIP shoreline solver. Export density, impacts and diagnostics for each film frame."""

import argparse
import importlib.util
import json
import time
from pathlib import Path

import numpy as np

_spec = importlib.util.spec_from_file_location(
    "folkex_cfd", Path(__file__).resolve().with_name("cfd.py")
)
_cfd = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_cfd)
Program = _cfd.Program

DX = 0.2
DIMS = (40, 192, 160)
CAP = 65536


def seed(mask, seed=281, *, fine=False):
    """Eight stratified particles per wet cell with a repeatable jitter."""
    if (
        mask.shape != (tuple(2 * k for k in DIMS) if fine else DIMS)
        or mask.dtype != np.uint8
        or np.max(mask) > 2
    ):
        raise ValueError("Unexpected obstacle mask")
    if any(np.any(np.take(mask, k, axis=a) == 0) for a in range(3) for k in (0, -1)):
        raise ValueError("Require solid outer cells")
    cells = np.argwhere(mask[: 32 if fine else 16] == 0)[:, ::-1].astype("f4")
    if len(cells) < 100:
        raise ValueError("No body of water")
    steps = np.indices((2, 2, 2)).reshape(3, 8).T.astype("f4")
    p = cells[:, None, :] + steps[None, :, :] * 0.5 + 0.25
    p += 0.16 * (np.random.default_rng(seed).random(p.shape, dtype="f4") - 0.5)
    return np.ascontiguousarray(p.reshape(-1, 3))


def validate(frames, warm, steps, iterations, blend):
    if not (
        1 <= frames <= 480
        and 0 <= warm <= 240
        and 2 <= steps <= 8
        and 4 <= iterations <= 128
        and 0 <= blend <= 1
    ):
        raise ValueError("Check duration, particle transfer and pressure settings")
    if any(type(i) is not int for i in (frames, warm, steps, iterations)):
        raise ValueError("Expected integer counts")


def geometry(bank, fine=False):
    scale = 2 if fine else 1
    with np.load(bank, allow_pickle=False) as obs:
        mask = obs["mask"]
        distance = obs["rock_sdf"]
        if (
            distance.shape != tuple(scale * v for v in DIMS)
            or distance.dtype != np.float32
            or not np.isfinite(distance).all()
            or obs["dx"].shape != ()
            or obs["dx"] != DX / scale
        ):
            raise ValueError("Check rock field")
        if (
            obs["origin"].shape != (3,)
            or not np.allclose(obs["origin"], [48, 119.2, -3.2], atol=1.0e-5, rtol=0.0)
            or (mask == 2).sum() < 20
        ):
            raise ValueError("Check registration and rock geometry")
    return mask, distance, seed(mask, fine=fine)


def solve(bank, out, frames=480, warm=120, steps=3, iterations=26, blend=0.94, fine=False):
    validate(frames, warm, steps, iterations, blend)
    if out.exists():
        raise FileExistsError(out)
    mask, distance, initial = geometry(bank, fine)
    dx = DX / 2 if fine else DX
    cap = CAP * 16 if fine else CAP
    if fine and steps < 5:
        raise ValueError("The fine grid needs at least five steps per frame")
    import torch

    points = len(initial)
    n = int(np.prod(mask.shape))
    defs = f"#define NP {points}\n#define NX {mask.shape[2]}\n#define NY {mask.shape[1]}\n#define NZ {mask.shape[0]}\n#define MAXHIT {cap}\n#define DT {1 / (steps * 24):.10f}f\n#define DX {dx}f\n#define FLIP_RATIO {blend:.8f}f\n"
    program = Program(defs, shore=True)
    out.mkdir(parents=True, exist_ok=False)
    t = time.time()
    print("Launch", points, n, flush=True)

    def gpu(a):
        return torch.from_numpy(np.ascontiguousarray(a)).cuda()

    def empty(size, t=torch.float32):
        return torch.empty(size, dtype=t, device="cuda")

    pos = gpu(initial)
    vel = torch.zeros_like(pos)
    solid = gpu(mask)
    sdf = gpu(distance.astype("f4"))
    mass = empty(4 * n)
    mom = empty(3 * n)
    old = empty(3 * n)
    step = empty(3 * n)
    ext = empty(3 * n)
    fill = empty(n, torch.uint8)
    valid = empty(3 * n, torch.uint8)
    pressure = empty(n).zero_()
    rhs = empty(n)
    after = empty(n)
    count = empty(2, torch.int32)
    events = empty((cap, 8))
    scatter = program.kernel("scatter", points, pos, vel, mass, mom)
    forces = program.kernel("forces", n, solid, mass, mom, old, step, fill, pressure, timed=True)
    divergence = program.kernel("divergence", n, fill, step, rhs)
    check = program.kernel("divergence", n, fill, step, after)
    relax = program.kernel("relax", n // 2, solid, fill, rhs, pressure, timed=True)
    project = program.kernel("project", n, solid, fill, pressure, step, valid)
    extend = program.kernel("extend", n, valid, step, ext)
    gather = program.kernel("gather", points, pos, vel, solid, sdf, old, ext, mass, count, events)
    records = []
    for i in range(-warm, frames):
        count.zero_()
        for sub in range(steps):
            mass.zero_()
            mom.zero_()
            scatter()
            forces((i + 32) * steps + sub)
            divergence()
            for j in range(iterations):
                relax(0)
                relax(1)
            project()
            extend()
            if sub == steps - 1:
                check()
            gather()
        hits, limited = count.cpu().tolist()
        if hits > cap:
            raise ArithmeticError("Increase the event buffer")
        if i >= 0 or i % 24 == 0:
            values = (
                torch.stack(
                    [
                        rhs.norm(),
                        after.norm(),
                        vel.square().sum(dim=1).max().sqrt(),
                        mass[3 * n :].sum(),
                        pos[:, 2].max(),
                    ]
                )
                .cpu()
                .tolist()
            )
            before, final, speed, total, crest = map(float, values)
            if not np.isfinite(values).all() or abs(total / points - 1) > 0.0001:
                raise ArithmeticError("Invalid projection or particles")
            row = [
                i + 1,
                hits,
                limited,
                round(final / max(1.0e-8, before), 6),
                round(speed, 3),
                round(crest * dx - 3.2, 3),
            ]
            records.append(row)
            if i % 24 == 0:
                print(row, round(time.time() - t, 2), flush=True)
        if i >= 0:
            # The grid represents the start of the last substep. Store all contacts from this interval.
            a = (
                mass[3 * n :]
                .mul(16.0)
                .round_()
                .clamp_(0, 255)
                .to(torch.uint8)
                .cpu()
                .numpy()
                .reshape(mask.shape)
            )
            a[mask > 0] = 0
            np.save(out / f"Liquid-{i + 1:04}.npy", a)
            np.save(out / f"Contact-{i + 1:04}.npy", events[:hits].cpu().numpy())
            if fine:
                # Centre the face velocities near the contact zone, then store 0.1 m/s units.
                field = ext.reshape(3, *mask.shape)
                core = field[:, 8:68, 70:310, 70:250]
                adjacent = torch.stack(
                    [
                        field[0, 8:68, 70:310, 71:251],
                        field[1, 8:68, 71:311, 70:250],
                        field[2, 9:69, 70:310, 70:250],
                    ]
                )
                centered = ((core + adjacent) * 5.0).round().clamp(-127, 127).to(torch.int8)
                np.save(out / f"Current-{i + 1:04}.npy", centered.cpu().numpy())
    snap = pos.cpu().numpy()
    if (
        not np.isfinite(snap).all()
        or (snap < 0).any()
        or (snap >= mask.shape[::-1]).any()
        or mask[tuple(snap.astype(int).T[::-1])].any()
    ):
        raise ArithmeticError("Particle penetrated an obstacle")
    summary = dict(
        grid_xyz=mask.shape[::-1],
        dx=dx,
        particles=points,
        frames=frames,
        pre_roll=warm,
        paddle_phase_frames=32,
        substeps=steps,
        iterations=iterations,
        flip_fraction=blend,
        columns=["frame", "contacts", "limited_steps", "divergence_ratio", "max_speed", "max_z"],
        values=records,
    )
    (out / "Pressure.json").write_text(json.dumps(summary))
    print("Complete", len(snap), round(time.time() - t, 2), flush=True)
    program.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--fine", action="store_true", help="Use the 10 cm bank and export the local currents"
    )
    parser.add_argument("bank", type=Path)
    parser.add_argument("out", type=Path)
    for key, default in dict(frames=480, warm=120, steps=3, iterations=26, blend=0.94).items():
        parser.add_argument("--" + key, default=default, type=type(default))
    solve(**vars(parser.parse_args()))
