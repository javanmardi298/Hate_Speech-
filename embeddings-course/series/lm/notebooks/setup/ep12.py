# Episode 12 · GPT-2's tokenizer (shared by all GPT-2 sizes) and the two metric helpers.
import torch
from helpers import lm_objects
lm_objects(globals(), gpt2=True)


def answer_logprob(m, tok, q, a):
    """Total log-probability (nats) the model gives to answer a after prompt q."""
    q_ids = tok(q, return_tensors="pt").input_ids
    a_ids = tok(a, return_tensors="pt").input_ids
    ids = torch.cat([q_ids, a_ids], dim=1)
    with torch.no_grad():
        logp = m(ids).logits.log_softmax(-1)
    n = a_ids.shape[1]
    return logp[0, -n - 1:-1].gather(1, ids[0, -n:, None]).sum().item()


def exact_match(m, tok, q, a):
    """Greedy answer, as many tokens as the reference, compared exactly."""
    q_ids = tok(q, return_tensors="pt").input_ids
    n = len(tok(a).input_ids)
    out = m.generate(q_ids, max_new_tokens=n, do_sample=False, pad_token_id=tok.eos_token_id)
    return tok.decode(out[0, q_ids.shape[1]:]).strip() == a
