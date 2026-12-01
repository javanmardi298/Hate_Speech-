# RAG — narration vs. real notebook output (owner review)

The guide's narration was written before the notebooks ran. Where the real output differs, the video shows the
real output; the narration lines below need the owner's decision (re-record, or keep with the hedge).

| Episode | Panel | Narration says | Real output (Lumen Handbook, bge-small-en-v1.5, bm25s) |
|---|---|---|---|
| RAG 7 | 1 | "On the ticket number, both succeed here" | BM25 finds ticket-1182 first; dense top-2 is the two travel policies ("ticket" read as travel ticket). |
| RAG 7 | 2 | The dock entry "should" make the fused top three | Fused top 3: battery-safety, rover-x2-manual, rover-x3-manual. The glossary is dense #1 but scores 0 on BM25, so RRF ranks it 4th. |

Corpus edits made so that the guide's stated traps hold (synthetic data, guide 3.F):
- Glossary: "where a Rover parks" → "in which a Rover parks" (the guide requires it to share no key word with the query).
- Ticket text starts "Support ticket 1182." so BM25 can find the number.
- Price list / shipping FAQ: "robot" → "Rover" / "your order" (wording only; facts unchanged).

Other narration notes:
- RAG 11 panel 1 mentions "the notebook's longer version uses thirty HotpotQA paragraphs". The HotpotQA slice is not part of this build (offline Lumen data only), so that longer version does not exist yet.
- RAG notebooks use a local open model (Qwen3-1.7B, greedy, thinking off) through `llm()`, as the narration allows ("any model works").
- RAG 20 panel 2 says the Lumen gold set "now holds thirty answerable questions". The notebook's gold set has 6 answerable questions (plus a 6-question held-out set with one unanswerable); the printed metrics are computed on those.
