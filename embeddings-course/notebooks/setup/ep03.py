# Episode 3 · the panel reads "text8" (first 100 MB of English Wikipedia, CC BY-SA).
from helpers import get_text8
get_text8()

# %% extras
from helpers import save_visual
rows = ["music", "car", "the"]
cols = ["play", "song", "drive", "of"]
save_visual(3, "cooccurrence", {"rows": rows, "cols": cols,
            "counts": [[float(C[idx[r], idx[c]]) for c in cols] for r in rows],
            "ppmi": [[float(ppmi[idx[r], idx[c]]) for c in cols] for r in rows]},
            model="counts, window 2", dataset="text8, first 1,000,000 words")
