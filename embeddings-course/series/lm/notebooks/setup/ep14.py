# Episode 14 · GPT-2 small (generation uses its end-of-text token for padding).
import torch
from helpers import lm_objects
lm_objects(globals(), gpt2=True)
gpt2.generation_config.pad_token_id = tok.eos_token_id
