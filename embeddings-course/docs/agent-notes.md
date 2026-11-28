# Agent notes: how the spec in 3.10 was implemented

Where 3.10 left room for interpretation, these are the choices made. Change them here and in the code together.

## Parsing (Step 1)

- A scene is everything from one `[VISUAL]` line to the next. Scene ids are `s01`, `s02`, …; segment ids `sNN_kNN`.
- `kind` is derived from the VISUAL line: `title_sting`, `notebook` ("The Notebook…"), `recap` ("Recap card…"),
  `end_screen`, otherwise `scene`.
- On-screen strings: text inside “On-screen: …”. Other “quoted” strings in a VISUAL line are kept as `labels`
  (they are on screen too, so the 8-word check covers them).
- `*italic*` emphasis is removed from the spoken text and kept in `emphasis`.
- Between two narration paragraphs a short `para` silence (0.2–0.3 s) is inserted, so the TTS never runs two
  paragraphs together. It is not a `[beat]`.
- **Predict pause:** a `[pause]` that directly follows a question, or a sentence asking the viewer to "predict" or
  "guess", in a Notebook scene. Every episode has exactly one (tested).

## Timing (Step 2)

| Item | Value |
| --- | --- |
| Lead-in before the first speech of a scene ("show, then tell") | random 1.0–1.5 s |
| Title sting | 3.5 s, before the narration of that scene |
| End screen | 20 s, visual only |
| Scene tail after its last segment | 0.3 s |
| Minimum scene length | 3 s |
| `[beat]` / `[pause]` / predict | 0.4 / 1.0 / 2.5 s nominal, ±15 %, clamped to 0.3–0.5 / 0.8–1.2 / 2–3 s |
| Random seed | 1000 + episode number, so re-runs give identical timing |

The `estimate` engine times speech from word count at the calibrated pace, so the runtime can be checked
before any audio exists. `timing.json` from real audio is never overwritten by an estimate.

Every speech segment is trimmed of leading and trailing silence after synthesis, so all gaps come from the
script. A room tone at −60 dBFS is mixed under the narration so silences never sound like dropouts (3.3 item 7).

## Hands-on (Step 3)

- Each panel runs exactly as written in the guide, in module order, in one shared namespace per module
  (like the notebook). Variables a panel uses but does not define come from `notebooks/setup/epNN.py`.
- Setup files can have sections: the top runs before panel 1, `# %% before panel N` runs just before panel N,
  `# %% extras` runs after the last panel (the evaluations the narration promises: "the notebook computes…").
- The output shown on screen: printed lines, progress bars and trainer logs removed, at most 6 lines of at most
  72 characters (longer lines end in "…"; the full output is kept in `output_full`).
- `EMB_QUICK=1` makes a smaller smoke test. Its results go to `handson.quick.json` and are never shown on screen.
- `check_episode.py` rejects a `handson.json` produced with a different `requirements.txt` (hash stored in the file).

## Composition (Step 4)

- `Episode.tsx` renders every scene in a `<Sequence>` placed by `timing.json`. Episode files only add their
  own scenes. Title sting, Notebook panels, recap card and end screen are generic.
- Inside a scene, times come from `useCues()`: `cue("k03")`, `when("phrase")` (start of the segment containing a
  phrase) and `whenWord("phrase")` (estimated position of the phrase inside its segment, by character count;
  replace with word timestamps if a forced aligner is added).
- **Sync check:** because every animation time is derived from `timing.json`, the check is structural: lead-ins
  are 1.0–1.5 s and `EpNN.tsx` has no hard-coded `from={…}` / `durationInFrames={…}` numbers. If a render ever
  exports `out/epNN_cues.json` (`[{scene, segment, sec}]`), the numeric ±0.3 s check runs as well.
- Scenes not yet built render as an `AnimaticPlaceholder` showing the VISUAL direction. The final check fails
  while any placeholder remains.
- Fonts (Inter, JetBrains Mono; SIL OFL) are local files in `remotion/public/fonts`, so renders never depend on
  the network.
- Thumbnail: the key scene's last frame, at most 3 words, the episode badge; a `Composition` rendered at frame 0.

## Episode 1 pilot: choices where the VISUAL line left room

- s02: after the sting, the "list of numbers" the narration defines is shown as a number strip.
- s05: timeline labels alternate above and below the line so each stays readable at 36 px or more.
- s06: the four era bands settle into four equal columns, labeled in text (not color alone, 3.9 item 6).
  The fourth band keeps the VISUAL line's label ("Sentence and retrieval embedders") and lights up when the
  voice says "general-purpose embedders".
- s03/s04: the Meaning Map uses real all-MiniLM-L6-v2 positions (PCA of six words). "dog" and "puppy" land on
  almost the same point, so the motif moves overlapping labels apart and draws a thin leader line.

## Captions and description (Step 6)

- Captions break at sentence or clause ends when possible; time inside a segment is shared by character count.
- Chapter drafts: cold open at 00:00, three beats (body scenes split by time), "A common mistake" (detected from
  the narration), "Hands-on in Python", "Recap and next". The owner rewrites the titles and approves them.
