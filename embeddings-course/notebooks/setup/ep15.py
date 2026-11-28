# Episode 15 · fastText Wikipedia vectors (CC BY-SA) for English and German, and the
# MUSE bilingual dictionaries (CC BY-NC 4.0, practice only) with their train/test split.
import numpy as np
from helpers import QUICK, download, head_lines, load_vec

N = 50_000 if QUICK else 200_000
BASE = "https://dl.fbaipublicfiles.com/fasttext/vectors-wiki/"
en_words, en_M = load_vec(head_lines(BASE + "wiki.en.vec", N, f"wiki.en.{N}.vec"))
de_all, de_M = load_vec(head_lines(BASE + "wiki.de.vec", N, f"wiki.de.{N}.vec"))
en, de = dict(zip(en_words, en_M)), dict(zip(de_all, de_M))
de_words = de_all[:10_000]                   # the 10,000 most frequent German words
de_top = de_M[:10_000]
_de_set = set(de_words)


def _pairs(name, need_top=False):
    path = download("https://dl.fbaipublicfiles.com/arrival/dictionaries/" + name)
    seen, out = set(), []
    for line in open(path, encoding="utf-8"):
        s, t = line.split()
        if s in seen or s not in en or t not in de or (need_top and t not in _de_set):
            continue
        seen.add(s)                          # one translation per English word
        out.append((s, t))
    return out


train_pairs = _pairs("en-de.0-5000.txt")[:5_000]
test_pairs = _pairs("en-de.5000-6500.txt", need_top=True)

# %% before panel 2
# For the hub penalty: the 10,000 most frequent English words, mapped and normalized.
en_top_mapped = unit(en_M[:10_000] @ W.T)
