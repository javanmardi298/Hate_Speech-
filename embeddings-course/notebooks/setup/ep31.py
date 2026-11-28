# Episode 31 · no setup needed: the panel defines its query and documents.

# %% extras
# "The notebook runs twenty pairs like this, plus the small version of LIMIT, with BM25 alongside."
import json
import urllib.request
import bm25s
import numpy as np
PAIRS = [  # (query, wrong document, right document): the right one negates or reverses the wrong one
    ("Which medicine does not cause drowsiness?", "This medicine causes drowsiness.", "This medicine does not cause drowsiness."),
    ("Which cafe is not open on Sundays?", "The cafe is open on Sundays.", "The cafe is not open on Sundays."),
    ("Which phone has no headphone jack?", "This phone has a headphone jack.", "This phone has no headphone jack."),
    ("Which hotel does not allow pets?", "The hotel allows pets.", "The hotel does not allow pets."),
    ("Which flight is not delayed?", "The flight is delayed.", "The flight is not delayed."),
    ("Which soup contains no meat?", "This soup contains meat.", "This soup contains no meat."),
    ("Which laptop is not waterproof?", "The laptop is waterproof.", "The laptop is not waterproof."),
    ("Which road is closed to trucks?", "The road is open to trucks.", "The road is closed to trucks."),
    ("Who never drinks coffee?", "Anna drinks coffee every day.", "Anna never drinks coffee."),
    ("Which bank charges no monthly fee?", "The bank charges a monthly fee.", "The bank charges no monthly fee."),
    ("Which train does not stop in Bonn?", "The train stops in Bonn.", "The train does not stop in Bonn."),
    ("Which shoes are not made of leather?", "These shoes are made of leather.", "These shoes are not made of leather."),
    ("Which course requires no prior experience?", "The course requires prior experience.", "The course requires no prior experience."),
    ("Which car is not electric?", "This car is electric.", "This car is not electric."),
    ("Which plant does not need sunlight?", "This plant needs direct sunlight.", "This plant does not need sunlight."),
    ("Which app works without internet?", "The app needs an internet connection.", "The app works without internet."),
    ("Which museum is free to enter?", "The museum charges an entry fee.", "The museum is free to enter."),
    ("Which bread is gluten-free?", "This bread contains gluten.", "This bread is gluten-free."),
    ("Which printer cannot print in color?", "The printer can print in color.", "The printer cannot print in color."),
    ("Which beach has no lifeguard?", "The beach has a lifeguard.", "The beach has no lifeguard."),
]
right = {"bi-encoder": 0, "cross-encoder": 0, "BM25": 0}
for q, wrong, good in PAIRS:
    right["bi-encoder"] += int(bi.similarity(bi.encode(q), bi.encode([wrong, good]))[0].argmax() == 1)
    right["cross-encoder"] += int(ce.predict([(q, wrong), (q, good)]).argmax() == 1)
    r = bm25s.BM25(); r.index(bm25s.tokenize([wrong, good], show_progress=False), show_progress=False)
    hits, _ = r.retrieve(bm25s.tokenize([q], show_progress=False), k=2, show_progress=False)
    right["BM25"] += int(hits[0][0] == 1)
for k, v in right.items():
    print(f"{k:13} picks the right document in {v} of {len(PAIRS)} pairs")

# LIMIT-small (Weller et al., CC BY-4.0): 46 documents, 1,000 queries, 2 answers each.
base = "https://huggingface.co/datasets/orionweller/LIMIT-small/resolve/main/"
load = lambda f: [json.loads(x) for x in urllib.request.urlopen(base + f).read().decode().splitlines() if x]
corpus, queries, qrels = load("corpus.jsonl"), load("queries.jsonl"), load("qrels.jsonl")
ids = [c["_id"] for c in corpus]
gold = {}
for r_ in qrels:
    gold.setdefault(r_["query-id"], set()).add(r_["corpus-id"])
D = bi.encode([c["text"] for c in corpus], normalize_embeddings=True)
Q = bi.encode([q["text"] for q in queries], normalize_embeddings=True)
dense_top = (Q @ D.T).argsort(axis=1)[:, ::-1][:, :2]
bm = bm25s.BM25(); bm.index(bm25s.tokenize([c["text"] for c in corpus], show_progress=False), show_progress=False)
bm_top, _ = bm.retrieve(bm25s.tokenize([q["text"] for q in queries], show_progress=False), k=2, show_progress=False)
for name, top in [("all-MiniLM-L6-v2", dense_top), ("BM25", bm_top)]:
    rec = np.mean([len({ids[j] for j in top[i]} & gold[q["_id"]]) / 2 for i, q in enumerate(queries)])
    print(f"LIMIT-small recall@2  {name:17} {rec:.3f}")
