# RAG 15 · hybrid(), ce and rerank(), grounded() and self_ask() from earlier episodes.
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 15, reranker=True)
rag_answering(globals())
