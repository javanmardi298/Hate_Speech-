# Episode 7 · counts and vocab: word frequencies from the skip-gram model of Episode 6.
import os
from gensim.models import Word2Vec
from helpers import require
if not os.path.exists("w2v_skipgram_w10.model"):
    require(globals(), 6)
_m = Word2Vec.load("w2v_skipgram_w10.model")
vocab = _m.wv.index_to_key                   # most frequent word first
counts = [_m.wv.get_vecattr(w, "count") for w in vocab]

# %% before panel 2
# Panel 1 only defines sgns_loss. A quick shape test, notebook-only:
_v, _u = torch.randn(len(vocab), 8), torch.randn(len(vocab), 8)
_noise = torch.ones(len(vocab)) / len(vocab)
assert sgns_loss(_v, _u, torch.tensor([0, 1]), torch.tensor([2, 3]), _noise).ndim == 0

# %% extras
# "The practice notebook times all three settings and compares their nearest neighbors."
import time
from gensim.models import Word2Vec
from gensim.models.word2vec import Text8Corpus
from helpers import get_text8
for k in (2, 5, 15):
    t0 = time.time()
    m = Word2Vec(Text8Corpus(str(get_text8())), vector_size=100, window=5, sg=1, negative=k, min_count=5, workers=4, seed=0, epochs=1)
    print(f"negative={k:2d}: {time.time() - t0:5.1f} s, wolf ->", [w for w, _ in m.wv.most_similar("wolf", topn=4)])
