#!/usr/bin/env python3
"""Build the practice notebooks: notebooks/moduleN.ipynb (guide 3.9 item 1, 3.10).

Each module notebook is generated from two sources, so it can never drift from
the video:
  * the Hands-on panels, copied from episodes/epNN/script.json (= the guide);
  * the notebook-only cells in notebooks/setup/epNN.py (data, helpers, extras).

Cells marked "on screen" are exactly the code in the video. Cells marked
"notebook-only" create the data the panels use, or run the evaluations the
narration promises ("the notebook computes…").

Usage:  python tools/build_notebooks.py            # all 8 modules
"""
from __future__ import annotations

import argparse
import json
import sys

from common import ROOT, ep_dir, load_config, load_json

SETUP_DIR = ROOT / "notebooks" / "setup"
NB_DIR = ROOT / "notebooks"
SECTION = "# %% "


def md(text: str) -> dict:
    return {"cell_type": "markdown", "metadata": {}, "source": text.strip("\n").splitlines(keepends=True)}


def code(text: str, tags: list[str] | None = None) -> dict:
    return {"cell_type": "code", "metadata": {"tags": tags or []}, "execution_count": None,
            "outputs": [], "source": text.strip("\n").splitlines(keepends=True)}


def sections(n: int) -> dict[str, str]:
    src = (SETUP_DIR / f"ep{n:02d}.py").read_text(encoding="utf-8")
    out, name, buf = {}, "before panel 1", []
    for line in src.splitlines(keepends=True):
        if line.startswith(SECTION):
            out[name] = "".join(buf)
            name, buf = line[len(SECTION):].strip(), []
        else:
            buf.append(line)
    out[name] = "".join(buf)
    return out


def meaningful(src: str) -> bool:
    return any(ln.strip() and not ln.strip().startswith("#") for ln in src.splitlines())


BOOTSTRAP = '''
# Notebook-only · setup (run once). Works on Google Colab and locally.
import os, subprocess, sys
from pathlib import Path

REPO_URL = "{repo_url}"
here = Path.cwd()
ROOT = next((p for p in [here, *here.parents] if (p / "guide" / "embeddings-course-guide.md").exists()), None)
if ROOT is None:                                   # on Colab: fetch the course repository
    subprocess.run(["git", "clone", "--depth", "1", REPO_URL, "course"], check=True)
    ROOT = next(Path("course").rglob("guide/embeddings-course-guide.md")).parents[1].resolve()
subprocess.run([sys.executable, "-m", "pip", "install", "-q", "-r", str(ROOT / "requirements.txt")], check=True)
sys.path.insert(0, str(ROOT / "notebooks" / "setup"))
import helpers                                     # data downloads and small utilities
os.chdir(helpers.WORK)                             # downloads and saved models live here
print("working directory:", helpers.WORK)
'''


def build_module(m: int, series: dict, channel: dict) -> dict:
    eps = [e for e in series["episodes"] if e["module"] == m]
    title = eps[0]["module_title"]
    cells = [md(f"""
# Module {m} · {title}

Practice notebook for **Embeddings, Explained**, episodes {eps[0]['episode']}–{eps[-1]['episode']}.

* Cells headed **on screen** contain exactly the code shown in the video's Hands-on segment.
* Cells headed **notebook-only** create the data those panels use, or run the extra
  evaluations the narration mentions. They never appear in the video.
* Run the cells in order: later episodes in this module reuse variables from earlier ones.

Library versions are pinned in `requirements.txt`. If you change them, your numbers may
differ from the video.
"""), code(BOOTSTRAP.format(repo_url=channel.get("repo_url", "<repository URL>")), ["notebook-only"])]
    for e in eps:
        n = e["episode"]
        script = load_json(ep_dir(n) / "script.json")
        sec = sections(n)
        cells.append(md(f"## Episode {n} · {script['title']}\n\n**By the end you can:** {script['goals']}"))
        if meaningful(sec.get("before panel 1", "")):
            cells.append(md("**Notebook-only:** data and variables for this episode's panels."))
            cells.append(code(sec["before panel 1"], ["notebook-only"]))
        panels = [sc for sc in script["scenes"] if sc["kind"] == "notebook"]
        handson = load_json(ep_dir(n) / "data" / "handson.json") if (ep_dir(n) / "data" / "handson.json").exists() else None
        for i, sc in enumerate(panels, 1):
            pre = sec.get(f"before panel {i}", "") if i > 1 else ""
            if meaningful(pre):
                cells.append(code(pre, ["notebook-only"]))
            note = ""
            if handson:
                p = next((x for x in handson["panels"] if x["scene"] == sc["id"]), None)
                if p and p.get("status") == "ok" and p.get("output"):
                    shown = "\n".join(p["output"])
                    note = f"\n\nOutput shown in the video:\n```\n{shown}\n```"
            cells.append(md(f"### Episode {n} · panel {i} (on screen){note}"))
            cells.append(code("\n".join(sc["code"]["lines"]), ["on-screen"]))
        if meaningful(sec.get("extras", "")):
            cells.append(md("**Notebook-only extras:** the evaluations and plots the narration refers to."))
            cells.append(code(sec["extras"], ["notebook-only"]))
        cells.append(md(f"### Practice\n\n{script['practice']}"))
    return {"cells": cells, "metadata": {
        "kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
        "language_info": {"name": "python"},
        "colab": {"provenance": []}}, "nbformat": 4, "nbformat_minor": 5}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--modules", default="1-8")
    args = ap.parse_args(argv)
    a, _, b = args.modules.partition("-")
    series = load_config("series.json")
    channel = load_config("channel.json")
    for m in range(int(a), int(b or a) + 1):
        nb = build_module(m, series, channel)
        path = NB_DIR / f"module{m}.ipynb"
        path.write_text(json.dumps(nb, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"wrote {path.relative_to(ROOT)} ({len(nb['cells'])} cells)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
