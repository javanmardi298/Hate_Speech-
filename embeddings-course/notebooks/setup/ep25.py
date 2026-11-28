# Episode 25 · X: one million real embeddings (all-MiniLM-L6-v2 on Wikipedia sentences),
# Q: 1,000 other sentences as queries. Encoding takes ~10 min on a free GPU; cached as .npy.
import os
import numpy as np
from datasets import load_dataset
from helpers import QUICK, WORK

N = 100_000 if QUICK else 1_000_000
_xp, _qp = WORK / f"wiki_minilm_{N}.npy", WORK / "wiki_minilm_queries.npy"
if not (_xp.exists() and _qp.exists()):
    from sentence_transformers import SentenceTransformer
    _enc = SentenceTransformer("all-MiniLM-L6-v2")
    _wiki = load_dataset("sentence-transformers/wikipedia-en-sentences", split="train")
    _wiki = _wiki.shuffle(seed=0).select(range(N + 1_000))["sentence"]
    np.save(_xp, _enc.encode(_wiki[:N], batch_size=512, normalize_embeddings=True, show_progress_bar=True))
    np.save(_qp, _enc.encode(_wiki[N:], normalize_embeddings=True))
X = np.load(_xp).astype("float32")
Q = np.load(_qp).astype("float32")

# %% extras
# "Measure its recall the same way … then raise the number of cells it searches."
for nprobe in (1, 16, 64):
    ivfpq.nprobe = nprobe
    _, found = ivfpq.search(Q, 10)
    recall = np.mean([len(set(f) & set(g)) / 10 for f, g in zip(found, truth)])
    print(f"IVF-PQ nprobe={nprobe}: recall@10 {recall:.3f}")
