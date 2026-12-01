# RAG 1 · the Lumen Handbook (docs) and the llm() helper (guide 3.F).
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 1, emb_model=False, bm25=False)
