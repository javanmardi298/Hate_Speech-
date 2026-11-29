# Episode 11 · no setup needed: the panel loads GloVe itself.

# %% extras
# Practice task: 200 questions from the Google analogy set, scored four ways.
import random
import numpy as np
from gensim.test.utils import datapath
qs = [l.split() for l in open(datapath("questions-words.txt")) if not l.startswith(":")]
qs = [q for q in qs if all(w.lower() in glove.key_to_index for w in q)]
random.Random(0).shuffle(qs)
qs = [[w.lower() for w in q] for q in qs[:200]]


def solve(a, b, c, mul, exclude):
    if mul:
        cand = glove.most_similar_cosmul(positive=[b, c], negative=[a], topn=4)
    elif exclude:
        cand = glove.most_similar(positive=[b, c], negative=[a], topn=4)
    else:
        cand = glove.similar_by_vector(glove[b] - glove[a] + glove[c], topn=4)
    return cand[0][0]


for mul in (False, True):
    for exclude in (True, False):
        if mul and not exclude:
            continue                 # not offered by gensim; addition shows the effect
        acc = np.mean([solve(a, b, c, mul, exclude) == d for a, b, c, d in qs])
        print(f"{'3CosMul' if mul else '3CosAdd'} {'excluding inputs' if exclude else 'nothing excluded'}: {acc:.2f}")
