# Episode 23 · SciFact from BEIR (CC BY-SA 4.0): corpus_texts and one test claim as query.
from helpers import load_scifact
doc_ids, corpus_texts, test_queries, qrels = load_scifact()
query = next(iter(test_queries.values()))

# %% extras
# The four systems by nDCG@10 over all SciFact test queries, with BEIR's judgments.
import numpy as np
from helpers import ndcg_at_10
runs = {"BM25": [], "dense": [], "fusion": [], "fusion + cross-encoder": []}
for qid, qtext in test_queries.items():
    h, _ = bm25.retrieve(bm25s.tokenize([qtext], stopwords="en", show_progress=False), k=100, show_progress=False)
    b_ids = list(h[0])
    qv = dense.encode(qtext, normalize_embeddings=True)
    d_ids = list((docs @ qv).argsort()[::-1][:100])
    fused = rrf(b_ids, d_ids)
    top20 = fused[:20]
    s = ce.predict([(qtext, corpus_texts[d]) for d in top20])
    rer = [top20[i] for i in s.argsort()[::-1]]
    rel = qrels[qid]
    for name, ids in [("BM25", b_ids), ("dense", d_ids), ("fusion", fused), ("fusion + cross-encoder", rer)]:
        runs[name].append(ndcg_at_10([doc_ids[i] for i in ids], rel))
for name, vals in runs.items():
    print(f"{name:24} nDCG@10 {np.mean(vals):.3f}")
