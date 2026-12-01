#!/usr/bin/env python3
"""Step 6 · Quiz export (bible 3.10, 3.11 item 7).

Collects every episode's Check yourself block into series/<code>/quiz.md and an
Anki-importable series/<code>/anki.csv (front;back;tags).

Usage:  SERIES=lm python tools/make_quiz.py
"""
from __future__ import annotations

import csv
import sys

from common import BASE, CODE, ep_dir, episode_numbers, load_json


def main() -> int:
    md = [f"# {CODE} · Check yourself", ""]
    rows = []
    for n in episode_numbers("all"):
        p = ep_dir(n) / "script.json"
        if not p.exists():
            continue
        s = load_json(p)
        md += [f"## Episode {n} · {s['title']}", ""]
        for i, item in enumerate(s.get("check_yourself", []), 1):
            md += [f"{i}. **Q:** {item['q']}", f"   **A:** {item['a']}", ""]
            rows.append([item["q"], item["a"], f"{CODE.lower()} {CODE.lower()}::ep{n:02d} module{s['module']}"])
    (BASE / "quiz.md").write_text("\n".join(md), encoding="utf-8")
    with open(BASE / "anki.csv", "w", newline="", encoding="utf-8") as f:
        csv.writer(f, delimiter=";").writerows(rows)
    print(f"wrote quiz.md and anki.csv ({len(rows)} cards)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
