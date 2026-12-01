# RAG 4 · maintenance.pdf (data/lumen/make_maintenance_pdf.py) copied into the working directory; words() from Episode 1.
import shutil
from helpers import rag_objects, rag_answering, GOLD, GOLD_HELDOUT, LUMEN, WORK, TEMPLATE
rag_objects(globals(), 4, emb_model=False, bm25=False)
shutil.copy(LUMEN / "maintenance.pdf", "maintenance.pdf")
