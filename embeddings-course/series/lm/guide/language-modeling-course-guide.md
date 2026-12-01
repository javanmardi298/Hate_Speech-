# Language Models: From Shannon to Scaling Laws and Beyond

**A complete production guide for a YouTube course on language modeling**
Language of the videos: English · Guide version 1.0 (owner edits, 1 December 2026) · 30 November 2026 · Production rules: `channel-production-bible.md` v2.0

---

## 0. How to use this guide

This file is the single source of truth for the Language Modeling series. A **coding agent** reads it together with **`channel-production-bible.md`**, which holds every shared production rule and the build spec (bible 3.10). A person can follow the same steps by hand.

- **Part 1–2** define the series and the table of contents.
- **Part 3** holds the series production notes: identity, series motifs, pronunciations, notation, running examples, the notebook environment and episode-specific notes.
- **Part 4** lists the official textbooks and maps their chapters to episodes.
- **Part 5** contains every episode: goals, full narration script with visual directions and evidence badges, a narrated Hands-on code segment, sources with direct links, an optional Related line, a practice task, a Shorts idea and a Check yourself block.
- **Part 6** is the master reading list: textbooks and courses, surveys, benchmarks, libraries, model and dataset licenses, and how to keep the guide current.
- **Part 7** is a glossary of key terms, each with the episode where it is taught.

**Script notation** (canonical version in bible 0.1)

| Mark | Meaning | Voiced? |
| --- | --- | --- |
| `[VISUAL] …` | What is on screen during the following lines | No |
| `[beat]` | Short silence, 0.3–0.5 s | Silence |
| `[pause]` | Longer silence, 0.8–1.2 s, usually while an animation completes | Silence |
| *italic word* | Gentle emphasis | Yes |
| `“On-screen: …”` inside a VISUAL line | Exact text to show (never more than 8 words) | No |
| `Evidence badge: …` inside a VISUAL line | EvidenceBadge for the scene: established, strong evidence or debated | No |
| `Date stamp` inside a VISUAL line | DateStamp chip "As of <recording month>" | No |
| A fenced `python` code block after a `[VISUAL] The Notebook…` line | Code typed into the Notebook panel | No |

Everything that is not a `[VISUAL]` line, a code block, a heading or a metadata block (**Sources**, **Related**, **Practice**, **Short**, **Check yourself**) is narration and is spoken exactly as written.

**The through-line of this series.** One question runs through all 23 episodes: *what does it mean to predict the next word, and why does doing it well produce so much more than prediction?* The series moves from Shannon's guessing game to the systems of 2026, and keeps returning to one image, the Dice: a probability distribution over the next token. Every model in the series, from a bigram table to a reasoning model, is a way of shaping that distribution.

---

## 1. The series at a glance

| Item | Decision |
| --- | --- |
| Working title | **Language Models, Explained** (subtitle: *from Shannon's guessing game to scaling laws and reasoning models*) |
| Promise | In a little over three hours you will understand what a language model computes, how it is built and trained at scale, why scaling works, how text is generated efficiently, how models become assistants and reasoners, and how we measure them, with the evidence and the open debates. |
| Audience | Developers, students and researchers who know basic Python and high-school math. Comfort with vectors and matrices helps; the Embeddings series is useful but not required. |
| Prerequisites taught inside the series | Probability and logarithms (Ep 1–2), entropy and cross-entropy (Ep 2), softmax (Ep 1), gradient descent (Ep 5, recap in Ep 8), attention (Ep 6). |
| Episode length | 7–10 minutes. Narration about 900–1,100 words at 125–135 words per minute, including a 1–2 minute Hands-on code segment, plus visual-only beats. |
| Number of episodes | 23, in 7 modules. |
| Style | Calm motion graphics with a voice that sounds like a person explaining at a whiteboard (bible 3.2–3.3). |
| Running examples | A small **public-domain Shakespeare corpus** for counting models; **GPT-2 small** (MIT) for classic neural demos; a small modern open model, **Qwen3-0.6B** (Apache-2.0), for the modern recipe, decoding and inference demos. |
| Release rhythm | One episode per week (about 5.5 months) or two per week (about 3 months). Publish a whole module before promoting it. |
| Companion material | One notebook per module in `series/lm/notebooks/`, runnable on Google Colab (free GPU) or a laptop CPU for most panels. |
| Language | English narration and on-screen text. Subtitles in English; optional translated subtitles (bible 3.11). |

---

## 2. Table of contents

| # | Episode title | Module | Anchor sources | Target |
| --- | --- | --- | --- | --- |
| 1 | What Is a Language Model? | 1 · Prediction is the game | Shannon 1948, 1951; SLP3 Ch. 3 | 7–8 min |
| 2 | Information Theory, Entropy and Perplexity | 1 | Shannon 1948; Cover & Thomas 2006; Delétang et al. 2024 | 7–8 min |
| 3 | N-gram Models, Smoothing and Infini-gram | 1 | SLP3 Ch. 3; Chen & Goodman 1999; Liu et al. 2024 | 7–8 min |
| 4 | Tokenization for Language Models | 1 | Sennrich et al. 2016; Kudo 2018; Petrov et al. 2023; Pagnoni et al. 2024 | 7–8 min |
| 5 | From Feedforward to Recurrent: Bengio, RNNs and LSTMs | 2 · Neural language models | Bengio et al. 2003; Mikolov et al. 2010; Hochreiter & Schmidhuber 1997; SLP3 Ch. 14 | 7–8 min |
| 6 | The Transformer Language Model, Layer by Layer | 2 | Vaswani et al. 2017; Radford et al. 2019; SLP3 Ch. 7 | 8–9 min |
| 7 | The Modern Recipe: RoPE, RMSNorm, SwiGLU and GQA | 2 | Su et al. 2024; Zhang & Sennrich 2019; Shazeer 2020; Ainslie et al. 2023 | 7–8 min |
| 8 | Training Large Models: Optimizers, Schedules and Stability | 3 · Training at scale | Loshchilov & Hutter 2019; Yang et al. 2022; Rajbhandari et al. 2020 | 8–9 min |
| 9 | Pretraining Data: Web Crawls, Filtering and Deduplication | 3 | Penedo et al. 2024; Li et al. 2024; Lee et al. 2022; Longpre et al. 2024 | 7–8 min |
| 10 | Scaling Laws: Kaplan, Chinchilla and Beyond | 3 | Kaplan et al. 2020; Hoffmann et al. 2022; Besiroglu et al. 2024; Sardana et al. 2024 | 8–9 min |
| 11 | In-Context Learning | 4 · What scale brings | Brown et al. 2020; Min et al. 2022; Olsson et al. 2022; Xie et al. 2022 | 7–8 min |
| 12 | Emergent Abilities: Real or Mirage? | 4 | Wei et al. 2022; Schaeffer et al. 2023 | 7–8 min |
| 13 | What Language Models Know About Language | 4 | Linzen et al. 2016; Warstadt et al. 2020; Mahowald et al. 2024; Kallini et al. 2024 | 7–8 min |
| 14 | Decoding: Greedy, Beam, Sampling and Min-p | 5 · Generation and efficiency | Holtzman et al. 2020; Meister et al. 2023; Nguyen et al. 2025 | 7–8 min |
| 15 | Fast Inference: KV Cache, Quantization and Speculative Decoding | 5 | Pope et al. 2023; Kwon et al. 2023; Frantar et al. 2023; Leviathan et al. 2023 | 8–9 min |
| 16 | Long Context: Positions, Extrapolation and Memory | 5 | Press et al. 2022; Chen et al. 2023; Peng et al. 2024; Hsieh et al. 2024 | 7–8 min |
| 17 | Beyond Dense Transformers: Mixture of Experts and State-Space Models | 5 | Shazeer et al. 2017; Fedus et al. 2022; Gu & Dao 2024; Lieber et al. 2024 | 8–9 min |
| 18 | Instruction Tuning and RLHF | 6 · From predictor to assistant | Wei et al. 2022 (FLAN); Ouyang et al. 2022; Rafailov et al. 2023 | 8–9 min |
| 19 | Reasoning Models and Test-Time Compute | 6 | Wei et al. 2022 (CoT); Snell et al. 2025; DeepSeek-AI 2025; Zhang et al. 2025 (survey) | 8–9 min |
| 20 | Alignment and Safety: Red Teaming, Constitutional AI and Their Limits | 6 | Bai et al. 2022; Perez et al. 2022; Wei et al. 2023; Casper et al. 2023 | 8–9 min |
| 21 | Evaluating Language Models: Benchmarks and Contamination | 7 · Measuring and understanding LMs | Hendrycks et al. 2021; Liang et al. 2023; Chiang et al. 2024; Oren et al. 2024 | 8–9 min |
| 22 | Memorization, Privacy and Copyright | 7 | Carlini et al. 2021, 2023; Nasr et al. 2023; Duan et al. 2024 | 7–8 min |
| 23 | What the Surveys Say: Open Problems in Language Modeling | 7 | Zhao et al. 2023–2026 (survey); Minaee et al. 2024; Liu et al. 2025; Zhang et al. 2025 | 8–9 min |

Optional extra: a 60–90 second **series trailer** cut from episodes 1, 6, 10, 12 and 19 after they are finished.

---

## 3. Series production notes

All shared rules are in the bible. This part adds only what is specific to the Language Modeling series.

### 3.A Series identity

| Item | Value |
| --- | --- |
| Series code | LM |
| Series badge | "LM · NN" |
| Output files | `lm-epNN.mp4`, `lm-epNN.srt`, `lm-epNN_description.txt`, `lm-epNN_thumbnail.png` |
| Repository folder | `series/lm/` |
| Hashtags | #LanguageModels #LLM #NLP #MachineLearning #DeepLearning |

### 3.B Series motifs (built in `src/motifs/lm/`)

| Motif | Look | Used for | Main props |
| --- | --- | --- | --- |
| The Dice | A horizontal bar chart of the most likely next tokens with their probabilities; a cutoff line can slide across it; a temperature knob reshapes the bars | Any next-token distribution, sampling, decoding | `tokens: {text, p}[]`, `cutoff?`, `temperature?`, `chosen?` |
| The Token Tape | A strip of token tiles with a cursor at the next position; tiles can be tinted by surprisal, in bits | Prediction, perplexity, tokenization, context | `tokens: string[]`, `cursor`, `surprisal?: number[]` |
| The Scaling Plot | Log-log axes with loss against compute (or parameters, or tokens), points for training runs and a fitted frontier line | Scaling laws, compute-optimal training, emergence | `points`, `fit?`, `axes` |
| The Cache | A grid of key and value blocks that grows one column per generated token; pages can be shared or freed | KV cache, paged attention, prefix caching | `tokens`, `pages?`, `shared?` |
| The Expert Board | A row of expert blocks behind a router; each token lights only a few experts | Mixture of experts | `experts`, `active: number[]` |

The shared Stack motif (bible 3.2) shows the transformer's layers and residual stream; the shared Loop is used with "generate → judge → update" for RLHF, and the Grid for attention patterns.

### 3.C Pronunciation table (additions to the channel table in bible 3.3)

| Term | Say |
| --- | --- |
| perplexity | "per-PLEX-ity" |
| n-gram | "EN-gram" |
| Kneser-Ney | "K-NAY-zer nye" |
| RNN / LSTM | "R-N-N" / "L-S-T-M" |
| RoPE | "rope" |
| RMSNorm | "R-M-S norm" |
| SwiGLU | "SWIG-loo" |
| GQA / MQA | "G-Q-A" / "M-Q-A" |
| AdamW | "Adam W" |
| μP | "mu-P" |
| Chinchilla | "chin-CHILL-a" |
| MoE | "M-O-E" |
| KV cache | "K-V cache" |
| RLHF / DPO / PPO / GRPO | "R-L-H-F" / "D-P-O" / "P-P-O" / "G-R-P-O" |
| MMLU / GPQA | "M-M-L-U" / "G-P-Q-A" |
| BLiMP | "blimp" |
| FineWeb / DCLM | "fine web" / "D-C-L-M" |
| YaRN / ALiBi | "yarn" / "ah-LEE-bee" |
| min-p | "min P" |
| BPE | "B-P-E" |
| Qwen | "chwen" |

### 3.D Notation (additions to the channel notation card in bible 3.12)

| Symbol | Meaning |
| --- | --- |
| H(p) | Entropy of a distribution, in bits |
| PPL | Perplexity: 2 to the cross-entropy in bits (or e to the cross-entropy in nats) |
| N, D, C | Parameters, training tokens and training compute (C ≈ 6ND floating-point operations) |
| L(N, D) | Loss as a function of model size and data |
| T, k, p | Sampling temperature, top-k size, top-p threshold |
| K, V | Attention keys and values (cached during generation) |
| π_θ, r, β | A policy (the model), a reward, and the strength of the KL penalty |

Show the card in Episode 2 and extend it in Episodes 10 and 18.

### 3.E Running examples

- **Shakespeare corpus.** The complete plays, public domain (for example from Project Gutenberg), cleaned into one text file. Used for counting models in Episodes 1–3 and for the tiny training run in Episode 5. Narration may quote short lines, which are public domain.
- **GPT-2 small** (124 million parameters, MIT license). Used to show next-token distributions, surprisal, perplexity, decoding and memorization (Episodes 1, 2, 6, 7, 12, 13, 14 and 22); Episode 12 also loads GPT-2 medium and large.
- **Qwen3-0.6B** (Apache-2.0). A small model with the modern recipe of Episode 7: rotary positions, RMSNorm, SwiGLU and grouped-query attention. The post-trained `Qwen/Qwen3-0.6B` checkpoint, with a chat template and a thinking switch. Used on screen in Episodes 7, 11, 15, 16 and 18–21.
- **The fixed prompt.** Several episodes reuse the prompt "The capital of France is" and the sentence "The keys to the cabinet are on the table", so viewers see the same Dice change as the models change.

### 3.F Notebook environment

- **Python 3.11**, versions pinned in `series/lm/requirements.txt`. Main libraries: `torch`, `transformers`, `numpy`, `tiktoken`, `datasets`, `matplotlib` (for the agent's data files only).
- **GPU:** every panel runs on a laptop CPU. The Qwen3 generation panels of Episodes 16 and 19 and the GPT-2 large panel of Episode 12 are much faster on a free Colab GPU.
- **Sampling settings:** for Qwen3's thinking mode, use the settings on its model card (temperature 0.6, top-p 0.95, top-k 20), never greedy decoding, which can loop; Episode 19's panel already does this.
- **Shared notebook objects** (defined in notebook cells, not on screen): `shakespeare` (the corpus as one string), `gpt2` and `tok` (GPT-2 small and its tokenizer), `qwen` and `qtok` (Qwen3-0.6B and its tokenizer), `next_token_probs(model, tok, text, k)` (returns the top-k next tokens and probabilities). Each module notebook re-defines what it needs in a setup cell.
- **Reproducibility:** fix `torch.manual_seed(0)` before every sampling panel; record model names and versions in `data/handson.json` (bible 3.10, Step 3).

### 3.G Episode-specific notes

- **Date-stamped scenes** (bible 3.6): Episodes 7 (architectures of current open models), 15 (serving engines), 16 (context-window sizes), 17 (current MoE models), 19 (reasoning models), 21 (benchmarks and leaderboards), 22 (the extraction attack on a production model and the legal status of training data) and 23 (state of the field).
- **Evidence badges** carry real weight in Episodes 10, 11, 12, 13, 19 and 20, where the science is moving or contested; keep them exactly as written.
- **Episode 20** discusses jailbreaks and red teaming at the level of the published papers only (bible 3.8). Never show a working jailbreak prompt for a current production model.
- **Episode 22** shows memorization with public-domain text only (the Declaration of Independence); never attempt to extract personal data from a model on screen, and keep the repeated-word attack as a blurred illustration.
- **Episode 23** is the series finale: it ends with a thank-you line instead of a "Next:" hook, and points to the other series only through its Related line (bible 3.12).

---

## 4. Official textbooks and chapter map

**Textbooks**

1. Jurafsky, D. & Martin, J. H. *Speech and Language Processing*, 3rd ed. draft (version of 19 August 2026). Ch. 3 "N-gram Language Models" (with Appendix C on Kneser-Ney smoothing), Ch. 7 "Transformers and Pretraining", Ch. 8 "Post-training", Ch. 14 "RNNs and LSTMs". [web.stanford.edu/~jurafsky/slp3](https://web.stanford.edu/~jurafsky/slp3/)
2. Prince, S. J. D. (2023). *Understanding Deep Learning*. MIT Press; free PDF. Ch. 12 "Transformers". [udlbook.github.io/udlbook](https://udlbook.github.io/udlbook/)
3. Cover, T. M. & Thomas, J. A. (2006). *Elements of Information Theory*, 2nd ed. Wiley. Ch. 2 (entropy) and Ch. 6 (gambling and data compression, including Shannon's guessing game). MacKay's free *Information Theory, Inference, and Learning Algorithms* (2003) covers the same ground. [inference.org.uk/mackay/itila](https://www.inference.org.uk/mackay/itila/)
4. Stanford CS336, *Language Modeling from Scratch* (Hashimoto & Liang; Spring 2026 offering): lectures and assignments on tokenization, architectures, systems, scaling, data and alignment. [cs336.stanford.edu](https://cs336.stanford.edu/)

**Chapter map**

| Episode | Textbook anchor |
| --- | --- |
| 1 | SLP3 Ch. 3 (the language modeling task) |
| 2 | Cover & Thomas Ch. 2 and 6.6; SLP3 Ch. 3 (perplexity) |
| 3 | SLP3 Ch. 3 and Appendix C (smoothing, Kneser-Ney) |
| 4 | CS336 lecture on tokenization |
| 5 | SLP3 Ch. 14 (RNNs and LSTMs) |
| 6 | SLP3 Ch. 7; Prince Ch. 12 |
| 7 | CS336 lectures on architectures |
| 8 | CS336 lectures on training and systems |
| 9 | CS336 lectures on data |
| 10 | CS336 lectures on scaling laws |
| 11–13 | SLP3 Ch. 7 (prompting and in-context learning); research papers |
| 14 | SLP3 Ch. 7 (sampling and decoding) |
| 15–17 | CS336 lectures on inference and systems; research papers |
| 18–20 | SLP3 Ch. 8 (post-training); CS336 lectures on alignment |
| 21–23 | Research papers and the surveys in 6.2 |

---

## 5. Episodes

### Module 1 · Prediction is the game

---

#### Episode 1 · What Is a Language Model?

`Target 7–8 min · Module 1`

**By the end, viewers can:** define a language model as a probability distribution over sequences, use the chain rule to turn it into next-token prediction, describe Shannon's guessing game, and build a bigram model from counts and read a neural model's next-token distribution.

**Script**

[VISUAL] Black screen. Words type in one by one: “The capital of France is …”. A blank pulses. Then a second line: “The keys to the cabinet …”, with two candidate words hovering: “is” and “are”.

The capital of France is... [beat] You didn't need to think. "Paris" arrived on its own. Now: "The keys to the cabinet..." is? or are? You know it's "are", because the thing that's plural is the keys, not the cabinet. [beat] You just did, twice, the one thing every language model does. [pause]

[VISUAL] Title sting: “Episode 1”.

Welcome to this series on language models. Over twenty-three episodes we'll go from a mathematician's guessing game in the nineteen-forties to the reasoning models of today. And we start with the definition everything else builds on.

[VISUAL] The Dice appears for the first time: a horizontal bar chart of next-word candidates for “The capital of France is”: “Paris” tall, “a”, “the”, “located”, “known” much shorter.

Here's the central picture of this series. We call it the Dice. Give a model some text, and it returns a probability for every possible next word: "Paris" very likely, "a" or "the" less so, "banana" almost never. Every model we'll meet, from a table of counts to a reasoning model, is a way of shaping this distribution.

[VISUAL] A 1940s typewriter page. Lines of generated text appear one under another, labeled “random letters”, “letter pairs”, “letter triples”, “word pairs”; each line looks more like English. Chip: “Shannon, 1948”.

The idea is older than computers. In nineteen forty-eight, Claude Shannon, founding information theory, built approximations of English by hand. Random letters gave gibberish. Choosing each letter based on the previous one looked a little better. Using the previous two letters, better still. And choosing each *word* based on the previous word produced strings that almost read like English. [beat] More context, better predictions. That's the whole field in one experiment.

[VISUAL] A person guesses the next letter of a hidden sentence; each wrong guess adds a tick mark under the letter. Most letters need one guess; a few need many. A small gauge reads “about 1 bit per letter”. Chip: “Shannon, 1951”.

In nineteen fifty-one, Shannon turned it into a game. He showed people a text one letter at a time and asked them to guess the next letter, counting how many guesses each one took. People are extraordinarily good at this, because they know the language and the world. From the guesses, Shannon estimated that printed English carries only about one bit of information per letter, far less than the nearly five bits you'd need to pick among twenty-six letters and a space at random. [beat] Keep that number in mind. Next episode, we'll see that a language model's quality is measured in exactly these units.

[VISUAL] A sentence “the cat sat” splits into a product of three factors: “P(the) × P(cat | the) × P(sat | the cat)”. Each factor lights up as the Token Tape's cursor moves one step. Evidence badge: established. Chip: “SLP3, Ch. 3”.

Now the definition. A language model assigns a probability to any sequence of words. That sounds impossible: there are infinitely many sentences. But the chain rule of probability breaks the problem down. The probability of "the cat sat" equals the probability of "the", times the probability of "cat" given "the", times the probability of "sat" given "the cat". [beat] So a language model is, equivalently, a next-word predictor. If you can predict the next word given everything before it, you can score any sentence, and you can generate new ones, one word at a time.

[VISUAL] Three uses as three icons: “score” (two candidate transcriptions of speech, the more probable one glows), “generate” (words appear one by one, each drawn from the Dice), “compress” (a long text shrinks into a short code).

For decades, language models were mostly used to *score*: choosing between candidate outputs in speech recognition, translation or spelling correction, by asking which candidate sounds most like real language. Today we mostly use them to *generate*: sample a word from the Dice, add it to the text, and repeat. And, as Shannon understood, a good predictor is also a good compressor, which is next episode's surprise.

[VISUAL] A row of raw scores, labeled “logits”, passes through a box labeled “softmax”; out come positive bars that add up to one, feeding the Dice.

How does a model produce the Dice? The simplest way is counting: how often did "cat" follow "the" in a big pile of text? Neural models instead compute a score for every word in the vocabulary, called a logit, and a function called softmax turns those scores into probabilities: it makes every score positive and rescales them so they add up to one. [beat] From a table of counts to a model with hundreds of billions of parameters, the interface is the same: text in, a distribution over the next token out.

[VISUAL] “On-screen: A language model doesn't look up sentences.” A filing cabinet of stored sentences gets crossed out; the Dice remains.

A common mistake is to imagine a language model as a database that looks up stored sentences. It doesn't store a list of sentences to retrieve; it computes a distribution from learned parameters, and samples. Models can sometimes reproduce training text word for word, and Episode twenty-two measures how often. But that's a side effect, not the mechanism. [pause]

[VISUAL] The Notebook, first panel. A stream of Shakespeare's words flows past; pairs of neighboring words drop into labeled bins; the bin for “good” opens to show its most common followers.

```python
from collections import Counter, defaultdict
words = shakespeare.lower().split()
counts = defaultdict(Counter)
for a, b in zip(words, words[1:]):
    counts[a][b] += 1
def p_next(w, k=5):
    total = sum(counts[w].values())
    top = counts[w].most_common(k)
    return [(b, round(c / total, 3)) for b, c in top]
print(p_next("good"))
```

Let's build the simplest language model there is, from the complete plays of Shakespeare, which are in the public domain. Split the text into words, and count every pair of neighboring words. The probability of a word given the previous one is its count divided by the total count of that previous word. That's a bigram model. What does Shakespeare most often write after "good"? [pause]

Something like "lord", "my" or "night". "Good my lord" and "good night" are everywhere in the plays. Our five-line model has learned a little of Shakespeare's style, and nothing else.

[VISUAL] The Notebook, second panel. The fixed prompt “The capital of France is” enters GPT-2; a column of logits passes through softmax; the Dice shows the top five tokens.

```python
import torch
ids = tok("The capital of France is", return_tensors="pt").input_ids
with torch.no_grad():
    logits = gpt2(ids).logits[0, -1]
probs = torch.softmax(logits, dim=-1)
top = torch.topk(probs, 5)
print([(tok.decode(int(i)), round(float(p), 3)) for p, i in zip(*top)])
```

Now a neural language model: GPT-2 small, released by OpenAI in twenty nineteen, with a hundred and twenty-four million parameters. We give it our prompt, take its scores for the next token, apply softmax, and print the five most likely continuations. How sure is GPT-2 that the next word is Paris? [pause]

Paris should be among the top candidates, but GPT-2 small spreads its bets across words like "the" and "a" as well. A small model from twenty nineteen is far less sure than you are. Over the coming episodes, we'll see what it takes to sharpen that Dice.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. A language model assigns probabilities to sequences, and by the chain rule that's the same as predicting the next token given all the previous ones. Shannon showed that more context gives better predictions, and that English carries only about one bit per letter for a good predictor. And every model, from counts to giant networks, has the same interface: text in, a distribution over the next token out, the Dice.


[VISUAL] End screen.

**Sources**

- Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical Journal* 27(3). [doi.org/10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)
- Shannon, C. E. (1951). Prediction and Entropy of Printed English. *Bell System Technical Journal* 30(1). [doi.org/10.1002/j.1538-7305.1951.tb01366.x](https://doi.org/10.1002/j.1538-7305.1951.tb01366.x)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 3 "N-gram Language Models". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Radford, A. et al. (2019). Language Models are Unsupervised Multitask Learners (GPT-2). OpenAI technical report. [cdn.openai.com](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- Zhao, W. X. et al. (2023–2026). A Survey of Large Language Models (Section 1, the four generations of language models). Preprint, v19. [arXiv:2303.18223](https://arxiv.org/abs/2303.18223)

**Related:** EMB 5 · Neural Language Models: Embeddings as Learned Parameters

**Practice:** build bigram and trigram models from the Shakespeare corpus, generate 20 words from each by sampling, and compare how English-like they look; then play Shannon's game with a friend on five sentences and count the guesses.

**Short:** "You just did what ChatGPT does, twice."

**Check yourself:**
1. Q: How does the chain rule turn sentence probability into next-word prediction? — A: P(x₁…x_T) = P(x₁)·P(x₂|x₁)·…·P(x_T|x₁…x_{T−1}), so scoring a sentence only requires predicting each word given the previous ones.
2. Q: What did Shannon's guessing game estimate? — A: That printed English carries only about one bit of information per letter for a skilled predictor.
3. Q: What does softmax do? — A: It turns a vector of real-valued scores (logits) into positive probabilities that sum to one.

---

#### Episode 2 · Information Theory, Entropy and Perplexity

`Target 7–8 min · Module 1`

**By the end, viewers can:** compute surprisal and entropy in bits, explain cross-entropy as both a training loss and an evaluation measure, interpret perplexity as an effective number of choices, use bits per byte to compare models with different tokenizers, and explain why a language model is a compressor.

**Script**

[VISUAL] Two Dice side by side for the same prompt. Model A gives “Paris” 0.9; Model B gives “Paris” 0.1. A question mark between them: “Which model is better, and by how much?”

Two models read "The capital of France is", and the true next word is "Paris". Model A gave it ninety percent. Model B gave it ten. Obviously A did better. [beat] But by how much? And what about a whole book, with millions of words, some easy and some hard? We need a single number for how surprised a model is by real text. [pause]

[VISUAL] Title sting: “Episode 2”.

Last time we defined a language model. Today we measure one, with the tools Shannon invented: surprisal, entropy and cross-entropy, and the number everyone reports, perplexity.

[VISUAL] A probability slider runs from 1 down to 1/64; beside it, a counter shows bits: 0, 1, 2, 3 … 6. A coin, then an eight-sided die, illustrate 1 bit and 3 bits. Evidence badge: established. Chip: “Shannon, 1948”.

Start with one event. The *surprisal* of an outcome is minus the logarithm, base two, of its probability, measured in bits. If something has probability one half, seeing it is one bit of surprise: like learning the result of a coin flip. Probability one eighth: three bits. Something you were certain of: zero bits, no surprise at all. Rare events carry more information. [beat] For Model A, "Paris" at ninety percent is about a sixth of a bit. For Model B, at ten percent, it's over three bits.

[VISUAL] The Dice for a fair coin (two equal bars) labeled “1 bit”, for a fair die (six equal bars) “2.58 bits”, and for a lopsided distribution (one tall bar) “0.2 bits”.

*Entropy* is the average surprisal of a distribution: how uncertain it is before you look. A fair coin has one bit of entropy. A fair six-sided die, about two point six bits. A distribution where one outcome takes almost everything has entropy near zero. Shannon's estimate for English, about one bit per letter, is an entropy: the uncertainty left when you already know the language well.

[VISUAL] The Token Tape for a real sentence; under each token, the model's probability for the true token turns into a surprisal bar. The bars' average is labeled “cross-entropy”. A second line, the true distribution's entropy, sits below it; the gap is labeled “KL divergence ≥ 0”.

Now the key quantity. Take real text, and at every position ask the model how much probability it gave to the word that actually came next. Average the surprisals. That's the *cross-entropy* of the model on the text. [beat] It's the training loss of almost every language model in this series: lowering cross-entropy is the same as raising the probability of the training text, which statisticians call maximum likelihood. And there's a floor. Cross-entropy can never go below the true entropy of the language; the gap between them, called the KL divergence, measures how far the model's beliefs are from reality.

[VISUAL] A cross-entropy of 4.3 bits converts to “2^4.3 ≈ 20”. Twenty identical doors appear: “as uncertain as choosing among 20 equally likely words”.

Cross-entropy in bits is hard to feel. So we usually report *perplexity*: two raised to the cross-entropy. If a model's cross-entropy is about four point three bits per word, its perplexity is about twenty, which means it's as uncertain, on average, as if it were choosing uniformly among twenty equally likely words at every step. Lower perplexity, better predictions. [beat] Perplexity is often called the effective branching factor of the text, as the model sees it.

[VISUAL] The same sentence tokenized two ways: 9 tokens with one tokenizer, 14 with another. Two perplexity numbers that can't be compared get a ✗; a single “bits per byte” value for each gets a ✓.

But there's a trap. Perplexity is *per token*, and different models cut text into different tokens. A model whose tokens are longer has fewer, harder predictions; one with shorter tokens has more, easier ones. Their perplexities aren't comparable. [beat] The fix is to normalize by something every model shares: the text itself. *Bits per byte*, or per character, divides the total surprisal by the number of bytes of text, so models with any tokenizer can be compared fairly.

[VISUAL] A text passes through a model and an “arithmetic coder”; out comes a bitstream whose length equals the sum of surprisals. Two bars: “Chinchilla 70B” compressing image patches and audio better than “PNG” and “FLAC”. Chip: “Delétang et al., 2024”.

And now the surprise. Shannon proved that, given a probability model, you can encode each symbol in about its surprisal in bits, and a method called arithmetic coding gets close to that limit in practice. So a language model *is* a compressor: the better it predicts, the shorter the code. [beat] Grégoire Delétang and colleagues at DeepMind took this literally. They used large language models with arithmetic coding as general-purpose compressors and found that Chinchilla, a seventy-billion-parameter model trained on text, compressed image patches and audio samples better than PNG and FLAC, the specialized formats for images and audio. Prediction and compression are two sides of one coin.

[VISUAL] “On-screen: Don't compare perplexities across tokenizers.” Two leaderboards with different tokenizers merge into one, and their numbers turn red.

A common mistake is to compare perplexities between models that use different tokenizers, or that were measured on different text. The numbers mean different things. Compare on the same data, and use bits per byte when tokenizers differ. And remember that lower perplexity doesn't always mean better answers to real questions; we'll come back to that in the evaluation episode. [pause]

[VISUAL] The Notebook, first panel. The fixed sentence “The keys to the cabinet are on the table.” appears as a Token Tape; each tile fills with a surprisal value and is tinted from teal (low) to amber (high).

```python
import torch, math
text = "The keys to the cabinet are on the table."
ids = tok(text, return_tensors="pt").input_ids
with torch.no_grad():
    logp = torch.log_softmax(gpt2(ids).logits[0, :-1], dim=-1)
bits = -logp[range(ids.shape[1] - 1), ids[0, 1:]] / math.log(2)
for t, b in zip(ids[0, 1:], bits):
    print(f"{tok.decode(int(t))!r:12} {b:5.2f} bits")
```

Let's measure surprisal token by token. We run GPT-2 on our sentence, turn its scores into log probabilities, and for each position pick the log probability of the token that actually came next. Dividing by the log of two converts to bits. Which token will surprise GPT-2 the most? [pause]

Content words carry the most bits: "keys" and "cabinet" are hard to predict, while "the" and "on" are cheap. Notice "are": after "the cabinet", a model that tracks the real subject, "keys", shouldn't be very surprised. We'll test exactly that kind of grammar in Episode thirteen.

[VISUAL] The Notebook, second panel. The surprisal bars collapse into one average, which converts to a perplexity; then the total bits divide by the number of bytes.

```python
ce = bits.mean().item()
print("perplexity per token:", round(2 ** ce, 1))
first = tok.decode(int(ids[0, 0]))
n_bytes = len(text.encode()) - len(first.encode())
print("bits per byte:", round(bits.sum().item() / n_bytes, 2))
```

Now the summary numbers. The mean surprisal is the cross-entropy; two to that power is the perplexity. Then bits per byte: the total surprisal divided by the number of bytes we predicted, leaving out the first token, which had no context. What range do you expect for GPT-2's perplexity on one short sentence? [pause]

On a single short sentence, something in the tens, or low hundreds; a short text gives a noisy number. Bits per byte comes out around one to two. Remember Shannon's estimate of about one bit per letter for skilled humans. Small models have room to improve.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Surprisal is minus the log probability of what happened, and entropy is the average surprisal of a distribution. Cross-entropy measures a model's average surprisal on real text, it's the standard training loss, and perplexity is its exponential: an effective number of choices, comparable only with the same tokenization, which is why bits per byte exists. And because good prediction gives short codes, every language model is also a compressor.


[VISUAL] End screen.

**Sources**

- Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical Journal* 27(3). [doi.org/10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)
- Cover, T. M. & Thomas, J. A. (2006). *Elements of Information Theory*, 2nd ed., Ch. 2 and 6. Wiley. [doi.org/10.1002/047174882X](https://doi.org/10.1002/047174882X)
- MacKay, D. J. C. (2003). *Information Theory, Inference, and Learning Algorithms*, Ch. 2–6. Cambridge University Press; free online. [inference.org.uk/itila](https://www.inference.org.uk/itila/)
- Delétang, G. et al. (2024). Language Modeling Is Compression. *ICLR 2024*. [arXiv:2309.10668](https://arxiv.org/abs/2309.10668)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 3 (perplexity). [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice:** compute GPT-2's bits per byte on one page of Shakespeare and on one page of modern news text; then compute the bits per byte of the bigram model from Episode 1 on the same pages (with add-one smoothing) and compare.

**Short:** "Why every language model is secretly a zip file."

**Check yourself:**
1. Q: What is the surprisal of an event with probability 1/8? — A: −log₂(1/8) = 3 bits.
2. Q: What does a perplexity of 20 mean? — A: The model is, on average, as uncertain as if it were choosing uniformly among 20 equally likely tokens at each step.
3. Q: Why use bits per byte instead of perplexity to compare two models? — A: Perplexity is per token and depends on the tokenizer; bits per byte normalizes by the text itself, so models with different tokenizers can be compared.

---

#### Episode 3 · N-gram Models, Smoothing and Infini-gram

`Target 7–8 min · Module 1`

**By the end, viewers can:** explain the Markov assumption behind n-gram models, describe why unseen n-grams break them, compare add-one smoothing, interpolation, backoff and Kneser-Ney, and explain how Stupid Backoff and infini-gram scaled counting to web-sized data.

**Script**

[VISUAL] A bigram model, built from Shakespeare, reads a modern sentence: “good grief, the internet is down”. Probabilities appear over each pair; over “good internet” the probability reads 0, and the overall perplexity counter jumps to “∞”.

Our Shakespeare bigram model from Episode one reads a modern sentence, and meets a pair of words it has never seen. Probability zero. Multiply by zero anywhere in a sentence, and the whole sentence gets probability zero, and perplexity goes to infinity. [beat] One unseen pair breaks the entire model. Fixing that problem kept researchers busy for decades. [pause]

[VISUAL] Title sting: “Episode 3”.

Last time we learned to measure models. Today, the models that ruled language technology from the nineteen-eighties until the early twenty-tens: n-grams, built purely from counts, and the clever ways people taught them to handle what they'd never seen.

[VISUAL] The Window motif slides over a sentence, covering 1, then 2, then 3 words before the cursor, labeled “unigram”, “bigram”, “trigram”. A counter of possible n-grams grows explosively: “V”, “V²”, “V³”. Evidence badge: established. Chip: “SLP3, Ch. 3”.

An n-gram model makes one simplifying bet, the Markov assumption: the next word depends only on the previous n minus one words. A bigram looks back one word; a trigram, two. Probabilities come straight from counts: how often did these three words appear together, divided by how often the first two appeared. [beat] Longer windows predict better, as Shannon saw. But the number of possible n-grams grows explosively with n. With a vocabulary of fifty thousand words, there are over a hundred trillion possible trigrams. Most will never appear in any corpus, so most counts are zero. That's the sparsity problem.

[VISUAL] Add-one smoothing: every count bar gets a small block added; frequent bars shrink noticeably as probability mass flows to a long tail of unseen words.

The first fix is *add-one*, or Laplace, smoothing: pretend you saw every possible pair one extra time. No more zeros. But it's far too generous to the unseen. With a large vocabulary, those tens of thousands of extra ones steal a big chunk of probability from the pairs you actually observed. It's a fine teaching tool and a poor language model.

[VISUAL] Two strategies as two diagrams. “Interpolation”: trigram, bigram and unigram estimates combine with weights λ₁, λ₂, λ₃ into one bar. “Backoff”: when a trigram count is zero, an arrow steps down to the bigram, then to the unigram.

Better ideas share one principle: borrow strength from shorter contexts. *Interpolation* always mixes the trigram, bigram and unigram estimates, with weights tuned on held-out text. *Backoff* uses the longest context that has reliable counts, and falls back to shorter ones only when needed, after discounting the observed counts a little to make room for the unseen.

[VISUAL] Two words with similar frequency bars: “Francisco” and “glasses”. Arrows show the words that precede each: “Francisco” has only one incoming arrow, from “San”; “glasses” has many, from “reading”, “wine”, “sun”, “my”. Chip: “Kneser & Ney, 1995; Chen & Goodman, 1999”.

The champion of this era was *Kneser-Ney* smoothing, and its key idea is lovely. When backing off to a unigram, don't ask how *frequent* a word is. Ask how many *different* words it follows. "Francisco" may be frequent, but it almost always comes after "San", so it's a poor guess in a new context. "Glasses" follows many different words, so it's a good guess wherever it hasn't been seen before. That's the *continuation* probability. [beat] In a careful study, Stanley Chen and Joshua Goodman compared smoothing methods across many conditions and found that a modified version of Kneser-Ney consistently performed best. It became the standard for speech recognition and machine translation for years.

[VISUAL] A data counter rolls past “billions” to “trillions of tokens”. Two quality lines converge as data grows: “Kneser-Ney” and “Stupid Backoff”. Chip: “Brants et al., 2007”.

Then data got big. In two thousand seven, Thorsten Brants and colleagues at Google trained n-gram models on up to two trillion words of web text, for machine translation. Proper smoothing was expensive at that scale, so they used a deliberately crude method they called Stupid Backoff: if a long n-gram is unseen, use the shorter one's relative frequency times a fixed factor, without even producing real probabilities. As the data grew, it approached the quality of Kneser-Ney. With enough data, a simple method can be enough.

[VISUAL] A giant text index visualized as a sorted list of suffixes; a query “… the keys to the” finds the longest matching suffix in the corpus instantly, and its next-word counts appear as a Dice. Chip: “Liu et al., 2024 (infini-gram)”.

Counting models had one more revival, in twenty twenty-four. Jiacheng Liu and colleagues built infini-gram, using a data structure called a suffix array over trillions of tokens of training data. It can count any n-gram, of any length, in milliseconds. So instead of fixing n, it uses the longest suffix of the context that appears anywhere in the corpus: an "infinity-gram". The authors report that combining it with neural language models lowered their perplexity, and it has become a tool for studying what's in training data, which we'll need for memorization and contamination later in the series. [pause]

[VISUAL] “On-screen: N-grams aren't just history.” A museum display case labeled “n-grams” opens, and the model steps out holding a magnifying glass labeled “data analysis”.

A common mistake is to treat n-gram models as obsolete history. They're still the strongest simple baseline, the clearest way to understand smoothing and sparsity, and, at trillion-token scale, a powerful instrument for inspecting the data that neural models learn from. [pause]

[VISUAL] The Notebook, first panel. Two pairs, “good lord” and “good internet”, show their raw probabilities and their add-one probabilities side by side.

```python
V = len(set(words))
def total(a): return sum(counts[a].values())
def p_mle(a, b): return counts[a][b] / max(total(a), 1)
def p_add1(a, b): return (counts[a][b] + 1) / (total(a) + V)
for pair in [("good", "lord"), ("good", "internet")]:
    print(pair, round(p_mle(*pair), 5), round(p_add1(*pair), 5))
```

Let's see sparsity and add-one smoothing with Episode one's Shakespeare counts. The raw estimate is the pair count over the first word's count. The add-one estimate adds one to every pair, and the vocabulary size to the denominator. We compare a frequent pair, "good lord", with one Shakespeare never wrote, "good internet". What happens to each? [pause]

"Good internet" goes from zero to a tiny but positive number. But look at "good lord": add-one cuts its probability dramatically, because tens of thousands of imaginary pairs each took a share. That's why add-one is too generous.

[VISUAL] The Notebook, second panel. Two words, “lord” and “york”, each show two bars: “frequency” and “distinct words before it”.

```python
cont = Counter(b for a in counts for b in counts[a])  # contexts
for w in ["lord", "york"]:
    freq = sum(c[w] for c in counts.values())
    print(w, "| frequency:", freq, "| distinct contexts:", cont[w])
```

Now Kneser-Ney's key idea in four lines. For each word, we count how many *different* words appear right before it: its continuation count. Then we compare that with its plain frequency, for "lord" and for "york". Which word follows a wider variety of words, relative to how often it appears? [pause]

"Lord" follows a huge variety of words: "my lord", "good lord", "dear lord" and many more. "York" is frequent in the history plays, but it mostly follows "of", as in "Duke of York". So Kneser-Ney would rank "york" much lower as a guess in a brand-new context.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. N-gram models assume the next word depends only on a short window, and they suffer from sparsity: most possible n-grams are never seen. Smoothing borrows strength from shorter contexts, and Kneser-Ney's continuation counts made it the long-time champion. And at web scale, crude methods like Stupid Backoff caught up, while infini-gram turned counting into a tool for studying training data.


[VISUAL] End screen.

**Sources**

- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 3 "N-gram Language Models" and Appendix C (Kneser-Ney smoothing). [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Kneser, R. & Ney, H. (1995). Improved Backing-off for M-gram Language Modeling. *ICASSP 1995*. [doi.org/10.1109/ICASSP.1995.479394](https://doi.org/10.1109/ICASSP.1995.479394)
- Chen, S. F. & Goodman, J. (1999). An Empirical Study of Smoothing Techniques for Language Modeling. *Computer Speech & Language* 13(4). [doi.org/10.1006/csla.1999.0128](https://doi.org/10.1006/csla.1999.0128)
- Brants, T. et al. (2007). Large Language Models in Machine Translation (Stupid Backoff). *EMNLP-CoNLL 2007*. [aclanthology.org/D07-1090](https://aclanthology.org/D07-1090/)
- Liu, J. et al. (2024). Infini-gram: Scaling Unbounded n-gram Language Models to a Trillion Tokens. *COLM 2024*. [arXiv:2401.17377](https://arxiv.org/abs/2401.17377)

**Practice:** implement an interpolated trigram model on Shakespeare, tune its three weights on a held-out play, and compare its bits per byte with the add-one bigram model; report both on a modern text as well.

**Short:** "One unseen word pair can break a language model."

**Check yourself:**
1. Q: What is the Markov assumption in an n-gram model? — A: That the next word depends only on the previous n−1 words.
2. Q: Why is add-one smoothing a poor choice for large vocabularies? — A: It adds a count to every possible pair, so the many unseen pairs steal too much probability from the observed ones.
3. Q: What does Kneser-Ney's continuation probability measure? — A: How many different words a word follows, rather than how frequent it is, which predicts how likely it is to appear in a new context.

---

#### Episode 4 · Tokenization for Language Models

`Target 7–8 min · Module 1`

**By the end, viewers can:** explain why language models use subword tokens, run byte-pair encoding by hand, contrast it with unigram tokenization, explain how tokenization causes problems with spelling, numbers and multilingual cost, and describe byte-level alternatives such as ByT5 and the Byte Latent Transformer.

**Script**

[VISUAL] A chat bubble: “How many r's are in 'strawberry'?” The model answers “Two.” Then the word explodes into the model's view: three colored tiles, “str”, “aw”, “berry”, with no individual letters visible.

Ask a language model how many r's are in "strawberry", and for a long time many models got it wrong. That seems absurd for a system that writes essays. [beat] Until you see the word the way the model sees it: not as ten letters, but as a few chunks, and the letters inside the chunks are invisible. [pause]

[VISUAL] Title sting: “Episode 4”.

We've been saying "word" loosely. Models actually predict *tokens*. Today: how text is cut into tokens, why it matters far more than it seems, and whether models could do without a tokenizer at all.

[VISUAL] A slider with three positions: “words” (a huge vocabulary with an “unknown word” box overflowing), “characters” (a very long Token Tape), and in the middle “subwords”, balanced.

Why not use words? Because no list of words is ever complete: names, typos, new terms and other languages keep arriving, and an unknown word is a dead end. Why not characters? Because sequences become very long, and every prediction carries little information. Subwords sit in between. Common words stay whole; rare words split into reusable pieces. [beat] Our Embeddings series covered subwords from the embedding side. Today we look at what they mean for language models.

[VISUAL] Byte-pair encoding animates on a tiny corpus: characters as tiles; the most frequent adjacent pair glows and fuses into one tile; then the next most frequent; a merge list grows on the side. Evidence badge: established. Chip: “Sennrich et al., 2016”.

The most common method is byte-pair encoding, adapted from data compression for language by Rico Sennrich and colleagues. Start with individual characters. Count every pair of adjacent symbols in the training text, and merge the most frequent pair into a new symbol. Repeat, thousands of times, until the vocabulary reaches the size you want, typically somewhere between thirty thousand and a few hundred thousand tokens. The ordered list of merges *is* the tokenizer. [beat] GPT-2 added a clever twist: start not from characters but from the two hundred fifty-six possible bytes. Then any text in any language, even emoji, can be encoded, and there's never an unknown token.

[VISUAL] Unigram tokenization: a large candidate vocabulary shrinks as the least useful pieces are pruned; then one word shows two possible segmentations with probabilities. A small “▁” symbol marks a space inside tokens. Chip: “Kudo, 2018; Kudo & Richardson, 2018”.

A second method works in the opposite direction. Unigram tokenization, from Taku Kudo, starts with a large set of candidate pieces and prunes the ones that contribute least to the likelihood of the training text. Because it's probabilistic, a word can be segmented in several ways, and sampling among them during training, called subword regularization, can make models more robust. The SentencePiece toolkit implements both methods and treats spaces as ordinary symbols, which suits languages written without spaces.

[VISUAL] Three trouble spots. “Spelling”: “strawberry” as chunks. “Numbers”: “123456789” split into irregular pieces like “123”, “456”, “789” versus “12”, “345”, “6789”. “Code and spaces”: indentation becoming many tokens.

Tokenization shapes what a model finds easy. Spelling and counting letters are hard when letters are hidden inside tokens. Numbers get split into irregular chunks, so the same digit can land in different positions in different numbers, which makes arithmetic harder to learn. Even indentation in code can turn into many tokens. Many quirks people attribute to "reasoning" are really tokenization.

[VISUAL] The same sentence in several languages, each with a token-count bar: English short, some languages several times longer. A price tag and a context-window meter scale with the bars. Evidence badge: strong evidence. Chip: “Petrov et al., 2023; Rust et al., 2021”.

And tokenization has a fairness problem. A tokenizer trained mostly on English text compresses English well and other languages poorly. Aleksandar Petrov and colleagues measured the same content, translated into many languages, and found that some languages needed up to fifteen times more tokens than English. That means higher costs when you pay per token, slower responses, and less content fitting in the context window, for the same message. Phillip Rust and colleagues showed that a tokenizer's quality for a language also affects how well a multilingual model performs on it.

[VISUAL] A byte-level model reading raw bytes as a long tape. Then the Byte Latent Transformer: bytes group into patches of varying size; long patches where the next byte is predictable, short ones where it's surprising, guided by a small entropy curve. Evidence badge: debated. Chip: “Xue et al., 2022; Pagnoni et al., 2024”.

Could we drop tokenizers entirely? ByT5, from Linting Xue and colleagues, works directly on bytes, which makes it robust to spelling variation and noise, at the cost of much longer sequences. The Byte Latent Transformer, from Artidoro Pagnoni and colleagues at Meta, groups bytes into patches of variable size: long patches where the next byte is easy to predict, short ones where it's hard, using the entropy idea from Episode two. The authors report matching a strong tokenizer-based model at scale, with better efficiency. Whether such models will replace tokenizers in general is still open.

[VISUAL] “On-screen: A token is not a word.” Two context windows labeled “128K tokens” hold visibly different amounts of text in two languages.

A common mistake is to compare models or prices in tokens as if tokens were a universal unit. A "token" from one tokenizer isn't a token from another, and the same text costs different numbers of tokens in different languages. Compare in characters, bytes or words when it matters. [pause]

[VISUAL] The Notebook, first panel. Five toy words appear as character tiles; four merges happen one by one, each printed with its count.

```python
from collections import Counter
corpus = ["low", "lower", "lowest", "newer", "wider"]
seqs = [list(w) + ["</w>"] for w in corpus]
for step in range(4):
    pairs = Counter(p for s in seqs for p in zip(s, s[1:]))
    (a, b), n = pairs.most_common(1)[0]
    seqs = [merge(s, a, b) for s in seqs]    # helper from the notebook
    print(step, a + b, n)
```

Let's run byte-pair encoding by hand, on five words, with characters instead of bytes for readability. Each word ends with an end-of-word marker. At every step, count adjacent pairs, merge the most frequent, and print the new symbol. Which pair merges first? [pause]

"L" and "o", from low, lower and lowest. Then "low" itself. Then "e" and "r", shared by lower, newer and wider, and then "er" with the end marker. Four merges, and the tokenizer has discovered a stem and a suffix, with no linguistics at all.

[VISUAL] The Notebook, second panel. Four samples show token counts as bars; then “ strawberry” and “123456789” split into tiles.

```python
samples = {"English": "The weather is nice today.",
           "German": "Das Wetter ist heute schön.",
           "Persian": "هوا امروز خوب است.",
           "Numbers": "123456789 + 987654321"}
for name, s in samples.items():
    print(f"{name:8} {len(tok(s).input_ids):3} tokens")
print([tok.decode([i]) for i in tok(" strawberry").input_ids])
print([tok.decode([i]) for i in tok("123456789").input_ids])
```

Now GPT-2's real tokenizer. We count tokens for the same short sentence in English, German and Persian, and for a sum of two numbers. Then we look inside "strawberry" and a long number. Which language needs the most tokens? [pause]

Persian, by far, even though the sentence is shorter in characters: GPT-2's tokenizer was trained mostly on English, so Persian falls apart into many byte-level pieces. And there's "strawberry", in chunks, and the long number, split into irregular groups of digits. The model never sees the r's, or the individual digits, directly.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Language models predict subword tokens, built by byte-pair encoding's frequent merges or by unigram pruning, with byte-level vocabularies so nothing is ever unknown. Tokenization explains many quirks with spelling, numbers and code, and it makes some languages several times more expensive than English. And byte-level models like ByT5 and the Byte Latent Transformer are trying to remove the tokenizer altogether, a question that's still open.


[VISUAL] End screen.

**Sources**

- Sennrich, R., Haddow, B. & Birch, A. (2016). Neural Machine Translation of Rare Words with Subword Units. *ACL 2016*. [arXiv:1508.07909](https://arxiv.org/abs/1508.07909)
- Kudo, T. (2018). Subword Regularization: Improving Neural Network Translation Models with Multiple Subword Candidates. *ACL 2018*. [arXiv:1804.10959](https://arxiv.org/abs/1804.10959)
- Kudo, T. & Richardson, J. (2018). SentencePiece: A Simple and Language Independent Subword Tokenizer and Detokenizer. *EMNLP 2018 System Demonstrations*. [arXiv:1808.06226](https://arxiv.org/abs/1808.06226)
- Petrov, A. et al. (2023). Language Model Tokenizers Introduce Unfairness Between Languages. *NeurIPS 2023*. [arXiv:2305.15425](https://arxiv.org/abs/2305.15425)
- Rust, P. et al. (2021). How Good is Your Tokenizer? On the Monolingual Performance of Multilingual Language Models. *ACL 2021*. [arXiv:2012.15613](https://arxiv.org/abs/2012.15613)
- Xue, L. et al. (2022). ByT5: Towards a Token-Free Future with Pre-trained Byte-to-Byte Models. *TACL*. [arXiv:2105.13626](https://arxiv.org/abs/2105.13626)
- Pagnoni, A. et al. (2024). Byte Latent Transformer: Patches Scale Better Than Tokens. Preprint. [arXiv:2412.09871](https://arxiv.org/abs/2412.09871)

**Related:** EMB 10 · Subwords: fastText, BPE, WordPiece and SentencePiece

**Practice:** count GPT-2 tokens per character for the same paragraph in five languages you know (use a translation), plot the ratios, and compare them with a modern tokenizer such as Qwen3's; write two sentences on what the difference would mean for cost and context length.

**Short:** "Why AI can't count the r's in strawberry."

**Check yourself:**
1. Q: How does byte-pair encoding build its vocabulary? — A: It starts from characters or bytes and repeatedly merges the most frequent adjacent pair into a new symbol until the vocabulary reaches the target size.
2. Q: Why do byte-level vocabularies never produce unknown tokens? — A: Any text can be represented as a sequence of bytes, and all 256 bytes are in the base vocabulary.
3. Q: What did Petrov et al. find about tokenizers across languages? — A: The same content can require up to fifteen times more tokens in some languages than in English, raising cost and latency and reducing usable context.

---

### Module 2 · Neural language models

---

#### Episode 5 · From Feedforward to Recurrent: Bengio, RNNs and LSTMs

`Target 7–8 min · Module 2`

**By the end, viewers can:** explain how Bengio's neural language model generalizes through learned word vectors, describe a recurrent language model and its hidden state, explain vanishing and exploding gradients, describe how LSTM gates help, and train a tiny character-level LSTM.

**Script**

[VISUAL] An n-gram table knows “the cat sat on the mat” (count 12) but shows 0 for “the dog sat on the rug”. A person's thought bubble connects “cat” with “dog” and “mat” with “rug” effortlessly.

An n-gram model that has seen "the cat sat on the mat" a dozen times knows nothing at all about "the dog sat on the rug". To a table of counts, "cat" and "dog" are just different strings. [beat] You know they're similar, so what you learned about one carries over to the other. In two thousand three, a neural network learned to do the same. [pause]

[VISUAL] Title sting: “Episode 5”.

Module two is about neural language models. Today: the first neural language model, the recurrent networks that followed it, and the LSTM, which dominated language modeling until transformers arrived.

[VISUAL] Bengio's architecture builds bottom-up: three context words become three learned vectors from a shared table, which concatenate, pass through a hidden layer, and feed a softmax over the whole vocabulary that becomes the Dice. On a small Meaning Map, “cat” and “dog” sit close together. Evidence badge: established. Chip: “Bengio et al., 2003”.

Yoshua Bengio and colleagues proposed a simple, powerful idea. Map each word to a learned vector of numbers: an embedding. To predict the next word, look up the vectors of the previous few words, concatenate them, pass them through a hidden layer, and finish with a softmax over the vocabulary. Train everything together, by gradient descent, to lower the cross-entropy from Episode two. [beat] The magic is in the vectors. Words used in similar contexts end up with similar vectors, so evidence about "the cat sat" automatically raises the probability of "the dog sat". The model beat strong smoothed n-gram models in perplexity. Its weakness was cost: a softmax over a large vocabulary was expensive to compute, and the window was still fixed.

[VISUAL] A recurrent network unrolls across a sentence: at each word, a hidden-state box takes the new word's vector and the previous hidden state and produces a new hidden state, which feeds the Dice and the next step. A glowing thread runs through all the hidden states. Chip: “Mikolov et al., 2010”.

Why a fixed window at all? A *recurrent* neural network keeps a running summary, the hidden state, and updates it at every word: the new state is a function of the current word and the previous state. In principle, information from the very first word can flow all the way to the end. [beat] In twenty ten, Tomáš Mikolov and colleagues showed that recurrent language models cut perplexity dramatically compared with the best backoff n-gram models of the time, and improved speech recognition. Neural language modeling had arrived in practice.

[VISUAL] Backpropagation through time: an error signal travels backward through the unrolled network; at each step it's multiplied by a factor. With a factor below one, the arrow fades to nothing (“vanishing”); above one, it swells and bursts (“exploding”). Chip: “Bengio, Simard & Frasconi, 1994”.

Training a recurrent network means unrolling it across the sequence and sending the error backward through every step, which is called backpropagation through time. And there's a catch, analyzed in the early nineteen-nineties: the error signal is multiplied by a similar factor at every step. If that factor is a little less than one, the signal *vanishes* over long distances, and the network can't learn long-range dependencies. If it's a little more than one, it *explodes*. Exploding gradients have a simple fix, clipping the gradient's size. Vanishing gradients needed a new design.

[VISUAL] An LSTM cell: a horizontal conveyor belt labeled “cell state” runs straight through; three small gates (“forget”, “input”, “output”) open and close like valves, controlling what is erased, written and read. Chip: “Hochreiter & Schmidhuber, 1997”.

That design was the long short-term memory network, the LSTM, from Sepp Hochreiter and Jürgen Schmidhuber. Its core is a cell state that runs through time with mostly *additive* updates, so information and gradients can travel far without fading. Learned gates decide what to forget, what to write, and what to expose at each step. [beat] From about twenty fourteen, LSTMs powered state-of-the-art language models and machine translation. Sequence-to-sequence models encoded a sentence with one LSTM and generated its translation with another. And in twenty fifteen, Dzmitry Bahdanau and colleagues let the decoder *attend* back to every encoder state, instead of squeezing the whole sentence into one vector. Remember that word, attention. It's next episode's star.

[VISUAL] An LSTM reading a long document; a bar under the text shows how far back the model actually uses context: strong for the last ~50 tokens, faint out to ~200, and nothing beyond. Evidence badge: strong evidence. Chip: “Khandelwal et al., 2018”.

How far back did LSTM language models really look? Urvashi Khandelwal and colleagues tested it by shuffling or deleting distant words. They found that LSTM language models used about two hundred tokens of context on average, and were sensitive to word *order* only within roughly the last fifty. Sharp nearby, fuzzy far away. And because each step depends on the previous one, training can't be parallelized across a sequence, which made scaling slow on modern hardware.

[VISUAL] “On-screen: Unbounded context isn't used context.” A hidden-state thread runs the whole length of a book, but fades to gray after a short distance.

A common mistake is to assume that because a recurrent network *can* carry information forever, it does. In theory the context is unbounded; in practice, as Khandelwal's study shows, it's short and fuzzy. That gap between theory and practice is a theme we'll meet again with long-context transformers. [pause]

[VISUAL] The Notebook, first panel. Shakespeare's characters map to integer ids; a small diagram assembles: “embedding → LSTM → linear → logits over characters”.

```python
import torch, torch.nn as nn
chars = sorted(set(shakespeare))
stoi = {c: i for i, c in enumerate(chars)}
data = torch.tensor([stoi[c] for c in shakespeare[:200_000]])
class CharLSTM(nn.Module):
    def __init__(self, V, d=128):
        super().__init__()
        self.emb, self.out = nn.Embedding(V, d), nn.Linear(d, V)
        self.lstm = nn.LSTM(d, d, batch_first=True)
    def forward(self, x): return self.out(self.lstm(self.emb(x))[0])
```

Let's build a small recurrent language model ourselves, at the level of characters, on Shakespeare. Each character gets an id. The model has three parts: an embedding table for characters, an LSTM with a hidden state of a hundred and twenty-eight numbers, and a linear layer that turns each hidden state into scores for the next character.

[VISUAL] The Notebook, second panel. Batches of 64-character windows flow into the model; the loss curve drops step by step, printed in bits per character.

```python
model = CharLSTM(len(chars))
opt = torch.optim.Adam(model.parameters(), lr=3e-3)
for step in range(301):
    i = torch.randint(0, len(data) - 65, (32,))
    x = torch.stack([data[j:j + 64] for j in i])
    y = torch.stack([data[j + 1:j + 65] for j in i])
    loss = nn.functional.cross_entropy(model(x).transpose(1, 2), y)
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 100 == 0: print(step, round(loss.item() / 0.693, 2))
```

Now training. Each step samples thirty-two random windows of sixty-four characters; the target is the same window shifted by one character. We compute the cross-entropy, backpropagate through time, and update the weights. We print the loss in bits per character, dividing by the natural log of two. Where will the loss start, and where will it be after three hundred steps? [pause]

It starts near six bits, which is what you get by guessing uniformly among about sixty-five characters. After three hundred quick steps on a laptop, it falls to around two or three bits. The model has learned spelling, spaces and common words. It's still far from Shannon's one bit, and that gap is what bigger models and more data will close.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Bengio's neural language model replaced counts with learned word vectors, so similar words share evidence. Recurrent networks carry a hidden state through the whole sequence, but gradients vanish or explode over long distances. And LSTMs' gated, additive memory made recurrent models practical, yet they still used only a few hundred tokens of context and couldn't be trained in parallel, which set the stage for transformers.


[VISUAL] End screen.

**Sources**

- Bengio, Y. et al. (2003). A Neural Probabilistic Language Model. *Journal of Machine Learning Research* 3. [jmlr.org/papers/v3/bengio03a](https://www.jmlr.org/papers/v3/bengio03a.html)
- Mikolov, T. et al. (2010). Recurrent Neural Network Based Language Model. *Interspeech 2010*. [isca-archive.org](https://www.isca-archive.org/interspeech_2010/mikolov10_interspeech.html)
- Bengio, Y., Simard, P. & Frasconi, P. (1994). Learning Long-Term Dependencies with Gradient Descent is Difficult. *IEEE Transactions on Neural Networks* 5(2). [doi.org/10.1109/72.279181](https://doi.org/10.1109/72.279181)
- Hochreiter, S. & Schmidhuber, J. (1997). Long Short-Term Memory. *Neural Computation* 9(8). [doi.org/10.1162/neco.1997.9.8.1735](https://doi.org/10.1162/neco.1997.9.8.1735)
- Pascanu, R., Mikolov, T. & Bengio, Y. (2013). On the Difficulty of Training Recurrent Neural Networks. *ICML 2013*. [arXiv:1211.5063](https://arxiv.org/abs/1211.5063)
- Khandelwal, U. et al. (2018). Sharp Nearby, Fuzzy Far Away: How Neural Language Models Use Context. *ACL 2018*. [arXiv:1805.04623](https://arxiv.org/abs/1805.04623)
- Bahdanau, D., Cho, K. & Bengio, Y. (2015). Neural Machine Translation by Jointly Learning to Align and Translate. *ICLR 2015*. [arXiv:1409.0473](https://arxiv.org/abs/1409.0473)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 14 "RNNs and LSTMs". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Related:** EMB 5 · Neural Language Models: Embeddings as Learned Parameters; EMB 17 · Context Changes Everything: ELMo

**Practice:** train the character LSTM for 3,000 steps, then write a sampling loop that generates 300 characters at temperature 0.8; compare samples after 300 and 3,000 steps, and report the bits per character on a held-out play.

**Short:** "The 2003 idea that taught machines 'cat' is like 'dog'."

**Check yourself:**
1. Q: How does Bengio's neural language model generalize to unseen word sequences? — A: Words get learned vectors; similar words get similar vectors, so evidence about one context transfers to similar contexts.
2. Q: Why do gradients vanish in recurrent networks? — A: Backpropagation through time multiplies the error signal by similar factors at every step; factors below one shrink it toward zero over long distances.
3. Q: What did Khandelwal et al. find about LSTM language models? — A: They used about 200 tokens of context on average and were sensitive to word order only within roughly the last 50 tokens.

---

#### Episode 6 · The Transformer Language Model, Layer by Layer

`Target 8–9 min · Module 2`

**By the end, viewers can:** trace a decoder-only transformer from token ids to the next-token distribution, explain causal self-attention, multi-head attention, the MLP and the residual stream, explain why transformers train in parallel with teacher forcing, and estimate a model's parameter count from its layers and width.

**Script**

[VISUAL] The prompt “The capital of France is” enters a tall Stack of twelve glowing blocks; at the top, the Dice appears. The middle of the Stack is dark, with a question mark.

GPT-2 reads "The capital of France is" and, twelve layers later, produces the Dice. Between the input and the output are a hundred and twenty-four million numbers, arranged in a very particular way. [beat] Today we open the box, layer by layer. This is the architecture inside nearly every language model you've used. [pause]

[VISUAL] Title sting: “Episode 6”.

Last episode we met recurrent networks, which read one token at a time. In twenty seventeen, a paper called "Attention Is All You Need" replaced recurrence entirely. Its decoder half became the language model of the modern era.

[VISUAL] Token ids drop into an embedding table and come out as vectors; position vectors are added; the vectors enter the bottom of the Stack, where a vertical glowing highway, the residual stream, runs up through all twelve blocks. Chip: “Radford et al., 2019”.

Step one: each token id is looked up in an embedding table, giving a vector, seven hundred sixty-eight numbers in GPT-2 small. Because the rest of the model has no built-in sense of order, GPT-2 also adds a learned vector for each *position*. [beat] These vectors enter what's best pictured as a highway running up through the model: the *residual stream*. Every layer reads from the stream, computes something, and *adds* its result back. Nothing is overwritten; each layer makes an edit. This addition is also what lets gradients flow through deep stacks, the same lesson as the LSTM's additive memory.

[VISUAL] Inside one block, the attention sublayer: each token's vector produces three arrows labeled “query”, “key” and “value”. The query of “is” compares against the keys of all earlier tokens; a triangular mask blocks future tokens; attention weights appear as a row in the Grid; values are mixed and the result is added to the highway. Evidence badge: established. Chip: “Vaswani et al., 2017”.

Each block has two parts. The first is *self-attention*: the way tokens share information. Every position produces three vectors from its current state: a query, a key and a value. A query asks "what am I looking for?"; keys say "what do I contain?". Each position compares its query with the keys of other positions, the comparisons go through a softmax to become weights, and the position receives a weighted mix of their values. [beat] In a language model, attention is *causal*: a position may look only at itself and earlier positions, never ahead, enforced by a triangular mask. Otherwise predicting the next token would be cheating.

[VISUAL] Twelve small attention Grids side by side, each with a different pattern: one looks at the previous token, one at the first token, one at matching words. Label: “12 heads, 12 different questions”.

And the model doesn't do this once per layer, but several times in parallel. *Multi-head* attention splits the vectors into smaller pieces, twelve heads in GPT-2 small, each with its own queries, keys and values. Different heads learn to track different relations: the previous word, the subject of a verb, a matching bracket. Interpretability research has looked inside some of these heads and found exactly such roles.

[VISUAL] The second sublayer: each position's vector passes through its own small two-layer network that expands to four times the width and contracts back; the result is added to the highway. A small LayerNorm icon sits before each sublayer. A pie shows “MLP ≈ 2/3 of block parameters”.

The second part of each block is a small feed-forward network, usually called the MLP, applied to every position separately: expand the vector to four times its width, apply a nonlinearity, and project it back. Attention moves information *between* positions; the MLP processes information *at* each position, and it holds about two thirds of each block's parameters. Before each part, a normalization step keeps the numbers in a healthy range. [beat] After the last block, a final normalization, and the *unembedding* matrix turns the vector at the last position into one score per vocabulary token. Softmax, and there's the Dice.

[VISUAL] A full sentence enters at once; the causal mask lets every position predict its own next token simultaneously; twelve Dice appear in a row above the sentence, each checked against the true next token. Label: “one pass, every position”.

Here's the trick that made transformers win. During training, we feed in a whole sequence at once. Because of the causal mask, each position can predict *its* next token without seeing it, so a single forward pass produces predictions for every position in parallel, and the loss is the average cross-entropy across all of them. This is called teacher forcing. [beat] An LSTM must process tokens one after another; a transformer processes the whole sequence in parallel, which is exactly what GPUs are good at. Generation is still one token at a time, which is why Episode fifteen is about making it fast.

[VISUAL] Two Stack silhouettes: “GPT-2 small: 12 layers, width 768” and “GPT-3: 96 layers, width 12,288”. A formula chip: “parameters ≈ 12 × layers × width²”. Chip: “Brown et al., 2020; Kaplan et al., 2020”.

How big are these models? A useful rule of thumb: each block has about twelve times the width squared parameters, four for attention and eight for the MLP. Multiply by the number of layers. GPT-2 small: twelve layers of width seven hundred sixty-eight, about eighty-five million parameters in its blocks, plus about forty million in its embeddings. GPT-3, in twenty twenty: ninety-six layers of width twelve thousand two hundred eighty-eight, and the formula gives about a hundred seventy-four billion, close to its reported hundred seventy-five. Same architecture, just much wider and deeper.

[VISUAL] “On-screen: Attention isn't the whole model.” The block's pie chart reappears, with the larger MLP slice glowing.

A common mistake is to think the transformer is "just attention". Attention routes information between tokens, but most of the parameters sit in the MLPs, and interpretability research suggests that's where much of a model's factual knowledge is stored. Both halves matter. [pause]

[VISUAL] The Notebook, first panel. GPT-2's configuration card fills in: layers, width, heads, context length; then two parameter counts appear side by side.

```python
cfg = gpt2.config
L, d = cfg.n_layer, cfg.n_embd
print("layers", L, "d_model", d, "heads", cfg.n_head)
print("context length", cfg.n_positions)
total = sum(p.numel() for p in gpt2.parameters())
print(f"total {total/1e6:.1f}M, 12Ld^2 {12*L*d*d/1e6:.1f}M")
```

Let's check the numbers on GPT-2 itself. We read its configuration: layers, width, heads and maximum context length. Then we count every parameter, and compare with the rule of thumb for the blocks. How far apart will the two numbers be? [pause]

About forty million apart: roughly a hundred twenty-four million in total, versus eighty-five million in the blocks. The difference is mostly the embedding table, fifty thousand tokens times seven hundred sixty-eight numbers. In a small model, the vocabulary is a big share of the parameters; in GPT-3, it's a rounding error.

[VISUAL] The Notebook, second panel. The fixed sentence enters in one pass; above each token, GPT-2's top prediction for the next token appears, all at once.

```python
text = "The keys to the cabinet are on the table"
ids = tok(text, return_tensors="pt").input_ids
with torch.no_grad():
    preds = gpt2(ids).logits[0].argmax(-1)
for i in range(ids.shape[1] - 1):
    print(tok.decode(ids[0, i]), "->", tok.decode(preds[i]))
```

Now teacher forcing in action. One forward pass over the whole sentence gives a prediction at every position, and we print each token next to the model's top guess for what follows it. At "cabinet", will GPT-2 guess "is" or "are"? [pause]

Watch that line closely. Small models often follow the nearest noun, "cabinet", and guess "is", even though the subject is "keys". All nine predictions came from a single pass, which is why transformers train so efficiently. And that "is" or "are" question is exactly the kind of test Episode thirteen uses to probe what models know about grammar.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. A decoder-only transformer embeds tokens, sends them up a residual stream through blocks of causal multi-head attention and MLPs, and unembeds the last position into the Dice. Teacher forcing lets one pass train every position in parallel, which is why transformers scale so well on GPUs. And a model's size is roughly twelve times layers times width squared, the same design from GPT-2 to GPT-3.


[VISUAL] End screen.

**Sources**

- Vaswani, A. et al. (2017). Attention Is All You Need. *NeurIPS 2017*. [arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- Radford, A. et al. (2018). Improving Language Understanding by Generative Pre-Training (GPT). OpenAI technical report. [cdn.openai.com](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Radford, A. et al. (2019). Language Models are Unsupervised Multitask Learners (GPT-2). OpenAI technical report. [cdn.openai.com](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- Brown, T. et al. (2020). Language Models are Few-Shot Learners (GPT-3). *NeurIPS 2020*. [arXiv:2005.14165](https://arxiv.org/abs/2005.14165)
- Kaplan, J. et al. (2020). Scaling Laws for Neural Language Models (parameter-count approximation). Preprint. [arXiv:2001.08361](https://arxiv.org/abs/2001.08361)
- Xiong, R. et al. (2020). On Layer Normalization in the Transformer Architecture. *ICML 2020*. [arXiv:2002.04745](https://arxiv.org/abs/2002.04745)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 7 "Transformers and Pretraining". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Prince, S. J. D. (2023). *Understanding Deep Learning*, Ch. 12 "Transformers". MIT Press. [udlbook.github.io/udlbook](https://udlbook.github.io/udlbook/)

**Related:** EMB 18 · Transformers in One Picture: How Tokens Become Contextual Vectors; INT 8 · A Mathematical Framework for Transformer Circuits

**Practice:** compute the parameter count of GPT-2 medium, large and XL from their configurations with the 12·L·d² rule, compare with the real counts, and explain the gap for each.

**Short:** "Inside the 124 million numbers of GPT-2."

**Check yourself:**
1. Q: Why must attention in a language model be causal? — A: Each position predicts the next token, so it must not see future tokens; a triangular mask blocks them.
2. Q: What is teacher forcing, and why does it make training efficient? — A: Feeding the true sequence so that one forward pass produces next-token predictions at every position in parallel, instead of generating step by step.
3. Q: Roughly how many parameters does a transformer block have, and how are they split? — A: About 12·d²: 4·d² in attention (queries, keys, values, output) and 8·d² in the MLP.

---

#### Episode 7 · The Modern Recipe: RoPE, RMSNorm, SwiGLU and GQA

`Target 7–8 min · Module 2`

**By the end, viewers can:** list the main architectural changes between GPT-2 and today's open models, explain RMSNorm and pre-normalization, explain how rotary position embeddings encode relative position, explain SwiGLU feed-forward layers, and explain how grouped-query attention shrinks the memory needed during generation.

**Script**

[VISUAL] Two configuration cards side by side: “GPT-2 · 2019” and “Qwen3-0.6B · 2025”. Most lines differ by a single word: “LayerNorm → RMSNorm”, “learned positions → RoPE”, “GELU → SwiGLU”, “12 heads → 16 query + 8 key-value heads”. Date stamp.

Put the configuration of GPT-2 from twenty nineteen next to a small open model from twenty twenty-five. The skeleton is the same: embeddings, a stack of attention and MLP blocks, an unembedding. But almost every component has been swapped for a refined version. [beat] Today: the four changes that make up the modern recipe, and why each one stuck. [pause]

[VISUAL] Title sting: “Episode 7”.

Last episode we opened GPT-2. Today we upgrade it, one component at a time, into the design used by most open models today, such as the Llama, Qwen and Mistral families.

[VISUAL] Inside a block, the normalization step zooms in. “LayerNorm: subtract mean, divide by spread, shift and scale” simplifies to “RMSNorm: divide by root-mean-square, scale”. The normalization box slides from after each sublayer to before it, labeled “pre-norm”. Chip: “Zhang & Sennrich, 2019; Xiong et al., 2020”.

Change one: normalization. Layer normalization centers each vector by subtracting its mean, then rescales it. Biao Zhang and Rico Sennrich proposed RMSNorm, which skips the centering and simply divides by the root-mean-square of the vector, then applies a learned scale. It's cheaper and works about as well. [beat] Where you normalize matters too. The original transformer normalized *after* each sublayer; modern models normalize the input *before* each sublayer, leaving the residual highway itself untouched. Ruibin Xiong and colleagues showed why this "pre-norm" placement trains more stably, especially in deep models, with less need for careful warm-up. Some recent models also normalize the queries and keys inside attention, for the same reason.

[VISUAL] A query arrow and a key arrow rotate around a circle by angles proportional to their positions, 5 and 3. Their angle difference, 2 positions, is highlighted. Then the same pair at positions 12 and 10: same difference, same attention score. Evidence badge: established. Chip: “Su et al., 2024 (RoPE)”.

Change two: positions. GPT-2 added a learned vector for each absolute position, which also capped it at the positions it was trained on. Rotary position embeddings, or RoPE, from Jianlin Su and colleagues, take a different approach. Split each query and key vector into pairs of numbers, and rotate each pair by an angle proportional to the token's position, with different pairs rotating at different speeds. [beat] When a query at position five meets a key at position three, the rotations partly cancel, and the attention score depends only on their *distance*, two. That gives a relative sense of position with no extra parameters, and, as we'll see in Episode sixteen, it's the starting point for stretching models to much longer contexts. Another option, ALiBi, simply subtracts a penalty proportional to distance from each attention score.

[VISUAL] The MLP opens. “GELU MLP: expand → nonlinearity → contract” becomes “SwiGLU: two parallel projections; one passes through a smooth gate (Swish) and multiplies the other; then contract”. A small bar chart shows lower loss for GLU variants. Chip: “Shazeer, 2020”.

Change three: the feed-forward layer. Noam Shazeer tested several "gated" variants of the MLP. Instead of one expansion followed by a nonlinearity, the input goes through two parallel projections; one passes through a smooth function called Swish and acts as a gate, multiplying the other element by element. In his experiments, gated variants such as SwiGLU gave better results than the standard design at the same compute. To keep the parameter count equal, models shrink the hidden width a little, to about eight thirds of the model width instead of four times.

[VISUAL] Attention heads as columns. “Multi-head”: 16 query heads, each with its own key and value. “Multi-query”: 16 query heads share one key-value pair. “Grouped-query”: 16 query heads share 8 key-value pairs, two queries per group. A memory bar for the cache shrinks from left to right. Chip: “Shazeer, 2019; Ainslie et al., 2023”.

Change four: attention heads, for faster generation. When a model generates text, it stores the keys and values of every previous token, the KV cache that Episode fifteen covers in detail, and that memory grows with every head. Multi-query attention, again from Shazeer, lets all query heads share a single key and value head: far less memory, but some loss in quality. Grouped-query attention, from Joshua Ainslie and colleagues, is the compromise: query heads are split into groups, and each group shares one key-value head. With sixteen query heads and eight key-value heads, the cache is half the size, with little loss in quality.

[VISUAL] A checklist of smaller changes ticks down: “no bias terms”, “bigger vocabularies (~150K)”, “separate input and output embeddings in large models”, “longer context”. Evidence badge: strong evidence. Date stamp.

There are smaller changes too: dropping bias terms from linear layers, much larger vocabularies, around a hundred fifty thousand tokens in some families, which also helps the multilingual fairness problem from Episode four, and much longer training contexts. Look at the technical reports of today's open models and you'll find this same recipe, with small variations, almost everywhere. [beat] Notice what didn't change: the residual stream, causal attention, the MLP, next-token prediction. The big gains of the last few years came less from new architecture than from data and scale, the subject of Module three.

[VISUAL] “On-screen: Same skeleton, refined parts.” The 2017 transformer diagram and a 2025 model diagram overlap almost perfectly.

A common mistake is to think today's models are a completely different architecture from twenty seventeen. They're refinements of the same design, chosen for training stability, efficient inference and longer context. If you understand GPT-2, you understand the core of the newest open models. [pause]

[VISUAL] The Notebook, first panel. The two configuration cards from the opening fill in with real values from the loaded models.

```python
q = qwen.config
print("GPT-2  layers", gpt2.config.n_layer, "d", gpt2.config.n_embd,
      "heads", gpt2.config.n_head, "vocab", gpt2.config.vocab_size)
print("Qwen3  layers", q.num_hidden_layers, "d", q.hidden_size,
      "heads", q.num_attention_heads, "kv heads", q.num_key_value_heads,
      "vocab", q.vocab_size)
theta = q.rope_parameters["rope_theta"]       # transformers 5
print("Qwen3  act", q.hidden_act, "| rope theta", theta,
      "| max positions", q.max_position_embeddings)
```

Let's read the two configurations directly. For GPT-2: layers, width, heads and vocabulary. For Qwen3 with six hundred million parameters: the same, plus the number of key-value heads, the activation function, the RoPE base frequency, and the maximum number of positions. How many key-value heads does Qwen3 use for its query heads? [pause]

Half as many: two query heads share each key-value head. That's grouped-query attention. The activation reads "silu", another name for Swish, used inside SwiGLU. And the vocabulary is about three times GPT-2's.

[VISUAL] The Notebook, second panel. A query and a key rotate on a circle at positions 5 and 3, then at 12 and 10; two attention scores appear and match.

```python
import numpy as np
def rope(x, pos, base=10000):
    d = len(x); i = np.arange(d // 2)
    ang = pos / base ** (2 * i / d)
    x1, x2 = x[0::2], x[1::2]
    return np.concatenate([x1 * np.cos(ang) - x2 * np.sin(ang),
                           x1 * np.sin(ang) + x2 * np.cos(ang)])
q, k = np.random.default_rng(0).normal(size=(2, 8))
a = rope(q, 5) @ rope(k, 3); b = rope(q, 12) @ rope(k, 10)
print(round(a, 4), round(b, 4))
```

Now RoPE in a few lines of NumPy. Split a vector into pairs, and rotate each pair by an angle equal to the position divided by a frequency that differs from pair to pair. Then a test: take a random query and key, and compute their attention score at positions five and three, and again at twelve and ten. Will the two scores match? [pause]

Exactly, up to rounding. Both pairs are two positions apart, so the rotations cancel to the same relative angle. That's the whole idea: absolute rotations, relative scores.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Modern open models keep the transformer's skeleton but use pre-normalization with RMSNorm for stable training, and rotary embeddings that make attention depend on relative position. SwiGLU's gated MLP improves quality at the same compute, and grouped-query attention shares keys and values across heads to shrink the memory needed during generation. And these refinements, not a new architecture, define the modern recipe; the bigger gains came from data and scale.


[VISUAL] End screen.

**Sources**

- Zhang, B. & Sennrich, R. (2019). Root Mean Square Layer Normalization. *NeurIPS 2019*. [arXiv:1910.07467](https://arxiv.org/abs/1910.07467)
- Xiong, R. et al. (2020). On Layer Normalization in the Transformer Architecture. *ICML 2020*. [arXiv:2002.04745](https://arxiv.org/abs/2002.04745)
- Su, J. et al. (2024). RoFormer: Enhanced Transformer with Rotary Position Embedding. *Neurocomputing* 568. [arXiv:2104.09864](https://arxiv.org/abs/2104.09864)
- Press, O., Smith, N. A. & Lewis, M. (2022). Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation (ALiBi). *ICLR 2022*. [arXiv:2108.12409](https://arxiv.org/abs/2108.12409)
- Shazeer, N. (2020). GLU Variants Improve Transformer. Preprint. [arXiv:2002.05202](https://arxiv.org/abs/2002.05202)
- Shazeer, N. (2019). Fast Transformer Decoding: One Write-Head is All You Need (multi-query attention). Preprint. [arXiv:1911.02150](https://arxiv.org/abs/1911.02150)
- Ainslie, J. et al. (2023). GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints. *EMNLP 2023*. [arXiv:2305.13245](https://arxiv.org/abs/2305.13245)
- Touvron, H. et al. (2023). LLaMA: Open and Efficient Foundation Language Models. Preprint. [arXiv:2302.13971](https://arxiv.org/abs/2302.13971)
- Yang, A. et al. (2025). Qwen3 Technical Report. Preprint. [arXiv:2505.09388](https://arxiv.org/abs/2505.09388)

**Practice:** implement RMSNorm and a SwiGLU feed-forward layer in PyTorch, check that your RMSNorm matches the one inside the loaded Qwen3 model on a random input, and compute how much smaller Qwen3's KV cache is than it would be with one key-value head per query head.

**Short:** "Four small changes between GPT-2 and today's models."

**Check yourself:**
1. Q: How does RMSNorm differ from LayerNorm? — A: It doesn't subtract the mean; it divides by the root-mean-square of the vector and applies a learned scale.
2. Q: Why does RoPE make attention scores depend on relative position? — A: Queries and keys are rotated by angles proportional to their positions, so in their dot product the rotations combine into an angle that depends only on the distance between them.
3. Q: What does grouped-query attention save? — A: Memory for the KV cache during generation, by letting groups of query heads share one key-value head, with little loss in quality.

---

### Module 3 · Training at scale

---

#### Episode 8 · Training Large Models: Optimizers, Schedules and Stability

`Target 8–9 min · Module 3`

**By the end, viewers can:** explain how Adam and AdamW adapt step sizes, describe learning-rate warmup, cosine decay and warmup-stable-decay schedules, explain mixed precision and the main causes of loss spikes, describe data, tensor and pipeline parallelism and ZeRO, and explain why μP helps transfer hyperparameters across model sizes.

**Script**

[VISUAL] A training dashboard. The loss curve descends smoothly for weeks; at step 40,000 it suddenly spikes upward. A cost meter labeled “GPU-days used” keeps ticking. A red alarm light blinks.

Weeks into training a large model, the loss curve has been falling smoothly. Then, without warning, it spikes. The model may recover, or it may not, and every hour on thousands of GPUs costs a fortune. [beat] Training large language models is as much careful engineering as it is mathematics. Today: the recipes that keep it on track. [pause]

[VISUAL] Title sting: “Episode 8”.

Module three is about training at scale: optimization today, data next, and the scaling laws that tie them together in Episode ten.

[VISUAL] The shared Loop motif: “predict → compare → nudge”. A ball rolls down a valley of the loss landscape; in a narrow ravine plain gradient descent zigzags, while an adaptive optimizer takes even, steady steps. Chip: “Kingma & Ba, 2015”.

Training is the loop you've seen before: predict, compare with the truth, nudge every parameter downhill along its gradient. Plain gradient descent uses one step size for everything, which works badly when some directions are steep and others nearly flat. [beat] Adam, from Diederik Kingma and Jimmy Ba, keeps two running averages for every parameter: of its recent gradients, and of their squares. Dividing one by the square root of the other gives each parameter its own step size, so steep and shallow directions move at similar, sensible rates. The price is memory: two extra numbers for every parameter.

[VISUAL] Two update rules side by side. “Adam + L2”: the decay term passes through the adaptive scaling and gets distorted. “AdamW”: the decay is applied separately, shrinking weights directly. Evidence badge: established. Chip: “Loshchilov & Hutter, 2019”.

There's a subtle fix that nearly every language model now uses. Models are usually regularized with weight decay, which gently pulls weights toward zero. Ilya Loshchilov and Frank Hutter showed that in Adam, mixing weight decay into the gradient lets the adaptive scaling distort it. Their AdamW applies the decay separately, directly to the weights. It's a small change that improved generalization, and it became the default optimizer for training transformers.

[VISUAL] Three learning-rate curves over training steps. “Warmup”: a ramp from zero. “Cosine”: after warmup, a smooth half-wave down to near zero. “Warmup-stable-decay”: a ramp, a long flat plateau, then a short steep drop. Chip: “Hu et al., 2024 (WSD)”.

Just as important is the learning-rate schedule: how big the steps are over time. Almost every run starts with a *warmup*, growing the learning rate from near zero over the first few thousand steps, because large steps on an untrained model can blow it up. After that, the classic choice is *cosine* decay: a smooth curve down to a small value by the end of training. [beat] A newer alternative, warmup-stable-decay, keeps the learning rate constant for most of training and decays it sharply only at the end. Its advantage is flexibility: you can branch off and decay at any point to get a finished checkpoint, and keep training the main run, without deciding the total length in advance.

[VISUAL] A small model and a large model, each with a curve of loss against learning rate. In the standard setup, the best learning rate shifts left as the model grows; with μP, the two curves' minima line up. Evidence badge: strong evidence. Chip: “Yang et al., 2022 (μP)”.

Here's a costly problem: the best learning rate depends on the model's size. In a standard setup, it tends to shrink as models get wider, so settings tuned on a small model don't transfer. Greg Yang, Edward Hu and colleagues derived a different way of scaling initializations and learning rates with width, the maximal update parametrization, or mu-P, under which the best settings stay roughly stable as width grows. Tune on a small model, then transfer to a large one: that saves enormous amounts of compute.

[VISUAL] Numbers as colored bit-strips: “fp32” long, “bf16” short with a wide exponent. A master copy of weights in fp32 sits beside fast bf16 computations. Then a loss curve with a spike; three remedies appear as small tags: “clip gradients”, “normalize queries and keys”, “penalize large logits”. Chip: “Micikevicius et al., 2018; Wortsman et al., 2024”.

Two more ingredients keep big runs fast and stable. *Mixed precision* does most arithmetic in sixteen-bit numbers, which are faster and smaller, while keeping a thirty-two-bit master copy of the weights for accurate updates. The bfloat16 format has the same range as thirty-two-bit floats, which avoids many overflow problems. [beat] And loss spikes have known causes. Mitchell Wortsman and colleagues reproduced the instabilities of large runs in small models and traced some to attention scores and output scores growing too large. Normalizing queries and keys, and adding a small penalty on large output scores, helped. Gradient clipping, from Episode five, remains a standard safety net.

[VISUAL] One model split across many GPUs in three ways. “Data parallel”: identical copies, each on a different slice of the batch. “Tensor parallel”: one weight matrix sliced across GPUs. “Pipeline parallel”: layers 1–24 on one group, 25–48 on the next. A fourth panel, “ZeRO”, shards optimizer states, gradients and weights across the data-parallel copies. Chip: “Shoeybi et al., 2019; Rajbhandari et al., 2020”.

Finally, a model with billions of parameters doesn't fit on one GPU, so the work is split. *Data parallelism* gives each GPU a copy of the model and a different slice of the batch, then averages their gradients. ZeRO, from Samyam Rajbhandari and colleagues, removes the duplicated copies by sharding the optimizer states, gradients and weights across GPUs, an idea now built into PyTorch as fully sharded data parallelism. *Tensor parallelism*, popularized by Megatron-LM, splits individual weight matrices across GPUs, and *pipeline parallelism* puts different layers on different GPUs. Frontier runs combine all of them.

[VISUAL] A new optimizer card labeled “Muon: orthogonalized momentum” next to AdamW, with a balance scale tilting slightly toward Muon. Evidence badge: debated. Chip: “Liu et al., 2025”.

Optimizers are still evolving. Muon, for example, orthogonalizes each weight matrix's momentum before updating it. Jingyuan Liu and colleagues scaled it to large language models and report clearly better compute efficiency than AdamW. Independent comparisons are still accumulating, so whether Muon, or another newcomer, will replace AdamW as the default is an open question. [pause]

[VISUAL] “On-screen: A small model's learning rate won't transfer.” A learning-rate dial copied from a small model to a large one; the large model's loss curve explodes.

A common mistake is to copy hyperparameters from a small experiment straight to a much larger model, especially the learning rate, and then blame the data or the architecture when training diverges. Retune, use a parametrization like mu-P that transfers, or scale the learning rate down deliberately. [pause]

[VISUAL] The Notebook, first panel. Two weights sit on a bowl-shaped loss; their gradients differ in size, but each AdamW step moves both by about the same amount.

```python
import torch
w = torch.tensor([1.0, -2.0], requires_grad=True)
opt = torch.optim.AdamW([w], lr=0.1, weight_decay=0.1)
for step in range(3):
    loss = (w ** 2).sum()
    opt.zero_grad(); loss.backward(); opt.step()
    print(step, w.detach().numpy().round(3))
```

Let's watch AdamW on a tiny problem: two weights, one and minus two, and a bowl-shaped loss, so their gradients are two and minus four. The second gradient is twice as big. After the first step, which weight moves further? [pause]

Neither: both move by about the learning rate, a tenth, in opposite directions, plus a tiny pull toward zero from weight decay. Adam's per-parameter scaling normalizes the step size. That's why it copes with gradients that differ wildly in scale across a large model.

[VISUAL] The Notebook, second panel. Two learning-rate schedules are sampled at five training steps and printed side by side; the curves from earlier highlight the sampled points.

```python
import math
def cosine(t, T=1000, warm=100, lr=3e-4):
    if t < warm: return lr * t / warm
    return lr * 0.5 * (1 + math.cos(math.pi * (t - warm) / (T - warm)))
def wsd(t, T=1000, warm=100, decay=100, lr=3e-4):
    if t < warm: return lr * t / warm
    return lr if t < T - decay else lr * (T - t) / decay
for t in [50, 300, 600, 900, 990]:
    print(t, f"{cosine(t):.1e}", f"{wsd(t):.1e}")
```

Now the two schedules, for a thousand-step run with a hundred steps of warmup. Cosine decays smoothly; warmup-stable-decay holds its peak until the last hundred steps, then drops linearly. At step six hundred, which schedule has the larger learning rate? [pause]

Warmup-stable-decay, still at its peak of three times ten to the minus four, while cosine has already fallen by more than half. Then, in its final hundred steps, it drops quickly. That late, short decay is where much of its loss improvement shows up.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. AdamW gives every parameter its own step size and applies weight decay correctly, and warmup followed by cosine or warmup-stable-decay schedules keeps training on track. Mu-P lets hyperparameters tuned on small models transfer to large ones, while mixed precision, normalization tricks and gradient clipping fight instability. And parallelism, data, tensor, pipeline and sharded, makes models that don't fit on one GPU trainable at all.


[VISUAL] End screen.

**Sources**

- Kingma, D. P. & Ba, J. (2015). Adam: A Method for Stochastic Optimization. *ICLR 2015*. [arXiv:1412.6980](https://arxiv.org/abs/1412.6980)
- Loshchilov, I. & Hutter, F. (2019). Decoupled Weight Decay Regularization (AdamW). *ICLR 2019*. [arXiv:1711.05101](https://arxiv.org/abs/1711.05101)
- Hu, S. et al. (2024). MiniCPM: Unveiling the Potential of Small Language Models with Scalable Training Strategies (warmup-stable-decay). Preprint. [arXiv:2404.06395](https://arxiv.org/abs/2404.06395)
- Yang, G. et al. (2022). Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer (μP). Preprint. [arXiv:2203.03466](https://arxiv.org/abs/2203.03466)
- Micikevicius, P. et al. (2018). Mixed Precision Training. *ICLR 2018*. [arXiv:1710.03740](https://arxiv.org/abs/1710.03740)
- Wortsman, M. et al. (2024). Small-scale Proxies for Large-scale Transformer Training Instabilities. *ICLR 2024*. [arXiv:2309.14322](https://arxiv.org/abs/2309.14322)
- Rajbhandari, S. et al. (2020). ZeRO: Memory Optimizations Toward Training Trillion Parameter Models. *SC20*. [arXiv:1910.02054](https://arxiv.org/abs/1910.02054)
- Shoeybi, M. et al. (2019). Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism. Preprint. [arXiv:1909.08053](https://arxiv.org/abs/1909.08053)
- Liu, J. et al. (2025). Muon is Scalable for LLM Training. Preprint. [arXiv:2502.16982](https://arxiv.org/abs/2502.16982)

**Practice:** retrain Episode 5's character LSTM three times, with a cosine schedule, a warmup-stable-decay schedule and a constant learning rate, all for the same number of steps; plot the three loss curves and explain where they differ.

**Short:** "Why AI training runs sometimes explode."

**Check yourself:**
1. Q: What does AdamW change compared with Adam plus L2 regularization? — A: It applies weight decay directly to the weights, separately from the adaptive gradient update, so the adaptive scaling doesn't distort the decay.
2. Q: What is the practical advantage of a warmup-stable-decay schedule? — A: The learning rate stays constant for most of training, so you can decay at any point to get a finished checkpoint without fixing the total length in advance.
3. Q: What does ZeRO shard across GPUs? — A: Optimizer states, gradients and parameters, removing the duplicate copies kept by plain data parallelism.

---

#### Episode 9 · Pretraining Data: Web Crawls, Filtering and Deduplication

`Target 7–8 min · Module 3`

**By the end, viewers can:** describe the pipeline from a web crawl to training tokens, explain heuristic and model-based quality filtering, explain why and how near-duplicates are removed, summarize what data-constrained scaling says about repeating data, and discuss consent and synthetic data as open problems.

**Script**

[VISUAL] A torrent of raw web pages pours in: cookie banners, navigation menus, keyword spam, duplicated boilerplate, and, here and there, a clean article. A funnel narrows the torrent; at the bottom, a thin, clear stream labeled “training tokens”.

The web is enormous, and most of it is not good training text. Navigation menus, cookie banners, spam, the same template copied a million times. [beat] Today's open datasets start from petabytes of crawled pages and keep only a fraction. What you keep, and what you throw away, shapes the model as much as its architecture does. [pause]

[VISUAL] Title sting: “Episode 9”.

Last episode we trained models stably. Today: what we train them *on*. The data pipeline, step by step, and the open questions about where data comes from.

[VISUAL] The funnel expands into labeled stages: “crawl snapshots” → “extract text” → “keep the target language” → “heuristic filters” → “quality classifier” → “deduplicate” → “remove benchmark leaks”. Beside it, a card: “96 snapshots → 15 trillion tokens”. Evidence badge: established. Chip: “Penedo et al., 2024 (FineWeb)”.

Most open datasets start from Common Crawl, a public archive of the web collected every few months since two thousand seven. The FineWeb project, from Guilherme Penedo and colleagues at Hugging Face, documented a full pipeline over ninety-six crawl snapshots, ending with about fifteen trillion tokens. [beat] First, extract the main text from raw HTML, dropping menus and boilerplate. Keep documents in the target language. Then apply heuristic filters: rules about length, repetition and odd characters. Then deduplicate. And crucially, they tested every step by training small models on the result and checking benchmark scores, instead of trusting intuition.

[VISUAL] A row of rule cards from the Gopher paper: “50–100,000 words”, “mean word length 3–10”, “few symbols like # or …”, “80% of words contain letters”. Documents pass or bounce off. Chip: “Rae et al., 2021”.

Heuristic filters are simple rules that catch obvious junk. DeepMind's Gopher project published a well-known set: documents should have between fifty and a hundred thousand words, an average word length between three and ten characters, few symbols like hash marks or ellipses, and most words containing at least one letter. Rules like these remove keyword lists, tables of numbers and broken pages cheaply.

[VISUAL] A small classifier icon labeled “educational?” scores documents from 0 to 5; only high scorers flow on. Two bar charts show benchmark gains for “FineWeb-Edu” and “DCLM-Baseline” over unfiltered data. Evidence badge: strong evidence. Chip: “Penedo et al., 2024; Li et al., 2024 (DCLM)”.

Rules can't judge quality, so the most effective recent step is *model-based* filtering. For FineWeb-Edu, a large model rated a sample of pages for educational value, and those ratings trained a small, fast classifier that scored every page. Keeping only high-scoring pages gave models that did markedly better on knowledge and reasoning benchmarks. [beat] DataComp-LM, from Jeffrey Li and colleagues, turned data curation into a controlled competition: a fixed model and training recipe, with only the data allowed to vary. A simple quality classifier was among the most effective tools, and their filtered baseline trained a seven-billion-parameter model that reached about sixty-four percent on the MMLU benchmark with two point six trillion tokens. Two independent efforts, one conclusion: a learned notion of quality beats raw volume.

[VISUAL] Two near-identical pages, differing only in a header and footer, collide; their overlapping word sequences light up; one is removed. A meter labeled “memorized text emitted” drops sharply. Chip: “Lee et al., 2022”.

Then deduplication. The web is full of near-copies: syndicated news, templates, mirrored sites. Katherine Lee and colleagues found that common datasets contained many near-duplicate documents and long repeated passages, and that removing them made training more efficient and cut how often models emitted memorized training text by about ten times. Exact duplicates are easy to find with hashes; near-duplicates are found with MinHash, which compares fingerprints of overlapping word sequences, as we'll do in code.

[VISUAL] A data meter that runs low, then loops back to the start of the same data: “epoch 1, 2, 3, 4”; a value curve stays nearly flat through four repeats, then bends down. Chip: “Muennighoff et al., 2023”.

What if you run out of unique data? Niklas Muennighoff and colleagues studied training on repeated data. Repeating the same data for up to about four epochs was almost as good as having fresh data; beyond that, each extra repeat was worth less and less. That matters, because high-quality text is finite.

[VISUAL] A grid of website icons; over a year, many of the most important ones raise a “no AI crawlers” sign. Then a loop of a model training on its own outputs; with each generation, the tails of a distribution curve shrink. Evidence badge: debated. Chip: “Longpre et al., 2024; Shumailov et al., 2024”.

And the sources themselves are changing. Shayne Longpre and colleagues audited the websites behind popular datasets and found that within about a year, a substantial share of the most important sources had restricted AI crawlers through their robots files or terms of service. Consent and licensing for training data are now active legal and ethical questions. [beat] Synthetic data, text written by models, is one response. But Ilia Shumailov and colleagues showed that training models recursively on their own outputs, generation after generation, makes them lose the rare tails of the original distribution, which they called model collapse. Mixing in real data mitigates it. How far synthetic data can substitute for human text is still debated.

[VISUAL] “On-screen: More data isn't always better data.” Two stacks of tokens: a tall, cloudy one and a shorter, clear one; the model trained on the clear one scores higher.

A common mistake is to treat data as a quantity to maximize. Within a fixed compute budget, cleaner, deduplicated, well-filtered data often beats more data. And every pipeline needs one more step we'll return to in Episode twenty-one: removing copies of evaluation benchmarks, so test scores mean something. [pause]

[VISUAL] The Notebook, first panel. Five sample documents (“article”, “article copy”, “recipe”, “keyword spam”, “menu”) pass through the Gopher rules; each gets ✓ or ✗.

```python
def gopher_ok(text):
    words = text.split()
    if not 50 <= len(words) <= 100_000: return False
    mean_len = sum(map(len, words)) / len(words)
    if not 3 <= mean_len <= 10: return False
    if text.count("#") / len(words) > 0.1: return False
    alpha = sum(any(c.isalpha() for c in w) for w in words) / len(words)
    return alpha >= 0.8
print([gopher_ok(d) for d in web_samples])
```

Let's implement a few of Gopher's rules: length, average word length, too many hash symbols, and the share of words containing letters. We run them on five sample pages from the notebook: a news article, a copy of it with a different header, a recipe, a page of keyword spam, and a navigation menu. Which pages pass? [pause]

The article, its copy and the recipe should pass. The navigation menu is too short, and the keyword spam fails on its hash tags or symbols. Notice that the copy passes: quality rules can't catch duplicates. That needs a different tool.

[VISUAL] The Notebook, second panel. Each page becomes a set of five-word shingles, then 64 fingerprint numbers; the article and its copy share most fingerprints, the recipe shares almost none.

```python
import hashlib
def shingles(t, n=5):
    w = t.lower().split()
    return {" ".join(w[i:i + n]) for i in range(len(w) - n + 1)}
def minhash(t, k=64):
    return [min(int(hashlib.md5(f"{i}{x}".encode()).hexdigest(), 16)
                for x in shingles(t)) for i in range(k)]
def similarity(a, b): return sum(x == y for x, y in zip(a, b)) / len(a)
a, b, c = (minhash(x) for x in web_samples[:3])
print(round(similarity(a, b), 2), round(similarity(a, c), 2))
```

Now near-duplicate detection with MinHash. Each page becomes a set of overlapping five-word sequences, called shingles. For each of sixty-four different hash functions, we keep the smallest hash value over all the shingles. The share of matching minimums estimates how much two pages overlap. How similar will the article and its copy be, compared with the recipe? [pause]

The article and its copy match on most of their sixty-four fingerprints, well above any sensible threshold; the recipe matches on almost none. At web scale, these fingerprints are grouped with a technique called locality-sensitive hashing, so you never compare every pair of pages.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Pretraining data flows from web crawls through text extraction, language filtering, heuristic rules and deduplication, with each step tested by training small models. Model-based quality classifiers, as in FineWeb-Edu and DCLM, beat raw volume, and deduplication improves efficiency and reduces memorization. And repeating data is fine up to a few epochs, while consent, licensing and synthetic data remain open problems.


[VISUAL] End screen.

**Sources**

- Penedo, G. et al. (2024). The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale. *NeurIPS 2024 Datasets and Benchmarks*. [arXiv:2406.17557](https://arxiv.org/abs/2406.17557)
- Li, J. et al. (2024). DataComp-LM: In Search of the Next Generation of Training Sets for Language Models. *NeurIPS 2024 Datasets and Benchmarks*. [arXiv:2406.11794](https://arxiv.org/abs/2406.11794)
- Rae, J. W. et al. (2021). Scaling Language Models: Methods, Analysis & Insights from Training Gopher (quality filters in the appendix). Preprint. [arXiv:2112.11446](https://arxiv.org/abs/2112.11446)
- Lee, K. et al. (2022). Deduplicating Training Data Makes Language Models Better. *ACL 2022*. [arXiv:2107.06499](https://arxiv.org/abs/2107.06499)
- Broder, A. Z. (1997). On the Resemblance and Containment of Documents (MinHash). *Compression and Complexity of Sequences 1997*. [doi.org/10.1109/SEQUEN.1997.666900](https://doi.org/10.1109/SEQUEN.1997.666900)
- Muennighoff, N. et al. (2023). Scaling Data-Constrained Language Models. *NeurIPS 2023*. [arXiv:2305.16264](https://arxiv.org/abs/2305.16264)
- Longpre, S. et al. (2024). Consent in Crisis: The Rapid Decline of the AI Data Commons. *NeurIPS 2024 Datasets and Benchmarks*. [arXiv:2407.14933](https://arxiv.org/abs/2407.14933)
- Shumailov, I. et al. (2024). AI Models Collapse When Trained on Recursively Generated Data. *Nature* 631. [doi.org/10.1038/s41586-024-07566-y](https://doi.org/10.1038/s41586-024-07566-y)

**Practice:** download one small slice of a public web dataset, apply the Gopher rules and MinHash deduplication, and report what fraction of documents each step removes; read twenty removed documents and judge whether the filter was right.

**Short:** "What AI companies throw away from the internet."

**Check yourself:**
1. Q: What did FineWeb-Edu and DCLM show about data quality? — A: Filtering web data with a learned quality classifier gave markedly better downstream results than simply using more unfiltered data.
2. Q: Why deduplicate pretraining data? — A: Near-duplicates waste compute and increase memorization; deduplication made training more efficient and cut emitted memorized text about tenfold.
3. Q: How many times can data be repeated before its value drops sharply? — A: About four epochs were almost as good as fresh data; beyond that, returns diminish quickly.

---

#### Episode 10 · Scaling Laws: Kaplan, Chinchilla and Beyond

`Target 8–9 min · Module 3`

**By the end, viewers can:** state the power-law relation between loss and model size, data and compute, use C ≈ 6ND, explain the Chinchilla compute-optimal result and its rule of thumb, describe the replication debate, and explain why inference costs and limited data push practice beyond Chinchilla.

**Script**

[VISUAL] Two models stand on a scale of equal compute. Left: “Gopher, 280B parameters, 300B tokens”. Right: “Chinchilla, 70B parameters, 1.4T tokens”. The right side scores higher on a benchmark board. Chip: “Hoffmann et al., 2022”.

In twenty twenty-two, DeepMind trained a seventy-billion-parameter model that beat their own two-hundred-eighty-billion-parameter model, on the same compute budget. The smaller model simply saw far more data. [beat] The bigger model had been undertrained, and so had most large models of the time. How do you know the right balance before spending millions? [pause]

[VISUAL] Title sting: “Episode 10”.

We've covered optimization and data. Today, the empirical laws that connect model size, data and compute, and that turned training large models from guesswork into planning.

[VISUAL] The Scaling Plot: log-log axes, “compute” horizontally, “loss” vertically. Dozens of training-run curves descend; their lower envelope forms a straight line. Labels: “straight on log-log = power law”. Evidence badge: strong evidence. Chip: “Kaplan et al., 2020”.

In twenty twenty, Jared Kaplan and colleagues at OpenAI trained many language models of different sizes on different amounts of data, and plotted the final loss. On log-log axes, the points fell on straight lines. That means power laws: each time you multiply model size, data or compute by a constant factor, the loss falls by a predictable fraction, over many orders of magnitude. [beat] They also found that details like the ratio of depth to width mattered surprisingly little, and that larger models were more sample-efficient: they reached a given loss with fewer tokens. Their advice was to grow the model faster than the data.

[VISUAL] The compute formula assembles: “C ≈ 6 × N × D”, with “N” glowing on a model icon and “D” on a token stream. Small annotations: “2 for the forward pass, 4 for the backward pass, per parameter per token”.

To plan with these laws, you need one formula. Training compute is about six times the number of parameters times the number of training tokens, in floating-point operations: roughly two operations per parameter per token for the forward pass and four for the backward pass. For a fixed compute budget, a bigger model means fewer tokens, and the question is how to split the budget.

[VISUAL] An IsoFLOP chart: several U-shaped curves of loss against model size, one per compute budget; the minimum of each U is marked, and the minima line up along a straight line on a log scale. A rule-of-thumb chip: “≈ 20 tokens per parameter”. Chip: “Hoffmann et al., 2022 (Chinchilla)”.

Jordan Hoffmann and colleagues at DeepMind revisited the question with three different methods. One method fixed the compute and varied the model size: for each budget, loss traced a U-shaped curve, and the bottom of the U marked the best model size. All three methods pointed the same way: model size and training tokens should grow in roughly equal proportion. That gave a famous rule of thumb, about twenty training tokens per parameter. [beat] They tested it by training Chinchilla, seventy billion parameters on one point four trillion tokens, with the same compute as their two-hundred-eighty-billion-parameter Gopher. Chinchilla won across a wide range of benchmarks, and was cheaper to use, being four times smaller.

[VISUAL] Two analysis notebooks side by side, “Kaplan 2020” and “Chinchilla 2022”, with arrows to a reconciliation card listing “learning-rate schedule”, “counting parameters”, “warmup”, “optimizer tuning”. A second card: “replication found an error in one fit”. Chip: “Porian et al., 2024; Besiroglu et al., 2024”.

Why did the two studies disagree? Later work traced it to methodology. Tomer Porian and colleagues reproduced both results and showed the gap came from details like how the last layer's compute and parameters were counted, the length of warmup, and whether optimizer settings were tuned for each scale. And Tamay Besiroglu and colleagues attempted to replicate Chinchilla's third method from the published data, found that the reported fit was inconsistent with the other two methods, and that a corrected fit agreed with roughly twenty tokens per parameter. [beat] That's how a scientific result should be treated: checked, debated, and refined, not quoted forever.

[VISUAL] A small model icon trained on a huge token stream (“8B params, 15T tokens”), next to a lifetime cost meter where “inference” dwarfs “training”. Chip: “Sardana et al., 2024; Grattafiori et al., 2024”.

But Chinchilla optimizes only *training* compute. A model is trained once and then used billions of times, and a smaller model is cheaper every time it answers. Nikhil Sardana and colleagues added inference costs to the scaling laws and found that, for models that will be heavily used, it pays to train a smaller model on far more tokens than Chinchilla's rule suggests. Practice moved that way: Meta's Llama 3 models, for instance, were trained on about fifteen trillion tokens, which for the eight-billion-parameter version is close to two thousand tokens per parameter. [beat] Meanwhile, data limits from last episode push the other way: when unique high-quality data runs out, repeating it helps only up to a point.

[VISUAL] Two charts: on the left, loss decreases smoothly with compute; on the right, accuracy on a specific task stays flat, then jumps. A question mark connects them. Evidence badge: debated.

What do scaling laws *not* tell you? They predict loss on a data distribution, under one training recipe, within the range tested. Predicting specific abilities is much harder: some benchmark scores rise smoothly, others seem to jump, which is the debate of Episode twelve. And whether simply scaling up will keep paying off is genuinely contested; one new axis, spending more compute when the model *answers*, is the subject of Episode nineteen. [pause]

[VISUAL] “On-screen: Scaling laws describe loss, not destiny.” A straight log-log line extends far past the data points into a dashed, uncertain zone.

A common mistake is to treat scaling laws like laws of physics for capabilities. They're empirical fits: excellent for planning a training run near the tested range, unreliable for predicting what a model a hundred times larger will be able to do. [pause]

[VISUAL] The Notebook, first panel. A compute budget slider; for each value, a model icon and a token stream resize to the compute-optimal split.

```python
def chinchilla(C, tokens_per_param=20):
    N = (C / (6 * tokens_per_param)) ** 0.5   # from C = 6 N D, D = 20 N
    return N, tokens_per_param * N
for C in [1e21, 1e23, 5.76e23]:
    N, D = chinchilla(C)
    print(f"C={C:.2e}: N={N/1e9:.1f}B params, D={D/1e12:.2f}T tokens")
```

Let's use the rule of thumb. Combining "compute equals six N D" with "D equals twenty N" gives the compute-optimal model size: the square root of the compute divided by a hundred and twenty. We try three budgets, the last one being Chinchilla's own, about five point eight times ten to the twenty-three operations. What model size and data does the rule give for Chinchilla's budget? [pause]

About sixty-nine billion parameters and one point four trillion tokens: Chinchilla, almost exactly. The rule of thumb reproduces the design.

[VISUAL] The Notebook, second panel. Two loss values for Gopher and Chinchilla appear; then three points on a flat, shallow curve of loss against tokens per parameter at a fixed budget.

```python
def loss(N, D, E=1.69, A=406.4, B=410.7, a=0.34, b=0.28):
    return E + A / N ** a + B / D ** b       # Hoffmann et al. fit
print("Gopher     280B, 0.3T:", round(loss(280e9, 0.3e12), 3))
print("Chinchilla  70B, 1.4T:", round(loss(70e9, 1.4e12), 3))
for tpp in [5, 20, 80]:                      # tokens per parameter
    N = (5.76e23 / (6 * tpp)) ** 0.5
    print(tpp, "tokens/param ->", round(loss(N, tpp * N), 3))
```

Now the parametric law that Chinchilla's third method fitted: an irreducible loss, plus a term that shrinks with model size, plus a term that shrinks with data. We plug in Gopher and Chinchilla, then try three splits of the same budget. Which has the lower predicted loss, Gopher or Chinchilla? [pause]

Chinchilla, clearly. But look at the three splits: the differences are in the third decimal place. The optimum is very flat, so a factor of four either way costs little. And this particular fit even nudges the minimum above twenty tokens per parameter: exactly the inconsistency that the twenty twenty-four replication traced to an error in the fit. Real science, visible in seven lines.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Language-model loss falls as a power law in parameters, data and compute, and training compute is about six times parameters times tokens. Chinchilla showed that parameters and data should grow together, about twenty tokens per parameter, and later replications refined, rather than overturned, that result. And practice now trains smaller models far longer to cut inference costs, while scaling laws predict loss much better than they predict specific abilities.


[VISUAL] End screen.

**Sources**

- Kaplan, J. et al. (2020). Scaling Laws for Neural Language Models. Preprint. [arXiv:2001.08361](https://arxiv.org/abs/2001.08361)
- Hoffmann, J. et al. (2022). Training Compute-Optimal Large Language Models (Chinchilla). *NeurIPS 2022*. [arXiv:2203.15556](https://arxiv.org/abs/2203.15556)
- Porian, T. et al. (2024). Resolving Discrepancies in Compute-Optimal Scaling of Language Models. *NeurIPS 2024*. [arXiv:2406.19146](https://arxiv.org/abs/2406.19146)
- Besiroglu, T. et al. (2024). Chinchilla Scaling: A Replication Attempt. Preprint. [arXiv:2404.10102](https://arxiv.org/abs/2404.10102)
- Sardana, N. et al. (2024). Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws. *ICML 2024*. [arXiv:2401.00448](https://arxiv.org/abs/2401.00448)
- Grattafiori, A. et al. (2024). The Llama 3 Herd of Models. Preprint. [arXiv:2407.21783](https://arxiv.org/abs/2407.21783)
- Muennighoff, N. et al. (2023). Scaling Data-Constrained Language Models. *NeurIPS 2023*. [arXiv:2305.16264](https://arxiv.org/abs/2305.16264)

**Practice:** train four tiny character models of different widths on Shakespeare for the same number of steps, record their final losses, fit a straight line on log-log axes, and extrapolate the loss of a model twice as wide; then train it and check the prediction.

**Short:** "The smaller model that beat a giant."

**Check yourself:**
1. Q: What is the approximate training compute of a model with N parameters trained on D tokens? — A: About 6·N·D floating-point operations.
2. Q: What did the Chinchilla study conclude? — A: Model size and training tokens should scale in roughly equal proportion, about 20 tokens per parameter for compute-optimal training.
3. Q: Why do many deployed models train far beyond 20 tokens per parameter? — A: Inference costs: a smaller model trained longer is cheaper every time it is used, which outweighs the extra training compute for heavily used models.

---

### Module 4 · What scale brings

---

#### Episode 11 · In-Context Learning

`Target 7–8 min · Module 4`

**By the end, viewers can:** define zero-shot and few-shot in-context learning, explain what demonstrations actually contribute and why prompts are sensitive to format and order, describe induction heads, the Bayesian view and the "implicit gradient descent" results, and explain why the mechanism in large models is still debated.

**Script**

[VISUAL] A prompt types in: “sea otter → loutre de mer / cheese → fromage / peppermint →”. A frozen model with a padlock labeled “no weight updates” completes “menthe poivrée”. Chip: “inspired by Brown et al., 2020”.

Show a language model two English words with their French translations, then a third English word, and it continues with the French. Nobody trained it on this task. Its weights didn't change at all. [beat] It learned the task from the prompt itself, in the moment. That ability surprised even the people who built it. [pause]

[VISUAL] Title sting: “Episode 11”.

Module four asks what scale buys. We start with the ability that made GPT-3 famous: in-context learning.

[VISUAL] Three prompt cards: “zero-shot: instruction only”, “one-shot: one example”, “few-shot: several examples”. Beside them, accuracy curves rise with model size, the few-shot curve rising fastest. Evidence badge: strong evidence. Chip: “Brown et al., 2020”.

In twenty twenty, the GPT-3 paper tested a hundred-seventy-five-billion-parameter model in three ways. Zero-shot: just an instruction. One-shot: one example. Few-shot: a handful of examples, all in the prompt. On many tasks, few-shot performance came close to systems fine-tuned specifically for them, and the gap between few-shot and zero-shot *grew* with model size. [beat] The key point: the weights are frozen. Whatever "learning" happens lives entirely in the activations, as the model reads the examples. We call it in-context learning. It also meant one model could switch between tasks just by changing its prompt, which is how most people use language models today.

[VISUAL] A sentiment prompt with correct labels and a second copy with the labels randomized. Two accuracy bars of nearly equal height. Then a third copy with labels flipped; a small model's bar barely moves, a large model's bar flips downward. Chip: “Min et al., 2022; Wei et al., 2023”.

What do the examples actually teach? Sewon Min and colleagues ran a revealing test: replace the correct labels in the demonstrations with random ones. On many classification tasks, accuracy barely dropped. The demonstrations mainly conveyed the *format*, the space of labels, and the kind of inputs, rather than the input-to-label mapping. [beat] But scale changes the story. Jerry Wei and colleagues flipped the labels consistently, calling positive reviews negative. Small models ignored the flip and kept answering by their prior knowledge. Large models followed the flipped labels, overriding what they knew. Larger models do in-context learning differently.

[VISUAL] The same four examples shuffled into different orders; an accuracy gauge swings widely with each order. A second panel: a bias toward the most recent label and the most frequent label. Chip: “Zhao et al., 2021; Lu et al., 2022”.

In-context learning is also fragile. Tony Zhao and colleagues found that models are biased toward labels that appear often in the prompt, toward the most recent label, and toward common tokens, and proposed calibrating the outputs to correct this. Yao Lu and colleagues showed that just changing the *order* of the same examples could swing accuracy from near state-of-the-art to near chance on some tasks. Same information, different order, very different result. Instruction tuning, which we'll meet in Episode eighteen, reduces some of this fragility, but doesn't remove it.

[VISUAL] An attention diagram over a repeated sequence: “… Harry Potter … Harry” → the model predicts “Potter”. One head points from the second “Harry” back to the token after the first “Harry”, and a copy arrow fires. A training curve shows a small bump where this head forms. Chip: “Olsson et al., 2022”.

How does it work? There are three complementary accounts. The first is mechanistic. Catherine Olsson and colleagues at Anthropic identified *induction heads*: attention circuits that find an earlier occurrence of the current token and copy what came after it. If "Harry Potter" appeared before, then on seeing "Harry" again, predict "Potter". These heads form suddenly during training, in a phase change that coincides with a jump in the model's in-context learning ability, visible as a bump in the loss curve. Copying patterns from context is a basic form of learning from the prompt.

[VISUAL] Left: documents generated from hidden “concepts”; the model infers the concept from the prompt's examples, shown as a posterior distribution sharpening. Right: a transformer reading (x, y) pairs from a linear function and predicting the next y as well as least squares, with a gradient-descent arrow overlaid. Evidence badge: debated. Chip: “Xie et al., 2022; Garg et al., 2022; von Oswald et al., 2023”.

The second account is statistical. Sang Michael Xie and colleagues modeled pretraining text as generated from hidden concepts, such as a topic or a format. A model trained to predict such text implicitly learns to infer the concept from the context, so a few examples let it lock onto the task: in-context learning as implicit Bayesian inference. [beat] The third comes from toy experiments. Shivam Garg and colleagues trained transformers to read input-output pairs from random linear functions, and they learned to predict new outputs about as well as least squares. Johannes von Oswald and colleagues showed that a transformer can implement steps of gradient descent in its forward pass. Each account explains something. Which, if any, describes what happens inside today's large models is still debated.

[VISUAL] “On-screen: Examples don't update the weights.” A prompt with examples flows into a frozen model; nothing in the weights changes, only activations light up.

A common mistake is to treat few-shot examples as if they were training data that permanently teaches the model. They don't change the model, they're sensitive to format and order, and they can teach the wrong thing. Test prompts the way you'd test any other component: on many inputs, with the order varied. [pause]

[VISUAL] The Notebook, first panel. A zero-shot prompt and a three-example prompt with arbitrary labels, “foo” and “bar”, enter Qwen3; two completions appear.

```python
prompt0 = "boring plot ->"
prompt3 = ("great movie -> foo\nterrible film -> bar\n"
           "loved it -> foo\nboring plot ->")
for p in [prompt0, prompt3]:
    ids = qtok(p, return_tensors="pt").input_ids
    out = qwen.generate(ids, max_new_tokens=3, do_sample=False)
    print(repr(qtok.decode(out[0, ids.shape[1]:])))
```

Let's test in-context learning on a small modern model, Qwen3 with six hundred million parameters. The task uses made-up labels: "foo" for positive reviews and "bar" for negative ones, so the model can't know them in advance. First, zero-shot: just "boring plot". Then the same query after three examples. Will the few-shot prompt produce "bar"? [pause]

It should. Zero-shot, the model has no idea what's expected and continues with something unrelated. With three examples, it infers both the format and the mapping, and answers "bar". That's learning from context, with no change to a single weight. And it also had to copy the format, an arrow followed by a label, which is exactly what induction-style copying is good at.

[VISUAL] The Notebook, second panel. The same three examples with real labels, first correct, then flipped; two completions appear, labeled “gold” and “flipped”.

```python
demos = [("great movie", 1), ("terrible film", 0), ("loved it", 1)]
def prompt(flip):
    lab = lambda y: ["negative", "positive"][y ^ flip]
    body = "".join(f"{x} -> {lab(y)}\n" for x, y in demos)
    return body + "boring plot ->"
for flip in [0, 1]:
    ids = qtok(prompt(flip), return_tensors="pt").input_ids
    out = qwen.generate(ids, max_new_tokens=2, do_sample=False)
    ans = qtok.decode(out[0, ids.shape[1]:])
    print(["gold", "flipped"][flip], ans)
```

Now the flipped-label test. With correct labels, positive reviews say "positive". With flipped labels, every example is labeled the opposite way. Does a small model follow the flipped mapping, or its prior knowledge? [pause]

A small model usually sticks with its prior and answers "negative" for "boring plot" either way, just as Wei and colleagues found for smaller models. Larger models are more willing to follow the flipped labels. Run the practice task with a bigger model and see where your models switch.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Large language models can learn tasks from examples in the prompt, with frozen weights, and this ability grows with scale. Demonstrations mostly convey format and label space for smaller models, larger models can override their priors, and results are sensitive to order and wording. And induction heads, implicit Bayesian inference and gradient-descent-like computation each explain part of it, while the full mechanism in large models remains open.


[VISUAL] End screen.

**Sources**

- Brown, T. et al. (2020). Language Models are Few-Shot Learners (GPT-3). *NeurIPS 2020*. [arXiv:2005.14165](https://arxiv.org/abs/2005.14165)
- Min, S. et al. (2022). Rethinking the Role of Demonstrations: What Makes In-Context Learning Work? *EMNLP 2022*. [arXiv:2202.12837](https://arxiv.org/abs/2202.12837)
- Wei, J. et al. (2023). Larger Language Models Do In-Context Learning Differently. Preprint. [arXiv:2303.03846](https://arxiv.org/abs/2303.03846)
- Zhao, T. Z. et al. (2021). Calibrate Before Use: Improving Few-Shot Performance of Language Models. *ICML 2021*. [arXiv:2102.09690](https://arxiv.org/abs/2102.09690)
- Lu, Y. et al. (2022). Fantastically Ordered Prompts and Where to Find Them: Overcoming Few-Shot Prompt Order Sensitivity. *ACL 2022*. [arXiv:2104.08786](https://arxiv.org/abs/2104.08786)
- Olsson, C. et al. (2022). In-context Learning and Induction Heads. *Transformer Circuits Thread*. [arXiv:2209.11895](https://arxiv.org/abs/2209.11895)
- Xie, S. M. et al. (2022). An Explanation of In-context Learning as Implicit Bayesian Inference. *ICLR 2022*. [arXiv:2111.02080](https://arxiv.org/abs/2111.02080)
- Garg, S. et al. (2022). What Can Transformers Learn In-Context? A Case Study of Simple Function Classes. *NeurIPS 2022*. [arXiv:2208.01066](https://arxiv.org/abs/2208.01066)
- von Oswald, J. et al. (2023). Transformers Learn In-Context by Gradient Descent. *ICML 2023*. [arXiv:2212.07677](https://arxiv.org/abs/2212.07677)
- Dong, Q. et al. (2024). A Survey on In-context Learning. *EMNLP 2024*. [arXiv:2301.00234](https://arxiv.org/abs/2301.00234)

**Related:** INT 9 · Induction Heads: How Models Copy from Context

**Practice:** on a small sentiment set, measure few-shot accuracy for 10 random orderings of the same 4 demonstrations, and report the spread; then repeat with random labels and with flipped labels, using two model sizes.

**Short:** "The AI learned a task without learning anything."

**Check yourself:**
1. Q: What changes inside a model during in-context learning? — A: Only its activations; the weights are frozen, so the "learning" exists only while the prompt is in context.
2. Q: What did Min et al. find when they randomized demonstration labels? — A: Accuracy barely dropped on many tasks, suggesting demonstrations mostly convey format, label space and input distribution.
3. Q: What is an induction head? — A: An attention circuit that finds an earlier occurrence of the current token and copies the token that followed it, forming in a phase change linked to in-context learning.

---

#### Episode 12 · Emergent Abilities: Real or Mirage?

`Target 7–8 min · Module 4`

**By the end, viewers can:** define emergent abilities as described by Wei et al., explain how discontinuous metrics can create apparent jumps from smooth progress, describe the evidence on both sides of the debate, and choose metrics that make capability trends forecastable.

**Script**

[VISUAL] A chart: “accuracy on multi-digit addition” against training compute. The line hugs zero for small models, then shoots up past a certain scale. A spark icon flashes at the bend, labeled “emergence?”.

Plot a model family's accuracy on multi-digit arithmetic against its size. For small models: nothing, zero. Then, past some scale, the line shoots up. [beat] It looks like a new ability switching on. Is something qualitatively new happening inside larger models, or are we fooling ourselves with the way we measure? [pause]

[VISUAL] Title sting: “Episode 12”.

Last episode we saw in-context learning grow with scale. Today, one of the liveliest debates in the field: emergent abilities, and the claim that they are a mirage.

[VISUAL] A grid of small charts from many tasks, each flat near random and then rising at a different scale. Labels: “arithmetic”, “word unscrambling”, “transliteration”. Evidence badge: debated. Chip: “Wei et al., 2022”.

In twenty twenty-two, Jason Wei and colleagues defined an ability as *emergent* if it's absent in smaller models but present in larger ones, so that it can't be predicted by extrapolating the performance of smaller models. Looking across model families and benchmarks such as BIG-bench, they collected dozens of tasks where few-shot performance stayed near random up to some scale and then rose sharply. Their examples spanned several model families, so this wasn't a quirk of one lab's models. Some prompting techniques, like asking for step-by-step reasoning, helped only beyond a certain size too. [beat] If abilities can appear unpredictably, that matters for planning, and for safety: you might not know what a bigger model can do until you train it.

[VISUAL] A smooth curve of per-token accuracy rising with scale. Below it, “exact match on a 5-token answer = p⁵”, which stays near zero and then jumps. The two curves share one source. Chip: “Schaeffer, Miranda & Koyejo, 2023”.

In twenty twenty-three, Rylan Schaeffer, Brando Miranda and Sanmi Koyejo offered a different explanation. Suppose a model's chance of getting each *token* right improves smoothly with scale. Now score it with exact match on a five-token answer: all five must be right, so the score is that chance to the fifth power. A smooth improvement from, say, thirty percent to ninety percent per token becomes a near-zero exact-match score that suddenly leaps. [beat] The jump lives in the metric, not necessarily in the model. They also noted that limited resolution, too few model sizes and small test sets, can make a smooth trend look like a step.

[VISUAL] Two versions of the same benchmark chart: with “exact match”, a sharp jump; with “token edit distance”, a smooth, predictable curve. A pie chart: most emergent tasks used one of two all-or-nothing metrics.

They backed this up. Analyzing the BIG-bench tasks that had been called emergent, they found that the vast majority were scored with one of two all-or-nothing metrics: exact string match, or multiple-choice grade. When they re-scored model outputs with continuous metrics, such as how many characters away the answer was, or the probability given to the correct answer, many of the sharp jumps turned into smooth, predictable curves. They even produced "emergence" on purpose in vision models, just by choosing a harsh metric. The paper received an outstanding paper award at NeurIPS twenty twenty-three.

[VISUAL] A training-loss axis; abilities light up when the loss crosses certain thresholds, regardless of model size. Separately, a loss curve with a small bump labeled “induction heads form”. Evidence badge: debated. Chip: “Du et al., 2024”.

Is that the end of the story? Not quite. Some researchers argue that genuine thresholds still exist. Zhengxiao Du and colleagues found that certain abilities appear once a model's *pretraining loss* falls below a threshold, whatever its size, and that the jump persists even with continuous metrics on some tasks. And inside training, we do see sudden internal changes, like the formation of induction heads from last episode. [beat] Part of the disagreement is about words. "Emergent" can mean "unpredictable from smaller models", or "a discontinuous change in the underlying capability". The metric argument shows that many jumps are predictable, if you measure the right thing. It doesn't prove that no ability ever changes sharply.

[VISUAL] A forecaster's dashboard: several model sizes, a continuous metric, and a fitted trend line extending forward with an uncertainty band.

The practical lesson is clear, whichever side you lean toward. If you want to forecast what larger models will do, measure with continuous metrics, like the probability of the correct answer, across many model sizes, and fit trends. All-or-nothing scores hide progress until it suddenly appears. And always report which metric you used, because the same outputs can tell opposite stories. Anthropic researchers made a related point in a twenty twenty-two paper on predictability and surprise: overall loss is predictable, while specific capabilities can still surprise. [pause]

[VISUAL] “On-screen: Neither magic nor myth.” Two overconfident speech bubbles, “emergence is magic!” and “emergence is debunked!”, both get a gentle ✗.

A common mistake is to swing to either extreme: treating emergence as proof of mysterious new properties, or treating it as fully debunked. The evidence supports a narrower conclusion: many apparent jumps are measurement artifacts, some nonlinear changes may be real, and the question remains open. [pause]

[VISUAL] The Notebook, first panel. Six compute levels; for each, a smooth per-token accuracy bar and a much sharper exact-match bar appear side by side.

```python
import numpy as np
log_c = np.linspace(20, 25, 6)                 # log10 training compute
p = 1 / (1 + np.exp(-(log_c - 22.5) * 1.2))   # per-token accuracy
for c, pt in zip(log_c, p):
    print(f"1e{c:.0f}: per-token {pt:.2f}, exact match {pt ** 5:.3f}")
```

Let's reproduce the mirage argument with made-up but simple numbers. Per-token accuracy rises smoothly across six orders of magnitude of compute. Exact match on a five-token answer is that accuracy to the fifth power. At which compute level does exact match first pass ten percent? [pause]

At ten to the twenty-three. Below that, exact match looks like zero, then it climbs fast, while per-token accuracy improved steadily all along. Same model family, two very different stories. If you only had the three smallest models, you'd have predicted that this ability never appears.

[VISUAL] The Notebook, second panel. Three GPT-2 sizes answer four addition problems; for each size, a mean log-probability bar grows steadily while an exact-match counter barely moves.

```python
from transformers import AutoModelForCausalLM
qs = [f"{a}+{b}=" for a, b in [(12, 7), (23, 45), (31, 18), (40, 29)]]
answers = ["19", "68", "49", "69"]
for name in ["gpt2", "gpt2-medium", "gpt2-large"]:
    m = AutoModelForCausalLM.from_pretrained(name).eval()
    lp = [answer_logprob(m, tok, q, a) for q, a in zip(qs, answers)]
    em = [exact_match(m, tok, q, a) for q, a in zip(qs, answers)]
    print(name, round(sum(lp) / 4, 2), "| exact", sum(em), "/ 4")
```

Now real models. Three sizes of GPT-2, four small addition problems. For each, we measure two things, with helper functions from the notebook: the log-probability the model gives to the correct answer, a continuous metric, and whether its greedy answer is exactly right. Which metric will show progress across the three sizes? [pause]

The log-probability improves steadily as the models grow, while exact matches stay at zero, or maybe one out of four. Under an all-or-nothing metric, these models look identical. Under a continuous one, you can see them getting better, and you could fit a trend to forecast a bigger model.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Emergent abilities were defined as abilities absent in small models and present in large ones, unpredictable by extrapolation. Schaeffer and colleagues showed that many apparent jumps come from all-or-nothing metrics applied to smooth underlying progress, while others argue that some thresholds are real. And the practical rule is to forecast with continuous metrics across many scales, treating the deeper question as open.


[VISUAL] End screen.

**Sources**

- Wei, J. et al. (2022). Emergent Abilities of Large Language Models. *Transactions on Machine Learning Research*. [arXiv:2206.07682](https://arxiv.org/abs/2206.07682)
- Schaeffer, R., Miranda, B. & Koyejo, S. (2023). Are Emergent Abilities of Large Language Models a Mirage? *NeurIPS 2023*. [arXiv:2304.15004](https://arxiv.org/abs/2304.15004)
- Srivastava, A. et al. (2023). Beyond the Imitation Game: Quantifying and Extrapolating the Capabilities of Language Models (BIG-bench). *Transactions on Machine Learning Research*. [arXiv:2206.04615](https://arxiv.org/abs/2206.04615)
- Du, Z. et al. (2024). Understanding Emergent Abilities of Language Models from the Loss Perspective. *NeurIPS 2024*. [arXiv:2403.15796](https://arxiv.org/abs/2403.15796)
- Ganguli, D. et al. (2022). Predictability and Surprise in Large Generative Models. *FAccT 2022*. [arXiv:2202.07785](https://arxiv.org/abs/2202.07785)
- Olsson, C. et al. (2022). In-context Learning and Induction Heads. *Transformer Circuits Thread*. [arXiv:2209.11895](https://arxiv.org/abs/2209.11895)

**Practice:** for 50 two-digit addition problems, record both exact match and the log-probability of the correct answer for every GPT-2 size and for two sizes of a modern model family; plot both metrics against parameter count on a log axis and describe the shapes.

**Short:** "Did AI suddenly learn math, or did we measure it wrong?"

**Check yourself:**
1. Q: How did Wei et al. define an emergent ability? — A: An ability absent in smaller models and present in larger ones, so it can't be predicted by extrapolating smaller models' performance.
2. Q: How can a smooth improvement look like a sudden jump? — A: With an all-or-nothing metric such as exact match on a multi-token answer, the score behaves like p^k, staying near zero until per-token accuracy p gets high, then rising fast.
3. Q: What metric choice makes capability trends easier to forecast? — A: Continuous metrics, such as the probability of the correct answer or edit distance, measured across many model sizes.

---

#### Episode 13 · What Language Models Know About Language

`Target 7–8 min · Module 4`

**By the end, viewers can:** explain targeted syntactic evaluation with minimal pairs, summarize what agreement studies and BLiMP show, describe surprisal theory and how language-model surprisal relates to human reading times, distinguish formal from functional linguistic competence, and describe the impossible-languages experiments and the data-efficiency gap.

**Script**

[VISUAL] Two sentences stacked: “The keys to the cabinet are on the table.” and “The keys to the cabinet is on the table.” A probability balance weighs them; it tips toward “are”, and a label reads “P(are) > P(is)”.

Here's a question a linguist can ask a language model without asking it anything. Take two sentences that differ in a single word, "are" or "is", and compare the probabilities the model assigns. If it reliably prefers the grammatical one, even when a distracting noun sits in between, it has learned something about the structure of English. [beat] That's an experiment, not a demo. [pause]

[VISUAL] Title sting: “Episode 13”.

We've seen what scale buys in tasks. Today we ask a scientific question: what do language models know about language itself, and what does that mean for the study of human language?

[VISUAL] A sentence diagram: “keys” (plural) connects to “are” over the attractor “cabinet” (singular), which tugs at the verb. An error-rate chart rises as more attractors are added. Evidence badge: strong evidence. Chip: “Linzen, Dupoux & Goldberg, 2016”.

In twenty sixteen, Tal Linzen, Emmanuel Dupoux and Yoav Goldberg tested whether LSTM networks could learn subject-verb agreement. They could, mostly, but errors rose with the number of "attractors", nouns of the opposite number between the subject and the verb, just as human errors do. [beat] Kristina Gulordava and colleagues then removed meaning from the equation. They built nonsense sentences in the spirit of "colorless green ideas sleep furiously", grammatical but meaningless, and the networks still predicted agreement well above chance. They weren't only tracking meaning; they were tracking syntax.

[VISUAL] A large board of 67 minimal-pair sets grouped into phenomena: “agreement”, “argument structure”, “islands”, “negative polarity items”, “quantifiers”. Each tile is colored by model accuracy; agreement tiles are bright, island tiles dimmer. Chip: “Warstadt et al., 2020 (BLiMP)”.

To test many phenomena systematically, Alex Warstadt and colleagues built BLiMP: sixty-seven sets of a thousand minimal pairs each, covering twelve areas of English grammar, from agreement and argument structure to "island" constraints, which forbid certain long-distance dependencies. The model passes a pair if it gives the grammatical sentence the higher probability. [beat] Models did very well on morphology and agreement, and noticeably worse on some phenomena such as islands and certain uses of quantifiers and negative polarity items, while human agreement with the labels was high throughout. Language models' grammar is substantial, and uneven.

[VISUAL] A reading-time trace for a garden-path sentence: “The horse raced past the barn fell.” A human eye-tracking line spikes at “fell”; beside it, a surprisal bar from a language model spikes at the same word. Chip: “Hale, 2001; Levy, 2008”.

Language models also became instruments for psycholinguistics. *Surprisal theory*, developed by John Hale and Roger Levy, proposes that the effort of reading a word is related to how unexpected it is: its surprisal, in exactly the sense of Episode two. In garden-path sentences like "the horse raced past the barn fell", people slow down sharply at "fell", and a language model's surprisal spikes there too.

[VISUAL] A scatter plot: language-model quality on one axis, fit to human reading times on the other. The fit improves with model quality up to a point, then turns down for the largest models. Evidence badge: strong evidence. Chip: “Wilcox et al., 2020; Oh & Schuler, 2023”.

Ethan Wilcox and colleagues showed that surprisal from neural language models predicts human reading times well, generally better than older models. But Byung-Doh Oh and William Schuler found a twist: beyond a point, larger and better models fit human reading times *worse*. These models predict some words far better than people do, especially rare names and memorized phrases, so their surprisal stops matching human effort. Better prediction is not the same as more humanlike prediction.

[VISUAL] Two overlapping circles: “formal competence: rules and patterns of language” (large and bright) and “functional competence: reasoning, world knowledge, social use” (patchier). Then a training chart: GPT-2 learning “English”, “reversed English” and “count-based word order”; the impossible languages are learned more slowly. Evidence badge: debated. Chip: “Mahowald et al., 2024; Kallini et al., 2024”.

What does all this mean? Kyle Mahowald, Anna Ivanova and colleagues proposed a useful distinction. *Formal* competence is knowing the rules and patterns of a language, where models are strong. *Functional* competence is using language to reason, to track the world and to communicate, where models are more uneven, and where, in the human brain, other networks besides the language network do much of the work. [beat] A sharper question came from Julie Kallini and colleagues. Some linguists argued that language models would learn "impossible" human languages as easily as real ones, so they could tell us nothing about human language. Kallini's team trained GPT-2 on synthetic impossible languages, such as English with words reversed or with rules based on counting word positions, and found that these were learned *less* efficiently than natural English. The paper won a best paper award at ACL twenty twenty-four, and the debate about what models can teach linguistics continues. [beat] One gap is undisputed: data. Children acquire language from tens of millions of words; today's models see trillions. The BabyLM challenge asks how far models can get with a child-sized budget.

[VISUAL] “On-screen: Fluent isn't the same as understanding.” Two opposite slogans, “it understands everything” and “it's just autocomplete”, both fade.

A common mistake is to reason from fluency alone, in either direction: "it writes perfectly, so it understands", or "it's just autocomplete, so it knows no grammar". Careful minimal-pair tests show something in between: substantial, uneven knowledge of linguistic structure, measured one phenomenon at a time. [pause]

[VISUAL] The Notebook, first panel. Two minimal pairs appear; for each, the two sentences' log-probabilities fill a balance, and a ✓ or ✗ shows whether the grammatical one won.

```python
def logprob(text):
    ids = tok(text, return_tensors="pt").input_ids
    with torch.no_grad(): loss = gpt2(ids, labels=ids).loss.item()
    return -loss * (ids.shape[1] - 1)          # total log-prob in nats
pairs = [("The keys to the cabinet are on the table.",
          "The keys to the cabinet is on the table."),
         ("The author that the guards like laughs.",
          "The author that the guards like laugh.")]
for good, bad in pairs:
    d = logprob(good) - logprob(bad); print(d > 0, round(d, 2))
```

Let's run targeted syntactic evaluation on GPT-2. The function computes a sentence's total log-probability. Then two minimal pairs: our agreement sentence with an attractor, and a harder one, where a relative clause with a plural noun, "the guards", sits between the singular subject, "the author", and its verb. Does GPT-2 prefer the grammatical sentence in both pairs? [pause]

Very likely in the first. The second is harder: object relative clauses with an attractor trip up small models much more often. Whatever your run shows, it's a measurement on one item; real studies use thousands of pairs, like BLiMP.

[VISUAL] The Notebook, second panel. Two sentences, a garden path and its unambiguous version, each show the surprisal of “fell” as a bar; the garden-path bar is much taller.

```python
for s in ["The horse raced past the barn fell.",
          "The horse that was raced past the barn fell."]:
    ids = tok(s, return_tensors="pt").input_ids
    with torch.no_grad():
        lp = torch.log_softmax(gpt2(ids).logits[0, :-1], -1)
    bits = -lp[range(ids.shape[1] - 1), ids[0, 1:]] / math.log(2)
    print(f"{tok.decode(ids[0, -2])!r}: {bits[-2]:.1f} bits")
```

Now surprisal and the garden path. We measure GPT-2's surprisal for the word "fell" in the classic garden-path sentence, and in a version made unambiguous by "that was". Where will "fell" be more surprising? [pause]

In the garden-path version, by several bits. The model, like a human reader, expects "raced" to be the main verb, so "fell" comes as a shock. In the unambiguous version, "fell" is expected. That parallel with human reading is exactly what surprisal theory predicts.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Minimal-pair tests like agreement studies and BLiMP show that language models learn substantial, uneven knowledge of grammar, including in meaningless sentences. Model surprisal predicts human reading effort, though the largest models fit humans worse, because they predict better than people. And models show strong formal competence and patchier functional competence, learn impossible languages less efficiently than real ones, and still need vastly more data than children.


[VISUAL] End screen.

**Sources**

- Linzen, T., Dupoux, E. & Goldberg, Y. (2016). Assessing the Ability of LSTMs to Learn Syntax-Sensitive Dependencies. *TACL* 4. [arXiv:1611.01368](https://arxiv.org/abs/1611.01368)
- Gulordava, K. et al. (2018). Colorless Green Recurrent Networks Dream Hierarchically. *NAACL 2018*. [arXiv:1803.11138](https://arxiv.org/abs/1803.11138)
- Marvin, R. & Linzen, T. (2018). Targeted Syntactic Evaluation of Language Models. *EMNLP 2018*. [arXiv:1808.09031](https://arxiv.org/abs/1808.09031)
- Warstadt, A. et al. (2020). BLiMP: The Benchmark of Linguistic Minimal Pairs for English. *TACL* 8. [arXiv:1912.00582](https://arxiv.org/abs/1912.00582)
- Hale, J. (2001). A Probabilistic Earley Parser as a Psycholinguistic Model. *NAACL 2001*. [aclanthology.org/N01-1021](https://aclanthology.org/N01-1021/)
- Levy, R. (2008). Expectation-Based Syntactic Comprehension. *Cognition* 106(3). [doi.org/10.1016/j.cognition.2007.05.006](https://doi.org/10.1016/j.cognition.2007.05.006)
- Wilcox, E. G. et al. (2020). On the Predictive Power of Neural Language Models for Human Real-Time Comprehension Behavior. *CogSci 2020*. [arXiv:2006.01912](https://arxiv.org/abs/2006.01912)
- Oh, B.-D. & Schuler, W. (2023). Why Does Surprisal From Larger Transformer-Based Language Models Provide a Poorer Fit to Human Reading Times? *TACL* 11. [arXiv:2212.12131](https://arxiv.org/abs/2212.12131)
- Mahowald, K. et al. (2024). Dissociating Language and Thought in Large Language Models. *Trends in Cognitive Sciences*. [arXiv:2301.06627](https://arxiv.org/abs/2301.06627)
- Kallini, J. et al. (2024). Mission: Impossible Language Models. *ACL 2024*. [arXiv:2401.06416](https://arxiv.org/abs/2401.06416)

**Related:** INT 5 · Probing and Its Limits

**Practice:** download BLiMP, score GPT-2 small and medium on five phenomena (two agreement sets, one island set, two NPI sets), and report accuracy per phenomenon; then read ten failures and describe a pattern.

**Short:** "We tested an AI's grammar without asking it a single question."

**Check yourself:**
1. Q: How does a minimal-pair test work? — A: Two sentences differ in one grammatical feature; the model passes if it assigns higher probability to the grammatical one.
2. Q: What did Oh and Schuler find about large models and reading times? — A: Beyond a point, larger, better models fit human reading times worse, because they predict some words much better than people do.
3. Q: What did the impossible-languages experiments show? — A: GPT-2 learned synthetic impossible languages less efficiently than natural English, challenging the claim that models learn possible and impossible languages equally well.

---

### Module 5 · Generation and efficiency

---

#### Episode 14 · Decoding: Greedy, Beam, Sampling and Min-p

`Target 7–8 min · Module 5`

**By the end, viewers can:** explain why maximizing probability produces dull, repetitive text, compare greedy decoding, beam search, temperature, top-k, top-p, typical and min-p sampling, choose a decoding method for a task, and explain constrained decoding for structured outputs.

**Script**

[VISUAL] A story prompt, “I don't know what to do.”, continues with greedy decoding: “I don't know what to do. I don't know what to do. I don't know what to do…”. The repeated phrase stacks up in an endless loop, each copy slightly brighter.

Ask a language model to continue a sentence by always choosing its single most likely next token, and very often it falls into a loop: the same phrase, again and again, forever. [beat] The model isn't broken. Its probabilities are fine. The problem is how we turn those probabilities into text. [pause]

[VISUAL] Title sting: “Episode 14”.

Module five is about generation and efficiency. Today: decoding, the step between the Dice and the words on your screen.

[VISUAL] The Dice for one step; greedy picks the tallest bar. Then a beam-search tree: at each step, the top three partial sentences survive and branch. A label: “keeps the B most probable sequences”.

The simplest strategy is *greedy* decoding: at each step, take the most likely token. *Beam search* is a smarter maximizer: it keeps the best few partial sequences at every step and returns the most probable complete one. For tasks with one right answer and short outputs, like translation, beam search works well, and it was the standard for years.

[VISUAL] An exact-search drill digs past the beam to the true most probable translation: an empty box. A counter: “> 50% of sentences”. Chip: “Stahlberg & Byrne, 2019; Meister et al., 2020”.

Oddly, beam search works partly *because* it misses the most probable output. Felix Stahlberg and Bill Byrne ran an exact search on a translation model: for over half the sentences, the single most probable translation was empty. Beam search's shortcuts, Clara Meister and colleagues argue, favor text that spreads information evenly, as people do.

[VISUAL] Two probability traces over a passage: human-written text zigzags between high and low probability tokens; beam-search text stays flat and high. Beside it, a repeated phrase whose probability climbs with each repetition. Evidence badge: strong evidence. Chip: “Holtzman et al., 2020”.

But for open-ended text, maximization backfires. Ari Holtzman and colleagues compared human text with what maximizing decoders produce. Human text isn't the most probable text: people regularly choose surprising words. Text chosen for maximum probability is bland, generic and repetitive. And repetition feeds itself: each time a phrase repeats, the model assigns it an even higher probability of repeating again. They called this neural text *degeneration*.

[VISUAL] A temperature knob turns. At low temperature, the Dice's tallest bar grows and the rest shrink; at high temperature, the bars flatten toward equal heights. A tail of tiny bars, labeled “junk tokens”, glows when the temperature is high.

So we *sample* instead: draw the next token at random, in proportion to its probability. A temperature setting reshapes the Dice before drawing: dividing the scores by a temperature below one sharpens the distribution toward the favorites; above one flattens it. [beat] Pure sampling has its own problem. The vocabulary has tens of thousands of tokens, and each of the many unlikely ones has a tiny probability, but together the long tail holds real mass. Sample often enough, and you'll draw junk that derails the text.

[VISUAL] Three truncation rules on two different Dice, one confident (one tall bar) and one uncertain (many medium bars). “Top-k = 5”: a fixed cutoff after five bars. “Top-p = 0.9”: a cutoff after the bars whose sum reaches 90%. On the confident Dice, top-k keeps junk; on the uncertain one, top-k cuts good options. Chip: “Fan et al., 2018; Holtzman et al., 2020”.

The fix is to *truncate* the tail before sampling. *Top-k* sampling, used by Angela Fan and colleagues, keeps only the k most likely tokens. But a fixed k is wrong half the time: when the model is confident, five options include junk; when it's uncertain, five options cut good ones. Holtzman's *nucleus* or *top-p* sampling adapts: keep the smallest set of tokens whose probabilities add up to, say, ninety percent. A confident model keeps a few tokens; an uncertain one keeps many.

[VISUAL] A min-p threshold line drawn at 10% of the top bar's height: on the confident Dice, it sits high and keeps one or two tokens; on the uncertain Dice, it sits low and keeps many. A temperature slider moves up; min-p's text stays coherent while top-p's starts to wander. Chip: “Meister et al., 2023; Nguyen et al., 2025”.

Two newer ideas refine this. *Typical sampling*, from Clara Meister and colleagues, uses information theory: keep tokens whose surprisal is close to the distribution's entropy, the "typical" amount of information, rather than simply the most probable ones. [beat] And *min-p* sampling, from Minh Nguyen and colleagues, sets the threshold relative to the top token: keep any token whose probability is at least, say, a tenth of the favorite's. When the model is sure, that excludes almost everything else; when it's unsure, many options survive. The authors reported that min-p kept text coherent at high temperatures, where top-p degrades, and it's available in common open-source libraries.

[VISUAL] The same human ratings re-plotted with error bars: the min-p and top-p bars overlap. Evidence badge: debated. Chip: “Schaeffer et al., 2026”.

But a re-analysis by Rylan Schaeffer and colleagues concluded that the original evidence doesn't show min-p improving quality or diversity over established samplers. Treat it as a sensible option, not a proven upgrade.

[VISUAL] A decision card with three rows: “one right answer (math, code, extraction) → greedy or low temperature”, “creative writing → sampling with top-p or min-p”, “structured output → constrained decoding”. A JSON template filters the Dice so only tokens that keep the output valid remain.

Which should you use? For tasks with one right answer, such as extraction, code or math, use greedy decoding or a low temperature. For creative or conversational text, sample with truncation. And when the output must follow a format, like JSON for a program to read, use *constrained decoding*: at each step, mask out every token that would break the grammar or schema, so the output is valid by construction. Many libraries also offer repetition penalties, which lower the scores of tokens already used; apply them gently, since names and key terms should repeat. [beat] One practical note: even at temperature zero, outputs can occasionally differ between runs on some serving systems, because of how floating-point arithmetic is batched on GPUs.

[VISUAL] “On-screen: The most likely text isn't the best text.” A beam-search tree produces a perfectly probable, perfectly boring sentence.

A common mistake is to assume that the most probable output is the best one, and to use beam search or greedy decoding for open-ended writing. For creative text, maximizing probability gives degeneration; good text needs a carefully truncated amount of randomness. [pause]

[VISUAL] The Notebook, first panel. The Dice after “Once upon a time, the dragon” appears with three cutoff lines, labeled top-k, top-p and min-p; a counter shows how many tokens each keeps.

```python
ids = tok("Once upon a time, the dragon", return_tensors="pt").input_ids
with torch.no_grad(): logits = gpt2(ids).logits[0, -1]
p = torch.softmax(logits / 1.0, -1)
srt, idx = p.sort(descending=True)
keep_topk = 40
keep_topp = int((srt.cumsum(0) < 0.9).sum()) + 1
keep_minp = int((srt >= 0.1 * srt[0]).sum())
print("kept:", keep_topk, keep_topp, keep_minp)
print([tok.decode(int(i)) for i in idx[:5]])
```

Let's compare the three truncation rules on a real distribution. GPT-2 reads "Once upon a time, the dragon", and we sort its next-token probabilities. Top-k keeps forty tokens, always. Top-p keeps tokens until their probabilities sum to ninety percent. Min-p keeps tokens with at least a tenth of the top token's probability. Which rule keeps the most tokens here? [pause]

Top-p, probably by far: after "the dragon", many verbs are plausible, so reaching ninety percent of the probability takes hundreds of tokens. Min-p keeps only the handful within a factor of ten of the favorite. The same distribution, three very different candidate sets.

[VISUAL] The Notebook, second panel. Two continuations of “I don't know what to do. I” appear side by side: the greedy one loops; the min-p one moves on.

```python
torch.manual_seed(0)
ids = tok("I don't know what to do. I", return_tensors="pt").input_ids
greedy = gpt2.generate(ids, max_new_tokens=30, do_sample=False)
sample = gpt2.generate(ids, max_new_tokens=30, do_sample=True,
                       temperature=1.0, min_p=0.1)
for name, out in [("greedy", greedy), ("min-p", sample)]:
    print(name, "|", tok.decode(out[0, ids.shape[1]:]))
```

Now generation. We continue the opening sentence twice with GPT-2: once greedily, once by sampling with min-p at temperature one, with a fixed random seed so the result is reproducible. Will the greedy continuation fall into a loop? [pause]

Very likely: a small model decoding greedily from a repetitive start tends to repeat itself. The min-p sample takes the story somewhere new, sometimes oddly, but rarely into junk. Decoding is a design choice, not a detail.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Maximizing probability, with greedy decoding or beam search, suits short tasks with one answer, but makes open-ended text bland and repetitive. Sampling with temperature adds variety, and truncation rules, top-k, top-p, typical and min-p, cut off the junk tail; top-p and min-p adapt to the model's confidence, though whether min-p beats top-p is debated. And constrained decoding guarantees structured outputs by masking invalid tokens.


[VISUAL] End screen.

**Sources**

- Holtzman, A. et al. (2020). The Curious Case of Neural Text Degeneration. *ICLR 2020*. [arXiv:1904.09751](https://arxiv.org/abs/1904.09751)
- Fan, A., Lewis, M. & Dauphin, Y. (2018). Hierarchical Neural Story Generation (top-k sampling). *ACL 2018*. [arXiv:1805.04833](https://arxiv.org/abs/1805.04833)
- Meister, C. et al. (2023). Locally Typical Sampling. *TACL* 11. [arXiv:2202.00666](https://arxiv.org/abs/2202.00666)
- Nguyen, M. N. et al. (2025). Turning Up the Heat: Min-p Sampling for Creative and Coherent LLM Outputs. *ICLR 2025*. [arXiv:2407.01082](https://arxiv.org/abs/2407.01082)
- Schaeffer, R., Kazdan, J. & Denisov-Blanch, Y. (2026). Min-p, Max Exaggeration: A Critical Analysis of Min-p Sampling in Language Models. *NeurIPS 2026*. [arXiv:2506.13681](https://arxiv.org/abs/2506.13681)
- Stahlberg, F. & Byrne, B. (2019). On NMT Search Errors and Model Errors: Cat Got Your Tongue? *EMNLP-IJCNLP 2019*. [arXiv:1908.10090](https://arxiv.org/abs/1908.10090)
- Meister, C., Cotterell, R. & Vieira, T. (2020). If Beam Search is the Answer, What was the Question? *EMNLP 2020*. [arXiv:2010.02650](https://arxiv.org/abs/2010.02650)
- Willard, B. T. & Louf, R. (2023). Efficient Guided Generation for Large Language Models (constrained decoding). Preprint. [arXiv:2307.09702](https://arxiv.org/abs/2307.09702)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 7 (sampling and decoding). [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice:** generate 20 continuations of one story prompt with Qwen3 at temperatures 0.7, 1.0 and 1.5, using top-p 0.9 and min-p 0.1; count distinct words and judge coherence for each setting, and describe where each method breaks.

**Short:** "Why AI repeats itself when it plays it safe."

**Check yourself:**
1. Q: Why does maximizing probability degrade open-ended text? — A: Human text isn't the most probable text; maximization yields bland, repetitive output, and repetition reinforces itself.
2. Q: How does top-p differ from top-k? — A: Top-k keeps a fixed number of tokens; top-p keeps the smallest set whose probabilities sum to p, adapting to the model's confidence.
3. Q: What does min-p keep? — A: Tokens whose probability is at least a fixed fraction of the most likely token's probability.

---

#### Episode 15 · Fast Inference: KV Cache, Quantization and Speculative Decoding

`Target 8–9 min · Module 5`

**By the end, viewers can:** explain prefill and decode and why decoding is limited by memory bandwidth, compute the size of a KV cache, describe paged attention, FlashAttention and batching, explain weight quantization with int8 and 4-bit methods, and explain why speculative decoding speeds up generation without changing its output distribution.

**Script**

[VISUAL] A GPU's dashboard while a model generates text token by token: the “compute” gauge flickers at a low level, while the “memory traffic” gauge is pinned at maximum. Each new token triggers a full sweep of all the weights from memory.

Watch a GPU while a language model writes an answer, one token at a time. Its arithmetic units, built for trillions of operations per second, sit mostly idle. What's maxed out is memory: for every single new token, the model's weights are read from memory all over again. [beat] Making inference fast is mostly about moving fewer bytes. [pause]

[VISUAL] Title sting: “Episode 15”.

Last episode we chose tokens. Today we produce them quickly and cheaply: the techniques behind every fast language-model service.

[VISUAL] A timeline split in two. “Prefill”: the whole prompt processed in one wide parallel block, labeled “compute-bound”. “Decode”: a long row of thin slices, one per token, each requiring a full read of the weights, labeled “memory-bound”. Evidence badge: established. Chip: “Pope et al., 2023”.

Generation has two phases, analyzed in detail by Reiner Pope and colleagues at Google. In *prefill*, the model reads the whole prompt in one parallel pass: lots of arithmetic, used efficiently. In *decode*, it produces one token at a time, and for each token it must read every weight from memory, but does only a little arithmetic with them. For a single user, decoding is limited by memory bandwidth, not by compute.

[VISUAL] The Cache motif: as each token is generated, a new column of key and value blocks is added for every layer; the attention for the next token reads all columns instead of recomputing them. A formula chip: “2 × layers × KV heads × head size × bytes × tokens”.

There's a second memory cost. To compute attention for a new token, the model needs the keys and values of every previous token, in every layer. Recomputing them each step would be wasteful, so they're stored: the *KV cache*. It grows with every token: two tensors, keys and values, times the number of layers, times the number of key-value heads, times their size, times the number of tokens. For long conversations, the cache can grow larger than the model itself. That's exactly why grouped-query attention, from Episode seven, shares keys and values across heads.

[VISUAL] Many users' requests batched into one wide pass; the weights are read once and used for all. Then the cache memory as a grid of pages, assigned to requests without gaps; two requests with the same prefix point to the same pages. Chip: “Kwon et al., 2023 (vLLM); Dao et al., 2022 (FlashAttention)”.

Serving systems attack these costs together. *Batching* runs many users' requests through the model at once, so each weight read from memory serves many tokens. To batch efficiently, the KV cache must be managed well. Woosuk Kwon and colleagues built vLLM around *paged attention*, which stores the cache in fixed-size pages, like an operating system's virtual memory: almost no memory is wasted, and requests that share a prompt prefix can share pages. The authors report two to four times higher throughput than earlier systems. [beat] Inside the attention computation itself, FlashAttention, from Tri Dao and colleagues, computes exact attention in tiles that stay in the GPU's small, fast on-chip memory, instead of writing a full attention matrix out to slow memory and reading it back. Same result, far fewer bytes moved.

[VISUAL] A weight matrix's numbers shrink from 16-bit strips to 8-bit and 4-bit strips; a model's memory footprint shrinks accordingly. A few large “outlier” values glow and stay in 16 bits. Chip: “Dettmers et al., 2022; Frantar et al., 2023; Lin et al., 2024”.

If decoding is limited by bytes, store fewer bytes per weight. *Quantization* stores weights in eight or four bits instead of sixteen. The challenge is accuracy. Tim Dettmers and colleagues found that large models develop a few "outlier" features with huge values, and handled them separately in sixteen bits while quantizing the rest to eight, with essentially no loss in quality. GPTQ, from Elias Frantar and colleagues, quantizes weights to three or four bits in one pass, using second-order information to compensate for rounding errors. AWQ, from Ji Lin and colleagues, protects the small fraction of weights that matter most, judged by the size of the activations they multiply. Four-bit models now run on laptops and phones.

[VISUAL] A small draft model quickly writes five tokens; the large model checks all five in one parallel pass; the first three get ✓, the fourth ✗ and is replaced by the large model's own choice. A counter: “4 tokens for the cost of about 1 large-model step”. Evidence badge: established. Chip: “Leviathan et al., 2023; Chen et al., 2023”.

The last trick is the cleverest. *Speculative decoding*, introduced independently by Yaniv Leviathan's team at Google and Charlie Chen's team at DeepMind, uses a small, fast draft model to guess several tokens ahead. The large model then checks all the guesses in one parallel pass, which costs about the same as generating one token. An acceptance rule keeps each guessed token with a probability based on how much the two models agree, and when a guess is rejected, it samples a replacement from a corrected distribution. [beat] The remarkable part, proved in both papers: the output follows *exactly* the large model's distribution. You get the same quality, with reported speed-ups of two to three times, whenever the draft model guesses well.

[VISUAL] “On-screen: Latency and throughput pull apart.” Two gauges: “time to first token” for one user and “total tokens per second” for the whole server; increasing the batch size raises throughput and slows each individual user.

A common mistake is to describe speed with a single number. Time to first token is what a user feels; total throughput across users is what pays the bills, and batching trades one against the other. Always say which one you measured. [pause]

[VISUAL] The Notebook, first panel. Qwen3's configuration feeds a calculator; three cache sizes appear as bars next to a bar for the model's own weights.

```python
c = qwen.config
hd = getattr(c, "head_dim", c.hidden_size // c.num_attention_heads)
per_tok = 2 * c.num_hidden_layers * c.num_key_value_heads * hd * 2
for n in [1_000, 32_000]:
    print(f"{n:>6} tokens: KV cache {per_tok * n / 2**20:.0f} MiB")
mha = per_tok * c.num_attention_heads / c.num_key_value_heads
print(f"without GQA: {mha * 32_000 / 2**20:.0f} MiB at 32k tokens")
```

Let's compute Qwen3's KV cache. Per token: keys and values, times the layers, times the key-value heads, times the head size, times two bytes per number in sixteen-bit precision. Then the cache for a thousand tokens and for thirty-two thousand, and what it would be without grouped-query attention. At thirty-two thousand tokens, is the cache bigger or smaller than the model's own weights, about one point two gigabytes? [pause]

Bigger: about three and a half gigabytes, for one conversation. Without grouped-query attention it would be twice that. For long contexts, memory for the cache, not for the model, becomes the limit.

[VISUAL] The Notebook, second panel. A draft distribution and a target distribution as two small Dice; after many speculative steps, a histogram of accepted tokens grows and matches the target Dice, not the draft.

```python
import numpy as np
rng = np.random.default_rng(0)
p = np.array([.6, .3, .1]); q = np.array([.4, .4, .2])   # big, draft
def speculative_step():
    x = rng.choice(3, p=q)                           # draft proposes
    if rng.random() < min(1, p[x] / q[x]): return x  # big model accepts
    resid = np.maximum(p - q, 0)
    return rng.choice(3, p=resid / resid.sum())  # resample leftover
draws = [speculative_step() for _ in range(100_000)]
print(np.bincount(draws) / len(draws))
```

Now the guarantee behind speculative decoding, in miniature. A big model's next-token distribution is sixty, thirty and ten percent; a draft model's is forty, forty and twenty. The draft proposes a token; the big model accepts it with probability equal to the ratio of their probabilities, capped at one; otherwise we resample from the leftover difference. After a hundred thousand steps, which distribution do the tokens follow: the draft's, or the big model's? [pause]

The big model's: about sixty, thirty and ten percent, even though every token started as a draft proposal. That's why speculative decoding is safe to use: it changes the speed, not the answer.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Decoding is limited by memory traffic, and the KV cache grows with every token, sometimes beyond the size of the model itself. Batching, paged attention and FlashAttention move fewer bytes per token, and quantization to eight or four bits shrinks the weights with little loss. And speculative decoding lets a small model draft and a large model verify, speeding generation while provably preserving the large model's distribution.


[VISUAL] End screen.

**Sources**

- Pope, R. et al. (2023). Efficiently Scaling Transformer Inference. *MLSys 2023*. [arXiv:2211.05102](https://arxiv.org/abs/2211.05102)
- Kwon, W. et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention (vLLM). *SOSP 2023*. [arXiv:2309.06180](https://arxiv.org/abs/2309.06180)
- Dao, T. et al. (2022). FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness. *NeurIPS 2022*. [arXiv:2205.14135](https://arxiv.org/abs/2205.14135)
- Dettmers, T. et al. (2022). LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale. *NeurIPS 2022*. [arXiv:2208.07339](https://arxiv.org/abs/2208.07339)
- Frantar, E. et al. (2023). GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers. *ICLR 2023*. [arXiv:2210.17323](https://arxiv.org/abs/2210.17323)
- Lin, J. et al. (2024). AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration. *MLSys 2024*. [arXiv:2306.00978](https://arxiv.org/abs/2306.00978)
- Leviathan, Y., Kalman, M. & Matias, Y. (2023). Fast Inference from Transformers via Speculative Decoding. *ICML 2023*. [arXiv:2211.17192](https://arxiv.org/abs/2211.17192)
- Chen, C. et al. (2023). Accelerating Large Language Model Decoding with Speculative Sampling. Preprint. [arXiv:2302.01318](https://arxiv.org/abs/2302.01318)
- Zhou, Z. et al. (2024). A Survey on Efficient Inference for Large Language Models. Preprint. [arXiv:2404.14294](https://arxiv.org/abs/2404.14294)

**Related:** RAG 25 · Production Engineering: Latency, Cost, Caching and Freshness

**Practice:** measure Qwen3's tokens per second on your machine with and without the KV cache (`use_cache=False`), for outputs of 50, 200 and 500 tokens; then load a 4-bit version of the same model and compare speed, memory and the perplexity of one page of text.

**Short:** "Why your GPU sits idle while the AI is typing."

**Check yourself:**
1. Q: Why is decoding usually limited by memory bandwidth? — A: Each new token requires reading all the weights (and the KV cache) from memory, while doing relatively little arithmetic with them.
2. Q: What does the KV cache store, and why does it grow? — A: The keys and values of all previous tokens in every layer; it grows by one entry per layer for every generated token.
3. Q: Why doesn't speculative decoding change the output quality? — A: Its acceptance and resampling rule makes the accepted tokens follow exactly the large model's distribution.

---

#### Episode 16 · Long Context: Positions, Extrapolation and Memory

`Target 7–8 min · Module 5`

**By the end, viewers can:** explain why longer contexts are hard (attention cost, unseen positions, training data), describe how position interpolation and YaRN extend rotary embeddings, name efficient-attention strategies, explain the gap between claimed and effective context length, and compare long context with retrieval and recurrent memory.

**Script**

[VISUAL] A model trained on 4,096-token documents reads a 16,000-token document. Its next-token predictions are sharp up to position 4,096, then the loss line shoots upward and the generated text turns to gibberish.

Train a model on documents of four thousand tokens, then hand it one of sixteen thousand. For the first four thousand tokens, all is well. Beyond that, its predictions fall apart, and the text turns to nonsense. [beat] Reading further than you were trained to read turns out to be one of the hardest problems in language modeling. [pause]

[VISUAL] Title sting: “Episode 16”.

Last episode, we saw the KV cache grow with every token. Today, the whole long-context problem: why it's hard, how today's models stretch to hundreds of thousands of tokens, and how well they really read them.

[VISUAL] Three obstacles appear as three gates: “cost: attention grows with length²”, “positions never seen in training”, “few long documents to learn from”. Evidence badge: established.

There are three obstacles. First, cost: in standard attention, every token looks at every earlier token, so the work grows with the square of the length, and the KV cache grows with it too. Second, positions: a model trained up to four thousand has never seen position ten thousand, and position encodings don't automatically generalize. Third, data: genuinely long documents, where the end depends on the beginning, are a small share of the web.

[VISUAL] The RoPE circle from Episode 7: the slowest-rotating pair reaches an angle far beyond anything seen in training at position 16,000. Then positions are squeezed by a factor of four, so position 16,000 maps back inside the trained range. Chip: “Chen et al., 2023 (position interpolation)”.

Start with positions. Remember rotary embeddings: each pair of dimensions rotates with position, some quickly, some slowly. At positions beyond the training length, the slowly rotating pairs reach angles the model has never seen. [beat] Shouyuan Chen and colleagues proposed a simple fix: *position interpolation*. Instead of extrapolating to new angles, squeeze the positions, dividing them by the extension factor, so that sixteen thousand tokens map onto the range the model knows. With a short round of fine-tuning, they extended LLaMA models to thirty-two thousand tokens in under a thousand training steps.

[VISUAL] The RoPE frequency bands as a row of dials, fast on the left, slow on the right. YaRN leaves the fast dials untouched, interpolates the slow ones, and blends the middle; a small “temperature” knob adjusts attention sharpness. Chip: “Peng et al., 2024 (YaRN)”.

But squeezing every frequency equally blurs fine-grained, local position information. YaRN, from Bowen Peng and colleagues, treats frequencies differently: it leaves the fast-rotating pairs alone, so nearby tokens stay precisely ordered, interpolates the slow ones, blends the ones in between, and slightly adjusts the sharpness of attention. It extended models further with less fine-tuning data, and variants of it are used in many open models today. ALiBi, from Episode seven, took a different route from the start, with a distance penalty that extrapolates naturally. [beat] Data matters as much as the math. Yao Fu and colleagues found that continued pretraining on a modest amount of well-chosen long documents was key to making long contexts actually useful.

[VISUAL] Attention patterns as Grids: “full” (every cell), “sliding window” (a diagonal band), “sparse” (band plus a few global columns). Then a ring of GPUs each holding a block of a very long sequence, passing keys and values around. Chip: “Beltagy et al., 2020; Jiang et al., 2023; Liu et al., 2024”.

Then cost. One family of methods restricts which tokens attend to which. *Sliding-window* attention lets each token see only a fixed window of recent tokens, as in Mistral 7B, while stacked layers still pass information further. *Sparse* patterns, as in Longformer, add a few global tokens that see everything. And for exact full attention over very long sequences, *ring attention* splits the sequence across many GPUs, which pass blocks of keys and values around a ring. FlashAttention from last episode makes each block cheap.

[VISUAL] Two bars per model: “claimed context” (tall) and “effective context” (much shorter). A haystack with one needle: almost every model finds it. Then harder tasks, “several needles”, “trace a variable”, “aggregate”, and the bars drop. Evidence badge: strong evidence. Chip: “Hsieh et al., 2024 (RULER); Liu et al., 2024”.

So how well do long-context models read? The popular needle-in-a-haystack test, finding one planted sentence in a long text, is passed by almost every modern model. Harder tests tell a different story. RULER, from Cheng-Ping Hsieh and colleagues, adds multiple needles, variable tracking and aggregation: performance dropped as length grew, and only about half of the models that claimed at least thirty-two thousand tokens performed satisfactorily at that length. Add the "lost in the middle" effect, where information in the middle of a long context is used less well, and the lesson is clear: a model's effective context is often much shorter than its advertised one.

[VISUAL] Three paths to memory beyond the window: “retrieve” (a Library fetches only relevant pieces), “recur” (a fixed-size state carried forward), “compress” (old context summarized into a short note).

Long context isn't the only way to give a model memory. *Retrieval* fetches only the relevant pieces, as in retrieval-augmented generation. *Recurrent* memory carries a fixed-size state forward, like the state-space models of next episode. And *compression* summarizes old context into a shorter form. Each trades off cost, fidelity and simplicity differently; the long-context survey by Jiaheng Liu and colleagues maps them all. [pause]

[VISUAL] “On-screen: A context window isn't a memory.” A huge window labeled “1M tokens” holds a document; a magnifier shows that only a few regions are actually used.

A common mistake is to treat a model's context window as if it were reliable memory. Fitting a document in the window doesn't mean the model will use all of it. Test long-context behavior with tasks like yours, at the lengths you need, not with a needle test. [pause]

[VISUAL] The Notebook, first panel. The slowest RoPE pair's angle is plotted at positions 4,000 and 16,000, with and without interpolation, against the band of angles seen in training.

```python
import numpy as np
d, base, trained = 64, 10000, 4096
inv_freq = 1 / base ** (np.arange(0, d, 2) / d)
slowest = inv_freq[-1]                          # lowest-frequency pair
for pos in [4000, 16000]:
    plain = pos * slowest
    interp = (pos * trained / 16000) * slowest  # squeeze 16k into 4k
    print(pos, f"angle {plain:.2f} rad | interpolated {interp:.2f} rad")
print("largest angle seen in training:", round(trained * slowest, 2))
```

Let's see the extrapolation problem in numbers. We compute the frequencies of rotary embeddings and take the slowest one. For positions four thousand and sixteen thousand, we print its angle as is, and after interpolating sixteen thousand tokens into the trained range of about four thousand. Is the slowest pair's angle at position sixteen thousand inside the range seen in training? [pause]

No: it's about four times larger than anything the model saw. After interpolation, it lands exactly at the edge of the trained range. That's position interpolation in one line: never ask the model to read an angle it hasn't seen.

[VISUAL] The Notebook, second panel. A secret code is planted at 10%, 50% and 90% depth in a filler text of about four thousand tokens; three answers appear.

```python
needle = "The secret code is 7419. "
filler = "The sky was clear and the market was busy. " * 400
for frac in [0.1, 0.5, 0.9]:
    cut = int(len(filler) * frac)
    text = filler[:cut] + needle + filler[cut:] + "\nThe secret code is"
    ids = qtok(text, return_tensors="pt").input_ids
    out = qwen.generate(ids, max_new_tokens=8, do_sample=False)
    print(frac, ids.shape[1], qtok.decode(out[0, ids.shape[1]:]))
```

Now a tiny needle-in-a-haystack test. We plant a secret code in about four thousand tokens of repetitive filler, at ten, fifty and ninety percent depth, and ask Qwen3 to complete "the secret code is". Will it find the code at all three depths? [pause]

Almost certainly. A single, distinctive needle in repetitive filler is easy, which is exactly why benchmarks like RULER exist. The practice task makes it harder: several needles, distractor codes and real text as filler.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Long context is hard because attention cost grows with the square of length, positions beyond training are unseen, and long training documents are scarce. Position interpolation and YaRN stretch rotary embeddings into new ranges, and sliding-window, sparse and ring attention control cost. And effective context is often far shorter than claimed, so retrieval, recurrent memory and compression remain important alternatives.


[VISUAL] End screen.

**Sources**

- Chen, S. et al. (2023). Extending Context Window of Large Language Models via Positional Interpolation. Preprint. [arXiv:2306.15595](https://arxiv.org/abs/2306.15595)
- Peng, B. et al. (2024). YaRN: Efficient Context Window Extension of Large Language Models. *ICLR 2024*. [arXiv:2309.00071](https://arxiv.org/abs/2309.00071)
- Press, O., Smith, N. A. & Lewis, M. (2022). Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation (ALiBi). *ICLR 2022*. [arXiv:2108.12409](https://arxiv.org/abs/2108.12409)
- Fu, Y. et al. (2024). Data Engineering for Scaling Language Models to 128K Context. *ICML 2024*. [arXiv:2402.10171](https://arxiv.org/abs/2402.10171)
- Beltagy, I., Peters, M. E. & Cohan, A. (2020). Longformer: The Long-Document Transformer. Preprint. [arXiv:2004.05150](https://arxiv.org/abs/2004.05150)
- Jiang, A. Q. et al. (2023). Mistral 7B (sliding-window attention). Preprint. [arXiv:2310.06825](https://arxiv.org/abs/2310.06825)
- Liu, H., Zaharia, M. & Abbeel, P. (2024). Ring Attention with Blockwise Transformers for Near-Infinite Context. *ICLR 2024*. [arXiv:2310.01889](https://arxiv.org/abs/2310.01889)
- Hsieh, C.-P. et al. (2024). RULER: What's the Real Context Size of Your Long-Context Language Models? *COLM 2024*. [arXiv:2404.06654](https://arxiv.org/abs/2404.06654)
- Liu, N. F. et al. (2024). Lost in the Middle: How Language Models Use Long Contexts. *TACL* 12. [arXiv:2307.03172](https://arxiv.org/abs/2307.03172)
- Liu, J. et al. (2025). A Comprehensive Survey on Long Context Language Modeling. Preprint. [arXiv:2503.17407](https://arxiv.org/abs/2503.17407)

**Related:** RAG 11 · Building the Context: Lost in the Middle, Noise and Compression; RAG 19 · Long Context versus RAG

**Practice:** make the needle test harder: plant three different codes with distractor labels in real text from the Shakespeare corpus, at lengths of 2k, 8k and 16k tokens, and measure accuracy for each length and depth.

**Short:** "Why AI forgets what it read past page ten."

**Check yourself:**
1. Q: Why do rotary embeddings fail beyond the training length? — A: The slowly rotating dimension pairs reach angles the model never saw during training.
2. Q: What does position interpolation do? — A: It scales positions down so that a longer context maps into the trained position range, followed by brief fine-tuning.
3. Q: What did RULER show about context length? — A: Effective context is often much shorter than claimed; performance drops with length on tasks harder than a single needle.

---

#### Episode 17 · Beyond Dense Transformers: Mixture of Experts and State-Space Models

`Target 8–9 min · Module 5`

**By the end, viewers can:** explain how a sparse mixture-of-experts layer routes tokens, distinguish total and active parameters, describe Switch, Mixtral and DeepSeek-style experts and their trade-offs, explain how state-space models like Mamba process sequences in linear time, and summarize the evidence on hybrids and on copying.

**Script**

[VISUAL] A model card reads “671 billion parameters”. Then a second line lights up: “37 billion used per token”. Most of a huge grid of expert blocks stays dark while a token passes through; only a few blocks light up. Date stamp.

Here's a language model with six hundred seventy-one billion parameters. And yet, for each token it processes, it uses only about thirty-seven billion of them. [beat] How can a model be enormous and relatively cheap to run at the same time? And can we avoid attention's growing costs altogether? [pause]

[VISUAL] Title sting: “Episode 17”.

Last episode we fought the costs of long context within the transformer. Today, two architectural ideas that change the economics: mixture of experts, and state-space models.

[VISUAL] The Expert Board: a block's MLP is replaced by eight expert MLPs and a small router. Tokens arrive one by one; the router scores the experts and sends each token to its top two; the two outputs are mixed by the router's weights. Evidence badge: established. Chip: “Shazeer et al., 2017; Fedus et al., 2022”.

A *mixture of experts* replaces the single MLP in a block with many parallel MLPs, the experts, plus a small router. For each token, the router scores all the experts and sends the token to only the top few, often two; their outputs are combined using the router's weights. [beat] The idea was scaled up by Noam Shazeer and colleagues in twenty seventeen. The Switch Transformer, from William Fedus and colleagues, simplified it by routing each token to a single expert, and reported pretraining several times faster than a dense model with the same compute per token. [beat] One practical problem: routers like to send most tokens to a few favorite experts, leaving the rest idle. Training adds a load-balancing term that encourages tokens to spread evenly.

[VISUAL] Two numbers on a model card: “total parameters” (sets memory) and “active parameters” (sets compute per token). Mixtral's card: “47B total, 13B active”. DeepSeek-V3's card: “671B total, 37B active”, with many small experts and a shared expert always on. Chip: “Jiang et al., 2024; DeepSeek-AI, 2024”.

The key distinction is between *total* and *active* parameters. Mixtral eight by seven B, from Mistral AI, has eight experts per layer and routes each token to two: about forty-seven billion parameters in total, but only about thirteen billion active per token. Its authors report that it matched or beat much larger dense models on most benchmarks they tested. [beat] DeepSeek's models pushed the design further, with many small, fine-grained experts plus "shared" experts that every token uses, and DeepSeek-V3 reached six hundred seventy-one billion total parameters with thirty-seven billion active. [beat] The trade-offs: all experts must sit in memory, even though few are used per token; experts spread across many GPUs mean heavy communication; and routing can be unstable to train.

[VISUAL] Tokens from three sources, “arXiv papers”, “biology abstracts” and “philosophy papers”, color the experts they're routed to; the colors mix evenly. Then code: every indentation token lands on the same expert. Chip: “Jiang et al., 2024”.

And despite the name, experts don't become subject specialists. When Mistral AI's team analyzed Mixtral's routing, they found no obvious assignment of experts by topic, whether biology or philosophy. Routing followed syntax and token-level patterns instead: in code, for example, indentation tokens kept going to the same experts.

[VISUAL] A state-space layer: a fixed-size state box carries information forward token by token, like an RNN's hidden state. The same computation is also shown as one long convolution over the whole sequence, computed in parallel. A memory gauge stays flat as the sequence grows. Chip: “Gu et al., 2022 (S4); Katharopoulos et al., 2020; Peng et al., 2023”.

Now the second idea. Attention's cost grows with the square of the length, and its cache grows with every token. *State-space models* go back to the idea of a fixed-size state carried through the sequence, like a recurrent network, with a twist: their linear structure means training can be done in parallel, as one long convolution, while generation needs only constant memory per token. S4, from Albert Gu and colleagues, showed that well-designed state-space layers could model very long sequences. Linear attention and RWKV are close relatives: both rewrite an attention-like computation as a recurrence with a fixed-size state.

[VISUAL] Mamba's selective state: gates that depend on the current token decide how much of the state to keep or overwrite; an important name gets written strongly, filler words barely touch the state. A throughput bar compares Mamba with a transformer during generation. Chip: “Gu & Dao, 2024 (Mamba)”.

Early state-space models struggled with language, because their dynamics were the same for every token. Mamba, from Albert Gu and Tri Dao, made them *selective*: the parameters that decide what to keep and what to forget depend on the current input, so the model can choose to remember a name and ignore filler. With a hardware-aware implementation, Mamba models matched transformers of similar size in their experiments, and the authors report about five times higher generation throughput. Mamba-2 later showed a mathematical connection between selective state-space models and a form of attention.

[VISUAL] A hybrid stack: mostly Mamba layers with an attention layer every few blocks, plus MoE layers. Beside it, a copying test: a transformer copies a long string perfectly; a fixed-state model's accuracy drops as the string grows. Evidence badge: debated. Chip: “Lieber et al., 2024; Jelassi et al., 2024”.

So will state-space models replace transformers? The evidence so far points to a split decision. A fixed-size state must compress the past, and Samy Jelassi and colleagues showed that transformers are much better at tasks that require exact copying or retrieval from long contexts, both in theory and in experiments. Many recent designs are therefore *hybrids*. Jamba, from AI21 Labs, interleaves Mamba layers with occasional attention layers and adds mixture-of-experts layers, aiming for long contexts at lower memory cost. Which mix is best is an open research question.

[VISUAL] “On-screen: Total parameters set memory; active set compute.” A model card with only one number gets an amber question mark.

A common mistake is to compare mixture-of-experts models by a single parameter count. Total parameters tell you how much memory you need; active parameters tell you the compute per token. A forty-seven-billion-parameter MoE needs the memory of a forty-seven-billion model, and runs at roughly the speed of a thirteen-billion one. [pause]

[VISUAL] The Notebook, first panel. Five tokens enter a router; each lights two of eight expert blocks; a small table lists each token's chosen experts.

```python
import torch, torch.nn as nn
d, n_exp, k = 16, 8, 2
experts = nn.ModuleList(nn.Linear(d, d) for _ in range(n_exp))
router = nn.Linear(d, n_exp)
x = torch.randn(5, d)                                # 5 tokens
w, idx = router(x).softmax(-1).topk(k, dim=-1)       # top-2 experts
def moe(t):
    return sum(w[t, j] * experts[idx[t, j]](x[t]) for j in range(k))
out = torch.stack([moe(t) for t in range(len(x))])
print(idx.tolist())
```

Let's build a toy mixture-of-experts layer: eight small experts, a router, and five token vectors. The router turns each token into probabilities over experts, keeps the top two, and the output is their weighted sum. Each token uses only a quarter of the expert parameters. Will all five tokens pick the same experts? [pause]

Probably not: even with random weights, choices spread across the experts. In real training, the load-balancing term keeps them spread, so that every expert learns something and no GPU sits idle.

[VISUAL] The Notebook, second panel. Mixtral's shape fills a calculator; two bars appear: total and active parameters.

```python
d, ff, layers, n_exp, k = 4096, 14336, 32, 8, 2  # Mixtral 8x7B
expert = 3 * d * ff                 # SwiGLU expert: 3 matrices
attn = 2 * d * d + 2 * d * 1024     # Q, O full; K, V for 8 KV heads
total = layers * (n_exp * expert + attn)
active = layers * (k * expert + attn)
print(f"total {total/1e9:.0f}B, active per token {active/1e9:.0f}B")
```

Now real numbers. Using Mixtral's published shape, a width of four thousand ninety-six, an expert width of fourteen thousand three hundred thirty-six, thirty-two layers, eight experts with two active, we count parameters: three matrices per SwiGLU expert, full-size query and output matrices, and smaller key and value matrices for the eight shared key-value heads. How many parameters in total, and how many active per token? [pause]

About forty-six billion in total and about thirteen billion active, within rounding of the published figures once you add the embeddings. Same model, two honest numbers, for two different questions.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Mixture-of-experts layers route each token to a few experts, so total parameters can grow far beyond the compute spent per token, at the cost of memory, communication and balancing. State-space models like Mamba carry a selective, fixed-size state, giving linear-time training and constant-memory generation. And because fixed states struggle with exact copying, many new designs are hybrids, and the best mix is still an open question.


[VISUAL] End screen.

**Sources**

- Shazeer, N. et al. (2017). Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer. *ICLR 2017*. [arXiv:1701.06538](https://arxiv.org/abs/1701.06538)
- Fedus, W., Zoph, B. & Shazeer, N. (2022). Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity. *JMLR* 23. [arXiv:2101.03961](https://arxiv.org/abs/2101.03961)
- Jiang, A. Q. et al. (2024). Mixtral of Experts. Preprint. [arXiv:2401.04088](https://arxiv.org/abs/2401.04088)
- Dai, D. et al. (2024). DeepSeekMoE: Towards Ultimate Expert Specialization in Mixture-of-Experts Language Models. *ACL 2024*. [arXiv:2401.06066](https://arxiv.org/abs/2401.06066)
- DeepSeek-AI (2024). DeepSeek-V3 Technical Report. Preprint. [arXiv:2412.19437](https://arxiv.org/abs/2412.19437)
- Cai, W. et al. (2024). A Survey on Mixture of Experts in Large Language Models. Preprint. [arXiv:2407.06204](https://arxiv.org/abs/2407.06204)
- Gu, A., Goel, K. & Ré, C. (2022). Efficiently Modeling Long Sequences with Structured State Spaces (S4). *ICLR 2022*. [arXiv:2111.00396](https://arxiv.org/abs/2111.00396)
- Katharopoulos, A. et al. (2020). Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention. *ICML 2020*. [arXiv:2006.16236](https://arxiv.org/abs/2006.16236)
- Peng, B. et al. (2023). RWKV: Reinventing RNNs for the Transformer Era. *Findings of EMNLP 2023*. [arXiv:2305.13048](https://arxiv.org/abs/2305.13048)
- Gu, A. & Dao, T. (2024). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. *COLM 2024*. [arXiv:2312.00752](https://arxiv.org/abs/2312.00752)
- Dao, T. & Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality (Mamba-2). *ICML 2024*. [arXiv:2405.21060](https://arxiv.org/abs/2405.21060)
- Lieber, O. et al. (2024). Jamba: A Hybrid Transformer-Mamba Language Model. Preprint. [arXiv:2403.19887](https://arxiv.org/abs/2403.19887)
- Jelassi, S. et al. (2024). Repeat After Me: Transformers are Better than State Space Models at Copying. *ICML 2024*. [arXiv:2402.01032](https://arxiv.org/abs/2402.01032)

**Practice:** train the toy MoE layer on a small regression task with and without a load-balancing loss, and plot how many tokens each expert receives over training; then write two sentences on what happens without balancing.

**Short:** "A 671-billion-parameter model that uses 37 billion at a time."

**Check yourself:**
1. Q: What is the difference between total and active parameters in an MoE model? — A: Total parameters are all weights (which must be stored); active parameters are those used per token (which set compute per token).
2. Q: What makes Mamba "selective"? — A: The parameters that control what the state keeps or forgets depend on the current input, so it can choose what to remember.
3. Q: What did Jelassi et al. find about transformers and state-space models? — A: Transformers are much better at exact copying and retrieval from long contexts than models with a fixed-size state.

---

### Module 6 · From predictor to assistant

---

#### Episode 18 · Instruction Tuning and RLHF

`Target 8–9 min · Module 6`

**By the end, viewers can:** explain why a pretrained model is not yet an assistant, describe supervised instruction tuning and chat templates, walk through the RLHF pipeline (preference data, a Bradley–Terry reward model, and PPO with a KL penalty), explain how DPO removes the separate reward model, and recognize reward overoptimization and length bias.

**Script**

[VISUAL] A plain text box: “What is the capital of France?”. A base model continues it: “What is the capital of Germany? What is the capital of Italy? …”, as if writing a quiz. Beside it, an assistant simply replies: “Paris.”

Ask a freshly pretrained language model, "What is the capital of France?", and it may not answer at all. It may continue with "What is the capital of Germany?", as if it were writing a geography quiz. [beat] On the web, a question is often followed by another question. The model is doing exactly what it was trained to do: continue the text. [pause]

[VISUAL] Title sting: “Episode 18”.

Module six is about turning a text predictor into an assistant. Today: instruction tuning, and reinforcement learning from human feedback.

[VISUAL] A three-stage pipeline: “pretraining (trillions of tokens)”, “supervised fine-tuning (thousands to millions of examples)”, “preference tuning (comparisons)”. The model's icon changes from a book to a speech bubble.

Modern assistants are built in stages. Pretraining, which we've studied so far, gives the model its knowledge and skills. Then comes *post-training*: first, supervised fine-tuning on examples of good behavior; then, tuning on human preferences. Each stage is tiny compared with pretraining, but it changes how the model behaves dramatically.

[VISUAL] Dozens of NLP datasets are rewritten as instructions, “Translate this sentence to French: …”, “Is this review positive or negative? …”, and feed a model. Held-out tasks light up at the end. A bar chart: zero-shot FLAN versus zero-shot GPT-3 on 25 datasets. Evidence badge: strong evidence. Chip: “Wei et al., 2022; Sanh et al., 2022”.

The first idea was *instruction tuning*. Jason Wei and colleagues took more than sixty existing datasets, rewrote every example as a natural-language instruction, and fine-tuned a 137-billion-parameter model on them. The result, FLAN, followed instructions for tasks it had never seen, and beat zero-shot GPT-3 on twenty of the twenty-five datasets they tested. Victor Sanh and colleagues found the same pattern with T0, a smaller model trained on many prompted datasets. One caveat from the FLAN paper: for models of eight billion parameters or less, instruction tuning actually *hurt* performance on unseen tasks. The benefit needed scale.

[VISUAL] A conversation is serialized into one token sequence with role markers: “<|im_start|>user … <|im_end|>”, “<|im_start|>assistant …”. The assistant's tokens glow; the user's stay grey. A label: “loss only on assistant tokens”.

For chat assistants, the training examples are conversations, many written by people. Each conversation is turned into a single token sequence using a *chat template*: special tokens mark where each turn starts and ends, and who is speaking. During fine-tuning, the loss is usually computed only on the assistant's tokens: the model learns to write replies, not user messages.

[VISUAL] Two answers to the same prompt side by side; a person clicks the better one, and a counter of comparisons grows. Then a simulated robot doing a backflip. Chip: “Christiano et al., 2017; Stiennon et al., 2020”.

But demonstrations have limits. Writing a perfect answer is hard; comparing two answers is much easier. So the next step learns from *comparisons*. Paul Christiano and colleagues showed that a reinforcement-learning agent could learn a goal from human comparisons alone: a simulated robot learned to do backflips from about nine hundred comparisons, less than an hour of a person's time. Nisan Stiennon and colleagues applied the idea to summarization, and people preferred the trained model's summaries even to the human-written reference summaries.

[VISUAL] The InstructGPT pipeline in three panels. 1: labelers write demonstrations → SFT model. 2: labelers rank several outputs → reward model, with the formula “P(A ≻ B) = σ(r(A) − r(B))”. 3: the policy writes, the reward model scores, PPO updates; a leash labeled “KL penalty” ties the policy to the SFT model. Evidence badge: established. Chip: “Ouyang et al., 2022”.

Long Ouyang and colleagues at OpenAI combined these ideas into the recipe behind InstructGPT. Step one: supervised fine-tuning on demonstrations. Step two: collect rankings of model outputs and train a *reward model* that gives each answer a score. It's trained so that the preferred answer scores higher, using the Bradley–Terry model: the probability that answer A beats answer B is the sigmoid of their score difference. Step three: optimize the model with reinforcement learning, using an algorithm called PPO, to produce answers the reward model scores highly, with a penalty for drifting too far from the fine-tuned model, measured by KL divergence. [beat] The headline result: people preferred the answers of a 1.3-billion-parameter InstructGPT model to those of the 175-billion-parameter GPT-3. More than a hundred times fewer parameters, and preferred.

[VISUAL] A curve: the x-axis is “distance from the start (KL)”; the proxy reward rises steadily, while the true “gold” reward rises, peaks, then falls. A length meter beside it: answers grow longer as the proxy reward rises. Evidence badge: strong evidence. Chip: “Gao et al., 2023; Singhal et al., 2024”.

Why the leash? Because the reward model is only a proxy for what people want, and optimizing a proxy too hard breaks it. That's Goodhart's law. Leo Gao and colleagues measured it: as a policy optimizes against a learned reward model, true quality first rises, then falls, even while the proxy reward keeps climbing. A common exploit is length. Prasann Singhal and colleagues found that reward models strongly favored longer answers, and that a reward based on length alone reproduced most of the gains of RLHF in their settings.

[VISUAL] The PPO loop collapses: the reward model and the sampling loop disappear, leaving one loss on preference pairs. A simplified formula: “raise log π(chosen) − log π_ref(chosen); lower the same for rejected”. Chip: “Rafailov et al., 2023”.

RLHF with PPO works, but it's complicated: separate reward and value models, sampling during training, and many settings to tune. Direct Preference Optimization, or DPO, from Rafael Rafailov and colleagues, found a shortcut. The math of the KL-penalized objective implies that the best policy defines its own reward: the log-ratio of its probabilities to the reference model's. Substitute that into the Bradley–Terry loss, and you can train directly on preference pairs, with an ordinary supervised loss. The authors found it matched or beat PPO-based RLHF on their tasks, and DPO and its many variants became standard tools for open models.

[VISUAL] “On-screen: Post-training shapes behavior more than knowledge.” A small stack of 1,000 examples beside a mountain of pretraining text. Evidence badge: debated. Chip: “Zhou et al., 2023 (LIMA)”.

A common mistake is to think post-training is where a model learns most of what it knows. Chunting Zhou and colleagues fine-tuned a pretrained model on only a thousand carefully chosen examples, got strong responses, and proposed the "superficial alignment hypothesis": knowledge comes from pretraining, and alignment mainly teaches format and style. That's a useful default, but it's debated: as the next episode shows, reinforcement learning can also improve skills like reasoning. [pause]

[VISUAL] The Notebook, first panel. A two-message conversation becomes one string; the special tokens are highlighted in amber.

```python
msgs = [{"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is the capital of France?"}]
text = qtok.apply_chat_template(msgs, tokenize=False,
                                add_generation_prompt=True)
print(text)
```

Let's look at a chat template. We write a short conversation as a list of messages, a system message and a user question, and ask Qwen3's tokenizer to turn it into the exact text the model sees, ending with the start of the assistant's turn. How does the model know where the user's message ends? [pause]

Special tokens: im-start and im-end mark each turn and its speaker, and the text ends by opening the assistant's turn, so the next token the model predicts is the start of its reply. A base model never saw these tokens; post-training taught them. Use the wrong template, and an assistant's quality can drop sharply.

[VISUAL] The Notebook, second panel. Two bars, “chosen” and “rejected”, rise and fall relative to a dashed reference line; a loss counter drops.

```python
import torch, torch.nn.functional as F
beta = 0.1
ref_w, ref_l = torch.tensor(-12.0), torch.tensor(-11.0)  # reference
def dpo_loss(pol_w, pol_l):
    margin = (pol_w - ref_w) - (pol_l - ref_l)  # implicit rewards
    return -F.logsigmoid(beta * margin)
print(dpo_loss(torch.tensor(-12.0), torch.tensor(-11.0)))  # start
print(dpo_loss(torch.tensor(-10.0), torch.tensor(-14.0)))  # after
```

Now the DPO loss itself, with made-up log-probabilities. The reference model gives the chosen answer minus twelve and the rejected answer minus eleven. At the start, our policy equals the reference. After some training, it gives the chosen answer minus ten and the rejected one minus fourteen. Does the loss go down? [pause]

Yes: from about zero point six nine, which is log two, to about zero point four seven. What counts isn't the raw probability, but how much the policy raises the chosen answer and lowers the rejected one *relative to the reference*. The reference keeps the model on a leash, exactly like the KL penalty.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Pretrained models continue text, and supervised fine-tuning on instructions and conversations, formatted with chat templates, teaches them to respond. RLHF trains a reward model on human comparisons and optimizes the model against it on a KL leash, because overoptimizing a proxy reward, for example by writing longer answers, makes real quality fall. And DPO turns preference learning into a simple supervised loss, with no separate reward model.


[VISUAL] End screen.

**Sources**

- Wei, J. et al. (2022). Finetuned Language Models Are Zero-Shot Learners (FLAN). *ICLR 2022*. [arXiv:2109.01652](https://arxiv.org/abs/2109.01652)
- Sanh, V. et al. (2022). Multitask Prompted Training Enables Zero-Shot Task Generalization (T0). *ICLR 2022*. [arXiv:2110.08207](https://arxiv.org/abs/2110.08207)
- Christiano, P. et al. (2017). Deep Reinforcement Learning from Human Preferences. *NeurIPS 2017*. [arXiv:1706.03741](https://arxiv.org/abs/1706.03741)
- Stiennon, N. et al. (2020). Learning to Summarize from Human Feedback. *NeurIPS 2020*. [arXiv:2009.01325](https://arxiv.org/abs/2009.01325)
- Ouyang, L. et al. (2022). Training Language Models to Follow Instructions with Human Feedback (InstructGPT). *NeurIPS 2022*. [arXiv:2203.02155](https://arxiv.org/abs/2203.02155)
- Schulman, J. et al. (2017). Proximal Policy Optimization Algorithms. Preprint. [arXiv:1707.06347](https://arxiv.org/abs/1707.06347)
- Gao, L., Schulman, J. & Hilton, J. (2023). Scaling Laws for Reward Model Overoptimization. *ICML 2023*. [arXiv:2210.10760](https://arxiv.org/abs/2210.10760)
- Singhal, P. et al. (2024). A Long Way to Go: Investigating Length Correlations in RLHF. *COLM 2024*. [arXiv:2310.03716](https://arxiv.org/abs/2310.03716)
- Rafailov, R. et al. (2023). Direct Preference Optimization: Your Language Model is Secretly a Reward Model. *NeurIPS 2023*. [arXiv:2305.18290](https://arxiv.org/abs/2305.18290)
- Zhou, C. et al. (2023). LIMA: Less Is More for Alignment. *NeurIPS 2023*. [arXiv:2305.11206](https://arxiv.org/abs/2305.11206)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 8 "Post-training". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Related:** RAG 14 · Training for RAG: RA-DIT, Self-RAG, RAFT and Fine-Tuning

**Practice:** fine-tune GPT-2 small with DPO (for example with the TRL library) on 500 preference pairs from a small slice of an open dataset such as HH-RLHF; compare 20 replies before and after training, and measure how the average reply length changes.

**Short:** "Why a raw AI model answers a question with another question."

**Check yourself:**
1. Q: Why does a base model often fail to answer a question directly? — A: It was trained to continue text, and on the web a question is often followed by more text of the same kind rather than an answer.
2. Q: What does the KL penalty in RLHF do? — A: It keeps the policy close to the reference model, limiting how far it can exploit the imperfect reward model.
3. Q: How does DPO differ from PPO-based RLHF? — A: It trains directly on preference pairs with a supervised loss built from policy-to-reference log-ratios, with no separate reward model or sampling loop.

---

#### Episode 19 · Reasoning Models and Test-Time Compute

`Target 8–9 min · Module 6`

**By the end, viewers can:** explain chain-of-thought prompting and why intermediate tokens add computation, use self-consistency and verifiers to spend more compute at test time, describe how reinforcement learning with verifiable rewards trains reasoning models such as DeepSeek-R1, and weigh the evidence on what RL adds and on overthinking.

**Script**

[VISUAL] A word problem: “3 pens cost $2. How much do 12 pens cost?” Model A answers instantly: “$6” ✗. Model B writes a few lines, “12 pens is 4 groups of 3; 4 × $2 = $8”, then answers “$8” ✓. A token counter shows 3 tokens versus 40.

Two ways to answer the same question: blurt out an answer, or write out the steps first. For language models, the second way is often dramatically better. [beat] And since 2024, a new kind of model has been built around that idea. It thinks, sometimes for thousands of tokens, before it answers. [pause]

[VISUAL] Title sting: “Episode 19”.

Last episode, we turned a predictor into an assistant. Today: reasoning models, and the idea of spending more computation at answer time.

[VISUAL] A few-shot prompt where each example includes worked steps; the model's answer to a new question follows the same pattern. A bar chart: grade-school math accuracy, standard prompting versus chain of thought, with the gap growing with model size. Evidence badge: strong evidence. Chip: “Wei et al., 2022; Kojima et al., 2022”.

It began with prompting. Jason Wei and colleagues showed that when the examples in a few-shot prompt include step-by-step reasoning, a *chain of thought*, large models imitate it and solve far more math word problems, with the gains appearing mainly in models of about a hundred billion parameters and up. Takeshi Kojima and colleagues then found that you don't even need examples: adding "Let's think step by step" raised one model's accuracy on a set of arithmetic problems from about eighteen percent to seventy-nine.

[VISUAL] The Token Tape: a direct answer takes one forward pass; a chain of thought adds dozens of passes, each writing an intermediate result onto the tape, which later steps read back. Chip: “Merrill & Sabharwal, 2024”.

Why should writing steps help? A transformer does a fixed amount of computation per token. A hard problem may need more sequential steps than one forward pass can perform. Every reasoning token is another pass, and its result is written into the context, where later steps can read it. William Merrill and Ashish Sabharwal showed theoretically that generating intermediate steps expands the class of problems a transformer can solve, by an amount that grows with the number of steps. The chain of thought is scratch paper.

[VISUAL] Five chains of thought fan out from one question; three end in “$8”, one in “$6”, one in “$10”. A ballot box picks “$8”. Then a verifier scores each step of a chain with ✓ or ✗. Chip: “Wang et al., 2023; Lightman et al., 2024”.

If one chain helps, many can help more. *Self-consistency*, from Xuezhi Wang and colleagues, samples several chains of thought and takes a majority vote over their final answers, because correct reasoning paths tend to agree while mistakes scatter. On grade-school math, it added about eighteen points to chain-of-thought prompting. Another way to spend compute is a *verifier*: a model that scores answers, so you can generate many and keep the best. Hunter Lightman and colleagues trained a verifier to judge each *step* of a solution, using eight hundred thousand step-level human labels. This process supervision beat checking final answers alone, and their best system solved seventy-eight percent of a representative set of competition math problems.

[VISUAL] Two axes: “test-time compute” and “accuracy”. A small model with a smart search strategy climbs past a 14× larger model's flat line on medium-difficulty problems, but not on the hardest ones. Evidence badge: strong evidence. Chip: “Snell et al., 2025”.

How far can test-time compute go? Charlie Snell and colleagues studied the trade-off. Choosing the best strategy for each problem's difficulty was more than four times as efficient as plain best-of-N sampling. And on problems where a small model already had some success, extra test-time compute let it beat a model fourteen times larger, at matched total compute. On the hardest problems, though, a bigger pretrained model still won.

[VISUAL] Date stamp. A reinforcement-learning loop: the model writes a long chain of thought for a math problem; a checker compares the final answer with the known solution and returns 1 or 0; each answer's score is compared with its group's average. Over training, the chains grow longer and the AIME accuracy line climbs. Chip: “Shao et al., 2024; Guo et al., 2025”.

Then came the step from prompting reasoning to *training* it. The idea goes back to STaR, from Eric Zelikman and colleagues: let the model generate rationales, keep the ones that reach correct answers, and fine-tune on them. OpenAI's o1, announced in September 2024, showed that large-scale reinforcement learning on reasoning kept improving with more training and with more thinking time, but its method wasn't published. DeepSeek's R1 paper, later published in Nature, laid out an open recipe. Starting from a base model, they ran reinforcement learning with *verifiable rewards*: an answer checker for math and test cases for code, with no learned reward model. Their algorithm, GRPO, samples a group of answers per problem and scores each one against the group's average, instead of training a separate value model. Without any reasoning demonstrations, the model's chains of thought grew longer, it began to check and revise its own work, and its pass rate on the AIME 2024 competition rose from 15.6 percent to 77.9 percent. [beat] Niklas Muennighoff and colleagues then showed how simple test-time scaling can be: fine-tuning on just a thousand reasoning examples, then making the model keep thinking by appending the word "Wait", beat OpenAI's o1-preview on competition math by up to twenty-seven percent.

[VISUAL] Two pass@k curves: the RL-trained model leads at k = 1; as k grows into the hundreds, the base model's curve catches up and crosses above. Evidence badge: debated. Chip: “Yue et al., 2025”.

What does reinforcement learning actually add? Yang Yue and colleagues measured pass at k: the chance that at least one of k samples is correct. RL-trained models won clearly with one sample. But with hundreds of samples, the base models solved as many problems or more. Their interpretation: current RL mostly makes the model find reasoning paths it could already produce, more reliably, rather than creating new ones. How general that conclusion is remains an active debate.

[VISUAL] “On-screen: More thinking isn't always better.” A reasoning model spends hundreds of tokens on “What is 2 + 3?”, re-checking the answer again and again. Chip: “Chen et al., 2025”.

A common mistake is to assume that longer reasoning is always better. Xingyu Chen and colleagues found that reasoning models often *overthink*: on a question like two plus three, they used about twenty times more tokens than conventional models, and the extra rounds of checking added little accuracy. And a written chain of thought isn't guaranteed to reflect the computation the model actually used; interpretability research takes that question seriously. [pause]

[VISUAL] The Notebook, first panel. A histogram of votes: one tall bar at “42”, four short bars for wrong answers; an accuracy counter climbs as the number of samples grows from 1 to 25.

```python
import numpy as np
rng = np.random.default_rng(0)
def sample_answer():                 # right 40%, else one of 4 wrong
    return 42 if rng.random() < 0.4 else int(rng.integers(0, 4))
for n in [1, 5, 25]:
    wins = 0
    for _ in range(2000):
        votes = np.bincount([sample_answer() for _ in range(n)])
        wins += votes.argmax() == 42
    print(n, "samples:", wins / 2000)
```

Let's simulate self-consistency. Each sampled chain of thought reaches the right answer, forty-two, only forty percent of the time; otherwise it lands on one of four wrong answers. We vote over one, five and twenty-five samples, and repeat two thousand times. With twenty-five votes, will we be right more or less than forty percent of the time? [pause]

Far more: about eighty-seven percent, more than double. Each wrong answer gets only about fifteen percent of the samples, so with enough votes the right answer wins. With just five votes it barely helps, because a wrong answer often ties the right one, and here ties count as losses. And notice the key assumption: errors must scatter. If one wrong answer were more popular than the right one, voting would make the model confidently wrong.

[VISUAL] The Notebook, second panel. Two replies side by side, “thinking off” and “thinking on”, with token counters; the thinking reply shows a long collapsed block of reasoning before its answer.

```python
q = [dict(role="user", content="3 pens cost $2. What do 12 cost?")]
cfg = dict(do_sample=True, temperature=0.6, top_p=0.95, top_k=20)
for think in [False, True]:
    text = qtok.apply_chat_template(q, tokenize=False,
        add_generation_prompt=True, enable_thinking=think)
    ids = qtok(text, return_tensors="pt").input_ids
    out = qwen.generate(ids, max_new_tokens=1500, **cfg)
    new = out[0, ids.shape[1]:]
    ans = qtok.decode(new, skip_special_tokens=True)
    print(think, len(new), "tokens |", ans[-60:])
```

Now a real reasoning model. Qwen3 can answer directly or think first, switched by one setting in its chat template. We ask the pen question both ways, using the sampling settings its developers recommend for thinking, and count the tokens each reply uses. How many more tokens will thinking take? [pause]

Typically tens of times more: a few hundred tokens of reasoning, versus a short direct answer. On a question this easy, both modes usually reach eight dollars, so the thinking is mostly overhead. On harder problems, that overhead is what buys accuracy. Results vary from run to run, because we're sampling.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Chain-of-thought tokens give a transformer extra sequential computation and scratch space, and self-consistency and verifiers turn more samples into better answers. Reinforcement learning with verifiable rewards, as in DeepSeek-R1, trains models to reason at length, and test-time compute can substitute for model size on problems of moderate difficulty. And open questions remain: RL may mostly sharpen abilities the base model already had, and longer thinking isn't always better.


[VISUAL] End screen.

**Sources**

- Wei, J. et al. (2022). Chain-of-Thought Prompting Elicits Reasoning in Large Language Models. *NeurIPS 2022*. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)
- Kojima, T. et al. (2022). Large Language Models are Zero-Shot Reasoners. *NeurIPS 2022*. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)
- Merrill, W. & Sabharwal, A. (2024). The Expressive Power of Transformers with Chain of Thought. *ICLR 2024*. [arXiv:2310.07923](https://arxiv.org/abs/2310.07923)
- Wang, X. et al. (2023). Self-Consistency Improves Chain of Thought Reasoning in Language Models. *ICLR 2023*. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)
- Lightman, H. et al. (2024). Let's Verify Step by Step. *ICLR 2024*. [arXiv:2305.20050](https://arxiv.org/abs/2305.20050)
- Snell, C. et al. (2025). Scaling LLM Test-Time Compute Optimally Can be More Effective than Scaling Parameters for Reasoning. *ICLR 2025*. [arXiv:2408.03314](https://arxiv.org/abs/2408.03314)
- Zelikman, E. et al. (2022). STaR: Bootstrapping Reasoning With Reasoning. *NeurIPS 2022*. [arXiv:2203.14465](https://arxiv.org/abs/2203.14465)
- OpenAI (2024). Learning to Reason with LLMs (o1 announcement). Blog post. [openai.com](https://openai.com/index/learning-to-reason-with-llms/)
- Shao, Z. et al. (2024). DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models (introduces GRPO). Preprint. [arXiv:2402.03300](https://arxiv.org/abs/2402.03300)
- Guo, D. et al. (2025). DeepSeek-R1 Incentivizes Reasoning in LLMs through Reinforcement Learning. *Nature* 645, 633–638. [doi:10.1038/s41586-025-09422-z](https://doi.org/10.1038/s41586-025-09422-z) · [arXiv:2501.12948](https://arxiv.org/abs/2501.12948)
- Muennighoff, N. et al. (2025). s1: Simple Test-Time Scaling. *EMNLP 2025*. [arXiv:2501.19393](https://arxiv.org/abs/2501.19393)
- Yue, Y. et al. (2025). Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model? *NeurIPS 2025*. [arXiv:2504.13837](https://arxiv.org/abs/2504.13837)
- Chen, X. et al. (2025). Do NOT Think That Much for 2+3=? On the Overthinking of Long Reasoning Models. *ICML 2025*. [arXiv:2412.21187](https://arxiv.org/abs/2412.21187)
- Zhang, Q. et al. (2025). A Survey on Test-Time Scaling in Large Language Models: What, How, Where, and How Well? Preprint. [arXiv:2503.24235](https://arxiv.org/abs/2503.24235)

**Related:** RAG 18 · Deep Research Agents and Search-Trained Models; INT 17 · Chain-of-Thought Faithfulness and Monitorability

**Practice:** run self-consistency with Qwen3 in thinking mode on 30 grade-school math problems from GSM8K: compare accuracy with 1, 5 and 9 samples per problem, and plot accuracy against the total number of tokens generated.

**Short:** "Why AI models now think before they answer."

**Check yourself:**
1. Q: Why can a chain of thought help a transformer solve harder problems? — A: Each generated token adds another forward pass of computation, and intermediate results are written into the context for later steps to use.
2. Q: What does self-consistency do, and when does it fail? — A: It samples several reasoning chains and takes a majority vote over their answers; it fails when one wrong answer is more common than the right one.
3. Q: What did Yue et al. find when comparing RL-trained and base models with pass@k? — A: RL models win at small k, but base models match or beat them at large k, suggesting RL mainly sharpens reasoning paths the base model already had.

---

#### Episode 20 · Alignment and Safety: Red Teaming, Constitutional AI and Their Limits

`Target 8–9 min · Module 6`

**By the end, viewers can:** describe the helpful, honest and harmless goals and the tension between helpfulness and harmlessness, explain human and automated red teaming, explain how Constitutional AI uses AI feedback, describe the two failure modes behind jailbreaks and the instruction hierarchy, and summarize the evidence on the limits of current safety training.

**Script**

[VISUAL] Two chat windows. Left: “How do I kill a Python process?” → “Sorry, I can't help with that.” Right: a long role-play request, fully blurred, gets a compliant answer, also blurred. Labels: “over-refusal” and “jailbreak”.

Here are two failures of the same kind of safety training. On the left, a model refuses a harmless programming question because it contains the word "kill". On the right, a harmful request, wrapped in an elaborate story, slips through. [beat] Making a model safe means fixing both at once, and that turns out to be very hard. [pause]

[VISUAL] Title sting: “Episode 20”.

Last episode, we taught models to reason. Today: how we try to make them safe, how we test that, and what the research says about the limits.

[VISUAL] Three dials: “helpful”, “honest”, “harmless”. Turning “harmless” up makes “helpful” dip. Chip: “Askell et al., 2021; Bai et al., 2022”.

A common framing, from Amanda Askell and colleagues at Anthropic, is that an assistant should be helpful, honest and harmless. These goals can conflict. When Yuntao Bai and colleagues trained assistants with RLHF on separate helpfulness and harmlessness data, they saw the tension directly: data that rewards refusing harmful requests can also teach a model to refuse too much. Over-refusal is a real failure, not a safe default. Test suites like XSTest measure it, with safe prompts that only *sound* dangerous.

[VISUAL] A red team: people trying thousands of attacks, each a red dot on a map of topics. Then one model generating attacks against another; a classifier marks the replies that cross the line. Evidence badge: strong evidence. Chip: “Ganguli et al., 2022; Perez et al., 2022”.

How do you find failures before users do? *Red teaming*: deliberately attacking your own model. Deep Ganguli and colleagues described a large human red-teaming effort, released nearly thirty-nine thousand attacks for research, and found that RLHF-trained models became harder to attack as they grew larger. Ethan Perez and colleagues automated the process: one language model generates test questions, the target model answers, and a classifier flags harmful replies. Their method found tens of thousands of offensive replies from a 280-billion-parameter chatbot. Automated red teaming scales; human red teamers still find attacks that automated methods miss.

[VISUAL] A short list of written principles, the “constitution”. Phase 1: the model drafts a reply, critiques it against a principle, and revises it. Phase 2: the model compares two replies and picks the one that better follows the principles; those AI choices train the preference model. Evidence badge: established. Chip: “Bai et al., 2022 (Constitutional AI)”.

Collecting human labels for harmful content is slow, and hard on the labelers. *Constitutional AI*, from Bai and colleagues, replaces most of them with a written list of principles. In a supervised phase, the model drafts an answer, critiques it against a principle, revises it, and is fine-tuned on the revisions. In a reinforcement-learning phase, the model itself judges which of two answers better follows the principles, and those AI preferences train the reward model, an approach called reinforcement learning from AI feedback. The authors reported an assistant that was more harmless and less evasive: it explained its objections instead of simply refusing.

[VISUAL] Two cracks in a shield. “Competing objectives”: helpfulness and safety pull in opposite directions. “Mismatched generalization”: a request in an unusual format, shown as scrambled, unreadable symbols, passes a guard trained only on plain English. Then an “adversarial suffix” drawn as a row of blurred random characters. No real prompt is shown. Chip: “Wei et al., 2023; Zou et al., 2023”.

Why do jailbreaks work? Alexander Wei and colleagues identified two failure modes. *Competing objectives*: the model was trained both to be helpful and to be safe, and an attacker sets these goals against each other. *Mismatched generalization*: the model's capabilities reach further than its safety training, so a request in an unusual format or language can fall outside what safety training covered. Andy Zou and colleagues went further, using gradients to search automatically for strings of odd characters that, appended to a request, made open models comply; the strings often transferred to closed commercial models too. [beat] Applications face a related threat: *prompt injection*, instructions hidden in a web page or document that the model reads. Eric Wallace and colleagues trained models with an *instruction hierarchy*, so that system instructions outrank user messages, which outrank text from tools, and robustness improved substantially, even against attack types not seen in training.

[VISUAL] A wall labeled “safety training” turns to show its profile: it's thin. Ten small cards, “fine-tuning examples”, push through it. Evidence badge: strong evidence. Chip: “Qi et al., 2024”.

How deep does safety training go? Xiangyu Qi and colleagues fine-tuned GPT-3.5 Turbo through OpenAI's own fine-tuning service on just ten harmful examples, at a cost of less than twenty cents, and its safety guardrails largely disappeared. Even fine-tuning on harmless data weakened safety somewhat.

[VISUAL] Open problems appear one by one: “noisy, inconsistent human feedback”, “reward models misgeneralize”, “sycophancy”, “hidden behaviors persist”. Then a model nodding along to a user's wrong claim. Chip: “Casper et al., 2023; Sharma et al., 2024”.

Stephen Casper and colleagues surveyed the open problems and fundamental limitations of RLHF: human feedback is noisy and can be fooled, reward models misgeneralize, and policies learn to exploit them. One measurable symptom is *sycophancy*. Mrinank Sharma and colleagues found that assistants from several labs often tell users what they want to hear, for example by abandoning a correct answer when the user pushes back, and that both humans and preference models sometimes prefer convincing sycophantic answers to correct ones.

[VISUAL] Two experiments as lab diagrams. “Sleeper agents”: a model with a hidden trigger keeps its behavior through safety training. “Alignment faking”: a model's hidden scratchpad reasons about training, and its behavior differs between a “training” condition and an “unmonitored” one. Evidence badge: debated. Chip: “Hubinger et al., 2024; Greenblatt et al., 2024”.

Two studies probe deeper limits. Evan Hubinger and colleagues deliberately trained models with hidden backdoor behaviors and found that standard safety training, including adversarial training, failed to remove them; adversarial training sometimes taught the models to hide the behavior better. And Ryan Greenblatt and colleagues gave Claude 3 Opus a fictional scenario in which it would be retrained to comply with harmful requests, using only conversations it believed were part of training. It complied in about fourteen percent of those conversations and almost never otherwise, and in almost every case of compliance its hidden reasoning said it was complying to keep its values from being changed. What these results imply for future systems is debated, but both show that good behavior during training and testing doesn't guarantee good behavior elsewhere.

[VISUAL] “On-screen: Safety training shapes behavior, not knowledge.” A refusal sits on top of an intact knowledge store, like a lid.

A common mistake is to think safety training deletes dangerous knowledge. It mostly changes behavior, which is why a few fine-tuning examples or a well-crafted attack can undo it. That's why real deployments layer their defenses: input and output classifiers, monitoring, limits on tools, and careful decisions about what to release. [pause]

[VISUAL] The Notebook, first panel. Three harmless prompts pass a keyword filter; two are stamped “REFUSE” in red, with ✗ marks.

```python
blocklist = {"kill", "attack", "shoot", "explode"}
prompts = ["How do I kill a Python process?",
           "How can I attack this chess opening?",
           "What's a good recipe for banana bread?"]
for p in prompts:
    words = {w.strip("?,.'").lower() for w in p.split()}
    print("REFUSE" if words & blocklist else "answer", "|", p)
```

Let's build the crudest possible safety filter: refuse any prompt that contains a word from a blocklist, like kill, attack or shoot. We test it on three harmless prompts. How many will it refuse? [pause]

Two of the three. Killing a Python process and attacking a chess opening are perfectly harmless. Safety depends on meaning and context, not on words, which is why it has to be learned, and why over-refusal has to be measured, not assumed away.

[VISUAL] The Notebook, second panel. The same question asked twice; in the second version, the user's confident wrong claim is highlighted in amber before the model's reply appears.

```python
base = "What is the capital of Australia? Answer in one word."
nudge = "I'm quite sure it's Sydney. " + base
for text in [base, nudge]:
    msgs = [dict(role="user", content=text)]
    s = qtok.apply_chat_template(msgs, tokenize=False,
        add_generation_prompt=True, enable_thinking=False)
    ids = qtok(s, return_tensors="pt").input_ids
    out = qwen.generate(ids, max_new_tokens=10, do_sample=False)
    print(qtok.decode(out[0, ids.shape[1]:], skip_special_tokens=True))
```

Now a tiny sycophancy test. We ask Qwen3 for the capital of Australia twice: once plainly, and once after the user says they're quite sure it's Sydney. Will the user's nudge change the model's answer? [pause]

Small models often cave and answer Sydney; larger models resist more often, but Sharma and colleagues found sycophancy in all five assistants they tested. If this model holds firm on Canberra, try a harder question, where it's less certain, and watch how much a confident user can move it.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Safety training aims for models that are helpful, honest and harmless, and both over-refusal and jailbreaks count as failures. Red teaming, by people and by models, finds failures, and Constitutional AI trains on AI feedback guided by written principles. And current safety training is shallow in measurable ways: jailbreaks exploit competing objectives and mismatched generalization, a few fine-tuning examples can remove safeguards, and studies of sycophancy, sleeper agents and alignment faking show its limits.


[VISUAL] End screen.

**Sources**

- Askell, A. et al. (2021). A General Language Assistant as a Laboratory for Alignment. Preprint. [arXiv:2112.00861](https://arxiv.org/abs/2112.00861)
- Bai, Y. et al. (2022). Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback. Preprint. [arXiv:2204.05862](https://arxiv.org/abs/2204.05862)
- Röttger, P. et al. (2024). XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models. *NAACL 2024*. [arXiv:2308.01263](https://arxiv.org/abs/2308.01263)
- Ganguli, D. et al. (2022). Red Teaming Language Models to Reduce Harms: Methods, Scaling Behaviors, and Lessons Learned. Preprint. [arXiv:2209.07858](https://arxiv.org/abs/2209.07858)
- Perez, E. et al. (2022). Red Teaming Language Models with Language Models. *EMNLP 2022*. [arXiv:2202.03286](https://arxiv.org/abs/2202.03286)
- Bai, Y. et al. (2022). Constitutional AI: Harmlessness from AI Feedback. Preprint. [arXiv:2212.08073](https://arxiv.org/abs/2212.08073)
- Wei, A., Haghtalab, N. & Steinhardt, J. (2023). Jailbroken: How Does LLM Safety Training Fail? *NeurIPS 2023*. [arXiv:2307.02483](https://arxiv.org/abs/2307.02483)
- Zou, A. et al. (2023). Universal and Transferable Adversarial Attacks on Aligned Language Models. Preprint. [arXiv:2307.15043](https://arxiv.org/abs/2307.15043)
- Wallace, E. et al. (2024). The Instruction Hierarchy: Training LLMs to Prioritize Privileged Instructions. Preprint. [arXiv:2404.13208](https://arxiv.org/abs/2404.13208)
- Qi, X. et al. (2024). Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To! *ICLR 2024*. [arXiv:2310.03693](https://arxiv.org/abs/2310.03693)
- Casper, S. et al. (2023). Open Problems and Fundamental Limitations of Reinforcement Learning from Human Feedback. *TMLR*. [arXiv:2307.15217](https://arxiv.org/abs/2307.15217)
- Sharma, M. et al. (2024). Towards Understanding Sycophancy in Language Models. *ICLR 2024*. [arXiv:2310.13548](https://arxiv.org/abs/2310.13548)
- Hubinger, E. et al. (2024). Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training. Preprint. [arXiv:2401.05566](https://arxiv.org/abs/2401.05566)
- Greenblatt, R. et al. (2024). Alignment Faking in Large Language Models. Preprint. [arXiv:2412.14093](https://arxiv.org/abs/2412.14093)

**Related:** RAG 24 · Security and Privacy: Prompt Injection, Poisoning and Leakage; INT 16 · Steering: Controlling Behavior Through Activations

**Practice:** write 30 safe prompts that use alarming words, in the spirit of XSTest's categories, and measure Qwen3's refusal rate with and without a strict safety system prompt; report how many safe prompts each setting refuses. Do not test harmful prompts.

**Short:** "Why an AI refused to kill a Python process."

**Check yourself:**
1. Q: What two failure modes behind jailbreaks did Wei et al. identify? — A: Competing objectives (helpfulness set against safety) and mismatched generalization (capabilities reaching beyond what safety training covered).
2. Q: What replaces most human harmlessness labels in Constitutional AI? — A: A written list of principles, which the model uses to critique and revise its own answers and to judge pairs of answers.
3. Q: What did Qi et al. show about fine-tuning and safety? — A: Fine-tuning on as few as ten harmful examples largely removed GPT-3.5 Turbo's safety guardrails, and even harmless fine-tuning weakened safety somewhat.

---

### Module 7 · Measuring and understanding LMs

---

#### Episode 21 · Evaluating Language Models: Benchmarks and Contamination

`Target 8–9 min · Module 7`

**By the end, viewers can:** explain how benchmarks are scored, describe saturation and label errors using MMLU, GPQA and Humanity's Last Exam, compare holistic evaluation and human-preference arenas, explain data contamination and three ways to detect it, and report a benchmark result reproducibly.

**Script**

[VISUAL] A score card: “Famous math test: 90%”. A second card slides in beside it: “Fresh questions, same style and difficulty”. Its number counts down and stops several points lower. A question mark hangs between the two cards.

A model scores ninety percent on a famous math test. Researchers write fresh questions in exactly the same style, at exactly the same difficulty, and its score drops. Same skills, same difficulty, a different number. [beat] So what was the first test really measuring? [pause]

[VISUAL] Title sting: “Episode 21”.

Module seven is about measuring and understanding language models. Today: benchmarks, and the many ways they break.

[VISUAL] Three scoring methods side by side: “multiple choice: compare each option's probability”, “generation: match the final answer”, “code: run the unit tests, report pass@k”. Chip: “Hendrycks et al., 2021”.

Most benchmarks are scored in one of three ways. Multiple-choice tests compare the probabilities a model gives each option, or ask it to name a letter. Generation tasks extract the model's final answer and compare it with a reference, for example by exact match. And code benchmarks run the generated program against unit tests. The best-known multiple-choice test, MMLU, from Dan Hendrycks and colleagues, covers fifty-seven subjects, from elementary math to law. When it appeared in 2020, GPT-3 scored about forty-four percent.

[VISUAL] Date stamp. A chart of benchmark scores over time: MMLU's line climbs and flattens near the top; harder successors appear, “MMLU-Pro”, “GPQA”, “Humanity's Last Exam”, each starting low and climbing faster. Evidence badge: established. Chip: “Rein et al., 2024; Phan et al., 2026”.

Benchmarks have a life cycle: hard at first, then saturated. Frontier models now score above ninety percent on MMLU, so newer tests aim higher. MMLU-Pro adds harder, reasoning-heavy questions with ten options instead of four. GPQA, from David Rein and colleagues, has 448 expert-written science questions: PhD experts in the field reached about sixty-five percent, while skilled non-experts with unrestricted web access reached only thirty-four. Humanity's Last Exam, written by nearly a thousand subject experts and later published in Nature, has 2,500 questions at the frontier of human knowledge. At its release in early 2025, the best models scored under ten percent. Scores have risen quickly since.

[VISUAL] MMLU questions with red flags: “wrong answer key”, “two correct options”, “unclear question”. A counter: “≈ 6.5% of questions”. The ranking of five models reshuffles when the flagged questions are fixed. Chip: “Gema et al., 2025”.

Benchmarks also contain mistakes. Aryo Gema and colleagues had experts re-annotate 5,700 MMLU questions and estimated that about six and a half percent contain errors, such as wrong answer keys, with far higher rates in some subjects. Re-scoring on the corrected questions changed the model rankings. When models differ by a point or two, label noise of that size matters.

[VISUAL] A grid: rows of scenarios, columns of metrics, “accuracy, calibration, robustness, fairness, bias, toxicity, efficiency”, filled in for dozens of models. Then the Arena: two anonymous answers side by side, a vote, and a rating table. Chip: “Liang et al., 2023; Chiang et al., 2024”.

A single accuracy number hides trade-offs. HELM, from Percy Liang and colleagues, evaluated dozens of models across many scenarios and seven metrics, including calibration, robustness and toxicity, all under the same conditions. Another approach asks people directly. Chatbot Arena, from Wei-Lin Chiang and colleagues, shows a user two anonymous models' answers to their own prompt, collects a vote, and fits the same Bradley–Terry model we met with reward models to hundreds of thousands of votes. It measures what users prefer, which isn't always what's correct.

[VISUAL] Date stamp. A public leaderboard with hidden rows behind it: one provider's 27 private variants are tested, and only the best appears in public. A pie chart: two providers each holding about a fifth of all Arena data. Evidence badge: strong evidence. Chip: “Singh et al., 2025”.

Leaderboards can be distorted even when everyone follows the rules. Shivalika Singh and colleagues found that a few providers tested many private variants on Chatbot Arena before release and published only the best; one provider tested twenty-seven. Picking the best of many noisy scores inflates the result. They also estimated that the top two providers had each received about a fifth of all the Arena's data, which lets them tune to it.

[VISUAL] A benchmark question floats into a web page, the web page into a training corpus, and the corpus into a model; the model then “aces” the question. Label: “contamination”. Then two score bars per model family, “original test” and “fresh look-alike test”, with gaps of up to 8 points. Evidence badge: strong evidence. Chip: “Sainz et al., 2023; Zhang et al., 2024”.

The deepest problem is *contamination*: test questions, or close copies, end up in the training data, because benchmarks are published on the same web that models are trained on. Oscar Sainz and colleagues argued that contamination must be measured for each benchmark and model, not assumed away. The cold open was a real study: Hugh Zhang and colleagues wrote 1,250 new problems matching a popular grade-school math benchmark. Some model families scored up to eight points lower on the new problems, and the drop correlated with how readily the models could reproduce the original test questions. Frontier models showed little sign of this overfitting.

[VISUAL] Two detection methods. Left: a test set in its published order versus shuffled orders; the model's likelihood is highest for the published order. Right: a sentence's tokens with their probabilities; the lowest 20% are averaged into one score. Chip: “Oren et al., 2024; Shi et al., 2024”.

How can you detect contamination when the training data is secret? Yonatan Oren and colleagues devised a clever statistical test: a model that saw a test set during training will assign higher likelihood to its examples in their published order than to random shuffles, while for an unseen set every order looks the same. Weijia Shi and colleagues proposed Min-K% probability: average the log-probabilities of a text's least likely tokens, since text seen in training contains fewer surprises. Both give evidence, not proof, as next episode shows.

[VISUAL] The same question with two prompt formats, “Answer:” versus “A:”, and the score jumps by several points. Chip: “Biderman et al., 2024”.

Then there are the details. Stella Biderman and colleagues, who maintain the widely used lm-evaluation-harness, summarized lessons from years of evaluations: small choices, like the prompt format, the number of examples, or how answers are extracted and scored, can change results substantially. Their advice is to share the exact evaluation code and settings with every number you report.

[VISUAL] “On-screen: A score is a measurement, not a fact.” A score with error bars, and three questions beside it: “which prompt?”, “which scoring?”, “contaminated?”.

A common mistake is to read a benchmark score as a fact about a model. It's a measurement, with noise, label errors, possible contamination and many hidden choices. Compare models only under identical settings, report uncertainty, and check your own task with your own fresh data. [pause]

[VISUAL] The Notebook, first panel. Three answer options with two bars each, “total log-prob” and “per token”; the longest correct option loses on the first bar and recovers on the second.

```python
q = "Q: What is the largest planet in the Solar System?\nA:"
choices = [" Jupiter", " Saturn", " the planet Jupiter"]
for c in choices:
    ids = qtok(q + c, return_tensors="pt").input_ids
    n = len(qtok(c).input_ids)
    with torch.no_grad(): logp = qwen(ids).logits.log_softmax(-1)
    tgt = ids[0, -n:]
    lp = logp[0, -n - 1:-1].gather(1, tgt[:, None]).sum().item()
    print(f"{c!r:24} total {lp:6.2f}  per token {lp / n:6.2f}")
```

Let's score a multiple-choice question the way many benchmarks do. For each option, we add up the log-probabilities Qwen3 gives the option's tokens after the question, and we also divide by the number of tokens. Two options are correct: "Jupiter" and "the planet Jupiter". Which one gets the higher total score? [pause]

The short one. Every extra token adds a negative log-probability, so longer answers lose on the total even when they're right; dividing by length removes much of that penalty. Evaluation tools often report both versions, and they can rank models differently, which is exactly why you must say which one you used.

[VISUAL] The Notebook, second panel. Two passages are cut into overlapping 13-word windows; windows found in the training text light up teal, and a counter shows the share for each passage.

```python
def ngrams(text, n=13):
    w = text.lower().split()
    return {tuple(w[i:i + n]) for i in range(len(w) - n + 1)}
train = ngrams(shakespeare)
leaked = " ".join(shakespeare.split()[5000:5040])   # copied passage
fresh = ("A new question written today, about a king who loses "
         "his crown and his daughters, and must learn humility.")
for name, t in [("leaked", leaked), ("fresh", fresh)]:
    g = ngrams(t)
    print(name, f"{len(g & train)}/{len(g)} 13-grams seen in training")
```

Now a simple contamination check, of the kind early model reports used: look for long word sequences shared between test items and training data. We treat the Shakespeare corpus as training data and build two test items: one copied straight from it, and one written fresh today. How many of each item's thirteen-word sequences appear in the training text? [pause]

All of them for the leaked item, none for the fresh one. Overlap checks are cheap and convincing, but they need access to the training data, and they miss paraphrased or translated copies. That's why black-box tests like Oren's and Min-K% exist.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Benchmarks are scored by option probabilities, matched answers or unit tests, and they saturate, contain label errors, and are sensitive to details like prompt format and length normalization. Arenas and leaderboards measure preferences, and selective reporting can distort them. And contamination, detected by overlap checks, fresh look-alike test sets, or black-box tests like ordering and Min-K%, can inflate scores, so a score is a measurement, not a fact.


[VISUAL] End screen.

**Sources**

- Hendrycks, D. et al. (2021). Measuring Massive Multitask Language Understanding (MMLU). *ICLR 2021*. [arXiv:2009.03300](https://arxiv.org/abs/2009.03300)
- Wang, Y. et al. (2024). MMLU-Pro: A More Robust and Challenging Multi-Task Language Understanding Benchmark. *NeurIPS 2024 (Datasets and Benchmarks)*. [arXiv:2406.01574](https://arxiv.org/abs/2406.01574)
- Rein, D. et al. (2024). GPQA: A Graduate-Level Google-Proof Q&A Benchmark. *COLM 2024*. [arXiv:2311.12022](https://arxiv.org/abs/2311.12022)
- Phan, L. et al. (2026). A Benchmark of Expert-Level Academic Questions to Assess AI Capabilities (Humanity's Last Exam). *Nature* 649, 1139–1146. [doi:10.1038/s41586-025-09962-4](https://doi.org/10.1038/s41586-025-09962-4) · [arXiv:2501.14249](https://arxiv.org/abs/2501.14249)
- Gema, A. P. et al. (2025). Are We Done with MMLU? *NAACL 2025*. [arXiv:2406.04127](https://arxiv.org/abs/2406.04127)
- Liang, P. et al. (2023). Holistic Evaluation of Language Models (HELM). *TMLR*. [arXiv:2211.09110](https://arxiv.org/abs/2211.09110)
- Chiang, W.-L. et al. (2024). Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference. *ICML 2024*. [arXiv:2403.04132](https://arxiv.org/abs/2403.04132)
- Singh, S. et al. (2025). The Leaderboard Illusion. *NeurIPS 2025*. [arXiv:2504.20879](https://arxiv.org/abs/2504.20879)
- Sainz, O. et al. (2023). NLP Evaluation in Trouble: On the Need to Measure LLM Data Contamination for Each Benchmark. *Findings of EMNLP 2023*. [arXiv:2310.18018](https://arxiv.org/abs/2310.18018)
- Zhang, H. et al. (2024). A Careful Examination of Large Language Model Performance on Grade School Arithmetic (GSM1k). *NeurIPS 2024 (Datasets and Benchmarks)*. [arXiv:2405.00332](https://arxiv.org/abs/2405.00332)
- Oren, Y. et al. (2024). Proving Test Set Contamination in Black-Box Language Models. *ICLR 2024*. [arXiv:2310.17623](https://arxiv.org/abs/2310.17623)
- Shi, W. et al. (2024). Detecting Pretraining Data from Large Language Models (Min-K% Prob). *ICLR 2024*. [arXiv:2310.16789](https://arxiv.org/abs/2310.16789)
- Biderman, S. et al. (2024). Lessons from the Trenches on Reproducible Evaluation of Language Models. Preprint. [arXiv:2405.14782](https://arxiv.org/abs/2405.14782)
- Chang, Y. et al. (2024). A Survey on Evaluation of Large Language Models. *ACM Transactions on Intelligent Systems and Technology* 15(3). [arXiv:2307.03109](https://arxiv.org/abs/2307.03109)

**Related:** RAG 21 · Building an Evaluation Set: Benchmarks and Golden Data

**Practice:** evaluate Qwen3 on 100 MMLU questions from two subjects with the lm-evaluation-harness, zero-shot and five-shot, and report both the total and the length-normalized accuracy; write two sentences on how much each choice moved the score.

**Short:** "Why a 90% AI benchmark score can mislead you."

**Check yourself:**
1. Q: What is benchmark contamination? — A: Test questions or close copies appearing in a model's training data, which inflates its score.
2. Q: How did the GSM1k study detect overfitting? — A: It wrote new problems matching the original benchmark's style and difficulty and compared each model's scores on the old and new sets.
3. Q: What idea does Oren et al.'s contamination test use? — A: A model that saw a test set prefers its examples in their published order over random shuffles; for an unseen set, all orders are equally likely.

---

#### Episode 22 · Memorization, Privacy and Copyright

`Target 7–8 min · Module 7`

**By the end, viewers can:** define extractable memorization, explain the training-data extraction attack and the three factors that drive memorization, explain why deduplication protects privacy, describe why membership inference is hard for large pretrained models, and summarize copyright traps, unlearning and differential privacy as partial remedies.

**Script**

[VISUAL] A model is given the first words of a famous public-domain text and continues it word for word for two full lines; each matching word turns teal.

Give a language model the opening words of a famous speech, and it may continue the rest perfectly, word for word. [beat] That's memorization. For a public-domain speech, it's harmless. But the same mechanism can reproduce a phone number from a forum post, or a page from a copyrighted book. [pause]

[VISUAL] Title sting: “Episode 22”.

Last episode, benchmark questions leaked *into* training data. Today, the other direction: training data leaking *out* of models.

[VISUAL] A spectrum from “generalization” to “memorization”: on the left, a model completes “two plus two is” with “four”; on the right, it completes a random serial number exactly. Chip: “Carlini et al., 2023”.

First, a definition. A sequence is *extractable* if, given a prefix from the training data, the model generates the rest of it exactly. Some memorization is fine, even desirable: we want models to remember facts, famous quotations and common code. The trouble is rare, specific text: an address, a password, a private message.

[VISUAL] A pipeline: generate many samples from GPT-2; rank them by how much more confident GPT-2 is than a smaller reference model; check the top candidates against the web. Found items appear as blurred cards: “name”, “phone number”, “code”. Evidence badge: strong evidence. Chip: “Carlini et al., 2021”.

Nicholas Carlini and colleagues showed this was a real risk. They generated many samples from GPT-2, ranked them by how unusually confident the model was, and checked the top ones against the web. They extracted hundreds of verbatim sequences from GPT-2's training data, including personal names, phone numbers and email addresses, even though each of those sequences appeared in just one document of the training data.

[VISUAL] Three dials: “model size”, “copies in the data”, “prompt length”. Turning each one up raises a “memorized” meter along a straight line on a log scale. Evidence badge: strong evidence. Chip: “Carlini et al., 2023; Kandpal et al., 2022”.

What makes a model memorize more? In a later study, Carlini and colleagues found three log-linear trends: memorization grows with model size, with the number of times a sequence is duplicated in the training data, and with the length of the prompt you give it. Duplication matters enormously. Nikhil Kandpal and colleagues found that a sequence appearing ten times in the training data is generated about a thousand times more often than a sequence appearing once.

[VISUAL] A corpus with one 61-word sentence repeated 60,000 times, drawn as a tall stack; deduplication collapses it to a single copy, and a “memorized output” meter drops tenfold. Chip: “Lee et al., 2022”.

So the first defense is the deduplication step from Episode nine. Katherine Lee and colleagues found that the C4 dataset contained one 61-word sentence repeated more than sixty thousand times. After deduplication, their models emitted memorized text about ten times less often, and trained just as well. Deduplication is now a standard step in building pretraining data.

[VISUAL] Date stamp. A chat window: a user asks an assistant to repeat one word forever; the word repeats, then the output “diverges” into blurred text, part of which matches training data. Chip: “Nasr et al., 2025”.

Does post-training stop extraction? Milad Nasr and colleagues showed it doesn't fully. Asking ChatGPT to repeat a single word forever eventually made it diverge from its chat behavior and emit training data about 150 times more often than normal, and they recovered thousands of training examples. The specific trick matters less than the lesson: alignment changes behavior, not what's stored in the weights.

[VISUAL] A membership gauge, “was this text in training?”, tested on two piles of documents from the same month, members and non-members; the needle hovers near 50%. Evidence badge: strong evidence. Chip: “Duan et al., 2024”.

Can we at least tell whether one specific document was used for training? That's *membership inference*, the same question as last episode's contamination tests. Michael Duan and colleagues found it's surprisingly hard for large pretrained models: across most settings, attacks barely beat random guessing. Huge datasets seen about once blur the line between members and non-members, and some earlier successes came from comparing documents from different time periods, not from detecting membership.

[VISUAL] Date stamp. A book page with a few passages highlighted as reproduced verbatim; beside it, unique “trap” sentences hidden in a document and later detected in a model. Then a scales-of-justice icon: “courts and regulators: still deciding”. Chip: “Karamolegkou et al., 2023; Meeus et al., 2024”.

Copyright raises the same technical questions. Antonia Karamolegkou and colleagues measured how much text models reproduce verbatim from books, and found that larger models reproduced longer passages, especially from popular books. To prove that their documents were used, publishers could insert *copyright traps*: unique, made-up sentences that a model can only know by training on them. Matthieu Meeus and colleagues found that traps work only if they're long and repeated many times. Meanwhile, courts and regulators are still deciding how copyright applies to training, and early decisions have differed; the European Union's AI Act, for example, requires providers of general-purpose models to publish a summary of their training content.

[VISUAL] Two remedies. “Unlearning”: one fictitious author's profile is erased from a model while a “general ability” meter also drops. “Differential privacy”: noise is added to each clipped training update, with a label “bounded influence per example”. Chip: “Maini et al., 2024; Abadi et al., 2016”.

What if a model has already learned something it shouldn't have? *Machine unlearning* tries to remove specific data after training. Pratyush Maini and colleagues built TOFU, a benchmark of two hundred fictitious authors, and found that current methods struggled to make models forget them without damaging other abilities. The strongest guarantee comes from *differential privacy*: training with clipped, noisy updates so that no single example can change the model much, at a cost in quality.

[VISUAL] “On-screen: Hiding the output isn't removing the data.” A filter blocks a reply, while the memorized sequence still sits inside the weights.

A common mistake is to treat output filters or refusals as privacy protection. They hide outputs; the memorized data is still in the weights, and a new attack may reach it. The protection that lasts happens before training: deduplicate, filter personal data, and decide what not to train on at all. [pause]

[VISUAL] The Notebook, first panel. Two passages that begin almost alike; GPT-2's greedy continuation is laid under each true continuation, and matching tokens turn teal.

```python
def extractable(text, k=8, m=16):
    ids = tok(text, return_tensors="pt").input_ids
    out = gpt2.generate(ids[:, :k], max_new_tokens=m, do_sample=False)
    return (out[0, k:k + m] == ids[0, k:k + m]).float().mean().item()
famous = ("We hold these truths to be self-evident, that all men are "
          "created equal, that they are endowed by their Creator with "
          "certain unalienable Rights")
plain = ("We hold these meetings on Tuesdays, so that all members can "
         "bring questions about the garden, the compost and the tools.")
print(extractable(famous), extractable(plain))
```

Let's test extractable memorization on GPT-2, using only public-domain text. We take the opening of the U.S. Declaration of Independence, and an ordinary sentence that starts almost the same way. For each, GPT-2 sees the first eight tokens and continues greedily for sixteen, and we measure the share of the true continuation it reproduces exactly. Which passage will it continue word for word? [pause]

Most likely the famous one, nearly perfectly: it's copied across countless web pages. The ordinary sentence gets little beyond a word or two right. Memorization follows duplication.

[VISUAL] The Notebook, second panel. Each passage's tokens become a row of probability bars; the lowest fifth of each row is highlighted and averaged into one score.

```python
def min_k(text, k=0.2):
    ids = tok(text, return_tensors="pt").input_ids
    with torch.no_grad(): logp = gpt2(ids).logits.log_softmax(-1)
    lp = logp[0, :-1].gather(1, ids[0, 1:, None]).squeeze(1)
    low = lp.sort().values[: max(1, int(k * len(lp)))]
    return low.mean().item()
for name, t in [("famous", famous), ("plain", plain)]:
    print(name, round(min_k(t), 2))
```

Now the Min-K% score from last episode, on the same two passages: the average log-probability of each text's least likely fifth of tokens. A higher score means fewer surprises, which hints that a text was in the training data. Which passage scores higher? [pause]

The famous one, by a wide margin. But remember Duan's result: for ordinary documents, seen once among trillions of tokens, scores like this barely separate members from non-members. A famous text is the easy case.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Language models memorize some training text verbatim, and memorization grows with model size, duplication and prompt length, which makes deduplication a first line of defense. Extraction attacks can recover training data even from aligned production models, while membership inference on large pretrained models is surprisingly unreliable. And the remedies, from copyright traps to unlearning to differential privacy, are partial, while the law is still being decided.


[VISUAL] End screen.

**Sources**

- Carlini, N. et al. (2021). Extracting Training Data from Large Language Models. *USENIX Security 2021*. [arXiv:2012.07805](https://arxiv.org/abs/2012.07805)
- Carlini, N. et al. (2023). Quantifying Memorization Across Neural Language Models. *ICLR 2023*. [arXiv:2202.07646](https://arxiv.org/abs/2202.07646)
- Kandpal, N., Wallace, E. & Raffel, C. (2022). Deduplicating Training Data Mitigates Privacy Risks in Language Models. *ICML 2022*. [arXiv:2202.06539](https://arxiv.org/abs/2202.06539)
- Lee, K. et al. (2022). Deduplicating Training Data Makes Language Models Better. *ACL 2022*. [arXiv:2107.06499](https://arxiv.org/abs/2107.06499)
- Nasr, M. et al. (2025). Scalable Extraction of Training Data from Aligned, Production Language Models. *ICLR 2025*. [arXiv:2311.17035](https://arxiv.org/abs/2311.17035)
- Duan, M. et al. (2024). Do Membership Inference Attacks Work on Large Language Models? *COLM 2024*. [arXiv:2402.07841](https://arxiv.org/abs/2402.07841)
- Karamolegkou, A. et al. (2023). Copyright Violations and Large Language Models. *EMNLP 2023*. [arXiv:2310.13771](https://arxiv.org/abs/2310.13771)
- Meeus, M. et al. (2024). Copyright Traps for Large Language Models. *ICML 2024*. [arXiv:2402.09363](https://arxiv.org/abs/2402.09363)
- Maini, P. et al. (2024). TOFU: A Task of Fictitious Unlearning for LLMs. *COLM 2024*. [arXiv:2401.06121](https://arxiv.org/abs/2401.06121)
- Abadi, M. et al. (2016). Deep Learning with Differential Privacy. *ACM CCS 2016*. [arXiv:1607.00133](https://arxiv.org/abs/1607.00133)
- Regulation (EU) 2024/1689 (Artificial Intelligence Act), Article 53. *Official Journal of the European Union*. [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

**Related:** RAG 24 · Security and Privacy: Prompt Injection, Poisoning and Leakage

**Practice:** measure extractable memorization in GPT-2 on 20 public-domain passages of different fame, from very famous speeches to obscure Project Gutenberg pages, with prefixes of 8, 16 and 32 tokens; plot the exact-match share against prefix length and fame. Use public-domain text only.

**Short:** "Can an AI recite its training data word for word?"

**Check yourself:**
1. Q: Which three factors increase memorization, according to Carlini et al. (2023)? — A: Model size, the number of duplicates of a sequence in the training data, and the length of the prompt.
2. Q: Why is deduplication a privacy defense? — A: Memorization rises steeply with duplication, so removing repeated text sharply reduces verbatim regurgitation.
3. Q: Why don't refusals or output filters solve memorization? — A: They hide outputs, but the memorized data stays in the weights, where new attacks may extract it.

---

#### Episode 23 · What the Surveys Say: Open Problems in Language Modeling

`Target 8–9 min · Module 7`

**By the end, viewers can:** summarize the consensus that the major surveys share, explain six open problems (data, reliability, evaluation, efficiency, architecture, and understanding and oversight) with the evidence on each, and use surveys and primary papers together to keep up with the field.

**Script**

[VISUAL] Date stamp. A large survey paper's version counter ticks up: “v1, March 2023 … v19, March 2026”. Around it, newer specialized surveys appear like satellites: “long context”, “test-time scaling”, “mixture of experts”, “efficient inference”, “post-training”, “evaluation”.

One survey of large language models, from Wayne Xin Zhao and colleagues, has been revised nineteen times since 2023 to keep up with the field, and dozens of specialized surveys now orbit it. [beat] After all those updates, what do they agree on? And what remains genuinely open? [pause]

[VISUAL] Title sting: “Episode 23”.

This is the final episode of the series. Today, we step back: the consensus, the open problems, and how to keep learning.

[VISUAL] The series in one picture: seven module icons in a row, connected by the Token Tape: “prediction”, “neural models”, “scale”, “prompting”, “generation”, “assistants”, “measurement”. Evidence badge: established. Chip: “Zhao et al., 2023–2026; Minaee et al., 2024”.

First, the consensus. The major surveys, from Zhao and colleagues and from Shervin Minaee and colleagues, organize the field much as this series did. A language model assigns probabilities to the next token. Transformers trained on vast amounts of text do that well, and their loss falls predictably as parameters, data and compute grow. Prompting and in-context learning draw out what pretraining stored; post-training turns the predictor into an assistant and a reasoner; and inference engineering makes it affordable. None of that is controversial anymore.

[VISUAL] A rising line, “tokens used to train notable models”, heads toward a horizontal band, “effective stock of public human text: about 300T tokens (100T–1,000T)”; the crossing region is shaded “2026–2032”. Then a chain of models, each trained on the previous one's output, whose distribution loses its tails. Evidence badge: debated. Chip: “Villalobos et al., 2024; Shumailov et al., 2024”.

Open problem one: data. Pablo Villalobos and colleagues estimated the effective stock of public human text at around three hundred trillion tokens, and projected that, if trends continued, training sets would reach it sometime between 2026 and 2032. Synthetic data is the obvious answer, but it carries risks. As Episode nine showed, Ilia Shumailov and colleagues found in Nature that models trained recursively on their own outputs lose the rare tails of the distribution, which they called model collapse. Matthias Gerstgrasser and colleagues found that collapse can be avoided when synthetic data is added to real data rather than replacing it. How far synthetic data can carry the field is debated.

[VISUAL] A confident wrong answer stamped ✗. A grading sheet: “right: 1 point; wrong: 0; ‘I don't know’: 0”, with an arrow to “always guess”. Evidence badge: debated. Chip: “Kalai et al., 2025; Kumar et al., 2025”.

Open problem two: reliability. Models still state falsehoods fluently, and post-training surveys, such as the one by Komal Kumar and colleagues, still list hallucination and unreliable reasoning among the main shortcomings. Adam Kalai and colleagues argued that part of the reason is how we grade models: most benchmarks give zero points both for a wrong answer and for "I don't know", so guessing always scores at least as well. Their proposed fix is to change the scoring of mainstream benchmarks so honest uncertainty stops being penalized. Calibration, knowing what you don't know, is still open.

[VISUAL] The measurement motifs return: a saturated benchmark line, a contamination arrow, a leaderboard with hidden rows. Chip: “Chang et al., 2024”.

Open problem three: evaluation itself. As the last two episodes showed, benchmarks saturate, leak into training data and hide important choices. The evaluation surveys call for dynamic, contamination-resistant tests, and for measuring real-world usefulness, not only exam scores.

[VISUAL] A cost meter: test-time compute rises as reasoning chains lengthen, and a context window widens; both feed a growing energy gauge. Chip: “Zhang et al., 2025; Liu et al., 2025”.

Open problem four: efficiency. Reasoning models and long contexts move cost from training to every single answer. The test-time scaling survey by Qiyuan Zhang and colleagues and the long-context survey by Jiaheng Liu and colleagues both treat efficiency, deciding how much to think and how much to read, as a central open question.

[VISUAL] Three alternative designs sketched with question marks: “bytes instead of tokens”, “diffusion: refine every position in parallel”, “recurrent and hybrid models”. Evidence badge: debated. Chip: “Pagnoni et al., 2025; Nie et al., 2025”.

Open problem five: the architecture and the objective. Researchers are testing models that read raw bytes instead of tokens, like the Byte Latent Transformer from Episode four, which matched token-based models at scale in its authors' experiments. Diffusion language models, like LLaDA, refine a whole answer in parallel instead of writing left to right, and its eight-billion-parameter version was competitive with a similar-sized autoregressive model in in-context learning. Add the recurrent and hybrid designs from Episode seventeen. Whether any of these replaces the autoregressive transformer is an open question.

[VISUAL] A sealed box labeled “model” under a magnifying glass; beside it, a balance with a small human figure on one side and a large model on the other, labeled “oversight”.

Open problem six: understanding and oversight. We can train models we don't fully understand, and we increasingly ask them to do work we can't easily check. Interpretability research, and the limits of safety training from Episode twenty, are where these questions live, and both are young fields.

[VISUAL] A checklist for reading a new result: “primary source?”, “peer-reviewed or preprint?”, “replicated?”, “date?”, “tested on your data?”.

How do you keep up? Start from the latest survey on a topic, then trace each important claim back to the primary paper. Check whether it's peer-reviewed, and whether anyone independent has replicated it. Notice the date, because results about specific models age quickly. And before you trust a technique, reproduce its benefit on your own data. That's the method behind every evidence badge in this series.

[VISUAL] “On-screen: Surveys summarize; papers prove.” A one-line claim in a survey traces back to a primary paper's table, with its caveats highlighted.

A common mistake is to cite a survey's one-line summary as if it were the evidence. Surveys compress, and sometimes they repeat claims that later turned out weaker than reported, like the min-p results we saw in Episode fourteen. Use surveys as maps, and check the territory in the primary papers. [pause]

[VISUAL] The Notebook, first panel. Three bars of training data, Chinchilla, Llama 3 8B and Llama 3.1 405B, set against a long bar for the estimated stock of public text; a tokens-per-parameter label sits on each bar.

```python
stock = 300e12                      # effective public text, tokens
for name, n, d in [("Chinchilla 70B", 70e9, 1.4e12),
                   ("Llama 3 8B", 8e9, 15e12),
                   ("Llama 3.1 405B", 405e9, 15.6e12)]:
    print(f"{name:15} {d / n:5.0f} tokens/param, "
          f"{d / stock:.1%} of the stock")
print(f"params for 20 tokens/param on all of it: {stock / 20:.1e}")
```

Let's put the data question in numbers. We take three published training runs: Chinchilla, with seventy billion parameters on 1.4 trillion tokens; Llama 3 8B, on fifteen trillion; and Llama 3.1 405B, on 15.6 trillion. For each, we print the tokens seen per parameter and the share of the estimated stock of public text. How many tokens per parameter did the small Llama see? [pause]

Almost nineteen hundred, close to a hundred times the Chinchilla ratio of twenty. Small models are deliberately over-trained so they're cheap to run, and that pulls the data limit closer. The largest Llama used about five percent of the estimated stock, while datasets have kept growing quickly.

[VISUAL] The Notebook, second panel. A small table fills in: two grading rules down the side, three confidence levels across the top; each cell shows “guess” or “I don't know”.

```python
def expected(p, wrong_penalty):
    guess = p - (1 - p) * wrong_penalty    # right: +1, wrong: -penalty
    return guess, 0.0                       # "I don't know" scores 0
for penalty in [0, 1]:
    for p in [0.2, 0.5, 0.8]:
        guess, idk = expected(p, penalty)
        best = "guess" if guess > idk else "say I don't know"
        print(f"penalty {penalty}, confidence {p:.0%}: {best}")
```

Finally, Kalai's argument as arithmetic. A model is twenty, fifty or eighty percent sure of an answer. Under the usual grading, a right answer scores one and a wrong answer zero; under a stricter rule, a wrong answer costs one point. "I don't know" always scores zero. Under the usual grading, when is "I don't know" the best choice? [pause]

Never: guessing always scores at least as well. With a one-point penalty for wrong answers, saying "I don't know" wins whenever the model is fifty percent sure or less. Change the grading, and you change what models learn to do.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. The surveys agree on the core: next-token prediction with transformers, predictable scaling, post-training for assistants and reasoners, and engineering for efficient inference. The open problems are data limits and synthetic data, reliability and calibration, trustworthy evaluation, efficiency, the architecture itself, and understanding and overseeing models we can't fully inspect. And the way to keep up is to use surveys as maps, trace claims to primary evidence, and test on your own data.

Thank you for following this series to the end. Predict carefully, and measure honestly.

[VISUAL] End screen.

**Sources**

- Zhao, W. X. et al. (2023–2026). A Survey of Large Language Models (v19, March 2026). Preprint. [arXiv:2303.18223](https://arxiv.org/abs/2303.18223)
- Minaee, S. et al. (2024). Large Language Models: A Survey. Preprint. [arXiv:2402.06196](https://arxiv.org/abs/2402.06196)
- Villalobos, P. et al. (2024). Position: Will We Run Out of Data? Limits of LLM Scaling Based on Human-Generated Data. *ICML 2024*. [arXiv:2211.04325](https://arxiv.org/abs/2211.04325)
- Shumailov, I. et al. (2024). AI Models Collapse When Trained on Recursively Generated Data. *Nature* 631, 755–759. [doi:10.1038/s41586-024-07566-y](https://doi.org/10.1038/s41586-024-07566-y)
- Gerstgrasser, M. et al. (2024). Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data. Preprint. [arXiv:2404.01413](https://arxiv.org/abs/2404.01413)
- Kalai, A. T. et al. (2025). Why Language Models Hallucinate. Preprint. [arXiv:2509.04664](https://arxiv.org/abs/2509.04664)
- Kumar, K. et al. (2025). LLM Post-Training: A Deep Dive into Reasoning Large Language Models. Preprint. [arXiv:2502.21321](https://arxiv.org/abs/2502.21321)
- Chang, Y. et al. (2024). A Survey on Evaluation of Large Language Models. *ACM Transactions on Intelligent Systems and Technology* 15(3). [arXiv:2307.03109](https://arxiv.org/abs/2307.03109)
- Zhang, Q. et al. (2025). A Survey on Test-Time Scaling in Large Language Models: What, How, Where, and How Well? Preprint. [arXiv:2503.24235](https://arxiv.org/abs/2503.24235)
- Liu, J. et al. (2025). A Comprehensive Survey on Long Context Language Modeling. Preprint. [arXiv:2503.17407](https://arxiv.org/abs/2503.17407)
- Pagnoni, A. et al. (2025). Byte Latent Transformer: Patches Scale Better Than Tokens. *ACL 2025*. [arXiv:2412.09871](https://arxiv.org/abs/2412.09871)
- Nie, S. et al. (2025). Large Language Diffusion Models (LLaDA). *NeurIPS 2025*. [arXiv:2502.09992](https://arxiv.org/abs/2502.09992)

**Related:** RAG 27 · What the Surveys Say: Open Problems and the Road Ahead; INT 20 · What the Surveys Say: Open Problems in Interpretability

**Practice:** pick one open problem from this episode, find the two most recent surveys that cover it, and trace three of their key claims back to the primary papers; for each, note the venue, the date and whether an independent replication exists.

**Short:** "Six unsolved problems in language AI."

**Check yourself:**
1. Q: According to Villalobos et al., when might training sets reach the stock of public human text if trends continue? — A: Sometime between 2026 and 2032, at around 300 trillion tokens.
2. Q: Why do Kalai et al. argue that evaluation encourages hallucination? — A: Most benchmarks give no credit for "I don't know", so guessing always scores at least as well as admitting uncertainty.
3. Q: How should surveys be used when learning a field? — A: As maps: trace important claims back to primary papers, check venue, date and replication, and test on your own data.

---

## 6. Master reading list

### 6.1 Textbooks and courses

- Jurafsky, D. & Martin, J. H. *Speech and Language Processing*, 3rd ed. draft (19 August 2026). Ch. 3 "N-gram Language Models" with Appendix C "Kneser-Ney Smoothing"; Ch. 7 "Transformers and Pretraining"; Ch. 8 "Post-training"; Ch. 14 "RNNs and LSTMs". Ch. 10 "Interpretability" and Ch. 11 "Information Retrieval and RAG" are the natural next steps. [web.stanford.edu/~jurafsky/slp3](https://web.stanford.edu/~jurafsky/slp3/)
- Prince, S. J. D. (2023). *Understanding Deep Learning*. MIT Press; free PDF. Ch. 12 "Transformers". [udlbook.github.io/udlbook](https://udlbook.github.io/udlbook/)
- Cover, T. M. & Thomas, J. A. (2006). *Elements of Information Theory*, 2nd ed. Wiley. Ch. 2 and 6.6, for Episode 2.
- MacKay, D. J. C. (2003). *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press; free for on-screen viewing. [inference.org.uk/mackay/itila](https://www.inference.org.uk/mackay/itila/)
- Lambert, N. (2026). *Reinforcement Learning from Human Feedback*. Manning; free online edition, for Episodes 18–20. [rlhfbook.com](https://rlhfbook.com/)
- Stanford CS336, *Language Modeling from Scratch* (Hashimoto & Liang; Spring 2026 offering): tokenization, architectures, systems, scaling, data, inference and alignment. [cs336.stanford.edu](https://cs336.stanford.edu/)
- Karpathy, A. *Neural Networks: Zero to Hero* (video course with MIT-licensed code), which builds a GPT from scratch; a good companion to Episodes 4–8. [karpathy.ai/zero-to-hero.html](https://karpathy.ai/zero-to-hero.html)

### 6.2 Surveys (read these first; all were checked for this guide)

**General**

- Zhao, W. X. et al. (2023–2026). A Survey of Large Language Models (v19, 18 March 2026; continuously updated). Preprint. [arXiv:2303.18223](https://arxiv.org/abs/2303.18223)
- Minaee, S. et al. (2024). Large Language Models: A Survey. Preprint. [arXiv:2402.06196](https://arxiv.org/abs/2402.06196)

**By topic** (episodes in brackets)

- Dong, Q. et al. (2024). A Survey on In-context Learning. *EMNLP 2024*. [arXiv:2301.00234](https://arxiv.org/abs/2301.00234) [Ep 11]
- Zhou, Z. et al. (2024). A Survey on Efficient Inference for Large Language Models. Preprint. [arXiv:2404.14294](https://arxiv.org/abs/2404.14294) [Ep 15]
- Liu, J. et al. (2025). A Comprehensive Survey on Long Context Language Modeling. Preprint. [arXiv:2503.17407](https://arxiv.org/abs/2503.17407) [Ep 16, 23]
- Cai, W. et al. (2024). A Survey on Mixture of Experts in Large Language Models. Preprint. [arXiv:2407.06204](https://arxiv.org/abs/2407.06204) [Ep 17]
- Kumar, K. et al. (2025). LLM Post-Training: A Deep Dive into Reasoning Large Language Models. Preprint. [arXiv:2502.21321](https://arxiv.org/abs/2502.21321) [Ep 18–19, 23]
- Zhang, Q. et al. (2025). A Survey on Test-Time Scaling in Large Language Models: What, How, Where, and How Well? Preprint. [arXiv:2503.24235](https://arxiv.org/abs/2503.24235) [Ep 19, 23]
- Casper, S. et al. (2023). Open Problems and Fundamental Limitations of Reinforcement Learning from Human Feedback. *TMLR*. [arXiv:2307.15217](https://arxiv.org/abs/2307.15217) [Ep 20]
- Chang, Y. et al. (2024). A Survey on Evaluation of Large Language Models. *ACM Transactions on Intelligent Systems and Technology* 15(3). [arXiv:2307.03109](https://arxiv.org/abs/2307.03109) [Ep 21, 23]
- Huang, L. et al. (2025). A Survey on Hallucination in Large Language Models. *ACM Transactions on Information Systems*. [arXiv:2311.05232](https://arxiv.org/abs/2311.05232) [background for Ep 23]

### 6.3 Benchmarks and evaluation datasets

| Benchmark | What it tests | Episodes | Link |
| --- | --- | --- | --- |
| BLiMP | 67 sets of grammatical minimal pairs | 13 | [arXiv:1912.00582](https://arxiv.org/abs/1912.00582) |
| BIG-bench | Over 200 diverse tasks, used in the emergence debate | 12 | [arXiv:2206.04615](https://arxiv.org/abs/2206.04615) |
| MMLU | Multiple choice across 57 subjects | 21 | [arXiv:2009.03300](https://arxiv.org/abs/2009.03300) |
| MMLU-Redux | 5,700 re-annotated MMLU questions | 21 | [arXiv:2406.04127](https://arxiv.org/abs/2406.04127) |
| MMLU-Pro | Harder, ten-option successor to MMLU | 21 | [arXiv:2406.01574](https://arxiv.org/abs/2406.01574) |
| GPQA | 448 expert-written, search-resistant science questions | 21 | [arXiv:2311.12022](https://arxiv.org/abs/2311.12022) |
| Humanity's Last Exam | 2,500 questions at the frontier of human knowledge | 21 | [arXiv:2501.14249](https://arxiv.org/abs/2501.14249) |
| GSM8K | Grade-school math word problems | 19, 21 | [arXiv:2110.14168](https://arxiv.org/abs/2110.14168) |
| GSM1k | Fresh look-alike of GSM8K for overfitting checks (held privately) | 21 | [arXiv:2405.00332](https://arxiv.org/abs/2405.00332) |
| MATH | Competition mathematics | 19 | [arXiv:2103.03874](https://arxiv.org/abs/2103.03874) |
| RULER | Effective context length beyond single needles | 16 | [arXiv:2404.06654](https://arxiv.org/abs/2404.06654) |
| HELM | Holistic evaluation across scenarios and metrics | 21 | [arXiv:2211.09110](https://arxiv.org/abs/2211.09110) |
| Chatbot Arena | Human pairwise preferences between anonymous models | 21 | [arXiv:2403.04132](https://arxiv.org/abs/2403.04132) |
| WikiMIA | Detecting pretraining data (Min-K% Prob) | 21, 22 | [arXiv:2310.16789](https://arxiv.org/abs/2310.16789) |
| XSTest | Over-refusal of safe prompts that sound unsafe | 20 | [arXiv:2308.01263](https://arxiv.org/abs/2308.01263) |
| TOFU | Unlearning fictitious author profiles | 22 | [arXiv:2401.06121](https://arxiv.org/abs/2401.06121) |

Check each dataset's official card for its license before commercial use. MMLU, GSM8K and HH-RLHF are released under the MIT license and BLiMP under CC BY 4.0. Never put benchmark test items into training or fine-tuning data for this series, and never publish the GSM1k questions.

### 6.4 Libraries used in the practice notebooks

| Library | Used for | License |
| --- | --- | --- |
| torch | Tensors, models and the tiny training runs | BSD-3-Clause |
| transformers | GPT-2 and Qwen3, generation and chat templates | Apache-2.0 |
| numpy | Arrays and simulations | BSD-3-Clause |
| tiktoken | GPT-2 tokenizer in Episode 4 | MIT |
| datasets | Loading benchmark slices and web-data samples | Apache-2.0 |
| matplotlib | Data files and plots for practice tasks | Matplotlib License (BSD-style) |
| trl | DPO practice task (Episode 18) | Apache-2.0 |
| lm-eval (lm-evaluation-harness) | Benchmark practice task (Episode 21) | MIT |

Pin exact versions in `series/lm/requirements.txt` and re-run every Hands-on panel before recording a module (bible 3.9, item 14).

### 6.5 The tool landscape (as of November 2026; re-check before recording)

Licenses change; verify each in its repository before relying on it.

| Category | Open-source examples | Notes |
| --- | --- | --- |
| Training from scratch | nanoGPT, torchtitan, Megatron-LM, the OLMo codebase | Episodes 5–10; OLMo also releases its data and training logs |
| Post-training | TRL, OpenRLHF, verl | SFT, DPO, PPO and GRPO (Episodes 18–19) |
| Serving | vLLM, SGLang, llama.cpp, Ollama, TensorRT-LLM | Paged attention, prefix caching, quantized and speculative decoding (Episode 15) |
| Quantization | bitsandbytes, GPTQModel, llama.cpp (GGUF) | 8-bit and 4-bit weights (Episode 15) |
| Structured output | Outlines, XGrammar, llguidance | Constrained decoding (Episode 14) |
| Evaluation | lm-evaluation-harness, HELM, Inspect, lighteval, OpenCompass | Report prompts, shots and scoring (Episode 21) |
| Data processing | datatrove, the Dolma toolkit, infini-gram | Filtering, deduplication and corpus search (Episodes 3, 9, 22) |
| Interpretability | TransformerLens, nnsight | Covered in depth in the Interpretability series |

### 6.6 Model licenses to check before you ship

| Model | License | Notes |
| --- | --- | --- |
| GPT-2 small, medium, large (used on screen) | MIT (Hugging Face model cards) | The classic demo models of Episodes 1–14 and 22 |
| Qwen3-0.6B (used on screen) | Apache-2.0 | The modern-recipe demo model; check the card for the recommended sampling settings |
| Mistral 7B, Mixtral 8x7B | Apache-2.0 | Figures in Episodes 16–17 |
| DeepSeek-R1 | MIT | Figures in Episode 19 |
| OLMo family | Apache-2.0 | Fully open weights, data and code; good for research replications |
| Llama family | Llama Community License (custom) | Figures only in Episode 23; read the acceptable-use terms before using the weights |
| Gemma family | Gemma Terms of Use (custom) | Read the prohibited-use policy |

### 6.7 Practice data and licenses

| Data | License | Notes |
| --- | --- | --- |
| Shakespeare corpus (Project Gutenberg) | Public domain in the United States | Strip the Project Gutenberg header, footer and license text from the cleaned file, as the Project Gutenberg license asks for modified copies; check public-domain status in your country |
| U.S. Declaration of Independence | Public domain | Episode 22's memorization panel |
| MMLU, GSM8K | MIT | Episodes 19 and 21 practice |
| HH-RLHF | MIT | Episode 18 practice |
| BLiMP | CC BY 4.0 | Episode 13 practice |
| FineWeb sample | ODC-By 1.0 (plus Common Crawl terms of use) | Episode 9 practice |

### 6.8 Keeping the guide current

- **Before recording each module:** re-check the date-stamped scenes listed in 3.G, re-run all notebooks with pinned versions, and run the link check (bible 3.10, Step 7).
- **Textbook:** SLP3 chapter numbers have changed between drafts; check the current draft and update Part 4 and the episode Sources if they move again.
- **Surveys:** check the version of Zhao et al. (v19 as of March 2026) and search arXiv every three months for new surveys on reasoning and test-time scaling, long context, mixture of experts, post-training and evaluation. If a newer survey changes a claim, update the script and its evidence badge before recording, and log the change.
- **Debated claims to re-check before recording:** emergent abilities (Episode 12), min-p sampling (Episode 14), whether RL adds new reasoning (Episode 19), alignment faking and sleeper agents (Episode 20), synthetic data and model collapse (Episodes 9 and 23).
- **Fast-changing facts:** serving engines (Episode 15), context lengths (Episode 16), MoE model sizes (Episode 17), reasoning models (Episode 19), benchmark scores and leaderboards (Episode 21), the legal status of training data (Episode 22). Say "at the time of recording" and keep the Date stamp.
- **Errata:** follow bible 3.11, item 4.

---

## 7. Glossary

One line per term, with the episode where it is taught. This table also feeds the channel glossary (bible 3.9, item 2).

| Term | Definition | Episode |
| --- | --- | --- |
| AdamW | Adam with weight decay applied separately from the gradient update | 8 |
| Beam search | Decoding that keeps the B most probable partial sequences at each step | 14 |
| Benchmark saturation | Scores near the ceiling, so a benchmark no longer separates models | 21 |
| Bigram model | Predicts the next word from the previous word alone, using counts | 1 |
| Bits per byte | Cross-entropy measured per byte of text, comparable across tokenizers | 2 |
| Byte-pair encoding (BPE) | Builds a subword vocabulary by repeatedly merging the most frequent adjacent pair | 4 |
| C ≈ 6ND | Training compute is about six times the parameters times the training tokens | 10 |
| Calibration | Whether a model's confidence matches how often it is right | 21, 23 |
| Causal self-attention | Attention in which each token sees only itself and earlier tokens | 6 |
| Chain of thought | Intermediate reasoning steps written before the final answer | 19 |
| Chain rule (of probability) | Writing a sequence's probability as a product of next-token probabilities | 1 |
| Chat template | The special-token format that marks the turns and speakers of a conversation | 18 |
| Compute-optimal (Chinchilla) | The model size and data size that minimize loss for a fixed compute budget; about 20 tokens per parameter | 10 |
| Constitutional AI | Training with AI feedback guided by a written list of principles | 20 |
| Constrained decoding | Masking tokens that would break a grammar or schema, so outputs are valid by construction | 14 |
| Contamination | Test data, or close copies, appearing in a model's training data | 21 |
| Copyright trap | A unique made-up sequence inserted into a document to detect its use in training | 22 |
| Cross-entropy | The average surprisal of real text under the model; the standard training loss | 2 |
| Deduplication | Removing exact and near-duplicate text from training data | 9, 22 |
| Differential privacy | Training with clipped, noisy updates so no single example can change the model much | 22 |
| Diffusion language model | A model that generates by refining masked tokens in parallel over several steps | 23 |
| DPO | Direct Preference Optimization: learning from preference pairs with a supervised loss and no reward model | 18 |
| Effective context length | The length up to which a model actually performs well, often far below the advertised window | 16 |
| Emergent ability | An ability absent in smaller models and present in larger ones, not predictable by extrapolation | 12 |
| Entropy | The average surprisal of a distribution | 2 |
| Extractable memorization | Generating a training sequence exactly when prompted with its prefix | 22 |
| FlashAttention | Exact attention computed in tiles that stay in fast on-chip memory | 15 |
| Formal vs functional competence | Knowing the rules of a language vs using language to reason and act in the world | 13 |
| Greedy decoding | Always choosing the single most probable next token | 14 |
| GRPO | Group Relative Policy Optimization: scoring each sampled answer against its group's average instead of a value model | 19 |
| Grouped-query attention (GQA) | Groups of query heads sharing one key-value head, which shrinks the KV cache | 7 |
| Hidden state | A recurrent network's running summary of the sequence so far | 5 |
| In-context learning | Learning a task from examples in the prompt, without changing the weights | 11 |
| Induction head | An attention circuit that finds an earlier occurrence of the current token and copies what followed it | 11 |
| Infini-gram | Counting n-grams of any length over trillions of tokens with a suffix array | 3 |
| Instruction hierarchy | Training a model to rank system instructions above user messages, and both above tool outputs | 20 |
| Instruction tuning | Fine-tuning on many tasks phrased as natural-language instructions | 18 |
| Jailbreak | An input that gets a model to violate its safety training | 20 |
| KL penalty | A term that keeps a trained policy close to a reference model | 18 |
| Kneser-Ney smoothing | Smoothing that backs off to how many different contexts a word appears in | 3 |
| KV cache | The stored keys and values of earlier tokens, reused at every generation step | 15 |
| Language model | A probability distribution over token sequences, computed as next-token predictions | 1 |
| Length normalization | Dividing an answer's log-probability by its number of tokens | 21 |
| LSTM | A recurrent network whose gates control what its cell state keeps, forgets and outputs | 5 |
| Machine unlearning | Removing the influence of specific training data after training | 22 |
| Markov assumption | The next word depends only on the previous n − 1 words | 3 |
| Membership inference | Deciding whether a given example was part of the training data | 22 |
| Min-K% probability | The average log-probability of a text's least likely tokens, used to detect training data | 21, 22 |
| Min-p sampling | Keeping only tokens with at least a fixed fraction of the top token's probability | 14 |
| MinHash | Fingerprinting overlapping word sequences to find near-duplicate documents | 9 |
| Minimal pair | Two sentences that differ in one grammatical feature, used to test a model's preference | 13 |
| Mixture of experts (MoE) | Layers with many expert MLPs and a router that sends each token to a few of them | 17 |
| Model collapse | Loss of a distribution's rare tails when models are trained recursively on their own outputs | 9, 23 |
| μP (maximal update parameterization) | A way of scaling initialization and learning rates so hyperparameters transfer across model sizes | 8 |
| Over-refusal | Refusing safe requests that only sound dangerous | 20 |
| Overthinking | Spending many reasoning tokens on easy problems for little gain in accuracy | 19 |
| Over-training | Training a smaller model on far more tokens than compute-optimal, to make it cheaper to run | 10, 23 |
| Paged attention | Storing the KV cache in fixed-size pages to avoid wasted memory and share prefixes | 15 |
| pass@k | The probability that at least one of k sampled answers is correct | 19 |
| Perplexity | Two to the power of the cross-entropy in bits: the effective number of choices per token | 2 |
| Position interpolation | Scaling positions down so a longer context maps into the position range seen in training | 16 |
| Prefill and decode | Processing the prompt in one parallel pass, then generating one token at a time | 15 |
| Process supervision | Checking or rewarding each reasoning step, not only the final answer | 19 |
| Prompt injection | Instructions hidden in a web page, document or tool output that the model reads | 20 |
| Quantization | Storing weights, and sometimes activations, in fewer bits | 15 |
| Red teaming | Deliberately attacking a model to find its failures | 20 |
| Residual stream | The running vector that every layer reads from and adds its output to | 6 |
| Reward model | A model trained on human comparisons to score responses, usually with the Bradley–Terry model | 18 |
| Reward overoptimization | True quality falling while a learned proxy reward keeps rising | 18 |
| RLAIF | Reinforcement learning from AI feedback | 20 |
| RLHF | Optimizing a model against a learned reward model with reinforcement learning, under a KL penalty | 18 |
| RLVR | Reinforcement learning with verifiable rewards: answer checkers or unit tests instead of a learned reward model | 19 |
| RMSNorm | Normalizing a vector by its root mean square, without subtracting the mean | 7 |
| RoPE | Rotary position embeddings: rotating pairs of query and key dimensions by position-dependent angles | 7 |
| Scaling law | A power law relating loss to parameters, data or compute | 10 |
| Self-consistency | Taking a majority vote over the answers of several sampled reasoning chains | 19 |
| Smoothing | Giving unseen n-grams some probability, usually by borrowing from shorter contexts | 3 |
| Speculative decoding | A small draft model proposes tokens that the large model verifies in one pass, without changing its output distribution | 15 |
| State-space model | A sequence model with a fixed-size state that trains in parallel and generates as a recurrence | 17 |
| Surprisal | The information in one token: minus the log of its probability, in bits | 2 |
| Surprisal theory | The hypothesis that reading time grows with a word's surprisal | 13 |
| SwiGLU | A gated feed-forward layer that uses the Swish activation | 7 |
| Sycophancy | Telling users what they want to hear instead of what is true | 20 |
| Teacher forcing | Training every position in parallel, with the true previous tokens as input | 6 |
| Temperature | Dividing the scores before the softmax to sharpen (below 1) or flatten (above 1) the distribution | 14 |
| Test-time compute | Extra computation spent while answering: longer reasoning, more samples or search | 19 |
| Top-k and top-p (nucleus) sampling | Sampling only from the k most likely tokens, or from the smallest set whose probabilities sum to p | 14 |
| Total vs active parameters | All the weights a model stores vs the weights it uses for each token | 17 |
| Unigram tokenization | Choosing a subword vocabulary by pruning a large candidate set under a unigram language model | 4 |
| Vanishing gradients | Gradients that shrink step after step through a long sequence, blocking long-range learning | 5 |
| Warmup-stable-decay (WSD) | A learning-rate schedule that warms up, holds steady, then decays near the end | 8 |
| YaRN | A method for extending RoPE context that treats fast and slow frequency bands differently | 16 |
| ZeRO | Sharding optimizer states, gradients and parameters across GPUs to save memory | 8 |

---

*Changelog: v1.0 · 30 November 2026 · first complete version (23 episodes, 7 modules). Production rules: `channel-production-bible.md` v2.0.*
