# Channel Production Bible

**Shared production rules for every course series on the channel**
Version 2.0 · 30 November 2026 · Applies to the series EMB (Embeddings), LM (Language Modeling), RAG (Retrieval-Augmented Generation) and INT (Interpretability)

---

## 0. How to use this bible

This file holds every production rule that is the same for all series: episode structure, visual language, voice, tools, accuracy rules, packaging, policy, the credibility layer and the build spec for the coding agent. Each series has its own course guide with the content: series overview, table of contents, series production notes, textbook map, episodes, reading list and glossary.

**The agent always needs two files:** this bible and one series guide.

- **Numbering.** Sections 3.1–3.10 keep the numbers they had in the Embeddings guide v1.1, so older references such as "see 3.10" still work. Sections 3.11–3.13 are new.
- **Precedence.** A series guide's Part 3 ("Series production notes") may add motifs, pronunciations, notation, an environment and checks. It may not loosen a rule in this bible. If a series note must override a rule, it says "overrides 3.x" and gives the reason. Otherwise, this bible wins.
- **Versioning.** This bible and every guide carry a version number (MAJOR.MINOR) and a date in their header. Changes are listed in 3.13 and in each guide's changelog.

### 0.1 Script notation (canonical)

| Mark | Meaning | Voiced? |
| --- | --- | --- |
| `[VISUAL] …` | What is on screen during the following lines | No |
| `[beat]` | Short silence, 0.3–0.5 s | Silence |
| `[pause]` | Longer silence, 0.8–1.2 s, usually while an animation completes | Silence |
| *italic word* | Gentle emphasis (rewrite or adjust pitch if the TTS ignores it) | Yes |
| `“On-screen: …”` inside a VISUAL line | Exact text to show (never more than 8 words) | No |
| `Evidence badge: established` (or `strong evidence`, `debated`) inside a VISUAL line | Shows the EvidenceBadge for that scene (3.11) | No |
| `Date stamp` inside a VISUAL line | Shows the DateStamp chip "As of <recording month>" (3.6) | No |
| A fenced `python` code block after a `[VISUAL] The Notebook…` line | Code typed into the Notebook panel (3.2, 3.10) | No |

Everything that is not a `[VISUAL]` line, a code block, a heading or a metadata block (**Sources**, **Related**, **Practice**, **Short**, **Check yourself**) is narration and is spoken exactly as written.

### 0.2 Episode block grammar

Every episode in every guide follows this exact shape, so one parser serves all series:

````
#### Episode N · Title
`Target X–Y min · Module M`

**By the end, viewers can:** one sentence listing three or four measurable outcomes.

**Script**

[VISUAL] … (opens a scene)
Narration paragraphs …
[beat] / [pause]
[VISUAL] The Notebook … (a Hands-on scene)
```python
≤ 10 lines, ≤ 72 characters per line
```
… Hands-on narration with one predict question, then [pause] …
[VISUAL] Recap card: the episode's key image shrinks to one side, and three short takeaway labels appear, one per recap sentence.
Three recap sentences, then the next-episode hook.

**Sources**
- Author(s), year. *Title.* Venue or "preprint". [link](https://…)

**Related:** optional pointers to other series, never narrated (3.12)

**Practice:** one task for the module notebook

**Short:** one 30–45 second Shorts idea

**Check yourself:**
1. Q: … — A: …
2. Q: … — A: …

---
````

Module headings are `### Module N · Title` followed by `---`.

---

## 3. Production bible (shared by all series)

### 3.1 Episode structure (use for every episode)

| Time | Segment | What happens |
| --- | --- | --- |
| 0:00–0:25 | Cold open | A question or a surprising picture, with no logo first. The question is answered by the end. |
| 0:25–0:30 | Title sting | 3–4 s animated title with the SeriesBadge. Same sound and motion every episode of the channel. |
| 0:30–1:00 | Recap and promise | One sentence linking to the last episode and one saying what the viewer will understand by the end. |
| 1:00–6:00 | Three beats | Three core ideas, each built visually, each closed with a one-line takeaway. |
| about 6:00 | Common mistake | One misconception and why it is wrong. |
| about 6:30–8:00 | Hands-on | The idea in code. The Notebook panel types a short snippet while the voice explains it; one "predict" question and a 2–3 s countdown; then the real output animates in. A series guide may move this segment for a named episode. |
| last 45 s | Recap and next | Three takeaways in the voice over the Recap card, then the "next episode" hook. |
| final 20 s | End screen | Visual only: next episode and playlist. |

**Not narrated, but part of every episode:** the **Check yourself** block (2–3 questions with answers). It feeds the pinned comment, the module quiz and the flashcard deck (3.11).

### 3.2 Visual language: motion graphics, not slides

**Principles**

1. **One idea per shot.** A shot shows a single change: a dot moves, an arrow appears, a cell lights up.
2. **Build, don't reveal.** Diagrams assemble while the voice explains. Nothing appears that the voice is not talking about.
3. **At most 8 words on screen** at a time, and never full sentences of narration. Labels, numbers and short phrases only. The one exception is code in the Notebook panel: at most 10 lines per panel and 72 characters per line, in a monospace font (JetBrains Mono or IBM Plex Mono) at 30 px or more, with one highlighted line at a time.
4. **Calm pace.** Shots last 3–8 seconds. Use ease-in-out motion. No fast zooms, shakes or meme effects.
5. **Breathing room.** Every 60–90 seconds, a 1–2 second visual-only moment (`[pause]`) lets an idea land.
6. **Math is drawn, not dumped.** Show a formula only when the voice reads its meaning. Build it term by term and color each term to match the thing it describes.
7. **Evidence is visible.** When a scene carries an evidence badge, the badge stays in the top-right corner for the whole scene. The first badge of each episode shows a one-second legend.

These principles follow established multimedia-learning research (coherence, signaling, redundancy, contiguity, segmenting and modality; Mayer, *Multimedia Learning*, 3rd ed., Cambridge University Press, 2021). They are why the narration is never printed on screen and why labels sit next to the things they name.

**Shared motifs** (built once for the whole channel; viewers learn one visual vocabulary across all series):

| Motif | Look | Used for |
| --- | --- | --- |
| The Meaning Map | Dark canvas, items as glowing labeled dots | Any embedding or representation space (2D projection) |
| The Arrow | A vector from the origin, teal | Single vectors, directions, offsets |
| The Window | A rounded frame sliding over a sentence | Context windows, chunks, training examples |
| The Grid | A matrix whose cells light up with values | Co-occurrence, attention, similarity, confusion matrices |
| The Dial | A semicircle gauge (default −1 to 1; any range allowed) | Similarity, scores, metrics |
| The Loop | Three pulsing arrows; labels set per use (default predict → compare → nudge) | Training, agent loops, feedback cycles |
| The Library | Shelves of glowing cards | Document collections and retrieval |
| The Notebook | A dark code panel with a soft border. Lines type in one at a time and the current line glows; the real output animates in beside or below the code | Hands-on segments |
| The Recap card | The episode's key image at small size, with three short takeaway labels | Recaps |
| The Evidence badge | A small pill, top-right: "Established" (solid), "Strong evidence" (half-filled), "Debated" (outline with a split line) | Marking how settled a claim is (3.11) |
| The Date stamp | A small chip under the Evidence badge: "As of Nov 2026" | Tools, leaderboards, model names, anything that changes |
| The Series badge | Series code and episode number, for example "RAG · 07" | Title sting, thumbnail corner, end screen |
| The Stack | A vertical column of layer blocks beside a glowing vertical highway (the residual stream); blocks read from the highway and write back to it | Transformer internals in EMB, LM and INT |

Each series guide lists its own additional motifs in its Part 3. Series motifs are built in the series' motif folder (3.10) and may reuse shared motifs inside them. A motif needed by two or more series is promoted to the shared set, as the Stack was.

**Color palette** (the same for every series; check contrast):

| Role | Hex | Contrast on background |
| --- | --- | --- |
| Background | `#0F1420` | — |
| Primary accent (vectors, the main idea) | `#4FD1C5` | 9.9 : 1 |
| Secondary accent (context, comparison) | `#F6AD55` | 9.7 : 1 |
| Tertiary (second language, second model, second system) | `#B794F4` | 7.5 : 1 |
| Negative or wrong | `#FC8181` | 7.5 : 1 |
| Text | `#F7FAFC` | 17.6 : 1 |
| Muted text and grids | `#718096` | 4.6 : 1 (use at ≥ 36 px only) |

All text colors pass the WCAG 2.2 AA minimum of 4.5 : 1 against the background (computed with the WCAG relative-luminance formula).

**Color-vision check.** A simulation of the four accents (Machado et al. 2009 matrices, full severity) shows that most pairs stay well apart, but three pairs move close: primary vs negative under protanopia (ΔE about 21), secondary vs negative under tritanopia (about 21) and under deuteranopia (about 30). So right vs wrong is **never** shown by color alone. "Wrong" always also gets a ✗ glyph or a crossed-out stroke, and "right" a ✓ glyph. Two systems compared side by side differ in position and shape as well as color.

**Typography:** one sans-serif family for everything (Inter or IBM Plex Sans, both free). LaTeX for formulas. Minimum on-screen text size: 36 px at 1080p.

**Do not:** use slide templates, bullet lists, stock footage, AI-generated photos, screenshots of papers, or copied figures from papers or textbooks. Recreate every diagram yourself and cite the source in a small chip in the bottom-left corner (for example, “Lewis et al., 2020”). Do not show logos of companies or products except as small, factual text labels.

### 3.3 Voice and narration: natural, not robotic

**Option A: your own voice (recommended).** It is the strongest signal of authenticity and costs nothing. Record in a quiet, soft-furnished room, 15–20 cm from the microphone, in short paragraphs. Re-record only the sentence that went wrong.

**Option B: open-source TTS that allows commercial use**

| Model | License | Why use it | Notes |
| --- | --- | --- | --- |
| Kokoro-82M | Apache-2.0 ([model card](https://huggingface.co/hexgrad/Kokoro-82M)) | Very natural English for its size; runs on a laptop CPU | Example voice id in the model card: `af_heart`. Pick one voice for the whole channel and never change it. |
| Chatterbox | MIT ([project page](https://www.resemble.ai/learn/models/chatterbox)) | Emotion "exaggeration" control and a fast Turbo variant | Every output carries an inaudible watermark. Keep exaggeration near the default (about 0.5) and lower `cfg_weight` slightly for slower, calmer delivery ([PyPI notes](https://pypi.org/project/chatterbox-tts/0.1.4/)). |

**Avoid** models whose weights are non-commercial for a monetized channel, for example XTTS-v2 (CPML) or Fish Speech (CC-BY-NC-SA), as listed on the [Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/README.md).

**One voice for the channel.** Use the same voice, engine and speed setting in every series. Viewers move between series, and a stable voice is part of the channel's identity.

**How to keep TTS from sounding mechanical**

1. **Synthesize per sentence or short paragraph**, never a whole script at once.
2. **Insert real silences** at `[beat]` and `[pause]` in the editor. Vary them slightly (0.3, 0.45, 0.4 s…). Identical gaps sound robotic.
3. **Vary sentence length.** The scripts already mix short and long sentences. Do not "clean them up" into uniform sentences.
4. **Read formulas as meaning.** Scripts never say "sigma of u sub o transpose v sub c". They say what it means.
5. **Spell out symbols and numbers for the TTS:** "three hundred dimensions", "ten to the minus five".
6. **Use the pronunciation tables**: the channel table below plus the series table in the guide's Part 3. Most TTS engines accept phonetic respellings in place of the word.
7. **Room tone:** keep 0.5 s of very quiet room tone or a soft music bed under silences so they do not sound like dropouts.
8. **Music:** soft, slow, instrumental, royalty-free (for example the YouTube Audio Library). Duck it 20–25 dB under the voice and fade it out under dense explanations.
9. **Pace:** aim for 125–135 words per minute, a calm teaching pace. Calibrate once for the channel: synthesize (or record) the first three narration paragraphs of the pilot episode, measure the pace, and adjust the engine's speed setting until it lands in that range. Keep the setting fixed for every series.

**Channel pronunciation table** (terms that appear in more than one series; each guide adds its own)

| Term | Say |
| --- | --- |
| arXiv | "archive" |
| LLM / LLMs | "L-L-M" / "L-L-Ms" |
| GPT | "G-P-T" |
| BERT | "burt" |
| GPU | "G-P-U" |
| PyTorch | "pie-torch" |
| NumPy | "num-pie" |
| Colab | "CO-lab" |
| FAISS | "face" |
| softmax | "soft-max" |
| logit / logits | "LOJ-it" / "LOJ-its" |
| et al. | "and colleagues" |

**Audio specifications:** 48 kHz WAV, mono voice. Light noise reduction, a gentle de-esser and compression. Master to about −14 LUFS integrated and −1 dBTP true peak.

### 3.4 Toolchain (free for an individual creator)

| Job | Tool | License or condition |
| --- | --- | --- |
| Math animation (vectors, matrices, formulas) | Manim Community Edition | MIT |
| Layout, typography and timing in code | Remotion (React) or Motion Canvas | Remotion is free for individuals and teams of up to 3 people ([license FAQ](https://www.remotion.dev/docs/license/faq)); Motion Canvas is MIT |
| Charts and data | Python (numpy, matplotlib, plotly), animated in Manim or Remotion | Open source |
| Real data for the visuals | The series' practice notebooks (libraries listed in each guide's Part 6) | Open source; see each guide's license table |
| Voice | Your microphone with Audacity, or Kokoro / Chatterbox | See 3.3 |
| Editing and color | DaVinci Resolve (free version) | Free |
| Subtitles | Export from the script with timings, or align with Whisper | Whisper is MIT |
| Thumbnails | Figma (free tier) or the same Remotion project | Free tier |
| Color-vision simulation | `daltonlens` (Python) or any CVD simulator | Open source |

**Rule for visuals that show real data:** generate them from real models and real datasets in the companion notebooks, so every plotted point is reproducible. Save the model name, version, dataset, date and settings with the data (3.10, Step 3).

### 3.5 Pipeline for each episode

1. **Script lock.** Read the script aloud once and fix anything you stumble over.
2. **Fact check.** Every claim in the script maps to a listed source in the claims ledger (3.11). Open the source and check numbers and names. Run every Hands-on snippet in its notebook and keep the real output.
3. **Expert review** (per module, before voice; 3.11). Apply corrections and record them in the review log.
4. **Voice.** Record or synthesize per paragraph and assemble with real pauses.
5. **Animatic.** Rough boxes and timings on the voice track, before any polish.
6. **Animation.** Build the motifs and the episode-specific scenes.
7. **Edit.** Music bed, sound effects (soft, rare), loudness, color.
8. **Captions.** Upload an edited SRT. Do not rely on auto-captions for technical terms. Add translated subtitles when the English is final (3.11).
9. **QA pass.** Watch on a phone with the sound low. Is every on-screen word readable? Does any shot show something the voice is not saying? Is every evidence badge where the guide puts it?
10. **Upload** with the packaging checklist in 3.7.

### 3.6 Accuracy and citation rules

- **Source tiers:** (1) the official textbooks in the guide's Part 4; (2) the original paper; (3) peer-reviewed surveys, and recent survey preprints that the field cites widely; (4) official documentation, model cards and the authors' own blog posts, only for what they are the primary source of (an API, a license, a release, a method an industry lab published only as a post).
- **Survey-first framing.** Each module's framing is checked against at least one survey or review published in the last 18 months (listed in the guide's Part 6). If the field has moved past a claim in the script, update the script, not just the description.
- **Peer-reviewed or preprint.** In Sources, give the venue (for example "ACL 2024", "NeurIPS 2023") or write "preprint". Never present a single preprint's result as settled; badge it "Debated" or say "one study reports".
- **On screen:** a small citation chip whenever a method, a number or a figure comes from a paper.
- **In the description:** every source with a direct link (arXiv, ACL Anthology, a publisher DOI or an official page).
- **Numbers:** quote the number and its source exactly. If a number varies by setting, say "about" and give the setting. For results from industry posts, say "the authors report".
- **Figures:** never copy. Redraw from the idea and cite.
- **Quotes:** at most one short quote per episode, always attributed.
- **Things that change** (tools, versions, prices, leaderboards, model names, context-window sizes): say "at the time of recording" in the narration and show the Date stamp on screen. Each guide marks these scenes.
- **Contested topics:** present the strongest version of each side, badge the scene "Debated", and say what evidence would settle it.
- **No invented specifics.** If a detail is not in a listed source, it does not go in the script.

### 3.7 YouTube packaging

**Title formula:** curiosity plus a concrete noun, at most about 60 characters, with the series code and episode number at the end. Examples: "Why Your RAG Bot Ignores the Middle of the Context · RAG 11", "Can We Read a Model's Mind? Sparse Autoencoders · INT 14".

**Thumbnail:** one strong visual from the episode (an arrow, a cluster, a grid, a pipeline) and at most 3 words. The Series badge in the same corner on every thumbnail. Same dark background, so the channel is recognizable. File names always carry the series and episode number (for example `rag-ep07_thumbnail.png`).

**Description template**

```
<One-sentence promise of the episode.>

Chapters
00:00 <cold open question>
00:30 <beat 1>
...
Sources (textbooks and papers)
- <Author, year. Title. Venue or preprint.> <direct link>
- ...
Related episodes: <from the Related line, if any>
Practice notebook: <GitHub link to the module notebook>
Series playlist: <link>
Previous: <link> · Next: <link>
Corrections: <none yet | list with timestamps>
How this video was made: <one-line transparency statement, 3.11>
#<series hashtags from the guide>
```

**Upload settings:** category Education; language English; audience "No, it's not made for kids"; chapters from the description; custom thumbnail; edited captions; end screen with "next episode" and the playlist; the video added to the module playlist, the series playlist and the channel's "All courses" playlist.

**Pinned comment:** question 1 of the episode's Check yourself block, without the answer. Reply with the answer after 48 hours.

**Altered or synthetic content:** the animation is clearly unrealistic and does not need disclosure. A generic TTS narrator does not impersonate a real person. If you ever clone a real person's voice, or make something realistic with AI, disclose it. Disclosure does not limit reach or monetization ([YouTube help](https://support.google.com/youtube/answer/14328491)).

### 3.8 Policy and monetization notes

- **Originality:** YouTube accepts recurring formats when each video has its own concept, but not templated content with little educational value ([monetization policies](https://support.google.com/youtube/answer/1311392)). Every episode teaches a different idea with custom visuals and passes human review gates, which meets that bar. Do not reuse whole scenes across episodes or series without new explanation.
- **Long-form watch hours:** watch time from Shorts in the Shorts feed does not count toward the long-form watch-hour threshold ([YPP overview](https://support.google.com/youtube/answer/72851)). The series are long-form on purpose. From 1 February 2027, new applicants need 8,000 qualified watch hours in 12 months (or 20 million qualified Shorts views in 90 days) plus 1,000 subscribers ([Google announcement](https://blog.google/intl/en-mena/product-updates/connect-communicate/new-opportunities-to-earn-and-changes-to-the-youtube-partner-program/)).
- **Shorts as trailers:** cut one 30–45 second insight from each episode (listed per episode) and link it to the full episode with YouTube's "related video" field.
- **Security topics** (prompt injection, data poisoning, extraction attacks): explain mechanisms and defenses at the level of the published papers. Never show a working attack against a real, named product, and never publish payloads that target a live system.

### 3.9 Things you may have forgotten (reminders and suggestions)

1. **One companion repository for the channel**, with one folder per series and one notebook per module, MIT-licensed code and pinned requirements (3.10).
2. **A channel glossary**: every term with a one-line definition, the series and episode where it is taught, and links between series (for example "attention" in EMB 18, LM 6 and INT 8).
3. **Consistent notation across series.** The channel notation card (3.12) is shown once in each series' first episode that uses math; series add symbols in their Part 3.
4. **A shared motif library** built once in Remotion (and Manim for heavy math). New series only add their own motifs.
5. **A claims ledger** per episode (3.11): the claims and the page or section of the source that supports them.
6. **Accessibility:** captions on every video, high-contrast colors, no meaning carried by color alone (3.2).
7. **A recording-day checklist** if you use your own voice: same microphone position, same room, same time of day, and a glass of water.
8. **Version control for scripts:** keep guides in the repository, so corrections are tracked and pinned comments can point to errata.
9. **Errata:** if a mistake is found after upload, pin a correction, add it to the description's Corrections line, and fix it in the next episode's recap. Do not silently delete videos (3.11).
10. **Translated subtitles** (for example Persian and German) widen reach at low cost once the English captions are final.
11. **Community tab:** a quiz post per module built from the Check yourself blocks, and a poll ("Which topic should get a deeper dive?").
12. **Batch production:** write and voice a whole module, then animate it. Switching tasks per episode is slow.
13. **Do not chase leaderboards in the title.** Rankings change monthly; the concepts do not.
14. **Pinned library versions** and **notebook CI**: a scheduled GitHub Actions job runs every Hands-on panel weekly against the pinned environment and opens an issue when output changes or code breaks.
15. **Licenses of the models and datasets you demo** (each guide's Part 6). On a monetized channel, prefer permissive licenses, and check dataset terms, not only model licenses.
16. **LLM output reproducibility:** any panel that calls an LLM records the model, version, temperature, seed and date. Use temperature 0 for demos, and say on screen which model produced the output (OutputChip, 3.10).
17. **Office hours:** a short live Q&A after each module, answering the most common comment questions. It also surfaces errors early.
18. **Flashcards:** export all Check yourself items as an Anki deck per series (3.11).

### 3.10 Build spec for a coding agent (script → voice → code → render)

**Goal:** for each episode, the agent produces `<code>-epNN.mp4`, `<code>-epNN.srt`, `<code>-epNN_description.txt` and `<code>-epNN_thumbnail.png` (for example `rag-ep07.mp4`) from the series guide and this bible. The only manual steps are the owner's review gates. Every output file name carries the series code and the two-digit episode number.

**Repository layout**

```
course-channel/
  bible/channel-production-bible.md    # this file
  tools/                               # shared by all series
    parse_guide.py                     # guide → series/<code>/episodes/epNN/script.json
    tts.py                             # script.json → audio segments + timing.json
    make_srt.py                        # timing.json → <code>-epNN.srt (exact script text)
    make_description.py                # chapters + sources → <code>-epNN_description.txt
    make_quiz.py                       # Check yourself → quiz.md, anki.csv per series
    check_guide.py                     # static checks on a guide (see below)
    check_episode.py                   # automated QA on a built episode (see below)
  series/
    emb/ lm/ rag/ int/                 # one folder per series code
      guide/<series>-course-guide.md   # the series source of truth
      episodes/epNN/
        script.json                    # scenes, segments, on-screen text, code, metadata
        audio/sNN_kNN.wav              # one file per spoken segment
        timing.json                    # start/end of every segment and scene
        data/*.json                    # real data for visuals (from notebooks)
        data/handson.json              # real output of every Hands-on panel + metadata
      notebooks/moduleN.ipynb          # practice notebooks; also produce data/*.json
      requirements.txt                 # exact versions for this series' notebooks
      ledger/epNN.md                   # claims ledger (3.11)
      reviews/moduleN.md               # expert review log (3.11)
  remotion/                            # one React + TypeScript project for the channel
    src/style.ts                       # palette, fonts, sizes from 3.2
    src/motifs/shared/                 # MeaningMap, Arrow, Window, Grid, Dial, Loop,
                                       # Library, Notebook, RecapCard, CitationChip,
                                       # EvidenceBadge, DateStamp, SeriesBadge, Stack,
                                       # OutputChip, TitleSting, EndScreen
    src/motifs/<code>/                 # series motifs listed in each guide's Part 3
    src/episodes/<CODE>EpNN.tsx        # one composition per episode, e.g. RAGEp07
  manim/                               # optional: heavy math or 3D scenes, rendered
                                       # to transparent .mov and imported into Remotion
  out/<code>/                          # final renders
  CITATION.cff  LICENSE-CODE (MIT)  LICENSE-CONTENT (CC BY 4.0)  CHANGELOG.md  ERRATA.md
```

**Step 1 · Parse.** `parse_guide.py --series <code>` splits the guide at each `#### Episode N` heading (grammar in 0.2). Inside **Script**, every `[VISUAL]` line opens a new scene; the narration paragraphs after it belong to that scene. `[beat]` and `[pause]` become silence segments. Text inside “On-screen: …” becomes the scene's on-screen strings. `Evidence badge: …` sets the scene's `evidence` field to one of `established`, `strong`, `debated`. `Date stamp` sets `datestamp: true`. A fenced `python` block after a `[VISUAL] The Notebook…` line is never spoken: it becomes the scene's `code` field, one string per line. The **Sources**, **Related**, **Practice**, **Short** and **Check yourself** blocks are copied as metadata.

```json
{
  "series": "rag",
  "episode": 7,
  "title": "Hybrid Retrieval: BM25, Dense Vectors and Fusion",
  "scenes": [
    {
      "id": "s03",
      "visual": "The Library motif …",
      "onscreen": ["Words or meaning?"],
      "evidence": "established",
      "datestamp": false,
      "segments": [
        {"id": "s03_k01", "type": "speech", "text": "…"},
        {"id": "s03_k02", "type": "silence", "sec": 0.4}
      ]
    },
    {
      "id": "s14",
      "visual": "The Notebook, second panel …",
      "onscreen": [],
      "code": {"language": "python", "lines": ["fused = …", "print(…)"]},
      "segments": [
        {"id": "s14_k01", "type": "speech", "text": "…"},
        {"id": "s14_k02", "type": "silence", "sec": 2.5, "predict": true}
      ]
    }
  ],
  "sources": ["…"],
  "related": ["…"],
  "practice": "…",
  "short": "…",
  "check_yourself": [{"q": "…", "a": "…"}]
}
```

**Step 2 · Voice.** `tts.py` synthesizes each speech segment separately with the channel's one engine, voice and settings (3.3), applies the channel and series pronunciation tables to the TTS input only, and inserts silences with ±15% random variation (`[beat]` 0.3–0.5 s, `[pause]` 0.8–1.2 s). If the owner records their own voice, the files are named by segment id and `tts.py` only measures them. Output: `timing.json` with start and end times for every segment and scene.

**Step 3 · Data.** Real numbers for the visuals come from the notebooks and are saved to `data/*.json`, with the model name, version, dataset, date and settings in each file. Every Hands-on panel is executed in order, in the module notebook, with the pinned `requirements.txt`. Its printed output, trimmed to at most 6 lines, is saved to `data/handson.json` and is what the output area shows. Variables a panel uses but does not define (for example `docs`, `corpus` or `model`) are defined in the notebook, never on screen. LLM calls in panels go through `llm(prompt, **kw)`, a helper defined only in the notebook that calls an OpenAI-compatible endpoint (for example a local Ollama or vLLM server) at temperature 0 by default; `handson.json` records the model, version, temperature, seed and date of every LLM output.

**Step 4 · Compose.** `<CODE>EpNN.tsx` reads `script.json`, `timing.json` and `data/`. Each scene lasts as long as its segments (minimum 3 s). Animations are keyed to segment start times, so an arrow grows exactly while the sentence about it is spoken. All motifs come from `src/motifs`. No episode re-implements a motif.

Timing rules:

- **Show, then tell.** Each scene opens with a 1.0–1.5 s visual-only lead-in before its first speech segment.
- **Notebook scenes.** Code lines type in spread over the scene's speech before its first `[pause]`, and the line being discussed stays highlighted.
- **Predict moments.** A `[pause]` that directly follows a question in a Notebook scene lasts 2–3 s instead of 0.8–1.2 s. The Predict badge with a countdown ring shows during it, and the output animates in when it ends.
- **Recap card labels.** The agent writes the three labels (at most 6 words each) from the recap sentences. They are approved at the animatic gate.
- **Evidence badges** appear with the scene's lead-in and leave with the scene.

**Step 5 · Render.**

```
npx remotion render src/index.ts RAGEp07 out/rag/rag-ep07.mp4 --codec=h264 --crf=18
npx remotion still  src/index.ts RAGEp07-Thumb out/rag/rag-ep07_thumbnail.png
ffmpeg -i narration_mix.wav -af loudnorm=I=-14:TP=-1:LRA=11 narration_mix_norm.wav
```

Video at 1920×1080, 30 fps (60 fps only for fast motion). Audio is narration plus a music bed ducked 20–25 dB under the voice, normalized as above before muxing.

**Step 6 · Captions, description and quiz.** `make_srt.py` writes captions straight from `timing.json` (the exact script text, so no speech recognition is needed). Lines are at most 42 characters, at most 2 lines per caption. `make_description.py` builds chapters from the start time of the first scene of each beat, plus the sources, related episodes and links (template in 3.7). The scripts do not name chapters, so the agent drafts 5–7 chapter titles of at most 5 words each: the cold-open question at 00:00, each beat, Hands-on, and Recap. YouTube needs the first chapter at 00:00, at least three chapters, and each chapter at least 10 seconds long. The owner approves the titles at the animatic gate. `make_quiz.py` collects every Check yourself block into `quiz.md` and an Anki-importable `anki.csv` per series.

**Step 7 · Automated checks.** `check_guide.py` runs on the guide before any production; `check_episode.py` runs on every render. A failed check blocks the render.

| Check | Pass condition |
| --- | --- |
| Guide structure | Episodes numbered 1…N with no gaps; TOC titles and targets match the headings; every episode has all required blocks (0.2); module headings in order |
| Runtime | 7:00–10:30 including end screen. Estimate it from `timing.json` before animating; if it is under 7:00, see the rules below |
| On-screen text | Every string ≤ 8 words; nothing outside the 90% safe area at 1080p. Notebook code: ≤ 10 lines per panel, ≤ 72 characters per line |
| Code | Every Hands-on panel parses, runs without errors in the pinned environment, in order, and its output is in `data/handson.json` |
| Evidence | Every `Evidence badge:` value is one of the three allowed values |
| Check yourself | 2–3 items per episode, each with a question and an answer |
| Cross-series references | Narration refers back only to episodes of the same series or to EMB (3.12); other series appear only in **Related** |
| Silence | No gap > 3 s without voice, except marked `[pause]` beats and the end screen |
| Sync | Every scene's main animation starts within 0.3 s of its segment |
| Loudness | −14 LUFS ±1, true peak ≤ −1 dBTP |
| Sources | Every link returns HTTP 200 or a redirect to the same paper; every source has a venue or "preprint" |
| Captions | SRT covers 100% of narration; text identical to the script |

**Motif component contract** (one React component per motif; all colors and fonts come from `style.ts`)

| Component | Main props | Behavior |
| --- | --- | --- |
| `MeaningMap` | `points: {label, x, y, color?}[]`, `highlight?: string[]`, `links?: [a, b][]` | Points fade in; highlighted labels glow; positions come from `data/*.json` |
| `Arrow` | `from`, `to`, `color`, `label?`, `growAt` | Grows from the origin or from a point, starting at `growAt` |
| `Window` | `tokens: string[]`, `start`, `size` | A rounded frame slides over a token strip |
| `Grid` | `rows`, `cols`, `values`, `highlight?: [r, c][]` | Cells fill with brightness proportional to value |
| `Dial` | `value`, `min = -1`, `max = 1`, `label?` | Needle eases to the value |
| `Loop` | `steps: [string, string, string]` (default predict/compare/nudge), `active` | Three pulsing arrows; the active step glows |
| `Library` | `cards: string[]`, `highlight?: number[]` | Shelves of cards; highlighted cards lift out |
| `Notebook` | `lines: string[]`, `highlightLine`, `output: string[]`, `predict: boolean` | Types lines on cue; shows the Predict badge during a predict pause; then reveals `output` |
| `OutputChip` | `text` (for example "Qwen3-1.7B · temperature 0") | Small chip under the Notebook output whenever it came from a model |
| `RecapCard` | `image`, `labels: [string, string, string]` | Key image shrinks to one side; one label per recap sentence |
| `CitationChip` | `text` (for example “Lewis et al., 2020”) | Small chip, bottom-left, while the cited idea is on screen |
| `EvidenceBadge` | `level: "established" \| "strong" \| "debated"`, `legend?: boolean` | Pill in the top-right corner for the whole scene; legend on the first badge of an episode |
| `DateStamp` | `month` (recording month, from the build date) | Chip under the badge position: "As of Nov 2026" |
| `SeriesBadge` | `series`, `episode` | "RAG · 07"; used by TitleSting, thumbnail and EndScreen |
| `Stack` | `layers`, `active?: number`, `writes?: {layer, label}[]` | Blocks light in order; arrows show reads from and writes to the residual highway |
| `TitleSting` | `series`, `episode`, `title` | 3–4 s, identical motion and sound every episode of the channel |
| `EndScreen` | `next`, `playlist` | 20 s, visual only, leaves space for YouTube end-screen elements |

**Review gates for the owner**

0. **Pilot per series:** build the first episode of a new series end to end, pass every check, and fix that series' motifs and notebooks before producing anything else. Then produce module by module.
1. **Expert review:** scripts of a module are reviewed before voice (3.11).
2. **Module voice check:** before a module is produced, approve one sample paragraph of voice.
3. **Animatic:** a low-resolution render (`--scale=0.5`) of each episode, approved before the full render.
4. **Final watch:** on a phone, with the sound low (3.5, step 9).

**Rules for the agent**

- Never change the narration text, the Check yourself answers or the evidence badges. Only the TTS input may use pronunciation respellings.
- Build each scene from its `[VISUAL]` line. If a line is ambiguous, choose the simplest picture that matches the narration and note the choice in a commit message.
- Never draw something the narration does not mention, and never copy figures from papers.
- Keep style constants only in `src/style.ts`.
- If a Hands-on snippet fails because a library changed, fix the code, never the narration. Keep the panel limits and note the change in the commit message. If the narration no longer matches what the code does, stop and flag it for the owner.
- If an LLM output in a panel differs from the narration's description (for example the narration says "it refuses" and the model answers), keep the recorded output only if it still matches; otherwise try the documented model and settings again, and if it still differs, flag it for the owner. Never edit model output by hand.
- Never pad an episode with silence. If it estimates under 7:00, first use the allowed ranges: lead-ins up to 1.5 s, predict pauses up to 3 s, and a pace down to 125 words per minute. If it is still short, flag it for the owner.
- Never add a source that is not in the guide. If a link is dead, find the same paper's official page (publisher, ACL Anthology, arXiv) and note the change.
- Commit after each episode, and tag a release when a module is finished.

### 3.11 Credibility layer

The channel competes on trust, not on volume. These practices make each claim checkable and each correction visible.

**1. Evidence badges.** Each guide tags scenes whose central claim is not textbook-level, using three levels:

| Level | Meaning | Typical examples |
| --- | --- | --- |
| Established | In the official textbooks or replicated many times; the field does not dispute it | Perplexity as exponentiated cross-entropy; BM25; the transformer architecture |
| Strong evidence | Several independent peer-reviewed results agree, with known limits or conditions | "Lost in the middle" effects; induction heads in small models; compute-optimal scaling within the tested range |
| Debated | Mixed results, active disagreement, or mainly single-lab or preprint evidence | Emergent abilities as sharp jumps; whether sparse autoencoder features are the "true" units; CoT faithfulness in frontier models |

Badges apply to generalizations the narration makes in its own voice (for example, "models use the beginning and the end of a long context best"). A result reported with attribution ("the authors report…") needs no badge unless the narration generalizes from it. Badges describe the state of evidence at the recording date. When the evidence changes, the guide changes (and the errata process applies to published videos).

**2. Claims ledger.** For every episode, `series/<code>/ledger/epNN.md` lists each factual claim (numbers, names, dates, results) with its source and the page, section, table or figure that supports it. The agent pre-fills the ledger with every sentence that contains a number, a proper name or a year; the owner completes the source column during fact check.

**3. Expert review gate.** Before a module is voiced, two external reviewers read its scripts: one researcher who publishes in the area and one practitioner who builds with it. They use a short checklist: (a) any factual error; (b) a key work or counter-result missing; (c) a simplification that would mislead; (d) a badge at the wrong level; (e) code that would not run or that teaches a bad habit. The review log (`reviews/moduleN.md`) records each comment and the change made. With permission, reviewers are credited in the description.

**4. Errata and versioning.** Guides use MAJOR.MINOR versions. A correction that changes a claim bumps MINOR; restructuring bumps MAJOR. For a published video: minor slips go in the pinned comment and the description's Corrections line with a timestamp; an error that changes a core claim also gets a short correction note at the start of the next episode, and, if serious, a corrected re-upload with the old video unlisted and linked to the new one. `ERRATA.md` in the repository lists every correction by series and episode.

**5. Licensing.** Code: MIT. Scripts, guides, diagrams and renders: CC BY 4.0 (anyone may reuse them, including commercially, with attribution). If the owner prefers to forbid commercial reuse, use CC BY-NC 4.0 instead and say so in the description. Music and fonts keep their own licenses.

**6. Citable course.** Add a `CITATION.cff` file to the repository and connect it to Zenodo's GitHub integration, so that every tagged release (one per finished module) gets a DOI. Researchers and teachers can then cite the course.

**7. Check yourself and retrieval practice.** Two or three questions per episode, with answers, written in the guide. Testing yourself improves long-term retention more than rereading (Roediger & Karpicke, 2006, *Psychological Science* 17(3)). Use them for the pinned comment (3.7), a quiz post per module, `quiz.md` in the repository and an Anki deck.

**8. Accessibility.** Captions on every video; palette contrast and color-vision checks as in 3.2; no meaning by color alone; on-screen text never smaller than 36 px.

**9. Multilingual subtitles.** After the English captions are final, add Persian and German subtitles (machine translation, then a human pass). Keep technical terms in English with a translation in parentheses on first use.

**10. Transparency statement.** One line in every description and on the channel's About page: "Scripts are drafted with AI assistance from the cited papers and textbooks, checked claim by claim by the author, and reviewed by independent experts before production. Corrections are listed in the description." Adapt it to the truth for each video; never claim a review that did not happen.

### 3.12 Series registry, release order and cross-series rules

| Code | Series | Guide file | Episodes | Modules | Status |
| --- | --- | --- | --- | --- | --- |
| EMB | Embeddings, Explained | `embeddings-course-guide.md` | 32 | 8 | Guide v1.2 ready |
| LM | Language Models, Explained | `language-modeling-course-guide.md` | 23 | 7 | Guide v1.0 |
| RAG | Retrieval-Augmented Generation, Explained | `rag-course-guide.md` | 27 | 7 | Guide v1.0 |
| INT | Inside the Model: Interpretability, Explained | `interpretability-course-guide.md` | 20 | 6 | Guide v1.0 |

**Release order:** EMB → LM → RAG → INT. EMB builds the vector intuition every later series uses. LM explains the model that RAG augments and INT opens up. RAG is the most practical series; INT is the most research-heavy and benefits most from an audience that already trusts the channel. The order can change: every series is written to stand alone.

**Cross-series references.**

- **Narration** may refer back to episodes of the same series, and to EMB episodes (EMB is always released first), in the form "our Embeddings series, episode 23". It never refers to LM, RAG or INT episodes from another series, so each series still works if the release order changes.
- **Related:** an optional line after Sources points to episodes in any other series (for example "LM 6 · The Transformer LM, Layer by Layer"). It goes into the description, never into the narration.
- **Brief recaps instead of dependencies.** When a series needs an idea taught elsewhere (for example attention in INT), it gives a 20–40 second recap in its own words.

**Channel notation card** (shown in each series' first math episode; series add symbols in their Part 3)

| Symbol | Meaning |
| --- | --- |
| x₁ … x_T | A sequence of tokens of length T |
| V, \|V\| | Vocabulary and its size |
| d | Model or embedding dimension |
| h, hₗ | A hidden state; the hidden state after layer ℓ |
| L | Number of layers |
| θ | Model parameters |
| p_θ(x_t \| x_<t) | Probability of the next token given the previous ones |
| q, d (as text) | A query and a document or passage (retrieval) |
| k | Number of retrieved items (top-k) |
| ℒ | Loss |

### 3.13 Changelog

- **v2.0 · 30 November 2026.** Created from Part 3 of the Embeddings guide v1.1 and generalized for all series. Added: script notation and episode grammar (0.1–0.2); Evidence badge, Date stamp, Related and Check yourself blocks; shared motifs EvidenceBadge, DateStamp, SeriesBadge, Stack and OutputChip; palette contrast figures and color-vision check (3.2); channel pronunciation table (3.3); expert review step (3.5); survey-first, preprint-labeling and contested-topic rules (3.6); new description fields (3.7); security-topics policy (3.8); reminders 14–18 (3.9); multi-series repository, quiz export and new checks (3.10); credibility layer (3.11); series registry, release order, cross-series rules and channel notation card (3.12). The Embeddings-specific parts of the old Part 3 (motif usage, pronunciation table, notation, episode-specific notes) moved to Part 3 of the Embeddings guide v1.2.
