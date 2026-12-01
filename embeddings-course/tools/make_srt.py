#!/usr/bin/env python3
"""Step 6a · Captions (guide 3.10).

timing.json -> out/epNN.srt

The captions are the exact script text (no speech recognition), at most 42
characters per line and 2 lines per caption. A speech segment longer than one
caption is split at sentence or clause boundaries when possible, and its time is
shared out in proportion to the number of characters.

Usage:  python tools/make_srt.py --episodes 1
"""
from __future__ import annotations

import argparse
import re
import sys

from common import OUT, ep_dir, episode_numbers, fmt_srt, load_json, out_name

MAX_LINE = 42
MAX_LINES = 2
MIN_CAPTION_SEC = 0.8


def wrap(words: list[str], width: int = MAX_LINE) -> list[str]:
    lines, cur = [], ""
    for w in words:
        if not cur:
            cur = w
        elif len(cur) + 1 + len(w) <= width:
            cur += " " + w
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def chunk_text(text: str) -> list[list[str]]:
    """Split a segment into captions of ≤ 2 lines × 42 characters, preferring sentence ends."""
    sentences = re.split(r"(?<=[.!?…:;,])\s+", text.strip())
    captions: list[list[str]] = []
    cur: list[str] = []  # words of the caption being built
    for sent in sentences:
        words = sent.split()
        trial = cur + words
        if len(wrap(trial)) <= MAX_LINES:
            cur = trial
            continue
        if cur:
            captions.append(cur)
            cur = []
        # a long sentence alone: pack greedily
        for w in words:
            if len(wrap(cur + [w])) <= MAX_LINES:
                cur.append(w)
            else:
                captions.append(cur)
                cur = [w]
    if cur:
        captions.append(cur)
    return captions


def build_srt(timing: dict) -> str:
    entries = []
    for seg in timing["segments"]:
        if seg["type"] != "speech":
            continue
        caps = chunk_text(seg["text"])
        total_chars = sum(len(" ".join(c)) for c in caps)
        t, dur = seg["start"], seg["end"] - seg["start"]
        for c in caps:
            share = dur * len(" ".join(c)) / total_chars
            entries.append((t, t + share, "\n".join(wrap(c))))
            t += share
    # merge captions that would flash by too fast into the next one is not
    # allowed (it would break the 2-line limit), so only extend their end time
    out = []
    for i, (a, b, txt) in enumerate(entries):
        if b - a < MIN_CAPTION_SEC:
            nxt = entries[i + 1][0] if i + 1 < len(entries) else b + MIN_CAPTION_SEC
            b = min(a + MIN_CAPTION_SEC, nxt)
        out.append(f"{i + 1}\n{fmt_srt(a)} --> {fmt_srt(b)}\n{txt}\n")
    return "\n".join(out)


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--episodes", default="1")
    ap.add_argument("--allow-estimate", action="store_true",
                    help="write captions from an estimated timing (animatic only)")
    args = ap.parse_args(argv)
    OUT.mkdir(parents=True, exist_ok=True)
    for n in episode_numbers(args.episodes):
        timing = load_json(ep_dir(n) / "timing.json")
        if timing.get("estimated") and not args.allow_estimate:
            print(f"ep{n:02d}: timing.json is an estimate; run tts.py first "
                  "(or pass --allow-estimate for an animatic)", file=sys.stderr)
            return 1
        path = OUT / out_name(n, ".srt")
        path.write_text(build_srt(timing), encoding="utf-8")
        print(f"wrote {path.relative_to(OUT.parent)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
