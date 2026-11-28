#!/usr/bin/env python3
"""docs/glossary.md from Part 7 of the guide (3.9 item 2): term, meaning, episode with a link."""
import re
import sys

from common import GUIDE, ROOT, load_config


def main() -> int:
    text = GUIDE.read_text(encoding="utf-8")
    part = text[text.index("## 7. Glossary"):]
    titles = {e["episode"]: e["title"] for e in load_config("series.json")["episodes"]}
    rows = []
    for line in part.splitlines():
        m = re.match(r"\| (.+?) \| (.+?) \| ([\d, ]+) \|$", line)
        if m:
            eps = [int(x) for x in m.group(3).split(",")]
            rows.append(f"| {m.group(1)} | {m.group(2)} | {', '.join(f'Ep {n} · {titles[n]}' for n in eps)} |")
    out = ["# Glossary", "", "Generated from Part 7 of the guide by `tools/make_glossary.py`. Do not edit by hand.", "",
           "| Term | Meaning | Taught in |", "| --- | --- | --- |", *rows, ""]
    (ROOT / "docs" / "glossary.md").write_text("\n".join(out), encoding="utf-8")
    print(f"wrote docs/glossary.md ({len(rows)} terms)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
