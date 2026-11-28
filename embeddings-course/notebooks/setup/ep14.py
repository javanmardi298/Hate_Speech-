# Episode 14 · early_news and late_news: BBC News articles from 2017 and from 2024.
# Source: RealTimeData/bbc_news_alltime on Hugging Face (BBC copyright; use for
# practice only, never on screen). Swap in any two periods of your own text.
import re
from datasets import load_dataset
from helpers import QUICK

MONTHS = 3 if QUICK else 12


def _news(year):
    sents = []
    for m in range(1, MONTHS + 1):
        ds = load_dataset("RealTimeData/bbc_news_alltime", f"{year}-{m:02d}", split="train")
        for text in ds["content"]:
            for s in re.split(r"(?<=[.!?])\s+", text or ""):
                toks = re.findall(r"[a-z]+", s.lower())
                if len(toks) > 3:
                    sents.append(toks)
    return sents


early_news, late_news = _news(2017), _news(2024)

# %% extras
# The control from the narration: same period, two seeds. Words that "move" here are only unstable.
ctrl_a = Word2Vec(early_news, **{**opts, "seed": 1}).wv
ctrl_b = Word2Vec(early_news, **{**opts, "seed": 2}).wv
shared_c = [w for w in ctrl_a.index_to_key if w in ctrl_b.key_to_index]
Ac = np.stack([ctrl_a.get_vector(w, norm=True) for w in shared_c])
Bc = np.stack([ctrl_b.get_vector(w, norm=True) for w in shared_c])
Rc, _ = orthogonal_procrustes(Ac, Bc)
noise = dict(zip(shared_c, 1 - np.sum((Ac @ Rc) * Bc, axis=1)))
for w in ["cloud", "stream", "tweet", "virus", "lockdown"]:
    if w in shared:
        k = shared.index(w)
        print(w, "shift", round(float(shift[k]), 2), "· same-period noise", round(float(noise.get(w, float("nan"))), 2))
