# Episode 16 · GloVe; p = word probabilities from text8; sentences = all STS-B sentences.
from collections import Counter
import gensim.downloader as api
from datasets import load_dataset
from helpers import get_text8

if "glove" not in globals():
    glove = api.load("glove-wiki-gigaword-100")
_counts = Counter(open(get_text8()).read().split())
_total = sum(_counts.values())


class _Prob(dict):
    def __missing__(self, w):                 # words text8 never saw: count of one
        return 1 / _total


p = _Prob({w: c / _total for w, c in _counts.items()})
_sts = load_dataset("sentence-transformers/stsb", split="train")
sentences = list(dict.fromkeys(list(_sts["sentence1"]) + list(_sts["sentence2"])))

# %% extras
# "On the STS-B benchmark, the notebook compares this with a plain average."
from scipy.stats import spearmanr
test = load_dataset("sentence-transformers/stsb", split="test")[:]   # plain lists
for name, f in [("average", avg), ("SIF", sif)]:
    sims = [cos(f(x), f(y)) for x, y in zip(test["sentence1"], test["sentence2"])]
    print(name, "STS-B test Spearman:", round(spearmanr(sims, test["score"])[0], 3))
