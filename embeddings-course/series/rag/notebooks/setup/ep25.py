# RAG 25 · hybrid(), rerank() and grounded().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 25, reranker=True)
rag_answering(globals())
