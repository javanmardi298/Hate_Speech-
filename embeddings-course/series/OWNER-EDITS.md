# Owner edits applied to the LM and RAG guides (1 December 2026)

The channel owner's standing rules from the Embeddings series apply to every series:

1. **No mention of the next video in the closing.** Every closing paragraph that starts with "Next:" (and, in RAG 26, "Next, and last:") was removed from the narration. The recap itself is unchanged. (LM: 22 paragraphs, RAG: 26.)
2. **No reference to the video description.** The sentence "The notebooks, … and every source are linked in the description." was removed from the finales (LM 23, RAG 27).
3. **Opening title, 2–3 topic titles with a 2–3 s pause, sources on the slides and all listed at the end, male voice** — production rules, applied by the tools (no text change).

No other narration text was changed. These rules override bible 3.1 ("Recap and next") for this channel.

## Code fixes for library changes (bible 3.10: fix the code, never the narration)

- **LM 7, panel 1:** in transformers 5 (pinned), `Qwen3Config` has no `rope_theta` attribute; it lives in `rope_parameters["rope_theta"]`. One line added (`theta = …`), panel still within 10 lines / 72 characters.
