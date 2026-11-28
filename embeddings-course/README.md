# Embeddings, Explained — production repository

Everything needed to turn `guide/embeddings-course-guide.md` (the single source of truth, v1.1) into
32 finished YouTube episodes: `epNN.mp4`, `epNN.srt`, `epNN_description.txt` and `epNN_thumbnail.png`.
The layout and the steps follow section **3.10** of the guide.

```
guide/                 the guide (source of truth; narration is only ever changed here, by the owner)
config/                series list, pronunciation table, voice settings, channel links, exemptions
tools/                 the pipeline (Python)
  parse_guide.py       Step 1  guide -> episodes/epNN/script.json
  tts.py               Step 2  script.json -> audio/sNN_kNN.wav, narration.wav, timing.json
  run_handson.py       Step 3  runs every Hands-on panel -> data/handson.json (+ data/*.json visuals)
  make_srt.py          Step 6  timing.json -> out/epNN.srt (exact script text)
  make_description.py  Step 6  chapters + sources -> out/epNN_description.txt
  check_episode.py     Step 7  automated checks; a render is rejected if any fails
  build_notebooks.py   notebooks/moduleN.ipynb from the guide + notebooks/setup/
  make_glossary.py     docs/glossary.md from Part 7
episodes/epNN/         script.json, timing.json, chapters.json, data/ (real numbers for the visuals)
notebooks/             module notebooks (Colab-ready), setup/ (notebook-only cells), data/
remotion/              React + TypeScript video project
  src/style.ts         palette, fonts, sizes (the only place for style constants)
  src/motifs/          MeaningMap, Arrow, Window, Grid, Dial, Loop, Library, Notebook, RecapCard,
                       CitationChip, TitleSting, EndScreen (+ Formula, OnScreenText)
  src/episodes/        Episode.tsx (generic renderer), Ep01.tsx (pilot), registry.ts
docs/                  owner review list, agent notes, glossary, fact-check log
tests/                 tests for the tools
out/                   renders, captions, descriptions, check reports
```

## Quick start

```bash
# 1. tools (standard library only)
python3 tools/parse_guide.py --report            # all 32 episodes -> script.json
python3 tools/tts.py --episodes all --engine estimate
python3 tools/check_episode.py --episodes all --stage plan --quiet

# 2. notebooks and real outputs (pinned versions)
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/python tools/run_handson.py --episodes 1-4

# 3. voice (Kokoro needs Python ≤ 3.12; see requirements-tools.txt)
python tools/tts.py calibrate --engine kokoro     # sets the speed for 125–135 words per minute
python tools/tts.py --episodes 1                  # or --engine recorded for your own voice

# 4. video
cd remotion && npm ci && npm run sync
npx remotion studio src/index.ts                  # preview
cd .. && make animatic EP=1                       # review gate 2: half-resolution animatic
make render EP=1 && make captions EP=1 && make description EP=1   # render also masters the audio
make check-final EP=1
```

`make episode EP=n` runs the whole chain. `make test` runs the tool tests and the TypeScript check.

## Review gates (3.10)

0. **Pilot:** Episode 1 end to end first. Its composition (`remotion/src/episodes/Ep01.tsx`) is built;
   it still needs the voice, the music bed and your approval of chapters and recap labels.
1. **Module voice check:** approve one paragraph of voice per module.
2. **Animatic:** `make animatic EP=n`, then approve `episodes/epNN/chapters.json` (set `"approved": true`)
   and the recap labels in `EpNN.tsx`.
3. **Final watch:** on a phone, sound low.

## Status (28 November 2026)

| Part | State |
| --- | --- |
| Parser, timing estimate, captions, description, checks | done, tested (`tests/`) |
| All 32 episodes parsed; plan-stage checks | 31 pass; Ep 7 has one on-screen string over 8 words (owner decision) |
| Hands-on panels executed for real | Ep 1–13, 16–20, 23, 24, 31 (CPU); the rest need a GPU or owner input (`docs/owner-review.md`) |
| Notebooks for modules 1–8 | generated; Colab bootstrap cell included |
| Remotion motif library + Episode 1 pilot | rendered end to end (7:34, Kokoro voice, −14 LUFS); passes every final check except your chapter approval |
| Voice | Kokoro `af_heart` at speed 0.73 = 126.8 wpm on the full Episode 1 (`config/voice.json`) |
| Episodes 2–32 scenes | not built yet: they render as animatics with placeholders until their `EpNN.tsx` exists |

**Read `docs/owner-review.md` first**: it lists the decisions only the owner can make, the places where
the real code output does not match the narration, and the reminders.
