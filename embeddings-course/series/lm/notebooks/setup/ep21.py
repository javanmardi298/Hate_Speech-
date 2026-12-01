# Episode 21 · Qwen3-0.6B and the Shakespeare corpus.
import torch
from helpers import lm_objects
lm_objects(globals(), gpt2=False, qwen=True, corpus=True)
