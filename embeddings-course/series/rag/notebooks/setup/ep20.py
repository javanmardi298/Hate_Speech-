# RAG 20 · bm25_ids(), dense_ids(), hybrid(), and the notebook's small golden set: (question, set of gold ids).
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 20)
gold = GOLD
