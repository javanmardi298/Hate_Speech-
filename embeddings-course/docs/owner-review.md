# Owner review: decisions, mismatches and reminders

Status on 28 November 2026. Items in **A** block production until you decide. The agent never changes narration
(3.10 rules), so every narration-vs-reality mismatch is listed here instead of being "fixed".

## A. Decisions only the owner can make

### A1. Real code output does not match the narration

Found by actually running the panels (`episodes/epNN/data/handson.json`, pinned `requirements.txt`, CPU).
For each one, either change the narration in the guide (owner), or accept a notebook-side change listed under "Option".

| Ep | Narration says | Real output | Option without touching narration |
| --- | --- | --- | --- |
| 5 | the nearest words to "three" are other numbers | **fixed in code** (`lr=1e-2`, see CHANGELOG): `five, four, six, eight, seven` | none needed; please confirm |
| 6 | the small window "typically" gives other animals for "wolf" | CBOW w=2: `frog, robe, eyed, bearded, pink`; skip-gram w=2: `howlin, halfdan, bionic, eyed, sexy` | the narration hedges; consider "london" or "running" (named in the narration) as the on-screen word, or soften to "sometimes" |
| 8 | "fashion" relates to neither ice nor steam, so its difference should be small | GloVe-100: `fashion  ice 0.32  steam 0.09  diff +0.22` (the largest of the four) | use `glove-wiki-gigaword-300`, or replace "fashion" by a probe you verify; the text8 ratio cell (extras) gives the count-based view |
| 9 | the SVD and skip-gram scores "usually land in the same neighborhood" | `SVD 0.453` vs `skip-gram 0.721` on WordSim-353 (same 5,000 words) | none honest: the gap is real at this corpus size. Suggest narration: "skip-gram usually wins here, but the settings can narrow the gap" |
| 10 | "langauge" should land near "language" | fastText (3 epochs, text8): `('lange', 0.87), ('langmuir', 0.85), …`; "beautifull" → "beautiful" works | raise `epochs=3` to 5–10 in the panel (code only) and re-check, or pick a typo that works |

| 20 | whitening improves the STS-B correlation "often clearly" | average random cosine 0.506 → −0.002 (as narrated), but STS-B Spearman only 0.473 → 0.477 | fit the whitening on more sentences (e.g. 20,000) in the setup and re-check, or soften the sentence |
| 23 | the cross-encoder "often adds a further gain" over the fusion | BM25 0.662, dense 0.648, fusion 0.690, fusion + cross-encoder 0.686 (SciFact nDCG@10) | hedged ("often"), so acceptable; the predicted order otherwise holds |

**Ran here and match the narration:** Ep 1, 2, 3, 4, 5 (after the `lr` fix), 7, 11, 12, 13, 16, 17, 18, 19
(after the `datasets` fix), 24, 31. The Ep 8 count ratios (extras) also reproduce the classic pattern:
solid 3.44, gas 0.20, water 0.88.

**Not run here** (need a GPU, gated models, your photos, or long downloads): 14, 15, 21, 22, 25, 26, 27,
28, 29, 30, 32. Run them on Colab with `tools/run_handson.py` and review the outputs the same way.

### A2. On-screen text over 8 words (3.2 rule 3)

- **Ep 7, scene s01:** “Is ‘quick’ a real neighbor of ‘fox’? Yes / No” (10 words) fails the check.
  Suggestion: “‘quick’ near ‘fox’? Yes / No” (6 words).
- Approve or reject the four exemptions in `config/onscreen_exemptions.json` (token strips in Ep 6, 18, 19 and
  the instruction template in Ep 26).

### A3. Voice

Male narrator (your request): Kokoro `am_michael`, speed 0.8. Measured on full episodes: Ep 1 130.3 wpm
(7:18), Ep 2 129.0 wpm (7:40). Other male voices to try if you want a different sound: `am_fenrir`, `am_puck`,
`bm_george` (British). Re-run `tools/tts.py calibrate` after a change.

### A4. Approvals for Episodes 1 and 2 (review gate 2)

- Topic titles in `episodes/ep01/sections.json` and `episodes/ep02/sections.json` (set `"approved": true`).
- Chapter titles in `episodes/ep01/chapters.json` and `episodes/ep02/chapters.json` (suggested titles filled in).
- Recap labels and thumbnail words at the bottom of `remotion/src/episodes/Ep01.tsx` and `Ep02.tsx`.
- Ep 2 scene s12 still says "In the notebook, change the numbers…". It does not mention the description,
  so it was kept; tell me if every mention of the notebook should go.

### A5. Licenses (3.8, 6.5, 6.6)

| Where | Issue | Suggestion |
| --- | --- | --- |
| Ep 24 panel 1 (on screen) | `naver/splade-cocondenser-ensembledistil` is CC BY-NC-SA 4.0, but the panel shows it on a monetized channel | swap the name for `prithivida/Splade_PP_en_v1` (Apache-2.0, same code); the narration does not name the model |
| Ep 23 and 31 (on screen) | `cross-encoder/ms-marco-MiniLM-L6-v2` is Apache-2.0 but trained on MS MARCO (non-commercial data, 6.6) | acceptable for many creators; to be safe use `BAAI/bge-reranker-base` (MIT). The capstone notebook already does |
| Ep 15 notebook | MUSE dictionaries are CC BY-NC 4.0 | practice only, never on screen (as now) |
| Ep 14 notebook | BBC news text (RealTimeData) | practice only, never on screen (as now) |
| Ep 29 | EmbeddingGemma is gated (Gemma terms) | accept the terms on Hugging Face and log in before running |
| Fonts | Inter, JetBrains Mono (SIL OFL) | fine for video and repository |

### A6. Hands-on panels that cannot run on a laptop CPU

Run these on Colab with a GPU, then commit `episodes/epNN/data/handson.json`:
21 (SBERT on all of AllNLI), 22 (SimCSE on 100,000 sentences), 25 (one million vectors), and comfortably
27, 29, 30. Episode 28 needs a folder of your own photos in `notebooks/assets/photos/` (one dog in snow).
Episode 28's German and Persian translations (`notebooks/data/parallel_en_de_fa.json`) should be checked by a
native speaker.

### A7. Guide inconsistencies

- The table of contents says "7–8 min" for 31 episodes, but the estimate at 130 wpm is 7:22–8:41, and the
  series table says 7–10 minutes. Suggest changing the TOC column to "7–9 min".
- Episode 32 has no Recap card scene (it ends with the whole-series recap instead). The generic renderer handles
  that; confirm it is intended.
- Predict questions whose answer the panel itself does not print: Ep 21, 23 (the numbers come from the notebook
  evaluation), 26, 27, 29. The output area will show the panel's own output (or nothing); the reveal comes from
  the voice. Confirm, or add a short print line to those panels (code only).

### A8. Repository

The course lives in `embeddings-course/` inside the `Hate_Speech-` repository. For viewers, a separate public
repository (for example `embeddings-course`) is clearer; set its URL in `config/channel.json` → `repo_url`
(used by the Colab bootstrap cell and the descriptions).

## B. Reminders and suggestions (things that are easy to forget)

1. **Music bed:** none chosen yet. Put one track in `assets/music/bed.wav` (YouTube Audio Library or another
   royalty-free source) and keep its license in `assets/music/LICENSE.txt`. Ducking is automatic (−24 dB under
   the voice, −18 dB between sentences).
2. **Title sting sound:** the sting is silent until you add `assets/sting.wav`; use the same sound every episode.
3. **GPU and tokens:** a Hugging Face token for gated models; Colab GPU time for A6.
4. **Backups:** renders and audio are not in git (too large). Keep `out/` and `episodes/*/audio/` in cloud
   storage or GitHub release assets.
5. **Shorts (3.8):** each episode lists a Short; a vertical 1080×1920 composition per Short is not built yet. It
   can reuse the motifs with a vertical layout.
6. **Series trailer:** 60–90 s from Ep 1, 6, 11, 22, 27 once those are finished.
7. **Translated subtitles (3.9 item 10):** once the English SRT is final, translate the text only and keep the
   timings (Persian and German were suggested).
8. **Forced alignment (optional):** `whenWord()` estimates word positions by character count. A forced aligner
   (for example WhisperX) would give exact word times for tighter sync inside long sentences.
9. **Fact-check log:** `docs/fact-check-log.md` has one section per episode with the Hands-on results filled in;
   the claims column is filled in while checking (3.5 step 2).
10. **Errata and CHANGELOG:** every guide change goes into `CHANGELOG.md`; pin corrections under the video.
11. **YouTube Studio:** chapters come from the description; add end-screen elements on the right half of the
    end screen (left empty for them); use "Test & compare" for thumbnails.
12. **Leaderboards (Ep 26–31):** re-check model cards and MTEB within a week of recording; say "at the time
    of recording".
13. **Synthetic voice note:** not required by YouTube for a generic narrator, but the description template
    includes one line naming Kokoro; remove it in `config/channel.json` if you record your own voice.
