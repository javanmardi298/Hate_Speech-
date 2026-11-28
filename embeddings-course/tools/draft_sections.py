#!/usr/bin/env python3
"""Draft episodes/epNN/sections.json: the 2–3 main topics of an episode (owner rule, Nov 2026).

Each topic opens with a 2.5 s title card that is also the pause between topics. The draft
takes the second and third "beat" chapters and the Hands-on segment; the agent rewrites the
titles when it builds the episode, and the owner approves them at the animatic gate.
Never overwrites an existing file.
"""
import sys

from common import ep_dir, episode_numbers, load_json, save_json
from make_description import draft_chapters


def main(argv=None) -> int:
    arg = (argv or sys.argv[1:] or ["all"])[0]
    for n in episode_numbers(arg):
        d = ep_dir(n)
        if (d / "sections.json").exists():
            continue
        script, timing = load_json(d / "script.json"), load_json(d / "timing.json")
        ch = {c["role"]: c for c in draft_chapters(script, timing)}
        picks = [ch[r] for r in ("beat1", "beat3", "handson") if r in ch]
        secs = [{"scene": c["scene"], "title": "Hands-on" if c["role"] == "handson" else c["title"],
                 "subtitle": ""} for c in picks]
        save_json(d / "sections.json", {"approved": False, "draft": True,
                                        "notes": "Automatic draft; titles are rewritten when the episode is built.",
                                        "sections": secs})
        print(f"ep{n:02d}: drafted sections.json")
    return 0


if __name__ == "__main__":
    sys.exit(main())
