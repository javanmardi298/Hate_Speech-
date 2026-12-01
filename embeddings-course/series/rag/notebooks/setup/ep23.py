# RAG 23 · the golden set, a candidate system (system_v2: hybrid + rerank + grounded) and the stored
# baseline (eval/baseline.json, from the Episode 7 hybrid system without reranking, measured the same way).
import json, time
from pathlib import Path
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 23, reranker=True)
rag_answering(globals())
gold = GOLD + [("Does Lumen offer a dental plan?", set())]
def system_v2(q):
    ids = rerank(q, hybrid(q, k=10))
    return grounded(q, ids), ids

# %% before panel 2
def _baseline(q):
    ids = hybrid(q, k=3)
    return grounded(q, ids), ids
Path("eval").mkdir(exist_ok=True)
if not Path("eval/baseline.json").exists():
    Path("eval/baseline.json").write_text(json.dumps(evaluate(_baseline, gold)))
