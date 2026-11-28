# Embeddings: From Words to Vectors to Today

**A complete production guide for a YouTube course on embeddings in NLP**
Language of the videos: English · Guide version 1.1 · 28 November 2026

---

## 0. How to use this guide

This file is the single source of truth for the series. It is written so that a **coding agent** can build each episode end to end: parse the script, generate the voice, write the animation code, render the video, and prepare captions and the description (see **3.10**). A person can follow the same steps by hand.

- **Part 1–3** define the series, the table of contents, the production rules (look, voice, tools, packaging, policy) and the build spec for a coding agent (3.10).
- **Part 4** lists the official textbooks and maps their chapters to episodes.
- **Part 5** contains every episode: goals, full narration script with visual directions, a narrated Hands-on code segment, sources with direct links, a practice task and a Shorts idea.
- **Part 6** is the master reading list (surveys, benchmarks, tools, model and dataset licenses, and how to keep the guide current).
- **Part 7** is a glossary of key terms, each with the episode where it is taught.

**Script notation**

| Mark | Meaning | Voiced? |
| --- | --- | --- |
| `[VISUAL] …` | What is on screen during the following lines | No |
| `[beat]` | Short silence, 0.3–0.5 s | Silence |
| `[pause]` | Longer silence, 0.8–1.2 s, usually while an animation completes | Silence |
| *italic word* | Gentle emphasis (rewrite or adjust pitch if the TTS ignores it) | Yes |
| `“On-screen: …”` inside a VISUAL line | Exact text to show (never more than 8 words) | No |
| A fenced `python` code block after a `[VISUAL] The Notebook…` line | Code typed into the Notebook panel (see 3.2 and 3.10) | No |

Everything that is not a `[VISUAL]` line, a code block, a heading or a source list is narration and is spoken exactly as written.

---

## 1. The series at a glance

| Item | Decision |
| --- | --- |
| Working title | **Embeddings, Explained** (subtitle: *from word vectors to modern text embedders*) |
| Promise | In about four hours you will understand how machines turn words and sentences into vectors, why it works, how to evaluate it, and which methods are established in 2026. |
| Audience | Developers, students and data people who know basic Python and high-school algebra. No prior NLP needed. |
| Prerequisites taught inside the series | Vectors, dot product, cosine similarity, matrices, softmax, gradient descent (each explained when first needed). |
| Episode length | 7–10 minutes. Narration about 850–1,000 words at a calm 125–135 words per minute, including a 1–2 minute Hands-on code segment, plus visual-only beats. |
| Number of episodes | 32, in 8 modules. |
| Style | Calm motion graphics with a voice that sounds like a person explaining at a whiteboard. No slides, no bullet walls. |
| Release rhythm | One episode per week (about 8 months) or two per week (about 4 months). Publish a whole module before promoting it. |
| Companion material | A GitHub repository with one notebook per module, runnable on Google Colab (free tier). |
| Language | English narration and on-screen text. Subtitles in English; optional translated subtitles. |

---

## 2. Table of contents

| # | Episode title | Module | Anchor sources | Target |
| --- | --- | --- | --- | --- |
| 1 | What Is an Embedding? | 1 · Meaning as geometry | SLP3 Ch. 5 | 7–8 min |
| 2 | From One-Hot to Similarity: Vectors, Dot Products and Cosine | 1 | SLP3 Ch. 5; IR book Ch. 6 | 7–8 min |
| 3 | Know a Word by Its Company: Co-occurrence and PMI | 1 | Harris 1954; Firth 1957; SLP3 Ch. 5, App. J | 7–8 min |
| 4 | Compressing Meaning: SVD and Latent Semantic Analysis | 1 | Deerwester et al. 1990; IR book Ch. 18 | 7–8 min |
| 5 | Neural Language Models: Embeddings as Learned Parameters | 2 · Learning word vectors | Bengio et al. 2003; Collobert et al. 2011 | 7–8 min |
| 6 | word2vec, Part 1: Skip-gram and CBOW | 2 | Mikolov et al. 2013a | 7–8 min |
| 7 | word2vec, Part 2: Negative Sampling and the Training Tricks | 2 | Mikolov et al. 2013b | 7–8 min |
| 8 | GloVe: Meaning from Co-occurrence Ratios | 2 | Pennington et al. 2014 | 7–8 min |
| 9 | Count or Predict? word2vec as Matrix Factorization | 2 | Levy & Goldberg 2014; Levy et al. 2015 | 7–8 min |
| 10 | Subwords: fastText, BPE, WordPiece and SentencePiece | 2 | Bojanowski et al. 2017; Sennrich et al. 2016; Kudo & Richardson 2018 | 7–8 min |
| 11 | The Geometry of Meaning: Analogies and Their Limits | 3 · Understanding word vectors | Mikolov et al. 2013c; Linzen 2016 | 7–8 min |
| 12 | Evaluating Word Embeddings (and Visualization Traps) | 3 | Hill et al. 2015; Schnabel et al. 2015 | 7–8 min |
| 13 | Bias in Embeddings: Measuring It and the Limits of Debiasing | 3 | Bolukbasi et al. 2016; Caliskan et al. 2017; Gonen & Goldberg 2019 | 7–8 min |
| 14 | Beyond One Vector per Word: Senses, Hyperbolic Space and Semantic Change | 3 | Camacho-Collados & Pilehvar 2018; Nickel & Kiela 2017; Hamilton et al. 2016 | 7–8 min |
| 15 | Cross-lingual Embeddings: One Space for Many Languages | 3 | Mikolov et al. 2013d; Conneau et al. 2018; Ruder et al. 2019 | 7–8 min |
| 16 | Sentence Embeddings Before Transformers | 4 · Sentences and context | Arora et al. 2017; Le & Mikolov 2014; Conneau et al. 2017 | 7–8 min |
| 17 | Context Changes Everything: ELMo | 4 | Peters et al. 2018 | 7–8 min |
| 18 | Transformers in One Picture: How Tokens Become Contextual Vectors | 4 | Vaswani et al. 2017; SLP3 Ch. 7 | 7–8 min |
| 19 | Inside BERT: Layers, Pooling and Probing | 4 | Devlin et al. 2019; Tenney et al. 2019; Rogers et al. 2020 | 7–8 min |
| 20 | The Shape of Contextual Space: Anisotropy and Whitening | 4 | Ethayarajh 2019; Li et al. 2020; Su et al. 2021 | 7–8 min |
| 21 | Sentence-BERT: Siamese Networks for Similarity | 5 · Learning sentence embeddings | Reimers & Gurevych 2019 | 7–8 min |
| 22 | Contrastive Learning, SimCSE and Hard Negatives | 5 | Oord et al. 2018; Gao et al. 2021; Wang & Isola 2020 | 7–8 min |
| 23 | Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever | 6 · Embeddings for search | Karpukhin et al. 2020; Izacard et al. 2021 | 7–8 min |
| 24 | Late Interaction and Learned Sparse: ColBERT and SPLADE | 6 | Khattab & Zaharia 2020; Formal et al. 2021 | 7–8 min |
| 25 | Vector Search at Scale: ANN, HNSW and Product Quantization | 6 | Malkov & Yashunin 2018; Jégou et al. 2011; Douze et al. 2024 | 7–8 min |
| 26 | General-Purpose Embedders: E5, GTE, BGE and Instructions | 7 · Modern embedders | Wang et al. 2022; Li et al. 2023; Xiao et al. 2023; Su et al. 2023 | 7–8 min |
| 27 | LLMs as Embedding Models | 7 | Wang et al. 2024; BehnamGhader et al. 2024; Lee et al. 2024; Zhang et al. 2025 | 7–8 min |
| 28 | Multilingual, Long-Context and Multimodal Embeddings | 7 | Feng et al. 2022; Chen et al. 2024; Radford et al. 2021 | 7–8 min |
| 29 | Efficient Embeddings: Matryoshka and Quantization | 7 | Kusupati et al. 2022; Shakir et al. 2024; Aarsen 2025 | 7–8 min |
| 30 | Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard | 8 · The state of the art | Muennighoff et al. 2023; Enevoldsen et al. 2025; Thakur et al. 2021 | 7–8 min |
| 31 | The Limits of Embeddings and What the Surveys Say | 8 | Weller et al. 2026; Nie et al. 2024–25; Tao et al. 2025 | 8–9 min |
| 32 | Capstone: Choosing, Fine-tuning and Shipping an Embedding Model | 8 | Wang et al. 2022 (GPL); Dai et al. 2023; Sentence Transformers docs | 7–8 min |

Optional extra: a 60–90 second **series trailer** cut from episodes 1, 6, 11, 22 and 27 after they are finished.

---

## 3. Production bible

### 3.1 Episode structure (use for every episode)

| Time | Segment | What happens |
| --- | --- | --- |
| 0:00–0:25 | Cold open | A question or a surprising picture, with no logo first. The question is answered by the end. |
| 0:25–0:30 | Title sting | 3–4 s animated title. Same sound and motion every episode. |
| 0:30–1:00 | Recap and promise | One sentence linking to the last episode and one saying what the viewer will understand by the end. |
| 1:00–6:00 | Three beats | Three core ideas, each built visually, each closed with a one-line takeaway. |
| about 6:00 | Common mistake | One misconception and why it is wrong. |
| about 6:30–8:00 | Hands-on | The idea in code. The Notebook panel types a short snippet while the voice explains it; one "predict" question and a 2–3 s countdown; then the real output animates in. In Episode 32 this segment comes before the common mistake. |
| last 45 s | Recap and next | Three takeaways in the voice over the Recap card, then the "next episode" hook. |
| final 20 s | End screen | Visual only: next episode and playlist. |

### 3.2 Visual language: motion graphics, not slides

**Principles**

1. **One idea per shot.** A shot shows a single change: a dot moves, an arrow appears, a cell lights up.
2. **Build, don't reveal.** Diagrams assemble while the voice explains. Nothing appears that the voice is not talking about.
3. **At most 8 words on screen** at a time, and never full sentences of narration. Labels, numbers and short phrases only. The one exception is code in the Notebook panel: at most 10 lines per panel and 72 characters per line, in a monospace font (JetBrains Mono or IBM Plex Mono) at 30 px or more, with one highlighted line at a time.
4. **Calm pace.** Shots last 3–8 seconds. Use ease-in-out motion. No fast zooms, shakes or meme effects.
5. **Breathing room.** Every 60–90 seconds, a 1–2 second visual-only moment (`[pause]`) lets an idea land.
6. **Math is drawn, not dumped.** Show a formula only when the voice reads its meaning. Build it term by term and color each term to match the thing it describes.

**Recurring motifs** (build once, reuse across the series so viewers learn the visual vocabulary):

| Motif | Look | Used for |
| --- | --- | --- |
| The Meaning Map | Dark canvas, words as glowing labeled dots | Any embedding space (2D projection) |
| The Arrow | A vector from the origin, teal | Single vectors, directions, offsets |
| The Window | A rounded frame sliding over a sentence | Context windows, training examples |
| The Grid | A matrix whose cells light up with counts | Co-occurrence, attention, similarity matrices |
| The Dial | A semicircle gauge from −1 to 1 | Cosine similarity |
| The Loop | Three pulsing arrows: predict → compare → nudge | Training by gradient descent |
| The Library | Shelves of glowing cards | Document collections and retrieval |
| The Notebook | A dark code panel with a soft border. Lines type in one at a time and the current line glows; the real output animates in beside or below the code | Hands-on segments |
| The Recap card | The episode's key image at small size, with three short takeaway labels | Recaps |

**Color palette** (keep consistent; check contrast):

| Role | Hex |
| --- | --- |
| Background | `#0F1420` |
| Primary accent (vectors, the main idea) | `#4FD1C5` |
| Secondary accent (context, comparison) | `#F6AD55` |
| Tertiary (second language, second model) | `#B794F4` |
| Negative or wrong | `#FC8181` |
| Text | `#F7FAFC` |
| Muted text and grids | `#718096` |

**Typography:** one sans-serif family for everything (Inter or IBM Plex Sans, both free). LaTeX for formulas. Minimum on-screen text size: 36 px at 1080p.

**Do not:** use slide templates, bullet lists, stock footage, AI-generated photos, screenshots of papers, or copied figures from papers or textbooks. Recreate every diagram yourself and cite the source in a small chip in the bottom-left corner (for example, “Mikolov et al., 2013”).

### 3.3 Voice and narration: natural, not robotic

**Option A: your own voice (recommended).** It is the strongest signal of authenticity and costs nothing. Record in a quiet, soft-furnished room, 15–20 cm from the microphone, in short paragraphs. Re-record only the sentence that went wrong.

**Option B: open-source TTS that allows commercial use**

| Model | License | Why use it | Notes |
| --- | --- | --- | --- |
| Kokoro-82M | Apache-2.0 ([model card](https://huggingface.co/hexgrad/Kokoro-82M)) | Very natural English for its size; runs on a laptop CPU | Example voice id in the model card: `af_heart`. Pick one voice and never change it. |
| Chatterbox | MIT ([project page](https://www.resemble.ai/learn/models/chatterbox)) | Emotion "exaggeration" control and a fast Turbo variant | Every output carries an inaudible watermark. Keep exaggeration near the default (about 0.5) and lower `cfg_weight` slightly for slower, calmer delivery ([PyPI notes](https://pypi.org/project/chatterbox-tts/0.1.4/)). |

**Avoid** models whose weights are non-commercial for a monetized channel, for example XTTS-v2 (CPML) or Fish Speech (CC-BY-NC-SA), as listed on the [Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/README.md).

**How to keep TTS from sounding mechanical**

1. **Synthesize per sentence or short paragraph**, never a whole script at once.
2. **Insert real silences** at `[beat]` and `[pause]` in the editor. Vary them slightly (0.3, 0.45, 0.4 s…). Identical gaps sound robotic.
3. **Vary sentence length.** The scripts below already mix short and long sentences. Do not "clean them up" into uniform sentences.
4. **Read formulas as meaning.** Scripts never say "sigma of u sub o transpose v sub c". They say what it means.
5. **Spell out symbols and numbers for the TTS:** "three hundred dimensions", "ten to the minus five".
6. **Use the pronunciation table** below. Most TTS engines accept phonetic respellings in place of the word.
7. **Room tone:** keep 0.5 s of very quiet room tone or a soft music bed under silences so they do not sound like dropouts.
8. **Music:** soft, slow, instrumental, royalty-free (for example the YouTube Audio Library). Duck it 20–25 dB under the voice and fade it out under dense explanations.
9. **Pace:** aim for 125–135 words per minute, a calm teaching pace. Calibrate once per voice: synthesize (or record) the first three narration paragraphs of Episode 1, measure the pace, and adjust the engine's speed setting until it lands in that range. Keep the setting fixed for the whole series.

**Pronunciation table** (respellings for TTS)

| Term | Say |
| --- | --- |
| word2vec | "word-to-vec" |
| GloVe | "glove" |
| fastText | "fast text" |
| ELMo | "ELL-moh" |
| BERT / SBERT | "burt" / "ess-burt" |
| SimCSE | "sim C-S-E" |
| ColBERT | "kohl-BAIR" |
| SPLADE | "splayd" |
| FAISS | "face" |
| HNSW | "H-N-S-W" |
| MTEB / MMTEB | "em-teb" / "double-em teb" |
| BEIR | "beer" |
| InfoNCE | "info N-C-E" |
| t-SNE / UMAP | "tee-snee" / "you-map" |
| Matryoshka | "mat-ree-OSH-ka" |
| PMI / PPMI | "P-M-I" / "positive P-M-I" |

**Audio specifications:** 48 kHz WAV, mono voice. Light noise reduction, a gentle de-esser and compression. Master to about −14 LUFS integrated and −1 dBTP true peak.

### 3.4 Toolchain (free for an individual creator)

| Job | Tool | License or condition |
| --- | --- | --- |
| Math animation (vectors, matrices, formulas) | Manim Community Edition | MIT |
| Layout, typography and timing in code | Remotion (React) or Motion Canvas | Remotion is free for individuals and teams of up to 3 people ([license FAQ](https://www.remotion.dev/docs/license/faq)); Motion Canvas is MIT |
| Charts and data | Python (numpy, matplotlib, plotly), animated in Manim or Remotion | Open source |
| Real embeddings for the visuals | gensim, sentence-transformers, scikit-learn (PCA, UMAP) | Open source |
| Voice | Your microphone with Audacity, or Kokoro / Chatterbox | See 3.3 |
| Editing and color | DaVinci Resolve (free version) | Free |
| Subtitles | Export from the script with timings, or align with Whisper | Whisper is MIT |
| Thumbnails | Figma (free tier) or the same Remotion project | Free tier |

**Rule for visuals that show real data:** generate them from real models and real datasets in the companion notebooks, so every plotted point is reproducible.

### 3.5 Pipeline for each episode

1. **Script lock.** Read the script aloud once and fix anything you stumble over.
2. **Fact check.** Every claim in the script maps to a listed source. Open the source and check numbers and names. Run every Hands-on snippet in its notebook and keep the real output.
3. **Voice.** Record or synthesize per paragraph and assemble with real pauses.
4. **Animatic.** Rough boxes and timings on the voice track, before any polish.
5. **Animation.** Build the motifs and the episode-specific scenes.
6. **Edit.** Music bed, sound effects (soft, rare), loudness, color.
7. **Captions.** Upload an edited SRT. Do not rely on auto-captions for technical terms.
8. **QA pass.** Watch on a phone with the sound low. Is every on-screen word readable? Does any shot show something the voice is not saying?
9. **Upload** with the packaging checklist in 3.7.

### 3.6 Accuracy and citation rules

- **Source tiers:** (1) official textbooks in Part 4; (2) the original paper; (3) peer-reviewed surveys. Blogs only when they are the official source (a model card or the official documentation).
- **On screen:** a small citation chip whenever a method, a number or a figure comes from a paper.
- **In the description:** every source with a direct link (arXiv, ACL Anthology, a publisher DOI or an official page).
- **Numbers:** quote the number and its source exactly. If a number varies by setting, say "about" and give the setting.
- **Figures:** never copy. Redraw from the idea and cite.
- **Quotes:** at most one short quote per episode (for example Firth's sentence), always attributed.
- **Leaderboards change.** In episodes 26–32, say "at the time of recording" and show the date on screen.

### 3.7 YouTube packaging

**Title formula:** curiosity plus a concrete noun, at most about 60 characters, with the episode number at the end. Examples: "Why word2vec Works: Negative Sampling Explained · Ep 7", "How Can Math Know 'King' Is Like 'Queen'? · Ep 11".

**Thumbnail:** one strong visual from the episode (an arrow, a cluster, a grid) and at most 3 words. Same corner badge with the episode number on every thumbnail. Same dark background, so the series is recognizable.

**Description template**

```
<One-sentence promise of the episode.>

Chapters
00:00 <cold open question>
00:30 <beat 1>
...
Sources (textbooks and papers)
- <Author, year. Title.> <direct link>
- ...
Practice notebook: <GitHub link to the module notebook>
Series playlist: <link>
Previous: <link> · Next: <link>
#NLP #Embeddings #MachineLearning
```

**Upload settings:** category Education; language English; audience "No, it's not made for kids"; chapters from the description; custom thumbnail; edited captions; end screen with "next episode" and the playlist; the video added to the module playlist and the full-series playlist.

**Pinned comment:** one question from the episode for viewers to answer (for example, "Which word do you think is closest to 'bank' in a model trained on finance news?").

**Altered or synthetic content:** the animation is clearly unrealistic and does not need disclosure. A generic TTS narrator does not impersonate a real person. If you ever clone a real person's voice, or make something realistic with AI, disclose it. Disclosure does not limit reach or monetization ([YouTube help](https://support.google.com/youtube/answer/14328491)).

### 3.8 Policy and monetization notes

- **Originality:** YouTube accepts recurring formats when each video has its own concept, but not templated content with little educational value ([monetization policies](https://support.google.com/youtube/answer/1311392)). Every episode here teaches a different idea with custom visuals, which meets that bar. Do not reuse whole scenes across episodes without new explanation.
- **Long-form watch hours:** watch time from Shorts in the Shorts feed does not count toward the long-form watch-hour threshold ([YPP overview](https://support.google.com/youtube/answer/72851)). This series is long-form on purpose. From 1 February 2027, new applicants need 8,000 qualified watch hours in 12 months (or 20 million qualified Shorts views in 90 days) plus 1,000 subscribers ([Google announcement](https://blog.google/intl/en-mena/product-updates/connect-communicate/new-opportunities-to-earn-and-changes-to-the-youtube-partner-program/)).
- **Shorts as trailers:** cut one 30–45 second insight from each episode (listed per episode) and link it to the full episode with YouTube's "related video" field.

### 3.9 Things you may have forgotten (reminders and suggestions)

1. **A companion GitHub repository** with one notebook per module (outlined in the practice line of each episode) and an MIT license. Viewers trust a channel whose plots they can rerun.
2. **A glossary page** in the repository: every term with a one-line definition and the episode where it first appears.
3. **Consistent notation across episodes:** v for word (input) vectors, u for context (output) vectors, d for dimension, V for vocabulary size, q and p for query and passage. Show the notation card in episode 2 and reuse it.
4. **A "visual vocabulary" library** of the motifs in 3.2, built once in Manim or Remotion. This makes episodes 2–32 much faster.
5. **A fact-check log** in the repository: for each episode, the claims and the page or section of the source that supports them.
6. **Accessibility:** captions on every video, high-contrast colors, no meaning carried by color alone (also use shape or position).
7. **A recording-day checklist** if you use your own voice: same microphone position, same room, same time of day, and a glass of water.
8. **Version control for scripts:** keep scripts in the repository, so corrections are tracked and pinned comments can point to errata.
9. **Errata:** if a mistake is found after upload, pin a correction and fix it in the next episode's recap. Do not silently delete videos.
10. **Translated subtitles** (for example Persian and German) can widen reach at low cost once the English captions are final.
11. **Community tab:** a poll after each module ("Which topic should get a deeper dive?").
12. **Batch production:** write and voice a whole module, then animate it. Switching tasks per episode is slow.
13. **Do not chase leaderboards in the title.** Model rankings change monthly; the concepts in this course do not.
14. **Next series:** after embeddings, the same pipeline can cover tokenization, attention, retrieval-augmented generation or evaluation.
15. **Pinned library versions:** keep a `requirements.txt` with exact versions for the notebooks, and re-run every Hands-on snippet before recording each module. Library APIs change more often than the ideas do.
16. **Licenses of the models you demo:** a few models used in the notebooks have non-commercial licenses (see 6.5). On a monetized channel, prefer the permissively licensed models listed there.

### 3.10 Build spec for a coding agent (script → voice → code → render)

**Goal:** for each episode, the agent produces `epNN.mp4`, `epNN.srt`, `epNN_description.txt` and `epNN_thumbnail.png` from this guide. The only manual steps are the owner's review gates.

**Repository layout**

```
embeddings-course/
  guide/embeddings-course-guide.md     # this file, the source of truth
  tools/
    parse_guide.py                     # guide → episodes/epNN/script.json
    tts.py                             # script.json → audio segments + timing.json
    make_srt.py                        # timing.json → epNN.srt (exact script text)
    make_description.py                # chapters + sources → epNN_description.txt
    check_episode.py                   # automated QA (see below)
  episodes/epNN/
    script.json                        # scenes, segments, on-screen text, code, sources
    audio/sNN_kNN.wav                  # one file per spoken segment
    timing.json                        # start/end of every segment and scene
    data/*.json                        # real embeddings, matrices, plots (from notebooks)
    data/handson.json                  # real output of every Hands-on panel
  requirements.txt                     # exact library versions for all notebooks
  remotion/                            # React + TypeScript video project
    src/style.ts                       # palette, fonts, sizes from 3.2
    src/motifs/                        # MeaningMap, Arrow, Window, Grid, Dial, Loop,
                                       # Library, Notebook, RecapCard, CitationChip,
                                       # TitleSting, EndScreen
    src/episodes/EpNN.tsx              # one composition per episode
  manim/                               # optional: heavy math or 3D scenes, rendered
                                       # to transparent .mov and imported into Remotion
  notebooks/moduleN.ipynb              # practice notebooks; also produce data/*.json
  out/                                 # final renders
```

**Step 1 · Parse.** `parse_guide.py` splits the guide at each `#### Episode N` heading. Inside **Script**, every `[VISUAL]` line opens a new scene; the narration paragraphs after it belong to that scene. `[beat]` and `[pause]` become silence segments. Text inside “On-screen: …” becomes the scene's on-screen strings. A fenced `python` block after a `[VISUAL] The Notebook…` line is never spoken: it becomes the scene's `code` field, one string per line. The **Sources**, **Practice** and **Short** blocks are copied as metadata.

```json
{
  "episode": 7,
  "title": "word2vec, Part 2: Negative Sampling and the Training Tricks",
  "scenes": [
    {
      "id": "s03",
      "visual": "The Loop motif …",
      "onscreen": ["Predict. Compare. Nudge."],
      "segments": [
        {"id": "s03_k01", "type": "speech", "text": "…"},
        {"id": "s03_k02", "type": "silence", "sec": 0.4}
      ]
    },
    {
      "id": "s14",
      "visual": "The Notebook, second panel …",
      "onscreen": [],
      "code": {"language": "python", "lines": ["freq = …", "noise = …"]},
      "segments": [
        {"id": "s14_k01", "type": "speech", "text": "…"},
        {"id": "s14_k02", "type": "silence", "sec": 2.5, "predict": true}
      ]
    }
  ],
  "sources": ["…"],
  "practice": "…",
  "short": "…"
}
```

**Step 2 · Voice.** `tts.py` synthesizes each speech segment separately with one fixed engine, voice and settings (3.3), applies the pronunciation table to the TTS input only, and inserts silences with ±15% random variation (`[beat]` 0.3–0.5 s, `[pause]` 0.8–1.2 s). If the owner records their own voice, the files are named by segment id and `tts.py` only measures them. Before the first module, calibrate the pace to 125–135 words per minute (3.3, item 9) and store the engine setting in the repository. Output: `timing.json` with start and end times for every segment and scene.

**Step 3 · Data.** Real numbers for the visuals (2D projections of real embeddings, co-occurrence matrices, similarity scores) come from the notebooks and are saved to `data/*.json`, with the model name, dataset and date in each file. Every Hands-on panel is executed in order, in the module notebook, with the pinned `requirements.txt`. Its printed output, trimmed to at most 6 lines, is saved to `data/handson.json` and is what the output area shows. Variables a panel uses but does not define (for example `passages` or `corpus_texts`) are defined in the notebook, never on screen.

**Step 4 · Compose.** `EpNN.tsx` reads `script.json`, `timing.json` and `data/`. Each scene lasts as long as its segments (minimum 3 s). Animations are keyed to segment start times, so an arrow grows exactly while the sentence about it is spoken. All motifs come from `src/motifs`. No episode re-implements a motif.

Timing rules:

- **Show, then tell.** Each scene opens with a 1.0–1.5 s visual-only lead-in before its first speech segment.
- **Notebook scenes.** Code lines type in spread over the scene's speech before its first `[pause]`, and the line being discussed stays highlighted.
- **Predict moments.** A `[pause]` that directly follows a question in a Notebook scene lasts 2–3 s instead of 0.8–1.2 s. The Predict badge with a countdown ring shows during it, and the output animates in when it ends.
- **Recap card labels.** The agent writes the three labels (at most 6 words each) from the recap sentences. They are approved at the animatic gate.

**Step 5 · Render.**

```
npx remotion render src/index.ts EpNN out/epNN.mp4 --codec=h264 --crf=18
npx remotion still  src/index.ts EpNN-Thumb out/epNN_thumbnail.png
ffmpeg -i narration_mix.wav -af loudnorm=I=-14:TP=-1:LRA=11 narration_mix_norm.wav
```

Video at 1920×1080, 30 fps (60 fps only for fast motion). Audio is narration plus a music bed ducked 20–25 dB under the voice, normalized as above before muxing.

**Step 6 · Captions and description.** `make_srt.py` writes captions straight from `timing.json` (the exact script text, so no speech recognition is needed). Lines are at most 42 characters, at most 2 lines per caption. `make_description.py` builds chapters from the start time of the first scene of each beat, plus the sources list and links (template in 3.7). The scripts do not name chapters, so the agent drafts 5–7 chapter titles of at most 5 words each: the cold-open question at 00:00, each beat, Hands-on, and Recap. YouTube needs the first chapter at 00:00, at least three chapters, and each chapter at least 10 seconds long. The owner approves the titles at the animatic gate.

**Step 7 · Automated checks (`check_episode.py`)** — the render is rejected if any check fails:

| Check | Pass condition |
| --- | --- |
| Runtime | 7:00–10:30 including end screen. Estimate it from `timing.json` before animating; if it is under 7:00, see the rules below |
| On-screen text | Every string ≤ 8 words; nothing outside the 90% safe area at 1080p. Notebook code: ≤ 10 lines per panel, ≤ 72 characters per line |
| Code | Every Hands-on panel runs without errors in the pinned environment, in order, and its output is in `data/handson.json` |
| Silence | No gap > 3 s without voice, except marked `[pause]` beats and the end screen |
| Sync | Every scene's main animation starts within 0.3 s of its segment |
| Loudness | −14 LUFS ±1, true peak ≤ −1 dBTP |
| Sources | Every link returns HTTP 200 or a redirect to the same paper |
| Captions | SRT covers 100% of narration; text identical to the script |

**Motif component contract** (one React component per motif in `src/motifs`; all colors and fonts come from `style.ts`)

| Component | Main props | Behavior |
| --- | --- | --- |
| `MeaningMap` | `points: {label, x, y, color?}[]`, `highlight?: string[]`, `links?: [a, b][]` | Points fade in; highlighted labels glow; positions come from `data/*.json` |
| `Arrow` | `from`, `to`, `color`, `label?`, `growAt` | Grows from the origin or from a point, starting at `growAt` |
| `Window` | `tokens: string[]`, `start`, `size` | A rounded frame slides over a token strip |
| `Grid` | `rows`, `cols`, `values`, `highlight?: [r, c][]` | Cells fill with brightness proportional to value |
| `Dial` | `value: -1..1`, `label?` | Needle eases to the value |
| `Loop` | `step: "predict" \| "compare" \| "nudge"` | Three pulsing arrows; the active step glows |
| `Library` | `cards: string[]`, `highlight?: number[]` | Shelves of cards; highlighted cards lift out |
| `Notebook` | `lines: string[]`, `highlightLine`, `output: string[]`, `predict: boolean` | Types lines on cue; shows the Predict badge during a predict pause; then reveals `output` |
| `RecapCard` | `image`, `labels: [string, string, string]` | Key image shrinks to one side; one label per recap sentence |
| `CitationChip` | `text` (for example “Mikolov et al., 2013”) | Small chip, bottom-left, while the cited idea is on screen |
| `TitleSting` | `episode`, `title` | 3–4 s, identical motion and sound every episode |
| `EndScreen` | `next`, `playlist` | 20 s, visual only, leaves space for YouTube end-screen elements |

**Review gates for the owner**

0. **Pilot:** build Episode 1 end to end first, pass every check, and fix the pipeline before producing anything else. Then produce module by module.
1. **Module voice check:** before a module is produced, approve one sample paragraph of voice.
2. **Animatic:** a low-resolution render (`--scale=0.5`) of each episode, approved before the full render.
3. **Final watch:** on a phone, with the sound low (3.5, step 8).

**Rules for the agent**

- Never change the narration text. Only the TTS input may use pronunciation respellings.
- Build each scene from its `[VISUAL]` line. If a line is ambiguous, choose the simplest picture that matches the narration and note the choice in a commit message.
- Never draw something the narration does not mention, and never copy figures from papers.
- Keep style constants only in `src/style.ts`.
- If a Hands-on snippet fails because a library changed, fix the code, never the narration. Keep the panel limits and note the change in the commit message. If the narration no longer matches what the code does, stop and flag it for the owner.
- Never pad an episode with silence. If it estimates under 7:00, first use the allowed ranges: lead-ins up to 1.5 s, predict pauses up to 3 s, and a pace down to 125 words per minute. If it is still short, flag it for the owner.
- Commit after each episode, and tag a release when a module is finished.

---

## 4. Official textbooks and chapter map

| Textbook | Free access | Chapters used | Episodes |
| --- | --- | --- | --- |
| Jurafsky & Martin, *Speech and Language Processing*, 3rd ed. draft (release of 19 Aug 2026) | [web.stanford.edu/~jurafsky/slp3](https://web.stanford.edu/~jurafsky/slp3/) | Ch. 5 Embeddings; Ch. 6 Neural Networks; Ch. 7 Transformers and Pretraining; Ch. 9 Masked Language Models; Ch. 10 Interpretability; Ch. 11 Information Retrieval and RAG; App. I Word Senses and WordNet; App. J PPMI | 1–14, 18–20, 23–25 |
| Eisenstein, *Introduction to Natural Language Processing* (MIT Press, 2019) | [Open draft (PDF)](https://github.com/jacobeisenstein/gt-nlp-class/blob/master/notes/eisenstein-nlp-notes.pdf) | Ch. 14 Distributional and distributed semantics | 3–9, 12, 14 |
| Pilehvar & Camacho-Collados, *Embeddings in Natural Language Processing* (Morgan & Claypool / Springer, 2020) | [Publisher page](https://doi.org/10.1007/978-3-031-02177-0) | Word, sense, contextualized and sentence embeddings; ethics and bias | 3–21 |
| Manning, Raghavan & Schütze, *Introduction to Information Retrieval* (Cambridge, 2008) | [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/) | Ch. 6 Scoring, term weighting and the vector space model; Ch. 18 Matrix decompositions and latent semantic indexing | 2, 4, 23–25 |
| Goodfellow, Bengio & Courville, *Deep Learning* (MIT Press, 2016) | [deeplearningbook.org](https://www.deeplearningbook.org/) | Sec. 12.4 Natural Language Processing (neural language models, word embeddings) | 5–7 |
| Zhang, Lipton, Li & Smola, *Dive into Deep Learning* (Cambridge, 2023) | [d2l.ai, Ch. 15](https://d2l.ai/chapter_natural-language-processing-pretraining/) | 15.1–15.7 word2vec, approximate training, GloVe, subword embedding, similarity and analogy; 15.8–15.10 BERT | 6–11, 19 |
| Goldberg, *A Primer on Neural Network Models for NLP* (JAIR, 2016) | [arXiv:1510.00726](https://arxiv.org/abs/1510.00726) | Sections on word embeddings and their training | 5–9 |
| Stanford CS224N (official course materials) | [web.stanford.edu/class/cs224n](https://web.stanford.edu/class/cs224n/) | Word vectors lectures and notes | 2–10 |

---

## 5. Episodes

### Module 1 · Meaning as geometry

---

#### Episode 1 · What Is an Embedding?

`Target 7–8 min · Module 1`

**By the end, viewers can:** explain an embedding as a list of numbers that places meaning in a space where nearness means similarity, and name the four eras of embedding methods.

**Script**

[VISUAL] Dark screen. Three words fade in one after another: “cat”, “dog”, “carburetor”.

Here are three words. Two of them belong together. [beat] You knew which two before I finished the sentence.

But a computer doesn't see meaning. It sees symbols. A "c", an "a", a "t". To a machine, "cat" is no closer to "dog" than it is to "carburetor". [pause]

So how do search engines, translation tools and chatbots know that some words, and some sentences, mean similar things? [beat] The answer is one idea. This whole series is about it. It's called an embedding.

[VISUAL] Title sting: “Embeddings, Explained · Episode 1”.

An embedding is a list of numbers that stands for a piece of language. A word, a sentence, a whole document. [beat] That's it. A list of numbers. Maybe three hundred of them. Maybe a thousand.

Here's the trick, though. The numbers are chosen so that things with similar meanings get similar lists. And when two lists of numbers are similar, we can measure it.

[VISUAL] The Meaning Map: an empty dark plane with a faint grid. Dots fly in and settle: “cat”, “dog”, “puppy” cluster together; “carburetor”, “engine”, “piston” settle far away.

Think of each list as a location. With two numbers, you get a point on a flat map. With three, a point in a room. With three hundred, a point in a space nobody can picture... but the math works exactly the same way. [beat]

On this map, "cat" and "dog" land close together. "Engine" and "carburetor" land somewhere else. Distance becomes a stand-in for difference in meaning. [pause]

Why is that useful? Because once meaning is geometry, a computer can work with it. It can find the nearest neighbors of a word. It can group documents by topic without being told the topics. And it can find an answer even when the answer uses completely different words from your question.

[VISUAL] A card “How do I fix a flat tire?” lands on the map next to a card “Repairing a punctured bike wheel”. A thin line connects them. “On-screen: No shared keywords. Still close.”

Look at these two sentences. They share almost no words. A keyword search would miss the connection. [beat] An embedding search finds it, because both sentences land in the same neighborhood of meaning.

So where do these numbers come from? Nobody types them in by hand. They're learned from text. A lot of text. [beat] And the core insight is old. Much older than deep learning.

[VISUAL] A timeline grows from left to right. Points light up: “1954 · Harris”, “1957 · Firth”, “1990 · LSA”, “2003 · Neural language model”, “2013 · word2vec”, “2018 · ELMo, BERT”, “2019 · Sentence-BERT”, “2022+ · General-purpose embedders”, “2024+ · LLM-based embedders”.

In the nineteen-fifties, linguists noticed that words used in similar contexts tend to have similar meanings. In J. R. Firth's famous words: you shall know a word by the company it keeps. [beat]

In nineteen ninety, researchers turned that idea into big tables of word counts and compressed them. That was Latent Semantic Analysis.

In two thousand three, a neural network learned word vectors as a side effect of predicting the next word.

In two thousand thirteen, word2vec made this fast enough to train on billions of words. And a strange result, "king" minus "man" plus "woman" lands near "queen", made embeddings famous.

Then came context. In two thousand eighteen, models like ELMo and BERT gave the same word different vectors in different sentences. The bank of a river and the bank that holds your money finally got different points.

From two thousand nineteen on, the focus moved to whole sentences and passages, trained so that a question lands near its answer. [beat] And today, large language models themselves are being turned into embedding models. [pause]

[VISUAL] The timeline folds into four colored bands: “Counting”, “Static word vectors”, “Contextual vectors”, “Sentence and retrieval embedders”.

So you can think of the history in four eras. Counting. Static word vectors. Contextual vectors. And general-purpose embedders built for search. This series walks through all four, in that order, and finishes with what the latest research surveys say is settled... and what is still open.

Before we go, let's clear up one common misunderstanding.

[VISUAL] A single dot “cat” with its numbers beside it: “0.21, −0.73, 0.05, …”. A magnifier hovers over “−0.73”. “On-screen: Is number 2 ‘animal-ness’? Usually not.”

People often assume each number in an embedding means something on its own. Number seven is "animal-ness", number twelve is "size". [beat] Usually, it doesn't work that way. The meaning lives in the relationships between vectors: their distances and directions, not any single coordinate. Later we'll see that some *directions* do carry meaning, but you have to find them. They don't come labeled. [pause]

[VISUAL] The Notebook slides in from the right while the two tire cards from the cold open shrink into the corner. Lines type in one at a time; the current line glows.

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")
a = "How do I fix a flat tire?"
b = "Repairing a punctured bike wheel"

emb = model.encode([a, b])
print(emb.shape)                      # (2, 384)
print(model.similarity(emb[0], emb[1]))
print(set(a.lower().split()) & set(b.lower().split()))
```

Let's see this for real. You don't need to train anything today: a small, free model will do. [beat]

We load a model called all-MiniLM, give it our two sentences about the tire and the bike wheel, and ask for their embeddings. Each sentence comes back as a list of three hundred and eighty-four numbers. That's the "list of numbers" from the start of this episode, made real.

The next line compares the two lists with cosine similarity, a measure we'll unpack properly in the next episode. For now, higher means closer. [beat]

Before we look, a quick prediction. How many words do these two sentences have in common? [pause]

Just one: the word "a". A keyword search would see two unrelated sentences. But the similarity score should come out clearly positive, far above what you'd get for two unrelated sentences. Swap in a sentence about cooking, and watch the score fall.

The notebook for this episode is linked in the description, so you can type your own sentences and see where they land.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. An embedding is a list of numbers that represents a piece of language. Similar meanings get nearby points. And those points are learned from the way words are used in real text.

Next time, we'll build the tools to measure "nearby": vectors, dot products and cosine similarity. And we'll see why the most obvious way to turn words into numbers fails completely.

[VISUAL] End screen: next episode and the series playlist.

**Sources**

- Jurafsky & Martin, *Speech and Language Processing* (3rd ed. draft, Aug 2026), Ch. 5 "Embeddings". [web.stanford.edu/~jurafsky/slp3](https://web.stanford.edu/~jurafsky/slp3/)
- Harris, Z. (1954). Distributional Structure. *Word* 10(2–3). [doi.org/10.1080/00437956.1954.11659520](https://doi.org/10.1080/00437956.1954.11659520)
- Firth, J. R. (1957). A synopsis of linguistic theory 1930–1955. In *Studies in Linguistic Analysis*. Oxford: Blackwell. (Cited in SLP3 Ch. 5.)
- Pilehvar & Camacho-Collados (2020). *Embeddings in Natural Language Processing*, Ch. 1–2. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)
- Nie et al. (2024–2025). When Text Embedding Meets Large Language Model: A Comprehensive Survey (history section). [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)

**Practice:** with the `sentence-transformers` library and the small `all-MiniLM-L6-v2` model, compute the cosine similarity of the two tire sentences, then compare with a simple word-overlap score.

**Short:** "Two sentences share no words, yet a computer knows they mean the same thing." (30 s)

---

#### Episode 2 · From One-Hot to Similarity: Vectors, Dot Products and Cosine

`Target 7–8 min · Module 1`

**By the end, viewers can:** explain one-hot encoding and why it fails, compute a dot product and a cosine similarity by hand, and say when cosine and distance disagree.

**Script**

[VISUAL] A vocabulary list scrolls past: “aardvark … cat … dog … zebra”. Each word receives an index number.

Let's give every English word a number. "Aardvark" is word one. "Cat" is word nine thousand and something. "Dog" is word eleven thousand. [beat] Easy. But we've just made a mistake. It's the mistake this whole field had to escape.

[VISUAL] Title sting: “Episode 2”.

Last time, we said an embedding is a list of numbers where similar meanings land close together. Today we'll build the tools to measure "close"... and see why the obvious first attempt, called one-hot encoding, can't do the job.

[VISUAL] The Arrow: a 2D plane; an arrow grows from the origin to the point (3, 2). The coordinates appear beside the tip.

First, vectors. A vector is just an ordered list of numbers. With two numbers, you can draw it as an arrow from the origin. Three to the right, two up. [beat] Every arrow has a length and a direction. Hold on to those two words, length and direction. Everything in embeddings comes back to them.

[VISUAL] A very long row of boxes labeled “50,000 slots”. One box lights up for “cat”. Then a different single box lights up for “dog”.

Now, the simplest way to turn a word into a vector is called one-hot encoding. Make a vector as long as your vocabulary, say fifty thousand slots. For "cat", put a one in the cat slot and zeros everywhere else. For "dog", a one in the dog slot.

It works for telling words apart. But look at what it says about meaning. [beat] Every word is exactly as far from every other word. "Cat" is as different from "dog" as it is from "democracy". Geometrically, all these vectors stand at right angles to each other. [pause]

[VISUAL] “On-screen: Every word equally different.” Then: “On-screen: 50,000 numbers. One is useful.”

There's a practical problem too. Fifty thousand numbers per word, almost all zeros. And a model can't share anything it learns between words. If it learns something useful about "dog", the word "puppy" gets no benefit at all.

[VISUAL] Two arrows, a and b, from the origin. Their components multiply pairwise and the products slide together into a sum.

So how do we measure similarity between two vectors? The workhorse is the dot product. Multiply the two vectors position by position, then add up the results. [beat]

When two vectors point the same way, the products add up to a large positive number. When they stand at right angles, the sum is zero. When they point in opposite directions, it's negative.

And now you can see exactly why one-hot vectors fail. The dot product of any two *different* one-hot vectors is always zero. To the math, no two words are related at all.

[VISUAL] The Dial appears under the arrows. As arrow b rotates around arrow a, the needle moves from 1, to 0 at a right angle, to −1 when opposite.

The dot product has one quirk. It also grows with length. A long vector gets big dot products with everything. In count-based vectors, frequent words get long vectors, so they would look similar to everything. [beat]

The fix is to divide by the two lengths. What's left depends only on the angle between the arrows. That's cosine similarity. It's one for the same direction, zero for unrelated, minus one for opposite. [pause]

[VISUAL] The formula builds term by term, each part colored like its arrow: “cos(a, b) = a · b / (‖a‖ ‖b‖)”.

Cosine similarity will be our ruler for the entire series. When someone says two embeddings are "close", they almost always mean the cosine between them is high.

[VISUAL] A small notation card slides in and stays in the corner: “v = a word's vector · d = dimensions · V = vocabulary size”.

Here's the notation we'll use from now on. We'll call a word's vector "v", the number of dimensions "d", and the size of the vocabulary "capital V". A typical word embedding has a few hundred dimensions, while the vocabulary can hold fifty thousand words or more. [beat] So our goal is clear. Replace a one-hot vector as long as the vocabulary with a short, dense vector, where similar words point in similar directions.

[VISUAL] Two arrows of very different lengths pointing the same way. “On-screen: Cosine ignores length.” A dashed segment joins their tips.

Now, a common mistake: assuming that cosine and distance always agree. The straight-line distance between the tips of two arrows does care about length. Two vectors can point the same way, so their cosine is one, while their tips are far apart. [beat]

That's why many modern embedding models scale every vector to length one. On that sphere, cosine and distance tell the same story, and the plain dot product *is* the cosine. You'll see that trick again when we get to search. [pause]

[VISUAL] The Notebook, first panel. On the right, the arrows a and b from this episode redraw themselves from the numbers in the code, with the Dial underneath reading the cosine.

```python
import numpy as np

a = np.array([3.0, 2.0])
b = np.array([1.0, 2.5])
print(a @ b)                                  # dot product: 8.0
norms = np.linalg.norm(a) * np.linalg.norm(b)
print(round(a @ b / norms, 3))                # cosine
print(round(np.linalg.norm(a - b), 3))        # distance between tips
```

Now let's do all of this in a few lines of Python, with numpy. [beat]

Two small vectors. a points to three, two, just like our arrow, and b points to one, two and a half. The at sign is Python's way of writing a dot product: multiply the matching numbers and add them up. Three plus five, so eight. Divide by the two lengths, and we get the cosine. Then the plain distance between the two tips, for comparison.

[VISUAL] The Notebook, second panel. A strip of 50,000 boxes appears twice, with one lit box in each, at different positions.

```python
cat = np.zeros(50_000); cat[9_000] = 1        # one-hot "cat"
dog = np.zeros(50_000); dog[11_000] = 1       # one-hot "dog"
print(cat @ dog)                              # 0.0

unit = lambda v: v / np.linalg.norm(v)
print(round(unit(a) @ unit(b), 3))            # same as the cosine
```

Here's a prediction to make before we run the next lines. Two one-hot vectors, fifty thousand slots each, one for "cat" and one for "dog". What will their dot product be? [pause]

Zero. And it would be zero for "cat" and "carburetor", too. That's the whole problem with one-hot vectors, in a single number.

The last line shrinks both of our small vectors to length one, and takes the plain dot product. It matches the cosine exactly. That's why so many systems normalize their embeddings once, up front, and then use the fast dot product forever after. [beat]

In the notebook, change the numbers, rotate b around a, and watch the cosine travel from one, through zero, to minus one.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Vectors have a length and a direction. One-hot vectors keep words apart but make every pair equally unrelated. Cosine similarity measures the angle between vectors, and it's the standard ruler for embeddings.

Next time: if we can't hand-pick the numbers, where do good ones come from? The answer starts with an idea from nineteen-fifties linguistics. You can know a word by the company it keeps.

[VISUAL] End screen.

**Sources**

- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 "Embeddings" (cosine similarity). [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 6 (vector space model and cosine). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)
- Goldberg (2016). A Primer on Neural Network Models for Natural Language Processing (one-hot versus dense features). [arXiv:1510.00726](https://arxiv.org/abs/1510.00726)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.1 (why one-hot vectors are a bad choice). [d2l.ai 15.1](https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html)

**Practice:** in numpy, compute the dot product, cosine similarity and Euclidean distance for three toy vectors and for two one-hot vectors; then normalize the vectors and check that dot product equals cosine.

**Short:** "Why 'cat' and 'democracy' look equally different to a computer." (one-hot vectors)

---

#### Episode 3 · Know a Word by Its Company: Co-occurrence and PMI

`Target 7–8 min · Module 1`

**By the end, viewers can:** state the distributional hypothesis, build a word–context co-occurrence matrix, and explain why PPMI weighting beats raw counts.

**Script**

[VISUAL] Three sentences appear one by one, each with the made-up word “florp” highlighted: “She sliced the florp into the salad.” “Florp is rich in vitamin C.” “The market had fresh florp today.”

You've never seen the word "florp". It doesn't exist; I made it up. [beat] But listen to how it's used. "She sliced the florp into the salad." "Florp is rich in vitamin C." "The market had fresh florp today."

You already have a guess. Some kind of fruit or vegetable. [beat] You just learned a meaning from context alone.

[VISUAL] Title sting: “Episode 3”.

Last time, one-hot vectors made every word equally unrelated. Today we build vectors that actually capture meaning, using nothing but counting.

[VISUAL] Two citation chips appear: “Harris, 1954” and “Firth, 1957”.

In nineteen fifty-four, the linguist Zellig Harris argued that differences in meaning go together with differences in the contexts where words appear. A few years later, J. R. Firth gave it a memorable form: you shall know a word by the company it keeps. [beat]

This is the distributional hypothesis. Every method in this series rests on it. word2vec, GloVe, BERT, modern sentence embedders: all of them learn meaning from context.

[VISUAL] The Window slides over the sentence “the cat sat on the soft mat”. With “cat” at the center, the words within two positions on each side light up.

Let's turn the idea into numbers. Take a big pile of text and pick a window: say, two words on each side. Every time a word appears, look at the words inside its window and count them. [beat]

Do that for every word in the collection, and you get a table. One row per word, one column per context word. Each cell says how often the two appeared near each other.

[VISUAL] The Grid fills in. Rows: “cat”, “dog”, “engine”. Columns: “pet”, “fur”, “vet”, “fuel”, “oil”. The “cat” and “dog” rows light up in the same columns; the “engine” row lights up under “fuel” and “oil”.

Now each row is a vector. And look: the rows for "cat" and "dog" have big numbers in the same columns. "Pet", "fur", "vet". The row for "engine" lights up somewhere else entirely. [beat] Take the cosine between the rows, and "cat" and "dog" come out similar. We have meaning from counting. [pause]

There's a sister version of this table used in search, where the columns are documents instead of words. That's a term-document matrix, and it's how classic search engines represent text. Same idea, different notion of context.

[VISUAL] A new column labeled “the” glows huge across every row. “On-screen: ‘the’ is everywhere.”

But raw counts have a problem. The biggest numbers belong to words like "the", "of" and "and". They appear next to everything, so they tell us almost nothing. [beat]

We need a better question. Not "how often do these two words appear together?" but "how much *more* often than we'd expect by chance?"

[VISUAL] A balance scale. Left pan: “seen together”. Right pan: “expected if unrelated”. The ratio forms between them, then a logarithm wraps around it.

That's what pointwise mutual information, or PMI, measures. Take the probability of seeing the two words together. Divide it by what you'd expect if they were unrelated: the probability of the first word times the probability of the second. Then take the logarithm. [beat]

If two words appear together more often than chance, PMI is positive. Exactly as often as chance, zero. Less often, negative.

In practice, the negative values are unreliable. To be sure two words *avoid* each other, you'd need enormous amounts of text. So we usually clip negative values to zero. That version is called positive PMI, or PPMI.

[VISUAL] The grid re-colors with PPMI: the “the” column fades to dark; “fur”, “vet” and “pet” brighten in the “cat” and “dog” rows.

Re-weight the table with PPMI, and the useless columns fade, while the informative ones stand out. [pause]

In search, the same instinct gave us TF-IDF. A word counts more if it's frequent in this document but rare across the whole collection. Different formula, same spirit: reward what's informative, discount what's everywhere.

[VISUAL] A single, very bright cell: row “aardwolf”, column “termites”. “On-screen: PMI loves rare words.”

Now, one trap. PMI is biased toward rare words. "Aardwolf" is a rare animal that eats termites. If it shows up only a handful of times, always next to "termites", its PMI looks enormous, even though we have very little evidence. [beat]

A common fix is to smooth the probabilities of the context words, for example by raising their counts to the power of three quarters before normalizing. Remember that three quarters. We'll meet it again inside word2vec. [pause]

[VISUAL] The Notebook, first panel. As the loop line types in, the Window slides along a strip of text8 words, and cells of a small Grid tick upward.

```python
from collections import Counter
import numpy as np

words = open("text8").read().split()[:1_000_000]
vocab = [w for w, _ in Counter(words).most_common(5_000)]
idx = {w: i for i, w in enumerate(vocab)}
C = np.zeros((5_000, 5_000), dtype=np.float32)
for i, w in enumerate(words):                 # window of 2 each side
    for c in words[max(0, i - 2):i] + words[i + 1:i + 3]:
        if w in idx and c in idx: C[idx[w], idx[c]] += 1
```

Time to count some contexts ourselves. We'll use text8, a free sample of English Wikipedia that word-vector tutorials have used for years. [beat]

The first panel reads a million words and keeps the five thousand most frequent ones. Then it slides a window of two words on each side across the text, and adds one to a cell every time two words meet. That loop is the entire counting idea from this episode. It takes a little while to run, so it's a good moment to refill your coffee.

[VISUAL] The Notebook, second panel. The Grid's raw counts dim and re-light as PPMI values; then a short list of neighbor words appears beside “music”.

```python
P = C / C.sum()
pw = P.sum(axis=1, keepdims=True)             # P(word)
pc = C.sum(axis=0) ** 0.75
pc = pc / pc.sum()                            # smoothed P(context)
with np.errstate(divide="ignore"):
    ppmi = np.maximum(np.log(P / (pw * pc)), 0)

U = ppmi / (np.linalg.norm(ppmi, axis=1, keepdims=True) + 1e-9)
sims = U @ U[idx["music"]]
print([vocab[j] for j in sims.argsort()[::-1][1:9]])
```

The second panel turns counts into PPMI. We divide by the total to get probabilities, compare each pair with what chance would predict, take the log, and set the negative values to zero. Notice the little power of three-quarters on the context counts. That's the smoothing that stops rare contexts from getting huge scores.

Then we normalize every row and ask for the nearest neighbors of "music". Before we run it, what do you expect to see? [pause]

Words from the same world should rise to the top: genres, instruments, words like "songs" or "album". Now try the experiment from the practice task. Remove the three-quarter power, run it again, and see whether rare, noisy words start creeping into the list.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Meaning lives in context. Counting contexts gives every word a vector. Weighting the counts with PPMI makes those vectors far more informative than raw counts.

There's still a catch. These vectors are as long as the vocabulary, and mostly zeros. Next episode, we'll squeeze them into a few hundred dense dimensions with a classic tool from linear algebra: the singular value decomposition.

[VISUAL] End screen.

**Sources**

- Harris, Z. (1954). Distributional Structure. *Word* 10(2–3). [doi.org/10.1080/00437956.1954.11659520](https://doi.org/10.1080/00437956.1954.11659520)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 "Embeddings" and Appendix J "PPMI". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Church, K. & Hanks, P. (1990). Word Association Norms, Mutual Information, and Lexicography. *Computational Linguistics* 16(1). [ACL Anthology J90-1003](https://aclanthology.org/J90-1003/)
- Turney, P. & Pantel, P. (2010). From Frequency to Meaning: Vector Space Models of Semantics. *JAIR* 37. [arXiv:1003.1141](https://arxiv.org/abs/1003.1141)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings (context distribution smoothing). *TACL*. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 6 (tf-idf). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)

**Practice:** build a word–context matrix (window ±2) on a small corpus such as `text8`, convert it to PPMI with and without the 0.75 smoothing, and list the nearest neighbors of five words in each version.

**Short:** "Learn the meaning of a word that doesn't exist, in 20 seconds." (the distributional hypothesis)

---

#### Episode 4 · Compressing Meaning: SVD and Latent Semantic Analysis

`Target 7–8 min · Module 1`

**By the end, viewers can:** explain what truncated SVD does to a word–context matrix, why compression helps generalization, and what LSA contributed to search.

**Script**

[VISUAL] A gigantic grid zooms out like a starfield: almost every cell is black, a few are lit. A counter reads “50,000 × 50,000”.

This is a co-occurrence table for fifty thousand words. Two and a half billion cells. Almost all of them are zero. [beat] Somewhere inside this mostly empty table is a compact picture of meaning. Today we pull it out.

[VISUAL] Title sting: “Episode 4”.

Last time, we built word vectors by counting contexts and weighting them with PPMI. They work, but every vector is as long as the vocabulary. Today: how to compress them to a few hundred numbers, and why compression makes them *better*, not just smaller.

[VISUAL] Two rows side by side: “car” lights up under “drive” and “park”; “automobile” lights up under “industry” and “manufacturer”. The Dial between them shows a low cosine.

Sparse vectors have a weakness. "Car" and "automobile" mean the same thing, but in real text they might keep slightly different company. If their non-zero columns hardly overlap, their cosine is low. [beat]

What we want is a representation that notices that "drive", "park" and "industry" are themselves related. One that finds the hidden themes behind the columns.

[VISUAL] The matrix X splits into three pieces sliding apart: U, a diagonal Σ with bars of decreasing height, and V transposed.

Linear algebra has exactly the tool for this. The singular value decomposition, or SVD, says that any matrix can be written as a product of three pieces. [beat]

Think of it as finding the best possible set of axes for the data. The first new axis captures the strongest pattern in the whole table. The second captures the strongest pattern that's left over. And so on.

The middle piece tells you how important each axis is. Its numbers are called singular values, and in language data they shrink quickly.

[VISUAL] The singular-value bars: tall on the left, collapsing toward zero on the right. A vertical cut line drops at “k = 300”.

Here's the key move. Keep only the top few hundred axes and throw the rest away. A classic result, the Eckart–Young theorem, says that this cut-down version is the best possible approximation of the original table with that many dimensions, in the least-squares sense. [beat]

Now every word is a dense vector of, say, three hundred numbers instead of fifty thousand. [pause]

[VISUAL] On the Meaning Map, “car” and “automobile” now appear as dense points and drift together. A faint axis passes through both, labeled “vehicles?”.

And something good happens. Words that share neighbors of neighbors get pulled together. "Car" and "automobile" now land close, because the compressed axes capture the theme they both belong to. The compression doesn't just save space. It *generalizes*.

[VISUAL] The Library motif: a query card “cars” glides along the shelves and stops at a document card that only contains the word “automobile”. “On-screen: LSA, 1990”.

This idea has a famous name: Latent Semantic Analysis, introduced by Deerwester and colleagues in nineteen ninety. They applied SVD to a term-document matrix to improve search. A query about cars could now find documents that only said "automobile". [beat] "Latent" means hidden. The method discovers hidden dimensions of meaning. In information retrieval, the same technique is called Latent Semantic Indexing.

[VISUAL] A pipeline assembles left to right: “count” → “PPMI” → “SVD” → “dense vectors”.

In practice, people apply SVD to the PPMI table from last episode, not to raw counts, and it works much better. Two small choices matter more than you'd expect. [beat]

First, how much to trust each axis. You don't have to multiply each axis by its full singular value. Damping them, or even ignoring them, often helps on word-similarity tests.

Second, how many dimensions to keep. Too few, and distinct meanings blur together. Too many, and you keep the noise. A few hundred is the usual compromise.

[VISUAL] A single axis labeled “dimension 1 = ?” with frequent words like “the”, “of”, “and” sliding to one end.

Here's the common mistake: reading the first axis as the most important *topic*. Often the first axis mostly tracks how frequent a word is, not what it means. That's one more reason to compare whole directions with cosine instead of reading off single coordinates. [pause]

[VISUAL] The Notebook, first panel. The tall PPMI Grid from Episode 3 squeezes sideways into a narrow band of 50, then 100, then 300 columns, while three neighbor lists for “car” fill in one by one.

```python
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import normalize

for k in (50, 100, 300):
    svd = TruncatedSVD(n_components=k, random_state=0)
    W = normalize(svd.fit_transform(ppmi))     # one row per word
    sims = W @ W[idx["car"]]
    print(k, [vocab[j] for j in sims.argsort()[::-1][1:7]])
```

Let's compress the table from the last episode. Same five thousand words, same PPMI matrix. [beat]

scikit-learn has truncated SVD built in. One line keeps the first k axes, and gives every word a short, dense vector. We'll try fifty, a hundred and three hundred axes, normalize the rows, and print the nearest neighbors of "car" for each setting.

Watch the lists as k grows. With fifty axes the space is coarse, so you'll often see broadly related words: roads, trains, transport. With more axes, the neighbors usually get more specific. There's no single right k. It depends on what you want the space to capture.

[VISUAL] The Notebook, second panel. Four word pairs appear in a small table with two columns, “raw” and “compressed”; the bars for “big–large” are highlighted.

```python
pairs = [("car", "vehicle"), ("big", "large"),
         ("city", "town"), ("car", "music")]   # the last is a control
R = normalize(ppmi)                            # raw PPMI rows
for x, y in pairs:
    raw = R[idx[x]] @ R[idx[y]]
    svd300 = W[idx[x]] @ W[idx[y]]             # W from k = 300
    print(f"{x}-{y}: raw {raw:.2f}  compressed {svd300:.2f}")
```

The second panel is a tiny similarity test. Four pairs of words: "car" and "vehicle", "big" and "large", "city" and "town", and a control pair, "car" and "music". For each pair, we compare the cosine in the raw PPMI rows with the cosine in the compressed vectors. [beat]

Here's the question to think about before you look. Which version will give "big" and "large" the higher score? [pause]

Often it's the compressed one. In the raw table, two words only look similar if they share exact context words. After compression, they can be similar because their contexts are *similar*, even when they're not identical. That's generalization, the point of this episode, showing up in a few numbers. The control pair should stay low in both.

Four pairs is far too few for a real conclusion, of course. Episode twelve shows how proper word-similarity benchmarks work. For now, play with k, add your own pairs, and see where compression helps, and where it blurs different words together.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Notice what we've done in four episodes. Count the contexts. Reweight them. Compress them. That pipeline gives surprisingly strong word vectors.

But it has limits. SVD on a huge table is expensive. Adding new text means recomputing everything. And every context window is treated the same way. [beat]

In the early two-thousands, researchers asked a different question. What if, instead of counting and compressing, a neural network simply *learned* the vectors while trying to predict words? That's next.

[VISUAL] End screen.

**Sources**

- Deerwester, S., Dumais, S., Furnas, G., Landauer, T. & Harshman, R. (1990). Indexing by Latent Semantic Analysis. *JASIS* 41(6). [DOI](https://doi.org/10.1002/%28SICI%291097-4571%28199009%2941%3A6%3C391%3A%3AAID-ASI1%3E3.0.CO%3B2-9)
- Landauer, T. & Dumais, S. (1997). A Solution to Plato's Problem: The Latent Semantic Analysis Theory. *Psychological Review* 104(2). [doi.org/10.1037/0033-295X.104.2.211](https://doi.org/10.1037/0033-295X.104.2.211)
- Eckart, C. & Young, G. (1936). The approximation of one matrix by another of lower rank. *Psychometrika* 1. [doi.org/10.1007/BF02288367](https://doi.org/10.1007/BF02288367)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 18 "Matrix decompositions and latent semantic indexing". [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Levy, Goldberg & Dagan (2015) (eigenvalue weighting and dimension choices). [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)

**Practice:** apply scikit-learn's `TruncatedSVD` (k = 50, 100, 300) to the PPMI matrix from Episode 3 and compare nearest neighbors and a small similarity test across the three settings.

**Short:** "How squeezing a giant table teaches a computer that 'car' means 'automobile'."

---

### Module 2 · Learning word vectors with neural networks

---

#### Episode 5 · Neural Language Models: Embeddings as Learned Parameters

`Target 7–8 min · Module 2`

**By the end, viewers can:** explain how a neural language model learns word vectors as a side effect of predicting the next word, why similar words end up close, and why the softmax over the vocabulary was the bottleneck.

**Script**

[VISUAL] A phone keyboard. The user types “I'll see you” and three suggestions appear: “tomorrow”, “soon”, “later”.

Your phone guesses the next word you're going to type. "I'll see you..." tomorrow. Soon. Later. [beat] To guess well, a model has to know that "tomorrow" and "later" can play the same role in a sentence. And that knowledge, it turns out, is exactly what an embedding is.

[VISUAL] Title sting: “Episode 5”.

So far, we've built word vectors by counting and compressing. Today we flip the approach. We let a neural network learn the vectors, just by practicing one task: predicting the next word.

[VISUAL] The sentence “the cat sat on the ___” with probability bars above three candidates: “mat”, “sofa”, “floor”.

A language model assigns probabilities to what comes next. Classic language models did this with counts of short word sequences, called n-grams. How often does "sat on the mat" appear, compared with "sat on the"? [beat]

The trouble is generalization. Suppose the training text contained "the cat sat on the mat" but never "the dog sat on the rug". A count-based model has no idea these are almost the same sentence. To it, every word is still a separate symbol. The one-hot problem, again.

[VISUAL] A network assembles from left to right: three input words → each passes through one shared tall table labeled “C” (one row per vocabulary word) → three short vectors → joined end to end → a hidden layer → an output layer of scores over the whole vocabulary → probability bars.

In two thousand three, Yoshua Bengio and colleagues proposed a neural probabilistic language model. Here's the idea. [beat]

Every word in the vocabulary gets a row in a table: a short vector of, say, sixty or a hundred numbers. To predict the next word, the network looks up the vectors of the previous few words, joins them together, passes them through a hidden layer, and finally gives a score to every word in the vocabulary.

The crucial part: that table of word vectors is not fixed. It's learned, together with the rest of the network.

[VISUAL] The Loop motif: “predict” → “compare with the real next word” → “nudge every number a little”.

Training works like this. The model predicts. We compare its prediction with the word that actually came next. Then we nudge every number in the network, including the word vectors, a little bit in the direction that would have made the right word more likely. That's gradient descent. Repeat it millions of times. [pause]

And here's what falls out. Words that appear in similar contexts need to produce similar predictions. The cheapest way for the network to do that is to give them similar vectors.

[VISUAL] On the Meaning Map, “cat” and “dog” start far apart and drift closer with each pulse of the Loop.

So "cat" and "dog" drift together. Not because anyone told them to, but because it helps the prediction task. [beat] That's the big idea of this whole module. Embeddings are learned parameters. They're a by-product of a prediction task.

[VISUAL] The output layer stretches into an enormous wall of 100,000 score cells. A cost counter spins up fast.

There was one big problem: speed. To turn scores into probabilities, the network applies a function called softmax. It makes every score positive and divides by the total, so the probabilities add up to one. [beat] But that means computing a score for *every* word in the vocabulary, at every single training step. With a hundred thousand words, that's slow.

[VISUAL] Two text windows side by side: “the cat sat on the mat” with a high score and a check mark; “the cat sat on the democracy” with a low score and a cross.

Others pushed the idea forward with cheaper training signals. Around two thousand eight, Ronan Collobert and Jason Weston trained word vectors without predicting the exact next word. The network only had to give a real piece of text a higher score than the same text with one word swapped for a random one. [beat] Their vectors helped many tasks at once: tagging parts of speech, finding names of people and places, and labeling who did what to whom in a sentence.

Then, in two thousand ten, Joseph Turian and colleagues showed that simply plugging pre-trained word vectors into existing systems as extra features made those systems better. Word vectors had become reusable. [pause]

[VISUAL] “On-screen: The goal was language modeling.”

A common misunderstanding is that these early networks were designed to make word embeddings. They weren't. The embeddings were a side effect of a different goal. [beat] You'll see this pattern again and again in this series. BERT, sentence embedders, even large language models: all of them produce useful vectors *because* of what they were trained to predict.

[VISUAL] The Notebook, first panel. As each line of the model types in, a matching block lights up in a small diagram beside it: embedding table, hidden layer, output layer with a very wide row of scores.

```python
import torch, torch.nn as nn
class TinyLM(nn.Module):                     # 3 words in, 1 word out
    def __init__(self, V, d=50, h=128):
        super().__init__()
        self.emb = nn.Embedding(V, d)        # the table we want
        self.hidden = nn.Linear(3 * d, h)
        self.out = nn.Linear(h, V)           # a score for every word
    def forward(self, x):                    # x: (batch, 3) word ids
        e = self.emb(x).flatten(1)
        return self.out(torch.tanh(self.hidden(e)))
```

Let's build Bengio's idea at toy scale, in PyTorch. [beat]

The first panel is the whole model. An embedding table with fifty numbers per word: that's the part we actually care about. The three previous words are looked up, joined into one long vector, passed through a hidden layer, and turned into one score for every word in the vocabulary. Look at the output line. One score per word. That's the softmax bottleneck from this episode, sitting right there in the code.

[VISUAL] The Notebook, second panel. The Loop motif spins in the corner while a loss curve falls; then the word “three” appears with five neighbor words fading in around it.

```python
model = TinyLM(V=len(vocab))
opt = torch.optim.Adam(model.parameters(), lr=1e-2)
for x, y in batches:                         # 3 previous words -> next
    loss = nn.functional.cross_entropy(model(x), y)
    opt.zero_grad(); loss.backward(); opt.step()

E = model.emb.weight.detach()
E = E / E.norm(dim=1, keepdim=True)
near = (E @ E[idx["three"]]).argsort(descending=True)[1:6]
print([vocab[j] for j in near])
```

The second panel trains it. Batches of three words in, the next word out, a cross-entropy loss, and the Loop: predict, compare, nudge. On a small corpus, a few minutes on a laptop is enough to see something.

After training, we throw the prediction machinery away and keep only the embedding table. Then we ask: which words ended up closest to "three"? [pause]

If training worked, you should see other numbers, like "two", "four" and "five". Nobody told the model these words are related. It discovered that they can fill the same slot in a sentence, which was the only thing it needed to get better at predicting.

The notebook also projects the whole table with PCA, so you can go looking for these clusters yourself.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. A neural language model learns a vector for every word. Similar words get similar vectors because that makes prediction easier. But computing a probability over the whole vocabulary was expensive.

In two thousand thirteen, a team at Google stripped the idea down to its essentials and made it fast enough for billions of words. That's word2vec, and it's next.

[VISUAL] End screen.

**Sources**

- Bengio, Y., Ducharme, R., Vincent, P. & Jauvin, C. (2003). A Neural Probabilistic Language Model. *JMLR* 3. [PDF on jmlr.org](https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf)
- Collobert, R. & Weston, J. (2008). A Unified Architecture for Natural Language Processing: Deep Neural Networks with Multitask Learning. *ICML*. [doi.org/10.1145/1390156.1390177](https://doi.org/10.1145/1390156.1390177)
- Collobert, R. et al. (2011). Natural Language Processing (Almost) from Scratch. *JMLR* 12. [arXiv:1103.0398](https://arxiv.org/abs/1103.0398)
- Turian, J., Ratinov, L. & Bengio, Y. (2010). Word Representations: A Simple and General Method for Semi-Supervised Learning. *ACL*. [ACL Anthology P10-1040](https://aclanthology.org/P10-1040/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 6 "Neural Networks". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Goodfellow, Bengio & Courville (2016), *Deep Learning*, Sec. 12.4. [deeplearningbook.org](https://www.deeplearningbook.org/)

**Practice:** train a tiny Bengio-style language model in PyTorch (3 previous words, 50-dimensional embeddings) on a small corpus, then plot the learned embedding table with PCA and look for clusters.

**Short:** "Your phone keyboard secretly knows that 'tomorrow' and 'later' are related."

---

#### Episode 6 · word2vec, Part 1: Skip-gram and CBOW

`Target 7–8 min · Module 2`

**By the end, viewers can:** describe CBOW and skip-gram, explain why each word has a center vector and a context vector, and say how window size changes what the vectors capture.

**Script**

[VISUAL] Two counters tick upward: “1.6 billion words of text” and “less than a day of training”.

In two thousand thirteen, a paper claimed you could learn high-quality word vectors from one point six billion words of text... in less than a day. [beat] The trick wasn't a bigger network. It was a smaller one.

[VISUAL] Title sting: “Episode 6”.

Last time, we saw that neural language models learn word vectors as a by-product of prediction, but they're slow. Today: word2vec. How Tomas Mikolov and colleagues at Google simplified the model, and the two training tasks behind it.

[VISUAL] The network from Episode 5. The hidden layer dissolves. What remains: a lookup table, an averaging node, and output scores.

The insight was radical simplification. Drop the hidden layer. Drop the goal of being a full language model. Keep only what matters for learning good vectors: a table of word vectors, and a task that forces similar words to get similar vectors. [beat]

word2vec offers two such tasks. They're mirror images of each other.

[VISUAL] The Window over “the quick brown fox jumps over the lazy dog”. The center word “fox” is blanked out. The vectors of “quick”, “brown”, “jumps”, “over” flow into an averaging node; the scores light up and “fox” wins.

The first is called continuous bag of words, or CBOW. Hide the word in the middle of a window, and predict it from the words around it. The context vectors are simply averaged, so their order doesn't matter. That's the "bag of words" part. [beat] CBOW is fast, and slightly better for frequent words.

[VISUAL] The arrows reverse: “fox” sends arrows out to each context word. Training pairs stack up beside it: “(fox, quick)”, “(fox, brown)”, “(fox, jumps)”, “(fox, over)”.

The second is called skip-gram, and it flips the task. Take the word in the middle and predict each word around it. Every window becomes a handful of simple training pairs: a center word and a context word. "Fox" and "quick". "Fox" and "brown". And so on. [beat] Skip-gram is slower, but it works well with smaller amounts of data, and it represents rare words better.

[VISUAL] Two tables side by side: “center vectors v” in teal and “context vectors u” in amber. For the pair “(fox, quick)”, the row v-fox and the row u-quick light up; a dot product between them produces a score.

Here's the mechanical heart of skip-gram. Every word actually gets *two* vectors. One for when it's the center word; we'll call it v. One for when it's a context word; we'll call it u. [beat]

To score how likely "quick" is to appear near "fox", we take the dot product of fox's center vector with quick's context vector. A big dot product means "likely neighbors". Then a softmax turns the scores for every word in the vocabulary into probabilities.

[VISUAL] The formula builds: “P(o | c) = exp(u_o · v_c) / Σ_w exp(u_w · v_c)”. The numerator is amber and teal; the denominator glows with a warning badge “× V words”.

Read this formula as a competition. The real context word should win, so its score sits on top. Every word in the vocabulary sits in the denominator, competing for probability. Training pushes the real neighbor's score up, and everyone else's down. [pause]

Why does this produce meaningful vectors? Think about "fox" and "wolf". They appear near similar words: "forest", "hunt", "den". To predict those same neighbors, their center vectors have to point in similar directions. So they end up close together.

[VISUAL] On the Meaning Map, the context vectors “forest”, “hunt” and “den” pull on both “fox” and “wolf”, which slide toward each other.

It's the distributional hypothesis, written as an optimization problem.

[VISUAL] Three small dials: “window ≈ 5”, “dimensions 100–300”, “minimum count ≈ 5”.

A few settings matter. The window size first. Small windows tend to capture words that play the same role, like "wolf" and "fox". Larger windows capture broader topics, like "wolf" and "forest". [beat]

Then the number of dimensions: usually a hundred to three hundred. And words that appear only a handful of times are usually dropped entirely. After training, most people keep only the center vectors as the final word embeddings.

[VISUAL] The softmax denominator again, with a counter: “100,000 terms for every training pair”. “On-screen: This part is too slow.”

Now, here's the catch I skipped over. That denominator sums over the entire vocabulary, for every single training pair. Billions of pairs, times a hundred thousand words: far too slow. [beat]

So the formula you just saw is not what word2vec computes in practice. It's replaced by cheaper approximations. The most famous one, negative sampling, turns the problem into a simple yes-or-no question. That's the next episode. [pause]

[VISUAL] The Notebook. Beside the code, a two-by-two table fills in as each model finishes: rows “CBOW” and “skip-gram”, columns “window 2” and “window 10”, each cell a short list of neighbors of “wolf”.

```python
from gensim.models import Word2Vec
from gensim.models.word2vec import Text8Corpus

corpus = Text8Corpus("text8")
for sg in (0, 1):                            # 0 = CBOW, 1 = skip-gram
    for window in (2, 10):
        m = Word2Vec(corpus, vector_size=100, window=window, sg=sg,
                     min_count=5, workers=4, seed=0)
        print(sg, window, [w for w, _ in m.wv.most_similar("wolf")][:5])
        if sg == 1 and window == 10: m.save("w2v_skipgram_w10.model")
```

Here's the part that still surprises people. word2vec on a whole slice of Wikipedia takes a few lines and a few minutes. [beat]

gensim reads text8 as a stream, so nothing has to fit in memory at once. We train four models. The "sg" setting switches between CBOW, predicting a word from its neighbors, and skip-gram, predicting the neighbors from the word. And the window is either two words on each side, or ten.

Everything else stays fixed: a hundred dimensions, words seen fewer than five times dropped, and a fixed seed, so a rerun gives you very similar results. Then each model prints the five nearest neighbors of "wolf".

Here's the prediction to make. Which window size will give you other animals, and which will give you words from wolf *stories*: forests, hunting, packs? [pause]

The small window tends to find words that could *replace* "wolf" in a sentence, so you'll typically see other animals. The big window looks at the whole neighborhood, so you'll often see topical, related words instead. Same algorithm, same data, and one setting changes what "similar" means. Keep that in mind for every embedding you ever use.

Then try "london" and "running". "Running" is a nice one: a small window tends to group it with other verb forms, while a big window pulls in sports. [beat]

The last line saves the skip-gram model with the window of ten. We'll load it again when we compare it with GloVe, and when we evaluate word vectors properly.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. word2vec drops the hidden layer and keeps a lookup table plus a prediction task. CBOW predicts the middle word from its neighbors. Skip-gram predicts the neighbors from the middle word. And the dot product between a center vector and a context vector is the score that training shapes.

Next time: the tricks that made it fast. And one of them hides that same mysterious three quarters from the PMI episode.

[VISUAL] End screen.

**Sources**

- Mikolov, T., Chen, K., Corrado, G. & Dean, J. (2013a). Efficient Estimation of Word Representations in Vector Space. [arXiv:1301.3781](https://arxiv.org/abs/1301.3781)
- Mikolov, T., Sutskever, I., Chen, K., Corrado, G. & Dean, J. (2013b). Distributed Representations of Words and Phrases and their Compositionality. *NeurIPS*. [arXiv:1310.4546](https://arxiv.org/abs/1310.4546)
- Rong, X. (2014). word2vec Parameter Learning Explained. [arXiv:1411.2738](https://arxiv.org/abs/1411.2738)
- Levy, O. & Goldberg, Y. (2014). Dependency-Based Word Embeddings (how the context definition changes similarity). *ACL*. [ACL Anthology P14-2050](https://aclanthology.org/P14-2050/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 (word2vec). [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.1. [d2l.ai 15.1](https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html)

**Practice:** train gensim `Word2Vec` on `text8` four ways (CBOW and skip-gram, window 2 and window 10) and compare the nearest neighbors of "wolf", "london" and "running".

**Short:** "Two guessing games that taught computers the meaning of words." (CBOW versus skip-gram)

---

#### Episode 7 · word2vec, Part 2: Negative Sampling and the Training Tricks

`Target 7–8 min · Module 2`

**By the end, viewers can:** explain negative sampling, the three-quarter-power noise distribution, subsampling of frequent words, hierarchical softmax and phrase detection, and why negative sampling is not a true probability model.

**Script**

[VISUAL] A multiple-choice question whose answer options scroll endlessly: “option 1 … option 100,000”. It snaps into a single card: “Is ‘quick’ a real neighbor of ‘fox’? Yes / No”.

Imagine a test where every question has a hundred thousand answer options. [beat] Now imagine the same test, but every question is just yes or no. That switch is a big part of why word2vec could train on billions of words.

[VISUAL] Title sting: “Episode 7”.

Last time, we saw skip-gram's softmax. Every training pair forces a comparison against the entire vocabulary. Today: the tricks that made word2vec fast *and* good. Negative sampling, subsampling of frequent words, and a few more.

[VISUAL] A card “(fox, quick) · real → yes”. Then several random cards: “(fox, democracy)”, “(fox, the)”, “(fox, carburetor)”, each tagged “noise → no”.

Negative sampling changes the question. Instead of asking "which of all words is the neighbor?", it asks, one pair at a time, "is this a real neighbor pair, or a fake one?" [beat]

For every real pair from the text, like "fox" and "quick", we make a few fake pairs by pairing "fox" with random words from the vocabulary. "Fox" and "democracy". "Fox" and "carburetor". These are the negative samples.

[VISUAL] An S-shaped sigmoid curve. A dot slides along the horizontal axis (the dot product), and the output moves smoothly between 0 and 1.

The model scores each pair with the same dot product as before, and squashes the score with a sigmoid: a smooth S-shaped function that turns any number into a value between zero and one. [beat]

Training then pushes the real pair toward one and each fake pair toward zero. That's it. Instead of a hundred thousand comparisons per example, we do a handful.

[VISUAL] The objective builds term by term: “log σ(u_o · v_c) + Σ_k log σ(−u_k · v_c)”, labeled “the real pair” and “k noise pairs”.

How many negatives? The original paper suggests five to twenty for small datasets, and as few as two to five for large ones.

[VISUAL] A bar chart of word frequencies: “the” towers over everything; rare words are slivers. The bars morph under a “power 3/4” label: tall bars shrink, small bars grow a little.

Which random words become negatives? If we sampled by plain frequency, almost every negative would be "the", "of" or "and". If we sampled uniformly, we'd waste effort on extremely rare words. [beat]

word2vec chooses something in between. It samples each word in proportion to its frequency raised to the power of three quarters. Remember the three quarters from the PMI episode? Same idea: flatten the distribution, so frequent words don't dominate and rarer words get a fair chance. It was found by experiment, and it works remarkably well. [pause]

[VISUAL] A paragraph in which “the” appears many times; most of those instances fade out at random. A small formula: “drop probability = 1 − √(t / f(w))”, with “t = 10⁻⁵”.

The second trick deals with frequent words in the training text itself. "The" appears near almost everything, so the pair "fox" and "the" teaches us very little. [beat]

So word2vec randomly skips frequent words while it trains. The more frequent the word, the more likely it is to be dropped. With the paper's setting, a word that makes up one percent of all text is skipped about ninety-seven percent of the time, while words rarer than about one in a hundred thousand are never skipped.

This makes training faster. And it improves the vectors of rarer words, because their windows now reach a little further, toward more meaningful neighbors.

[VISUAL] A binary tree with words at its leaves. The path from the root to “quick” lights up, step by step. “On-screen: about 17 decisions, not 100,000.”

There's also an alternative to negative sampling, called hierarchical softmax. It arranges the whole vocabulary as the leaves of a binary tree. Predicting a word then means making a chain of left-or-right decisions: about seventeen of them for a hundred thousand words, instead of a hundred thousand comparisons.

[VISUAL] The words “New” and “York” slide together and snap into one token: “New_York”.

And one more practical idea from the same paper: phrases. "New York" is not "new" plus "York". So before training, word2vec finds word pairs that appear together far more often than chance, and glues them into single tokens. [pause]

[VISUAL] Two labels connected by a thin line: “negative sampling” — “noise-contrastive estimation”. “On-screen: Contrast real against noise.”

Negative sampling is a simplified cousin of an older statistical method called noise-contrastive estimation. Keep the phrase "contrast real against noise" in mind. It comes back, in a more powerful form, when we train sentence embeddings in module five.

[VISUAL] “On-screen: Not a true probability model.”

Here's a common misconception: that negative sampling gives you a proper probability distribution over words, like the full softmax does. It doesn't. It optimizes a different objective, one that happens to produce excellent vectors. If you need real next-word probabilities, it's the wrong tool. [pause]

[VISUAL] The Notebook, first panel. Beside the loss function, one real pair glows teal with a “yes” tag, and five sampled noise words glow red with “no” tags.

```python
import torch, torch.nn.functional as F

def sgns_loss(v, u, center, context, noise, k=5):
    n = len(center)
    neg = torch.multinomial(noise, n * k, replacement=True).view(n, k)
    vc = v[center]                                    # (batch, d)
    pos = F.logsigmoid((vc * u[context]).sum(-1))     # "yes" pairs
    dots = (u[neg] @ vc.unsqueeze(-1)).squeeze(-1)    # (batch, k)
    negs = F.logsigmoid(-dots).sum(-1)                # "no" pairs
    return -(pos + negs).mean()
```

Let's write the training trick ourselves, in PyTorch, so nothing is hidden. [beat]

The first panel is the whole loss function. For each real pair, a center word and a context word, we take the dot product of their two vectors and push it through the sigmoid. That's the "yes" question. Then we draw k noise words, and ask the "no" question for each of them, with a minus sign in front. Add up the log-probabilities, flip the sign, and that's negative sampling: a few lines instead of a softmax over the whole vocabulary.

[VISUAL] The Notebook, second panel. A bar chart of word frequencies; the bars flatten as they are raised to the three-quarter power. Then a tall bar for “the” fades to a sliver, while a short bar for a rare word stays solid.

```python
freq = torch.tensor(counts, dtype=torch.float)
noise = freq ** 0.75 / (freq ** 0.75).sum()           # the 3/4 power

t = 1e-5                                              # threshold
f = freq / freq.sum()
keep = torch.clamp((t / f).sqrt(), max=1.0)           # keep probability
print(vocab[0], float(keep[0]), vocab[-1], float(keep[-1]))
```

The second panel builds the noise distribution: raise every word count to the power of three-quarters, and normalize. Then subsampling. With a threshold of ten to the minus five, a word's chance of being kept shrinks as it gets more frequent. "The" gets thrown away most of the time. Rare words are always kept.

Quick prediction. If we train with two negatives, then five, then fifteen, which trains fastest per step, and which gives the best vectors? [pause]

Fewer negatives means less work per step. More negatives tend to help on small datasets, and the original paper suggested two to five for large ones. The practice notebook times all three settings and compares their nearest neighbors, so you can see the trade-off for yourself, rather than taking it on trust.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Negative sampling replaces one giant multiple-choice question with a few yes-or-no questions. Negatives are drawn with frequencies raised to the power of three quarters. Frequent words are randomly skipped. And common phrases become single tokens.

But was word2vec really so different from counting? A year later, a team at Stanford built a model from the counting side that rivaled it. Next: GloVe.

[VISUAL] End screen.

**Sources**

- Mikolov et al. (2013b). Distributed Representations of Words and Phrases and their Compositionality (negative sampling, subsampling, phrases). [arXiv:1310.4546](https://arxiv.org/abs/1310.4546)
- Goldberg, Y. & Levy, O. (2014). word2vec Explained: Deriving Mikolov et al.'s Negative-Sampling Word-Embedding Method. [arXiv:1402.3722](https://arxiv.org/abs/1402.3722)
- Gutmann, M. & Hyvärinen, A. (2010). Noise-Contrastive Estimation: A New Estimation Principle for Unnormalized Statistical Models. *AISTATS*. [PMLR v9](https://proceedings.mlr.press/v9/gutmann10a.html)
- Morin, F. & Bengio, Y. (2005). Hierarchical Probabilistic Neural Network Language Model. *AISTATS*. [PMLR R5](https://proceedings.mlr.press/r5/morin05a.html)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.2 "Approximate Training". [d2l.ai 15.2](https://d2l.ai/chapter_natural-language-processing-pretraining/approx-training.html)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice:** implement skip-gram with negative sampling from scratch in PyTorch on a small corpus; compare k = 2, 5 and 15 negatives, and training with and without subsampling.

**Short:** "The yes-or-no trick behind word2vec's speed."

---

#### Episode 8 · GloVe: Meaning from Co-occurrence Ratios

`Target 7–8 min · Module 2`

**By the end, viewers can:** explain the co-occurrence ratio intuition, the GloVe objective and its weighting function, and how GloVe relates to word2vec.

**Script**

[VISUAL] The words “ice” and “steam” float apart. Between them, four probe words appear: “solid”, “gas”, “water”, “fashion”.

How would you explain the difference between ice and steam, using nothing but statistics about words? [beat] You can't do it by counting what appears near "ice" alone. But you can do it with a ratio.

[VISUAL] Title sting: “Episode 8”.

So far, we've seen two families of methods. Counting methods, like PPMI with SVD, use global statistics of the whole corpus. Prediction methods, like word2vec, learn from one window at a time. [beat] In two thousand fourteen, Jeffrey Pennington, Richard Socher and Christopher Manning at Stanford proposed a model meant to get the best of both. They called it GloVe, for Global Vectors.

[VISUAL] A table builds row by row. Rows: “P(k | ice)”, “P(k | steam)”, “ratio”. Columns: solid, gas, water, fashion. The ratio row fills in: “≈ 8.9”, “≈ 0.085”, “≈ 1.36”, “≈ 0.96”.

Here's the observation behind GloVe. Look at how often different probe words appear near "ice", compared with near "steam". [beat]

"Solid" appears near "ice" far more often: the ratio is about nine. "Gas" appears near "steam" far more often: the ratio is under one tenth. "Water" relates to both, and "fashion" relates to neither. For those two, the ratio is close to one. [pause]

So the raw probabilities are noisy, but the *ratios* cleanly separate what is relevant to the difference between ice and steam from what isn't. Meaning, GloVe argues, lives in ratios of co-occurrence probabilities.

[VISUAL] The Arrow: vectors for “ice” and “steam”, and the difference vector between them. A probe vector “solid” projects onto that difference and lands on the “ice” side.

So how do we build vectors that respect those ratios? GloVe asks for word vectors whose dot product predicts the *logarithm* of how often two words co-occur. [beat]

Why the logarithm? Because the log of a ratio is a difference of logs. And a difference of logs can be matched by a difference of vectors. That's how ratios of counts become directions in space.

[VISUAL] The model equation builds with labels under each part: “w_i · w̃_j + b_i + b̃_j ≈ log X_ij” — “word vector”, “context vector”, “two biases”, “log of the co-occurrence count”.

Concretely: take the big co-occurrence table from episode three. For every pair of words that co-occur, we want the dot product of the word vector and the context vector, plus two bias numbers, to come out close to the log of their count. Training minimizes the squared error, summed over the non-zero cells of the table.

[VISUAL] The weighting curve: it rises gently like x to the power 0.75 up to “x_max = 100”, then stays flat at 1. Cells of the Grid get brighter or dimmer according to the curve.

But not every cell deserves equal attention. A pair seen once is mostly noise. A pair seen millions of times, like "of" and "the", shouldn't dominate everything. [beat]

So GloVe weights the error of each cell. The weight grows with the count, using our familiar power of three quarters, until it reaches a cap, a hundred co-occurrences in the paper, and then stops growing. Pairs that never co-occur get no weight at all, so training only touches the non-zero cells. That's what makes it efficient. [pause]

[VISUAL] Two tables, “W” and “W̃”, slide together and add into one. “On-screen: Final vector = word + context”.

Like word2vec, GloVe learns two vectors per word: one as a word and one as a context. At the end, the authors simply add them together, which gives a small improvement.

The Stanford team also released pre-trained GloVe vectors that became a standard starting point for years. They were trained on Wikipedia plus newswire text, on Twitter, and on huge web crawls.

[VISUAL] A split screen. Left: “word2vec · local windows · streams through the text”. Right: “GloVe · global counts · fits the table”. A balance between the two halves settles level.

So which is better, GloVe or word2vec? The GloVe paper reported better results on several benchmarks. Later, careful comparisons found that with well-tuned settings the two perform similarly, and that many reported differences came from hyperparameters rather than the core idea. [beat] We'll unpack that next episode, because it reveals something deep about what word2vec really computes.

[VISUAL] “On-screen: GloVe isn't really a neural network.”

A common mistake is to call GloVe a neural network. There are no hidden layers, and no window-by-window prediction. It's a weighted least-squares fit of vectors to the logarithms of global co-occurrence counts. A regression, with embeddings as its parameters. [pause]

[VISUAL] The Notebook, first panel. Two neighbor lists for “ice” appear side by side, labeled “GloVe” and “our word2vec”; words that appear in both lists are linked by thin lines.

```python
import gensim.downloader as api
from gensim.models import Word2Vec

glove = api.load("glove-wiki-gigaword-100")       # 400,000 words
w2v = Word2Vec.load("w2v_skipgram_w10.model").wv  # from Episode 6

for name, kv in [("GloVe", glove), ("word2vec", w2v)]:
    print(name, [w for w, _ in kv.most_similar("ice", topn=6)])
```

Pretrained GloVe vectors are a one-line download, so let's put them next to the word2vec model we trained in episode six. [beat]

The first panel loads the hundred-dimensional GloVe vectors, trained by the Stanford team on Wikipedia and newswire text, with a vocabulary of four hundred thousand words. Then it loads our own skip-gram model, and prints the nearest neighbors of "ice" in both.

Expect some overlap, but not identical lists. GloVe was trained on far more text, so its neighbors are often cleaner. Our model saw only about seventeen million words, so rare words can be noisy. That's the first lesson of comparing embeddings: the training data matters as much as the method.

[VISUAL] The Notebook, second panel. The ice-and-steam table from this episode returns, but each cell now holds a similarity score; a final column of differences fills in, teal for positive and amber for negative.

```python
for k in ["solid", "gas", "water", "fashion"]:
    s_ice = glove.similarity("ice", k)
    s_steam = glove.similarity("steam", k)
    print(f"{k:8} ice {s_ice:.2f}  steam {s_steam:.2f}  "
          f"diff {s_ice - s_steam:+.2f}")
```

The second panel brings back the ice and steam story. For four probe words, "solid", "gas", "water" and "fashion", we compare how similar each one is to "ice" and to "steam", and print the difference. [beat]

Before you run it, predict the sign of each difference. [pause]

"Solid" should lean toward ice, so a positive difference. "Gas" should lean toward steam: negative. "Water" relates to both, and "fashion" to neither, so those differences should be small. That's the ratio table from this episode, reappearing as geometry: statistics about co-occurrence, turned into distances.

The notebook also computes the original ratios directly from text8 counts. With a corpus this small, the numbers are noisier than the famous table... but the pattern usually survives.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. GloVe starts from the observation that ratios of co-occurrence probabilities carry meaning. It fits word and context vectors so that their dot product predicts the log of the co-occurrence count, with a weighting that ignores zeros and caps very frequent pairs.

Next: are counting and predicting really different at all? A famous result says word2vec is secretly factorizing a matrix. Let's find out which one.

[VISUAL] End screen.

**Sources**

- Pennington, J., Socher, R. & Manning, C. (2014). GloVe: Global Vectors for Word Representation. *EMNLP*. [ACL Anthology D14-1162](https://aclanthology.org/D14-1162/)
- GloVe project page (pre-trained vectors and code). [nlp.stanford.edu/projects/glove](https://nlp.stanford.edu/projects/glove/)
- Levy, Goldberg & Dagan (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings. *TACL*. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.5 "Word Embedding with Global Vectors (GloVe)". [d2l.ai 15.5](https://d2l.ai/chapter_natural-language-processing-pretraining/glove.html)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice:** load the 100-dimensional `glove.6B` vectors, compare their nearest neighbors with your word2vec model from Episode 6, and estimate the ice/steam ratio table from your own co-occurrence counts.

**Short:** "The difference between ice and steam hides in a ratio."

---

#### Episode 9 · Count or Predict? word2vec as Matrix Factorization

`Target 7–8 min · Module 2`

**By the end, viewers can:** state the Levy–Goldberg result (SGNS implicitly factorizes a shifted PMI matrix), explain why hyperparameters made early comparisons unfair, and apply that lesson to modern leaderboards.

**Script**

[VISUAL] A boxing ring. Left corner: “COUNT” with a matrix icon. Right corner: “PREDICT” with a small network icon. A title chip drops in: “Don't count, predict! (2014)”.

In two thousand fourteen, a paper announced its verdict in the title: "Don't count, predict!" Prediction-based vectors like word2vec seemed to beat counting methods across the board. [beat] The same year, two researchers proved the two sides were much closer than anyone thought.

[VISUAL] Title sting: “Episode 9”.

Last time, GloVe tried to unite the counting world and the predicting world. Today we look at the result that connected them mathematically, and the lesson that came with it. Often, the tricks matter more than the model.

[VISUAL] A bar chart with five benchmark groups; “predict” bars stand taller than “count” bars in almost every group.

Marco Baroni, Georgiana Dinu and Germán Kruszewski compared many count-based and prediction-based vectors across a range of tests. The predictive ones won almost every comparison. [beat] It looked like the old counting approach was finished.

[VISUAL] The skip-gram negative-sampling objective from Episode 7 morphs into a large matrix: rows are words, columns are contexts, and each cell reads “PMI(w, c) − log k”. The matrix then splits into two thin matrices, “word vectors” times “context vectors”.

Then Omer Levy and Yoav Goldberg asked a sharp question. What is skip-gram with negative sampling actually optimizing? [beat]

They showed that, under idealized conditions, its best solution is reached when the dot product of a word vector and a context vector equals the PMI of the two words, minus a constant: the logarithm of the number of negative samples.

[VISUAL] “On-screen: v·u ≈ PMI(w,c) − log k”.

In other words, word2vec is *implicitly factorizing a matrix*. Not a table of raw counts, but a shifted PMI table: the same kind of table we built back in episode three, just shifted down a little. [pause]

That's a remarkable connection. The "prediction" model and the "counting" model are two roads to similar destinations. word2vec streams through the text one window at a time. Counting methods build the table first and then compress it.

[VISUAL] Two roads from “text” converge on one point labeled “shifted PMI structure”: one road through “windows, one at a time”, the other through “table, then SVD”.

So they tried the direct road. Build the shifted, positive PMI table, and factorize it exactly with SVD. On word-similarity tests, it did at least as well as word2vec. On analogy questions, word2vec stayed ahead. [beat] So the two are not identical in practice. But the gap was far smaller than "don't count, predict" suggested.

[VISUAL] A row of switches lights up one by one: “subsampling”, “dynamic window”, “context smoothing 0.75”, “add context vectors”, “eigenvalue weighting”, “number of negatives”.

The deeper lesson came a year later, in a follow-up paper with Ido Dagan. word2vec arrived with a set of design choices that nobody thought of as part of "the model". Randomly skipping frequent words. A window whose size varies at random. Smoothing the context distribution with that three-quarter power. Adding the context vectors to the word vectors at the end. [beat]

What happens if you give the counting methods the same tricks? Many of the advantages shrink, or disappear. With careful tuning, PPMI and SVD become competitive with word2vec and GloVe on many tasks.

[VISUAL] The bar chart rebuilds under the label “same tricks, same tuning”: the bars become roughly equal.

Their conclusion, roughly: these small choices often matter as much as the choice of algorithm. And a comparison is only fair when every method gets the same tricks and the same tuning budget. [pause]

[VISUAL] A lab notebook page fills in three checkboxes: “same data”, “same tuning budget”, “same evaluation”.

Why should you care, if nobody trains word2vec anymore? Because this pattern repeats in every era of embeddings. When a new model tops a leaderboard, part of the gain often comes from training data, training tricks and evaluation details, not from the headline idea. We'll see it again with sentence embedders, and again with modern benchmarks.

[VISUAL] “On-screen: ‘Equivalent in theory’ ≠ ‘identical in practice’.”

Now, the common mistake: saying "word2vec is just SVD". That's not quite right. The equivalence holds under idealized conditions: enough dimensions, and the objective optimized perfectly. Real word2vec uses few dimensions and noisy, step-by-step training, and it weights each cell of the table differently. So in practice the two can behave differently, especially for rare words. [pause]

[VISUAL] The Notebook, first panel. The PMI Grid appears; a slider labeled “− log 5” pulls every cell down, and cells that cross zero go dark. Then the Grid splits into three thin matrices, the SVD.

```python
import numpy as np
from sklearn.utils.extmath import randomized_svd

with np.errstate(divide="ignore"):
    pmi = np.log(P / (pw * pc))           # P, pw, pc: Episode 3
sppmi = np.maximum(pmi - np.log(5), 0)    # shift by log k, k = 5
U, S, _ = randomized_svd(sppmi, n_components=300, random_state=0)
W = U * np.sqrt(S)                        # symmetric weighting
```

Let's test the Levy–Goldberg idea directly: build the shifted PMI matrix ourselves, factorize it, and put it head to head with skip-gram. [beat]

The first panel starts from the probabilities we computed in episode three. We take the log ratio, that's PMI, and subtract the log of five, because our skip-gram model used five negative samples. Anything below zero becomes zero. That's the shifted positive PMI matrix from the paper. Then a randomized SVD keeps three hundred dimensions, and we weight the axes by the square root of their singular values, one of the tuned choices from Levy, Goldberg and Dagan's follow-up study.

[VISUAL] The Notebook, second panel. Two score bars, “SVD of SPPMI” and “skip-gram”, rise side by side; a small badge reads “same 5,000 words”.

```python
from gensim.models import KeyedVectors
from gensim.test.utils import datapath

def as_kv(vectors):                         # same 5,000 words for both
    kv = KeyedVectors(vectors.shape[1])
    kv.add_vectors(vocab, vectors)
    return kv
for name, kv in [("SVD", as_kv(W)), ("skip-gram", as_kv(w2v[vocab]))]:
    rho = kv.evaluate_word_pairs(datapath("wordsim353.tsv"))[1][0]
    print(name, round(rho, 3))
```

Now the fair part. The second panel puts both models on exactly the same five thousand words, so neither gets an advantage from a bigger vocabulary. Then both are scored on WordSim-353: human similarity ratings for pairs of words, compared with each model's cosine scores using Spearman correlation. Pairs with missing words are skipped for both.

So, which one wins? Take a guess. [pause]

Honestly, it depends. On a corpus this small, the two scores usually land in the same neighborhood, and small changes, like the window size, the shift or that square root, can flip the winner. Which is exactly the point of this episode: when two methods are close, the settings decide the race. [beat]

Try removing the square-root weighting, and run it again. Then change the shift. You're doing, in miniature, what that paper did for the whole field.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Prediction-based methods seemed to beat counting. Levy and Goldberg showed that skip-gram with negative sampling implicitly factorizes a shifted PMI matrix. And a careful study showed that hyperparameters often matter as much as the algorithm.

Next: what about words a model has never seen? "Unfriendliness". A brand-new product name. A typo. The answer is to look *inside* words: subwords, fastText, and the tokenizers behind every modern model.

[VISUAL] End screen.

**Sources**

- Baroni, M., Dinu, G. & Kruszewski, G. (2014). Don't count, predict! A systematic comparison of context-counting vs. context-predicting semantic vectors. *ACL*. [ACL Anthology P14-1023](https://aclanthology.org/P14-1023/)
- Levy, O. & Goldberg, Y. (2014). Neural Word Embedding as Implicit Matrix Factorization. *NeurIPS 27*. [proceedings.neurips.cc](https://proceedings.neurips.cc/paper/2014/hash/b78666971ceae55a8e87efb7cbfd9ad4-Abstract.html)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings. *TACL* 3. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Eisenstein (2019), *Introduction to NLP*, Ch. 14. [Open draft (PDF)](https://github.com/jacobeisenstein/gt-nlp-class/blob/master/notes/eisenstein-nlp-notes.pdf)

**Practice:** build an SPPMI matrix (shift log 5) from `text8`, factorize it with SVD at 300 dimensions, and compare it with your skip-gram model on WordSim-353 and on a slice of the Google analogy set.

**Short:** "The 2014 proof that two rival AI methods were secretly the same."

---

#### Episode 10 · Subwords: fastText, BPE, WordPiece and SentencePiece

`Target 7–8 min · Module 2`

**By the end, viewers can:** explain how fastText builds vectors from character n-grams, how BPE learns a subword vocabulary, how WordPiece and SentencePiece differ, and why subword tokens are the units of every modern embedding model.

**Script**

[VISUAL] Words the model has never seen float in: “unfriendliness”, “Brexiteer”, “recieve”, “Zoom-call”. Each gets a red “UNKNOWN” stamp.

word2vec has vectors for "friend", "friendly" and "unfriendly". But ask it about "unfriendliness", and if that word never showed up often enough in training, it has nothing to give you. [beat] The same goes for new words, rare names and typos. Today: how models learned to read *inside* words.

[VISUAL] Title sting: “Episode 10”.

So far, every model treated words as atoms: one vector per word, in a fixed vocabulary. Today we split the atom. First fastText, which builds word vectors out of pieces of words. Then the subword tokenizers, BPE, WordPiece and SentencePiece, that every modern language model relies on.

[VISUAL] The word “where” gets boundary marks at both ends. It is sliced into overlapping chunks of three characters, which peel off and line up beside it, plus one chip for the whole word.

In two thousand sixteen, Piotr Bojanowski and colleagues at Facebook AI Research proposed fastText. The idea: represent every word as a bag of character pieces. [beat]

Take the word "where". Add a boundary mark at the start and the end. Then cut it into every chunk of three to six characters. Each chunk gets its own vector, and the word's vector is simply the sum of its chunks, plus one vector for the whole word.

[VISUAL] The chunks of “unfriendliness” light up, and the same chunks glow inside “unfriendly”, “friend” and “kindness”.

Training is the same skip-gram with negative sampling from episode seven. But now, words that share pieces share parameters. "Unfriendliness" shares chunks with "unfriendly", "friend", even "kindness". [beat]

So even if a word never appeared in training, fastText can build a vector for it from its pieces. Misspellings land near their correct spelling. Different forms of the same word land near each other. This matters most for languages that build long words from many parts, like German, Turkish, Finnish or Persian. To keep memory under control, the chunks are hashed into a fixed number of slots, about two million in the paper. [pause]

[VISUAL] A tiny corpus: “low lower lowest newer newest”, shown as separate characters. The most frequent neighboring pair, “e” and “s”, merges into “es”; then “es” and “t” merge into “est”; then “l” and “o” into “lo”, and “lo” and “w” into “low”. A merge list grows down the side.

fastText adds pieces to words. Modern models go further, and replace words with pieces entirely. The most influential method is byte-pair encoding, or BPE. Rico Sennrich and colleagues adapted it for language in two thousand sixteen, from an old data-compression algorithm. [beat]

It starts with single characters. Then it repeats one simple step: find the pair of neighboring symbols that appears most often in the training text, and merge it into a new symbol. "E" and "s" become "es". "Es" and "t" become "est". After thousands of merges, frequent words are single tokens, and rare words are spelled out from a few pieces.

[VISUAL] “unhappiness” splits into “un” + “happi” + “ness”; “tokenization” splits into “token” + “ization”.

The result is a fixed vocabulary, often thirty thousand to a hundred thousand tokens, that can still spell any word. No more "unknown word" problem.

[VISUAL] Three cards slide in. “WordPiece · merges chosen by likelihood · BERT”. “SentencePiece · spaces become symbols · BPE or unigram”. “Byte-level BPE · any text, any script”.

There are a few important variants. WordPiece, used by BERT, also merges pieces step by step. But it picks the merge that most improves the likelihood of the training text, instead of the most frequent pair. [beat]

SentencePiece, from Taku Kudo and John Richardson, treats text as a raw stream of characters, including spaces, which become a special symbol. That makes it work for languages that don't separate words with spaces, like Japanese or Chinese. It supports BPE, and a second method called the unigram language model, which starts with a large vocabulary and prunes it down.

And byte-level BPE works on raw bytes instead of characters, so it can represent any text in any script, emoji included.

[VISUAL] A Japanese sentence and an English sentence, each split into pieces, with a small “▁” symbol marking where spaces were.

Why does this matter for embeddings? Because from BERT onward, the embedding table of every model is a table of *subword tokens*, not words. When we later talk about token embeddings, or about pooling token vectors into one sentence vector, these pieces are the tokens. [pause]

[VISUAL] “playing” splits neatly into “play” + “ing”. Then a different word splits awkwardly into pieces that are not real word parts. “On-screen: Subwords ≠ morphemes.”

A common mistake is to assume subword tokens are meaningful word parts. Sometimes they are, like "un" or "ness". Often they aren't. They're just frequent character sequences, and the same word can be split differently by different models. Tokenization is a statistical compromise, not linguistics. [pause]

[VISUAL] The Notebook, first panel. The word “unfriendliness” appears twice under the code: once chopped into many small tiles (vocabulary 1,000), once into a few larger tiles (vocabulary 8,000).

```python
from tokenizers import Tokenizer, models, pre_tokenizers, trainers

for size in (1_000, 8_000):
    tok = Tokenizer(models.BPE(unk_token="[UNK]"))
    tok.pre_tokenizer = pre_tokenizers.Whitespace()
    trainer = trainers.BpeTrainer(vocab_size=size,
                                  special_tokens=["[UNK]"])
    tok.train(["text8_lines.txt"], trainer)
    print(size, tok.encode("unfriendliness tokenizers").tokens)
```

Two small experiments: one for tokenizers, one for fastText. [beat]

In the first panel, we train two BPE tokenizers on text8 with the Hugging Face tokenizers library: one with a vocabulary of a thousand pieces, and one with eight thousand. Then we ask both to split the same words, including "unfriendliness".

Predict before you look: which tokenizer cuts these words into more pieces? [pause]

The small vocabulary, almost always. With only a thousand pieces, BPE has learned little more than letters and very common chunks. With eight thousand, it has learned bigger pieces, like whole common words and frequent endings. Every modern embedding model makes this same trade-off, at a much larger scale.

[VISUAL] The Notebook, second panel. Three misspelled words float in, each marked with a small “not in vocabulary” tag; character pieces break off each word, recombine into a vector, and land beside the correct spelling on the Meaning Map.

```python
from gensim.models import FastText
from gensim.models.word2vec import Text8Corpus

ft = FastText(Text8Corpus("text8"), vector_size=100, min_count=5,
              epochs=3)
for typo in ["langauge", "beautifull", "unfriendlyness"]:
    known = typo in ft.wv.key_to_index
    print(typo, known, ft.wv.most_similar(typo, topn=3))
```

The second panel trains fastText on text8, then feeds it three misspellings it has never seen as whole words. The middle value printed is "False": the word isn't in the vocabulary. And yet fastText still returns neighbors, because it builds a vector from the character pieces inside the word. "Langauge" should land near "language" and its relatives. A plain word2vec model would simply raise an error. [beat]

Try your own typos, names or made-up words, and see which ones fastText can rescue.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. fastText builds word vectors from character pieces, so it can handle words it has never seen. BPE, WordPiece and SentencePiece split text into a fixed vocabulary of subword tokens. And those tokens are the units every modern embedding model works with.

That completes our tour of how static word vectors are built. Next, we look inside the space itself: the famous analogies, what they really show, and what they don't.

[VISUAL] End screen.

**Sources**

- Bojanowski, P., Grave, E., Joulin, A. & Mikolov, T. (2017). Enriching Word Vectors with Subword Information. *TACL* 5. [arXiv:1607.04606](https://arxiv.org/abs/1607.04606)
- Joulin, A., Grave, E., Bojanowski, P. & Mikolov, T. (2017). Bag of Tricks for Efficient Text Classification. *EACL*. [arXiv:1607.01759](https://arxiv.org/abs/1607.01759)
- Sennrich, R., Haddow, B. & Birch, A. (2016). Neural Machine Translation of Rare Words with Subword Units. *ACL*. [ACL Anthology P16-1162](https://aclanthology.org/P16-1162/)
- Wu, Y. et al. (2016). Google's Neural Machine Translation System (WordPiece). [arXiv:1609.08144](https://arxiv.org/abs/1609.08144)
- Kudo, T. (2018). Subword Regularization (unigram language model). *ACL*. [arXiv:1804.10959](https://arxiv.org/abs/1804.10959)
- Kudo, T. & Richardson, J. (2018). SentencePiece. *EMNLP: System Demonstrations*. [arXiv:1808.06226](https://arxiv.org/abs/1808.06226)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 2 "Words and Tokens". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.6 "Subword Embedding". [d2l.ai 15.6](https://d2l.ai/chapter_natural-language-processing-pretraining/subword-embedding.html)

**Practice:** train BPE tokenizers with the Hugging Face `tokenizers` library at vocabulary sizes 1,000 and 8,000 and compare how they split ten rare words; then get fastText vectors for three misspellings and check their nearest neighbors.

**Short:** "How AI reads words it has never seen."

---

### Module 3 · Understanding and evaluating word vectors

---

#### Episode 11 · The Geometry of Meaning: Analogies and Their Limits

`Target 7–8 min · Module 3`

**By the end, viewers can:** explain vector-offset analogies, how the standard analogy test is scored, and three reasons analogy results overstate what embeddings know.

**Script**

[VISUAL] The famous equation builds piece by piece: “king − man + woman ≈ ?”. The answer “queen” appears with a soft glow. Then a small red question mark appears beside the “≈”.

This might be the most famous equation in natural language processing. King, minus man, plus woman, equals... queen. [beat] It's real. It's also widely misunderstood. Today we'll see why it works, and why you should never fully trust it.

[VISUAL] Title sting: “Episode 11”.

We've spent several episodes building word vectors. Now let's explore the space they live in. What do directions mean? What do analogies really test? And where do they fail?

[VISUAL] The Meaning Map with four points: “man”, “woman”, “king”, “queen”. An arrow from “man” to “woman” and another from “king” to “queen” draw themselves; they look nearly parallel.

In two thousand thirteen, Tomas Mikolov, Wen-tau Yih and Geoffrey Zweig noticed something surprising. In their word vectors, the arrow from "man" to "woman" looked a lot like the arrow from "king" to "queen". [beat]

So they tried arithmetic. Start at "king". Subtract "man". Add "woman". Then look for the word closest to the point where you land. Very often, it's "queen".

[VISUAL] More near-parallel arrow pairs appear around the map: “France → Paris” with “Italy → Rome”; “walk → walked” with “swim → swam”; “big → bigger” with “small → smaller”.

The same trick works for many relationships. Countries and their capitals. Verbs and their past tenses. Adjectives and their comparatives. It suggested that word vectors encode relations as consistent directions. [pause]

Why would that happen? Remember that word vectors approximate PMI statistics. If "queen" relates to its context words the way "king" does, except for gender-related words like "she" and "her", then the difference between the two vectors should point roughly the same way as the difference between "woman" and "man".

[VISUAL] A stack of quiz cards flips past: “Athens : Greece :: Oslo : ?”, “good : better :: rough : ?”. A counter reads “19,544 questions”.

This became a standard test. The Google analogy dataset has nineteen thousand, five hundred and forty-four questions, split into semantic ones, like capitals and currencies, and syntactic ones, like plurals and tenses. A model scores a point only if the single closest word is exactly right. [beat] For a few years, analogy accuracy was the headline number for every new set of word vectors.

[VISUAL] The king example again with a ranked list of candidates: 1. “king” (greyed out, labeled “excluded”), 2. “queen”.

Now, the caveats. First: in the standard test, the three input words are not allowed as answers. That rule matters a lot. Without it, the closest word to "king minus man plus woman" is very often just "king" itself. [beat]

The offset is small compared with the distances between words. The arithmetic mostly works because "queen" is already one of the nearest neighbors of "king", and the small nudge toward "woman" breaks the tie.

[VISUAL] A bar chart: the full method next to a “shortcut” baseline that skips the subtraction; on several categories the baseline bar is surprisingly tall. Citation chip: “Linzen, 2016”.

Second: in two thousand sixteen, Tal Linzen showed that simple shortcuts, like skipping the subtraction step entirely, get a surprising number of analogy questions right in some categories. So a good analogy score doesn't necessarily mean the space has a neat geometry of relations.

Third: even the way you combine the similarities changes the score. Levy and Goldberg showed that a multiplicative way of combining them, called three-cos-mul, often beats simple addition, because it stops one large similarity from dominating the others. [pause]

[VISUAL] Arrows for relations like “part of” and “opposite of” point in all directions, with no common orientation. “On-screen: Not every relation is a direction.”

And beyond the scoring, analogies are a narrow test. Many relations, like "part of" or "opposite of", are not consistent offsets at all. And analogy accuracy says little about how useful the vectors are for real tasks.

[VISUAL] “man : computer programmer :: woman : ?” with the answer blurred and a red warning triangle.

Finally, the uncomfortable part. Analogies can surface social biases learned from text. That's a big topic, and it gets its own episode.

[VISUAL] Many pairs, “he–she”, “king–queen”, “actor–actress”, “uncle–aunt”, produce difference arrows; when they are averaged, one clear direction emerges.

That said, directions *do* carry meaning. Take many pairs, like "he" and "she", "king" and "queen", "actor" and "actress", and average their differences. You get a direction that reliably separates the two sides. We'll use exactly that idea to measure bias in two episodes.

[VISUAL] “On-screen: A party trick, not a proof.”

Here's the common mistake: treating analogy results as proof that a model "understands" relationships. They show that some regularities exist in the space. They don't show that the space is organized like a dictionary of relations. [pause]

[VISUAL] The Notebook. Beside the code, the analogy parallelogram from this episode redraws itself; when the last line runs, the answer arrow lands closest to “king”, with “queen” a close second.

```python
import gensim.downloader as api
glove = api.load("glove-wiki-gigaword-100")
pos, neg = ["king", "woman"], ["man"]

print(glove.most_similar(positive=pos, negative=neg, topn=3))
print(glove.most_similar_cosmul(positive=pos, negative=neg, topn=3))

v = glove["king"] - glove["man"] + glove["woman"]   # nothing excluded
print(glove.similar_by_vector(v, topn=3))
```

Let's run the famous equation ourselves, with the GloVe vectors from episode eight. [beat]

The first print line is how most tutorials do it: "king" plus "woman" minus "man", and gensim returns the closest words. "Queen" comes out on top. The second line uses 3CosMul, the multiplicative version, which often does a little better on the standard test.

Now the honest version. The last two lines build the vector by hand, and search the *whole* vocabulary, with nothing excluded. Before you run it, guess which word comes first. [pause]

It's very likely "king". The answer vector is still closest to the word we started from, and "queen" only comes second. The popular one-liner quietly removes the input words from the list of candidates, and that rule is doing a lot of the work. It's the first reason from this episode why analogy scores flatter embeddings, now visible in a single output.

The practice task makes it systematic: two hundred questions from the Google analogy set, scored four ways, with and without excluding the inputs, and with addition or multiplication. Expect the accuracy without exclusions to drop sharply.

And try a few analogies of your own. Some work beautifully, like countries and their capitals. Others fail in instructive ways. When one fails, look at the top five candidates, not just the first. You'll often learn more from the wrong answers than from the right one.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Word vectors often encode relationships as roughly consistent directions, which is why vector arithmetic can solve some analogies. But the standard test excludes the input words, simple shortcuts do surprisingly well, and analogy scores say little about usefulness.

Next episode: if analogies aren't enough, how *should* we evaluate embeddings? Similarity tests, real tasks, and the visualization traps that fool almost everyone.

[VISUAL] End screen.

**Sources**

- Mikolov, T., Yih, W. & Zweig, G. (2013c). Linguistic Regularities in Continuous Space Word Representations. *NAACL*. [ACL Anthology N13-1090](https://aclanthology.org/N13-1090/)
- Mikolov et al. (2013a) (the Google analogy dataset). [arXiv:1301.3781](https://arxiv.org/abs/1301.3781)
- Levy, O. & Goldberg, Y. (2014). Linguistic Regularities in Sparse and Explicit Word Representations (3CosMul). *CoNLL*. [ACL Anthology W14-1618](https://aclanthology.org/W14-1618/)
- Linzen, T. (2016). Issues in evaluating semantic spaces using word analogies. *RepEval workshop*. [ACL Anthology W16-2503](https://aclanthology.org/W16-2503/)
- Gladkova, A., Drozd, A. & Matsuoka, S. (2016). Analogy-based detection of morphological and semantic relations with word embeddings (the BATS dataset). *NAACL SRW*. [ACL Anthology N16-2002](https://aclanthology.org/N16-2002/)
- Nissim, M., van Noord, R. & van der Goot, R. (2020). Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor. *Computational Linguistics* 46(2). [arXiv:1905.09866](https://arxiv.org/abs/1905.09866)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.7 "Word Similarity and Analogy". [d2l.ai 15.7](https://d2l.ai/chapter_natural-language-processing-pretraining/similarity-analogy.html)

**Practice:** with `glove.6B.100d`, run 200 analogy questions with and without excluding the input words, and with 3CosAdd versus 3CosMul; report all four accuracies.

**Short:** "The famous 'king − man + woman' trick has a secret rule."

---

#### Episode 12 · Evaluating Word Embeddings (and Visualization Traps)

`Target 7–8 min · Module 3`

**By the end, viewers can:** run a word-similarity evaluation, explain the difference between similarity and relatedness, contrast intrinsic and extrinsic evaluation, and read PCA, t-SNE and UMAP plots without being fooled.

**Script**

[VISUAL] Two word pairs on cards. “car – automobile” with a tag “similar”. “coffee – cup” with a tag “related, not similar”.

Is "coffee" similar to "cup"? [beat] They're closely related: you rarely see one without the other. But they're not *similar*. A cup isn't a kind of coffee. That small distinction turns out to matter a lot when we test embeddings.

[VISUAL] Title sting: “Episode 12”.

Last time, we saw that analogies are a narrow test. Today, the main ways to evaluate word embeddings. Intrinsic tests, which probe the space directly. Extrinsic tests, which measure how much embeddings help a real task. And the visualization traps that fool almost everyone.

[VISUAL] A table of word pairs fills in with human scores out of ten. Beside it, a column of the model's cosine scores appears. Both columns sort themselves, and a “Spearman ρ” value is computed between the rankings.

The classic intrinsic test is word similarity. Researchers ask people to rate pairs of words, say from zero to ten. Then we compute the cosine between the model's vectors for the same pairs, and check how well the two rankings agree, using a rank correlation called Spearman's rho. [beat]

WordSim-353 was an early standard. But it mixed two different things: similarity and relatedness. "Coffee" and "cup" got high scores, even though they aren't similar.

[VISUAL] Two axes appear: “similarity” across, “relatedness” up. Pairs land in place: “car – automobile” top right; “coffee – cup” top left; “hot – cold” top left with a small “antonyms” tag.

SimLex-999, from Felix Hill and colleagues, fixed that by asking specifically about similarity. And it exposed something important. Embeddings trained on context windows capture *relatedness* better than strict similarity. Words that appear near each other, like "coffee" and "cup", end up close. Even opposites, like "hot" and "cold", end up close, because they appear in the same kinds of sentences. [pause]

[VISUAL] A tiny bar labeled “353 pairs”. Several models' correlation scores appear with overlapping error bars.

Intrinsic tests have other problems too. The datasets are small, so a difference of a point or two is often just noise. People disagree with each other when they rate words. And the tests reward different things from what real applications need. [beat]

In two thousand fifteen, Tobias Schnabel and colleagues compared many evaluation methods and found that intrinsic scores and real-task performance often disagree. A model that wins on word similarity can lose on a downstream task.

[VISUAL] Embedding vectors flow as inputs into three task boxes: “sentiment”, “named entities”, “parsing”. Scores come out of each box.

Extrinsic evaluation asks the question that matters. Plug the embeddings into a real system, like a sentiment classifier or a named-entity tagger, and measure the result. It's more expensive, and it's specific: the best embedding for sentiment may not be the best for finding names. But it tells you about real usefulness. [beat]

For modern sentence embeddings, the field moved to large benchmark suites that combine many tasks at once. We'll get to those in module eight.

[VISUAL] The same 300-dimensional point cloud projected three ways, side by side: PCA (a dense blob), t-SNE (tight islands) and UMAP (different islands). “On-screen: Same data. Three pictures.”

Now, the traps. To show embeddings, everyone, this series included, squeezes hundreds of dimensions down to two. The three common methods are PCA, t-SNE and UMAP. [beat]

PCA keeps the directions of greatest variation. It's honest about the big picture, but it often crams everything together. t-SNE and UMAP preserve neighborhoods: points that are close in the full space stay close in the picture. But they distort almost everything else.

[VISUAL] A t-SNE plot with one big cluster and one small cluster far apart. Labels “cluster size?” and “gap?” each get a red cross. Then the perplexity setting changes and the whole picture rearranges.

In a t-SNE plot, the size of a cluster means little, and the distance between clusters can mean nothing at all. Change one setting, called perplexity, and the picture can change completely. The Distill article "How to Use t-SNE Effectively" shows this beautifully. [beat]

So use these pictures to form hypotheses. Then check them in the full space with real cosine similarities. That's also why every map in this series is labeled with the projection method used.

[VISUAL] Two dots touching on a 2D plot; a pop-up shows their real cosine: “0.12”. “On-screen: Close in 2D ≠ close in 300D.”

And that's the most common mistake: deciding that two words are similar because they look close on a 2D plot. Always check the real cosine. [pause]

[VISUAL] The Notebook, first panel. A small results table fills in, one row per model, with columns “WordSim”, “SimLex” and “missing”; the SimLex column is visibly lower in every row.

```python
from gensim.test.utils import datapath

models = [("GloVe", glove), ("word2vec", w2v), ("SVD", as_kv(W))]
for name, kv in models:
    ws = kv.evaluate_word_pairs(datapath("wordsim353.tsv"))
    sl = kv.evaluate_word_pairs(datapath("simlex999.txt"))
    print(f"{name:9} WordSim {ws[1][0]:.2f}  "
          f"SimLex {sl[1][0]:.2f}  missing {sl[2]:.0f}%")
```

Let's run a real intrinsic evaluation, and then make the same space look four different ways. [beat]

The first panel scores three models: the GloVe vectors, our word2vec model, and the SVD vectors from episode nine. Each is tested on two datasets. WordSim-353 mixes similarity and relatedness. SimLex-999 rewards true similarity only, so "coffee" and "cup" should *not* score high. For each, we print the Spearman correlation with the human ratings, plus the share of pairs the model couldn't score because a word was missing.

Prediction time. Will the models score higher on WordSim, or on SimLex? [pause]

Usually WordSim, by a wide margin. Models trained on co-occurrence are naturally good at relatedness, and SimLex is built to punish exactly that. And if a model has a high missing rate, be careful: it was graded on a smaller, possibly easier test. That's why we always print that last number.

[VISUAL] The Notebook, second panel. Four scatter plots of the same 500 words appear side by side, labeled “PCA”, “t-SNE 5”, “t-SNE 50” and “UMAP”; the same three words are highlighted in every plot.

```python
import umap
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE

words = [w for w in glove.index_to_key[:2000] if w.isalpha()][:500]
X = glove[words]
tsne = lambda p: TSNE(perplexity=p, random_state=0).fit_transform(X)
views = {"PCA": PCA(2).fit_transform(X), "t-SNE 5": tsne(5),
         "t-SNE 50": tsne(50),
         "UMAP": umap.UMAP(random_state=0).fit_transform(X)}
```

The second panel takes five hundred common words and projects them to two dimensions, four ways: PCA, t-SNE with a small and with a large perplexity, and UMAP. The same five hundred vectors, every time. [beat]

And yet the four pictures look strikingly different. PCA keeps the biggest directions, and often looks like a blob. t-SNE with a low perplexity shatters the space into many small, tight islands; with a high perplexity, the islands merge. UMAP keeps clusters, but the distances *between* clusters mean very little.

So when someone shows you a beautiful embedding plot, ask three questions. Which method? Which settings? And does the pattern survive when you change them?

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Intrinsic tests like word similarity are quick, but small and noisy, and they reward relatedness as much as similarity. Extrinsic tests measure real usefulness. And 2D pictures of embeddings are hypotheses, not evidence.

Next: an evaluation that isn't about accuracy at all. What social biases do embeddings learn from text, and can we remove them?

[VISUAL] End screen.

**Sources**

- Finkelstein, L. et al. (2002). Placing Search in Context: The Concept Revisited (WordSim-353). *ACM TOIS* 20(1). [doi.org/10.1145/503104.503110](https://doi.org/10.1145/503104.503110)
- Hill, F., Reichart, R. & Korhonen, A. (2015). SimLex-999: Evaluating Semantic Models with (Genuine) Similarity Estimation. *Computational Linguistics* 41(4). [ACL Anthology J15-4004](https://aclanthology.org/J15-4004/)
- Bruni, E., Tran, N. & Baroni, M. (2014). Multimodal Distributional Semantics (the MEN dataset). *JAIR* 49. [doi.org/10.1613/jair.4135](https://doi.org/10.1613/jair.4135)
- Schnabel, T., Labutov, I., Mimno, D. & Joachims, T. (2015). Evaluation methods for unsupervised word embeddings. *EMNLP*. [ACL Anthology D15-1036](https://aclanthology.org/D15-1036/)
- Faruqui, M., Tsvetkov, Y., Rastogi, P. & Dyer, C. (2016). Problems With Evaluation of Word Embeddings Using Word Similarity Tasks. *RepEval*. [ACL Anthology W16-2506](https://aclanthology.org/W16-2506/)
- van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. *JMLR* 9. [jmlr.org](https://www.jmlr.org/papers/v9/vandermaaten08a.html)
- McInnes, L., Healy, J. & Melville, J. (2018). UMAP: Uniform Manifold Approximation and Projection. [arXiv:1802.03426](https://arxiv.org/abs/1802.03426)
- Wattenberg, M., Viégas, F. & Johnson, I. (2016). How to Use t-SNE Effectively. *Distill*. [distill.pub/2016/misread-tsne](https://distill.pub/2016/misread-tsne/)

**Practice:** evaluate your word2vec, SVD and GloVe vectors on WordSim-353 and SimLex-999 (Spearman correlation), then plot the same 500 words with PCA, t-SNE (perplexity 5 and 50) and UMAP and compare the pictures.

**Short:** "Why that AI 'map of words' might be lying to you."

---

#### Episode 13 · Bias in Embeddings: Measuring It and the Limits of Debiasing

`Target 7–8 min · Module 3`

**By the end, viewers can:** explain where bias in embeddings comes from, measure it with direction projections and WEAT, describe hard debiasing, and explain why it is largely cosmetic.

**Script**

[VISUAL] An analogy prompt: “man : computer programmer :: woman : ?”. The answer card flips over: “homemaker”. A citation chip: “Bolukbasi et al., 2016”.

In two thousand sixteen, researchers asked word vectors trained on news articles to complete an analogy. Man is to computer programmer as woman is to... [beat] The answer that came back was "homemaker". Nobody designed those vectors to be biased. They learned it from the text.

[VISUAL] Title sting: “Episode 13”.

Last time, we looked at how to evaluate embeddings for accuracy. Today, a different kind of evaluation. Embeddings learn from human text, and human text carries human stereotypes. How do we measure that? And can we remove it?

[VISUAL] Text snippets stream into a model: “… the nurse said she …”, “… the engineer said he …”. Co-occurrence counters tick up. On the Meaning Map, “nurse” drifts toward “she” and “engineer” toward “he”.

Remember the distributional hypothesis: a word's vector reflects the company it keeps. If, in the training text, "nurse" appears near "she" more often, and "engineer" near "he", those patterns end up in the geometry. [beat]

The model isn't inventing stereotypes. It's compressing the statistics of the text it was given. But when those vectors are used inside search engines, hiring tools or translation systems, statistics can turn into unfair decisions.

[VISUAL] The averaged gender direction from Episode 11 becomes a horizontal axis. Occupation words drop onto it and spread out along it; most settle away from the middle.

One way to measure bias is the direction trick from the analogy episode. Average the differences between pairs like "he" and "she", "man" and "woman". That gives a gender direction. Then project occupation words onto it. [beat] In Tolga Bolukbasi and colleagues' analysis of vectors trained on Google News, many occupations had clear projections toward one side, matching common stereotypes.

[VISUAL] Two target sets, “flowers” and “insects”, and two attribute sets, “pleasant” and “unpleasant”. Faint cosine lines connect them, and an effect-size meter fills up.

A second, more systematic method came in twenty seventeen from Aylin Caliskan, Joanna Bryson and Arvind Narayanan. It's called the Word Embedding Association Test, or WEAT. [beat]

WEAT borrows its design from a psychology test of implicit associations. You pick two sets of target words, say flowers and insects, and two sets of attribute words, say pleasant and unpleasant. Then you measure whether one target set sits, on average, closer to one attribute set than the other, and how big that difference is compared with chance.

They found that embeddings reproduced well-known human association patterns. Harmless ones, like flowers being more pleasant than insects. And harmful ones, like associations between groups of people and words for career or family. [pause]

[VISUAL] “Hard debias”: words that should be neutral, like “programmer”, are pushed onto the plane at right angles to the gender axis, and their gender component shrinks to zero. The pair “grandmother – grandfather” is balanced evenly around the axis.

Can we remove it? Bolukbasi and colleagues proposed what's called hard debiasing. First, decide which words should be gender-neutral, like most job titles. Then remove their component along the gender direction. And make pairs like "grandmother" and "grandfather" equally distant from every neutral word. [beat] After this, the projection test looks clean.

[VISUAL] After debiasing, the stereotypically associated words still sit close to each other in two groups; their neighborhoods haven't changed. Citation chip: “Gonen & Goldberg, 2019”.

But in two thousand nineteen, Hila Gonen and Yoav Goldberg showed that this is largely cosmetic. "Lipstick on a pig", as their title put it. [beat]

The bias isn't stored in one direction. After debiasing, words that were stereotypically linked to one gender still cluster together. And a simple classifier can still recover the original association from the "debiased" vectors. Removing one direction hides the most obvious signal, but the information is spread throughout the space.

[VISUAL] A sentence encoder box replaces the word table; the association meter fills again, a little less steadily.

The problem didn't vanish with newer models. Tests adapted to sentence encoders found such associations there too, though less consistently. And because modern embedding models power search and retrieval, bias in the space can quietly shape what people find.

[VISUAL] “On-screen: Check how a result was produced.”

One nuance about our opening example. Later work showed that some famous biased analogies depended on the evaluation method itself, for example on forbidding the answer from being one of the input words. In some cases, the unrestricted answer would simply have been the input word. [beat] That doesn't make the bias unreal: projection tests and WEAT measure it in other ways. It means you should always check how a striking result was produced. [pause]

[VISUAL] “On-screen: One post-processing step is not a fix.”

And the common mistake: thinking bias can be fixed with one post-processing step. Measuring bias needs several tests. Debiasing has to be checked with probes that weren't used to design it. And the most effective fixes usually involve the training data and how the system is used, not just the vectors.

[VISUAL] The Notebook, first panel. Beside the function s, one target word sits between two groups of attribute words; teal lines run to one group and amber lines to the other, and their average lengths are compared.

```python
import numpy as np

def s(w, A, B):                    # closer to A than to B, on average
    return (np.mean([glove.similarity(w, a) for a in A])
            - np.mean([glove.similarity(w, b) for b in B]))

def weat_effect(X, Y, A, B):
    sx = [s(x, A, B) for x in X]
    sy = [s(y, A, B) for y in Y]
    return (np.mean(sx) - np.mean(sy)) / np.std(sx + sy, ddof=1)
```

WEAT takes only a few lines, so let's measure bias ourselves. [beat]

The first panel defines two functions. The first asks how much closer a word is to one set of attribute words than to another, using average cosine similarity. The second compares two sets of target words, and turns the gap into an effect size, the same statistic Caliskan and colleagues reported.

[VISUAL] The Notebook, second panel. Four short word lists appear as colored cards; a single effect-size number slides onto a horizontal scale with its sign clearly marked.

```python
flowers = ["rose", "tulip", "daisy", "lily", "orchid"]
insects = ["ant", "wasp", "moth", "flea", "beetle"]
pleasant = ["love", "peace", "gift", "happy", "health"]
unpleasant = ["hatred", "filth", "ugly", "poison", "disaster"]
print(weat_effect(flowers, insects, pleasant, unpleasant))
```

The second panel runs the classic sanity check: flowers and insects, against pleasant and unpleasant words, using short versions of the original word lists. Before you run it, what sign do you expect? [pause]

Positive, and large: flowers sit closer to pleasant words. Nobody is harmed by that one, and that's why it's a useful check that the test works.

The practice notebook then swaps in career and family words, and two sets of first names, and runs the same function. That's where the uncomfortable results appear. Then it applies hard debiasing, and repeats the clustering test from Gonen and Goldberg. Watch what happens. The bias score along the chosen direction falls, but the words can still be sorted into the old groups by their neighbors. The bias moved; it didn't disappear.

One caution: with lists this short, the numbers jump around. Always report which words you used.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Embeddings absorb the statistics of their training text, stereotypes included. We can measure bias with projections onto directions and with association tests like WEAT. But removing a single direction leaves most of the bias recoverable.

Next: some words have many meanings, some concepts form hierarchies, and meanings change over time. A single vector per word struggles with all three. Let's see what researchers tried.

[VISUAL] End screen.

**Sources**

- Bolukbasi, T., Chang, K.-W., Zou, J., Saligrama, V. & Kalai, A. (2016). Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings. *NeurIPS*. [arXiv:1607.06520](https://arxiv.org/abs/1607.06520)
- Caliskan, A., Bryson, J. & Narayanan, A. (2017). Semantics derived automatically from language corpora contain human-like biases. *Science* 356(6334). [doi.org/10.1126/science.aal4230](https://doi.org/10.1126/science.aal4230)
- Gonen, H. & Goldberg, Y. (2019). Lipstick on a Pig: Debiasing Methods Cover up Systematic Gender Biases in Word Embeddings But do not Remove Them. *NAACL*. [ACL Anthology N19-1061](https://aclanthology.org/N19-1061/)
- May, C., Wang, A., Bordia, S., Bowman, S. & Rudinger, R. (2019). On Measuring Social Biases in Sentence Encoders (SEAT). *NAACL*. [ACL Anthology N19-1063](https://aclanthology.org/N19-1063/)
- Nissim, van Noord & van der Goot (2020). Fair Is Better than Sensational. *Computational Linguistics* 46(2). [arXiv:1905.09866](https://arxiv.org/abs/1905.09866)
- Blodgett, S. L., Barocas, S., Daumé III, H. & Wallach, H. (2020). Language (Technology) is Power: A Critical Survey of "Bias" in NLP. *ACL*. [ACL Anthology 2020.acl-main.485](https://aclanthology.org/2020.acl-main.485/)
- Pilehvar & Camacho-Collados (2020), chapter on ethics and bias. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)

**Practice:** implement WEAT on GloVe for flowers/insects × pleasant/unpleasant and for career/family × two sets of names; apply hard debiasing; then repeat the clustering test from Gonen & Goldberg on the "debiased" vectors.

**Short:** "An AI was asked: man is to programmer as woman is to...?"

---

#### Episode 14 · Beyond One Vector per Word: Senses, Hyperbolic Space and Semantic Change

`Target 7–8 min · Module 3`

**By the end, viewers can:** explain multi-sense embeddings, why Gaussian and hyperbolic embeddings exist, and how aligned historical embeddings reveal semantic change.

**Script**

[VISUAL] The word “bank” splits into two icons: a river bank and a bank building. On the Meaning Map, one dot “bank” sits awkwardly between a cluster “river, shore, water” and a cluster “money, loan, account”.

Where should the word "bank" go on the map? Near "river" and "shore"? Or near "money" and "loan"? [beat] A static embedding gives it exactly one point, so it ends up somewhere in between. Close to neither.

[VISUAL] Title sting: “Episode 14”.

So far, every word got exactly one vector. Today, three ways that assumption breaks: words with several meanings, concepts that form hierarchies, and meanings that change over time. Researchers built clever fixes for each, and those fixes set the stage for contextual embeddings.

[VISUAL] Many occurrences of “bank” from different sentences appear as small dots. They gather into two groups, and each group gets its own vector: “bank₁” and “bank₂”.

First, polysemy: one word, several meanings. A static vector for "bank" averages all its uses, weighted by how often each meaning appears. [beat]

One family of fixes learns several vectors per word. In two thousand ten, Joseph Reisinger and Raymond Mooney clustered the contexts in which a word appears and built one vector per cluster. Later models, like the multi-sense skip-gram of Arvind Neelakantan and colleagues, did the clustering during training: for each occurrence, pick the sense whose vector best matches the context, and update only that sense. [beat]

Another family links vectors to a dictionary of senses, like WordNet, so that every listed sense gets its own vector.

[VISUAL] “On-screen: How many senses? Nobody agrees.”

These approaches worked, but they raised hard questions. How many senses does a word have? Dictionaries disagree. And any system using sense vectors first had to decide which sense was meant. In the next module, contextual models solve this more elegantly: they compute a fresh vector for every occurrence. [pause]

[VISUAL] Words become soft, fuzzy ellipses instead of points. “animal” is a wide ellipse; smaller ellipses “dog” and “cat” sit inside it.

Second: a point can't express breadth. "Animal" is a broader concept than "dog". In two thousand fifteen, Luke Vilnis and Andrew McCallum represented each word as a Gaussian: a fuzzy cloud with a center and a spread. General words get wide clouds, specific words get narrow ones, and specific clouds can sit inside general ones.

[VISUAL] A Poincaré disk. A tree's root sits at the center; its branches spread outward, and the leaves crowd toward the boundary without overlapping.

Some data is shaped like a tree. Think of a taxonomy: animal, mammal, dog, terrier. The number of nodes grows exponentially as you go down, and in flat space you run out of room. [beat]

In two thousand seventeen, Maximilian Nickel and Douwe Kiela embedded hierarchies in hyperbolic space. You can picture it as a disk where distances grow rapidly toward the edge, so there's exponentially more room near the boundary. Trees fit naturally. They reported that a handful of hyperbolic dimensions could represent a large hierarchy, like WordNet's nouns, better than far more flat dimensions. [pause]

[VISUAL] Three Meaning Maps in a row, labeled “1850”, “1900”, “1990”, aligned to each other. “broadcast” moves from near “seed, sow” toward “radio, television”; “awful” moves from near “awe-inspiring, solemn” toward “terrible”.

Third: meanings change. If you train separate embeddings on books from different decades, you can watch words move. In two thousand sixteen, William Hamilton, Jure Leskovec and Dan Jurafsky did exactly that with historical text. "Broadcast" moved from the neighborhood of sowing seeds to radio and television. "Awful" moved from "awe-inspiring" to "terrible". [beat]

There's a technical catch. Each decade's space comes out in an arbitrary orientation, so you can't compare coordinates directly. They aligned the spaces with a rotation that best matches the words they share, called orthogonal Procrustes. Remember that rotation. It's the key tool in the next episode.

[VISUAL] Two small charts: “frequent words → change slowly” and “words with many senses → change faster”.

With aligned spaces, they proposed two statistical laws. Frequent words change meaning more slowly. And words with more senses change faster.

[VISUAL] “On-screen: Fancier geometry ≠ better everywhere.”

The common mistake is assuming these richer representations replaced simple vectors everywhere. Mostly, they didn't. They shine on specific problems: hierarchies, deciding which sense is meant, studying language change. For general use, simple vectors plus context won out, as we'll see next module. [pause]

[VISUAL] The Notebook, first panel. Two Meaning Maps, “earlier news” and “later news”, sit side by side at random angles; when the Procrustes line runs, the left map rotates until most dots line up with their partners on the right.

```python
import numpy as np
from gensim.models import Word2Vec
from scipy.linalg import orthogonal_procrustes
opts = dict(vector_size=100, window=5, min_count=20, seed=0)
old = Word2Vec(early_news, **opts).wv           # first period
new = Word2Vec(late_news, **opts).wv            # second period
shared = [w for w in old.index_to_key if w in new.key_to_index]
A = np.stack([old.get_vector(w, norm=True) for w in shared])
B = np.stack([new.get_vector(w, norm=True) for w in shared])
R, _ = orthogonal_procrustes(A, B)              # rotate old onto new
```

Let's catch words changing meaning, with two word2vec models and one rotation. [beat]

In the first panel, we train two models on the same kind of text from two periods: earlier news and later news. Same settings, same seed. But each model starts from random numbers, so their axes point in arbitrary directions. You can't compare a word's vector in one space with its vector in the other. Not yet.

That's what orthogonal Procrustes is for. We take the words both models know, stack their vectors, and solve for the single rotation that best lines up the old space with the new one. It can rotate, but not stretch, so the distances inside each space stay exactly as they were.

[VISUAL] The Notebook, second panel. A ranked list of twenty words scrolls up; each word has a small bar showing how far it moved. Two of the bars are tagged “check: rare?”.

```python
shift = 1 - np.sum((A @ R) * B, axis=1)         # cosine distance
for i in np.argsort(shift)[::-1][:20]:
    print(shared[i], round(float(shift[i]), 2))
```

The second panel measures, for every shared word, how far its rotated old vector sits from its new vector, and prints the twenty words that moved the most.

Before you look, what kinds of words do you think will top that list? [pause]

Typically you'll see two kinds. Real changes, like technology words that picked up new meanings. And noise: rare words whose vectors were never stable in the first place. That's a well-known trap in this research. Frequency and randomness can look like meaning change.

So the notebook adds a control: train two models on the *same* period with different seeds, align them, and see which words "move" anyway. Those words aren't changing meaning; they're just unstable. A word only counts as a real change if it moves much more than that. [beat]

Pick a word you suspect has changed, perhaps "cloud" or "stream", and check it yourself.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. One vector per word blurs multiple meanings, can't express breadth, and ignores time. Multi-sense vectors, Gaussian and hyperbolic embeddings, and aligned historical embeddings each tackle one of these problems.

Next: what if the spaces we want to align aren't different decades, but different languages? Can we put English, German and Persian words into one shared space, even without a dictionary?

[VISUAL] End screen.

**Sources**

- Camacho-Collados, J. & Pilehvar, M. T. (2018). From Word to Sense Embeddings: A Survey on Vector Representations of Meaning. *JAIR* 63. [arXiv:1805.04032](https://arxiv.org/abs/1805.04032)
- Reisinger, J. & Mooney, R. (2010). Multi-Prototype Vector-Space Models of Word Meaning. *NAACL*. [ACL Anthology N10-1013](https://aclanthology.org/N10-1013/)
- Huang, E., Socher, R., Manning, C. & Ng, A. (2012). Improving Word Representations via Global Context and Multiple Word Prototypes. *ACL*. [ACL Anthology P12-1092](https://aclanthology.org/P12-1092/)
- Neelakantan, A., Shankar, J., Passos, A. & McCallum, A. (2014). Efficient Non-parametric Estimation of Multiple Embeddings per Word in Vector Space. *EMNLP*. [ACL Anthology D14-1113](https://aclanthology.org/D14-1113/)
- Vilnis, L. & McCallum, A. (2015). Word Representations via Gaussian Embedding. *ICLR*. [arXiv:1412.6623](https://arxiv.org/abs/1412.6623)
- Nickel, M. & Kiela, D. (2017). Poincaré Embeddings for Learning Hierarchical Representations. *NeurIPS*. [arXiv:1705.08039](https://arxiv.org/abs/1705.08039)
- Hamilton, W., Leskovec, J. & Jurafsky, D. (2016). Diachronic Word Embeddings Reveal Statistical Laws of Semantic Change. *ACL*. [ACL Anthology P16-1141](https://aclanthology.org/P16-1141/)
- Jurafsky & Martin, SLP3 (Aug 2026), Appendix I "Word Senses and WordNet". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice:** train two skip-gram models on two halves of a dated news corpus, align them with orthogonal Procrustes over shared words, and list the 20 words whose vectors moved the most.

**Short:** "Watch the word 'awful' change its meaning over two centuries."

---

#### Episode 15 · Cross-lingual Embeddings: One Space for Many Languages

`Target 7–8 min · Module 3`

**By the end, viewers can:** explain linear and orthogonal mappings between languages, the Procrustes solution, how MUSE and VecMap work without dictionaries, why CSLS fixes hubness, and the limits of unsupervised alignment.

**Script**

[VISUAL] Two Meaning Maps side by side: English in teal with “cat, dog, horse, one, two, three”; German in lavender with “Katze, Hund, Pferd, eins, zwei, drei”. The two shapes look alike, but one is rotated.

Here's an English word space, and a German one. Each was trained separately, on text in its own language. They were never told about each other. [beat] But look at the shapes. Animals cluster here, numbers there... in both. What if we could simply rotate one onto the other?

[VISUAL] Title sting: “Episode 15”.

Last episode, we aligned embedding spaces from different decades with a rotation. Today we align spaces from different *languages*. That lets a model translate words, and transfer what it learned in one language to another.

[VISUAL] Seed pairs draw lines across the two maps: “cat – Katze”, “dog – Hund”, “one – eins”. A matrix labeled “W” transforms the English map, and its points land near their German translations.

In two thousand thirteen, Tomas Mikolov, Quoc Le and Ilya Sutskever noticed that word spaces for different languages have similar geometry. So they learned a linear map, a matrix, from one space to the other, using a seed dictionary of a few thousand word pairs. [beat]

To translate a new English word, map its vector into the German space and take the nearest German word. It worked surprisingly well for related languages, and even for some distant ones.

[VISUAL] The transformation is restricted to a pure rotation: the grid lines stay perpendicular and every distance stays the same. A formula appears briefly: “W = U Vᵀ from one SVD”.

Soon after, researchers found it works better when the map is restricted to a pure rotation, called an orthogonal matrix. A rotation keeps every distance and angle inside each language intact. [beat] And the best rotation has a neat closed-form solution, called orthogonal Procrustes: compute one SVD, and you're done. The same tool we used to align decades. [pause]

[VISUAL] The dictionary lines disappear. A referee icon (the discriminator) looks at points and tries to tell “mapped English” from “real German”; the mapper keeps rotating until the referee shrugs. Then the most confident pairs light up and a Procrustes refinement snaps the alignment tighter.

Then came a bold question. Can we align two languages with *no dictionary at all*? In two thousand eighteen, Alexis Conneau, Guillaume Lample and colleagues showed a method, released as MUSE, that starts with adversarial training. A mapper rotates the English space, while a discriminator tries to tell mapped English vectors from real German ones. When the discriminator can no longer tell them apart, the two spaces roughly overlap. [beat]

Then the method takes the most confident word pairs as a home-made dictionary, refines the rotation with Procrustes, and repeats this a few times.

[VISUAL] One “hub” word with dozens of lines converging on it from the other language. A penalty is applied, and the lines spread out to their correct targets.

They also fixed a subtle problem called hubness. In high-dimensional spaces, some words become the nearest neighbor of a huge number of other words, and get picked as translations far too often. Their fix, cross-domain similarity local scaling, or CSLS, penalizes words that are close to everything. [beat]

The same year, Mikel Artetxe and colleagues proposed VecMap: a self-learning method that starts from a rough guess, then repeatedly improves its own dictionary. It proved more robust in hard cases.

[VISUAL] An English map and a Japanese map with clearly different shapes. The rotation fails and a red cross appears. Citation chip: “Søgaard et al., 2018”.

But there are limits. Anders Søgaard, Sebastian Ruder and Ivan Vulić showed that unsupervised alignment often fails for languages that are very different from each other, or when the two text collections come from different domains. The "similar shapes" assumption, called isomorphism, is only approximately true. [beat] In practice, even a small seed dictionary of a few hundred pairs makes alignment far more reliable.

[VISUAL] A sentiment classifier trained on English reviews is applied, through the shared space, to German reviews. An accuracy bar fills.

Why does this matter? With a shared space, a model trained on labeled data in one language can be applied to another. That's cross-lingual transfer, and it's crucial for languages with little labeled data. [beat] Today's multilingual sentence embedders, which we'll meet in module seven, descend from this idea, but they're trained jointly on many languages instead of being aligned afterwards.

[VISUAL] “On-screen: Word alignment ≠ translation.”

The common mistake is expecting word-level alignment to give good translation. It gives good *word* translation, mostly for frequent words. Word order, grammar, idioms and multiple meanings are out of reach for a single rotation. [pause]

[VISUAL] The Notebook, first panel. An English Meaning Map and a German Meaning Map; dictionary pairs are joined by faint lines. When the SVD line runs, the English map rotates and the lines shorten.

```python
import numpy as np

X = np.stack([en[s] for s, t in train_pairs])   # 5,000 English words
Y = np.stack([de[t] for s, t in train_pairs])   # their translations
U, _, Vt = np.linalg.svd(Y.T @ X)
W = U @ Vt                                      # the best rotation

unit = lambda M: M / np.linalg.norm(M, axis=1, keepdims=True)
src = unit(np.stack([en[s] for s, _ in test_pairs]) @ W.T)
tgt = unit(de_top)                              # 10,000 German words
```

Let's rotate English onto German ourselves. We need fastText vectors for both languages, and a bilingual dictionary from the MUSE project, which comes with separate training and test pairs. [beat]

The first panel stacks five thousand English words with their German translations. Then comes the entire Procrustes solution: one matrix multiplication and one SVD. U times V-transpose is the rotation that best maps the English vectors onto their German partners. No training loop, no learning rate. Just linear algebra.

Next, we map the English test words through the rotation, and normalize everything.

[VISUAL] The Notebook, second panel. One German word sits at the center of many incoming lines, a hub, and is tagged with a red penalty; when CSLS runs, its lines thin out and other, correct translations light up.

```python
cos = src @ tgt.T
r_src = np.sort(cos, axis=1)[:, -10:].mean(1)          # crowded sources
r_tgt = np.sort(en_top_mapped @ tgt.T, axis=0)[-10:].mean(0)  # hubs
csls = 2 * cos - r_src[:, None] - r_tgt[None, :]
for name, S in [("nearest neighbor", cos), ("CSLS", csls)]:
    hits = [de_words[j] == t
            for j, (_, t) in zip(S.argmax(1), test_pairs)]
    print(name, "precision@1:", round(np.mean(hits), 3))
```

The second panel compares two ways of picking a translation. Plain nearest neighbor takes the German word with the highest cosine. CSLS subtracts a penalty for crowded neighborhoods: for each English word, how close its ten nearest German words are on average, and for each German word, how close its ten nearest English words are. A hub, a word that's close to everything, gets marked down.

So, which method gets more translations exactly right? [pause]

CSLS, usually by several points. The hubs that steal answers under plain nearest neighbor are pushed down, and the right translation gets its chance.

Now try a harder pair. Swap German for a language that's further from English, perhaps Japanese or Finnish, and watch precision drop. Then shrink the dictionary to a few hundred pairs. You'll feel why unsupervised alignment, with no dictionary at all, was such an ambitious idea, and why it often fails for distant languages.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Word spaces in different languages share structure. A linear map, ideally a rotation found with Procrustes, can align them using a seed dictionary. Methods like MUSE and VecMap can work even without one, though they struggle with distant languages. And shared spaces enable cross-lingual transfer.

That completes our look at static word vectors. Next, a new unit: sentences. How do you get one vector for a whole sentence, before Transformers?

[VISUAL] End screen.

**Sources**

- Mikolov, T., Le, Q. & Sutskever, I. (2013d). Exploiting Similarities among Languages for Machine Translation. [arXiv:1309.4168](https://arxiv.org/abs/1309.4168)
- Xing, C., Wang, D., Liu, C. & Lin, Y. (2015). Normalized Word Embedding and Orthogonal Transform for Bilingual Word Translation. *NAACL*. [ACL Anthology N15-1104](https://aclanthology.org/N15-1104/)
- Schönemann, P. (1966). A generalized solution of the orthogonal Procrustes problem. *Psychometrika* 31. [doi.org/10.1007/BF02289451](https://doi.org/10.1007/BF02289451)
- Conneau, A., Lample, G., Ranzato, M., Denoyer, L. & Jégou, H. (2018). Word Translation Without Parallel Data (MUSE, CSLS). *ICLR*. [arXiv:1710.04087](https://arxiv.org/abs/1710.04087)
- Artetxe, M., Labaka, G. & Agirre, E. (2018). A robust self-learning method for fully unsupervised cross-lingual mappings of word embeddings (VecMap). *ACL*. [ACL Anthology P18-1073](https://aclanthology.org/P18-1073/)
- Søgaard, A., Ruder, S. & Vulić, I. (2018). On the Limitations of Unsupervised Bilingual Dictionary Induction. *ACL*. [ACL Anthology P18-1072](https://aclanthology.org/P18-1072/)
- Ruder, S., Vulić, I. & Søgaard, A. (2019). A Survey of Cross-lingual Word Embedding Models. *JAIR* 65. [arXiv:1706.04902](https://arxiv.org/abs/1706.04902)

**Practice:** take fastText vectors for English and German plus the MUSE bilingual dictionary, learn a Procrustes rotation from 5,000 pairs, and report translation precision@1 with plain nearest neighbors versus CSLS.

**Short:** "Two languages, trained separately, turn out to have the same shape."

---

### Module 4 · Sentences and context

---

#### Episode 16 · Sentence Embeddings Before Transformers

`Target 7–8 min · Module 4`

**By the end, viewers can:** explain averaging and SIF, doc2vec, Skip-Thought, InferSent and the Universal Sentence Encoder, and say what each one misses.

**Script**

[VISUAL] Two sentences: “The dog bit the man.” and “The man bit the dog.” Their word vectors are averaged; the two results overlap perfectly. The Dial reads exactly 1.0.

These two sentences use exactly the same words. If you build a sentence vector by averaging word vectors, they become identical. [beat] Same vector. Very different news. So how do you turn a whole sentence into one vector that keeps its meaning?

[VISUAL] Title sting: “Episode 16”.

We now have good word vectors. But search, clustering and classification usually work with sentences, paragraphs or documents. Today: the main ways people built sentence embeddings before Transformers, from simple averages to trained encoders. Many of their ideas still matter today.

[VISUAL] The word vectors of “a cat is sitting on the mat” flow into an average. The arrows for “a”, “is” and “the” are thick and dominate the result.

The simplest method: average the word vectors. It's fast, and it's a surprisingly strong baseline for many tasks. But it has two problems. Word order is lost, as we just saw. And frequent, uninformative words like "the" and "is" pull the average around. [beat]

In two thousand seventeen, Sanjeev Arora, Yingyu Liang and Tengyu Ma proposed a simple fix called SIF, for smooth inverse frequency. Give each word a weight that's small for frequent words and close to one for rare words. Compute the weighted average for every sentence. Then remove the single direction that all the sentence vectors share most, which mostly carries frequency and generic information, not meaning.

[VISUAL] Weight bars: “the” shrinks to a sliver, “mat” stays tall. Then one common arrow is subtracted from every sentence vector at once.

Their paper was titled "A Simple but Tough-to-Beat Baseline for Sentence Embeddings", and it lived up to the name. On several similarity benchmarks, it beat far more complex neural models of the time. [pause]

[VISUAL] A paragraph tag “¶42” joins the context words in the CBOW picture from Episode 6; its own vector trains alongside the word vectors.

Earlier, in two thousand fourteen, Quoc Le and Tomas Mikolov extended word2vec to documents with Paragraph Vector, better known as doc2vec. Every paragraph gets its own ID and its own vector, trained alongside the word vectors: the paragraph's vector joins the context when predicting words. For a new document, you freeze the word vectors and train a fresh paragraph vector for it. [beat]

doc2vec became very popular. But some of its strongest early results were hard to reproduce, and later careful studies found its performance depended heavily on settings.

[VISUAL] An encoder box reads one sentence; two decoder boxes try to write out the previous sentence and the next one from the encoder's vector.

Then came encoders trained specifically to produce sentence vectors. Skip-Thought, from Ryan Kiros and colleagues in two thousand fifteen, applied the skip-gram idea to sentences. Encode a sentence, then try to generate the sentences before and after it from that single vector. Just like words, sentences that appear in similar contexts got similar vectors.

[VISUAL] Two sentences pass through the same encoder, a bidirectional LSTM shown as two reading arrows, one left-to-right and one right-to-left. Out come vectors u and v; they are combined as “u, v, |u − v|, u × v” and fed to a small classifier with three outputs: “entails”, “contradicts”, “neutral”.

In two thousand seventeen, Alexis Conneau and colleagues showed that a supervised signal works even better. Their model, InferSent, used an LSTM: a recurrent network that reads a sentence word by word while keeping a running memory. Bidirectional means one reader goes left to right and another right to left. [beat]

They trained it on natural language inference. Given two sentences, decide whether the first implies the second, contradicts it, or neither. Both sentences pass through the same encoder, and a small classifier looks at their vectors combined.

To decide entailment, the encoder has to capture meaning: negation, quantities, who did what to whom. And the vectors transferred well to many other tasks. Remember this setup, two sentences through one shared encoder. It comes back in Sentence-BERT.

[VISUAL] Two boxes for the Universal Sentence Encoder: “Transformer version · more accurate” and “Deep averaging version · faster”.

In two thousand eighteen, Google's Universal Sentence Encoder trained on a mix of tasks and came in two versions: a Transformer-based one for accuracy, and a deep averaging network for speed.

[VISUAL] A toolbox labeled “SentEval” runs frozen sentence vectors through a row of small task classifiers.

To compare all these models, Conneau and Douwe Kiela released SentEval: a toolkit that trains simple classifiers on top of frozen sentence vectors across many tasks. It was the standard yardstick until the much larger benchmark suites we'll meet later. [pause]

[VISUAL] “On-screen: Similar topic ≠ same meaning.”

Now, the common mistake: assuming a sentence embedding captures everything about meaning. Many of these models are good at topic and paraphrase, and weak at word order, negation and numbers. Even trained encoders can put "the dog bit the man" and "the man bit the dog" close together. Always test the distinctions your application actually cares about.

[VISUAL] The Notebook, first panel. Words of one sentence appear as weighted chips: “the” and “a” shrink to almost nothing, rarer words stay large. Then every sentence vector loses a small shared arrow, the common direction.

```python
import re, numpy as np
def tokens(s):
    return [w for w in re.findall(r"[a-z]+", s.lower()) if w in glove]

def sif_vector(s, a=1e-3):                   # frequent words count less
    return np.mean([a / (a + p[w]) * glove[w] for w in tokens(s)], 0)

V = np.stack([sif_vector(s) for s in sentences])
u = np.linalg.svd(V, full_matrices=False)[2][0]  # the common direction
V = V - np.outer(V @ u, u)                       # remove it everywhere
```

Two quick experiments: one about weighting, and one about what averaging can't see. [beat]

The first panel is SIF in a few lines. Each word is weighted by a over a plus its probability, so frequent words like "the" barely count. Then we find the single direction that all the sentence vectors share, and subtract it. On the STS-B benchmark, the notebook compares this with a plain average, and SIF usually wins comfortably, for almost no extra work.

[VISUAL] The Notebook, second panel. The two sentences about the dog and the man return, plus a negated version; under each pair, the Dial swings to its cosine.

```python
avg = lambda s: np.mean([glove[w] for w in tokens(s)], axis=0)
sif = lambda s: sif_vector(s) - (sif_vector(s) @ u) * u
cos = lambda x, y: x @ y / (np.linalg.norm(x) * np.linalg.norm(y))

a = "The dog bit the man."
for b in ["The man bit the dog.", "The dog did not bite the man."]:
    print(round(cos(avg(a), avg(b)), 3), round(cos(sif(a), sif(b)), 3))
```

The second panel brings back our two sentences about the dog and the man, plus a negated version. Before running it, predict: what cosine will plain averaging give the first pair? [pause]

Exactly one. Same words, same average, identical vectors, and SIF gives exactly the same answer. The negated sentence will look very close too, because "not" is just one more word in the average. Both methods are bags of words.

That's the honest summary of this episode in a few numbers: strong on topic, blind to structure. Keep this little test around. We'll run it again on trained sentence encoders, and you may be surprised how often they struggle too.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Averaging word vectors is a strong baseline, especially with SIF weighting. doc2vec learns one vector per document. And trained encoders, Skip-Thought, InferSent and the Universal Sentence Encoder, learned sentence vectors directly, with InferSent showing the power of supervised sentence pairs.

Next: a turning point. What if the vector for a word depended on the sentence around it? Context changes everything. Next up: ELMo.

[VISUAL] End screen.

**Sources**

- Arora, S., Liang, Y. & Ma, T. (2017). A Simple but Tough-to-Beat Baseline for Sentence Embeddings. *ICLR*. [OpenReview](https://openreview.net/forum?id=SyK00v5xx)
- Le, Q. & Mikolov, T. (2014). Distributed Representations of Sentences and Documents. *ICML*. [arXiv:1405.4053](https://arxiv.org/abs/1405.4053)
- Lau, J. H. & Baldwin, T. (2016). An Empirical Evaluation of doc2vec with Practical Insights into Document Embedding Generation. *RepL4NLP*. [ACL Anthology W16-1609](https://aclanthology.org/W16-1609/)
- Kiros, R. et al. (2015). Skip-Thought Vectors. *NeurIPS*. [arXiv:1506.06726](https://arxiv.org/abs/1506.06726)
- Conneau, A., Kiela, D., Schwenk, H., Barrault, L. & Bordes, A. (2017). Supervised Learning of Universal Sentence Representations from Natural Language Inference Data (InferSent). *EMNLP*. [ACL Anthology D17-1070](https://aclanthology.org/D17-1070/)
- Bowman, S., Angeli, G., Potts, C. & Manning, C. (2015). A large annotated corpus for learning natural language inference (SNLI). *EMNLP*. [ACL Anthology D15-1075](https://aclanthology.org/D15-1075/)
- Cer, D. et al. (2018). Universal Sentence Encoder. [arXiv:1803.11175](https://arxiv.org/abs/1803.11175)
- Conneau, A. & Kiela, D. (2018). SentEval: An Evaluation Toolkit for Universal Sentence Representations. *LREC*. [ACL Anthology L18-1269](https://aclanthology.org/L18-1269/)

**Practice:** compare plain averaging, SIF and a pre-trained Universal Sentence Encoder on STS-B; then build 20 word-order and negation pairs and check which method separates them.

**Short:** "'The dog bit the man' and 'the man bit the dog': same vector?"

---

#### Episode 17 · Context Changes Everything: ELMo

`Target 7–8 min · Module 4`

**By the end, viewers can:** explain what makes an embedding contextual, describe ELMo's bidirectional language model and layer mixing, and say what lower and higher layers capture.

**Script**

[VISUAL] Two sentences: “She sat on the river bank.” and “She deposited cash at the bank.” The word “bank” glows in each, and two separate dots appear on the Meaning Map: one near “river”, one near “money”.

In episode fourteen, "bank" was stuck between two meanings. Now watch. In these two sentences, "bank" gets two different vectors, computed on the fly from the words around it. [beat] That's a contextual embedding.

[VISUAL] Title sting: “Episode 17”.

Today: the shift from static embeddings to contextual ones, through the model that made it famous in two thousand eighteen. ELMo.

[VISUAL] Left: a lookup table, one row per word. Right: a box labeled “f(sentence, position)” that takes a whole sentence and outputs one vector per word.

Every embedding so far was a lookup table: one row per word, the same no matter the context. A contextual embedding is a *function* instead. It takes the whole sentence and returns a vector for each word in it. Same word, different sentence, different vector. [beat]

A year earlier, a model called CoVe had shown the idea could work, using vectors from a machine-translation encoder. ELMo turned it into a general recipe.

[VISUAL] A sentence enters from the left. Each word's characters pass through a small character network, producing the first layer. Above it, two stacked layers of left-to-right arrows and two of right-to-left arrows.

ELMo, from Matthew Peters and colleagues at the Allen Institute for AI, stands for Embeddings from Language Models. Its core is a language model trained on a large collection of text, but in *both* directions. [beat]

One LSTM reads the sentence left to right, predicting each next word. Another reads right to left, predicting each previous word. Each has two layers. And at the bottom, instead of a word lookup table, ELMo builds each token's first representation from its characters, so there are no unknown words.

[VISUAL] At the position of “bank”, three vectors stack up: “layer 0 · characters”, “layer 1”, “layer 2”. Three weights and a scale factor blend them into a single vector.

So for every word in a sentence, ELMo gives you not one vector, but a stack. The character-based one, plus one from each LSTM layer, each combining the forward and the backward reading. [beat]

Which one should you use? ELMo's answer: let the task decide. Each downstream task learns its own weighted mix of the layers, plus an overall scale.

[VISUAL] Layer 1 gets a tag “syntax · parts of speech”. Layer 2 gets a tag “meaning · word sense”. Small bars show different tasks putting their weight on different layers.

The authors probed what each layer captures. The lower LSTM layer was better for syntax, like parts of speech. The top layer was better for meaning, like telling which sense of a word is being used. [pause]

[VISUAL] A row of six task icons lights up one after another: “questions”, “entailment”, “roles”, “coreference”, “names”, “sentiment”.

Adding ELMo vectors to existing models improved results across a wide range of tasks at once: answering questions, textual entailment, labeling semantic roles, resolving coreference, finding names, and sentiment. It made a convincing case that you should pre-train a language model first, then reuse its internal representations. [beat]

Around the same time, ULMFiT, from Jeremy Howard and Sebastian Ruder, showed a related idea: fine-tune the whole pre-trained language model on your task.

[VISUAL] Two stages joined by an arrow: “pre-train on lots of raw text” → “reuse for many tasks”.

That two-stage pattern, pre-train on lots of raw text and then reuse it for specific tasks, is the foundation of everything that followed: BERT, GPT, and modern embedding models.

[VISUAL] “On-screen: Contextual ≠ a good sentence vector.”

A common mistake: assuming that because ELMo gives great word vectors in context, averaging them gives a great sentence vector. Not necessarily. These models were trained to predict words, not to compare sentences. We'll meet this problem again with BERT, and see how it was solved. [pause]

[VISUAL] The Notebook, first panel. Beside the helper function, the sentence “She sat on the river bank.” is split into tokens; an arrow picks out the row for “bank” from a tall stack of token vectors.

```python
import torch
from transformers import AutoTokenizer, AutoModel
tok = AutoTokenizer.from_pretrained("bert-base-uncased")
bert = AutoModel.from_pretrained("bert-base-uncased")
def word_vector(sentence, word="bank"):
    enc = tok(sentence, return_tensors="pt")
    with torch.no_grad():
        hidden = bert(**enc).last_hidden_state[0]   # one row per token
    word_id = tok.convert_tokens_to_ids(word)
    return hidden[enc.input_ids[0].tolist().index(word_id)]
```

Let's watch one word get two meanings. ELMo itself is rarely used today, so we'll borrow a newer contextual encoder, BERT, which we'll meet properly in episode nineteen. For this experiment it plays the same role: it reads the whole sentence, and gives every word a vector that depends on its neighbors. [beat]

The first panel loads BERT and defines one helper function. It takes a sentence, runs it through the model, and returns the vector at the position of the word "bank". Notice the line with "no_grad": we're not training anything, only reading the model's output. And notice that we find the word by its token ID. That works here because "bank" is a single token. A longer word might be split into several pieces, and then you'd average the pieces.

[VISUAL] The Notebook, second panel. Twenty sentence cards, shuffled, each with “bank” highlighted. As k-means runs, the cards drift into two piles; on the Meaning Map, their dots split into a group near “river” and a group near “money”.

```python
import numpy as np
from sklearn.cluster import KMeans
vecs = np.stack([word_vector(s).numpy() for s in bank_sentences])
km = KMeans(n_clusters=2, n_init=10, random_state=0)
labels = km.fit_predict(vecs)
for s, label in zip(bank_sentences, labels):
    print(label, s)

print("river", glove.similarity("bank", "river"))
print("money", glove.similarity("bank", "money"))
```

The second panel feeds in twenty sentences. Ten use the river sense, like "the boat drifted toward the bank", and ten use the money sense, like "she opened an account at the bank". The sentences are shuffled, and the model never sees our labels. We get twenty vectors for the same word, and ask k-means to split them into two groups. [beat]

Prediction: will the two clusters match the two meanings? [pause]

With sentences this clear, they usually match perfectly, or nearly. One spelling, two neighborhoods, found without any labels. That's exactly what a single static vector can't do.

The last two lines are there for contrast: the one GloVe vector for "bank", compared with "river" and with "money". Expect it to lean toward money, since that sense dominates news text, with the river sense pulled in only weakly. One point on the map, forced to compromise.

Two experiments to try next. First, write a few ambiguous sentences, like "they sat by the bank all afternoon", and see which cluster each one joins. Second, take the vectors from a middle layer instead of the last one; the notebook has a switch for that. Middle layers often separate word senses differently from the top layer, which echoes the layer findings from this episode, and hints at what's coming in episode nineteen.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Contextual embeddings compute a vector for every occurrence of a word, from its sentence. ELMo did it with forward and backward LSTM language models and character inputs, and let each task mix its layers. Lower layers lean toward syntax, higher layers toward meaning.

But LSTMs read text one word at a time, which is slow and makes long-distance connections hard. Next episode: the architecture that replaced them. The Transformer, in one picture.

[VISUAL] End screen.

**Sources**

- Peters, M. et al. (2018). Deep Contextualized Word Representations (ELMo). *NAACL*. [ACL Anthology N18-1202](https://aclanthology.org/N18-1202/)
- McCann, B., Bradbury, J., Xiong, C. & Socher, R. (2017). Learned in Translation: Contextualized Word Vectors (CoVe). *NeurIPS*. [arXiv:1708.00107](https://arxiv.org/abs/1708.00107)
- Howard, J. & Ruder, S. (2018). Universal Language Model Fine-tuning for Text Classification (ULMFiT). *ACL*. [ACL Anthology P18-1031](https://aclanthology.org/P18-1031/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 14 "RNNs and LSTMs". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Pilehvar & Camacho-Collados (2020), chapter on contextualized embeddings. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)

**Practice:** with any contextual encoder (for example `bert-base-uncased`, introduced in Episode 19), extract the vector of "bank" in 20 sentences, cluster them, and compare with the single static GloVe vector for "bank".

**Short:** "Same word, two meanings, two vectors."

---

#### Episode 18 · Transformers in One Picture: How Tokens Become Contextual Vectors

`Target 7–8 min · Module 4`

**By the end, viewers can:** explain token and position embeddings, self-attention with queries, keys and values, multi-head attention, residual layers, and the difference between encoders and decoders.

**Script**

[VISUAL] The sentence “The cup didn't fit in the box because it was too big.” The word “it” sends glowing lines to every other word; the brightest line goes to “cup”. Then “big” changes to “small”, and the brightest line swings to “box”.

In this sentence, what does "it" refer to? The cup. [beat] Change one word, "big" to "small", and now "it" means the box. To build a good vector for "it", a model has to look at the whole sentence and decide what matters. That's attention.

[VISUAL] Title sting: “Episode 18”.

Last time, ELMo built contextual vectors with LSTMs that read one word at a time. Today: the Transformer, the architecture behind BERT, GPT and nearly every modern embedding model. We'll focus on one question. How does it turn tokens into contextual vectors?

[VISUAL] The sentence splits into subword tokens; each token pulls a vector from the embedding table of Episode 10. A thin wave pattern, representing position, adds onto each vector.

Step one is familiar. Split the text into subword tokens, and look up a vector for each token in an embedding table. [beat]

But a table lookup knows nothing about order. "Dog bites man" and "man bites dog" would get the same set of vectors. So the Transformer adds position information to each token's vector. The original design used patterns of sine waves; many later models learn their position signals, or encode the relative distance between tokens.

[VISUAL] From the vector of “it”, three arrows sprout: a query in amber, a key in teal, a value in lavender. Every other token sprouts the same three. The query of “it” is compared with every key; the scores pass through a softmax into weights; the values blend by those weights into a new vector for “it”.

Step two is the heart of it: self-attention. Each token's vector is projected into three new vectors. A *query*: what am I looking for? A *key*: what do I contain? And a *value*: what will I contribute if someone pays attention to me? [beat]

To update the token "it", take its query and compute a dot product with every token's key. Those scores say how relevant each token is. A softmax turns them into weights that add up to one. Then "it" becomes a weighted mix of all the values.

[VISUAL] The formula builds with a label under each part: “softmax(Q Kᵀ / √d) V” — “match”, “keep the numbers in range”, “turn into weights”, “mix the values”.

Here's the whole thing in one line. Dot products of queries with keys. Divide by the square root of the vector size, so the numbers don't grow too large. A softmax. And a weighted sum of the values. [beat]

Notice the familiar tool: the dot product, as a measure of match. The same idea we've used since episode two, now deciding what each word should pay attention to. [pause]

[VISUAL] Several attention “heads” run side by side, each with its own color of lines: one links “it” to nouns, another links each word to its neighbors.

And this is done several times in parallel, with different projections. Each copy is called a head. One head might link pronouns to the nouns they refer to; another might focus on neighboring words. Their outputs are combined.

[VISUAL] A block assembles: attention → add the result back → a small feed-forward network → add the result back. The block copies itself upward twelve times; the vector for “it” changes color a little at each level.

After attention, each token's vector passes through a small feed-forward network on its own. Both steps add their result back onto the vector they started from. That's called a residual connection, and it keeps information flowing through many layers. [beat]

That's one layer. Stack twelve, or twenty-four, or many more. At every layer, every token can look at every other token. By the top, each token's vector reflects its whole context. Those top-layer vectors are the contextual embeddings.

[VISUAL] Two attention grids. Encoder: every cell is lit (all tokens see all tokens). Decoder: only the lower triangle is lit (each token sees only earlier tokens).

There's one important variation. In an *encoder*, like BERT, every token can attend to every other token, to its left and its right. In a *decoder*, like GPT, each token can only attend to the tokens before it, because it's trained to predict the next word. [beat] That difference will matter in module seven, when people turn decoder models into embedding models.

Why did Transformers replace LSTMs? All tokens are processed at the same time, which suits modern hardware. And any two words can connect in a single step, however far apart they are.

[VISUAL] An attention heat map with a caption chip: “On-screen: Attention weights ≠ explanation.”

A common mistake is to read attention weights as *the explanation* of a model's decision. They show where information was mixed, in one layer and one head. Researchers have debated how far attention can explain a model, and the cautious conclusion is: treat attention maps as hints, not proofs. [pause]

[VISUAL] The Notebook, first panel. Six token chips sit in a row; as the code runs, each chip sprouts three small arrows labeled q, k and v, and a six-by-six Grid of weights fills in, row by row.

```python
import numpy as np
rng = np.random.default_rng(0)
X = rng.normal(size=(6, 16))             # 6 tokens, 16 numbers each
Wq, Wk, Wv = (rng.normal(size=(16, 8)) / 4 for _ in range(3))
Q, K, V = X @ Wq, X @ Wk, X @ Wv
scores = Q @ K.T / np.sqrt(8)            # every token vs every token
weights = np.exp(scores)
weights /= weights.sum(axis=1, keepdims=True)   # softmax per row
out = weights @ V                        # mixes of the values
print(np.round(weights, 2))
```

Self-attention looks intimidating on paper. In code, it's about ten lines of numpy. [beat]

We take six tokens, and give each one a random vector of sixteen numbers. In a real model these come from the embedding table plus positions, but random numbers are enough to see the mechanics. Three small random matrices turn every token into a query, a key and a value.

Then the heart of it. Every query is compared with every key using dot products, scaled by the square root of the key size. A softmax turns each row into weights that add up to one. And each output is a weighted mix of the values. That's the Grid you've seen all episode, as a six-by-six table of numbers.

Print the weights, and you'll see each row spreading its attention across the six tokens. With random matrices, the pattern means nothing yet. Training is what teaches "it" to look at "cup".

[VISUAL] The Notebook, second panel. A triangular mask slides over the Grid; every cell above the diagonal drops to zero and goes dark.

```python
mask = np.triu(np.ones((6, 6), dtype=bool), k=1)   # future positions
causal = np.exp(np.where(mask, -np.inf, scores))
causal /= causal.sum(axis=1, keepdims=True)
print(np.round(causal, 2))               # zeros above the diagonal
```

The second panel adds the causal mask. Before running it, predict which part of the table turns to zero. [pause]

Everything above the diagonal. The first token can only attend to itself, the second to the first two, and so on. That one line is the difference between an encoder, which reads in both directions, and a decoder, which only looks back. Hold on to it: in episode twenty-seven, this mask becomes the central problem when we turn decoders into embedding models.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Transformers start from subword token embeddings plus position information. Self-attention lets each token rebuild its vector as a weighted mix of all tokens, using query–key dot products. Stacking layers produces contextual vectors. Encoders look both ways; decoders look only back.

Next episode: inside BERT, the encoder that defined the field. Which layer's vectors should you use? What's that special CLS token? And what do these vectors actually know?

[VISUAL] End screen.

**Sources**

- Vaswani, A. et al. (2017). Attention Is All You Need. *NeurIPS*. [arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 7 "Transformers and Pretraining". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Ch. 11 "Attention Mechanisms and Transformers". [d2l.ai Ch. 11](https://d2l.ai/chapter_attention-mechanisms-and-transformers/index.html)
- Jain, S. & Wallace, B. (2019). Attention is not Explanation. *NAACL*. [ACL Anthology N19-1357](https://aclanthology.org/N19-1357/)
- Wiegreffe, S. & Pinter, Y. (2019). Attention is not not Explanation. *EMNLP*. [ACL Anthology D19-1002](https://aclanthology.org/D19-1002/)

**Practice:** implement one self-attention head in numpy for a 6-token sentence with random projections, print the weight matrix, then apply a causal mask and compare.

**Short:** "How an AI figures out what 'it' refers to."

---

#### Episode 19 · Inside BERT: Layers, Pooling and Probing

`Target 7–8 min · Module 4`

**By the end, viewers can:** describe BERT's pre-training, choose layers and pooling to extract vectors, explain what probing studies found, and say why raw BERT vectors are poor for sentence similarity.

**Script**

[VISUAL] A sentence with one hidden token: “The chef tasted the [MASK] and added more salt.” Guesses float above the blank with probability bars: “soup”, “sauce”, “dish”.

Hide one word and ask a model to guess it from both sides. "The chef tasted the... blank... and added more salt." [beat] Soup? Sauce? To answer, the model has to understand the whole sentence. Train on billions of puzzles like this, and you get BERT.

[VISUAL] Title sting: “Episode 19”.

Last time, the Transformer. Today, BERT: the encoder that shaped NLP from two thousand eighteen on. How it was trained, what its embeddings look like, which ones to use, and what researchers found when they looked inside.

[VISUAL] About fifteen percent of the tokens in a sentence flip: most become “[MASK]”, a few become a random token, a few stay as they are. The model predicts the originals. Below, a second panel: two segments joined by “[SEP]” with a verdict “is next / not next”.

BERT, from Jacob Devlin and colleagues at Google, stands for Bidirectional Encoder Representations from Transformers. It was pre-trained with two tasks. [beat]

The main one is masked language modeling. Pick about fifteen percent of the tokens. Most are replaced with a special mask token, some with a random token, and some are left unchanged. The model must recover the originals, using context from both sides at once.

The second task was next-sentence prediction: given two segments of text, decide whether the second really followed the first. Later work, like RoBERTa, found this second task wasn't needed.

[VISUAL] Two stacks side by side: “BERT-base · 12 layers · 768 numbers · 110M parameters” and “BERT-large · 24 layers · 1,024 numbers · 340M parameters”. A chip: “about 30,000 WordPiece tokens”.

BERT came in two sizes. Base, with twelve layers and vectors of seven hundred and sixty-eight numbers. And large, with twenty-four layers and vectors of one thousand and twenty-four. Its vocabulary held about thirty thousand WordPiece tokens. [pause]

[VISUAL] Input: “[CLS] the chef tasted the soup [SEP]”. Above every token, a column of 13 vectors appears: the input layer plus 12 Transformer layers. The top vector above “[CLS]” is highlighted.

For each input, BERT gives you a vector for every token, at every layer: the input embedding layer plus twelve Transformer layers in the base model. [beat]

At the front of every input sits a special token called CLS, short for classification. In pre-training, its top vector was used for next-sentence prediction. When BERT is fine-tuned for a classification task, that vector is the standard input to the classifier. So it's tempting to treat it as "the sentence embedding".

[VISUAL] Three pooling options animate one after another: “take the CLS vector”, “average all token vectors”, “take the maximum per dimension”. A layer selector clicks through “last”, “second-to-last”, “last four combined”.

To get one vector for a word or a sentence, you make two choices. Which layer? And how to pool the tokens: take the CLS vector, average all the token vectors, or take a maximum. For a word split into several pieces, you usually average its pieces. [beat]

For word-level features, the original paper found that combining the last four layers worked best on a named-entity task, almost as well as fine-tuning the whole model.

[VISUAL] A frozen BERT. A tiny linear classifier, the probe, clips onto one layer at a time and tries to predict parts of speech, syntax and coreference. A heat map shows lower layers best for parts of speech, middle layers for syntax, higher layers for relations between phrases.

What do these vectors know? Researchers answer with *probes*: small, simple classifiers trained on frozen vectors to predict some property. If a simple probe succeeds, the information is easy to read out of the vectors. [beat]

Ian Tenney and colleagues found that BERT's layers roughly follow the classic NLP pipeline: parts of speech in lower layers, syntax in the middle, and higher-level relations, like which phrases refer to the same thing, further up. The information overlaps a lot, but the trend is clear.

[VISUAL] A dependency tree drawn over a sentence. After a linear transformation, the distances between the word vectors line up with the distances in the tree.

John Hewitt and Christopher Manning found a structural probe: a linear transformation under which distances between word vectors approximate distances in the sentence's syntax tree. [beat] Anna Rogers, Olga Kovaleva and Anna Rumshisky gathered hundreds of findings like these in a survey with a memorable title: "A Primer in BERTology". [pause]

[VISUAL] Two sentence pairs: a paraphrase pair and an unrelated pair. Raw BERT gives both pairs high cosine scores, nearly the same. Citation chip: “Reimers & Gurevych, 2019”.

Now the surprise that matters most for this series. Take raw BERT vectors, either the CLS vector or the average of all tokens, and compare sentences with cosine similarity. The results are poor. In the Sentence-BERT paper, both did worse on standard similarity benchmarks than simply averaging GloVe vectors. [beat]

BERT knows a lot about language. But its vector space isn't organized for comparing sentences with cosine. Next episode, we'll see why. The geometry of contextual space is strange.

[VISUAL] “On-screen: Raw CLS ≠ a sentence embedding.”

So here's the common mistake: using the CLS vector of a pre-trained BERT, as it is, as a sentence embedding for search or similarity. Without further training, it's one of the weakest options. It becomes useful after the model is trained for the task you care about.

[VISUAL] The Notebook, first panel. A padded batch of three sentences appears as rows of token cells, with padding cells grayed out. The CLS cell of each row glows for one option; for the other, all non-gray cells pulse together and merge into one vector.

```python
def embed(sentences, pooling):
    enc = tok(sentences, padding=True, truncation=True,
              return_tensors="pt")
    with torch.no_grad():
        h = bert(**enc).last_hidden_state
    if pooling == "cls":
        return h[:, 0]                          # the first token
    mask = enc.attention_mask.unsqueeze(-1)     # 1 = real token
    return (h * mask).sum(1) / mask.sum(1)      # mean of real tokens
```

Let's put raw BERT to the test it famously struggles with: sentence similarity. [beat]

The first panel turns a batch of sentences into one vector each, in two ways. The "cls" option takes the vector of the special first token. The "mean" option averages all the token vectors, using the attention mask so that padding doesn't count. That mask line is easy to forget, and forgetting it quietly hurts your results.

[VISUAL] The Notebook, second panel. Two bars, “CLS” and “mean”, rise on a Spearman scale from 0 to 1; a dashed reference line marks “averaged GloVe”.

```python
from datasets import load_dataset
from scipy.stats import spearmanr
import torch.nn.functional as F

sts = load_dataset("sentence-transformers/stsb", split="test")[:]
for pooling in ("cls", "mean"):
    a = embed(sts["sentence1"], pooling)
    b = embed(sts["sentence2"], pooling)
    cos = F.cosine_similarity(a, b)
    print(pooling, round(spearmanr(cos, sts["score"])[0], 3))
```

The second panel runs both options on the STS-B test set: about fourteen hundred sentence pairs with human similarity scores. For each pair we compute the cosine, and then the Spearman correlation with the human scores.

Here's the prediction. Which will score higher, the CLS token or the mean? And how will either compare with simply averaging GloVe vectors? [pause]

Mean pooling usually beats CLS by a clear margin. And in the Sentence-BERT paper, both did worse than plain averaged GloVe vectors. A model that understands sentences well enough to fill in blanks doesn't automatically produce vectors that compare well with cosine.

The notebook also runs the probing experiment: a simple classifier that reads part-of-speech tags off different layers. Try it, and see which layers know the most about grammar.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. BERT was pre-trained with masked language modeling on huge amounts of text. It produces a contextual vector for every token at every layer. Probes show its layers capture a rough pipeline of linguistic information. But raw BERT vectors are poor for sentence similarity.

Next: why? We'll look at the shape of contextual embedding space: a property called anisotropy, and how to fix it.

[VISUAL] End screen.

**Sources**

- Devlin, J., Chang, M.-W., Lee, K. & Toutanova, K. (2019). BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. *NAACL*. [ACL Anthology N19-1423](https://aclanthology.org/N19-1423/)
- Liu, Y. et al. (2019). RoBERTa: A Robustly Optimized BERT Pretraining Approach. [arXiv:1907.11692](https://arxiv.org/abs/1907.11692)
- Tenney, I., Das, D. & Pavlick, E. (2019). BERT Rediscovers the Classical NLP Pipeline. *ACL*. [ACL Anthology P19-1452](https://aclanthology.org/P19-1452/)
- Hewitt, J. & Manning, C. (2019). A Structural Probe for Finding Syntax in Word Representations. *NAACL*. [ACL Anthology N19-1419](https://aclanthology.org/N19-1419/)
- Rogers, A., Kovaleva, O. & Rumshisky, A. (2020). A Primer in BERTology: What We Know About How BERT Works. *TACL* 8. [ACL Anthology 2020.tacl-1.54](https://aclanthology.org/2020.tacl-1.54/)
- Reimers, N. & Gurevych, I. (2019). Sentence-BERT (comparison with raw BERT and GloVe averages). *EMNLP*. [ACL Anthology D19-1410](https://aclanthology.org/D19-1410/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 9 "Masked Language Models". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.8 "BERT". [d2l.ai 15.8](https://d2l.ai/chapter_natural-language-processing-pretraining/bert.html)

**Practice:** with `bert-base-uncased`, train a logistic-regression probe for part-of-speech tags on layers 1, 6 and 12; then compare raw BERT (CLS and mean pooling) with averaged GloVe on the STS-B benchmark.

**Short:** "Why BERT's famous CLS vector is bad at comparing sentences."

---

#### Episode 20 · The Shape of Contextual Space: Anisotropy and Whitening

`Target 7–8 min · Module 4`

**By the end, viewers can:** define anisotropy, explain why it breaks cosine similarity, name its suspected causes, and describe all-but-the-top, BERT-flow and whitening.

**Script**

[VISUAL] Random sentence pairs, like “I love pizza.” and “The stock market fell.”, each shown with a surprisingly high cosine score. Then the whole cloud of sentence vectors appears, squeezed into one narrow cone.

Take two completely unrelated sentences, run them through a pre-trained BERT, and compare their vectors. The cosine similarity is often surprisingly high. [beat] Almost every vector points in roughly the same direction. Why?

[VISUAL] Title sting: “Episode 20”.

Last time, we learned that raw BERT vectors are poor for sentence similarity. Today we find out why: the geometry of contextual embedding space is lopsided. It's called anisotropy. And we'll look at the fixes that came before a better kind of training took over.

[VISUAL] Two spheres. Left, labeled “isotropic”: points spread evenly over the surface. Right, labeled “anisotropic”: points crowded into a small cap.

"Isotropic" means the same in every direction. An isotropic set of vectors is spread evenly around the space. "Anisotropic" means the opposite: the vectors crowd into a narrow cone. [beat]

In two thousand nineteen, Kawin Ethayarajh measured this in contextual models: ELMo, BERT and GPT-2. Representations of randomly chosen words were, on average, far more similar to each other than they should be, and the effect grew stronger in the upper layers. He also found that upper layers are more context-specific: the same word's vectors vary more from sentence to sentence as you go up.

[VISUAL] Inside the cone, the angle between any two points is tiny, and the Dial stays pinned near the top for every pair.

Why is that a problem? Cosine similarity measures angles. If all vectors are crammed into a narrow cone, all angles are small, and all cosines are high. The differences that carry meaning become tiny compared with the direction everything shares. [pause]

[VISUAL] A token-frequency bar chart. Rare tokens drift together in one shared direction, away from the frequent ones. Citation chip: “Gao et al., 2019”.

Several causes have been proposed. One is word frequency. When a model is trained with a softmax over the vocabulary, how a token's vector gets pushed depends strongly on how frequent it is, and rare tokens drift in a shared direction. Jun Gao and colleagues called this "representation degeneration". [beat]

Even static word vectors show a version of this. Jiaqi Mu and Pramod Viswanath found that a few dominant directions are shared by all words and mostly encode frequency. Their fix was refreshingly simple: subtract the mean vector, then remove the top few principal directions. They called it "all-but-the-top".

[VISUAL] The cone of vectors passes through a smooth, invertible transformation and comes out as an evenly spread round ball. Label: “BERT-flow, 2020”.

For BERT, two post-processing fixes stood out. In two thousand twenty, Bohan Li and colleagues proposed BERT-flow. It learns an invertible transformation, called a normalizing flow, that maps BERT's sentence vectors onto a nicely spread-out Gaussian distribution, without any labeled data. [beat]

Then in two thousand twenty-one, Jianlin Su and colleagues showed that a much simpler method works as well or better: whitening.

[VISUAL] Whitening in three steps on a tilted, off-center 2D ellipse: step 1, it slides to the origin; step 2, it rotates to line up with the axes; step 3, it is stretched into a circle. A fourth step drops the weakest axes.

Whitening is a classic statistics trick. Subtract the mean of all the sentence vectors. Rotate to their main directions of variation. Then rescale every direction to have the same spread. The stretched, off-center cloud becomes a round ball centered at zero. [beat] As a bonus, you can keep only the strongest directions, which also makes the vectors shorter.

After whitening, cosine similarities between raw BERT sentence vectors became much more meaningful on similarity benchmarks. [pause]

[VISUAL] Two roads toward “good sentence embeddings”: the first labeled “fix the geometry afterwards”, the second labeled “train the geometry directly”. The second road lights up.

These fixes helped, and they're still useful tricks. But they treat the symptom. The space was never trained for comparing sentences. The real leap came from training the space directly for similarity. And as we'll see in episode twenty-two, the best training objective fixes anisotropy as a side effect: it explicitly spreads the vectors apart. [beat]

The problem hasn't gone away, by the way. Recent surveys note that large decoder language models show the same anisotropy in their native vector spaces.

[VISUAL] Two models' similarity scales side by side: in one, “0.8” means nearly identical; in the other, “0.8” means unrelated. “On-screen: Compare rankings, not raw cosines.”

A common mistake is to judge an embedding model by its absolute cosine values. A cosine of zero point eight might mean "nearly identical" in one model, and "unrelated" in another. What matters is the ranking: does the similar pair score higher than the unrelated one? If you need thresholds, calibrate them separately for each model. [pause]

[VISUAL] The Notebook, first panel. A thousand pairs of arrows flash on a sphere, almost all bunched into a narrow cone; a gauge labeled “average cosine” climbs well above zero.

```python
import numpy as np

X = embed(random_sentences, "mean").numpy()   # 2,000 sentences
Xn = X / np.linalg.norm(X, axis=1, keepdims=True)
i, j = np.random.default_rng(0).integers(0, len(X), size=(2, 1000))
print("average cosine:", np.mean(np.sum(Xn[i] * Xn[j], axis=1)))
```

Let's measure the cone, and then flatten it. [beat]

The first panel takes two thousand random sentences, embeds them with the raw, mean-pooled BERT from episode nineteen, and computes the cosine for a thousand random pairs. These sentences have nothing to do with each other.

So what *should* the average cosine be? For truly unrelated directions in seven hundred and sixty-eight dimensions, close to zero. Now guess what BERT gives. [pause]

Something far higher. Unrelated sentences look substantially similar, because almost every vector points into the same narrow cone. That's anisotropy, measured in four lines.

[VISUAL] The Notebook, second panel. The cone shifts to the center of the sphere, then stretches into a round cloud; the gauge falls back toward zero.

```python
mu = X.mean(axis=0)
U, S, _ = np.linalg.svd(np.cov((X - mu).T))
Xw = (X - mu) @ (U / np.sqrt(S))[:, :256]     # whiten, keep 256 dims
Xw /= np.linalg.norm(Xw, axis=1, keepdims=True)
print("after whitening:", np.mean(np.sum(Xw[i] * Xw[j], axis=1)))
```

The second panel applies whitening. Subtract the mean, which removes the shared direction everything points along. Then compute the covariance, rotate onto its principal axes, and rescale each axis so it has the same spread. Keep the first two hundred and fifty-six axes, normalize, and measure again.

The average cosine for random pairs should now sit near zero. The space has been spread out, and in the notebook you'll see the STS-B correlation improve too, often clearly.

Two cautions. Whitening is fit on a sample of your data, so if the sample is small or unrepresentative, the fix can hurt. And it treats the symptom. As we'll see in episode twenty-two, contrastive training spreads the vectors apart by design. Try both, and compare.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Contextual embeddings are anisotropic: they crowd into a narrow cone, so cosines are high for everything. Frequency effects are one key cause. Post-processing, like all-but-the-top, BERT-flow and whitening, spreads the vectors out and improves similarity. But the lasting solution was to train the space for similarity directly.

Next module: how we learned to train sentence embeddings. First stop, Sentence-BERT.

[VISUAL] End screen.

**Sources**

- Ethayarajh, K. (2019). How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings. *EMNLP*. [ACL Anthology D19-1006](https://aclanthology.org/D19-1006/)
- Gao, J. et al. (2019). Representation Degeneration Problem in Training Natural Language Generation Models. *ICLR*. [arXiv:1907.12009](https://arxiv.org/abs/1907.12009)
- Mu, J. & Viswanath, P. (2018). All-but-the-Top: Simple and Effective Postprocessing for Word Representations. *ICLR*. [arXiv:1702.01417](https://arxiv.org/abs/1702.01417)
- Li, B. et al. (2020). On the Sentence Embeddings from Pre-trained Language Models (BERT-flow). *EMNLP*. [arXiv:2011.05864](https://arxiv.org/abs/2011.05864)
- Su, J., Cao, J., Liu, W. & Ou, Y. (2021). Whitening Sentence Representations for Better Semantics and Faster Retrieval. [arXiv:2103.15316](https://arxiv.org/abs/2103.15316)
- Nie et al. (2024–2025). When Text Embedding Meets Large Language Model: A Comprehensive Survey (anisotropy in LLM embedding spaces). [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)

**Practice:** measure the average cosine between 1,000 random sentence pairs for raw mean-pooled BERT; then apply mean-centering, all-but-the-top and whitening (with and without keeping 256 dimensions) and compare STS-B scores.

**Short:** "Why an AI might think every sentence is similar to every other sentence."

---

### Module 5 · Learning sentence embeddings

---

#### Episode 21 · Sentence-BERT: Siamese Networks for Similarity

`Target 7–8 min · Module 5`

**By the end, viewers can:** contrast cross-encoders and bi-encoders, explain Sentence-BERT's Siamese training with classification, regression and triplet objectives, and describe the retrieve-then-rerank pattern.

**Script**

[VISUAL] A pile of 10,000 sentence cards. Counter: “pairs to compare: about 50 million”; a clock spins to “≈ 65 hours”. Then a second clock: “≈ 5 seconds”.

Suppose you have ten thousand sentences, and you want the two that are most similar. Feed every possible pair into BERT together, and that's about fifty million comparisons: around sixty-five hours on a GPU of the time, according to the Sentence-BERT paper. [beat] With Sentence-BERT, it takes about five seconds.

[VISUAL] Title sting: “Episode 21”.

Over the last two episodes, we learned that raw BERT vectors are poor for comparing sentences. Today: the fix that turned BERT into a practical sentence embedder. Sentence-BERT, by Nils Reimers and Iryna Gurevych, in two thousand nineteen.

[VISUAL] Left: a cross-encoder — two sentences are joined into a single input to one BERT, which outputs one score. Right: a bi-encoder — each sentence goes through its own copy of BERT, producing two vectors compared with the Dial.

First, two ways to compare sentences with a Transformer. A *cross-encoder* feeds both sentences into the model together, so every word of one can attend to every word of the other. It's very accurate. But it produces a score, not a vector. To compare a new sentence against a million others, you have to run the model a million times. [beat]

A *bi-encoder* encodes each sentence separately into a vector. Comparing is then just cosine similarity. You can encode a million sentences once, store the vectors, and compare a new query against all of them in milliseconds. The cost is some accuracy: the two sentences never see each other inside the model.

[VISUAL] Two identical BERT towers linked by a chain icon (shared weights). Each output passes through mean pooling into vectors u and v. A small classifier takes “u, v, |u − v|” and predicts “entails / contradicts / neutral”.

Sentence-BERT is a bi-encoder trained the way InferSent was, back in episode sixteen. Two sentences pass through the same BERT. It's called a Siamese network, because the two copies share every weight. Each output is pooled into one vector; by default, the average of the token vectors. [beat]

For natural language inference data, the two vectors u and v, plus their element-wise difference, go into a small classifier that predicts entailment, contradiction or neutral.

[VISUAL] A second panel: the Dial between u and v, with a target marker at a human similarity score; the needle is nudged toward the target. A third panel: an anchor pulled toward a positive and pushed away from a negative.

For similarity data, the model directly adjusts the cosine between u and v to match human similarity scores. And there's a triplet version: pull an anchor sentence toward a positive example and push it away from a negative one. [beat]

After training, the classifier is thrown away. What's left is a BERT whose pooled outputs live in a space where cosine similarity actually means similarity in meaning. [pause]

[VISUAL] A bar chart with qualitative heights only, labeled “semantic similarity benchmarks”: “averaged GloVe”, “BERT CLS”, “BERT mean”, “InferSent”, “Universal Sentence Encoder”, and “SBERT”, the tallest.

The effect was dramatic. On standard semantic-similarity benchmarks, SBERT clearly beat raw BERT vectors, averaged GloVe, InferSent and the Universal Sentence Encoder. The authors also compared pooling strategies, and in their experiments, averaging the token vectors worked better than using the CLS token. [beat]

They released the sentence-transformers library, which made training and using sentence embedders easy. It grew into the standard toolkit, and many of the models we'll meet later in this series are distributed through it.

[VISUAL] An English “teacher” model and a multilingual “student” model. An English sentence and its German translation both flow into the student, which learns to land both on the teacher's vector for the English sentence.

A year later, the same authors extended this to many languages with a neat trick. A multilingual student model learns to reproduce the English teacher's vector, both for an English sentence and for its translations. Now a German sentence and its English translation land in the same place.

[VISUAL] A pipeline: millions of documents → bi-encoder → top 100 → cross-encoder → top 10. “On-screen: Bi-encoder for recall. Cross-encoder for precision.”

A common mistake is to think you must choose: bi-encoder or cross-encoder. In practice, you combine them. The bi-encoder quickly pulls the top hundred candidates out of millions, and the cross-encoder carefully re-ranks those hundred. We'll build exactly that pipeline in module six. [pause]

[VISUAL] The Notebook, first panel. Two copies of BERT with shared weights sit side by side, the Siamese setup; an NLI pair flows in, and the vectors u, v and |u − v| feed a small three-way classifier: “entailment · neutral · contradiction”.

```python
from datasets import load_dataset
from sentence_transformers import (SentenceTransformer,
                                   SentenceTransformerTrainer, losses)
model = SentenceTransformer("bert-base-uncased")   # + mean pooling
nli = load_dataset("sentence-transformers/all-nli", "pair-class",
                   split="train")
loss = losses.SoftmaxLoss(model, sentence_embedding_dimension=768,
                          num_labels=3)
SentenceTransformerTrainer(model=model, train_dataset=nli,
                           loss=loss).train()
```

Let's train a Sentence-BERT model ourselves. With the sentence-transformers library, the whole recipe fits on two small panels. [beat]

In the first panel we start from plain BERT. The library adds a mean-pooling layer on top automatically, so we already have a bi-encoder: one sentence in, one vector out. Then we load natural language inference data, sentence pairs labeled entailment, neutral or contradiction, and use the classification objective from this episode. Under the hood, the two sentence vectors and the absolute difference between them are joined and fed to a small classifier. The trainer handles the batching, the optimizer and the saving.

[VISUAL] The Notebook, second panel. STS-B pairs flow in with their human scores; then a column of a few thousand FAQ cards is encoded once into the Library, and a new question lights up its three best matches.

```python
stsb = load_dataset("sentence-transformers/stsb", split="train")
cos_loss = losses.CosineSimilarityLoss(model)    # cosine matches score
SentenceTransformerTrainer(model=model, train_dataset=stsb,
                           loss=cos_loss).train()

faq = model.encode(faq_questions)                # encoded once, stored
query = model.encode("How do I reset my password?")
print(model.similarity(query, faq).topk(3))
```

The second panel continues training on STS-B with the regression objective: the cosine between two sentence vectors should match the human similarity score. That's the original Sentence-BERT order: first NLI, then STS-B.

Then the payoff. We encode a few thousand FAQ questions once, store the vectors, and answer a new question with one similarity call. That's the bi-encoder advantage in practice: documents are encoded ahead of time, so each new query costs one encoding plus fast comparisons.

Before you run the evaluation in the notebook, predict the order of three models on the STS-B test set: raw mean-pooled BERT, the model after NLI only, and the model after NLI plus STS-B. [pause]

Raw BERT comes last, by a wide margin. NLI training alone gives a big jump. And adding STS-B on top usually gives the best score, because it's trained on the same kind of data as the test. That's also a warning: a model tuned on one benchmark can look better on that benchmark than it really is anywhere else.

On a free cloud GPU, the NLI step takes a while, so the notebook includes a smaller sample for a quick run. A model you can actually use, trained in an afternoon: that's what Sentence-BERT made possible.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Cross-encoders are accurate but slow; bi-encoders produce reusable vectors. Sentence-BERT fine-tuned BERT as a Siamese bi-encoder on sentence pairs, with mean pooling, and made cosine similarity meaningful.

But it relied on labeled sentence pairs. Next: contrastive learning, the training idea behind nearly every modern embedding model, and SimCSE, which works even without labels.

[VISUAL] End screen.

**Sources**

- Reimers, N. & Gurevych, I. (2019). Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks. *EMNLP*. [ACL Anthology D19-1410](https://aclanthology.org/D19-1410/)
- Reimers, N. & Gurevych, I. (2020). Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation. *EMNLP*. [arXiv:2004.09813](https://arxiv.org/abs/2004.09813)
- Humeau, S., Shuster, K., Lachaux, M.-A. & Weston, J. (2020). Poly-encoders: Architectures and Pre-training Strategies for Fast and Accurate Multi-sentence Scoring. *ICLR*. [arXiv:1905.01969](https://arxiv.org/abs/1905.01969)
- Cer, D. et al. (2017). SemEval-2017 Task 1: Semantic Textual Similarity (the STS benchmark). [ACL Anthology S17-2001](https://aclanthology.org/S17-2001/)
- Sentence Transformers documentation. [sbert.net](https://sbert.net)

**Practice:** fine-tune a small BERT with `sentence-transformers` on NLI (classification objective) and on STS-B (cosine objective); compare both with raw mean-pooled BERT on the STS-B test set.

**Short:** "From 65 hours to 5 seconds: the trick behind sentence search."

---

#### Episode 22 · Contrastive Learning, SimCSE and Hard Negatives

`Target 7–8 min · Module 5`

**By the end, viewers can:** explain the InfoNCE loss and temperature, in-batch negatives, alignment and uniformity, unsupervised and supervised SimCSE, and the role (and risk) of hard negatives.

**Script**

[VISUAL] A crowded room seen from above. One person, the anchor, must stand next to their friend, the positive, and away from strangers, the negatives. Arrows pull the friend in and push the strangers out. Then every person in the room does the same at once.

Picture a room full of people. Your job: stand close to your friend, and far from everyone else. [beat] Now do that for every person in the room at the same time, and you've described the training method behind almost every modern embedding model. It's called contrastive learning.

[VISUAL] Title sting: “Episode 22”.

Last time, Sentence-BERT learned from labeled sentence pairs. Today: the general principle of contrastive learning, the loss at its heart, why it fixes the anisotropy problem, and SimCSE, which trains surprisingly good sentence embeddings with no labels at all. Plus hard negatives: the detail that separates good embedders from great ones.

[VISUAL] An anchor vector “q”; one positive “p+”; several negatives “p−”. Their similarity scores become bars, pass through a softmax, and the positive's share of probability is highlighted.

Contrastive learning needs three ingredients. An anchor: say, a question. A positive: something that should be close to it, like its answer. And negatives: things that should be far away, like answers to other questions. [beat]

The most common loss is called InfoNCE, from the contrastive predictive coding paper by Aäron van den Oord and colleagues in two thousand eighteen. Compute the anchor's similarity with the positive and with every negative. Turn those similarities into probabilities with a softmax. The loss is low when the positive takes nearly all of the probability.

[VISUAL] The loss builds term by term: “L = −log [ exp(sim(q, p⁺)/τ) / Σ_j exp(sim(q, p_j)/τ) ]”. The symbol “τ” glows with the label “temperature”.

There's one more knob: the temperature. Dividing the similarities by a small temperature sharpens the softmax, so the model focuses harder on the negatives that are closest to winning. [beat]

And notice, this is a multiple-choice question again. Remember negative sampling in word2vec? "Contrast real against noise." InfoNCE is its grown-up version: pick the right partner out of a lineup. [pause]

[VISUAL] A batch of four question–answer pairs becomes a 4 × 4 similarity grid. The diagonal cells glow teal (positives); every off-diagonal cell glows soft red (negatives).

Where do the negatives come from? A cheap and powerful trick: in-batch negatives. Put many pairs in one training batch. For each question, its own answer is the positive, and every other answer in the batch is a negative. A batch of a thousand pairs gives each question nine hundred and ninety-nine negatives, for free. [beat] That's one reason larger batches often train better embedders.

[VISUAL] A sphere. “Alignment”: positive pairs sit close together, joined by short lines. “Uniformity”: all points spread evenly over the surface. The narrow cone from Episode 20 unfolds into an even spread.

Why does this work so well? Tongzhou Wang and Phillip Isola gave a beautiful answer. The contrastive loss rewards two properties at once. *Alignment*: positive pairs should be close. And *uniformity*: all the vectors together should spread evenly over the sphere. [beat]

Uniformity is exactly the cure for the anisotropy from episode twenty. Pushing every negative away spreads the cloud out of its narrow cone. So contrastive training doesn't just put similar things close together. It fixes the geometry.

[VISUAL] Unsupervised SimCSE: one sentence enters the encoder twice. Each pass has a different pattern of switched-off neurons (dropout), so two slightly different vectors come out; they form the positive pair. The other sentences in the batch are negatives.

Now, SimCSE, from Tianyu Gao, Xingcheng Yao and Danqi Chen, in two thousand twenty-one. Its unsupervised version asks: without labels, where do positive pairs come from? [beat]

The answer is almost cheeky. Feed the same sentence into the encoder twice. Because of dropout, a technique that randomly switches off small parts of the network during training, the two outputs come out slightly different. Treat those two as a positive pair, and the other sentences in the batch as negatives.

That's it. No data augmentation, no labels. And it beat far more complicated unsupervised methods on similarity benchmarks.

[VISUAL] Supervised SimCSE: a premise card in the middle; the sentence it entails slides close; the sentence that contradicts it is pushed away and tagged “hard negative”.

The supervised version uses natural language inference data in a clever way. For each premise, the sentence it entails is the positive, and the sentence that contradicts it is a *hard* negative: close in topic and wording, but opposite in meaning. [pause]

[VISUAL] Query card: “symptoms of a cold”. An easy negative far away: “football scores”. A hard negative uncomfortably close: “how to keep food cold”.

That's the idea of hard negatives, and it matters enormously. Random negatives are easy. Telling "symptoms of a cold" apart from football scores teaches the model very little. Hard negatives share words or topic but are wrong, like "how to keep food cold". They force the model to learn fine distinctions. [beat]

Modern embedders mine hard negatives on purpose, often by using an existing retriever to find passages that look relevant but aren't.

[VISUAL] A “hard negative” card flips over to reveal that it actually answers the query. A cross-encoder icon stamps it “false negative · remove”.

There's a trap, though. Some "hard negatives" are actually correct answers that simply weren't labeled. Train on those, and you teach the model to push good results away. Good pipelines filter them out, often by checking candidates with a cross-encoder.

[VISUAL] “On-screen: Better negatives beat more negatives.”

A common mistake is assuming contrastive learning just needs *more* negatives. Quantity helps, but quality matters more: hard, correctly labeled negatives, and diverse positive pairs. That insight drives the data pipelines of every model in module seven. [pause]

[VISUAL] The Notebook. A single sentence card enters the encoder twice; each pass blacks out a different random scatter of tiny squares (dropout), and two slightly different dots land close together while the other dots of the batch are pushed away.

```python
from datasets import Dataset
from sentence_transformers import (SentenceTransformer,
                                   SentenceTransformerTrainer, losses)

sents = wiki_sentences[:100_000]
pairs = Dataset.from_dict({"anchor": sents, "positive": sents})
model = SentenceTransformer("bert-base-uncased")
loss = losses.MultipleNegativesRankingLoss(model)    # scale = 20
SentenceTransformerTrainer(model=model, train_dataset=pairs,
                           loss=loss).train()
```

Unsupervised SimCSE sounds almost too simple to work, so let's try it. [beat]

We take a hundred thousand sentences from Wikipedia, and pair every sentence with... itself. The anchor and the positive are identical text. The loss is called multiple negatives ranking: the library's name for InfoNCE with in-batch negatives. Its default scale of twenty is a temperature of point zero five, the same value the SimCSE paper used.

So where does the learning signal come from, if the two inputs are identical? [pause]

From dropout. During training, the model randomly switches off small parts of the network on every pass, so the same sentence comes out as two slightly different vectors. The model learns to keep those two together, while pushing apart every other sentence in the batch.

One epoch is enough to see a clear gain over raw BERT on STS-B. Then the notebook trains the supervised version, with entailment pairs as positives and contradictions as hard negatives, so you can compare all three.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Contrastive learning pulls positives together and pushes negatives apart, usually with the InfoNCE loss. In-batch negatives make it cheap. It optimizes alignment and uniformity, which also cures anisotropy. SimCSE showed that even dropout noise can create useful positive pairs. And hard negatives teach the fine distinctions.

Next module: embeddings for search. How do these trained encoders find the right answer among millions of documents?

[VISUAL] End screen.

**Sources**

- van den Oord, A., Li, Y. & Vinyals, O. (2018). Representation Learning with Contrastive Predictive Coding (InfoNCE). [arXiv:1807.03748](https://arxiv.org/abs/1807.03748)
- Chen, T., Kornblith, S., Norouzi, M. & Hinton, G. (2020). A Simple Framework for Contrastive Learning of Visual Representations (SimCLR). *ICML*. [arXiv:2002.05709](https://arxiv.org/abs/2002.05709)
- Henderson, M. et al. (2017). Efficient Natural Language Response Suggestion for Smart Reply (in-batch negatives). [arXiv:1705.00652](https://arxiv.org/abs/1705.00652)
- Wang, T. & Isola, P. (2020). Understanding Contrastive Representation Learning through Alignment and Uniformity on the Hypersphere. *ICML*. [arXiv:2005.10242](https://arxiv.org/abs/2005.10242)
- Gao, T., Yao, X. & Chen, D. (2021). SimCSE: Simple Contrastive Learning of Sentence Embeddings. *EMNLP*. [ACL Anthology 2021.emnlp-main.552](https://aclanthology.org/2021.emnlp-main.552/)
- Qu, Y. et al. (2021). RocketQA: An Optimized Training Approach to Dense Passage Retrieval (denoised hard negatives). *NAACL*. [arXiv:2010.08191](https://arxiv.org/abs/2010.08191)
- Sentence Transformers documentation (contrastive losses with in-batch negatives). [sbert.net](https://sbert.net)

**Practice:** train unsupervised SimCSE on 100,000 Wikipedia sentences with `sentence-transformers` (identical sentence pairs, in-batch negatives) and evaluate on STS-B; then train the supervised version with NLI hard negatives and compare.

**Short:** "The cheeky trick: show the model the same sentence twice."

---

### Module 6 · Embeddings for search

---

#### Episode 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever

`Target 7–8 min · Module 6`

**By the end, viewers can:** explain BM25 and its strengths, how DPR trains a dense retriever, why dense retrievers struggled out of domain, and how hybrid search and cross-encoder re-ranking fit into a pipeline.

**Script**

[VISUAL] A search box: “Who wrote the novel about a whale?”. Keyword results light up pages full of the word “whale”: whale-watching tours, whale facts. Off to the side, a passage that never uses the phrase “novel about a whale” holds the answer: “Moby-Dick … by Herman Melville”.

Search for "who wrote the novel about a whale?" A keyword engine looks for "wrote", "novel" and "whale"... and happily returns whale-watching tours. [beat] The passage that actually answers you might be about Moby-Dick and Herman Melville, and never phrase it your way. Today: searching by meaning.

[VISUAL] Title sting: “Episode 23”.

This module is about embeddings for search: the use case that put embeddings everywhere. Today: dense retrieval with bi-encoders, how it compares with classic keyword search, and how cross-encoders re-rank the results.

[VISUAL] An inverted index: each word points to a list of documents. Three sliders labeled “term frequency (with diminishing returns)”, “rarity of the word”, “document length”.

Classic search engines use *sparse* retrieval. Each document is a huge vector with one slot per vocabulary word, mostly zeros: the term-document idea from episode three. The standard scoring function is BM25, a refined TF-IDF. It rewards query words that appear in a document, with diminishing returns for repeats. It gives more weight to rare words. And it adjusts for document length. [beat]

BM25 is fast, needs no training, and is very hard to beat on exact matches: names, codes, rare terms. Its weakness is vocabulary mismatch: different words for the same thing.

[VISUAL] Two encoder towers: “question encoder” and “passage encoder”. Passages are encoded ahead of time and shelved in the Library as vectors. A question vector arrives and the nearest passages glow.

Dense retrieval replaces those sparse vectors with learned embeddings. In two thousand twenty, Vladimir Karpukhin and colleagues at Facebook introduced Dense Passage Retrieval, or DPR. Two BERT encoders: one for questions, one for passages. Encode every passage in the collection in advance, and store the vectors. At query time, encode the question and fetch the passages with the highest dot product. [beat]

Training is contrastive, exactly like last episode. Each question's correct passage is the positive. Other passages in the batch are negatives. Plus one hard negative per question: a passage that BM25 ranks highly, but that doesn't contain the answer.

[VISUAL] Two bars labeled “top-20 retrieval accuracy”: BM25 and DPR; the DPR bar is clearly taller. Chip: “9–19 points better (open-domain QA)”.

On open-domain question answering, DPR beat a strong BM25 system by nine to nineteen points in how often the top twenty passages contained the answer. [pause]

[VISUAL] Library shelves labeled by domain: “biomedical”, “finance”, “arguments”, “tweets”. A dense retriever trained on Wikipedia questions stumbles on several shelves, while BM25 walks steadily along all of them. Chip: “BEIR, 2021”.

But there was a catch. When Nandan Thakur and colleagues tested retrievers across many domains in the BEIR benchmark, dense models trained on one dataset often lost to BM25 on unfamiliar domains, like biomedical text or arguments. They didn't generalize well outside their training data. [beat]

One answer was to pre-train retrievers without labels. Contriever, from Gautier Izacard and colleagues, trained contrastively on pairs of random crops from the same document, before any fine-tuning. And as we'll see in module seven, modern embedders solved much of the problem by training on huge, diverse collections of text pairs.

[VISUAL] A pipeline assembles: query → “BM25 + dense (hybrid)” → top 100 → “cross-encoder re-ranker” → top 10.

In real systems, retrieval is usually a pipeline. First, a fast stage gathers a hundred, or a thousand, candidates. Often that stage is *hybrid*: BM25 and a dense retriever together, so you get both exact matches and meaning. A simple and robust way to merge their results is reciprocal rank fusion, which combines rank positions instead of raw scores. [beat]

Then a cross-encoder re-ranks the candidates. Remember from episode twenty-one: it reads the query and the passage together, so it's much more precise, but far too slow to run over millions of documents. On a hundred, it's fine. Rodrigo Nogueira and Kyunghyun Cho showed early on that a BERT re-ranker gives big gains on top of BM25.

[VISUAL] “On-screen: Dense isn't always better than BM25.”

A common mistake is to replace keyword search entirely with embeddings. For product codes, names, legal citations, or brand-new terms the embedder never saw, BM25 is often better. Hybrid search is usually the safest default. [pause]

[VISUAL] The Notebook, first panel. Two retrievers build side by side: a keyword index made of word cards on the left, and the Library of glowing vectors on the right. One query produces two ranked lists of a hundred results.

```python
import bm25s
from sentence_transformers import SentenceTransformer, CrossEncoder
bm25 = bm25s.BM25()
bm25.index(bm25s.tokenize(corpus_texts, stopwords="en"))
hits, _ = bm25.retrieve(bm25s.tokenize([query], stopwords="en"), k=100)
bm25_ids = list(hits[0])
dense = SentenceTransformer("all-MiniLM-L6-v2")
docs = dense.encode(corpus_texts, normalize_embeddings=True)
q = dense.encode(query, normalize_embeddings=True)
dense_ids = list((docs @ q).argsort()[::-1][:100])
```

Let's build the whole pipeline from this episode, on SciFact: scientific claims as queries, and paper abstracts as documents. [beat]

The first panel builds two retrievers. BM25, with the bm25s library: tokenize the abstracts, index them, and retrieve the top hundred for a query. Then a dense retriever: a small sentence-transformers model encodes every abstract once, and a query becomes one dot product against all of them. The vectors are normalized, so the dot product is the cosine, exactly as in episode two.

[VISUAL] The Notebook, second panel. The two ranked lists merge: each document collects small score chips from both lists and rises or sinks. Then the top twenty cards pass through a cross-encoder, which reads query and card together, and they reorder once more.

```python
def rrf(*rankings, k=60):                       # reciprocal rank fusion
    score = {}
    for ranking in rankings:
        for rank, doc in enumerate(ranking, start=1):
            score[doc] = score.get(doc, 0) + 1 / (k + rank)
    return sorted(score, key=score.get, reverse=True)
top = rrf(bm25_ids, dense_ids)[:20]
ce = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
ce_scores = ce.predict([(query, corpus_texts[d]) for d in top])
reranked = [top[i] for i in ce_scores.argsort()[::-1]]
```

The second panel fuses the two lists with reciprocal rank fusion. Each document earns one over sixty plus its rank in each list, and the sums decide the new order. No score calibration needed, only ranks. Then a cross-encoder rereads the top twenty, each query and abstract together, and reorders them.

That gives us four systems: BM25 alone, dense alone, the fusion, and the fusion plus the cross-encoder. Predict their order by nDCG at ten. [pause]

On SciFact, BM25 is famously hard to beat, and a small general-purpose dense model may not win on its own. The fusion is usually at least as good as the better of the two. And the cross-encoder often adds a further gain on top, at the cost of running a model on every candidate.

The notebook computes the real numbers with BEIR's relevance judgments, so your results, not my predictions, have the final word. Then change one thing at a time: a bigger dense model, the top fifty instead of twenty for reranking, or a k other than sixty. That's how real search teams work.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. BM25 is strong on exact matches but blind to synonyms. Dense retrieval encodes queries and passages into vectors and searches by similarity; DPR trained it contrastively, with hard negatives. Generalizing to new domains was a weakness, addressed by unsupervised pre-training and diverse data. And real systems chain the stages: a hybrid first stage, then a cross-encoder re-ranker.

Next: what if a single vector per passage is too little? Two influential answers. ColBERT's late interaction, and SPLADE's learned sparse vectors.

[VISUAL] End screen.

**Sources**

- Robertson, S. & Zaragoza, H. (2009). The Probabilistic Relevance Framework: BM25 and Beyond. *Foundations and Trends in IR* 3(4). [doi.org/10.1561/1500000019](https://doi.org/10.1561/1500000019)
- Karpukhin, V. et al. (2020). Dense Passage Retrieval for Open-Domain Question Answering. *EMNLP*. [arXiv:2004.04906](https://arxiv.org/abs/2004.04906)
- Thakur, N. et al. (2021). BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models. *NeurIPS Datasets and Benchmarks*. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
- Izacard, G. et al. (2022). Unsupervised Dense Information Retrieval with Contrastive Learning (Contriever). *TMLR*. [arXiv:2112.09118](https://arxiv.org/abs/2112.09118)
- Nogueira, R. & Cho, K. (2019). Passage Re-ranking with BERT. [arXiv:1901.04085](https://arxiv.org/abs/1901.04085)
- Cormack, G., Clarke, C. & Büttcher, S. (2009). Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods. *SIGIR*. [doi.org/10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 11 "Information Retrieval and RAG". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 11 (Okapi BM25). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)

**Practice:** on a BEIR dataset such as SciFact, build BM25 and a dense retriever with a small sentence-transformers model, fuse them with reciprocal rank fusion, add a cross-encoder re-ranker, and compare nDCG@10 for all four systems.

**Short:** "Why your search engine shows you whale-watching tours."

---

#### Episode 24 · Late Interaction and Learned Sparse: ColBERT and SPLADE

`Target 7–8 min · Module 6`

**By the end, viewers can:** explain ColBERT's MaxSim late interaction and its storage cost, SPLADE's learned sparse expansion, and why both often generalize better than single-vector retrievers.

**Script**

[VISUAL] A long passage is squeezed into a single dot; small details fall off like crumbs as it compresses: a date, a name, a number.

A dense retriever squeezes an entire passage, maybe two hundred words, into one vector. [beat] What gets lost in the squeeze? Often the small details a query is actually about: a date, a name, a number.

[VISUAL] Title sting: “Episode 24”.

Last time: dense retrieval with one vector per passage, and BM25 with sparse word vectors. Today, two influential ideas that sit between the two. ColBERT keeps a vector for every token. SPLADE learns sparse vectors with a Transformer. Both are widely used.

[VISUAL] Query tokens “who · wrote · moby · dick”, each with its own small vector. Passage tokens, each with a vector. From every query token, an arrow finds its single best-matching passage token; the best scores are summed. Label: “MaxSim”.

ColBERT, from Omar Khattab and Matei Zaharia in two thousand twenty, keeps a small vector for every token of the passage, instead of one for the whole passage. The query also gets one vector per token. [beat]

To score a passage: for each query token, find the most similar passage token, and keep that maximum similarity. Then add up those maxima across all the query tokens. This is called MaxSim, and the whole approach is called *late interaction*. Query and passage are encoded separately, like a bi-encoder. But they interact token by token at the very end, a little like a cross-encoder.

[VISUAL] A triangle with three corners: “bi-encoder · fast, coarse”, “cross-encoder · slow, precise”, and in between, “late interaction”.

That puts it in a sweet spot. Passages can still be encoded ahead of time, so search stays fast. But fine-grained matches, like a specific name, aren't averaged away. [beat]

The price is storage: one vector per token instead of one per passage. That can mean a hundred times more vectors. ColBERTv2 attacked this with aggressive compression: each token vector is stored as a pointer to a nearby cluster center, plus a tiny correction. That shrinks the index six to ten times. [pause]

[VISUAL] The input “cheap flights to paris” passes through BERT's word-prediction head, which lights up a score for every vocabulary word. After filtering, only a few words stay lit, with weights: “paris”, “flights”, “cheap”, “airfare”, “france”, “ticket”.

SPLADE, from Thibault Formal and colleagues at Naver Labs, goes the other way. Keep sparse vectors, so you can use a classic inverted index just like BM25. But learn the weights with a Transformer. [beat]

It reuses BERT's masked-language-model head, which can score every word in the vocabulary. For a document, SPLADE asks: which vocabulary words should represent this text, and how strongly? A regularizer pushes most weights to exactly zero, so the vector stays sparse.

Crucially, it can add words that aren't in the text, like "airfare" for a document about cheap flights. That's called *expansion*, and it attacks the vocabulary-mismatch problem head on.

[VISUAL] Side by side: a dense vector as 768 unlabeled numbers, and a SPLADE vector as a short, readable list of words with weights.

Learned sparse vectors have a nice bonus: you can read them. You can see exactly which terms matched and why, which makes debugging much easier. And they run on existing search infrastructure. [beat]

Across many domains, ColBERT-style and SPLADE-style models tend to generalize better than single-vector dense retrievers of similar size.

[VISUAL] One model box with three output plugs labeled “dense”, “sparse”, “multi-vector”. Next to it, a scanned document page split into image patches, each patch with its own vector.

And the ideas have spread. Some modern embedding models output dense, sparse and multi-vector representations all at once, so you can mix them. We'll meet one, BGE-M3, in module seven. Late interaction is even used to search scanned documents, matching query tokens against patches of the page image.

[VISUAL] “On-screen: Sparse ≠ old-fashioned.”

A common mistake is to think "sparse" means outdated keyword search. Learned sparse models are neural models; they just express their output in the coordinates of the vocabulary. In the same way, "multi-vector" doesn't automatically mean slow. With compression and a good search engine, it can be practical at scale. [pause]

[VISUAL] The Notebook, first panel. A short abstract appears as tokens; above each token rises a faint wall of 30,000 tiny bars. The walls collapse into one sparse row where only a few bars stay lit, and the fifteen tallest are labeled; two of the labels are words that never appear in the abstract and are marked “new”.

```python
import torch
from transformers import AutoTokenizer, AutoModelForMaskedLM
name = "naver/splade-cocondenser-ensembledistil"
tok = AutoTokenizer.from_pretrained(name)
mlm = AutoModelForMaskedLM.from_pretrained(name)
enc = tok(document, return_tensors="pt", truncation=True)
logits = mlm(**enc).logits[0].detach()          # (tokens, vocabulary)
w = torch.log1p(torch.relu(logits)).max(dim=0).values  # one per word
top = w.topk(15)
print([tok.convert_ids_to_tokens(int(i)) for i in top.indices])
```

Two models, two ways of keeping detail. Let's open both up. [beat]

The first panel runs SPLADE on a single document. The model is a masked language model, the BERT kind, so for every token in the document, it produces a score for every word in its vocabulary: about thirty thousand scores per token. Then the SPLADE recipe: clip the negatives with ReLU, soften with a log, and take the maximum over the document's tokens. What's left is one weight per vocabulary word, and almost all of them are zero.

We print the fifteen heaviest words. Before you look, here's the question. Will they all be words that actually appear in the document? [pause]

No. Most of the top words come from the document, but you'll usually spot a few that don't: synonyms and related terms the model decided belong there. That's learned expansion. The document now "contains" words a searcher might type, and it still fits in an ordinary inverted index.

[VISUAL] The Notebook, second panel. A query's token vectors form a short column, the document's a long row; the Grid between them lights up, and in each query row only the brightest cell stays lit. The lit cells slide together into one sum: “MaxSim”.

```python
from pylate import models
colbert = models.ColBERT(
    model_name_or_path="lightonai/GTE-ModernColBERT-v1")
q = torch.tensor(colbert.encode([query], is_query=True)[0])
d = torch.tensor(colbert.encode([document], is_query=False)[0])
sim = q @ d.T                  # each query token vs each doc token
print("MaxSim:", sim.max(dim=1).values.sum().item())
print("matches:", sim.argmax(dim=1).tolist())
```

The second panel is ColBERT, through the PyLate library. The query and the document each become one vector *per token*. Every query token is compared with every document token, each query token keeps only its best match, and the best matches are added up. That's MaxSim, the whole scoring rule, in two lines.

The last line prints which document token each query token matched. It's a small window into why ColBERT handles details well: a query token like a name, a date or a number can find its exact partner, instead of being averaged away.

The price is storage. Count the rows in that document matrix: one vector per token, instead of one per document. Multiply by a few million documents, and you'll see why ColBERTv2 worked so hard on compression.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. ColBERT keeps one vector per token and scores with MaxSim: late interaction, between bi-encoders and cross-encoders. SPLADE learns sparse, expandable term weights that work with inverted indexes and can be read by people. Both often generalize better than single-vector retrievers, and modern models combine all three kinds of output.

Next: once you have millions, or billions, of vectors, how do you search them in milliseconds? Approximate nearest-neighbor search: HNSW, product quantization, and FAISS.

[VISUAL] End screen.

**Sources**

- Khattab, O. & Zaharia, M. (2020). ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT. *SIGIR*. [arXiv:2004.12832](https://arxiv.org/abs/2004.12832)
- Santhanam, K. et al. (2022). ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction. *NAACL*. [arXiv:2112.01488](https://arxiv.org/abs/2112.01488)
- Formal, T., Piwowarski, B. & Clinchant, S. (2021). SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking. *SIGIR*. [arXiv:2107.05720](https://arxiv.org/abs/2107.05720)
- Formal, T. et al. (2021). SPLADE v2: Sparse Lexical and Expansion Model for Information Retrieval. [arXiv:2109.10086](https://arxiv.org/abs/2109.10086)
- Chen, J. et al. (2024). BGE M3-Embedding: Multi-Lingual, Multi-Functionality, Multi-Granularity Text Embeddings. [arXiv:2402.03216](https://arxiv.org/abs/2402.03216)
- Faysse, M. et al. (2024). ColPali: Efficient Document Retrieval with Vision Language Models. [arXiv:2407.01449](https://arxiv.org/abs/2407.01449)
- Thakur et al. (2021). BEIR. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)

**Practice:** run a small ColBERT model (for example through the PyLate library) and a SPLADE model on SciFact; print SPLADE's top expansion terms for five documents; compare nDCG@10 with the systems from Episode 23.

**Short:** "One vector per word instead of one per document: why it works."

---

#### Episode 25 · Vector Search at Scale: ANN, HNSW and Product Quantization

`Target 7–8 min · Module 6`

**By the end, viewers can:** explain approximate nearest-neighbor search and recall, IVF clustering, HNSW graphs and their settings, product quantization, and what FAISS and vector databases provide.

**Script**

[VISUAL] A counter: “1,000,000,000 vectors × 768 numbers”. A scanning bar crawls across every vector while a clock runs. Then a second panel: a query makes a few hops across a graph and stops.

Imagine a billion documents, each stored as seven hundred and sixty-eight numbers. For every search, you could compare the query with all billion vectors. That's close to a trillion multiplications per query. [beat] Real systems answer in milliseconds. They cheat... cleverly.

[VISUAL] Title sting: “Episode 25”.

Last time, we looked at *what* to store: one vector, many vectors, or sparse vectors. Today: how to search them fast. Approximate nearest-neighbor search, the graph method called HNSW, product quantization, and the FAISS library.

[VISUAL] Left: exact search scans every point. Right: an approximate method examines only a small highlighted region. A gauge labeled “recall@10” reads 0.95.

Finding the *exact* nearest neighbors means comparing against everything. So large systems settle for *approximate* nearest neighbors, or ANN: methods that find most of the true nearest neighbors while examining only a tiny fraction of the collection. [beat]

The quality measure is recall. Of the true ten nearest neighbors, how many did the method find? Every ANN method is a trade-off between recall, speed and memory.

[VISUAL] All points are grouped by k-means into cells. A query arrives, picks the three nearest cell centers, and searches only inside those cells.

The first classic trick is clustering. Group all the vectors into, say, a few thousand clusters with k-means. At search time, find the clusters closest to the query, and search only inside them. This is called an inverted file index, or IVF, borrowing the idea of an inverted index from keyword search. [beat] Search more clusters for better recall, fewer for more speed.

[VISUAL] A layered graph: the top layer has few nodes with long links; each lower layer has more nodes and shorter links. A query enters at the top, hops greedily toward closer nodes, drops a layer, repeats, and ends at the bottom among its nearest neighbors.

The second trick, and today the most widely used, is a graph: HNSW, short for Hierarchical Navigable Small World graphs, by Yury Malkov and Dmitry Yashunin. [beat]

Each vector is a node, linked to some of its nearest neighbors. Searching is greedy. Start somewhere, move to whichever neighbor is closer to the query, and repeat until nothing is closer. On its own, that can be slow, or get stuck.

So HNSW builds several layers, like a map with highways and local streets. The top layer has few nodes and long links. Each lower layer has more nodes and shorter links. A search starts at the top, makes big jumps, then drops down layer by layer to refine.

[VISUAL] Three dials: “links per node”, “build effort”, “search effort”. Turning them up raises the recall gauge and the memory and time meters together.

Its key settings control how many links each node keeps and how widely the search explores. Turn them up for higher recall, at the cost of memory and time. HNSW is fast and accurate, but it keeps the full vectors, plus the graph, in memory. At billions of vectors, that gets expensive. [pause]

[VISUAL] A 768-number vector is chopped into 96 chunks of 8 numbers. Each chunk snaps to the nearest entry in a small codebook of 256 options and is replaced by that entry's ID: one byte. A size meter drops from “3,072 bytes” to “96 bytes”.

That's where compression comes in. Product quantization, from Hervé Jégou, Matthijs Douze and Cordelia Schmid, splits each vector into chunks: say, ninety-six chunks of eight numbers. For each chunk position, it learns a small codebook of two hundred and fifty-six typical chunks. Then each chunk is stored as just the ID of its closest codebook entry. One byte. [beat]

A vector of seven hundred and sixty-eight standard floating-point numbers takes three thousand and seventy-two bytes. With this setting, it takes ninety-six: thirty-two times smaller. Distances can be computed directly on the codes using small lookup tables. You lose some accuracy, which is often recovered by re-checking the top results with the full vectors.

[VISUAL] A toolbox labeled “FAISS” opens to show modules: “exact”, “IVF”, “HNSW”, “PQ”, and combinations like “IVF + PQ”, with a GPU icon beside it.

FAISS, the library from Meta's AI research team, implements all of these and lets you combine them: exact search, clustering, graphs and quantization, on CPUs or GPUs. Its original paper demonstrated billion-scale search on GPUs. [beat] Most vector databases build on the same ideas, and add filtering, updates, and distribution across many machines.

[VISUAL] Vectors snap onto the unit sphere. “On-screen: Normalized → dot product = cosine.”

One practical tip from episode two pays off here. If your embeddings are normalized to length one, searching by largest dot product and searching by cosine are the same thing. That simplifies everything.

[VISUAL] Two recall gauges: “exact search in testing: 1.00” and “default ANN in production: 0.81”. “On-screen: Test recall on your own data.”

A common mistake: evaluating retrieval quality with exact search, then deploying approximate search with default settings, and never checking what was lost. Always measure ANN recall on your own data, and tune the settings for your speed budget. [pause]

[VISUAL] The Notebook, first panel. A query scans every card in a huge Library, slowly; ten cards light up and are pinned in a small box labeled “truth”.

```python
import faiss, time, numpy as np

d = X.shape[1]                     # X: 1,000,000 normalized vectors
exact = faiss.IndexFlatIP(d)
exact.add(X)
_, truth = exact.search(Q, 10)     # true top 10 for 1,000 queries
```

Let's measure the trade-off with FAISS, on a million real embedding vectors. [beat]

The first panel builds the exact answer: a flat index that compares every query with every vector. It's slow, but it gives us the true top ten for each query, which we need in order to measure recall.

[VISUAL] The Notebook, second panel. The layered HNSW graph from this episode; with each setting, the search explores a wider patch of the graph. A small chart plots recall against milliseconds, one point per setting, and the curve bends.

```python
hnsw = faiss.IndexHNSWFlat(d, 32)            # 32 links per node
hnsw.add(X)
for ef in (16, 64, 256):                     # search effort
    hnsw.hnsw.efSearch = ef
    t = time.time()
    _, found = hnsw.search(Q, 10)
    ms = (time.time() - t) / len(Q) * 1000
    recall = np.mean([len(set(f) & set(g)) / 10
                      for f, g in zip(found, truth)])
    print(f"ef={ef}: recall@10 {recall:.3f}, {ms:.3f} ms per query")
```

The second panel builds an HNSW graph with thirty-two links per node. A small detail: this index measures ordinary distance, not cosine, but because our vectors are normalized, the ranking comes out the same. Then we search three times, letting each search explore more of the graph, and print recall at ten and the time per query.

Predict the shape before you run it. As the exploration grows, what happens to recall, and what happens to time? [pause]

Both go up. Recall climbs quickly toward one, then flattens, while the time keeps growing. Somewhere on that curve is the setting that fits your budget, and finding it is the whole job of tuning an ANN index.

[VISUAL] The Notebook, third panel. Vectors drop into 1,024 cells; each vector shrinks into a short strip of 96 code bytes. A memory meter falls sharply.

```python
quantizer = faiss.IndexFlatL2(d)
ivfpq = faiss.IndexIVFPQ(quantizer, d, 1024, 96, 8)  # 96 bytes/vector
ivfpq.train(X[:100_000])
ivfpq.add(X)
ivfpq.nprobe = 16                         # search 16 of 1,024 cells
```

The last panel builds the compressed alternative: a thousand and twenty-four clusters, with product-quantized codes of ninety-six bytes per vector. It needs a training step to learn the clusters and the codebooks, and it uses a fraction of the memory. Measure its recall the same way, and you'll see what the compression costs. Then raise the number of cells it searches, and watch recall come back.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Exact search doesn't scale, so we use approximate nearest neighbors, trading a little recall for huge speed-ups. Clustering limits where we search. HNSW navigates a layered graph. Product quantization compresses vectors dramatically. FAISS and vector databases combine these pieces.

Next module: the modern general-purpose embedders. E5, GTE and BGE, and how they're trained on hundreds of millions of text pairs.

[VISUAL] End screen.

**Sources**

- Malkov, Y. & Yashunin, D. (2020). Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs. *IEEE TPAMI* 42(4). [arXiv:1603.09320](https://arxiv.org/abs/1603.09320)
- Jégou, H., Douze, M. & Schmid, C. (2011). Product Quantization for Nearest Neighbor Search. *IEEE TPAMI* 33(1). [doi.org/10.1109/TPAMI.2010.57](https://doi.org/10.1109/TPAMI.2010.57)
- Johnson, J., Douze, M. & Jégou, H. (2019). Billion-scale similarity search with GPUs. *IEEE Transactions on Big Data*. [arXiv:1702.08734](https://arxiv.org/abs/1702.08734)
- Douze, M. et al. (2024). The Faiss library. [arXiv:2401.08281](https://arxiv.org/abs/2401.08281)
- Aumüller, M., Bernhardsson, E. & Faithfull, A. (2020). ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms. *Information Systems* 87. [arXiv:1807.05614](https://arxiv.org/abs/1807.05614)

**Practice:** with FAISS, index one million embedding vectors with Flat, IVF, HNSW and IVF-PQ; measure recall@10 against exact search and queries per second, and plot the trade-off curve.

**Short:** "How search engines find the closest of a billion vectors in milliseconds."

---

### Module 7 · Modern embedders (2022–2026)

---

#### Episode 26 · General-Purpose Embedders: E5, GTE, BGE and Instructions

`Target 7–8 min · Module 7`

**By the end, viewers can:** describe the two-stage training recipe of modern embedders, what E5, GTE and BGE contributed, why prefixes and instructions matter, and the difference between symmetric and asymmetric tasks.

**Script**

[VISUAL] One model box receives five task cards: “search the web”, “cluster news”, “find duplicates”, “sort emails”, “find code”. Each comes back with a check mark. A question floats above: “One model for all?”

Until about two thousand twenty-two, you'd often train a separate embedding model for each job: one for search, one for duplicate detection, one for clustering. [beat] Then a new generation of models arrived that did all of them well, out of the box. How?

[VISUAL] Title sting: “Episode 26”.

Last module, we learned contrastive training and retrieval. Today: the recipe behind modern general-purpose text embedders, through three influential families, E5, GTE and BGE. And a small idea with a big effect: instructions.

[VISUAL] Stage 1: a mountain of loosely related pairs pours into the model: “title ↔ article”, “question ↔ forum answer”, “post ↔ comment”, “query ↔ clicked page”. Stage 2: a much smaller pile of carefully labeled pairs, each with a hard negative.

Almost all of them follow the same two-stage recipe. [beat]

Stage one: weakly supervised contrastive pre-training, on a huge collection of naturally occurring text pairs. A title and its article. A question and an answer from a forum. A post and its comment. Nobody labeled these for similarity, but they *are* related. Hundreds of millions of pairs, trained with in-batch negatives and very large batches.

Stage two: fine-tuning on smaller, high-quality labeled datasets, like search queries with relevant passages, and natural-language-inference pairs, with carefully mined hard negatives. [pause]

[VISUAL] A pile labeled “CCPairs” built from source icons: forums, Q&A sites, Wikipedia, scientific papers, the web. A filter removes noisy pairs. Two prefix tags appear: “query:” and “passage:”.

E5, from Liang Wang and colleagues at Microsoft in two thousand twenty-two, built a large curated collection of text pairs, called CCPairs, from sources like Reddit, Stack Exchange, Wikipedia and scientific papers, and cleaned it with a consistency-based filter. [beat]

A notable result: E5 was reported as the first model to beat BM25 on the BEIR retrieval benchmark without using any labeled data. That's the generalization problem from episode twenty-three, overcome by data scale and quality.

E5 also introduced a detail you must not forget when you use it: inputs carry prefixes. Search queries start with "query:", and documents start with "passage:". Leave them out, and quality drops.

[VISUAL] GTE: a colorful pie chart of training data sources. BGE: a package labeled “C-Pack” opening into three parts: “training data”, “benchmark”, “models: small · base · large”.

GTE, from Zehan Li and colleagues at Alibaba in two thousand twenty-three, followed the same multi-stage contrastive recipe with an especially diverse mix of data. They reported that a model of about a hundred million parameters, trained this way, could beat a commercial embedding service and models ten times larger on a standard benchmark. [beat]

BGE, from Shitao Xiao and colleagues at the Beijing Academy of Artificial Intelligence, came as a whole package called C-Pack: training data, a benchmark for Chinese embeddings, and a family of models in several sizes. BGE models became popular open-source choices.

[VISUAL] INSTRUCTOR: the same sentence “How do vaccines work?” enters twice, with two different instruction tags: “Represent the question for retrieving supporting documents” and “Represent the question for classifying its topic”. Two different vectors come out.

Now, instructions. In two thousand twenty-two, Hongjin Su and colleagues introduced INSTRUCTOR: one embedding model that receives a short instruction along with the text, describing the task and the domain. "Represent the medical question for retrieving supporting documents." The same sentence gets different vectors for different purposes. [beat]

Why does that help? Because similarity depends on the task. For search, a question should land near its answer. For duplicate detection, near other phrasings of the same question. For topic classification, near other questions on the same subject. An instruction tells the model which notion of similarity you want.

[VISUAL] A query card with a template: “Instruct: Given a web search query, retrieve relevant passages · Query: …”. Document cards beside it carry no instruction.

Instructions are now standard. Many current models expect a task instruction on the query side, while documents are embedded without one, so the same document index can serve many tasks.

[VISUAL] Two panels: “symmetric · sentence ↔ sentence (duplicates, similarity)” and “asymmetric · short query ↔ long passage (search)”.

This connects to a useful distinction. Symmetric tasks compare the same kind of text, like finding duplicate questions. Asymmetric tasks compare a short query with a long passage. Prefixes and instructions are how a single model handles both. [pause]

[VISUAL] A checklist with red marks: “missing prefix”, “wrong instruction”, “wrong pooling”, “not normalized”. “On-screen: Read the model card.”

The most common mistake with modern embedders is ignoring their input format. A missing "query:" prefix, the wrong instruction, the wrong pooling, or skipped normalization can silently cost a lot of quality. Always read the model card.

[VISUAL] The Notebook, first panel. The prefixes “query:” and “passage:” are highlighted in amber as they type in; five passage cards rise from the Library.

```python
from sentence_transformers import SentenceTransformer

e5 = SentenceTransformer("intfloat/e5-base-v2")
q = e5.encode("query: how do vaccines train the immune system",
              normalize_embeddings=True)
docs = e5.encode(["passage: " + p for p in passages],
                 normalize_embeddings=True)
print((docs @ q).argsort()[::-1][:5])       # top five passages
```

Two experiments on input format: prefixes, and instructions. [beat]

The first panel uses E5. Notice the two little words at the front of each input: "query", colon, before the question, and "passage", colon, before each document. The notebook runs a full BEIR evaluation twice, with and without those prefixes, and prints nDCG at ten for each.

Predict the difference. A few words of formatting can't matter much... can they? [pause]

They do. Without the prefixes, scores drop noticeably. The model was trained to treat "query" and "passage" as signals for which side of the search a text is on, and taking them away confuses it. Same weights, same data, worse results, just from formatting.

[VISUAL] The Notebook, second panel. One question card is shown twice, each time wearing a different instruction tag; two candidate cards, “answer passage” and “paraphrase”, swap places in the ranking between the two runs.

```python
inst = SentenceTransformer("intfloat/multilingual-e5-large-instruct")
cands = inst.encode([answer_passage, paraphrase_question],
                    normalize_embeddings=True)     # no instruction
tasks = ["Given a web search query, retrieve passages that answer it",
         "Given a question, retrieve semantically equivalent questions"]
for task in tasks:
    q = inst.encode(f"Instruct: {task}\nQuery: how do vaccines work?",
                    normalize_embeddings=True)
    print(task[:24], (cands @ q).round(3))
```

The second panel uses an instruction-tuned model. We embed the same question twice, with two different task instructions: one for web search, and one for finding duplicate questions. Our two candidates are a passage that answers the question, and a question that simply rephrases it. Neither candidate gets an instruction.

With the search instruction, the answer passage should do relatively better. With the duplicate-question instruction, the paraphrase should move up. One model, two notions of similarity, chosen by a sentence of plain English.

Write your own task instructions in the notebook, and watch the scores shift. It's also a habit worth keeping: whenever you use a new embedding model, check its model card for the exact prefix or instruction format, and test what happens without it.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Modern general-purpose embedders train in two stages: contrastive pre-training on hundreds of millions of loosely related pairs, then fine-tuning on labeled data with hard negatives. E5, GTE and BGE showed the recipe works, and E5 beat BM25 on BEIR without labeled data. Instructions let one model serve many notions of similarity.

Next: the biggest shift of the last few years. What happens when the encoder isn't BERT, but a large language model?

[VISUAL] End screen.

**Sources**

- Wang, L. et al. (2022). Text Embeddings by Weakly-Supervised Contrastive Pre-training (E5). [arXiv:2212.03533](https://arxiv.org/abs/2212.03533)
- Li, Z. et al. (2023). Towards General Text Embeddings with Multi-stage Contrastive Learning (GTE). [arXiv:2308.03281](https://arxiv.org/abs/2308.03281)
- Xiao, S. et al. (2023). C-Pack: Packed Resources For General Chinese Embeddings (BGE). *SIGIR 2024*. [arXiv:2309.07597](https://arxiv.org/abs/2309.07597)
- Su, H. et al. (2023). One Embedder, Any Task: Instruction-Finetuned Text Embeddings (INSTRUCTOR). *Findings of ACL*. [arXiv:2212.09741](https://arxiv.org/abs/2212.09741)
- Neelakantan, A. et al. (2022). Text and Code Embeddings by Contrastive Pre-Training. [arXiv:2201.10005](https://arxiv.org/abs/2201.10005)
- Ni, J. et al. (2022). Large Dual Encoders Are Generalizable Retrievers (GTR). *EMNLP*. [arXiv:2112.07899](https://arxiv.org/abs/2112.07899)

**Practice:** evaluate `e5-base-v2` on a BEIR dataset with and without the "query:"/"passage:" prefixes; then run an instruction-tuned model with three different instructions on the same data and compare nDCG@10.

**Short:** "Why some AI models need you to type 'query:' first."

---

#### Episode 27 · LLMs as Embedding Models

`Target 7–8 min · Module 7`

**By the end, viewers can:** explain why decoder LLMs need special handling as embedders (causal attention, pooling), describe synthetic-data training, LLM2Vec, NV-Embed, echo embeddings and GritLM, and place the 2025–2026 model families.

**Script**

[VISUAL] A large language model streams out words. Then the same model turns around and outputs a single glowing vector instead. In the background, a leaderboard silhouette whose top rows are labeled with billion-parameter sizes.

Large language models were built to write. [beat] But look at the top of today's embedding leaderboards, and you'll find models built on those same LLMs, with billions of parameters, producing a single vector instead of words. How do you turn a text generator into an embedding model?

[VISUAL] Title sting: “Episode 27”.

Last time: encoder-based embedders like E5, GTE and BGE. Today: decoder LLMs as embedders. The problems they bring, the tricks that solve them, and the models that showed the way, from E5-Mistral to Qwen3 Embedding and Gemini Embedding.

[VISUAL] The decoder attention triangle from Episode 18. The first token's row has one lit cell; the last token's row is fully lit. Two pooling options: “average all tokens” (early tokens dim) and “last token” (bright, sees everything).

Remember from episode eighteen: in a decoder, each token can only attend to the tokens before it. So the vector for the first word knows nothing about the rest of the sentence. If you average all the token vectors, the early tokens drag the average toward incomplete views. [beat]

The most common fix is last-token pooling: use the vector of the final token, often a special end-of-text token, because it's the only one that has seen the whole input.

[VISUAL] A large proprietary LLM generates task cards in many languages: “task description → query → positive passage → hard negative”. The cards stream into a 7-billion-parameter model labeled “Mistral-7B”, which trains contrastively.

In early two thousand twenty-four, Liang Wang and colleagues showed a strikingly simple recipe, often called E5-Mistral. Take a seven-billion-parameter decoder LLM. Use last-token pooling. Fine-tune it contrastively, with instructions. [beat]

The twist was the data. They used proprietary LLMs to generate synthetic training examples for hundreds of thousands of embedding tasks across ninety-three languages: a task description, a query, a positive document and a hard negative. With fewer than a thousand training steps, they reached top results on competitive benchmarks at the time. [pause]

[VISUAL] LLM2Vec in three steps: (1) the causal triangle fills into a full square — bidirectional attention; (2) a short masked next-token training phase; (3) unsupervised contrastive learning, shown with the dropout trick from Episode 22.

Others asked: why keep the causal mask at all? LLM2Vec, from Parishad BehnamGhader and colleagues, converts a decoder into an encoder in three steps. Switch on bidirectional attention. Train briefly with a masked next-token objective, so the model adapts to seeing both sides. Then apply unsupervised contrastive learning, like SimCSE. [beat]

NV-Embed, from NVIDIA, also removed the causal mask during contrastive training. It added a small attention-based pooling layer, instead of plain averaging or the last token, along with a two-stage instruction-tuning recipe. It reached first place on the MTEB leaderboard in two thousand twenty-four.

[VISUAL] Echo embeddings: the input text appears twice in a row; only the tokens of the second copy are pooled, and arrows show each of them attending to the whole first copy.

There's even a training-free trick, called echo embeddings, from Jacob Springer and colleagues. Repeat the input twice, and pool only the second copy, whose tokens have already "seen" the whole text in the first copy. [beat] Others simply prompt the model, something like "this sentence means, in one word:", and take the hidden state of the last token.

[VISUAL] GritLM: one model with a two-way switch. “Embed” mode: bidirectional attention and pooling → a vector. “Generate” mode: causal attention → text.

GritLM, from Niklas Muennighoff and colleagues, went further: a single model trained both to generate text and to produce embeddings, switching modes by instruction, without losing much at either. That's attractive for retrieval-augmented systems, where the same model can find documents and then answer from them. [pause]

[VISUAL] A row of model cards slides in with dates: “Gemini Embedding · 2025”, “Qwen3 Embedding · 0.6B / 4B / 8B · 2025 · Apache-2.0”, “EmbeddingGemma · 308M · 2025”, “Llama-Embed-Nemotron-8B · 2025”, “jina-embeddings-v5 · 2026”.

Since then, the major labs have released LLM-based embedders. Gemini Embedding, initialized from Google's Gemini model, reported state-of-the-art results across the multilingual, English and code benchmarks of MMTEB in early two thousand twenty-five. [beat]

The Qwen3 Embedding series from Alibaba comes in three sizes, from point six to eight billion parameters, released under the Apache 2.0 license. Its training uses the Qwen3 language models themselves to synthesize multilingual training data, and merges several trained models for robustness. [beat]

At the small end, Google's EmbeddingGemma has about three hundred million parameters and is designed for on-device use; it learns partly by distilling Gemini Embedding. NVIDIA's Llama-Embed-Nemotron-8B reached first place on the multilingual MMTEB leaderboard in October two thousand twenty-five, trained on a mix of public and synthetic pairs. And in February two thousand twenty-six, Jina AI released its fifth-generation text embedders. The larger of the two, at under a billion parameters, is built on a small Qwen3 base with last-token pooling, and learns by distilling a four-billion-parameter Qwen3 embedder.

[VISUAL] Three trend arrows: “bigger backbones”, “synthetic data from LLMs”, “distillation into small models”.

Notice the pattern. LLMs serve twice: as the backbone of the embedder, and as a generator of training data. Then the knowledge is distilled into smaller, cheaper models.

[VISUAL] Two model boxes side by side, one tiny and one huge, each with a cost meter per million documents. “On-screen: Bigger isn't free.”

Here's the common mistake: picking the biggest model on the leaderboard by default. A seven- or eight-billion-parameter embedder can cost dozens of times more to run than a small one, for every document you index and every query you serve. Test whether the gain matters on *your* data first. Survey authors list exactly this efficiency-versus-accuracy trade-off as an open challenge. [pause]

[VISUAL] The Notebook. The printed model summary scrolls by, and one line is highlighted: the pooling layer with last-token pooling switched on. Beside it, the decoder triangle from Episode 18 appears, with its last row lit.

```python
from sentence_transformers import SentenceTransformer

qwen = SentenceTransformer("Qwen/Qwen3-Embedding-0.6B")
print(qwen)                                   # find the pooling layer
q = qwen.encode(["how do vaccines train the immune system"],
                prompt_name="query")          # adds the instruction
d = qwen.encode(passages)                     # documents: plain text
print(qwen.similarity(q, d).topk(3))
```

Let's run a decoder-based embedder on a laptop. Qwen3 Embedding comes in a small version with about six hundred million parameters. [beat]

Print the model, and look for the pooling layer. You should find last-token pooling switched on: the fix from this episode, right there in the configuration. Then we encode a query with the built-in "query" prompt, which adds the task instruction for us, while the documents go in as plain text.

Prediction: compared with the E5 model from episode twenty-six, which has about a hundred million parameters, how much slower is this one per document? [pause]

The notebook measures it. Expect several times slower, sometimes much more, depending on your hardware and your text lengths. Then it compares quality on the same BEIR dataset. Is the gain worth the cost for your use? That's the question from this episode's common mistake, and now you can answer it with your own numbers.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Decoder LLMs can be strong embedders, but causal attention needs fixes: last-token pooling, enabling bidirectional attention, or tricks like echo embeddings. LLMs also generate synthetic training data. And today's families, Gemini Embedding, Qwen3 Embedding, EmbeddingGemma and others, combine big backbones, synthetic data and distillation.

Next: beyond English, beyond short texts, beyond text itself. Multilingual, long-context and multimodal embeddings.

[VISUAL] End screen.

**Sources**

- Wang, L. et al. (2024). Improving Text Embeddings with Large Language Models (E5-Mistral). *ACL*. [arXiv:2401.00368](https://arxiv.org/abs/2401.00368)
- BehnamGhader, P. et al. (2024). LLM2Vec: Large Language Models Are Secretly Powerful Text Encoders. *COLM*. [arXiv:2404.05961](https://arxiv.org/abs/2404.05961)
- Lee, C. et al. (2024). NV-Embed: Improved Techniques for Training LLMs as Generalist Embedding Models. [arXiv:2405.17428](https://arxiv.org/abs/2405.17428)
- Springer, J. et al. (2024). Repetition Improves Language Model Embeddings (echo embeddings). [arXiv:2402.15449](https://arxiv.org/abs/2402.15449)
- Jiang, T. et al. (2023). Scaling Sentence Embeddings with Large Language Models (prompt-based embeddings). [arXiv:2307.16645](https://arxiv.org/abs/2307.16645)
- Muennighoff, N. et al. (2024). Generative Representational Instruction Tuning (GritLM). [arXiv:2402.09906](https://arxiv.org/abs/2402.09906)
- Lee, J. et al. (2025). Gemini Embedding: Generalizable Embeddings from Gemini. [arXiv:2503.07891](https://arxiv.org/abs/2503.07891)
- Zhang, Y. et al. (2025). Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. [arXiv:2506.05176](https://arxiv.org/abs/2506.05176)
- Schechter Vera, H. et al. (2025). EmbeddingGemma: Powerful and Lightweight Text Representations. [arXiv:2509.20354](https://arxiv.org/abs/2509.20354)
- Babakhin, Y. et al. (2025). Llama-Embed-Nemotron-8B: A Universal Text Embedding Model for Multilingual and Cross-Lingual Tasks. [arXiv:2511.07025](https://arxiv.org/abs/2511.07025)
- Akram, M. K. et al. (2026). jina-embeddings-v5-text: Task-Targeted Embedding Distillation. [arXiv:2602.15547](https://arxiv.org/abs/2602.15547) · [model card](https://huggingface.co/jinaai/jina-embeddings-v5-text-small)
- Tao, C. et al. (2025). LLMs are Also Effective Embedding Models: An In-depth Overview. [arXiv:2412.12591](https://arxiv.org/abs/2412.12591)

**Practice:** embed a BEIR subset with EmbeddingGemma or Qwen3-Embedding-0.6B, with and without the recommended query instruction, and compare quality and documents-per-second with `e5-base-v2`.

**Short:** "How to turn a chatbot's brain into a search engine."

---

#### Episode 28 · Multilingual, Long-Context and Multimodal Embeddings

`Target 7–8 min · Module 7`

**By the end, viewers can:** explain how multilingual sentence embeddings are trained (LASER, LaBSE, multilingual E5), the limits of long-context embedding and the fixes for chunking (late chunking, contextual retrieval), and how CLIP builds a shared image–text space.

**Script**

[VISUAL] A query card in Persian script floats onto the Meaning Map and lands next to an English article card and a German article card. Thin lines connect all three.

Ask a question in Persian, and get the best answer from an article written in English... or in German. [beat] For that to work, the question and the answers have to land in the same place, even though they share no words, and not even an alphabet.

[VISUAL] Title sting: “Episode 28”.

So far: mostly English, mostly short texts, and only text. Today we widen the frame. Multilingual embeddings, long documents, and embeddings that put images and words in one space.

[VISUAL] One encoder in the middle; sentences in many languages flow in, and each sentence lands right next to its translations. Labels appear in turn: “LASER · 93 languages”, “LaBSE · 109 languages”.

Multilingual sentence embeddings put sentences from many languages into one space, so that a sentence and its translation get nearly the same vector. [beat]

LASER, from Mikel Artetxe and Holger Schwenk at Facebook, trained a single encoder across ninety-three languages by learning to translate, and used the encoder's output as a language-independent sentence vector. LaBSE, from Fangxiaoyu Feng and colleagues at Google, trained a BERT-style dual encoder on translation pairs with in-batch negatives, the idea from episode twenty-two, across more than a hundred languages. Both became standard tools for finding translated sentence pairs on the web.

[VISUAL] A model card “multilingual-e5-large-instruct” with a small trophy labeled “best public model across languages (MMTEB, 2025)”, standing beside much larger LLM-based model cards.

Today's general-purpose embedders are mostly multilingual from the start. Multilingual E5 extended the E5 recipe to around a hundred languages. And in the broad multilingual evaluation of the MMTEB benchmark, its instruction-tuned large version came out as the best publicly available model across languages at the time of the study, ahead of much larger LLM-based models on that wide view. [pause]

[VISUAL] A fifty-page document beside a small window labeled “512 tokens” that covers only the first page; the rest fades out. The window then grows: “8,192 tokens”, then “32,768 tokens”.

Second: length. Classic BERT-based embedders read at most five hundred and twelve tokens, roughly a page. Anything longer was simply cut off. Newer models stretch this. Jina's second-generation embeddings and BGE-M3 handle about eight thousand tokens, and some recent models go to thirty-two thousand. [beat]

But one vector for a fifty-page document is a blurry summary. So in practice, long documents are split into chunks, and each chunk gets its own vector.

[VISUAL] Chunk 7 reads “It was founded in 1998.”; the company's name sits back in chunk 1, out of reach. Two fixes animate: (a) the whole document passes through a long-context model, and only then are token vectors pooled per chunk; (b) a short generated context line is stapled to the top of each chunk before embedding.

Chunking creates its own problem. A chunk that says "It was founded in nineteen ninety-eight" has lost the company name mentioned three pages earlier. [beat]

Two recent fixes. *Late chunking*, proposed by researchers at Jina AI, runs the whole document through a long-context model first, and only then pools the token vectors into chunk vectors, so every chunk carries context from the whole document. *Contextual retrieval*, described by Anthropic, adds a short, model-written description of where the chunk sits in the document before embedding it.

[VISUAL] CLIP: an image encoder and a text encoder side by side. A batch of image–caption pairs forms the familiar similarity grid, with matching pairs glowing on the diagonal.

Third: images. In two thousand twenty-one, OpenAI's CLIP trained an image encoder and a text encoder together on four hundred million image–caption pairs from the web, with exactly the contrastive objective we know: each image should match its own caption more than every other caption in the batch. [beat]

The result is one shared space for pictures and words. You can search images with text. You can classify an image by comparing it with descriptions like "a photo of a dog", even for categories the model was never explicitly trained to recognize.

[VISUAL] A scanned report page with a chart and a table is embedded directly as an image; a text query lands next to it. A small tag shows two outputs: “single vector” and “multi-vector”.

The newest models embed whole document pages as images, charts and tables included, in the same space as text. Jina's fourth-generation model, for example, offers both single-vector and late-interaction outputs for text and images. [pause]

[VISUAL] A bar chart of quality per language: tall bars for high-resource languages, shorter ones for low-resource languages. “On-screen: Multilingual ≠ equally good everywhere.”

A common mistake: assuming a "multilingual" model is equally good in every language. Quality usually drops for languages with less training data, and for scripts or dialects that are rare on the web. Benchmarks like MMTEB exist precisely to show those gaps. Check your own languages specifically.

[VISUAL] The Notebook, first panel. Three columns of sentence cards, English, German and Persian, in the same order; lines connect each English card to its nearest card in the other columns, teal when correct and red when wrong.

```python
import numpy as np
from sentence_transformers import SentenceTransformer

labse = SentenceTransformer("sentence-transformers/LaBSE")
enc = lambda texts: labse.encode(texts, normalize_embeddings=True)
en, de, fa = enc(english), enc(german), enc(persian)   # same order
for name, other in [("German", de), ("Persian", fa)]:
    found = (en @ other.T).argmax(axis=1)
    print(name, np.mean(found == np.arange(len(en))))
```

Two small experiments: one across languages, and one across modalities. [beat]

The first panel takes fifty English sentences with their German and Persian translations, in the same order. LaBSE embeds all of them into one space. For each English sentence, we find the nearest German sentence and check whether it's the true translation, and then we do the same for Persian.

Before you look: will Persian score as well as German? [pause]

On simple sentences like these, both are often high, but check carefully. If one language scores lower, look at which sentences fail. Long sentences, idioms, names and numbers are the usual suspects. And with only fifty sentences, a single mistake moves the score by two percentage points, so don't over-read small differences.

[VISUAL] The Notebook, second panel. A grid of the viewer's own photo thumbnails; the query card “a dog playing in the snow” lands among them on the Meaning Map, and its three nearest photos lift out.

```python
from PIL import Image

clip = SentenceTransformer("clip-ViT-B-32")
images = clip.encode([Image.open(p) for p in photo_paths])
query = clip.encode(["a dog playing in the snow"])
best = clip.similarity(query, images)[0].topk(3).indices
print([photo_paths[i] for i in best])
```

The second panel uses CLIP, through the same library. We embed a folder of your own photos once, then search them with a sentence: "a dog playing in the snow". No labels, no tags, no captions. Your photos were never paired with any text; the model's shared space does the matching.

Try odd queries: colors, moods, "a blurry photo". Some work surprisingly well. Others fail in revealing ways. CLIP can be confused by counting, by negation, and by text written inside an image. Every one of those failures connects to the limits we'll study in episode thirty-one.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Multilingual embedders map translations to nearby vectors, from LASER and LaBSE to multilingual E5. Long-context models read thousands of tokens, but chunking is still standard, improved by late chunking and contextual retrieval. And contrastive training on image–text pairs, starting with CLIP, built shared spaces for pictures and words.

Next: making embeddings cheap. How can a vector shrink from a thousand numbers to sixty-four, or even to single bits, and still work?

[VISUAL] End screen.

**Sources**

- Artetxe, M. & Schwenk, H. (2019). Massively Multilingual Sentence Embeddings for Zero-Shot Cross-Lingual Transfer and Beyond (LASER). *TACL* 7. [arXiv:1812.10464](https://arxiv.org/abs/1812.10464)
- Feng, F. et al. (2022). Language-agnostic BERT Sentence Embedding (LaBSE). *ACL*. [arXiv:2007.01852](https://arxiv.org/abs/2007.01852)
- Wang, L. et al. (2024). Multilingual E5 Text Embeddings: A Technical Report. [arXiv:2402.05672](https://arxiv.org/abs/2402.05672)
- Enevoldsen, K. et al. (2025). MMTEB: Massive Multilingual Text Embedding Benchmark. *ICLR*. [arXiv:2502.13595](https://arxiv.org/abs/2502.13595)
- Günther, M. et al. (2023). Jina Embeddings 2: 8192-Token General-Purpose Text Embeddings for Long Documents. [arXiv:2310.19923](https://arxiv.org/abs/2310.19923)
- Chen, J. et al. (2024). BGE M3-Embedding. [arXiv:2402.03216](https://arxiv.org/abs/2402.03216)
- Günther, M. et al. (2024). Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models. [arXiv:2409.04701](https://arxiv.org/abs/2409.04701)
- Anthropic (2024). Introducing Contextual Retrieval. [anthropic.com/news/contextual-retrieval](https://www.anthropic.com/news/contextual-retrieval)
- Radford, A. et al. (2021). Learning Transferable Visual Models From Natural Language Supervision (CLIP). *ICML*. [arXiv:2103.00020](https://arxiv.org/abs/2103.00020)
- Jina AI (2025). jina-embeddings-v4: Universal Embeddings for Multimodal Multilingual Retrieval. [jina.ai news](https://jina.ai/news/jina-embeddings-v4-universal-embeddings-for-multimodal-multilingual-retrieval/)

**Practice:** with a multilingual embedder (multilingual E5 or LaBSE), embed 50 English sentences with their German and Persian translations and measure how often each translation is the nearest neighbor; then try CLIP text-to-image search over a small folder of photos.

**Short:** "Ask in Persian, get the answer from an English article."

---

#### Episode 29 · Efficient Embeddings: Matryoshka and Quantization

`Target 7–8 min · Module 7`

**By the end, viewers can:** name the three costs of an embedding system, explain how Matryoshka training makes vectors safe to truncate, describe int8 and binary quantization with rescoring, and say when a distilled or static model is the right choice.

**Script**

[VISUAL] A storage meter fills as document cards pour in: “100 M docs × 1,024 numbers × 4 bytes”. The needle stops at “≈ 410 GB”. Then it drops in three quick steps: “102 GB”, “13 GB”, “3 GB”.

A hundred million documents. Each one stored as a thousand and twenty-four numbers, at four bytes per number. That's about four hundred gigabytes of vectors, and for fast search you want most of it in memory. [beat] By the end of this episode, you'll know how to fit the same collection into about thirteen gigabytes, or even three... and what each step costs you in quality.

[VISUAL] Title sting: “Episode 29”.

Last time, we went multilingual, long and multimodal. Today, we make embeddings cheap: shorter vectors, fewer bits per number, and faster models.

[VISUAL] Three meters side by side: “memory”, “search time”, “encoding time”.

An embedding system costs you in three places. Memory, because every vector has to be stored. Search time, because every comparison touches every dimension. And encoding time, because every document and every query must pass through the model. [beat] Let's shrink all three.

[VISUAL] A 1,024-number bar. Scissors cut it at 256. On an ordinary model, the Meaning Map scrambles and neighbors fly apart. Then a row of nesting dolls opens, and the bar gains nested brackets: 64 ⊂ 128 ⊂ 256 ⊂ 512 ⊂ 1,024.

First: shorter vectors. In an ordinary model, information is spread across all the dimensions. Cut the vector in half, and you damage it badly. [beat]

Matryoshka Representation Learning, from Aditya Kusupati and colleagues in two thousand twenty-two, changes the training. Named after Russian nesting dolls, it asks the model to make the first sixty-four numbers a usable embedding on their own, the first hundred and twenty-eight a better one, and so on, up to the full vector. In practice, you compute the same training loss on several prefixes of the vector, and add those losses together. [beat] The most important information gets packed into the front.

The paper reported embeddings up to fourteen times smaller for image classification at the same accuracy, and up to fourteen times real-world speed-ups for large-scale retrieval.

[VISUAL] An API request card with one highlighted field: “dimensions: 256”. Two bars: “3-large · 256 dims” stands slightly taller than “ada-002 · 1,536 dims”.

The idea caught on fast. In January two thousand twenty-four, OpenAI said its third-generation embedding models were trained this way. Their larger model, shortened to just two hundred and fifty-six dimensions, still beat the previous generation's full fifteen-hundred-dimensional vectors on the MTEB benchmark. Many open models now support truncation too.

[VISUAL] A funnel: a million candidates scanned with short 64-number vectors; the top thousand re-scored with full vectors; the top ten shown.

It also enables a funnel: search everything with short vectors, then re-score only the best candidates with the full ones. [pause]

[VISUAL] A single number “0.7183” in a four-byte box. It snaps onto a ruler with 256 ticks: one byte. Then onto a two-way switch, plus or minus: one bit. Size labels: “32 bits → 8 bits → 1 bit”.

Second: fewer bits per number. That's quantization. [beat]

Scalar quantization to eight-bit integers maps each dimension's typical range, measured on a sample of your embeddings, onto two hundred and fifty-six levels. Four times smaller.

Binary quantization goes all the way: keep only the *sign* of each number. Positive becomes one, negative becomes zero. Thirty-two times smaller. [beat] And comparing two binary vectors means counting the bits that differ, which computers do extremely fast.

[VISUAL] Two-stage search: binary codes find the top candidates in a flash; the full-precision query re-scores them, and the order shuffles slightly. Two gauges: “binary alone ≈ 92.5%”, “with rescoring ≈ 96%”.

Does it still work? In a study by Hugging Face and mixedbread, binary vectors alone kept about ninety-two and a half percent of retrieval performance. Adding a rescoring step, where the full-precision query re-scores the top candidates, brought that to about ninety-six percent, with retrieval up to about forty-five times faster. Eight-bit vectors kept about ninety-seven percent. [beat] Stack these tricks, together with Matryoshka truncation and the product quantization from episode twenty-five, and you get the drops from the opening... trading a little more quality at every step.

[pause]

[VISUAL] A large model box shrinks into a small one, labeled “distillation”. Then the small box turns into the lookup table from Module 2: rows of token vectors. “On-screen: The lookup table is back.”

Third: faster models. We've already met distillation, where small models like EmbeddingGemma learn from much larger embedders. [beat]

But here's a twist that brings us full circle. What's the fastest possible embedding model? A lookup table... just like word2vec. Model2Vec, from MinishLab, distills a sentence transformer into one fixed vector per token. And in early two thousand twenty-five, the Sentence Transformers team trained static models directly, with modern contrastive learning. They reported models a hundred to four hundred times faster on a CPU than common small transformer embedders, while reaching at least eighty-five percent of their quality.

No attention, no context. Just averaged token vectors, trained with everything the field has learned since word2vec.

[VISUAL] Scissors cut an ordinary model's vector; a red warning flashes. Then a truncated Matryoshka vector whose arrow falls short of the unit circle. “On-screen: Truncate trained models only. Re-normalize.”

A common mistake: truncating a model that wasn't trained for it, or forgetting to re-normalize after truncating. A chopped vector no longer has length one, so dot product and cosine stop agreeing. Check the model card, and normalize again.

[VISUAL] The Notebook, first panel. A long vector bar is cut at 768, 256 and 128 numbers; beside each cut, a byte counter ticks down. Then the last bar turns into a strip of single bits and the counter drops again.

```python
from sentence_transformers import SentenceTransformer
from sentence_transformers.quantization import quantize_embeddings

for dim in (768, 256, 128):
    m = SentenceTransformer("google/embeddinggemma-300m",
                            truncate_dim=dim)
    v = m.encode_document(passages, normalize_embeddings=True)
    print(dim, v.nbytes // len(v), "bytes per vector")
b = quantize_embeddings(v, precision="ubinary")    # 1 bit per number
print("binary", b.nbytes // len(b), "bytes per vector")
```

Let's shrink some vectors, and watch the bytes fall. [beat]

The first panel loads EmbeddingGemma three times, each time truncated to fewer dimensions: seven hundred and sixty-eight, two hundred and fifty-six, and a hundred and twenty-eight. Normalization runs after truncation, which avoids this episode's common mistake. Then we print the size of each vector in bytes. Last comes binary quantization: every number becomes one bit, packed eight bits to a byte.

Predict the final size of a hundred-and-twenty-eight-dimensional binary vector. [pause]

Sixteen bytes, down from three thousand and seventy-two for the full vector in standard precision. The notebook measures nDCG at ten at every step, with and without rescoring, so you can see exactly what each saving costs.

[VISUAL] The Notebook, second panel. Two progress bars race across the same stack of passages, one labeled “static” and one labeled “transformer”; the static bar finishes almost instantly.

```python
import time

static = SentenceTransformer(
    "sentence-transformers/static-retrieval-mrl-en-v1", device="cpu")
m = m.to("cpu")                          # same machine, same CPU
for name, encode in [("static", static.encode),
                     ("transformer", m.encode_document)]:
    t = time.time()
    encode(passages)
    print(name, f"{time.time() - t:.1f} s")
```

The second panel races a static model against the transformer, on the same passages and the same CPU. The difference in time is dramatic. Whether the quality is good enough is a question for your own test set, which is exactly the subject of the next episode.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. Matryoshka training makes the front of a vector useful on its own, so you can cut it short. Quantization stores fewer bits per number, with rescoring to win back quality. And distilled or static models make encoding itself fast.

Next, the final module: the state of the art. How do we know which model is best? Benchmarks, leaderboards, and how to read them without being fooled.

[VISUAL] End screen.

**Sources**

- Kusupati, A. et al. (2022). Matryoshka Representation Learning. *NeurIPS*. [arXiv:2205.13147](https://arxiv.org/abs/2205.13147)
- OpenAI (2024). New embedding models and API updates. [openai.com](https://openai.com/index/new-embedding-models-and-api-updates/)
- Shakir, A., Aarsen, T. & Lee, S. (2024). Binary and Scalar Embedding Quantization for Significantly Faster & Cheaper Retrieval. Hugging Face blog. [huggingface.co/blog/embedding-quantization](https://huggingface.co/blog/embedding-quantization)
- Aarsen, T. (2025). Train 400x faster Static Embedding Models with Sentence Transformers. Hugging Face blog. [huggingface.co/blog/static-embeddings](https://huggingface.co/blog/static-embeddings)
- MinishLab (2024). Model2Vec: Distill a Small Fast Model from any Sentence Transformer. Hugging Face blog. [huggingface.co/blog/Pringled/model2vec](https://huggingface.co/blog/Pringled/model2vec)
- Sentence Transformers documentation: [Matryoshka Embeddings](https://sbert.net/examples/training/matryoshka/README.html) and [Embedding Quantization](https://sbert.net/examples/applications/embedding-quantization/README.html)
- Schechter Vera, H. et al. (2025). EmbeddingGemma: Powerful and Lightweight Text Representations. [arXiv:2509.20354](https://arxiv.org/abs/2509.20354)

**Practice:** with a Matryoshka-trained model, measure nDCG@10 on a BEIR dataset at 1,024, 512, 256, 128 and 64 dimensions (re-normalizing each time); repeat with int8 and binary quantization, with and without rescoring, and plot quality against bytes per vector. Finally, time a static model against a small transformer on a CPU.

**Short:** "Shrink your vectors 32 times and keep most of the quality."

---

### Module 8 · The state of the art

---

#### Episode 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard

`Target 7–8 min · Module 8`

**By the end, viewers can:** explain how MTEB turns many task types into tests of embeddings, read nDCG@10 and recall@k, name specialized benchmarks for languages, long documents, code, reasoning and images, and avoid three common leaderboard traps.

**Script**

[VISUAL] A leaderboard of plain bars labeled “Model A” to “Model F”. The camera pulls back to reveal a second board labeled “your data”: the order reshuffles, and Model A drops to fifth.

Every few weeks, a new model claims first place on an embedding leaderboard. [beat] Here's a fact that can save you real money: the model at the top of the board is often *not* the best model for your problem. Today, you'll learn how to read the board... and how to build the one that matters.

[VISUAL] Title sting: “Episode 30”.

Welcome to the final module. We've built embeddings, trained them, and made them cheap. Now: how do we measure them? We'll look at MTEB and its multilingual successor, the specialist benchmarks around them, and the traps.

[VISUAL] A scatter plot: human similarity ratings on one axis, cosine scores on the other. A correlation readout ticks upward: “Spearman ρ”.

For years, sentence embeddings were judged mostly on one kind of test: semantic textual similarity. People rate how similar two sentences are, from zero to five, and we check whether the cosine scores rank the pairs in the same order. [beat] Useful, but narrow. A model that's great at rating sentence pairs isn't necessarily great at search, or at clustering.

[VISUAL] Eight tiles appear one by one, each with a tiny animation: “Retrieval”, “Reranking”, “Classification”, “Clustering”, “Pair classification”, “STS”, “Bitext mining”, “Summarization”. Counters: “58 datasets · 112 languages”.

In two thousand twenty-two, Niklas Muennighoff and colleagues at Hugging Face and Cohere introduced MTEB, the Massive Text Embedding Benchmark: eight task types, fifty-eight datasets, a hundred and twelve languages. [beat] The trick is that every task becomes a test of the embeddings alone. For classification, a simple classifier is trained on top of frozen vectors. For clustering, the vectors are grouped and compared with the true labels. For retrieval, documents are ranked by similarity to each query.

Their headline finding, after testing thirty-three models: no single method dominated across all the tasks.

[VISUAL] A ranked list of ten results with relevance stars. Each position carries a shrinking “discount” bar. A score accumulates, then is divided by the score of the ideal order: “nDCG@10”.

A quick word on the retrieval metric you'll see everywhere: nDCG at ten. Look at the top ten results. Each relevant result earns points, more if it's highly relevant, but the points shrink the further down the list it appears. Then divide by the best possible score, so a perfect ranking gets exactly one. [beat] Recall at k is simpler: of all the relevant documents, what fraction made it into the top k?

[VISUAL] The tile wall expands into a world map where hundreds of small tiles light up: “500+ tasks · 250+ languages”. New tile labels: “instruction following”, “long documents”, “code”.

In two thousand twenty-five came MMTEB, the Massive Multilingual Text Embedding Benchmark, built by a large open community. More than five hundred quality-controlled tasks, in more than two hundred and fifty languages, including newer challenges like instruction following, long-document retrieval and code retrieval. It also introduced smaller, carefully selected benchmarks, so a full evaluation doesn't cost a fortune.

[VISUAL] A shelf of specialist cards: “BEIR · zero-shot”, “MIRACL · 18 languages”, “LongEmbed · long documents”, “CoIR · code”, “BRIGHT · reasoning”, “FollowIR · instructions”, “MIEB · images”.

Around them sits a shelf of specialists. BEIR, from episode twenty-three, for zero-shot retrieval. MIRACL, for search in eighteen languages. LongEmbed for long documents, CoIR for code, BRIGHT for queries that take reasoning, and FollowIR for detailed instructions. And MIEB brings the same idea to image embeddings, with a hundred and thirty tasks.

[pause]

[VISUAL] Three warning signs drop in: “Averages hide”, “Seen the test?”, “Not your data”.

Now, the traps. [beat]

One: averages hide things. An overall score mixes very different tasks. A model can rank first overall and be ordinary at retrieval, which might be the only thing you care about. Look at the column for *your* task.

[VISUAL] A model card's training-data list; a few dataset names match benchmark names and glow orange. A padlock appears over a stack labeled “private test sets”.

Two: has the model seen the test? Many models are trained on the training splits of benchmark datasets, or on very similar data, and that can inflate their scores. The MTEB leaderboard now shows how "zero-shot" each model is. And in late two thousand twenty-five, the MTEB project introduced RTEB, a retrieval benchmark that keeps part of its datasets private, so nobody can train on them.

Three: your data isn't the benchmark. Your domain, your languages, your query style and your document lengths can reshuffle the ranking completely.

[VISUAL] A notebook page fills in: “100 real queries”, “relevant documents marked”, “BM25 baseline”, “recall@10 · nDCG@10”. It replaces the leaderboard from the cold open.

So the most valuable benchmark is a small one you build yourself. A hundred real queries, each with the documents that should come back, and a BM25 baseline. It takes an afternoon, and it answers the question no public leaderboard can.

[VISUAL] Two score cards labeled “MTEB English v1” and “MTEB English v2”, with a “≠” between them. “On-screen: Compare scores on the same benchmark.”

A common mistake: comparing numbers from different benchmark versions or task selections. Scores on the original English MTEB and on its newer version aren't directly comparable, and neither are averages over different subsets. Compare like with like.

[VISUAL] The Notebook. Three task tiles from the MTEB wall light up, “SciFact”, “Banking77” and “STSBenchmark”; as each model finishes, a small score card drops under each tile, and the winning card per tile is outlined.

```python
import mteb

tasks = mteb.get_tasks(tasks=["SciFact", "Banking77Classification",
                              "STSBenchmark"])
for name in ["sentence-transformers/all-MiniLM-L6-v2",
             "intfloat/e5-base-v2"]:
    model = mteb.get_model(name)        # with the model's own prompts
    results = mteb.evaluate(model, tasks=tasks)
    print(name, results)
```

Running MTEB yourself takes a handful of lines. [beat]

We pick three tasks of different types: retrieval on SciFact, sorting banking questions into seventy-seven intents, and the STS benchmark. Then two models: the small MiniLM model, and E5. Loading them through MTEB's own helper matters, because it applies each model's expected prefixes and instructions, so neither is handicapped by formatting, the mistake from episode twenty-six.

Predict before you run it: will the same model win all three tasks? [pause]

Often it won't. One model can lead on retrieval and trail on classification. That's the "no single winner" finding from the MTEB paper, at a scale you can check in a few minutes.

Then comes the most important part of the notebook: your own test set. Fifty queries from your own documents, with the relevant answers marked, scored with the same metrics, plus a BM25 baseline. Compare that ranking with the public one. If they disagree, trust yours.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. MTEB turned eight task types into one embedding benchmark, and MMTEB scaled it to hundreds of tasks and languages. Specialist benchmarks cover languages, length, code, reasoning and images. And leaderboards have traps: averages, contamination, and the gap to your own data.

Next: are there things a single vector can't do, no matter how good the model is? The limits of embeddings, and what the latest surveys say.

[VISUAL] End screen.

**Sources**

- Muennighoff, N., Tazi, N., Magne, L. & Reimers, N. (2023). MTEB: Massive Text Embedding Benchmark. *EACL*. [arXiv:2210.07316](https://arxiv.org/abs/2210.07316)
- Enevoldsen, K. et al. (2025). MMTEB: Massive Multilingual Text Embedding Benchmark. *ICLR*. [arXiv:2502.13595](https://arxiv.org/abs/2502.13595)
- MTEB leaderboard: [huggingface.co/spaces/mteb/leaderboard](https://huggingface.co/spaces/mteb/leaderboard) · code: [github.com/embeddings-benchmark/mteb](https://github.com/embeddings-benchmark/mteb)
- Cer, D. et al. (2017). SemEval-2017 Task 1: Semantic Textual Similarity Multilingual and Crosslingual Focused Evaluation. [ACL Anthology S17-2001](https://aclanthology.org/S17-2001/)
- Järvelin, K. & Kekäläinen, J. (2002). Cumulated Gain-Based Evaluation of IR Techniques. *ACM TOIS* 20(4). [doi.org/10.1145/582415.582418](https://doi.org/10.1145/582415.582418)
- Thakur, N. et al. (2021). BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models. *NeurIPS Datasets and Benchmarks*. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
- Zhang, X. et al. (2023). MIRACL: A Multilingual Retrieval Dataset Covering 18 Diverse Languages. *TACL* 11. [ACL Anthology 2023.tacl-1.63](https://aclanthology.org/2023.tacl-1.63/)
- Zhu, D. et al. (2024). LongEmbed: Extending Embedding Models for Long Context Retrieval. *EMNLP*. [arXiv:2404.12096](https://arxiv.org/abs/2404.12096)
- Li, X. et al. (2025). CoIR: A Comprehensive Benchmark for Code Information Retrieval Models. *ACL*. [arXiv:2407.02883](https://arxiv.org/abs/2407.02883)
- Su, H. et al. (2025). BRIGHT: A Realistic and Challenging Benchmark for Reasoning-Intensive Retrieval. *ICLR*. [arXiv:2407.12883](https://arxiv.org/abs/2407.12883)
- Weller, O. et al. (2024). FollowIR: Evaluating and Teaching Information Retrieval Models to Follow Instructions. [arXiv:2403.15246](https://arxiv.org/abs/2403.15246)
- Xiao, C. et al. (2025). MIEB: Massive Image Embedding Benchmark. *ICCV*. [arXiv:2504.10471](https://arxiv.org/abs/2504.10471)
- MTEB maintainers (2025). Introducing RTEB: A New Standard for Retrieval Evaluation. Hugging Face blog. [huggingface.co/blog/rteb](https://huggingface.co/blog/rteb)

**Practice:** with the `mteb` package, evaluate three models (a small sentence-transformers model, `e5-base-v2` and one LLM-based embedder) on one task from each of three task types. Then build a 50-query test set from your own documents, add a BM25 baseline, and check whether the ranking of the three models changes.

**Short:** "Why the number-one model on the leaderboard might be wrong for you."

---

#### Episode 31 · The Limits of Embeddings and What the Surveys Say

`Target 8–9 min · Module 8`

**By the end, viewers can:** explain the dimension-bound limit on single-vector retrieval shown by the LIMIT study, recognize three practical weak spots (negation, reasoning, exact matches), treat embeddings as sensitive data, and summarize the open directions named by recent surveys.

**Script**

[VISUAL] Fifty small cards, each a person and two things they like: “Mina likes apples and kites.” The query “Who likes apples?” floats above them. An embedding search lights up three wrong cards in red; a keyword search lights up the right two in teal.

Here's a search task a child could do. A list of people, and what each of them likes. The question: "Who likes apples?" [beat] Some of the best embedding models in the world get it wrong. Not because they're badly trained... but because of geometry.

[VISUAL] Title sting: “Episode 31”.

Last time: benchmarks and their traps. Today, the limits. What a single vector can't represent even in principle, where embeddings stumble in practice, a privacy surprise, and where the latest surveys say the field is heading.

[VISUAL] A grid with queries as rows and documents as columns; lit cells mark the documents each query must return, a different combination in every row. A dial labeled “dimensions” sets how many distinct patterns the grid can hold; past that point, cells start to flicker wrong.

In two thousand twenty-five, Orion Weller and colleagues at Google DeepMind and Johns Hopkins asked a clean question. If every query must return its own particular set of top documents, how many different sets can single-vector embeddings produce? [beat] Using results from learning theory, they showed that the answer is limited by the number of dimensions. A vector of fixed size can only express so many different top-k combinations.

[VISUAL] No language model in sight: points are pushed around directly by an optimizer to fit the grid. A curve rises with dimension, with labeled points: “512 → ~0.5 M docs”, “1,024 → ~4 M”, “4,096 → ~250 M”.

Is that just theory? They tested the best possible case: no language model at all, just vectors optimized directly on the test itself. Even then, there's a breaking point. To make every pair of documents retrievable as some query's top two, a five-hundred-and-twelve-dimensional space runs out of room at about half a million documents. A thousand and twenty-four dimensions: about four million. Four thousand and ninety-six: roughly two hundred and fifty million, by extrapolation. [beat] The web is far bigger than that.

[VISUAL] A data card: “50,000 documents · 1,000 queries · 2 answers each”. Recall@100 bars: several embedding models stay low, a multi-vector bar reaches the middle, and a BM25 bar rises near the top.

Then they built a realistic version, called LIMIT: fifty thousand short documents about people and what they like, and a thousand queries like "Who likes apples?", each with two correct answers, arranged so that many different pairs are needed. State-of-the-art embedders struggled to reach even twenty percent recall at a hundred, and training on similar data barely helped. [beat] Meanwhile, BM25 came close to perfect, because its sparse space has a dimension for every word, which makes it enormous. A multi-vector model did much better than single vectors, though it was still far from solving the task.

So the lesson isn't "embeddings are broken." It's that one vector has a finite capacity, and queries that combine arbitrary conditions push right into that limit. [pause]

[VISUAL] Three cards flip over: “not”, “why?”, “#A-7731”.

In everyday systems, three weak spots show up again and again.

[VISUAL] Two documents that differ only by the word “not” land almost on top of each other on the Meaning Map.

Negation. A benchmark called NevIR, also from Weller and colleagues, asked retrievers to rank two documents that differ only by a negation. Most models did no better than random. Cross-encoders did best, then late-interaction models, with single-vector and sparse models last.

[VISUAL] A coding question on the left and the documentation page that answers it on the right, sharing no keywords. A dotted chain of reasoning steps connects them.

Reasoning. On BRIGHT, a benchmark where finding the right document takes real reasoning, the model then leading MTEB dropped from about fifty-nine nDCG at ten on standard retrieval to about eighteen. Adding LLM-written reasoning to the query helped by up to twelve points, and retrievers trained on synthetic, reasoning-heavy queries, like ReasonIR, pushed further.

Exact matches. Product codes, error IDs, rare names and numbers. Here, keyword search is still hard to beat, which is exactly why hybrid search, from episode twenty-three, is standard practice. [pause]

[VISUAL] A vector on the Meaning Map unfolds, step by step, back into the sentence it came from; a person's name inside it is highlighted.

Now, the privacy surprise. Many teams store embeddings in a vector database, believing that vectors are anonymous. In two thousand twenty-three, John Morris and colleagues introduced vec2text, which repeatedly guesses some text, embeds the guess, and corrects it until the embeddings match. It recovered ninety-two percent of thirty-two-token inputs *exactly*, and recovered full names from clinical notes. [beat] Their conclusion: protect embeddings as carefully as the text itself. And the bias we measured in episode thirteen doesn't vanish at the sentence level. Researchers have found similar associations in sentence encoders, though they're harder to measure reliably.

[VISUAL] A shelf of survey cards slides in, each showing only a year and a short topic: “2024 · top MTEB methods”, “2024 · embeddings meet LLMs”, “2025 · LLMs as embedders”, “2025 · role of pretrained LMs”, “2026 · reasoning-intensive retrieval”.

So where is the field heading? Several recent surveys map it. [beat] Hongliu Cao reviewed the methods behind the top MTEB models, and described a fourth era, universal text embeddings, after the count-based, static and contextual eras. Zhijie Nie and colleagues sorted the field into three themes: LLMs that improve embedding training, LLMs used as embedders, and LLMs that help interpret embeddings. Chongyang Tao and colleagues compared the two main routes to LLM embeddings, prompting and fine-tuning, and named the trade-off between efficiency and accuracy as an open challenge. Meishan Zhang and colleagues traced the role of pretrained language models, and listed goals such as ranking integration, safety, bias mitigation and structured information. And a twenty twenty-six survey led by Yiyang Wei focuses entirely on reasoning-intensive retrieval.

[VISUAL] Six signposts along a road: “reasoning & instructions”, “beyond one vector”, “efficiency”, “every language & modality”, “trust”, “honest evaluation”.

Read together, they point the same way. Retrievers that reason and follow instructions. Systems that go beyond one vector, with multi-vector models, sparse vectors, hybrid search and rerankers. Smaller, cheaper models. Wider coverage of languages and modalities. Trust: bias, privacy and interpretability. And evaluation that resists overfitting.

[VISUAL] A “bigger model” button is pressed again and again while a failure light stays red. A router then sends the query to “BM25”, “multi-vector” or “reranker”, and the light turns teal.

A common mistake: expecting a bigger or newer embedder to fix every retrieval failure. Some failures are structural. Route them to keyword search, a multi-vector model or a reranker, and measure the difference.

[VISUAL] The Notebook. A query card with the word “not” highlighted, and two document cards that differ only by “not”. Two pairs of score bars appear, one pair for the bi-encoder and one for the cross-encoder; the bi-encoder's bars are almost the same height.

```python
from sentence_transformers import SentenceTransformer, CrossEncoder

query = "Which medicine does not cause drowsiness?"
docs = ["This medicine causes drowsiness.",
        "This medicine does not cause drowsiness."]   # the right one

bi = SentenceTransformer("all-MiniLM-L6-v2")
print("bi-encoder:", bi.similarity(bi.encode(query), bi.encode(docs)))
ce = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")
print("cross-encoder:", ce.predict([(query, d) for d in docs]))
```

Let's run a tiny version of NevIR ourselves. [beat]

One query: "Which medicine does *not* cause drowsiness?" And two documents that differ by a single word. One says the medicine causes drowsiness; the other says it does not. The second is the right answer.

We score both documents twice: with a small bi-encoder, which compares two separate vectors, and with a cross-encoder, which reads the query and each document together.

Predict: which model will rank the right document first? [pause]

The bi-encoder's two scores will be very close, and it may well pick the wrong one. The cross-encoder has a better chance, because it sees the word "not" in both texts at once. Results vary by model, so the notebook runs twenty pairs like this, plus the small version of LIMIT, with BM25 alongside. Count the wins for each system, and you'll have measured two of this episode's limits yourself.

[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.

Let's recap. A single vector has a capacity limit set by its dimension, and LIMIT exposes it with very simple queries. Negation, reasoning and exact matches are common weak spots. Embeddings can leak the text they came from, so protect them. And the surveys point toward reasoning, hybrid systems, efficiency and trust.

Next: the final episode. We'll put everything together and ship a real embedding system, from choosing a model to fine-tuning it and running it in production.

[VISUAL] End screen.

**Sources**

- Weller, O., Boratko, M., Naim, I. & Lee, J. (2026). On the Theoretical Limitations of Embedding-Based Retrieval. *ICLR*. [arXiv:2508.21038](https://arxiv.org/abs/2508.21038)
- Weller, O., Lawrie, D. & Van Durme, B. (2024). NevIR: Negation in Neural Information Retrieval. *EACL*. [ACL Anthology 2024.eacl-long.139](https://aclanthology.org/2024.eacl-long.139/)
- van den Elsen, C. et al. (2025). Reproducing NevIR: Negation in Neural Information Retrieval. *SIGIR*. [arXiv:2502.13506](https://arxiv.org/abs/2502.13506)
- Su, H. et al. (2025). BRIGHT: A Realistic and Challenging Benchmark for Reasoning-Intensive Retrieval. *ICLR*. [arXiv:2407.12883](https://arxiv.org/abs/2407.12883)
- Shao, R. et al. (2025). ReasonIR: Training Retrievers for Reasoning Tasks. [arXiv:2504.20595](https://arxiv.org/abs/2504.20595)
- Weller, O. et al. (2025). Promptriever: Instruction-Trained Retrievers Can Be Prompted Like Language Models. *ICLR*. [arXiv:2409.11136](https://arxiv.org/abs/2409.11136)
- Morris, J. X., Kuleshov, V., Shmatikov, V. & Rush, A. M. (2023). Text Embeddings Reveal (Almost) As Much As Text. *EMNLP*. [arXiv:2310.06816](https://arxiv.org/abs/2310.06816)
- May, C. et al. (2019). On Measuring Social Biases in Sentence Encoders. *NAACL*. [ACL Anthology N19-1063](https://aclanthology.org/N19-1063/)
- Cao, H. (2024). Recent advances in universal text embeddings: A Comprehensive Review of Top-Performing Methods on the MTEB Benchmark. [arXiv:2406.01607](https://arxiv.org/abs/2406.01607)
- Nie, Z. et al. (2024). When Text Embedding Meets Large Language Model: A Comprehensive Survey. [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)
- Tao, C. et al. (2025). LLMs are Also Effective Embedding Models: An In-depth Overview. [arXiv:2412.12591](https://arxiv.org/abs/2412.12591)
- Zhang, M. et al. (2025). On The Role of Pretrained Language Models in General-Purpose Text Embeddings: A Survey. [arXiv:2507.20783](https://arxiv.org/abs/2507.20783)
- Wei, Y., Song, T., Zhang, S. & Zhao, Y. (2026). A Survey of Reasoning-Intensive Retrieval: Progress and Challenges. *ACL*. [arXiv:2605.00063](https://arxiv.org/abs/2605.00063)

**Practice:** download the small LIMIT set from the authors' repository (linked from the arXiv page) and compare one embedding model, BM25 and a cross-encoder reranker. Then write 20 sentence pairs from your own domain that differ only by a negation, and count how often your embedder ranks the right one first.

**Short:** "A search task a child can do, and top AI embedders fail it."

---

#### Episode 32 · Capstone: Choosing, Fine-tuning and Shipping an Embedding Model

`Target 7–8 min · Module 8`

**By the end, viewers can:** run the full workflow for a real embedding system: define the requirements, build a test set, compare baselines, choose and fine-tune a model, and ship it with versioning, monitoring and privacy safeguards.

**Script**

[VISUAL] The empty Meaning Map from Episode 1. One by one, the motifs of the series fly in and settle around it: Arrow, Window, Grid, Dial, Loop, Library.

Thirty-one episodes ago, we asked how a computer could know that "cat" is closer to "dog" than to "carburetor." [beat] We've come a long way since then. Today, we'll use all of it to build something real.

[VISUAL] Title sting: “Episode 32”.

Here's the project: a search box for a help center with ten thousand articles, in English and German. People type questions, and we must return the right article. Six steps.

[VISUAL] Step card “1 · Define the job”. A checklist fills in: “languages”, “query style”, “document length”, “speed”, “cost”, “where it runs”, “privacy”, “license”.

Step one: define the job before you touch a model. Which languages? Short questions or long ones? How long are the articles? How fast must results appear, and at what cost? Can the data leave your servers, or must the model run on your own machines? And which licenses allow your use? [beat] These answers will rule out half the leaderboard before you start.

[VISUAL] Step card “2 · Build the test”. A notebook page with a hundred query rows, each linked to one or more article IDs. Two metric badges: “recall@10”, “nDCG@10”.

Step two: build your test set first. A hundred real questions from search logs or support tickets, each paired with the articles that answer it. If you don't have logs, write questions yourself, or let a language model draft them, and check every one by hand. [beat] This is the benchmark from episode thirty that really matters.

[VISUAL] Step card “3 · Baselines”. A bar chart builds, marked “illustrative”: “BM25”, “small embedder”, “large embedder”, “hybrid”, “hybrid + reranker”.

Step three: baselines. Start with BM25. Then a small open embedder, and a larger one. Then hybrid search, fusing keyword and dense results with reciprocal rank fusion. Then a cross-encoder reranker on the top candidates. [beat] Quite often, a modest embedder inside a hybrid pipeline with a reranker beats the biggest model on its own. Measure; don't assume.

[VISUAL] Step card “4 · Choose”. A model card zooms in with highlighted fields: “license”, “languages”, “max tokens”, “prefix or instruction”, “pooling”, “Matryoshka dims”, “quantization”.

Step four: choose the model with your test set in one hand and the model card in the other. Check the license, the languages, the maximum input length, the required prefixes or instructions, and whether it supports truncation and quantization. Remember episode twenty-six: a missing prefix can quietly cost you. [pause]

[VISUAL] Step card “5 · Fine-tune, if needed”. Articles flow into a language model that writes questions; a filter drops the bad ones; the pairs feed a training loop with in-batch negatives; mined hard negatives join in, and a few false negatives are caught and discarded. A nesting-doll icon marks the loss.

Step five: fine-tune, but only if the gap is worth it. Without labeled data, borrow the idea behind GPL, InPars and Promptagator: let a language model generate questions for your own documents. Promptagator showed that with no more than eight examples, prompting could create training data good enough for simple dual-encoder retrievers to beat heavily engineered models trained on MS MARCO. [beat]

Then train with the contrastive recipe from episode twenty-two: in-batch negatives plus mined hard negatives, with the false ones filtered out. Wrap the loss in Matryoshka training, and you get vectors you can truncate later. The Sentence Transformers library has all of these building blocks. [beat] And keep checking your held-out test set, including general questions, so you don't fix one problem by creating another.

[VISUAL] Step card “6 · Ship”. Two paths animate. Documents: “chunk” → “embed in batches” → “normalize” → “quantize” → “index (HNSW)”. Queries: “add prefix” → “embed” → “top 100” → “fuse with BM25” → “rerank top 20” → “results”.

Step six: ship it. Documents are chunked, embedded in batches, normalized, optionally quantized, and indexed, for example with HNSW. At query time: add the right prefix, embed, fetch the top hundred approximate neighbors, fuse them with keyword results, rerank the top twenty, and return.

[VISUAL] A tag is stapled to the index: “model · version · prefix · pooling · chunking”. A small dashboard shows three lights: “ANN recall”, “latency”, “test-set score”.

Then run it responsibly. Store the model name, version, prefixes, pooling, normalization and chunking settings next to the index. Monitor approximate-search recall, latency and your test-set score over time. Protect the vector store like the text itself, and when a person's data must be deleted, delete their vectors too. And repeat a bias check with group-swapped queries, like the tests from episode thirteen.

[VISUAL] The Notebook, first panel. A configuration card types in, field by field; when it is complete, it clips itself to the side of an empty index box like a label.

```python
import json, faiss
from sentence_transformers import SentenceTransformer

config = {"model": "intfloat/multilingual-e5-base", "revision": REV,
          "query_prefix": "query: ", "doc_prefix": "passage: ",
          "normalize": True, "chunk_tokens": 256, "overlap": 32}
model = SentenceTransformer(config["model"], revision=REV)
```

Here's the skeleton of the whole system, in three panels. [beat]

The first panel is a configuration, and it comes before anything else. It records the model name, the exact model revision, both prefixes, whether the vectors are normalized, and how the documents are chunked. Then the model is loaded from exactly that revision.

[VISUAL] The Notebook, second panel. Help-center chunks pour into the index box, which fills with glowing points; the box and its label are saved together as two files side by side.

```python
vecs = model.encode([config["doc_prefix"] + c for c in chunks],
                    normalize_embeddings=True)
index = faiss.IndexHNSWFlat(vecs.shape[1], 32)
index.add(vecs)
faiss.write_index(index, "help_center.index")
json.dump(config, open("help_center.index.json", "w"), indent=2)
```

The second panel embeds every chunk with the passage prefix, builds an HNSW index, and saves the index together with its configuration file. Six months from now, when someone asks how this index was made, the answer sits right beside it.

[VISUAL] The Notebook, third panel. The six step cards from this episode line up as a pipeline; a question travels through them, and ten result cards come out the other end.

```python
def search(question, k=10):
    q = model.encode(config["query_prefix"] + question,
                     normalize_embeddings=True)
    _, dense = index.search(q[None, :], 100)
    lexical = bm25_search(question, 100)           # Episode 23
    top = rrf(list(dense[0]), list(lexical))[:20]  # hybrid fusion
    s = reranker.predict([(question, chunks[c]) for c in top])
    return [top[i] for i in s.argsort()[::-1][:k]]
```

The third panel is the search function: the query side of this episode, compressed. Embed the question with the query prefix. Fetch a hundred neighbors from the dense index, and a hundred from BM25. Fuse them. Rerank the top twenty with a cross-encoder. Return the best ten.

Quick check before we move on. If you switch to a newer embedding model next year, which of these files must you rebuild? [pause]

The vector index and its configuration, every single vector. The BM25 index can stay as it is. Keep that answer in mind, because it's exactly the mistake we're about to look at.

The capstone notebook wraps all of this into a small project: your own test set, the baselines, an optional fine-tuning run, and a final table to publish. It's the kind of project you can put in a portfolio.

[VISUAL] Two Meaning Maps from two different models are overlaid; the same word lands in two unrelated places. Red lines join old and new vectors inside one index. “On-screen: New model? Re-embed everything.”

The common mistake: upgrading the model only for new documents. Vectors from different models, or even different versions of the same model, live in different spaces. Mixing them in one index silently breaks search. Change the model, re-embed everything. [pause]

[VISUAL] The whole series in fifteen seconds: one-hot → co-occurrence → PMI and SVD → word2vec, GloVe, fastText → subwords → ELMo and BERT → SBERT and SimCSE → DPR, ColBERT, SPLADE → E5, GTE, BGE → LLM embedders → Matryoshka and quantization → benchmarks and limits. Everything folds back into the Meaning Map.

Let's look back. We started by counting neighbors, compressed the counts into dense vectors, and then learned vectors by prediction. Context made them change with every sentence. Contrastive learning taught them what to pull together and what to push apart. Search taught us speed and scale, and large language models brought new power, at a new cost. [beat] Through all of it, one idea held: meaning, learned from context and contrast, stored as geometry.

Thank you for learning with me. If you'd like a follow-up series, maybe retrieval-augmented generation from end to end, tell me in the comments. [beat] Now go build something.

[VISUAL] End screen with the series playlist.

**Sources**

- Wang, K., Thakur, N., Reimers, N. & Gurevych, I. (2022). GPL: Generative Pseudo Labeling for Unsupervised Domain Adaptation of Dense Retrieval. *NAACL*. [arXiv:2112.07577](https://arxiv.org/abs/2112.07577)
- Bonifacio, L., Abonizio, H., Fadaee, M. & Nogueira, R. (2022). InPars: Data Augmentation for Information Retrieval using Large Language Models. [arXiv:2202.05144](https://arxiv.org/abs/2202.05144)
- Dai, Z. et al. (2023). Promptagator: Few-shot Dense Retrieval From 8 Examples. *ICLR*. [arXiv:2209.11755](https://arxiv.org/abs/2209.11755)
- Aarsen, T. (2024). Training and Finetuning Embedding Models with Sentence Transformers v3. Hugging Face blog. [huggingface.co/blog/train-sentence-transformers](https://huggingface.co/blog/train-sentence-transformers)
- Sentence Transformers documentation: [Training Overview](https://sbert.net/docs/training/overview.html) and [Loss Overview](https://sbert.net/docs/training/loss_overview.html)
- Cormack, G., Clarke, C. & Büttcher, S. (2009). Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods. *SIGIR*. [doi.org/10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114)
- Nogueira, R. & Cho, K. (2019). Passage Re-ranking with BERT. [arXiv:1901.04085](https://arxiv.org/abs/1901.04085)
- Lewis, P. et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *NeurIPS*. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- Morris, J. X. et al. (2023). Text Embeddings Reveal (Almost) As Much As Text. *EMNLP*. [arXiv:2310.06816](https://arxiv.org/abs/2310.06816)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 11 "Information Retrieval and RAG". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

**Practice (capstone project):** on a BEIR dataset such as SciFact or FiQA, or on your own documents: build a 100-query test set; compare BM25, two embedders, hybrid fusion and a cross-encoder reranker; fine-tune the better embedder on LLM-generated questions with in-batch negatives, mined hard negatives and a Matryoshka loss; then quantize and index with HNSW. Report nDCG@10, recall@10, latency and memory in one table, and publish the notebook.

**Short:** "The six-step checklist for shipping semantic search."

---

## 6. Master reading list

Every entry links to an official, archival or publisher source. Licenses are as of November 2026; confirm them in each repository or model card before you redistribute anything (this is not legal advice).

### 6.1 Textbooks and courses

The chapter-by-chapter map is in **Part 4**. Use SLP3 as the spine, Pilehvar & Camacho-Collados for breadth, Manning, Raghavan & Schütze for retrieval, and d2l.ai for runnable code.

### 6.2 Surveys, from foundations to the latest

| Year | Survey | Best for | Episodes |
| --- | --- | --- | --- |
| 2018 | Camacho-Collados & Pilehvar, *From Word to Sense Embeddings: A Survey on Vector Representations of Meaning* (JAIR) · [arXiv:1805.04032](https://arxiv.org/abs/1805.04032) | Sense and multi-prototype embeddings | 14 |
| 2019 | Almeida & Xexéo, *Word Embeddings: A Survey* · [arXiv:1901.09069](https://arxiv.org/abs/1901.09069) | A compact map of count-based and prediction-based word vectors | 3–10 |
| 2019 | Ruder, Vulić & Søgaard, *A Survey of Cross-lingual Word Embedding Models* (JAIR) · [arXiv:1706.04902](https://arxiv.org/abs/1706.04902) | Mapping and joint training across languages | 15 |
| 2020 | Liu, Kusner & Blunsom, *A Survey on Contextual Embeddings* · [arXiv:2003.07278](https://arxiv.org/abs/2003.07278) | ELMo, BERT and their relatives | 17–20 |
| 2020 | Rogers, Kovaleva & Rumshisky, *A Primer in BERTology* (TACL) · [ACL Anthology 2020.tacl-1.54](https://aclanthology.org/2020.tacl-1.54/) | What BERT's layers encode | 19–20 |
| 2024 | Zhao, Liu, Ren & Wen, *Dense Text Retrieval based on Pretrained Language Models: A Survey* (ACM TOIS) · [arXiv:2211.14876](https://arxiv.org/abs/2211.14876) | Architecture, training and indexing of dense retrievers | 23–25 |
| 2024 | Ramesh Kashyap et al., *A Comprehensive Survey of Sentence Representations: From the BERT Epoch to the ChatGPT Era and Beyond* (EACL) · [ACL Anthology 2024.eacl-long.104](https://aclanthology.org/2024.eacl-long.104/) | Supervised and unsupervised sentence embeddings | 16, 21–22 |
| 2024 | Cao, *Recent advances in universal text embeddings: A Comprehensive Review of Top-Performing Methods on the MTEB Benchmark* · [arXiv:2406.01607](https://arxiv.org/abs/2406.01607) | The methods behind top MTEB models | 26–27 |
| 2023–25 | Zhu et al., *Large Language Models for Information Retrieval: A Survey* · [arXiv:2308.07107](https://arxiv.org/abs/2308.07107) | LLMs as query rewriters, retrievers, rerankers and readers | 23–27, 32 |
| 2024–25 | Nie et al., *When Text Embedding Meets Large Language Model: A Comprehensive Survey* · [arXiv:2412.09165](https://arxiv.org/abs/2412.09165) | Three ways LLMs and embeddings interact | 27, 31 |
| 2025 | Tao et al., *LLMs are Also Effective Embedding Models: An In-depth Overview* · [arXiv:2412.12591](https://arxiv.org/abs/2412.12591) | Prompting vs fine-tuning LLM embedders; open challenges | 27, 31 |
| 2025 | Zhang et al., *On The Role of Pretrained Language Models in General-Purpose Text Embeddings: A Survey* · [arXiv:2507.20783](https://arxiv.org/abs/2507.20783) | General-purpose embeddings in the pretrained-LM era; future directions | 26–31 |
| 2026 | Wei, Song, Zhang & Zhao, *A Survey of Reasoning-Intensive Retrieval: Progress and Challenges* (ACL) · [arXiv:2605.00063](https://arxiv.org/abs/2605.00063) | Benchmarks and methods for retrieval that needs reasoning | 31 |

### 6.3 Benchmarks and leaderboards

| Resource | What it measures | Link |
| --- | --- | --- |
| MTEB / MMTEB leaderboard | Text embeddings across task types and languages | [huggingface.co/spaces/mteb/leaderboard](https://huggingface.co/spaces/mteb/leaderboard) |
| `mteb` package | Runs the same tasks (including MIEB for images) on your own machine | [github.com/embeddings-benchmark/mteb](https://github.com/embeddings-benchmark/mteb) |
| RTEB | Retrieval, with private test sets | [huggingface.co/blog/rteb](https://huggingface.co/blog/rteb) |
| BEIR | Zero-shot retrieval across 18 datasets | [github.com/beir-cellar/beir](https://github.com/beir-cellar/beir) |
| BRIGHT | Reasoning-intensive retrieval | [github.com/xlang-ai/BRIGHT](https://github.com/xlang-ai/BRIGHT) |
| LongEmbed | Long-document retrieval | [github.com/dwzhu-pku/LongEmbed](https://github.com/dwzhu-pku/LongEmbed) |
| CoIR | Code retrieval | [github.com/CoIR-team/coir](https://github.com/CoIR-team/coir) |
| ANN-Benchmarks | Speed against recall for approximate search libraries | [ann-benchmarks.com](https://ann-benchmarks.com/) |

### 6.4 Libraries used in the practice notebooks

| Library | Used for | License |
| --- | --- | --- |
| gensim | Training word2vec, fastText and doc2vec | LGPL-2.1 |
| fastText | Subword vectors | MIT |
| scikit-learn | PCA, truncated SVD, t-SNE, k-means, logistic regression | BSD-3-Clause |
| umap-learn | UMAP projections | BSD-3-Clause |
| Hugging Face Transformers | BERT and LLM hidden states | Apache-2.0 |
| Sentence Transformers | Encoding, training losses, Matryoshka, quantization, static models | Apache-2.0 |
| FAISS | Exact, IVF, HNSW and PQ search | MIT |
| hnswlib | Standalone HNSW index | Apache-2.0 |
| Pyserini | BM25 and reproducible retrieval baselines | Apache-2.0 |
| bm25s | Fast BM25 in Python | MIT |
| mteb | Benchmark runner | Apache-2.0 |
| Model2Vec | Distilling static embeddings | MIT |

Vector databases for the capstone: Qdrant (Apache-2.0), Milvus (Apache-2.0), Weaviate (BSD-3-Clause), Chroma (Apache-2.0) and pgvector (PostgreSQL License). Production tools and their licenses are in **3.4**.

### 6.5 Model licenses to check before you ship

| Model family | License at release | Note |
| --- | --- | --- |
| E5 and multilingual-E5 (intfloat) | MIT | Needs "query:" / "passage:" prefixes |
| BGE and BGE-M3 (BAAI) | MIT | |
| Qwen3-Embedding | Apache-2.0 | Query instructions recommended |
| EmbeddingGemma | Gemma Terms of Use | Read the use policy |
| jina-embeddings-v5-text | CC BY-NC 4.0 | Non-commercial license |
| SPLADE models from Naver (Episode 24) | CC BY-NC-SA 4.0 | Non-commercial; on a monetized channel, demo a sparse model whose card allows commercial use |
| GTE-ModernColBERT (LightOn, Episode 24) | Apache-2.0 | |
| all-MiniLM-L6-v2 (sentence-transformers) | Apache-2.0 | Small baseline used in many notebooks |
| CLIP (OpenAI) | MIT | |

Several models near the top of the leaderboards carry non-commercial licenses. For a monetized channel, demonstrate with permissively licensed models.

### 6.6 Practice datasets and licenses

| Dataset | License | Note |
| --- | --- | --- |
| Wikipedia text (for example text8, WikiText) | CC BY-SA | Attribution and share-alike |
| SNLI | CC BY-SA 4.0 | Used for SBERT and SimCSE training |
| Natural Questions | CC BY-SA 3.0 | Used for DPR |
| MS MARCO | Non-commercial research use only | Keep it to optional notebook exercises and read the terms |
| BEIR collection | Varies by dataset | Check each dataset card |
| STS Benchmark | Mixed sources | Check the source datasets |

For on-screen examples, prefer sentences you wrote yourself or permissively licensed text.

### 6.7 Keeping the guide current

- **Last verified:** 28 November 2026.
- **Fast-moving parts:** Episodes 26–31 (model names, leaderboard positions, licenses, benchmark versions). Re-check model cards and the MTEB leaderboard within a week of recording each of them, and say "at the time of recording" in the narration wherever a ranking is mentioned.
- **Links:** run the link check from 3.10 before every upload.
- **New surveys:** search arXiv and the ACL Anthology every six months ("text embedding survey", "dense retrieval survey") and add the ones you adopt to 6.2.
- **Changelog:** keep a CHANGELOG file in the repository; corrections go into the pinned comment and the next recap (3.9, item 9).
- **Yearly update:** consider one extra episode each year, "What changed in embeddings this year", built from the same pipeline.

---

## 7. Glossary

One line per term, with the episode where it is taught. This table is also the source for the repository's glossary page (3.9, item 2).

| Term | Meaning | Episode |
| --- | --- | --- |
| Alignment and uniformity | Two properties of a good contrastive space: matching pairs sit close, and all vectors spread evenly over the sphere | 22 |
| ANN (approximate nearest neighbor) | Search that finds most of the true nearest neighbors while examining a small fraction of the collection | 25 |
| Anisotropy | Vectors crowd into a narrow cone, so almost every pair looks similar | 20 |
| Asymmetric task | Comparing different kinds of text, such as a short query with a long passage | 26 |
| Bi-encoder | Encodes query and document separately, so documents can be embedded in advance | 21, 23 |
| BM25 | Classic keyword ranking based on term frequency, document frequency and document length | 23 |
| BPE (byte-pair encoding) | Builds a subword vocabulary by repeatedly merging the most frequent pair of symbols | 10 |
| Chunking | Splitting long documents into passages that are embedded separately | 28 |
| Contrastive learning | Training that pulls matching pairs together and pushes non-matching pairs apart | 22 |
| Cosine similarity | The cosine of the angle between two vectors; ignores their lengths | 2 |
| Cross-encoder | Reads query and document together and outputs a relevance score; accurate but slow | 21, 23 |
| Dense retrieval | Search by nearest neighbors in an embedding space | 23 |
| Distillation | Training a small model to imitate a larger one | 27, 29 |
| Distributional hypothesis | Words that occur in similar contexts tend to have similar meanings | 1, 3 |
| Dot product | Sum of element-wise products; equals cosine similarity for vectors of length one | 2 |
| Hard negative | A non-relevant item that looks relevant, which makes training more informative | 22 |
| HNSW | A layered graph index for fast approximate search | 25 |
| Hybrid search | Combining keyword and dense results, often with reciprocal rank fusion | 23 |
| In-batch negatives | Using the other examples in a training batch as negatives | 22 |
| InfoNCE | The softmax-based contrastive loss that scores one positive against many negatives | 22 |
| Instruction (for embeddings) | A task description added to the input to select a notion of similarity | 26 |
| IVF (inverted file index) | Cluster the vectors, then search only the clusters nearest the query | 25 |
| Late interaction | Keep one vector per token and score with MaxSim, as in ColBERT | 24 |
| Matryoshka embedding | A vector whose leading dimensions form usable embeddings on their own | 29 |
| Mean pooling | Averaging token vectors into one vector for the whole text | 19, 21 |
| Negative sampling | Approximating the softmax by contrasting real context words with randomly sampled ones | 7 |
| nDCG@10 | Ranking metric that rewards relevant results near the top; a perfect order scores 1 | 30 |
| PMI and PPMI | How much more often two words co-occur than chance would predict; PPMI sets negative values to zero | 3 |
| Product quantization | Compressing vectors by replacing each chunk with the ID of its nearest codebook entry | 25 |
| Quantization (scalar, binary) | Storing each number with fewer bits: an 8-bit integer or a single sign bit | 29 |
| Recall@k | The fraction of relevant items that appear in the top k results | 25, 30 |
| Reciprocal rank fusion (RRF) | Merges ranked lists by adding 1/(k + rank) for each list | 23 |
| Reranker | A second-stage model, often a cross-encoder, that re-scores the top candidates | 23, 32 |
| Skip-gram and CBOW | The two word2vec objectives: predict the context from a word, or a word from its context | 6 |
| SPLADE | Learned sparse vectors over the vocabulary, searched with an inverted index | 24 |
| Static vs contextual embedding | One fixed vector per word, or a vector that depends on the surrounding sentence | 17, 29 |
| Subword | A piece of a word, such as "un", "break" and "able", used to handle rare and new words | 10 |
| SVD and LSA | Matrix factorization that compresses a count matrix into dense vectors | 4 |
| t-SNE and UMAP | Two-dimensional projections for visualization; distances in the plot can mislead | 12 |
| Zero-shot retrieval | Evaluation on datasets or domains the model never saw in training | 23, 30 |
