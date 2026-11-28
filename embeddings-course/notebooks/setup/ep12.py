# Episode 12 · W, as_kv and w2v from Episode 9; GloVe as in Episode 11.
import gensim.downloader as api
from helpers import require
require(globals(), 9)
if "glove" not in globals():
    glove = api.load("glove-wiki-gigaword-100")

# %% extras
from helpers import save_visual
save_visual(12, "projections", {name: [{"label": w, "x": float(x), "y": float(y)}
            for w, (x, y) in zip(words, xy)] for name, xy in views.items()},
            model="glove-wiki-gigaword-100", dataset="500 frequent alphabetic words")
