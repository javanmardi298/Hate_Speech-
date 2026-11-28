# Episode 30 · no setup needed: mteb downloads the three tasks itself.

# %% extras
# "Then comes the most important part of the notebook: your own test set."
# Replace these example questions with 50–100 real questions from your users, each with
# the passage that answers it. The example uses the course's help-center articles.
import json
import numpy as np
from sentence_transformers import SentenceTransformer
from helpers import HERE
articles = json.loads((HERE.parent / "data" / "help_center.json").read_text(encoding="utf-8"))
docs = [a["title"] + ". " + a["text"] for a in articles]
my_test_set = [  # (question, title of the article that answers it)
    ("my notes are not showing up on my laptop", "Fix sync problems"),
    ("how can I get my money back", "Request a refund"),
    ("I deleted a note by accident", "Recover deleted notes"),
    ("save a note as pdf", "Export notes as PDF"),
    ("add a second login step for security", "Turn on two-step verification"),
    ("let my colleague edit a note", "Share a note with others"),
    ("what do I get with pro", "Plans and billing"),
    ("go back to yesterday's version of a note", "Version history"),
    ("I can't remember my password", "Reset your password"),
    ("download everything I have", "Export your whole library"),
]
titles = [a["title"] for a in articles]
for name, prefix_q, prefix_d in [("sentence-transformers/all-MiniLM-L6-v2", "", ""),
                                 ("intfloat/e5-base-v2", "query: ", "passage: ")]:
    m = SentenceTransformer(name)
    D = m.encode([prefix_d + d for d in docs], normalize_embeddings=True)
    ranks = []
    for q, t in my_test_set:
        order = list((D @ m.encode(prefix_q + q, normalize_embeddings=True)).argsort()[::-1])
        ranks.append(order.index(titles.index(t)) + 1)
    ranks = np.array(ranks)
    print(f"{name:40} recall@1 {np.mean(ranks == 1):.2f}  recall@3 {np.mean(ranks <= 3):.2f}  MRR {np.mean(1 / ranks):.2f}")
