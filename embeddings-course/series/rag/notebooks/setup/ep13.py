# RAG 13 · hybrid(), rerank() and Episode 12's grounded().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 13, reranker=True)
rag_answering(globals())
