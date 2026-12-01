#!/usr/bin/env python3
"""Claims ledger pre-fill (bible 3.11 item 2).

For every episode, series/<code>/ledger/epNN.md lists each narration sentence that
contains a number, a year or a proper name, with an empty "Source and location"
column the owner completes during fact check. Existing ledgers are never overwritten.

Usage:  SERIES=lm python tools/make_ledger.py [--episodes all]
"""
from __future__ import annotations

import argparse
import re
import sys

from common import BASE, CODE, ep_dir, episode_numbers, load_json

NUMBER = re.compile(r"\b(\d|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion|trillion|percent|half|nineteen|twenty)\w*\b", re.I)
PROPER = re.compile(r"(?<![.!?]\s)(?<!^)\b[A-Z][a-z]+[A-Z]?\w*")


def main(argv=None) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--episodes", default="all")
    a = ap.parse_args(argv)
    for n in episode_numbers(a.episodes):
        p = BASE / "ledger" / f"ep{n:02d}.md"
        if p.exists():
            continue
        s = load_json(ep_dir(n) / "script.json")
        rows = []
        for sc in s["scenes"]:
            for seg in sc["segments"]:
                if seg["type"] != "speech":
                    continue
                for sent in re.split(r"(?<=[.!?])\s+", seg["text"]):
                    body = sent[1:] if sent else sent
                    if NUMBER.search(sent) or PROPER.search(body):
                        rows.append(f"| {sc['id']} | {sent.replace('|', '/')} | |")
        md = [f"# {CODE} {n} · {s['title']} · claims ledger", "",
              "Pre-filled by tools/make_ledger.py: every narration sentence with a number, a year or a proper name.",
              "The owner fills in the source (from the episode's Sources) and the page, section, table or figure.", "",
              "Sources of this episode:", *[f"- {x}" for x in s["sources"]], "",
              "| Scene | Claim | Source and location |", "| --- | --- | --- |", *rows, ""]
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text("\n".join(md), encoding="utf-8")
    print("ledgers written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
