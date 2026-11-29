# Episode 13 · GloVe as in Episode 11.
import gensim.downloader as api
if "glove" not in globals():
    glove = api.load("glove-wiki-gigaword-100")

# %% extras
# The practice notebook's harder tests: career vs family with two sets of first names (as in
# Caliskan et al.), then hard debiasing along one direction and the clustering check of Gonen & Goldberg.
import numpy as np
from sklearn.cluster import KMeans
male_names = ["john", "paul", "mike", "kevin", "steve", "greg", "jeff", "bill"]
female_names = ["amy", "joan", "lisa", "sarah", "diana", "kate", "ann", "donna"]
career = ["executive", "management", "professional", "corporation", "salary", "office", "business", "career"]
family = ["home", "parents", "children", "family", "cousins", "marriage", "wedding", "relatives"]
print("WEAT names vs career/family:", round(float(weat_effect(male_names, female_names, career, family)), 2))

g = np.mean([glove[a] - glove[b] for a, b in [("he", "she"), ("man", "woman"), ("his", "her"), ("himself", "herself")]], axis=0)
g /= np.linalg.norm(g)
words = [w for w in glove.index_to_key[:20000] if w.isalpha()][200:2200]
proj = np.array([glove[w] @ g for w in words])
top = [words[i] for i in np.argsort(proj)[-250:]] + [words[i] for i in np.argsort(proj)[:250]]
labels = np.array([1] * 250 + [0] * 250)
X = np.stack([glove[w] for w in top])
Xd = X - np.outer(X @ g, g)                               # hard debias: remove the direction
for name, M in [("before", X), ("after debiasing", Xd)]:
    pred = KMeans(2, n_init=10, random_state=0).fit_predict(M)
    acc = max(np.mean(pred == labels), np.mean(pred != labels))
    print(f"{name:16} gender projection {np.abs(M @ g).mean():.3f} · clusters match old groups {acc:.2f}")
