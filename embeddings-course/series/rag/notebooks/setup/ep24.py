# RAG 24 · TEMPLATE and grounded() (Episode 12), on the synthetic reseller page only (guide 3.G).
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 24, emb_model=False, bm25=False)
rag_answering(globals())
