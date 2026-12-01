# LM · items for the owner (bible 3.10: "if the narration no longer matches what the code does, stop and flag it")

The narration is never changed by the agent. Where a real Hands-on output differs from what the narration says, the episode is still produced with the real output on screen, and the difference is listed here for the owner to decide (edit the guide, or accept).

| Episode | Panel | Narration says | Real output (pinned environment, 1 Dec 2026) |
| --- | --- | --- | --- |
| 1 | 1 | "Something like lord, my or night" | my 0.042, morrow, 0.027, lord, 0.023, to 0.018, master 0.017 (split on whitespace keeps punctuation: "lord,"; "night" is not in the top 5) |
| 2 | 1 | "'the' and 'on' are cheap" | ' on' 7.55 bits (not cheap); ' the' 3.18 and 0.6 bits |
| 3 | 2 | "york … mostly follows 'of' … Kneser-Ney would rank york much lower" | lord: frequency 930, 319 distinct contexts (34 %); york: frequency 122, 51 distinct contexts (42 %): relative to frequency, "york" follows a *wider* variety (lower-casing and whitespace split: "York," with a comma is a different token) |
| 4 | 2 | "there's 'strawberry', in chunks" | GPT-2 tokenizes " strawberry" (with a leading space) as one token: [' strawberry']. Without the space it is st · raw · berry (shown in the cold open). |
| 5 | 2 | "starts near six bits … guessing uniformly among about sixty-five characters" | starts at 6.63 bits: the complete works contain about 100 distinct characters (log₂ 100 ≈ 6.6); falls to 2.66 bits after 300 steps (matches "two or three") |
| 6 | 2 | "Small models often follow the nearest noun, cabinet, and guess is" | GPT-2 small predicts " are" after "cabinet" (correct); the narration hedges ("often"), so it still holds |
| 11 | 2 | "A small model usually sticks with its prior and answers negative … either way" | Qwen3-0.6B answers "negative" with gold labels and "positive" with flipped labels: it follows the flipped mapping |
- LM 22 panel 1: narration predicts GPT-2 continues the Declaration of Independence "nearly perfectly". Real run: 4 of 16 tokens match (0.25); the ordinary sentence gets 0.0. The direction holds (memorization follows duplication), the magnitude doesn't. The cold-open visual (s01) is a schematic full continuation.
