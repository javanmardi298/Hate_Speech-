# RAG 21 · by_id and llm().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 21, emb_model=False, bm25=False)
