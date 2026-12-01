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
- RAG 23 panel 2: "Friday's change" is implemented as 20-word chunks without titles (baseline: 60-word chunks with titles), dense retrieval, top-2 documents. In a pre-check of retrieval, the change loses the glossary paraphrase question (recall falls), and for the X2 error question it ranks the X3 quick-start copy first but still keeps the X2 manual second. The narration says recall drops "on exactly those [X2/X3] questions"; the real drop is mainly on the paraphrase question. The gate still blocks.
- RAG 27 panel 1: narration says "correct abstention jumps with the grounded prompt". Real run on the 6 held-out questions: recall jumps with hybrid search (0.60 → 1.00) as predicted, but correct-abstention stays at 0.83 for every system except Ep 12 grounded, which drops to 0.67 (it abstained on an answerable question). The narration's hedge ("your numbers may differ in detail") covers it loosely.
- RAG 24 and RAG 27 notebooks were re-run with fp32, 2 threads and a 200-token answer cap (CPU speed); the other RAG notebooks used bf16 and a 320-token cap. Same model and greedy decoding.
- RAG 5 panel 2: narration says that without headers the choice between the X2 and X3 manuals is "close to a coin flip". Real run: the plain chunks already pick rover-x3-manual, and the title-prepended chunks also pick it. The narration's point (titles make the chunk carry its context) still holds, but the "before" case didn't fail here.
- RAG 9 panel 2: the cross-encoder timing printed 65.69 s for 10 pairs, because the notebook ran on a shared 4-core CPU (no GPU) while voice synthesis and rendering ran alongside; on a GPU it is a fraction of a second. The listwise LLM call (Qwen3-1.7B) did not answer in the requested "3 > 1 > 2" format; it explained instead, while picking the battery-safety passage. Narration ("Usually, on a question this clear") stays true; the format failure is visible on screen.
- RAG 10 panel 1: narration says hop 2 finds the firmware 4.2 release notes. Real run: Qwen3-1.7B answered hop 1 with a long markdown explanation (correctly: "firmware mismatch between the new lidar unit and the controller"), so the hop-2 query "fix for <that text>" retrieved ['ticket-1182', 'x3-quickstart-copy'], not firmware-4-2-notes. One-shot result matches the narration (manual and ticket).
- RAG 10 panel 2: narration says the self-ask loop typically searches twice and answers "install firmware 4.2". Real run: the model answered immediately without searching, with an invented explanation (engine control module, fuel pump). This is a clear failure of a small model as a loop driver; consider re-recording that paragraph or keeping it as an honest counter-example.
- RAG 11 panel 1: the guide's code prints `ans[:60]`, which cuts every answer just before the temperature ("The lowest temperature at which a battery may be charged is"). The full answers are in data/llm_log.json. Consider printing `ans[:100]` if the episode is re-recorded.
- RAG 12 panel 2: narration expects the parental-leave question to be judged sufficient and answered "not yet: 20 weeks after 6 months". Real run: Qwen3-1.7B judged it insufficient (False) and answered NOT IN SOURCES, explaining that it couldn't tell whether "6 months of employment" applies. The dental-plan question behaves as predicted (False, NOT IN SOURCES). The narration anticipates a small-model slip on the first question, though it predicts a dropped condition, not an over-cautious abstention.
- RAG 15 panel 1: narration expects CHAT / SIMPLE / COMPLEX for the three questions. Real run (Qwen3-1.7B): SIMPLE for "Thanks, that helped!", COMPLEX for the X2 payload, COMPLEX for the E-217 question.
- RAG 15 panel 2: narration says the 1998 World Cup question escalates (reranker score below threshold). Real run: the router sent it down the COMPLEX path (self-ask), which answered from memory: "The 1998 FIFA World Cup was won by France." The quality gate was never reached. The X2 payload answer is right (120 kg), but it also went down the complex path.
