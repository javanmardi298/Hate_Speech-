#!/usr/bin/env python3
"""Real data for LM visuals (bible 3.4 rule, 3.10 Step 3): each function writes
series/lm/episodes/epNN/data/<name>.json with model, dataset, date and settings.

Usage:  python series/lm/notebooks/visuals.py 1 2 ...   (episode numbers)
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent / "setup"))
import helpers  # noqa: E402

_cache = {}


def qwen():
    if "q" not in _cache:
        _cache["q"] = helpers.load_qwen()
    return _cache["q"]


def gpt2():
    if "g" not in _cache:
        _cache["g"] = helpers.load_gpt2()
    return _cache["g"]


def dice(model, tok, text, k=5):
    return [{"text": t, "p": round(p, 4)} for t, p in helpers.next_token_probs(model, tok, text, k)]


def ep1():
    m, t = qwen()
    helpers.save_visual(1, "dice_france", dice(m, t, "The capital of France is"),
                        model="Qwen/Qwen3-0.6B", dataset="fixed prompt (guide 3.E)", settings="softmax of the last-position logits, top 5")


EPISODES = {1: ep1}

if __name__ == "__main__":
    for a in sys.argv[1:]:
        EPISODES[int(a)]()
