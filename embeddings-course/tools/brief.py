#!/usr/bin/env python3
"""Print an episode compactly for writing its scene spec: scenes, VISUAL lines, on-screen text, narration."""
import json, sys
from common import ep_dir
n = int(sys.argv[1])
d = json.load(open(ep_dir(n) / "script.json"))
print(f"EP{n} {d['title']}")
for i, s in enumerate(d["sources"], 1):
    print(f"  SRC{i}: {s[:110]}")
for s in d["scenes"]:
    print(f"## {s['id']} {s['kind']} | {s['visual']}")
    if s["onscreen"]: print("   ON:", s["onscreen"])
    if s["labels"]: print("   LBL:", s["labels"])
    for x in s["segments"]:
        if x["type"] == "speech": print(f"   {x['id'][-3:]}: {x['text']}")
        elif x.get("predict") or x["kind"] == "pause": print(f"   {x['id'][-3:]}: [{'PREDICT' if x.get('predict') else 'pause'}]")
