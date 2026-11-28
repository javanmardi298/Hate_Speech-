# Episode 29 · passages: 2,000 SciFact abstracts (CC BY-SA 4.0).
# EmbeddingGemma is gated: accept the Gemma terms on its model card and log in with
# `huggingface-cli login` first (license note in guide 6.5).
from helpers import QUICK, load_scifact
doc_ids, corpus_texts, test_queries, qrels = load_scifact()
passages = corpus_texts[: 500 if QUICK else 2_000]

# %% extras
# nDCG@10 at every step, with and without rescoring (binary search, float rescoring).
import numpy as np
from helpers import ndcg_at_10
for dim in (768, 256, 128):
    mm = SentenceTransformer("google/embeddinggemma-300m", truncate_dim=dim)
    D = mm.encode_document(corpus_texts, normalize_embeddings=True)
    Db = quantize_embeddings(D, precision="ubinary")
    res = {"float": [], "binary": [], "binary + rescore": []}
    for qid, qt in test_queries.items():
        qv = mm.encode_query(qt, normalize_embeddings=True)
        res["float"].append(ndcg_at_10([doc_ids[i] for i in (D @ qv).argsort()[::-1][:10]], qrels[qid]))
        qb = quantize_embeddings(qv[None], precision="ubinary")
        ham = np.unpackbits(np.bitwise_xor(Db, qb), axis=1).sum(1)
        cand = ham.argsort()[:40]
        res["binary"].append(ndcg_at_10([doc_ids[i] for i in cand[:10]], qrels[qid]))
        resc = cand[(D[cand] @ qv).argsort()[::-1]]
        res["binary + rescore"].append(ndcg_at_10([doc_ids[i] for i in resc[:10]], qrels[qid]))
    print(dim, {k: round(float(np.mean(v)), 3) for k, v in res.items()})
