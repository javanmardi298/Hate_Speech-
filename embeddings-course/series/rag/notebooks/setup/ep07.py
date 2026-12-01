# RAG 7 · docs, texts, emb and E. The panels build bm25, bm25_ids, dense_ids, rrf and hybrid themselves.
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 7, bm25=False)
