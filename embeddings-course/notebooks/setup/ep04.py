# Episode 4 · ppmi, idx and vocab come from Episode 3.
from helpers import require
require(globals(), 3)

# %% extras
import numpy as np
from helpers import save_visual
S = TruncatedSVD(n_components=300, random_state=0).fit(ppmi).singular_values_
save_visual(4, "singular_values", [float(x) for x in S[:60]],
            model="TruncatedSVD of PPMI", dataset="text8, first 1,000,000 words, 5,000 words")
