# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Write one local North Passage flow snapshot as cell data for ParaView."""
import argparse
import json
from pathlib import Path
import struct

import numpy as np


def export(grid, frame, out):
    info = json.loads((grid / "grid.json").read_text())
    nz, ny, nx = info["shape"]
    dx = info["spacing"]
    if not 0 <= frame < info["frames"]:
        raise ValueError("Choose a frame in the saved sequence")
    tag = np.load(grid / "solid.npy", allow_pickle=False)
    data = np.load(grid / f"field-{frame:04d}.npy", allow_pickle=False).astype(np.float32)
    if data.shape != (5, nz, ny, nx) or tag.shape != (nz, ny, nx):
        raise ValueError("Mismatched field sizes")
    rho, u, v, w, gauge = data
    if np.any(rho <= 0) or not np.isfinite(data).all():
        raise ValueError("Invalid field values")
    pressure = gauge + info["pressure_Pa"]
    temperature = pressure / (287.05 * rho) - 273.15
    velocity = np.stack((u, v, w), axis=-1)
    extent = f"0 {nx} 0 {ny} 0 {nz}"
    lines = ['<?xml version="1.0"?>',
             '<VTKFile type="ImageData" version="1.0" byte_order="LittleEndian" header_type="UInt64">',
             f'<ImageData WholeExtent="{extent}" Origin="-10 -5 -10" Spacing="{dx} {dx} {dx}">',
             f'<Piece Extent="{extent}"><PointData/><CellData Scalars="Temperature_C" Vectors="Velocity_m_s">']
    blocks = []
    offset = 0
    for name, array, count in (("Region", tag, 1), ("Density_kg_m3", rho, 1),
                               ("Velocity_m_s", velocity, 3), ("Pressure_Pa", pressure, 1),
                               ("Temperature_C", temperature, 1)):
        kind = "UInt8" if name == "Region" else "Float32"
        payload = array.astype("u1" if kind == "UInt8" else "<f4", copy=False).tobytes()
        lines.append(f'<DataArray type="{kind}" Name="{name}" NumberOfComponents="{count}" '
                     f'format="appended" offset="{offset}"/>')
        blocks.append(struct.pack("<Q", len(payload)) + payload)
        offset += len(blocks[-1])
    lines.extend(['</CellData></Piece></ImageData>', '<AppendedData encoding="raw">', '_'])
    with out.open("xb") as handle:
        handle.write("\n".join(lines).encode("ascii"))
        handle.writelines(blocks)
        handle.write(b'\n</AppendedData></VTKFile>\n')


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("grid", type=Path)
    cli.add_argument("frame", type=int)
    cli.add_argument("out", type=Path)
    export(**vars(cli.parse_args()))
