# Episode 5 · vocab, idx and batches: the same 5,000-word vocabulary as Episode 3.
from collections import Counter
import torch
from helpers import QUICK, get_text8, seeded

seeded(0)
_words = open(get_text8()).read().split()[: 200_000 if QUICK else 1_000_000]
vocab = [w for w, _ in Counter(_words).most_common(5_000)]
idx = {w: i for i, w in enumerate(vocab)}
_ids = torch.tensor([idx.get(w, -1) for w in _words])
_win = _ids.unfold(0, 4, 1)                  # 3 words in, the 4th out
_win = _win[(_win >= 0).all(dim=1)]           # only windows of known words
EPOCHS, BATCH = (1 if QUICK else 2), 512


def _batches():
    for _ in range(EPOCHS):
        perm = torch.randperm(len(_win))
        for k in range(0, len(_win), BATCH):
            b = _win[perm[k:k + BATCH]]
            yield b[:, :3], b[:, 3]


batches = _batches()

# %% extras
# "The notebook also projects the whole table with PCA" (narration).
from sklearn.decomposition import PCA
from helpers import save_visual
xy = PCA(2, random_state=0).fit_transform(E[:400].numpy())
save_visual(5, "embedding_table_pca", [{"label": vocab[i], "x": float(x), "y": float(y)}
            for i, (x, y) in enumerate(xy)], model="TinyLM (episode 5), d = 50",
            dataset="text8, first 1,000,000 words", projection="PCA, 400 most frequent words")
