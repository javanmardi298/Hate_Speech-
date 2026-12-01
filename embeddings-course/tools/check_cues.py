#!/usr/bin/env python3
"""Check that every cue phrase at("…") / when("…") in an episode file appears in its scene's narration.

Usage:  SERIES=lm python tools/check_cues.py 6      (or several numbers)
"""
import json, re, sys
from common import CODE, ROOT, SERIES, ep_dir

for n in map(int, sys.argv[1:]):
    tsx = ROOT / "remotion" / "src" / "episodes" / (f"Ep{n:02d}.tsx" if SERIES == "emb" else f"{SERIES}/{CODE}Ep{n:02d}.tsx")
    src = tsx.read_text(encoding="utf-8")
    script = json.loads((ep_dir(n) / "script.json").read_text())
    text = {sc["id"]: " ".join(s.get("text", "") for s in sc["segments"]).lower() for sc in script["scenes"]}
    m = re.search(r"scenes:\s*\{([^}]*)\}", src)
    mapping = dict((v.strip(), k.strip()) for k, v in (p.split(":") for p in m.group(1).split(",") if ":" in p))
    blocks = re.split(r"\nconst (\w+)\s*[:=]", src)
    bad = 0
    for i in range(1, len(blocks), 2):
        name, body = blocks[i], blocks[i + 1]
        sid = mapping.get(name)
        if not sid:
            continue
        hits = re.findall(r"""\bat\((?:"((?:[^"\\]|\\.)*)"|'([^']*)')""", body)
        hits += [(x, "") for x in re.findall(r'\bat:\s*"((?:[^"\\]|\\.)*)"', body)]
        hits += [(x, "") for x in re.findall(r'\b(?:dim|mark|after):\s*"((?:[^"\\]|\\.)*)"', body)]
        for ph in hits:
            p = (ph[0] or ph[1]).replace('\\"', '"').lower()
            if p and p not in text[sid]:
                print(f"{CODE}{n} {sid} ({name}): cue not in narration: {p!r}"); bad += 1
    print(f"{CODE}{n}: {'OK' if not bad else str(bad) + ' bad cue(s)'}")
