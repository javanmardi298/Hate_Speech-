# Episode 4 · the `merge` helper for the hand-run BPE, and GPT-2's tokenizer.
from helpers import lm_objects
lm_objects(globals(), gpt2=True)


def merge(seq, a, b):
    """Replace every adjacent pair (a, b) in seq by the merged symbol a + b."""
    out, i = [], 0
    while i < len(seq):
        if i + 1 < len(seq) and seq[i] == a and seq[i + 1] == b:
            out.append(a + b)
            i += 2
        else:
            out.append(seq[i])
            i += 1
    return out
