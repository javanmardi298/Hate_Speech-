# Episode 19 · tok and bert: the same BERT as Episode 17.
import torch
from transformers import AutoModel, AutoTokenizer
if "bert" not in globals():
    tok = AutoTokenizer.from_pretrained("bert-base-uncased")
    bert = AutoModel.from_pretrained("bert-base-uncased")
bert.eval()

# %% extras
# "The notebook also runs the probing experiment: a simple classifier that reads
# part-of-speech tags off different layers." Data: batterydata/pos_tagging (Apache-2.0).
import numpy as np
from datasets import load_dataset
from sklearn.linear_model import LogisticRegression
_pos = load_dataset("batterydata/pos_tagging")


def _layer_features(split, n_sent, layers=(0, 4, 8, 12)):
    X = {L: [] for L in layers}
    y = []
    for row in _pos[split].select(range(n_sent)):
        enc = tok(row["words"], is_split_into_words=True, return_tensors="pt", truncation=True)
        with torch.no_grad():
            hs = bert(**enc, output_hidden_states=True).hidden_states
        seen = set()
        for k, w in enumerate(enc.word_ids()):
            if w is None or w in seen:
                continue                     # first piece of each word only
            seen.add(w)
            y.append(row["labels"][w])
            for L in layers:
                X[L].append(hs[L][0, k].numpy())
    return {L: np.stack(v) for L, v in X.items()}, np.array(y)


Xtr, ytr = _layer_features("train", 600)
Xte, yte = _layer_features("test", 200)
for L in Xtr:
    clf = LogisticRegression(max_iter=2000).fit(Xtr[L], ytr)
    print(f"layer {L:2d}: part-of-speech accuracy {clf.score(Xte[L], yte):.3f}")
