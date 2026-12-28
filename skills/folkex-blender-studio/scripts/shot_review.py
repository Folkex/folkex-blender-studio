# SPDX-FileCopyrightText: 2026 Folkex
# SPDX-License-Identifier: MIT

"""Plan a uniform preview and separate full-speed checks, without opening a scene."""
from argparse import ArgumentParser
from fractions import Fraction
import json


def plan(start, end, fps, step, events=(), radius=2):
    """Use inclusive delivery frames. Preserve the exact source rate."""
    rate = Fraction(fps)
    if rate <= 0 or step < 1 or radius < 0 or end < start:
        raise ValueError("Check the ordered range, positive frame rate and step, and nonnegative radius")
    if end - start >= 1_000_000:
        raise ValueError("Plan at most one million frames at a time")
    spans = []
    for frame in sorted({start, end, *events}):
        if not start <= frame <= end:
            raise ValueError(f"Event {frame} is outside the delivery range")
        a, b = max(start, frame - radius), min(end, frame + radius)
        if spans and a <= spans[-1][1] + 1:
            spans[-1][1] = max(b, spans[-1][1])
        else:
            spans.append([a, b])
    regular = range(start, end + 1, step)
    extras = [f for a, b in spans for f in range(a, b + 1) if f not in regular]
    return {
        "delivery": {"first": start, "last": end, "step": 1, "count": end - start + 1,
                     "fps": str(rate), "seconds": str((end - start + 1) / rate)},
        "preview": {"first": start, "last": regular[-1], "step": step, "count": len(regular),
                    "fps": str(rate / step), "misses_end": regular[-1] != end},
        "full_speed_ranges": spans,
        "additional_frames": extras,
        "unique_review_frames": len(regular) + len(extras),
    }


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("start", type=int)
    parser.add_argument("end", type=int)
    parser.add_argument("--fps", required=True, help="Actual timeline rate, e.g. 24000/1001")
    parser.add_argument("--step", type=int, required=True, help="Uniform preview stride")
    parser.add_argument("--event", action="append", type=int, default=[], help="Repeat for each event frame")
    parser.add_argument("--radius", type=int, default=2, help="Frames on either side of each event and endpoint")
    args = parser.parse_args()
    try:
        result = plan(args.start, args.end, args.fps, args.step, args.event, args.radius)
    except (ValueError, ZeroDivisionError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
