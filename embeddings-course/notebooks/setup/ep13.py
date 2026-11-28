# Episode 13 · GloVe as in Episode 11.
import gensim.downloader as api
if "glove" not in globals():
    glove = api.load("glove-wiki-gigaword-100")
