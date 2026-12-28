# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT
"""Track neighbouring foam cells on the original Littoral air and surface caches."""

import json
import sys
import time
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from whitecaps import envelope, interface, stream


def pairs(p, r):
    """All close pairs in the surface plane, tested in 3D, with each pair returned once."""
    if len(p) < 2:
        return np.empty((0, 2), np.int64)
    width = max(0.02, 2 * float(r.max()))
    xy = np.floor((p[:, :2] - np.min(p[:, :2], axis=0)) / width).astype(np.int64)
    stride = int(xy[:, 0].max()) + 3
    key = xy[:, 0] + stride * xy[:, 1]
    order = key.argsort()
    bins = key[order]
    # Only the forward half of the neighbourhood needs examination.
    q = key[:, None] + np.array([0, 1, stride - 1, stride, stride + 1])
    first = np.searchsorted(bins, q.ravel())
    counts = np.searchsorted(bins, q.ravel(), "right") - first
    a = np.repeat(np.arange(len(q)), counts.reshape(-1, 5).sum(1))
    b = order[np.arange(len(a)) + np.repeat(first + counts - np.cumsum(counts), counts)]
    sep = p[a] - p[b]
    valid = ((key[a] != key[b]) | (a < b)) & (np.sum(sep**2, axis=1) < (r[a] + r[b]) ** 2)
    return np.sort(np.column_stack((a[valid], b[valid])), axis=1)


def merge(ij, strength):
    """Greedy disjoint matching with deterministic tie-breaking."""
    used = set()
    for i in np.lexsort((ij[:, 1], ij[:, 0], -strength)):
        a, b = map(int, ij[i])
        if a in used or b in used:
            continue
        used.update([a, b])
        yield a, b


def exchange(v, a, b, overlap):
    """Bound outflow per donor and transfer a small fraction to the larger cell."""
    radii = np.cbrt(v)
    small = np.where(radii[a] < radii[b], a, b)
    big = np.where(radii[a] < radii[b], b, a)
    frac = 0.045 * overlap * (1.0 - radii[small] / radii[big])
    amount = (
        v[small] * frac / np.maximum(1.0, np.bincount(small, frac, minlength=len(v))[small] / 0.07)
    )
    np.add.at(v, small, -amount)
    np.add.at(v, big, amount)


def evolve(cells, prior, links, z, bed):
    ids = cells[:, 0].astype("i8")
    age = cells[:, 7] - cells[:, 8]
    initial = cells[:, 4] ** 3
    field = prior.get("cells", {})
    state = np.array(
        [field.get(key, (w, 0.0, 0.0)) for key, w in zip(ids, initial)], dtype=float
    ).reshape(-1, 3)
    v = state[:, 0]
    target = cells[:, 1:4]
    p = target.copy()
    p[:, :2] += state[:, 1:3] * 0.73
    weight = envelope(age, cells[:, 9])
    # A foam packet expands into a shallow cap after the original film has opened.
    growth = 2.38 * np.sqrt(weight)
    r = np.cbrt(v) * growth
    keep = np.flatnonzero(r > 0.00035)
    ij = keep[pairs(p[keep], r[keep])]
    a, b = ij.T
    length = np.linalg.norm(p[b] - p[a], axis=1)
    overlap = np.clip(1.0 - length / (r[a] + r[b]), 0, 1)
    # Keep only persistent contacts. Parent IDs survive when the air pool reuses a slot.
    updated = {}
    eligible = []
    for index, (i, j) in enumerate(ij):
        key = tuple(sorted([int(ids[i]), int(ids[j])]))
        time, load = links.get(key, (0, 0.0))
        load = load * 0.91 + float(overlap[index])
        updated[key] = time + 1, load
        if time >= 2 and load > 0.72 and overlap[index] > 0.12:
            eligible.append(index)
    before = v.sum()
    exchange(v, a, b, overlap)
    unions = []
    for i, j in merge(ij[eligible], overlap[eligible]):
        if v[i] < v[j]:
            i, j = j, i
        total = v[i] + v[j]
        p[i] = (p[i] * v[i] + p[j] * v[j]) / total
        v[i], v[j] = total, 0.0
        unions.append([int(ids[i]), int(ids[j]), float(total)])
    residual = abs(v.sum() - before) / max(before, 1.0e-20)
    if residual > 1.0e-10 or (v < 0).any():
        raise ArithmeticError("Cell volume")
    # A surviving patch can touch several neighbours. Apply two relaxed projections.
    squeeze = np.zeros(len(p))
    tangent = np.zeros((len(p), 3))
    tangent[:, 0] = 1.0
    for it in range(2):
        r = np.cbrt(v) * growth
        keep = np.flatnonzero(r > 0.00035)
        a, b = keep[pairs(p[keep], r[keep])].T
        delta = p[b] - p[a]
        length = np.linalg.norm(delta, axis=1)
        axis = delta / np.maximum(length[:, None], 1.0e-10)
        axis[length < 1.0e-10] = [1.0, 0.0, 0.0]
        gap = np.maximum(0, r[a] + r[b] - length)
        for i, j, sign in [(a, b, -1), (b, a, 1)]:
            impulse = sign * 0.56 * gap * r[j] / (r[i] + r[j])
            np.add.at(p[:, :2], i, impulse[:, None] * axis[:, :2])
            compression = gap / (r[i] + r[j])
            np.maximum.at(squeeze, i, compression)
            dominant = squeeze[i] == compression
            tangent[i[dominant]] = axis[dominant]
    displacement = p[:, :2] - target[:, :2]
    displacement *= np.minimum(1.0, 0.022 / np.maximum(np.linalg.norm(displacement, axis=1), 1.0e-10))[
        :, None
    ]
    p[:, :2] = target[:, :2] + displacement
    h, n, wet = interface(z, bed, p[:, :2])
    p[:, 2] = h
    wet &= np.abs(h - target[:, 2]) < 0.05
    tangent -= n * np.sum(n * tangent, axis=1)[:, None]
    tangent /= np.maximum(np.linalg.norm(tangent, axis=1, keepdims=True), 1.0e-10)
    flatten = 1.0 - np.minimum(0.2, squeeze * 0.115)
    scales = np.column_stack([r * flatten, r / np.sqrt(flatten), r * 0.65 / np.sqrt(flatten)])
    p -= n * (r * 0.074)[:, None]
    thickness = (
        225.0
        + 355.0 * (1.0 - np.clip(age / cells[:, 9], 0.0, 1.0)) ** 1.45
        + 70.0 * np.sin(cells[:, 10])
        + 135.0 * squeeze
    )
    vis = wet & (r > 0.00035)
    assert np.isfinite(p).all() and (np.linalg.norm(tangent[vis], axis=1) > 0.99).all()
    spheres = np.column_stack((p, scales, n, tangent * thickness[:, None]))[vis]
    prior["cells"] = {key: (vol, x, y) for key, vol, (x, y) in zip(ids, v, displacement)}
    info = np.column_stack([ids, v, r, squeeze, thickness, vis])
    return spheres, info, updated, unions, residual


def bake(src, d):
    bed = np.load(src / "Heights/Bed.npy")
    folder = d / "Events"
    folder.mkdir(exist_ok=False)
    stats = []
    prior = {}
    links = {}
    total = 0
    participants = set()
    start = time.monotonic()
    for k in range(1, 481):
        z = np.load(src / f"Heights/Z-{k:04}.npy").astype("f4") * 0.00025
        cells = np.load(src / f"Events/Frame-{k:04}.npz")["cells"].astype("f8")
        spheres, info, links, unions, err = evolve(cells, prior, links, z, bed)
        assert len(info) == len(cells)
        packet = np.array(unions, dtype="f8").reshape(-1, 3)
        np.savez(
            folder / f"Frame-{k:04}.npz",
            Raft=spheres.astype("f4"),
            info=info.astype("f4"),
            pairs=np.array(list(links), dtype="i4").reshape(-1, 2),
            unions=packet,
        )
        stats.append([k, len(spheres), len(links), len(unions), err])
        for key in links:
            participants.update(key)
        total += len(unions)
        if k % 48 == 0:
            print(stats[-1], total, round(time.monotonic() - start, 2), flush=True)
    # Offline selection covers a participating cell's full life. An isolated rupture
    # keeps its original mask and does not inflate into a second free-standing dome.
    selected = np.array(sorted(participants), dtype="i8")
    for row in stats:
        path = folder / f"Frame-{row[0]:04}.npz"
        with np.load(path) as packet:
            table = packet["info"]
            active = table[:, 5] > 0
            visible = np.isin(table[:, 0].astype("i8"), selected)
            mesh = packet["Raft"][visible[active]]
            table[~visible, 5] = 0
            pairs_this, merged = packet["pairs"], packet["unions"]
        row[1] = len(mesh)
        np.savez(path, Raft=mesh, info=table, pairs=pairs_this, unions=merged)
    stream(d, "Raft", [row[1] for row in stats], 4)
    meta = dict(
        columns=["frame", "visible", "contacts", "unions", "relative_transfer_error"],
        info=["event", "volume_proxy", "radius", "compression", "film_nm", "visible"],
        participants=len(participants),
        values=stats,
    )
    (folder / "Audit.json").write_text(json.dumps(meta))
    print("PASS", total)


def verify(src, d):
    """Check all parent IDs, contact histories, mergers, MDD samples and dry-cell light."""
    import cv2

    cv2.setNumThreads(2)
    ledger = json.loads((d / "Events/Audit.json").read_text())["values"]
    bands = json.loads((d / "Bands/Bake.json").read_text())["values"]
    bed = np.load(src / "Heights/Bed.npy")
    cap = json.loads((d / "Raft.json").read_text())["slots"]
    data = np.memmap(d / "Raft.mdd", dtype=">f4", mode="r", offset=1928, shape=(480, 4, cap, 3))
    if len(ledger) != 480 or len(bands) != 480:
        raise ValueError("Incomplete bake")
    lost = set()
    history = [set(), set()]
    errors = []
    for k, visible, contacts, count, residual in ledger:
        packet = np.load(d / f"Events/Frame-{k:04}.npz")
        track = np.load(src / f"Events/Frame-{k:04}.npz")["cells"]
        info = packet["info"]
        vertices = packet["Raft"]
        keys = info[:, 0].astype("i8")
        assert np.array_equal(keys, track[:, 0])
        assert visible == len(vertices) == info[:, 5].sum() and residual < 1.0e-10
        assert np.array_equal(
            data[k - 1, :, :visible], vertices.reshape(visible, 4, 3).transpose(1, 0, 2)
        )
        assert not np.any(data[k - 1, 1, visible:])
        assert np.allclose(
            np.linalg.norm(vertices[:, 9:12], axis=1), info[info[:, 5] > 0, 4], atol=0.001
        )
        assert (vertices[:, 3:6] > 0).all() and np.isfinite(vertices).all()
        pairs = {tuple(x) for x in packet["pairs"].tolist()}
        assert len(pairs) == contacts
        edits = packet["unions"]
        assert len(edits) == count and len(set(edits[:, :2].flatten())) == 2 * count
        for kept, removed, amount in edits:
            pair = tuple(sorted([int(kept), int(removed)]))
            assert all(pair in p for p in [pairs, *history])
            assert kept not in lost and removed not in lost
            survivor = info[keys == kept, 1].item()
            assert survivor > 0 and info[keys == removed, 1].item() == 0
            errors.append(abs(survivor - amount) / amount)
            lost.add(int(removed))
        assert not lost.intersection(keys[info[:, 1] > 0].tolist())
        history = [history[1], pairs]
        z = np.load(src / f"Heights/Z-{k:04}.npy").astype("f4") * 0.00025
        im = cv2.imread(str(d / f"Bands/Bands-{k:04}.png"), cv2.IMREAD_UNCHANGED)[::-1]
        assert im.shape == (*z.shape, 3)
        assert not im[bed > z - 0.022].any()
        assert (im[:, :, 0] != im[:, :, 2]).sum() == bands[k - 1][4] > 0
    return dict(
        frames=len(ledger),
        contact_samples=sum(x[2] for x in ledger),
        unions=len(lost),
        max_float32_rounding=max(errors, default=0.0),
        max_relative_transfer_error=max(x[4] for x in ledger),
    )


if __name__ == "__main__":
    if sys.argv[1] == "--verify":
        print(json.dumps(verify(Path(sys.argv[2]), Path(sys.argv[3]))))
    else:
        bake(Path(sys.argv[1]), Path(sys.argv[2]))
