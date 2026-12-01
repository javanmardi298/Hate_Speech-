#!/usr/bin/env python3
"""Step 7 · Automated checks (guide 3.10). A render is rejected if any check fails.

Two stages:
  plan   before animating (works on an estimated timing): script, runtime,
         on-screen text, code limits, silence, sync, chapters
  final  before upload: everything in plan, plus code execution, loudness,
         sources, captions, and the rendered files themselves

Each check prints PASS, FAIL, WARN (needs a human look, does not block) or SKIP
(only allowed in the plan stage). A JSON report is written to out/epNN_check.json.

Usage
  python tools/check_episode.py --episodes 1 --stage plan
  python tools/check_episode.py --episodes 1 --stage final
  python tools/check_episode.py --episodes all --stage plan --quiet
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

from common import CODE, SERIES, CONFIG, GUIDE, OUT, REQUIREMENTS, ROOT, ep_dir, episode_numbers, fmt_ts, load_json, out_name, save_json

RUNTIME = (7 * 60, 10 * 60 + 30)
MAX_WORDS = 8
MAX_CODE_LINES = 10
MAX_CODE_CHARS = 72
MAX_TEXT_CHARS = 80   # 36 px Inter ≈ 0.6 em per glyph -> 90 % of 1920 px safe width
MAX_SILENCE = 3.0
SYNC_TOL = 0.3
LUFS = (-15.0, -13.0)
TRUE_PEAK = -1.0
FORMULA = re.compile(r"[=≈≠Σσ∑√‖→←⁺⁻×]|\b(log|exp|cos|sim|softmax|argmax)\b|_[a-zA-Z]|\^")


class Report:
    def __init__(self, n: int, stage: str):
        self.n, self.stage, self.rows = n, stage, []

    def add(self, check: str, status: str, detail: str = "", items=None):
        self.rows.append({"check": check, "status": status, "detail": detail, "items": items or []})

    @property
    def ok(self) -> bool:
        bad = {"FAIL"} | ({"SKIP"} if self.stage == "final" else set())
        return not any(r["status"] in bad for r in self.rows)


# --------------------------------------------------------------- checks
def check_script(r: Report, script: dict):
    """The narration in script.json must equal a fresh parse of the guide (never edit narration)."""
    sys.path.insert(0, str(Path(__file__).parent))
    import parse_guide
    text = GUIDE.read_text(encoding="utf-8")
    ep = next(e for e in parse_guide.split_episodes(text) if e["n"] == r.n)
    fresh = parse_guide.parse_episode(ep)
    a = [s.get("text") for sc in fresh["scenes"] for s in sc["segments"]]
    b = [s.get("text") for sc in script["scenes"] for s in sc["segments"]]
    if a == b:
        r.add("Script", "PASS", "narration identical to the guide")
    else:
        diff = [i for i, (x, y) in enumerate(zip(a, b)) if x != y][:5]
        r.add("Script", "FAIL", "script.json differs from the guide; re-run parse_guide.py "
              "(the narration is only changed in the guide, by the owner)", diff)


def check_v2_blocks(r: Report, script: dict):
    """Bible 3.10 Step 7 (v2.0): evidence values, Check yourself, cross-series references."""
    bad = [f"{sc['id']}: {sc['evidence']}" for sc in script["scenes"] if str(sc.get("evidence", "")).startswith("INVALID")]
    r.add("Evidence", "FAIL" if bad else "PASS", "invalid badge values" if bad else
          f"{sum(1 for sc in script['scenes'] if sc.get('evidence'))} badge(s), all valid", bad)
    cy = script.get("check_yourself", [])
    ok = 2 <= len(cy) <= 3 and all(x.get("q") and x.get("a") for x in cy)
    r.add("Check yourself", "PASS" if ok else "FAIL", f"{len(cy)} item(s)")
    other = {"lm": ("RAG", "Interpretability", "INT"), "rag": ("Language Model", "Interpretability", "INT", "LM ")}.get(SERIES, ())
    pat = re.compile(r"\bour (" + "|".join(re.escape(o.strip()) for o in other) + r")\w* series", re.I) if other else None
    hits = []
    if pat:
        for sc in script["scenes"]:
            for seg in sc["segments"]:
                if seg["type"] == "speech" and pat.search(seg["text"]):
                    hits.append(f"{sc['id']}: {seg['text'][:80]}")
    r.add("Cross-series", "FAIL" if hits else "PASS", "narration names another series" if hits else
          "narration refers only to this series or to EMB", hits)


def check_runtime(r: Report, timing: dict, mp4: Path | None):
    sec = timing["total_sec"]
    src = "estimated from word count" if timing.get("estimated") else "from timing.json"
    if mp4 and mp4.exists():
        dur = ffprobe_duration(mp4)
        if dur:
            sec, src = dur, "from the rendered mp4"
    lo, hi = RUNTIME
    status = "PASS" if lo <= sec <= hi else "FAIL"
    detail = f"{fmt_ts(sec)} ({src}); allowed 7:00–10:30"
    if sec < lo:
        detail += (". Do not pad with silence: use lead-ins up to 1.5 s, predict pauses up to 3 s "
                   "and a pace down to 125 wpm; if still short, flag it for the owner")
    if timing.get("wpm") and not 115 <= timing["wpm"] <= 140:
        r.add("Pace", "FAIL", f"{timing['wpm']} wpm; calibrate to 125–135 (3.3, item 9)")
    elif timing.get("wpm") and not 125 <= timing["wpm"] <= 135:
        r.add("Pace", "WARN", f"{timing['wpm']} wpm: outside 125–135 by natural variation; the engine speed stays fixed for the series (3.3)")
    elif timing.get("wpm"):
        r.add("Pace", "PASS", f"{timing['wpm']} wpm")
    r.add("Runtime", status, detail)


def load_exemptions() -> dict:
    p = CONFIG / "onscreen_exemptions.json"
    return load_json(p)["strings"] if p.exists() else {}


def check_onscreen(r: Report, script: dict):
    exempt = load_exemptions()
    fails, notes = [], []
    for sc in script["scenes"]:
        for kind, strings in (("on-screen", sc["onscreen"]), ("label", sc["labels"])):
            for s in strings:
                if len(s) > MAX_TEXT_CHARS:
                    fails.append(f"{sc['id']} {kind} longer than the safe area: “{s}”")
                parts = [p for p in re.split(r"\s+·\s+|\s+→\s+", s) if p]
                for p in parts:
                    words = len(p.split())
                    if words <= MAX_WORDS:
                        continue
                    if FORMULA.search(p):
                        notes.append(f"{sc['id']} formula (built term by term, 3.2 rule 6): “{p}”")
                    elif s in exempt or p in exempt:
                        notes.append(f"{sc['id']} exempt ({exempt.get(s) or exempt[p]}): “{p}”")
                    else:
                        fails.append(f"{sc['id']} {words} words: “{p}”")
        code = sc.get("code")
        if code:
            lines = code["lines"]
            if len(lines) > MAX_CODE_LINES:
                fails.append(f"{sc['id']} code panel has {len(lines)} lines (max {MAX_CODE_LINES})")
            for i, line in enumerate(lines, 1):
                if len(line) > MAX_CODE_CHARS:
                    fails.append(f"{sc['id']} code line {i} has {len(line)} characters")
    if fails:
        r.add("On-screen text", "FAIL", f"{len(fails)} problem(s)", fails)
    else:
        r.add("On-screen text", "PASS", f"all strings ≤ {MAX_WORDS} words, code within limits", notes)


def requirements_hash() -> str:
    p = REQUIREMENTS
    return hashlib.sha256(p.read_bytes()).hexdigest()[:12] if p.exists() else ""


def check_code(r: Report, script: dict, d: Path):
    panels = [sc for sc in script["scenes"] if sc["kind"] == "notebook"]
    p = d / "data" / "handson.json"
    if not p.exists():
        r.add("Code", "SKIP" if r.stage == "plan" else "FAIL",
              "data/handson.json missing: run tools/run_handson.py in the pinned environment")
        return
    data = load_json(p)
    problems, warn = [], []
    if data.get("requirements_sha") != requirements_hash():
        problems.append("handson.json was produced with a different requirements.txt; re-run")
    by_id = {x["scene"]: x for x in data.get("panels", [])}
    for sc in panels:
        x = by_id.get(sc["id"])
        if not x:
            problems.append(f"{sc['id']} not executed")
            continue
        if x.get("code") != sc["code"]["lines"]:
            problems.append(f"{sc['id']} executed code differs from the guide's panel")
        if x.get("status") != "ok":
            problems.append(f"{sc['id']} {x.get('status')}: {x.get('error', '')[:120]}")
        if len(x.get("output", [])) > 6:
            problems.append(f"{sc['id']} output has more than 6 lines")
        if any(s.get("predict") for s in sc["segments"]) and not x.get("output"):
            warn.append(f"{sc['id']} has a predict question but its code prints nothing; "
                        "the reveal must come from the narration or a notebook-only cell")
    if problems:
        r.add("Code", "FAIL", f"{len(problems)} problem(s)", problems + warn)
    else:
        r.add("Code", "WARN" if warn else "PASS",
              f"{len(panels)} panel(s) ran in order with the pinned requirements", warn)


def check_silence(r: Report, timing: dict):
    """Longest stretch without voice, ignoring marked [pause]s, predict pauses, title sting and end screen."""
    kinds = {s["id"]: s["kind"] for s in timing["scenes"]}
    speech = [s for s in timing["segments"] if s["type"] == "speech"]
    excused = [(s["start"], s["end"]) for s in timing["segments"]
               if s["type"] == "silence" and s["kind"] in ("pause", "predict")]
    excused += [(s["start"], s["start"] + s["lead_in"]) for s in timing["scenes"]
                if kinds[s["id"]] in ("title_sting", "end_screen")]
    excused += [(c["start"], c["end"]) for c in timing.get("cards", [])]  # title, topic and sources cards
    end_screen = [s for s in timing["scenes"] if s["kind"] == "end_screen"]
    stop = end_screen[0]["start"] if end_screen else timing["total_sec"]
    bad = []
    prev_end = 0.0
    for seg in speech + [{"start": stop, "end": stop, "id": "end"}]:
        gap_start, gap_end = prev_end, seg["start"]
        unexcused = gap_end - gap_start - sum(
            max(0.0, min(b, gap_end) - max(a, gap_start)) for a, b in excused)
        if unexcused > MAX_SILENCE:
            bad.append(f"{unexcused:.1f} s before {seg['id']} at {fmt_ts(gap_start)}")
        prev_end = max(prev_end, seg["end"])
    r.add("Silence", "FAIL" if bad else "PASS",
          "no unmarked gap over 3 s" if not bad else f"{len(bad)} long gap(s)", bad)


def tsx_path(n: int):
    d = ROOT / "remotion" / "src" / "episodes"
    return d / f"Ep{n:02d}.tsx" if SERIES == "emb" else d / SERIES / f"{CODE}Ep{n:02d}.tsx"


def registry_key(n: int):
    d = ROOT / "remotion" / "src" / "episodes"
    return (d / "registry.ts", f"{n}: ep{n:02d}") if SERIES == "emb" else (d / SERIES / "registry.ts", f"{n}: {SERIES}Ep{n:02d}")


def check_sync(r: Report, timing: dict, n: int):
    """Animations are keyed to segment starts. Verified structurally (no hard-coded frames)
    and, when the render exported its cue list, numerically."""
    problems = []
    for s in timing["scenes"]:
        if s["kind"] != "end_screen" and not 1.0 <= s["lead_in"] <= 1.5:
            problems.append(f"{s['id']} lead-in {s['lead_in']} s (allowed 1.0–1.5)")
    tsx = tsx_path(n)
    if tsx.exists():
        for i, line in enumerate(tsx.read_text(encoding="utf-8").splitlines(), 1):
            if re.search(r"\b(from|durationInFrames|delay)=\{\s*\d", line):
                problems.append(f"Ep{n:02d}.tsx:{i} hard-coded frame number; use cue()/sceneFrames()")
    cues = OUT / out_name(n, "_cues.json")
    if cues.exists():
        seg_start = {s["id"]: s["start"] for s in timing["segments"]}
        for c in load_json(cues):
            want = seg_start.get(c["segment"])
            if want is not None and abs(c["sec"] - want) > SYNC_TOL:
                problems.append(f"{c['scene']} animation at {c['sec']:.2f} s, segment at {want:.2f} s")
    if problems:
        r.add("Sync", "FAIL", f"{len(problems)} problem(s)", problems)
    elif not tsx.exists():
        r.add("Sync", "SKIP" if r.stage == "plan" else "FAIL", f"remotion/src/episodes/Ep{n:02d}.tsx not written yet")
    else:
        r.add("Sync", "PASS", "lead-ins 1.0–1.5 s; all animation times come from timing.json")


def ffprobe_duration(path: Path) -> float | None:
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                              "-of", "default=nw=1:nk=1", str(path)],
                             capture_output=True, text=True, check=True).stdout
        return float(out.strip())
    except (subprocess.CalledProcessError, ValueError, FileNotFoundError):
        return None


def measure_loudness(path: Path) -> tuple[float, float] | None:
    try:
        res = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
                              "-af", "ebur128=peak=true", "-f", "null", "-"],
                             capture_output=True, text=True)
    except FileNotFoundError:
        return None
    tail = res.stderr[res.stderr.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", tail)
    p = re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", tail)
    if not i or not p:
        return None
    return float(i.group(1)), float(p.group(1)) if p.group(1) != "-inf" else -99.0


def check_loudness(r: Report, n: int, d: Path):
    mp4 = OUT / out_name(n, ".mp4")
    target = mp4 if mp4.exists() else d / "narration_mix_norm.wav"
    if not target.exists():
        r.add("Loudness", "SKIP" if r.stage == "plan" else "FAIL", "no rendered audio yet")
        return
    m = measure_loudness(target)
    if not m:
        r.add("Loudness", "FAIL", f"could not measure {target.name}")
        return
    lufs, peak = m
    ok = LUFS[0] <= lufs <= LUFS[1] and peak <= TRUE_PEAK
    r.add("Loudness", "PASS" if ok else "FAIL", f"{lufs:.1f} LUFS, true peak {peak:.1f} dBTP ({target.name})")


def fetch_status(url: str, timeout: float = 20) -> tuple[int | None, str]:
    req = urllib.request.Request(url, method="GET", headers={
        "User-Agent": "Mozilla/5.0 (link checker for an open course)", "Accept": "text/html,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.geturl()
    except urllib.error.HTTPError as e:
        return e.code, url
    except Exception as e:  # noqa: network errors of any kind
        return None, str(e)[:80]


def doi_registered(doi: str) -> bool:
    """The DOI handle API answers even when a publisher blocks robots."""
    try:
        with urllib.request.urlopen(f"https://doi.org/api/handles/{doi}", timeout=20) as resp:
            return json.load(resp).get("responseCode") == 1
    except Exception:  # noqa
        return False


def check_sources(r: Report, script: dict, offline: bool):
    links = list(dict.fromkeys(script["source_links"]))
    if offline:
        r.add("Sources", "SKIP" if r.stage == "plan" else "FAIL", f"{len(links)} link(s) not checked (--offline)")
        return
    manual = {}
    mp = CONFIG / "link_overrides.json"
    if mp.exists():
        manual = load_json(mp).get("checked_by_hand", {})
    bad, notes = [], []
    for url in links:
        code, final = fetch_status(url)
        if code == 200:
            continue
        doi = re.match(r"https?://(?:dx\.)?doi\.org/(10\..+)$", url)
        if doi and code in (403, 429) and doi_registered(doi.group(1)):
            notes.append(f"{url} -> {code} from the publisher (blocks robots); DOI is registered")
            continue
        if url in manual:
            notes.append(f"{url} -> {code}; checked by hand on {manual[url]}")
        else:
            bad.append(f"{url} -> {code or final}")
    if bad:
        r.add("Sources", "FAIL", f"{len(bad)} of {len(links)} link(s) not 200 "
              "(if a site blocks robots, open it by hand and add it to config/link_overrides.json)", bad)
    else:
        r.add("Sources", "PASS", f"{len(links)} link(s) reachable", notes)


def norm(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def check_captions(r: Report, timing: dict, n: int):
    srt = OUT / out_name(n, ".srt")
    if not srt.exists():
        r.add("Captions", "SKIP" if r.stage == "plan" else "FAIL", "out/epNN.srt missing")
        return
    blocks = [b.split("\n") for b in srt.read_text(encoding="utf-8").strip().split("\n\n")]
    problems = []
    caption_text = []
    for b in blocks:
        lines = b[2:]
        if len(lines) > 2:
            problems.append(f"caption {b[0]} has {len(lines)} lines")
        for line in lines:
            if len(line) > 42:
                problems.append(f"caption {b[0]} line has {len(line)} characters")
        caption_text.append(" ".join(lines))
    spoken = norm(" ".join(s["text"] for s in timing["segments"] if s["type"] == "speech"))
    if norm(" ".join(caption_text)) != spoken:
        problems.append("caption text is not identical to the script")
    if timing.get("estimated"):
        problems.append("captions were timed from an estimate, not from the real audio")
    r.add("Captions", "FAIL" if problems else "PASS",
          "100 % of the narration, text identical to the script" if not problems else "", problems)


def check_chapters(r: Report, script: dict, timing: dict, d: Path):
    sys.path.insert(0, str(Path(__file__).parent))
    from make_description import validate
    p = d / "chapters.json"
    if not p.exists():
        r.add("Chapters", "FAIL", "chapters.json missing; run make_description.py --draft-chapters")
        return
    ch = load_json(p)
    problems = validate(ch["chapters"], timing)
    if problems:
        r.add("Chapters", "FAIL", "; ".join(problems))
    elif not ch.get("approved"):
        r.add("Chapters", "FAIL" if r.stage == "final" else "WARN", "drafted, not yet approved by the owner")
    else:
        r.add("Chapters", "PASS", f"{len(ch['chapters'])} chapters approved")


def check_scenes_built(r: Report, script: dict, n: int):
    """Every scene of kind 'scene' needs its own component in EpNN.tsx (no animatic placeholders)."""
    tsx = tsx_path(n)
    reg, key = registry_key(n)
    if not tsx.exists() or not reg.exists() or key not in reg.read_text(encoding="utf-8"):
        r.add("Scenes", "FAIL", f"{tsx.name} missing or not registered in {reg.name}")
        return
    src = tsx.read_text(encoding="utf-8")
    m = re.search(r"scenes:\s*\{([^}]*)\}", src)
    built = set(re.findall(r"\b(s\d\d)\s*:", m.group(1))) if m else set()
    missing = [sc["id"] for sc in script["scenes"] if sc["kind"] == "scene" and sc["id"] not in built]
    r.add("Scenes", "FAIL" if missing else "PASS",
          "placeholders left: " + ", ".join(missing) if missing else "every scene has its own animation")


def check_files(r: Report, n: int):
    want = [OUT / out_name(n, x) for x in (".mp4", ".srt", "_description.txt", "_thumbnail.png")]
    missing = [p.name for p in want if not p.exists()]
    r.add("Deliverables", "FAIL" if missing else "PASS",
          "missing: " + ", ".join(missing) if missing else "mp4, srt, description, thumbnail")


def run(n: int, stage: str, offline: bool) -> Report:
    d = ep_dir(n)
    r = Report(n, stage)
    script = load_json(d / "script.json")
    timing = load_json(d / "timing.json")
    if stage == "final" and timing.get("estimated"):
        r.add("Timing", "FAIL", "timing.json is an estimate; generate or record the voice first")
    check_script(r, script)
    if SERIES != "emb":
        check_v2_blocks(r, script)
    check_runtime(r, timing, OUT / out_name(n, ".mp4") if stage == "final" else None)
    check_onscreen(r, script)
    check_code(r, script, d)
    check_silence(r, timing)
    check_sync(r, timing, n)
    check_chapters(r, script, timing, d)
    if stage == "final":
        check_loudness(r, n, d)
        check_sources(r, script, offline)
        check_captions(r, timing, n)
        check_scenes_built(r, script, n)
        check_files(r, n)
    return r


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--episodes", default="1")
    ap.add_argument("--stage", choices=["plan", "final"], default="plan")
    ap.add_argument("--offline", action="store_true", help="skip the link check")
    ap.add_argument("--quiet", action="store_true", help="one line per episode")
    args = ap.parse_args(argv)
    OUT.mkdir(parents=True, exist_ok=True)
    all_ok = True
    for n in episode_numbers(args.episodes):
        r = run(n, args.stage, args.offline)
        save_json(OUT / out_name(n, "_check.json"), {"episode": n, "stage": r.stage, "ok": r.ok, "checks": r.rows})
        all_ok &= r.ok
        if args.quiet:
            summary = " ".join(f"{x['check']}:{x['status']}" for x in r.rows)
            print(f"ep{n:02d} {'OK  ' if r.ok else 'FAIL'} {summary}")
            continue
        print(f"\nEpisode {n} · stage {r.stage} · {'ACCEPTED' if r.ok else 'REJECTED'}")
        for x in r.rows:
            print(f"  {x['status']:4}  {x['check']:15} {x['detail']}")
            for it in x["items"][:12]:
                print(f"          - {it}")
            if len(x["items"]) > 12:
                print(f"          … {len(x['items']) - 12} more in out/ep{n:02d}_check.json")
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
