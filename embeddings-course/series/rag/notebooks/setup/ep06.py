# RAG 6 · docs with metadata, the embedder and E (one normalized vector per document).
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 6, bm25=False)
