# RAG 14 · docs (for RAFT distractors); a fixed seed so the sampled example is reproducible.
import random, re
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 14, emb_model=False, bm25=False)
random.seed(0)
