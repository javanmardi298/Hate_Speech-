#!/usr/bin/env python3
"""docs/fact-check-log.md (guide 3.5 step 2, 3.9 item 5).

One section per episode: an empty claims table (filled in by hand while checking),
the sources from the guide, and the real Hands-on output from data/handson.json.
Re-running keeps nothing typed into the claims tables, so run it once, then edit
the claims by hand (or pass --force to regenerate after new runs).
"""
import argparse
import json
import sys

from common import ROOT, ep_dir, load_json


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args(argv)
    path = ROOT / "docs" / "fact-check-log.md"
    if path.exists() and "| Checked by, date |\n| --- | --- | --- | --- |\n|  |" not in path.read_text() and not a.force:
        print("docs/fact-check-log.md has hand-written claims; use --force to regenerate", file=sys.stderr)
        return 1
    out = ["# Fact-check log", "",
           "One section per episode. For every claim in the narration, note the source and the page or section that "
           "supports it. The Hands-on lines come from `tools/run_handson.py` (regenerate with "
           "`tools/make_factcheck.py --force`).", ""]
    for n in range(1, 33):
        s = load_json(ep_dir(n) / "script.json")
        out += [f"## Episode {n} · {s['title']}", "",
                "| Claim (from the narration) | Source | Page / section | Checked by, date |",
                "| --- | --- | --- | --- |", "|  |  |  |  |", "", "Sources listed in the guide:", ""]
        out += [f"- {x}" for x in s["sources"]]
        out += ["", "Hands-on (real output, pinned environment):", ""]
        h = ep_dir(n) / "data" / "handson.json"
        if h.exists():
            d = load_json(h)
            for p in d["panels"]:
                shown = " / ".join(p.get("output") or []) or "(prints nothing)"
                out.append(f"- panel {p['panel']} ({p['status']}, {d['date'][:10]}, {d['device']}): `{shown[:300]}`")
            if d.get("extras", {}).get("output"):
                ex = " / ".join(x for x in d["extras"]["output"].splitlines() if x and not x.startswith("[setup]"))
                out.append(f"- notebook extras: `{ex[:400]}`")
        else:
            out.append("- not run yet")
        out.append("")
    path.write_text("\n".join(out), encoding="utf-8")
    print("wrote docs/fact-check-log.md")
    return 0


if __name__ == "__main__":
    sys.exit(main())
