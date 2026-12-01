# RAG 5 · by_id and the embedder emb (BAAI/bge-small-en-v1.5).
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 5, bm25=False)
