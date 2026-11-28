# Episode 26 · passages written for this episode (the first one answers the vaccine query),
# an answer passage, and a paraphrase of the question.
passages = [
    "Vaccines show the immune system a harmless piece or copy of a germ, so it learns to recognise and fight the real one later.",
    "Antibiotics kill bacteria or stop them from growing, but they have no effect on viruses.",
    "Regular exercise strengthens the heart and lowers blood pressure over time.",
    "The immune system includes white blood cells, antibodies and the lymph nodes.",
    "A balanced diet includes vegetables, whole grains, protein and healthy fats.",
    "Memory cells created after vaccination can last for years and respond quickly to infection.",
    "Sleep helps the brain store memories and clear waste products.",
    "Hand washing with soap removes many germs that cause colds and stomach bugs.",
    "Fever is one way the body slows down the growth of invading microbes.",
    "Some vaccines need booster doses because protection fades over time.",
    "The flu changes every year, so the seasonal flu vaccine is updated regularly.",
    "Clinical trials test new vaccines for safety and effectiveness before approval.",
]
answer_passage = passages[0]
paraphrase_question = "What is the way vaccines work?"

# %% extras
# "The notebook runs a full BEIR evaluation twice, with and without those prefixes."
import numpy as np
from helpers import load_scifact, ndcg_at_10
doc_ids, corpus_texts, test_queries, qrels = load_scifact()
for prefix_q, prefix_p in [("query: ", "passage: "), ("", "")]:
    D = e5.encode([prefix_p + t for t in corpus_texts], normalize_embeddings=True, batch_size=64)
    scores = []
    for qid, qt in test_queries.items():
        qv = e5.encode(prefix_q + qt, normalize_embeddings=True)
        scores.append(ndcg_at_10([doc_ids[i] for i in (D @ qv).argsort()[::-1][:10]], qrels[qid]))
    print("with prefixes   " if prefix_q else "without prefixes", f"nDCG@10 {np.mean(scores):.3f}")
