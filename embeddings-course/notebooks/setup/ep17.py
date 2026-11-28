# Episode 17 · twenty "bank" sentences written for this episode, ten per sense, shuffled.
import random
import gensim.downloader as api

_river = ["The boat drifted toward the bank.", "We had a picnic on the grassy bank.",
          "The river burst its bank after the storm.", "Ducks rested on the muddy bank.",
          "He fished from the bank all morning.", "Reeds grew thick along the bank.",
          "The canoe scraped against the bank.", "Children climbed down the steep bank.",
          "Flood water covered the bank by noon.", "A heron stood still on the bank."]
_money = ["She opened an account at the bank.", "The bank approved our loan today.",
          "He deposited his salary at the bank.", "The bank raised its interest rates.",
          "I need to call the bank about my card.", "The bank charges a monthly fee.",
          "Robbers broke into the bank last night.", "The bank closes at five on Fridays.",
          "She works as a teller at the bank.", "The bank sent me a new statement."]
bank_sentences = _river + _money
random.Random(0).shuffle(bank_sentences)
if "glove" not in globals():
    glove = api.load("glove-wiki-gigaword-100")

# %% extras
# The switch from the narration: vectors from a middle layer instead of the last one.
LAYER = 6


def word_vector_layer(sentence, layer=LAYER, word="bank"):
    enc = tok(sentence, return_tensors="pt")
    with torch.no_grad():
        hidden = bert(**enc, output_hidden_states=True).hidden_states[layer][0]
    return hidden[enc.input_ids[0].tolist().index(tok.convert_tokens_to_ids(word))]


mid = np.stack([word_vector_layer(s).numpy() for s in bank_sentences])
print("layer", LAYER, "clusters:", KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(mid).tolist())
