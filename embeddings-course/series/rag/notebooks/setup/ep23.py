# RAG 23 · the golden set (with one unanswerable question), and two configurations of the same system:
#   baseline  = chunks of 60 words with the document title prepended (stored in eval/baseline.json,
#               measured with the same evaluate() the episode writes);
#   system_v2 = "Friday's change": chunks of 20 words and no titles.
# Both retrieve chunks densely, return the top-2 documents, and answer with grounded() (Episode 12).
import json, time
from pathlib import Path
from helpers import rag_objects, rag_answering, GOLD
rag_objects(globals(), 23)
rag_answering(globals())
gold = GOLD + [("What does E-217 mean on the X2?", {"rover-x2-manual"}),
               ("Does Lumen offer a dental plan?", set())]

def _chunk_system(size, titles, k=2):
    rows = []
    for d in docs:
        w = d["text"].split()
        for i in range(0, len(w), size):
            piece = " ".join(w[i:i + size])
            rows.append((d["id"], f"{d['title']}: {piece}" if titles else piece))
    M = emb.encode([t for _, t in rows], normalize_embeddings=True)
    def system(q):
        s = M @ emb.encode(q, normalize_embeddings=True)
        ids = []
        for j in s.argsort()[::-1]:
            if rows[j][0] not in ids: ids.append(rows[j][0])
            if len(ids) == k: break
        return grounded(q, ids), ids
    return system
system_v2 = _chunk_system(20, titles=False)

# %% before panel 2
Path("eval").mkdir(exist_ok=True)
if not Path("eval/baseline.json").exists():
    Path("eval/baseline.json").write_text(json.dumps(evaluate(_chunk_system(60, titles=True), gold)))
