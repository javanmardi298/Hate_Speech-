#!/usr/bin/env python3
"""Step 3 · Data: execute every Hands-on panel and keep its real output (guide 3.10).

For each episode, in module order and in one shared namespace per module (exactly
like the module notebook):
  1. run the notebook-only setup (notebooks/setup/epNN.py, before panel 1);
  2. run each panel's code exactly as written in the guide, capturing what it prints;
  3. run the notebook-only extras (evaluations the narration promises).

Output: episodes/epNN/data/handson.json with, per panel, the code, the status, the
printed output trimmed to at most 6 lines (what the Notebook motif shows), the run
time, and the environment (library versions, requirements.txt hash, device).

Run it in the pinned environment:  pip install -r requirements.txt
  python tools/run_handson.py --episodes 1-4
  python tools/run_handson.py --episodes 25 --isolated      # one episode alone
  EMB_QUICK=1 python tools/run_handson.py --episodes all    # smoke test only:
        writes handson.quick.json, never handson.json (quick outputs never go on screen)
"""
from __future__ import annotations

import argparse
import contextlib
import datetime
import hashlib
import io
import os
import platform
import re
import sys
import time
import traceback
from importlib import metadata

from common import CONFIG, NOTEBOOKS, REQUIREMENTS, ROOT, ep_dir, episode_numbers, load_json, save_json

SETUP_DIR = NOTEBOOKS / "setup"
MAX_LINES, MAX_CHARS = 6, 72
# progress and trainer logs are not program output
NOISE = re.compile(r"^\{'(loss|train_|eval_|epoch|grad_norm|learning_rate)|^\s*$|^\[setup\]|^\[[-=> ]*\]\s+[\d.]+%")
PACKAGES = ["numpy", "scipy", "torch", "transformers", "sentence-transformers", "gensim",
            "scikit-learn", "umap-learn", "faiss-cpu", "faiss-gpu", "bm25s", "datasets",
            "tokenizers", "mteb", "pylate", "Pillow"]


def versions() -> dict:
    out = {}
    for p in PACKAGES:
        try:
            out[p] = metadata.version(p)
        except metadata.PackageNotFoundError:
            pass
    return out


def device() -> str:
    try:
        import torch
        return f"cuda ({torch.cuda.get_device_name(0)})" if torch.cuda.is_available() else "cpu"
    except Exception:  # noqa
        return "unknown"


def requirements_sha() -> str:
    p = REQUIREMENTS
    return hashlib.sha256(p.read_bytes()).hexdigest()[:12] if p.exists() else ""


def wrap(line: str, width: int = MAX_CHARS) -> list[str]:
    """Wrap a long printed line (for example a list of tuples) at ", " so nothing is cut off."""
    if len(line) <= width:
        return [line]
    out, cur = [], ""
    parts = re.split(r"(?<=, )", line)
    if max(len(p) for p in parts) > width:          # no commas to break at: break at spaces
        parts = re.split(r"(?<= )", line)
    for part in parts:
        if cur and len(cur) + len(part) > width:
            out.append(cur.rstrip())
            cur = "  " + part
        else:
            cur += part
    out.append(cur.rstrip())
    return out


def trim(text: str) -> tuple[list[str], bool]:
    lines = [ln.rstrip() for ln in text.splitlines() if not NOISE.search(ln)]
    if os.environ.get("SERIES", "emb") != "emb":   # LM/RAG: wrap long lines instead of cutting them
        lines = [w for ln in lines for w in wrap(ln)]
    cut = len(lines) > MAX_LINES or any(len(ln) > MAX_CHARS for ln in lines)
    lines = [ln if len(ln) <= MAX_CHARS else ln[: MAX_CHARS - 1] + "…" for ln in lines[:MAX_LINES]]
    return lines, cut


def run_code(code: str, name: str, ns: dict) -> tuple[str, str | None, float]:
    buf = io.StringIO()
    t = time.time()
    err = None
    with contextlib.redirect_stdout(buf):
        try:
            exec(compile(code, name, "exec"), ns)
        except Exception:  # noqa: record any failure
            err = traceback.format_exc(limit=6)
    return buf.getvalue(), err, round(time.time() - t, 2)


def run_episode(n: int, ns: dict, quick: bool) -> dict:
    sys.path.insert(0, str(SETUP_DIR))
    import helpers  # noqa: from notebooks/setup
    script = load_json(ep_dir(n) / "script.json")
    panels = [sc for sc in script["scenes"] if sc["kind"] == "notebook"]
    sections = helpers.setup_sections(n)
    result = {"episode": n, "date": datetime.datetime.now().isoformat(timespec="seconds"),
              "quick_run": quick, "python": platform.python_version(), "device": device(),
              "requirements_sha": requirements_sha(), "packages": versions(), "panels": []}
    log, err, sec = run_code(sections.get("before panel 1", ""), f"setup/ep{n:02d}.py", ns)
    result["setup"] = {"status": "ok" if not err else "error", "seconds": sec,
                       "log": log[-2000:], "error": err}
    failed = bool(err)
    for i, sc in enumerate(panels, 1):
        entry = {"scene": sc["id"], "panel": i, "code": sc["code"]["lines"]}
        if failed:
            entry.update(status="not run", error="an earlier step failed")
            result["panels"].append(entry)
            continue
        pre = sections.get(f"before panel {i}", "") if i > 1 else ""
        if pre.strip():
            log, err, _ = run_code(pre, f"setup/ep{n:02d}.py[before panel {i}]", ns)
            if err:
                entry.update(status="setup error", error=err)
                result["panels"].append(entry)
                failed = True
                continue
        out, err, sec = run_code("\n".join(sc["code"]["lines"]), f"ep{n:02d}_panel{i}", ns)
        lines, cut = trim(out)
        entry.update(status="ok" if not err else "error", seconds=sec, output=lines,
                     output_trimmed=cut, output_full=out[-4000:], error=err)
        result["panels"].append(entry)
        failed = bool(err)
    extras = sections.get("extras", "")
    if os.environ.get("EMB_SKIP_EXTRAS") == "1":
        extras = ""   # notebook-only evaluations skipped (they never appear on screen)
    if extras.strip() and not failed:
        out, err, sec = run_code(extras, f"setup/ep{n:02d}.py[extras]", ns)
        result["extras"] = {"status": "ok" if not err else "error", "seconds": sec,
                            "output": out[-4000:], "error": err}
    ns.setdefault("_episodes_done", set()).add(n)
    return result


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--episodes", default="1")
    ap.add_argument("--isolated", action="store_true", help="fresh namespace per episode")
    args = ap.parse_args(argv)
    quick = os.environ.get("EMB_QUICK") == "1"
    sys.path.insert(0, str(SETUP_DIR))
    import helpers  # noqa
    os.chdir(helpers.WORK)
    series = load_json(CONFIG / "series.json")
    module_of = {e["episode"]: e["module"] for e in series["episodes"]}
    namespaces: dict[int, dict] = {}
    rc = 0
    for n in sorted(episode_numbers(args.episodes)):
        key = n if args.isolated else module_of[n]
        ns = namespaces.setdefault(key, {"__name__": "__main__"})
        res = run_episode(n, ns, quick)
        name = "handson.quick.json" if quick else "handson.json"
        save_json(ep_dir(n) / "data" / name, res)
        states = [p["status"] for p in res["panels"]]
        ok = res["setup"]["status"] == "ok" and all(s == "ok" for s in states)
        rc |= 0 if ok else 1
        extra = res.get("extras", {}).get("status", "-")
        print(f"ep{n:02d}  setup {res['setup']['status']:5}  panels {states}  extras {extra}")
        for p in res["panels"]:
            if p.get("error"):
                print("      " + p["error"].strip().splitlines()[-1][:160])
        if res["setup"].get("error"):
            print("      setup: " + res["setup"]["error"].strip().splitlines()[-1][:160])
    return rc


if __name__ == "__main__":
    sys.exit(main())
