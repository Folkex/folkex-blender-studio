# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Reduce the matched underside gas fields to two artistic spray drivers per frame."""
import argparse
import json
from pathlib import Path

import numpy as np


def bands(field, inlet):
    if field.shape != (5,180,60,120) or len(inlet)!=3:
        raise ValueError("Expected six cells per metre in the registered airframe volume")
    sides = []
    for start in (12,76):
        q = field[1:,99:161,5:16,start:start+32].astype("f4")
        if not np.isfinite(q).all():
            raise ValueError("Non-finite flow field")
        speed = np.sqrt(np.mean((q[1]-inlet[1])**2))
        pressure = np.sqrt(np.mean(q[3]**2))
        sides.append(float(np.hypot(speed,np.sqrt(pressure/1.257))))
    return sides


def build(grid, weather, poses, dest):
    def read(p):
        return json.loads(p.read_text())

    meta = read(grid/"grid.json")
    flow = read(grid/"report.json")
    wind = read(weather/"track.json")
    waves = read(weather/"waves"/"response.json")
    route = np.asarray(read(poses))[:,0,12:15]
    if (meta["frames"]!=480 or not meta["terrain_inflow"] or meta["shape"]!=[180,60,120]
            or len(flow)!=480 or np.shape(wind)!=(480,3) or route.shape!=(480,3)
            or waves.get("step_m")!=2 or len(waves["values"])!=480):
        raise ValueError("Check matched low-pass data")
    result = []
    for i, row in enumerate(flow):
        t = i/24.
        if row["frame"]!=i or not np.allclose(route[i],[72*np.sin(.425*t),5.4+.72*np.sin(.49*t),-80-102*t]):
            raise ValueError("Unregistered low flight")
        k, peak, displacement, slope = waves["values"][i]
        if k!=i or not np.isclose(peak,waves["load_N"]/(2*np.pi*route[i,1]**2)):
            raise ValueError("Check moving pressure footprint")
        p = bands(np.load(grid/f"field-{i:04d}.npy", mmap_mode="r"),row["inlet"])
        # A velocity scale from RMS fluctuations, not a free-surface entrainment solution.
        result.append([*p,wind[i][0],wind[i][2],peak,displacement,slope,route[i,1]])
    data = np.array(result,dtype="<f4")
    if not np.isfinite(data).all():
        raise ValueError("Non-finite driver")
    with dest.open("xb") as f:
        data.tofile(f)
    print("Spray driver ranges",data.min(0),data.max(0))


if __name__=="__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    for key in ("grid","weather","poses","dest"):
        cli.add_argument(key,type=Path)
    build(**vars(cli.parse_args()))
