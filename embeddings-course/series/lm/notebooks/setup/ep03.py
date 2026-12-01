# Episode 3 · the bigram counts (`words`, `counts`) from Episode 1's first panel.
from helpers import lm_objects, require
lm_objects(globals(), gpt2=False, corpus=True)
require(globals(), 1, panels=1)
from collections import Counter
