# Changelog

Corrections to the guide and the pipeline. Errata for published episodes also go into the pinned comment and
the next episode's recap (guide 3.9 item 9).

## Guide 1.1 → working copy (28 November 2026)

- **Episode 9, panel 2 (code only, narration unchanged):** with scipy ≥ 1.11, `evaluate_word_pairs(...)[1]` prints a
  `SignificanceResult(...)` object instead of a number. The panel now prints `round(rho, 3)` with
  `rho = ...[1][0]`. Still 10 lines, ≤ 72 characters (rule in 3.10: fix the code, never the narration).

- **Episode 5, panel 2 (code only, narration unchanged):** `lr=1e-3` → `lr=1e-2`. With the default
  `nn.Embedding` initialisation the vectors barely moved at `1e-3` (nearest words to "three" stayed random:
  `ix, confused, struck…` even after 10 epochs). At `1e-2`, one epoch on 1M words of text8 gives
  `five, four, six, eight, seven`, as the narration says.

- **Episode 19, panel 2 (code only):** with `datasets` 5, a column is a `Column` object, which the tokenizer
  rejects. `load_dataset(...)[:]` returns plain lists; the rest of the panel is unchanged.

## Pipeline 1.0 (28 November 2026)

- First version of the tools, notebooks, Remotion motif library and the Episode 1 pilot composition.
