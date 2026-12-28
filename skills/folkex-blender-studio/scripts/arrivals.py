# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Replay a verified Spindrift air cache to identify liquid-to-air exits before slot reuse."""

import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from entrainment import ROI, SHAPE, SLOTS, Air


def replay(src, out):
    data = json.loads((src / "Air.json").read_text())
    assert len(data["values"]) == 480 and data["slots"] == SLOTS
    out.mkdir(exist_ok=False)
    solid = np.load(src / "Bank.npz")["mask"][ROI] > 0
    prior = np.memmap(src / "Air.mdd", dtype=">f4", offset=1928, shape=(480, 2 * SLOTS, 3), mode="r")
    air = Air()
    total = 0
    for k in range(1, 481):
        water = np.load(src / "FLIP" / f"Liquid-{k:04}.npy", mmap_mode="r")[ROI].copy()
        current = np.load(src / "FLIP" / f"Current-{k:04}.npy")
        assert water.shape == SHAPE and current.shape == (3, *SHAPE)
        flow = np.moveaxis(current, 0, -1).astype("f4") * 0.1
        rows = []

        def capture(sub, ids, positions, radii, velocities):
            rows.append(np.column_stack([ids, np.full(len(ids), sub), positions, radii, velocities]))

        samples, created, alive = air.advance(water, flow, solid, on_exit=capture)
        if [k, created, alive] != data["values"][k - 1] or not np.array_equal(samples, prior[k - 1]):
            raise ValueError(f"Air replay differs at frame {k}")
        packet = np.vstack(rows).astype("f4") if rows else np.empty((0, 9), "f4")
        total += len(packet)
        if len(packet):
            assert len(np.unique(packet[:, 0])) == len(packet)
            assert k > 1 and (prior[k - 2, packet[:, 0].astype(int) + SLOTS, 0] > 0).all()
        np.save(out / f"Exit-{k:04}.npy", packet)
        if k % 48 == 0:
            print(k, total, flush=True)
    (out / "Audit.json").write_text(
        json.dumps(
            dict(
                frames=480,
                exits=total,
                columns=["slot", "substep", "x", "y", "z", "r", "vx", "vy", "vz"],
            )
        )
    )
    print("Verified", total)


if __name__ == "__main__":
    replay(Path(sys.argv[1]), Path(sys.argv[2]))
