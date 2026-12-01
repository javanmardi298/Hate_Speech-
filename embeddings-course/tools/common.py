"""Shared helpers for the embeddings-course tools.

Everything here is deliberately dependency-free (standard library only) so the
parser, timing estimate, captions, description and checks run anywhere.
"""
from __future__ import annotations

import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# One channel, several series (bible 3.12). SERIES=emb keeps the original layout;
# SERIES=lm or rag works in series/<code>/ and writes out/<code>/<code>-epNN.*
SERIES = os.environ.get("SERIES", "emb").lower()
SERIES_GUIDES = {"lm": "language-modeling-course-guide.md", "rag": "rag-course-guide.md"}
if SERIES == "emb":
    BASE = ROOT
    GUIDE = ROOT / "guide" / "embeddings-course-guide.md"
    OUT = ROOT / "out"
else:
    if SERIES not in SERIES_GUIDES:
        raise SystemExit(f"unknown SERIES={SERIES!r} (emb, lm, rag)")
    BASE = ROOT / "series" / SERIES
    GUIDE = BASE / "guide" / SERIES_GUIDES[SERIES]
    OUT = ROOT / "out" / SERIES
EPISODES = BASE / "episodes"
CONFIG = BASE / "config"
NOTEBOOKS = BASE / "notebooks"
REQUIREMENTS = BASE / "requirements.txt"
BIBLE = ROOT / "bible" / "channel-production-bible.md"
CODE = SERIES.upper()


def ep_dir(n: int) -> Path:
    return EPISODES / f"ep{n:02d}"


def out_name(n: int, suffix: str = "") -> str:
    """Output file name: epNN.mp4 for EMB, <code>-epNN.mp4 for the other series (bible 3.10)."""
    return f"ep{n:02d}{suffix}" if SERIES == "emb" else f"{SERIES}-ep{n:02d}{suffix}"


def comp_id(n: int) -> str:
    """Remotion composition id: Ep07 for EMB, LMEp07 / RAGEp07 for the other series."""
    return f"Ep{n:02d}" if SERIES == "emb" else f"{CODE}Ep{n:02d}"


def n_episodes() -> int:
    p = CONFIG / "series.json"
    if p.exists():
        return len(json.loads(p.read_text(encoding="utf-8"))["episodes"])
    return 32


def load_json(path: Path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def save_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def load_config(name: str) -> dict:
    return load_json(CONFIG / name)


_WORD = re.compile(r"[\w’'‘\-]+", re.UNICODE)


def count_words(text: str) -> int:
    """Words as a listener hears them (hyphenated words count once)."""
    return len(_WORD.findall(text))


def fmt_ts(sec: float) -> str:
    """Seconds -> M:SS (or H:MM:SS) for YouTube chapters."""
    sec = int(round(sec))
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m:02d}:{s:02d}"


def fmt_srt(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def episode_numbers(arg: str | None, available=None) -> list[int]:
    """Parse '1', '1-4', '1,3,7' or 'all'."""
    if available is None:
        available = range(1, n_episodes() + 1)
    if not arg or arg == "all":
        return list(available)
    out: list[int] = []
    for part in arg.split(","):
        if "-" in part:
            a, b = part.split("-")
            out.extend(range(int(a), int(b) + 1))
        else:
            out.append(int(part))
    return out
