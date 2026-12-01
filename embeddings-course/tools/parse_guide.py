#!/usr/bin/env python3
"""Step 1 · Parse (guide 3.10).

guide/embeddings-course-guide.md  ->  episodes/epNN/script.json
                                   ->  config/pronunciation.json   (table in 3.3)
                                   ->  config/series.json          (titles, modules)

Rules implemented exactly as written in 3.10, Step 1:
  * the guide is split at every '#### Episode N' heading;
  * inside **Script**, every [VISUAL] line opens a new scene, and the narration
    paragraphs after it belong to that scene;
  * [beat] and [pause] become silence segments;
  * text inside “On-screen: …” becomes the scene's on-screen strings;
  * a fenced python block after a '[VISUAL] The Notebook…' line is never spoken:
    it becomes the scene's code field, one string per line;
  * **Sources**, **Practice** and **Short** are copied as metadata.

Additions (documented in docs/agent-notes.md):
  * other “quoted” strings in a VISUAL line are kept as `labels` (they are on
    screen too, so the 8-word check covers them);
  * *italic* emphasis is removed from the spoken text and kept in `emphasis`;
  * a [pause] directly after a question (or a sentence asking the viewer to
    "predict" or "guess") in a Notebook scene is marked
    `predict: true` (Predict badge, 2–3 s, 3.10 Step 4);
  * between two narration paragraphs a short `para` silence is inserted, so the
    TTS never runs two paragraphs together;
  * every scene gets a `kind` and the motifs its VISUAL line names.

Usage:  python tools/parse_guide.py            # all episodes
        python tools/parse_guide.py --episodes 1-4 --report
"""
from __future__ import annotations

import argparse
import re
import sys

from common import BIBLE, CONFIG, GUIDE, SERIES, count_words, ep_dir, episode_numbers, save_json

SERIES_TITLES = {"emb": "Embeddings, Explained", "lm": "Language Models, Explained", "rag": "RAG, Explained"}
EVIDENCE = re.compile(r"Evidence badge:\s*(established|strong evidence|debated)", re.I)
EVIDENCE_ANY = re.compile(r"Evidence badge:\s*([^.]+)", re.I)

EP_HEADING = re.compile(r"^#### Episode (\d+) · (.+?)\s*$", re.M)
MODULE_HEADING = re.compile(r"^### Module (\d+) · (.+?)\s*$", re.M)
ONSCREEN = re.compile(r"“On-screen:\s*(.+?)”(?=\s|$|[.,;])")
QUOTED = re.compile(r"“([^”]+)”")
MARKER = re.compile(r"\[(beat|pause)\]")
EMPH = re.compile(r"(?<![\w*])\*([^*\n]+?)\*(?![\w*])")
PREDICT_WORDS = re.compile(r"\b(predict|guess)\b", re.I)
LINK = re.compile(r"\[([^\]]+)\]\((https?://[^)\s]+)\)")

MOTIFS = {
    "MeaningMap": r"Meaning Map",
    "Arrow": r"\bThe Arrow\b|\barrows?\b",
    "Window": r"\bThe Window\b",
    "Grid": r"\bThe Grid\b|\bgrid\b|heat ?map|matrix",
    "Dial": r"\bThe Dial\b|\bDial\b",
    "Loop": r"\bThe Loop\b",
    "Library": r"\bThe Library\b",
    "Notebook": r"\bThe Notebook\b",
    "RecapCard": r"Recap card",
    "TitleSting": r"Title sting",
    "EndScreen": r"End screen",
}

# Nominal silence lengths before the ±15 % variation applied by tts.py.
BEAT_SEC = 0.4
PAUSE_SEC = 1.0
PREDICT_SEC = 2.5
PARA_SEC = 0.25


class ParseError(Exception):
    pass


def split_episodes(text: str) -> list[dict]:
    """Return [{'n', 'title', 'module', 'module_title', 'body'}]."""
    modules = [(m.start(), int(m.group(1)), m.group(2)) for m in MODULE_HEADING.finditer(text)]
    heads = list(EP_HEADING.finditer(text))
    end_of_episodes = text.find("\n## 6.")
    out = []
    for i, h in enumerate(heads):
        start = h.end()
        stop = heads[i + 1].start() if i + 1 < len(heads) else end_of_episodes
        body = text[start:stop]
        # a following '### Module' heading belongs to the next episode
        mm = MODULE_HEADING.search(body)
        if mm:
            body = body[: mm.start()]
        mod = [m for m in modules if m[0] < h.start()][-1]
        out.append({"n": int(h.group(1)), "title": h.group(2).strip(),
                    "module": mod[1], "module_title": mod[2].strip(), "body": body})
    return out


def block(body: str, label: str, until: list[str]) -> str:
    """Text after a bold label like '**Sources**' up to the next label."""
    m = re.search(re.escape(label), body)
    if not m:
        return ""
    rest = body[m.end():]
    cut = len(rest)
    for u in until:
        k = rest.find(u)
        if k != -1:
            cut = min(cut, k)
    out = rest[:cut].strip()
    return re.sub(r"\n-{3,}\s*$", "", out).strip()


def clean_speech(text: str) -> tuple[str, list[str]]:
    emphasis = EMPH.findall(text)
    text = EMPH.sub(r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text, emphasis


def is_predict_prompt(text: str) -> bool:
    """A question, or an explicit 'predict…'/'guess…' prompt, in its last sentence."""
    last = re.split(r"(?<=[.!?])\s+", text.strip())[-1]
    return last.endswith("?") or bool(PREDICT_WORDS.search(last))


def classify(visual: str) -> str:
    v = visual.lower()
    if v.startswith("title sting"):
        return "title_sting"
    if v.startswith("recap card"):
        return "recap"
    if v.startswith("end screen"):
        return "end_screen"
    if v.startswith("the notebook"):
        return "notebook"
    return "scene"


def motifs_in(visual: str) -> list[str]:
    return [name for name, pat in MOTIFS.items() if re.search(pat, visual, re.I)]


def parse_script(script: str, n: int) -> list[dict]:
    scenes: list[dict] = []
    lines = script.splitlines()
    i = 0
    para: list[str] = []

    def flush_para():
        nonlocal para
        if not para:
            return
        if not scenes:
            raise ParseError(f"Episode {n}: narration before the first [VISUAL] line")
        scenes[-1]["_paras"].append(" ".join(para))
        para = []

    while i < len(lines):
        line = lines[i].rstrip()
        if line.startswith("```"):
            flush_para()
            lang = line[3:].strip() or "text"
            j = i + 1
            code = []
            while j < len(lines) and not lines[j].startswith("```"):
                code.append(lines[j])
                j += 1
            if j == len(lines):
                raise ParseError(f"Episode {n}: unclosed code fence")
            sc = scenes[-1] if scenes else None
            if not sc or sc["kind"] != "notebook":
                raise ParseError(f"Episode {n}: code block not after a '[VISUAL] The Notebook…' line")
            if "code" in sc:
                raise ParseError(f"Episode {n}: two code blocks in scene {sc['id']}")
            while code and not code[-1].strip():
                code.pop()
            sc["code"] = {"language": lang, "lines": code}
            i = j + 1
            continue
        if line.startswith("[VISUAL]"):
            flush_para()
            visual = line[len("[VISUAL]"):].strip()
            onscreen = [s.strip() for s in ONSCREEN.findall(visual)]
            labels = [q.strip() for q in QUOTED.findall(visual) if not q.startswith("On-screen:")]
            # labels inside an On-screen string are not separate labels
            labels = [q for q in labels if not any(q in o for o in onscreen)]
            kind = classify(visual)
            sid = f"s{len(scenes) + 1:02d}"
            sc = {"id": sid, "kind": kind, "visual": visual, "motifs": motifs_in(visual),
                  "onscreen": onscreen, "labels": labels, "_paras": []}
            ev = EVIDENCE_ANY.search(visual)
            if ev:
                m_ev = EVIDENCE.search(visual)
                sc["evidence"] = {"established": "established", "strong evidence": "strong", "debated": "debated"}[m_ev.group(1).lower()] if m_ev else "INVALID:" + ev.group(1).strip()
            if re.search(r"\bDate stamp\b", visual):
                sc["datestamp"] = True
            if kind == "notebook":
                sc["panel"] = sum(1 for s in scenes if s["kind"] == "notebook") + 1
            scenes.append(sc)
        elif not line.strip():
            flush_para()
        else:
            para.append(line.strip())
        i += 1
    flush_para()

    # paragraphs -> segments
    for sc in scenes:
        segs: list[dict] = []
        for p_index, p in enumerate(sc.pop("_paras")):
            if p_index > 0 and segs and segs[-1]["type"] == "speech":
                segs.append({"type": "silence", "kind": "para", "sec": PARA_SEC})
            for piece_index, piece in enumerate(MARKER.split(p)):
                if piece_index % 2 == 1:  # a marker
                    kind = piece
                    sec = BEAT_SEC if kind == "beat" else PAUSE_SEC
                    seg = {"type": "silence", "kind": kind, "sec": sec}
                    prev = next((s for s in reversed(segs) if s["type"] == "speech"), None)
                    if (kind == "pause" and sc["kind"] == "notebook" and prev
                            and segs and segs[-1] is prev and is_predict_prompt(prev["text"])):
                        seg["predict"] = True
                        seg["sec"] = PREDICT_SEC
                    segs.append(seg)
                    continue
                text, emphasis = clean_speech(piece)
                if not text:
                    continue
                seg = {"type": "speech", "text": text}
                if emphasis:
                    seg["emphasis"] = emphasis
                segs.append(seg)
        for k, seg in enumerate(segs, start=1):
            seg_id = f"{sc['id']}_k{k:02d}"
            segs[k - 1] = {"id": seg_id, **seg}
        sc["segments"] = segs
        if sc["kind"] == "notebook" and "code" not in sc:
            raise ParseError(f"Episode {n}: Notebook scene {sc['id']} has no code block")
    return scenes


def parse_sources(text: str) -> list[dict]:
    items = []
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("- "):
            continue
        entry = line[2:].strip()
        items.append({"text": entry, "links": [u for _, u in LINK.findall(entry)]})
    return items


def parse_episode(ep: dict) -> dict:
    body, n = ep["body"], ep["n"]
    target = re.search(r"`Target ([^`]+?) · Module (\d+)`", body)
    goals = block(body, "**By the end, viewers can:**", ["**Script**"])
    script = block(body, "**Script**", ["**Sources**"])
    sources = block(body, "**Sources**", ["**Related", "**Practice"])
    related = block(body, "**Related:**", ["**Practice"])
    check = block(body, "**Check yourself:**", ["\n---", "\n#### ", "\n### "])
    practice_m = re.search(r"\*\*Practice[^*]*:\*\*", body)
    practice = block(body, practice_m.group(0), ["**Short:**"]) if practice_m else ""
    short = block(body, "**Short:**", ["**Check yourself", "\n---", "\n#### ", "\n### "])
    if not script:
        raise ParseError(f"Episode {n}: no **Script** block")
    scenes = parse_script(script, n)
    speech = [s["text"] for sc in scenes for s in sc["segments"] if s["type"] == "speech"]
    return {
        "episode": n,
        "title": ep["title"],
        "module": ep["module"],
        "module_title": ep["module_title"],
        "target": target.group(1) if target else None,
        "goals": goals,
        "scenes": scenes,
        "sources": [s["text"] for s in parse_sources(sources)],
        "source_links": [u for s in parse_sources(sources) for u in s["links"]],
        "related": [x.strip() for x in re.split(r"\s*;\s*", related) if x.strip()] if related else [],
        "practice": practice,
        "short": short,
        "check_yourself": parse_check(check),
        "word_count": count_words(" ".join(speech)),
        "word_count_handson": count_words(" ".join(
            s["text"] for sc in scenes if sc["kind"] == "notebook"
            for s in sc["segments"] if s["type"] == "speech")),
    }


def parse_check(text: str) -> list[dict]:
    items = []
    for m in re.finditer(r"^\s*\d+\.\s*Q:\s*(.+?)\s+—\s+A:\s*(.+?)\s*$", text, re.M):
        items.append({"q": m.group(1).strip(), "a": m.group(2).strip()})
    return items


def parse_pronunciation(text: str) -> dict:
    if SERIES != "emb":
        bible = BIBLE.read_text(encoding="utf-8")
        sec = bible[bible.find("**Channel pronunciation table**"):bible.find("**Audio specifications:**")]
        sec += text[text.find("### 3.C Pronunciation table"):text.find("### 3.D")]
        table = _pron_table(sec)
        # Stress capitals ("per-PLEX-ity") are spelled out letter by letter by the TTS
        # front end; inside a word respelling they are lower-cased. Letter spellings
        # such as "L-L-M" stay as they are.
        def tts_safe(v: str) -> str:
            if re.search(r"[a-z]", v):
                return re.sub(r"\b[A-Z]{2,}\b", lambda m: m.group(0).lower(), v)
            return v
        out = {}
        for k, v in table.items():   # "CRAG (benchmark)" -> CRAG; the other sense is spelled out in the script
            k2 = re.sub(r"\s*\(.*\)$", "", k)
            out.setdefault(k2, tts_safe(v))
        return out
    sec = text[text.find("**Pronunciation table**"):text.find("**Audio specifications:**")]
    return _pron_table(sec)


def _pron_table(sec: str) -> dict:
    table = {}
    for line in sec.splitlines():
        m = re.match(r"\|\s*(.+?)\s*\|\s*(.+?)\s*\|$", line)
        if not m or m.group(1) in ("Term", "---"):
            continue
        terms = [t.strip() for t in m.group(1).split("/")]
        says = [s.strip().strip('"').strip("“”") for s in re.findall(r'"([^"]+)"', m.group(2))]
        if len(says) == len(terms):
            for t, s in zip(terms, says):
                table[t] = s
        elif says:
            for t in terms:
                table[t] = says[0]
    return table


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--guide", default=str(GUIDE))
    ap.add_argument("--episodes", default="all", help="e.g. 1, 1-4, 1,7,11 or all")
    ap.add_argument("--report", action="store_true", help="print words and estimated minutes")
    args = ap.parse_args(argv)

    text = open(args.guide, encoding="utf-8").read()
    episodes = split_episodes(text)
    wanted = set(episode_numbers(args.episodes, [e["n"] for e in episodes]))
    errors = 0
    series = {"title": SERIES_TITLES[SERIES], "code": SERIES, "episodes": []}
    for ep in episodes:
        series["episodes"].append({"episode": ep["n"], "title": ep["title"],
                                   "module": ep["module"], "module_title": ep["module_title"]})
        if ep["n"] not in wanted:
            continue
        try:
            data = parse_episode(ep)
        except ParseError as e:
            print(f"ERROR {e}", file=sys.stderr)
            errors += 1
            continue
        save_json(ep_dir(ep["n"]) / "script.json", data)
        if args.report:
            w = data["word_count"]
            print(f"ep{ep['n']:02d}  {len(data['scenes']):3d} scenes  {w:5d} words "
                  f"(hands-on {data['word_count_handson']:4d})  "
                  f"speech-only {w / 135:4.1f}–{w / 125:4.1f} min")
    save_json(CONFIG / "series.json", series)
    save_json(CONFIG / "pronunciation.json", parse_pronunciation(text))
    if errors:
        print(f"{errors} episode(s) failed to parse", file=sys.stderr)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
