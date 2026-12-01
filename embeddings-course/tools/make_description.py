#!/usr/bin/env python3
"""Step 6b · Chapters and description (guide 3.7 and 3.10).

script.json + timing.json (+ chapters.json) -> out/epNN_description.txt

Chapters
  The scripts do not name chapters, so the agent drafts them:
      python tools/make_description.py --episodes 1 --draft-chapters
  writes episodes/epNN/chapters.json with "approved": false. The owner edits the
  titles (at most 5 words) and sets "approved": true at the animatic gate. The
  description is only written from approved chapters, unless --allow-draft.

  YouTube rules enforced: first chapter at 00:00, at least 3 chapters, each at
  least 10 s long.

Links (notebook, playlist, previous/next) come from config/channel.json.

Usage:  python tools/make_description.py --episodes 1
"""
from __future__ import annotations

import argparse
import re
import sys

from common import SERIES, OUT, ep_dir, episode_numbers, fmt_ts, load_config, load_json, n_episodes, out_name, save_json

MISTAKE = re.compile(r"common (mistake|misunderstanding|misconception|trap)|a mistake people", re.I)


def scene_starts(timing: dict) -> dict:
    """Scene start times; a scene that opens a topic starts at its title card."""
    start = {s["id"]: s["start"] for s in timing["scenes"]}
    for c in timing.get("cards", []):
        if c["type"] == "section":
            start[c["before"]] = c["start"]
    first = timing["scenes"][0]["id"]
    start[first] = 0.0  # the opening title belongs to the first chapter
    return start


def scene_text(sc: dict) -> str:
    return " ".join(s["text"] for s in sc["segments"] if s["type"] == "speech")


def short_title(text: str, n: int = 5) -> str:
    words = re.sub(r"[“”\"'‘’]", "", text).split()
    return " ".join(words[:n]).rstrip(".,:;·")


def cold_open_question(scenes: list[dict]) -> str:
    qs = []
    for sc in scenes:
        if sc["kind"] == "title_sting":
            break
        qs += re.findall(r"[^.!?]*\?", scene_text(sc))
    return qs[-1].strip() if qs else "Cold open"


def draft_chapters(script: dict, timing: dict) -> list[dict]:
    scenes = script["scenes"]
    start = scene_starts(timing)
    kinds = [s["kind"] for s in scenes]
    t_idx = kinds.index("title_sting") if "title_sting" in kinds else 0
    nb = [i for i, k in enumerate(kinds) if k == "notebook"]
    recap = [i for i, k in enumerate(kinds) if k == "recap"]
    end = kinds.index("end_screen") if "end_screen" in kinds else len(scenes)

    mistake = None
    for i in range(t_idx + 1, nb[0] if nb else end):
        segs = [s for s in scenes[i]["segments"] if s["type"] == "speech"]
        if segs and MISTAKE.search(segs[0]["text"]):
            mistake = i
            break
        # "Before we go, let's clear up one common misunderstanding." closes the
        # scene before the mistake scene
        if (segs and MISTAKE.search(segs[-1]["text"]) and i + 1 < len(scenes)
                and scenes[i + 1]["kind"] == "scene"):
            mistake = i + 1
            break

    body_end = min(x for x in [mistake, nb[0] if nb else None, recap[0] if recap else None, end] if x is not None)
    body = list(range(t_idx + 1, body_end))
    chapters = [{"scene": scenes[0]["id"], "title": "Introduction", "role": "cold_open"}]
    sec_path = ep_dir(script["episode"]) / "sections.json"
    secs = load_json(sec_path)["sections"] if sec_path.exists() else []
    topical = [x for x in secs if not (nb and x["scene"] == scenes[nb[0]]["id"])]
    if topical and not load_json(sec_path).get("draft"):
        for k, x in enumerate(topical):   # the owner's topics become the beat chapters
            chapters.append({"scene": x["scene"], "title": x["title"], "role": f"beat{k + 1}"})
        body = []
    if body:
        # three beats: split the body scenes into three groups of similar length
        t0, t1 = start[scenes[body[0]]["id"]], start[scenes[body_end]["id"]] if body_end < len(scenes) else timing["total_sec"]
        for b in range(3):
            target = t0 + (t1 - t0) * b / 3
            i = min(body, key=lambda k: abs(start[scenes[k]["id"]] - target))
            if any(c["scene"] == scenes[i]["id"] for c in chapters):
                continue
            sc = scenes[i]
            label = (sc["onscreen"] or sc["labels"] or [sc["visual"]])[0]
            chapters.append({"scene": sc["id"], "title": short_title(label), "role": f"beat{b + 1}"})
    if mistake is not None:
        chapters.append({"scene": scenes[mistake]["id"], "title": "A common mistake", "role": "mistake"})
    if nb:
        chapters.append({"scene": scenes[nb[0]]["id"], "title": "Hands-on in Python", "role": "handson"})
    if recap:
        chapters.append({"scene": scenes[recap[0]]["id"], "title": "Recap", "role": "recap"})
    chapters.sort(key=lambda c: start[c["scene"]])
    return chapters


def validate(chapters: list[dict], timing: dict) -> list[str]:
    start = scene_starts(timing)
    problems = []
    times = [start[c["scene"]] for c in chapters]
    if not chapters or times[0] != 0:
        problems.append("first chapter must start at 00:00")
    if len(chapters) < 3:
        problems.append("YouTube needs at least 3 chapters")
    ends = times[1:] + [timing["total_sec"]]
    for c, a, b in zip(chapters, times, ends):
        if b - a < 10:
            problems.append(f"chapter '{c['title']}' is shorter than 10 s")
        if len(c["title"].split()) > 5:
            problems.append(f"chapter title '{c['title']}' has more than 5 words")
    return problems


def plain_source(text: str) -> str:
    text = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r"\2", text)
    return re.sub(r"[*`]", "", text)


def promise(goals: str) -> str:
    g = goals.strip().rstrip(".")
    return f"By the end of this episode you can {g}."


def build_description(script: dict, timing: dict, chapters: list[dict], channel: dict) -> str:
    n = script["episode"]
    start = scene_starts(timing)
    mod = script["module"]
    links = channel.get("episodes", {})
    prev_url = links.get(str(n - 1), "<previous episode link>") if n > 1 else None
    next_url = links.get(str(n + 1), "<next episode link>") if n < n_episodes() else None
    lines = [promise(script["goals"]), "", "Chapters"]
    lines += [f"{fmt_ts(start[c['scene']])} {c['title']}" for c in chapters]
    lines += ["", "Sources (textbooks and papers)"]
    lines += [f"- {plain_source(s)}" for s in script["sources"]]
    nb = channel.get("notebook_url_template", "<GitHub link to the module notebook>")
    if SERIES != "emb" and script.get("related"):
        lines += ["", "Related episodes: " + " · ".join(script["related"])]
    lines += ["", f"Practice notebook: {nb.format(module=mod)}",
              f"Series playlist: {channel.get('series_playlist', '<link>')}"]
    pn = []
    if prev_url:
        pn.append(f"Previous: {prev_url}")
    if next_url:
        pn.append(f"Next: {next_url}")
    if pn:
        lines.append(" · ".join(pn))
    if SERIES != "emb":   # bible 3.7 template v2: corrections and a truthful transparency line (3.11 item 10)
        lines += ["", f"Corrections: {channel.get('corrections', {}).get(str(n), 'none yet')}",
                  "How this video was made: " + channel.get("transparency", "")]
    elif channel.get("synthetic_voice_note") and channel.get("voice") == "tts":
        lines += ["", channel["synthetic_voice_note"]]
    lines += ["", " ".join(channel.get("hashtags", ["#NLP", "#Embeddings", "#MachineLearning"]))]
    return "\n".join(lines) + "\n"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--episodes", default="1")
    ap.add_argument("--draft-chapters", action="store_true", help="(re)write chapters.json drafts")
    ap.add_argument("--allow-draft", action="store_true", help="use unapproved chapters")
    args = ap.parse_args(argv)
    channel = load_config("channel.json")
    rc = 0
    for n in episode_numbers(args.episodes):
        d = ep_dir(n)
        script, timing = load_json(d / "script.json"), load_json(d / "timing.json")
        cpath = d / "chapters.json"
        if args.draft_chapters or not cpath.exists():
            if cpath.exists() and load_json(cpath).get("approved"):
                print(f"ep{n:02d}: chapters.json is approved; not overwriting")
            else:
                save_json(cpath, {"approved": False, "chapters": draft_chapters(script, timing)})
                print(f"ep{n:02d}: drafted {cpath.relative_to(d.parent.parent)}")
            if args.draft_chapters:
                continue
        ch = load_json(cpath)
        problems = validate(ch["chapters"], timing)
        if problems:
            print(f"ep{n:02d}: chapter problems: " + "; ".join(problems), file=sys.stderr)
            rc = 1
            continue
        if not ch.get("approved") and not args.allow_draft:
            print(f"ep{n:02d}: chapters not approved by the owner yet (chapters.json)", file=sys.stderr)
            rc = 1
            continue
        OUT.mkdir(parents=True, exist_ok=True)
        path = OUT / out_name(n, "_description.txt")
        path.write_text(build_description(script, timing, ch["chapters"], channel), encoding="utf-8")
        print(f"wrote {path.relative_to(OUT.parent)}")
    return rc


if __name__ == "__main__":
    sys.exit(main())
