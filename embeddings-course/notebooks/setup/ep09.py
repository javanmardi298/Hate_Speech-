# Episode 9 · P, pw, pc and vocab from Episode 3; w2v from Episode 6.
import os
from gensim.models import Word2Vec
from helpers import require
require(globals(), 3)
if not os.path.exists("w2v_skipgram_w10.model"):
    require(globals(), 6)
w2v = Word2Vec.load("w2v_skipgram_w10.model").wv
