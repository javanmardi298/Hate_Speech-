# Episode 21 · faq_questions: 3,000 questions from the Quora duplicates data.
# Training on all of AllNLI takes a while even on a free GPU. QUICK_RUN = True
# trains on a 20,000-pair sample (results then differ from the video).
import os
import datasets
from helpers import QUICK

QUICK_RUN = QUICK or os.environ.get("EMB_EP21_QUICK") == "1"
os.environ.setdefault("WANDB_DISABLED", "true")
if QUICK_RUN:                                 # notebook-only: sample the training data
    _load = datasets.load_dataset

    def _sampled(*args, **kw):
        ds = _load(*args, **kw)
        return ds.select(range(min(20_000, len(ds)))) if kw.get("split") == "train" else ds

    datasets.load_dataset = _sampled
_q = datasets.load_dataset("sentence-transformers/quora-duplicates", "pair", split="train")
faq_questions = list(dict.fromkeys(_q["anchor"]))[:3_000]

# %% before panel 2
# Evaluation for the predict question: raw BERT and the model after NLI only.
from sentence_transformers import SentenceTransformer
from sentence_transformers.evaluation import EmbeddingSimilarityEvaluator
_test = datasets.load_dataset("sentence-transformers/stsb", split="test")[:]   # plain lists
sts_eval = EmbeddingSimilarityEvaluator(_test["sentence1"], _test["sentence2"], _test["score"], name="sts-test")
scores = {"raw BERT": sts_eval(SentenceTransformer("bert-base-uncased"))["sts-test_spearman_cosine"],
          "after NLI": sts_eval(model)["sts-test_spearman_cosine"]}

# %% extras
scores["after NLI + STS-B"] = sts_eval(model)["sts-test_spearman_cosine"]
for k, v in scores.items():
    print(f"{k:18} STS-B test Spearman {v:.3f}")
