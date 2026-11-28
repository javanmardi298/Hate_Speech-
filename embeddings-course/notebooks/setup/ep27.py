# Episode 27 · passages from Episode 26 (same notebook); defined again if run alone.
from helpers import require
if "passages" not in globals():
    require(globals(), 26, panels=0)

# %% extras
# "The notebook measures it": time per document against E5 (Episode 26), same passages.
import time
from sentence_transformers import SentenceTransformer
e5 = globals().get("e5") or SentenceTransformer("intfloat/e5-base-v2")
docs_many = passages * 20
for name, f in [("e5-base-v2", lambda: e5.encode(["passage: " + p for p in docs_many])),
                ("Qwen3-Embedding-0.6B", lambda: qwen.encode(docs_many))]:
    t = time.time(); f()
    print(f"{name:22} {(time.time() - t) / len(docs_many) * 1000:.1f} ms per document")

# "Then it compares quality on the same BEIR dataset" (SciFact, nDCG@10).
import numpy as np
from helpers import load_scifact, ndcg_at_10
doc_ids, corpus_texts, test_queries, qrels = load_scifact()
De5 = e5.encode(["passage: " + t for t in corpus_texts], normalize_embeddings=True, batch_size=64)
Dq = qwen.encode(corpus_texts, normalize_embeddings=True, batch_size=16)
for name, D, enc in [("e5-base-v2", De5, lambda q: e5.encode("query: " + q, normalize_embeddings=True)),
                     ("Qwen3-Embedding-0.6B", Dq, lambda q: qwen.encode(q, prompt_name="query", normalize_embeddings=True))]:
    s = [ndcg_at_10([doc_ids[i] for i in (D @ enc(qt)).argsort()[::-1][:10]], qrels[qid]) for qid, qt in test_queries.items()]
    print(f"{name:22} SciFact nDCG@10 {np.mean(s):.3f}")

