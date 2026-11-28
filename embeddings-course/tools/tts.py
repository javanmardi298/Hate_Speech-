#!/usr/bin/env python3
"""Step 2 · Voice (guide 3.3 and 3.10).

script.json -> audio/sNN_kNN.wav (one file per speech segment)
            -> narration.wav     (all segments with real silences, 48 kHz mono)
            -> timing.json       (start/end of every segment and scene)

Engines
  estimate   no audio; durations from word count at the calibrated pace.
             Use it before animating to check the runtime (3.10, Step 7).
  kokoro     Kokoro-82M (Apache-2.0), one fixed voice and speed.
  chatterbox Chatterbox (MIT), exaggeration and cfg_weight from config.
  recorded   the owner's own recordings, named by segment id; only measured.

Silences get ±15 % random variation (seeded per episode, so a re-run gives the
same timing): beat 0.3–0.5 s, pause 0.8–1.2 s, predict 2–3 s.

The pronunciation table (config/pronunciation.json) is applied to the TTS input
only. The text in script.json, timing.json and the captions never changes.

Usage
  python tools/tts.py --episodes 1 --engine estimate
  python tools/tts.py --episodes 1 --engine kokoro
  python tools/tts.py calibrate --engine kokoro     # sets config/voice.json
"""
from __future__ import annotations

import argparse
import random
import re
import sys
from pathlib import Path

from common import CONFIG, count_words, ep_dir, episode_numbers, load_config, load_json, save_json

SR = 48_000
TITLE_STING_SEC = 3.5      # the opening title card at 0:00 (guide 1.2: title first)
SECTION_SEC = 2.5          # topic title card = the 2–3 s pause between main topics
END_SCREEN_SEC = 20.0
SCENE_MIN_SEC = 3.0
SCENE_TAIL_SEC = 0.3
RANGES = {  # hard limits from 3.3 / 3.10 after the ±15 % variation
    "beat": (0.3, 0.5),
    "pause": (0.8, 1.2),
    "predict": (2.0, 3.0),
    "para": (0.2, 0.3),
}


# ----------------------------------------------------------------- text prep
def tts_text(text: str, pron: dict) -> str:
    """Apply respellings to the TTS input. Longest terms first, whole words."""
    for term in sorted(pron, key=len, reverse=True):
        text = re.sub(rf"(?<![\w-]){re.escape(term)}(?![\w-])", pron[term], text)
    return text


def vary(kind: str, nominal: float, rng: random.Random) -> float:
    lo, hi = RANGES[kind]
    return round(min(hi, max(lo, nominal * rng.uniform(0.85, 1.15))), 3)


# ------------------------------------------------------------------- engines
class Engine:
    name = "base"

    def __init__(self, voice_cfg: dict):
        self.cfg = voice_cfg

    def synth(self, text: str, path: Path) -> float:
        raise NotImplementedError


class EstimateEngine(Engine):
    name = "estimate"

    def synth(self, text, path):
        wpm = self.cfg.get("wpm", 130)
        return round(count_words(text) / wpm * 60, 3)


class RecordedEngine(Engine):
    name = "recorded"

    def synth(self, text, path):
        if not path.exists():
            raise FileNotFoundError(f"missing recording {path}")
        return round(wav_duration(path), 3)


class KokoroEngine(Engine):
    name = "kokoro"

    def __init__(self, voice_cfg):
        super().__init__(voice_cfg)
        from kokoro import KPipeline  # noqa: lazy import, optional dependency
        self.pipe = KPipeline(lang_code=voice_cfg.get("lang_code", "a"))

    def synth(self, text, path):
        import numpy as np
        chunks = [audio for _, _, audio in self.pipe(
            text, voice=self.cfg.get("voice", "af_heart"), speed=self.cfg.get("speed", 1.0))]
        audio = np.concatenate([np.asarray(c, dtype="float32") for c in chunks])
        return write_wav(path, trim(audio, 24_000), 24_000)


class ChatterboxEngine(Engine):
    name = "chatterbox"

    def __init__(self, voice_cfg):
        super().__init__(voice_cfg)
        from chatterbox.tts import ChatterboxTTS  # noqa: optional dependency
        self.model = ChatterboxTTS.from_pretrained(device=voice_cfg.get("device", "cpu"))

    def synth(self, text, path):
        wav = self.model.generate(
            text,
            audio_prompt_path=self.cfg.get("audio_prompt_path"),
            exaggeration=self.cfg.get("exaggeration", 0.5),
            cfg_weight=self.cfg.get("cfg_weight", 0.4),
        )
        audio = wav.squeeze().cpu().numpy()
        return write_wav(path, trim(audio, self.model.sr), self.model.sr)


ENGINES = {e.name: e for e in (EstimateEngine, RecordedEngine, KokoroEngine, ChatterboxEngine)}


# --------------------------------------------------------------- audio utils
def trim(audio, sr, threshold=0.01, keep=0.03):
    """Cut leading/trailing silence so every gap comes from the script."""
    import numpy as np
    loud = np.flatnonzero(np.abs(audio) > threshold)
    if not len(loud):
        return audio
    pad = int(keep * sr)
    return audio[max(0, loud[0] - pad): loud[-1] + pad]


def to_48k(audio, sr):
    if sr == SR:
        return audio
    from math import gcd
    from scipy.signal import resample_poly
    g = gcd(SR, sr)
    return resample_poly(audio, SR // g, sr // g).astype("float32")


def write_wav(path: Path, audio, sr) -> float:
    import soundfile as sf
    audio = to_48k(audio, sr)
    path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(path, audio, SR, subtype="PCM_24")
    return round(len(audio) / SR, 3)


def wav_duration(path: Path) -> float:
    import soundfile as sf
    info = sf.info(path)
    return info.frames / info.samplerate


def assemble(timing: dict, d: Path, room_tone_db: float = -60.0) -> Path:
    """narration.wav: every segment at its start time, very quiet room tone under silences."""
    import numpy as np
    import soundfile as sf
    total = int(timing["total_sec"] * SR) + SR
    rng = np.random.default_rng(timing["episode"])
    out = (rng.standard_normal(total) * 10 ** (room_tone_db / 20)).astype("float32")
    for seg in timing["segments"]:
        if seg["type"] != "speech":
            continue
        audio, sr = sf.read(d / "audio" / f"{seg['id']}.wav", dtype="float32")
        audio = to_48k(audio if audio.ndim == 1 else audio.mean(1), sr)
        a = int(seg["start"] * SR)
        out[a:a + len(audio)] += audio[: total - a]
    path = d / "narration.wav"
    sf.write(path, out[: int(timing["total_sec"] * SR)], SR, subtype="PCM_24")
    return path


# ------------------------------------------------------------------- timing
def build_timing(script: dict, engine: Engine, d: Path, pron: dict, seed: int,
                 only_missing: bool = False) -> dict:
    rng = random.Random(seed)
    sections = load_sections(d)
    t = 0.0
    scenes_out, segs_out, cards = [], [], []
    spoken_sec = 0.0
    words = 0
    # opening title card: the episode title is the very first thing on screen
    cards.append({"type": "title", "start": 0.0, "end": TITLE_STING_SEC})
    t = TITLE_STING_SEC
    for sc in script["scenes"]:
        if sc["id"] in sections:   # topic title card, also the pause between topics
            sec = sections[sc["id"]]
            cards.append({"type": "section", "before": sc["id"], "start": round(t, 3),
                          "end": round(t + SECTION_SEC, 3), "title": sec["title"],
                          "subtitle": sec.get("subtitle", ""), "index": sec["index"], "of": len(sections)})
            t += SECTION_SEC
        if sc["kind"] == "end_screen":   # all sources again, then the end screen
            n_src = len(script.get("sources", []))
            dur = round(min(15.0, max(8.0, 4 + 1.2 * n_src)), 3)
            cards.append({"type": "sources", "start": round(t, 3), "end": round(t + dur, 3)})
            t += dur
        start = t
        if sc["kind"] == "end_screen":
            lead = END_SCREEN_SEC
        else:
            lead = round(rng.uniform(1.0, 1.5), 3)  # show, then tell
        t += lead
        for seg in sc["segments"]:
            if seg["type"] == "speech":
                path = d / "audio" / f"{seg['id']}.wav"
                if only_missing and path.exists() and engine.name != "estimate":
                    dur = round(wav_duration(path), 3)
                else:
                    dur = engine.synth(tts_text(seg["text"], pron), path)
                spoken_sec += dur
                words += count_words(seg["text"])
                segs_out.append({"id": seg["id"], "scene": sc["id"], "type": "speech",
                                 "start": round(t, 3), "end": round(t + dur, 3), "text": seg["text"]})
                t += dur
            else:
                kind = "predict" if seg.get("predict") else seg["kind"]
                dur = vary(kind, seg["sec"], rng)
                segs_out.append({"id": seg["id"], "scene": sc["id"], "type": "silence", "kind": kind,
                                 "start": round(t, 3), "end": round(t + dur, 3)})
                t += dur
        if sc["kind"] != "end_screen":
            t += SCENE_TAIL_SEC
        t = max(t, start + SCENE_MIN_SEC)
        scenes_out.append({"id": sc["id"], "kind": sc["kind"], "start": round(start, 3),
                           "end": round(t, 3), "lead_in": lead})
    return {
        "episode": script["episode"],
        "engine": engine.name,
        "estimated": engine.name == "estimate",
        "voice": {k: v for k, v in engine.cfg.items() if k != "notes"},
        "seed": seed,
        "total_sec": round(t, 3),
        "speech_sec": round(spoken_sec, 3),
        "words": words,
        "wpm": round(words / spoken_sec * 60, 1) if spoken_sec else None,
        "scenes": scenes_out,
        "segments": segs_out,
        "cards": cards,
    }


def load_sections(d: Path) -> dict:
    """episodes/epNN/sections.json: the 2–3 main topics, each opening with a title card."""
    p = d / "sections.json"
    if not p.exists():
        return {}
    items = load_json(p)["sections"]
    return {x["scene"]: {**x, "index": i + 1} for i, x in enumerate(items)}


# ---------------------------------------------------------------- calibrate
def calibrate(engine_name: str, target: float = 130.0) -> int:
    """Synthesize the first three narration paragraphs of Episode 1 (3.3, item 9)."""
    import tempfile
    script = load_json(ep_dir(1) / "script.json")
    pron = load_config("pronunciation.json")
    texts = [s["text"] for sc in script["scenes"] for s in sc["segments"] if s["type"] == "speech"]
    # 3.3 item 9 names the first three paragraphs, but on Ep 1 that sample read ~9 wpm faster
    # than the whole episode (short sentences, few pauses), so a longer sample is used.
    sample = texts[:20]
    cfg_all = load_config("voice.json")
    cfg = dict(cfg_all.get(engine_name, {}))
    results = []
    for speed in cfg.get("calibration_speeds", [0.8, 0.85, 0.9, 0.95, 1.0]):
        cfg["speed"] = speed
        eng = ENGINES[engine_name](cfg)
        with tempfile.TemporaryDirectory() as tmp:
            sec = sum(eng.synth(tts_text(x, pron), Path(tmp) / f"{i}.wav") for i, x in enumerate(sample))
        wpm = count_words(" ".join(sample)) / sec * 60
        results.append((speed, round(wpm, 1)))
        print(f"speed {speed:.2f}: {wpm:.1f} words per minute")
    best = min(results, key=lambda r: abs(r[1] - target))
    cfg_all[engine_name]["speed"] = best[0]
    cfg_all[engine_name]["calibrated_wpm"] = best[1]
    cfg_all["engine"] = engine_name
    cfg_all["wpm"] = best[1]
    save_json(CONFIG / "voice.json", cfg_all)
    print(f"chosen speed {best[0]} ({best[1]} wpm) saved to config/voice.json")
    if not 125 <= best[1] <= 135:
        print("WARNING: no tested speed lands in 125–135 wpm; widen calibration_speeds", file=sys.stderr)
        return 1
    return 0


def main(argv=None) -> int:
    argv = list(sys.argv[1:] if argv is None else argv)
    if argv and argv[0] == "calibrate":
        ap = argparse.ArgumentParser(prog="tts.py calibrate")
        ap.add_argument("--engine", default="kokoro")
        ap.add_argument("--target", type=float, default=130.0)
        a = ap.parse_args(argv[1:])
        return calibrate(a.engine, a.target)

    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--episodes", default="1")
    ap.add_argument("--engine", choices=sorted(ENGINES), default=None,
                    help="default: config/voice.json 'engine'")
    ap.add_argument("--wpm", type=float, help="estimate engine only: override the pace")
    ap.add_argument("--only-missing", action="store_true", help="re-use existing segment files")
    ap.add_argument("--no-assemble", action="store_true")
    args = ap.parse_args(argv)

    cfg_all = load_config("voice.json")
    engine_name = args.engine or cfg_all.get("engine", "estimate")
    cfg = dict(cfg_all.get(engine_name, {}))
    cfg.setdefault("wpm", cfg_all.get("wpm", 130))
    if args.wpm:
        cfg["wpm"] = args.wpm
    engine = ENGINES[engine_name](cfg)
    pron = load_config("pronunciation.json")
    for n in episode_numbers(args.episodes):
        d = ep_dir(n)
        script = load_json(d / "script.json")
        timing = build_timing(script, engine, d, pron, seed=1000 + n, only_missing=args.only_missing)
        name = "timing.json" if not timing["estimated"] else "timing.estimate.json"
        save_json(d / name, timing)
        real = d / "timing.json"
        if timing["estimated"] and (not real.exists() or load_json(real).get("estimated")):
            save_json(real, timing)  # never overwrite timing measured from real audio
        if not timing["estimated"] and not args.no_assemble:
            assemble(timing, d)
        m, s = divmod(timing["total_sec"], 60)
        print(f"ep{n:02d}  {engine_name:9}  {int(m)}:{s:04.1f}  ({timing['words']} words, "
              f"{timing['wpm']} wpm)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
