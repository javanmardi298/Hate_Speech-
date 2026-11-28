"""Tests for the production tools. Run: python -m pytest tests -q (standard library only)."""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import check_episode  # noqa: E402
import make_description  # noqa: E402
import make_srt  # noqa: E402
import parse_guide  # noqa: E402
import tts  # noqa: E402
from common import GUIDE  # noqa: E402

TEXT = GUIDE.read_text(encoding="utf-8")
EPISODES = parse_guide.split_episodes(TEXT)


def parsed(n):
    return parse_guide.parse_episode(next(e for e in EPISODES if e["n"] == n))


def test_all_32_episodes_parse():
    assert [e["n"] for e in EPISODES] == list(range(1, 33))
    for e in EPISODES:
        d = parse_guide.parse_episode(e)
        kinds = [s["kind"] for s in d["scenes"]]
        assert "title_sting" in kinds and kinds[-1] == "end_screen"
        assert any(k == "notebook" for k in kinds)
        assert d["sources"] and d["practice"] and d["short"]


def test_code_is_never_spoken_and_markers_become_silences():
    for e in EPISODES:
        d = parse_guide.parse_episode(e)
        for sc in d["scenes"]:
            for seg in sc["segments"]:
                if seg["type"] == "speech":
                    assert "[beat]" not in seg["text"] and "[pause]" not in seg["text"]
                    assert "```" not in seg["text"] and "[VISUAL]" not in seg["text"]
                    assert "*" not in seg["text"]


def test_every_episode_has_exactly_one_predict_pause():
    for e in EPISODES:
        d = parse_guide.parse_episode(e)
        n = sum(1 for sc in d["scenes"] for s in sc["segments"] if s.get("predict"))
        assert n == 1, (e["n"], n)


def test_narration_words_survive_parsing():
    """Every word of narration in the guide reaches script.json (nothing lost or invented)."""
    d = parsed(1)
    spoken = " ".join(s["text"] for sc in d["scenes"] for s in sc["segments"] if s["type"] == "speech")
    assert "Here are three words. Two of them belong together." in spoken
    assert "Some *directions*" not in spoken and "some directions do carry meaning" in spoken


def test_pronunciation_applies_to_tts_input_only():
    pron = parse_guide.parse_pronunciation(TEXT)
    assert tts.tts_text("word2vec and SBERT beat BERT", pron) == "word-to-vec and ess-burt beat burt"
    assert tts.tts_text("MMTEB not MTEB", pron) == "double-em teb not em-teb"


def test_estimated_runtime_in_range_at_calibrated_pace():
    eng = tts.EstimateEngine({"wpm": 130})
    for n in (1, 16, 31):
        t = tts.build_timing(parsed(n), eng, ROOT / "out", {}, seed=1)
        assert 7 * 60 <= t["total_sec"] <= 10.5 * 60


def test_silence_variation_stays_in_range():
    import random
    rng = random.Random(0)
    for _ in range(500):
        assert 0.3 <= tts.vary("beat", 0.4, rng) <= 0.5
        assert 0.8 <= tts.vary("pause", 1.0, rng) <= 1.2
        assert 2.0 <= tts.vary("predict", 2.5, rng) <= 3.0


def test_captions_are_exact_script_text_and_within_limits():
    t = tts.build_timing(parsed(7), tts.EstimateEngine({"wpm": 130}), ROOT / "out", {}, seed=1)
    srt = make_srt.build_srt(t)
    blocks = [b.split("\n") for b in srt.strip().split("\n\n")]
    for b in blocks:
        assert len(b[2:]) <= 2 and all(len(line) <= 42 for line in b[2:])
    caption = " ".join(" ".join(b[2:]) for b in blocks)
    spoken = " ".join(s["text"] for s in t["segments"] if s["type"] == "speech")
    assert re.sub(r"\s+", " ", caption) == re.sub(r"\s+", " ", spoken)


def test_chapter_drafts_follow_youtube_rules():
    for n in range(1, 33):
        d = parsed(n)
        t = tts.build_timing(d, tts.EstimateEngine({"wpm": 130}), ROOT / "out", {}, seed=1)
        ch = make_description.draft_chapters(d, t)
        assert make_description.validate(ch, t) == [], n


def test_code_panels_within_limits():
    for e in EPISODES:
        for sc in parse_guide.parse_episode(e)["scenes"]:
            if "code" in sc:
                assert len(sc["code"]["lines"]) <= 10
                assert all(len(x) <= 72 for x in sc["code"]["lines"])
                compile("\n".join(sc["code"]["lines"]), "panel", "exec")


def test_formula_detection():
    assert check_episode.FORMULA.search("cos(a, b) = a · b / (‖a‖ ‖b‖)")
    assert not check_episode.FORMULA.search("Two sentences share no words at all here today")
