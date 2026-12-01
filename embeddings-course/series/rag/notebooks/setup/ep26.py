# RAG 26 · everything from earlier episodes: route, hybrid_as, sufficient, grounded, split_cited, verified,
# Episode 23's evaluate(), and the held-out golden set.
import time
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 26, reranker=True)
rag_answering(globals())
gold_heldout = GOLD_HELDOUT
def evaluate(system, gold):
    hits, abst, lat = [], [], []
    for q, g in gold:
        t = time.perf_counter(); ans, used = system(q)
        lat.append(time.perf_counter() - t)
        hits.append(bool(set(used) & g) if g else None)
        abst.append(("NOT IN SOURCES" in ans) == (not g))
    rec = np.mean([h for h in hits if h is not None])
    return {"recall": rec, "abstain_ok": np.mean(abst), "p95_s": float(np.percentile(lat, 95))}
