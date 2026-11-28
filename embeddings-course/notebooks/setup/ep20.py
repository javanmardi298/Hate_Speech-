# Episode 20 · embed() from Episode 19; random_sentences = 2,000 random Wikipedia sentences.
from datasets import load_dataset
from helpers import require
require(globals(), 19, panels=1)
_wiki = load_dataset("sentence-transformers/wikipedia-en-sentences", split="train", streaming=True)
random_sentences = [r["sentence"] for r in _wiki.shuffle(seed=0, buffer_size=50_000).take(2_000)]

# %% extras
# "In the notebook you'll see the STS-B correlation improve too."
from scipy.stats import spearmanr
sts = load_dataset("sentence-transformers/stsb", split="test")[:]   # plain lists
A = embed(sts["sentence1"], "mean").numpy()
B = embed(sts["sentence2"], "mean").numpy()


def _white(M):
    M = (M - mu) @ (U / np.sqrt(S))[:, :256]
    return M / np.linalg.norm(M, axis=1, keepdims=True)


def _cos(M, N):
    return np.sum(M * N, axis=1) / (np.linalg.norm(M, axis=1) * np.linalg.norm(N, axis=1))


print("STS-B Spearman, raw:", round(spearmanr(_cos(A, B), sts["score"])[0], 3),
      "· whitened:", round(spearmanr(_cos(_white(A), _white(B)), sts["score"])[0], 3))
