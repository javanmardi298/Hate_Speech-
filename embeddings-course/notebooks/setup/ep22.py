# Episode 22 · wiki_sentences: the one million Wikipedia sentences released with SimCSE.
import os
from huggingface_hub import hf_hub_download
os.environ.setdefault("WANDB_DISABLED", "true")
_path = hf_hub_download("princeton-nlp/datasets-for-simcse", "wiki1m_for_simcse.txt", repo_type="dataset")
wiki_sentences = [s.strip() for s in open(_path, encoding="utf-8") if s.strip()]

# %% extras
# Raw BERT vs unsupervised SimCSE on STS-B; then the supervised version (NLI triplets).
from datasets import load_dataset
from sentence_transformers.evaluation import EmbeddingSimilarityEvaluator
_test = load_dataset("sentence-transformers/stsb", split="test")[:]   # plain lists
ev = EmbeddingSimilarityEvaluator(_test["sentence1"], _test["sentence2"], _test["score"], name="sts")
print("raw BERT       ", round(ev(SentenceTransformer("bert-base-uncased"))["sts_spearman_cosine"], 3))
print("unsup. SimCSE  ", round(ev(model)["sts_spearman_cosine"], 3))
RUN_SUPERVISED = os.environ.get("EMB_SKIP_SUPERVISED") != "1"
if RUN_SUPERVISED:
    trip = load_dataset("sentence-transformers/all-nli", "triplet", split="train")
    sup = SentenceTransformer("bert-base-uncased")
    SentenceTransformerTrainer(model=sup, train_dataset=trip,
                               loss=losses.MultipleNegativesRankingLoss(sup)).train()
    print("supervised     ", round(ev(sup)["sts_spearman_cosine"], 3))
