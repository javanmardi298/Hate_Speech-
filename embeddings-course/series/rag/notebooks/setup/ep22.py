# RAG 22 · hybrid(), rerank(), grounded() and Episode 13's supports().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 22, reranker=True)
rag_answering(globals())
