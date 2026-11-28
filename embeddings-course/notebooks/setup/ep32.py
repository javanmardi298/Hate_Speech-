# Episode 32 · capstone. REV pins the exact model revision (commit hash on the Hub).
# The help-center articles were written for the course (notebooks/data/help_center.json).
import json
from helpers import HERE
REV = "d128750597153bb5987e10b1c3493a34e5a4502a"   # intfloat/multilingual-e5-base, checked 2026-11-28
_articles = json.loads((HERE.parent / "data" / "help_center.json").read_text(encoding="utf-8"))

# %% before panel 2
# chunks: 256-token pieces with 32 tokens of overlap, as the config says.
_tk = model.tokenizer
chunks = []
for art in _articles:
    ids = _tk(art["title"] + ". " + art["text"], add_special_tokens=False)["input_ids"]
    step = config["chunk_tokens"] - config["overlap"]
    for s in range(0, max(1, len(ids) - config["overlap"]), step):
        chunks.append(_tk.decode(ids[s:s + config["chunk_tokens"]]))

# %% before panel 3
# bm25_search and rrf as in Episode 23; a reranker with a permissive license (MIT).
import bm25s
from sentence_transformers import CrossEncoder
_bm25 = bm25s.BM25()
_bm25.index(bm25s.tokenize(chunks, stopwords="en", show_progress=False), show_progress=False)


def bm25_search(question, k):
    k = min(k, len(chunks))
    hits, _ = _bm25.retrieve(bm25s.tokenize([question], stopwords="en", show_progress=False), k=k, show_progress=False)
    return list(hits[0])


def rrf(*rankings, k=60):                    # as in Episode 23, but skips the -1
    score = {}                                 # FAISS returns when k > collection size
    for ranking in rankings:
        for rank, doc in enumerate((d for d in ranking if d >= 0), start=1):
            score[doc] = score.get(doc, 0) + 1 / (k + rank)
    return sorted(score, key=score.get, reverse=True)


reranker = CrossEncoder("BAAI/bge-reranker-base")

# %% extras
for c in search("How do I export my notes as PDF?", k=3):
    print(chunks[c][:70])
