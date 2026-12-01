# RAG 19 · docs, hybrid(), rerank() and grounded().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 19, reranker=True)
rag_answering(globals())
