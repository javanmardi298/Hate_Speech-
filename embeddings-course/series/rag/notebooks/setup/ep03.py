# RAG 3 · Episode 1's toy retriever (retrieve, words), docs, by_id and llm.
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 3, emb_model=False, bm25=False)
