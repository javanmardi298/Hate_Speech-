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
