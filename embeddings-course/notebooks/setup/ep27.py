# Episode 27 · passages from Episode 26 (same notebook); defined again if run alone.
from helpers import require
if "passages" not in globals():
    require(globals(), 26, panels=0)

# %% extras
# "The notebook measures it": time per document against E5 (Episode 26), same passages.
import time
from sentence_transformers import SentenceTransformer
e5 = globals().get("e5") or SentenceTransformer("intfloat/e5-base-v2")
docs_many = passages * 20
for name, f in [("e5-base-v2", lambda: e5.encode(["passage: " + p for p in docs_many])),
                ("Qwen3-Embedding-0.6B", lambda: qwen.encode(docs_many))]:
    t = time.time(); f()
    print(f"{name:22} {(time.time() - t) / len(docs_many) * 1000:.1f} ms per document")
