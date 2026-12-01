# RAG 12 · hybrid() and rerank(); the panels define TEMPLATE, grounded() and sufficient().
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 12, reranker=True)
