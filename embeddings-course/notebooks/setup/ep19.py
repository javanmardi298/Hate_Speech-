# Episode 19 · tok and bert: the same BERT as Episode 17.
import torch
from transformers import AutoModel, AutoTokenizer
if "bert" not in globals():
    tok = AutoTokenizer.from_pretrained("bert-base-uncased")
    bert = AutoModel.from_pretrained("bert-base-uncased")
bert.eval()
