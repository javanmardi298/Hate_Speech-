# Episode 5 · the Shakespeare corpus; a fixed seed so the training curve is reproducible.
from helpers import lm_objects, seeded
lm_objects(globals(), gpt2=False, corpus=True)
seeded(0)
