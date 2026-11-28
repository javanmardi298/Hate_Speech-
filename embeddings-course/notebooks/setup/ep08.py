# Episode 8 · the panel loads GloVe itself and the skip-gram model saved in Episode 6.
import os
from helpers import require
if not os.path.exists("w2v_skipgram_w10.model"):
    require(globals(), 6)

# %% extras
# "The notebook also computes the original ratios directly from text8 counts."
from collections import Counter
from helpers import get_text8
_w = open(get_text8()).read().split()
_ctx = {"ice": Counter(), "steam": Counter()}
for _i, _x in enumerate(_w):
    if _x in _ctx:
        _ctx[_x].update(_w[max(0, _i - 5):_i] + _w[_i + 1:_i + 6])
for k in ["solid", "gas", "water", "fashion"]:
    p_ice = _ctx["ice"][k] / sum(_ctx["ice"].values())
    p_steam = _ctx["steam"][k] / sum(_ctx["steam"].values())
    ratio = p_ice / p_steam if p_steam else float("inf")
    print(f"{k:8} P(k|ice) {p_ice:.5f}  P(k|steam) {p_steam:.5f}  ratio {ratio:.2f}")
