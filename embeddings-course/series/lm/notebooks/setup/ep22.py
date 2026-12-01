# Episode 22 · GPT-2 small; public-domain text only (guide 3.G).
import torch
from helpers import lm_objects
lm_objects(globals(), gpt2=True)
gpt2.generation_config.pad_token_id = tok.eos_token_id
