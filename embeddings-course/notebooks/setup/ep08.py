# Episode 8 · the panel loads GloVe itself and the skip-gram model saved in Episode 6.
import os
from helpers import require
if not os.path.exists("w2v_skipgram_w10.model"):
    require(globals(), 6)
