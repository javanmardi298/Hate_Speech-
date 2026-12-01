# Episode 19 · Qwen3-0.6B with its thinking switch; sampling settings from the model card (guide 3.F).
import torch
from helpers import lm_objects
lm_objects(globals(), gpt2=False, qwen=True)

# %% before panel 2
torch.manual_seed(0)
