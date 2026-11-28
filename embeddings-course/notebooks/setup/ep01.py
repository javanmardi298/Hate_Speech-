# Episode 1 · no setup needed: the panel defines everything it uses.

# %% extras
# Real points for the Meaning Map and the tire cards (3.10, Step 3).
from sklearn.decomposition import PCA
from helpers import save_visual

words = ["cat", "dog", "puppy", "carburetor", "engine", "piston"]
xy = PCA(2, random_state=0).fit_transform(model.encode(words, normalize_embeddings=True))
save_visual(1, "meaning_map", [{"label": w, "x": float(x), "y": float(y)} for w, (x, y) in zip(words, xy)],
            model="sentence-transformers/all-MiniLM-L6-v2", dataset="six words written for the episode",
            projection="PCA to 2D of normalized embeddings")
cooking = "Slowly simmer the onions in butter"
c = model.encode([a, b, cooking])
save_visual(1, "tire_similarity", {"tire_vs_bike": float(model.similarity(c[0], c[1])),
                                   "tire_vs_cooking": float(model.similarity(c[0], c[2]))},
            model="sentence-transformers/all-MiniLM-L6-v2", dataset="sentences written for the episode")
print("tire vs bike:", float(model.similarity(c[0], c[1])), "· tire vs cooking:", float(model.similarity(c[0], c[2])))
