# RAG · Check yourself

## Episode 1 · Why Language Models Need Retrieval

1. **Q:** Name three things a model's parametric memory is bad at.
   **A:** Facts after the training cutoff, private data that was never in training, rare long-tail facts, and saying where a fact came from (any three).

2. **Q:** Why does retrieval tend to help more for rare entities than for famous ones?
   **A:** Famous facts appear many times in pretraining and are learned well; rare facts appear a few times and are poorly memorized, so outside evidence adds the most there (Kandpal et al. 2023; Mallen et al. 2023).

3. **Q:** Does RAG eliminate hallucinations?
   **A:** No. It adds evidence but creates new failure points: retrieval can miss, context can mislead, and the model can ignore or misuse it. Benchmarks such as CRAG still show large error rates.

## Episode 2 · The Research Lineage: REALM, RAG, FiD, RETRO and Atlas

1. **Q:** How can REALM or RAG train a retriever without labeled relevant passages?
   **A:** The retrieved document is treated as a hidden variable; training raises the probability of documents that make the correct output likely (the posterior), so the task loss teaches the retriever.

2. **Q:** What is the difference between RAG-Sequence and RAG-Token?
   **A:** RAG-Sequence uses the same retrieved documents for the whole output; RAG-Token can rely on different documents for different tokens.

3. **Q:** What does "in-context RAG" change compared with the 2020 RAG model?
   **A:** It keeps the language model frozen and simply places retrieved text in its input, with no joint training.

## Episode 3 · Anatomy of a RAG System: Pipelines and Harnesses

1. **Q:** Which stages belong to the offline track, and which to the online track?
   **A:** Offline: load, parse, chunk, embed, index. Online: query, retrieve, assemble, generate, verify, log.

2. **Q:** What does Advanced RAG add to Naive RAG?
   **A:** Pre-retrieval steps such as query rewriting and post-retrieval steps such as reranking and compression.

3. **Q:** What is the evaluation harness?
   **A:** The test questions with known answers, per-station metrics, automated judges checked against humans, traces and regression gates that tell you whether a change helped.

## Episode 4 · Parsing Real Documents: PDFs, Tables and Layout

1. **Q:** Why can't you simply "read the text" of a PDF?
   **A:** A PDF stores glyphs with fonts and coordinates, not paragraphs, reading order or table structure; scanned PDFs may contain only images.

2. **Q:** How does ColPali avoid parsing?
   **A:** It embeds page images with a vision-language model, one vector per patch, and matches query tokens against patches with late interaction.

3. **Q:** Why serialize each table row with the table name and headers?
   **A:** So every row is a self-contained chunk that can be retrieved and understood on its own, instead of a bare value like "monthly".

## Episode 5 · Chunking: Size, Overlap and Context

1. **Q:** What is the trade-off between small and large chunks?
   **A:** Small chunks match precisely but lose surrounding context; large chunks keep context but blur many topics into one vector and add irrelevant text to the prompt.

2. **Q:** What does contextual retrieval add to each chunk?
   **A:** A short model-written note that situates the chunk within its document, prepended before embedding and keyword indexing.

3. **Q:** How does late chunking differ from normal chunking?
   **A:** It embeds the whole document first with a long-context model and pools token vectors per chunk afterwards, so each chunk vector reflects the full document.

## Episode 6 · Metadata, Filters, Access Control and Hierarchies

1. **Q:** When does post-filtering fail?
   **A:** When the filter is selective: most of the top-k results are discarded and too few, or none, remain.

2. **Q:** Why must access control be applied at retrieval time?
   **A:** Anything placed in the model's context can leak through clever questions or injected instructions; restricted text must never reach the model.

3. **Q:** What does RAPTOR build, and why?
   **A:** A tree of recursive cluster summaries from chunks up to an overview, so both detailed and high-level questions can match a node at the right level.

## Episode 7 · Hybrid Retrieval: BM25, Dense Vectors and Fusion

1. **Q:** What three ingredients does BM25 combine?
   **A:** Word rarity (IDF), term frequency with diminishing returns, and document-length normalization.

2. **Q:** Why does reciprocal rank fusion use ranks instead of scores?
   **A:** BM25 scores and cosine similarities are on different, uncalibrated scales; ranks are comparable without normalization.

3. **Q:** How should you choose the number of first-stage candidates?
   **A:** Measure recall at different depths on a test set and pick the depth where recall stops improving, since later stages handle precision.

## Episode 8 · Query Understanding: Rewriting, HyDE, Step-Back and Routing

1. **Q:** Why can HyDE retrieve well even if its hypothetical passage contains wrong facts?
   **A:** The fake passage shares the vocabulary and form of real answer documents, so its embedding lands near them; wrong details rarely move it far.

2. **Q:** What is a risk of rewriting every query with a model?
   **A:** Extra latency and cost, and drift: the rewrite can drop constraints such as a year, a product or a negation.

3. **Q:** What does a router decide?
   **A:** Which source or index a query should go to, or whether to retrieve at all.

## Episode 9 · Reranking: Cross-Encoders and LLM Rerankers

1. **Q:** Why can't a cross-encoder be used as the first stage?
   **A:** It needs a full model pass for every query-passage pair, which is far too slow over a whole collection; passages can't be encoded in advance.

2. **Q:** What is listwise reranking?
   **A:** Giving a model the whole numbered list of candidates and asking it to output the best order, often with a sliding window for long lists.

3. **Q:** How do you choose how many candidates to rerank?
   **A:** Measure first-stage recall at increasing depths and rerank up to the depth where recall stops improving, within the latency budget.

## Episode 10 · Multi-Hop Questions: Iterative Retrieval with Self-Ask and IRCoT

1. **Q:** What is a bridge in a multi-hop question?
   **A:** A fact found in the first document that is needed to form the query for the second document.

2. **Q:** Why doesn't raising k usually fix multi-hop failures?
   **A:** The second-hop document resembles the bridge, not the question, so it often isn't in the top results at any reasonable k; extra passages mainly add noise.

3. **Q:** What does IRCoT do at each step?
   **A:** It uses the latest chain-of-thought sentence as the next retrieval query and adds the retrieved passages before generating the next sentence.

## Episode 11 · Building the Context: Lost in the Middle, Noise and Compression

1. **Q:** What is the "lost in the middle" effect?
   **A:** Models use information at the beginning and end of a long context better than information in the middle, giving a U-shaped accuracy curve by position.

2. **Q:** Which distractors hurt most?
   **A:** Related but wrong passages (hard negatives), such as the wrong product's manual or an outdated policy, because they look relevant.

3. **Q:** Why order the best passage first and the second best last?
   **A:** Attention is strongest at the two ends of the context, so the most useful evidence goes where the model is least likely to miss it.

## Episode 12 · Grounded Answers: Prompting, Abstention and Sufficient Context

1. **Q:** What does "sufficient context" mean?
   **A:** The context, as given, contains enough information to answer the question, regardless of whether individual passages look relevant.

2. **Q:** What do strong models tend to do when the context is insufficient?
   **A:** Answer anyway instead of abstaining; sometimes correctly from memory, often incorrectly.

3. **Q:** How do models tend to handle evidence that conflicts with their memory?
   **A:** They are highly receptive to coherent, convincing external evidence, but show confirmation bias when the evidence is mixed.

## Episode 13 · Citations and Attribution: Making Every Claim Checkable

1. **Q:** When is a statement attributable to a source in the AIS sense?
   **A:** When a generic reader would agree that, according to the source, the statement is true: full support, not mere relatedness.

2. **Q:** What is the difference between citation recall and citation precision?
   **A:** Recall: are statements fully supported by their citations? Precision: is each citation relevant and needed?

3. **Q:** Why is "quote first" easy to verify?
   **A:** Quotes must appear word for word in the source, so they can be checked by string matching before the answer is written from them.

## Episode 14 · Training for RAG: RA-DIT, Self-RAG, RAFT and Fine-Tuning

1. **Q:** What two things does RA-DIT fine-tune?
   **A:** The language model, to use retrieved passages better, and the retriever, to return passages the language model finds most helpful.

2. **Q:** Why does RAFT sometimes leave the golden document out of the context?
   **A:** So the model also learns domain knowledge and doesn't rely on always finding the answer in context, which makes it more robust.

3. **Q:** What did Gekhman et al. find about fine-tuning on new knowledge?
   **A:** Examples with new facts are learned slowly, and as they are learned, the model's tendency to hallucinate increases.

## Episode 15 · Adaptive Retrieval: When and How Much to Retrieve

1. **Q:** What signal does FLARE use to decide when to retrieve?
   **A:** Low-probability words in the model's draft of its next sentence; the draft becomes a query and the sentence is regenerated with retrieved evidence.

2. **Q:** How does Adaptive-RAG choose a strategy?
   **A:** A small classifier predicts whether a question needs no retrieval, one retrieval or a multi-step strategy.

3. **Q:** Why is the model's stated confidence a weak routing signal?
   **A:** Verbalized confidence tends to be overconfident; measurable signals such as retrieval scores and sufficiency checks are more reliable.

## Episode 16 · GraphRAG and Structured Knowledge

1. **Q:** What is a global, or sensemaking, question?
   **A:** A question whose answer depends on the whole corpus, such as recurring themes, rather than on a few passages.

2. **Q:** How does GraphRAG answer a global question?
   **A:** Map-reduce over community summaries: each summary yields a partial answer, and the partial answers are merged.

3. **Q:** What did controlled comparisons of RAG and GraphRAG find?
   **A:** They are complementary: plain RAG is better on fine-grained details, GraphRAG on diverse summaries, and gaps shrink when retrieved text is matched.

## Episode 17 · Agentic RAG: Tools, Loops and the Agent Harness

1. **Q:** What makes a RAG system agentic?
   **A:** The model, not fixed code, decides which tools to call, with what arguments, and when to stop.

2. **Q:** Name three context-engineering tactics.
   **A:** Any three of: compact tool results, just-in-time loading of content by reference, compaction of history, structured notes outside the context, sub-agents with clean contexts.

3. **Q:** When is a fixed workflow better than an agent?
   **A:** When the steps are predictable: workflows are cheaper, faster and easier to test; agents pay off only when steps can't be known in advance.

## Episode 18 · Deep Research Agents and Search-Trained Models

1. **Q:** What are the five roles in a typical deep research agent?
   **A:** Planner, searcher, reader, reflector and writer.

2. **Q:** Why does Search-R1 mask retrieved text out of the training loss?
   **A:** So the model learns when and what to search, rather than learning to generate the retrieved passages themselves.

3. **Q:** What does BrowseComp measure?
   **A:** The ability of browsing agents to find hard-to-find information whose answers are easy to verify.

## Episode 19 · Long Context versus RAG

1. **Q:** What did RULER show about long-context models?
   **A:** Performance degrades with length on tasks harder than needle-in-a-haystack, and about half of the models claiming 32K or more were satisfactory at 32K.

2. **Q:** How does Self-Route decide between RAG and long context?
   **A:** It tries RAG first and lets the model judge whether the retrieved chunks suffice; if not, it falls back to long context.

3. **Q:** Name two practical advantages of RAG over long context besides cost.
   **A:** Any two: scales beyond the window, fresher answers, per-user access control, easier debugging of what was used, lower latency.

## Episode 20 · What to Measure: A Map of RAG Evaluation

1. **Q:** If the only relevant document is ranked third, what are recall@3, MRR and nDCG@3?
   **A:** Recall@3 = 1, MRR = 1/3, nDCG@3 = 1/log₂(4) = 0.5.

2. **Q:** How does eRAG label a retrieved document's relevance?
   **A:** By giving the generator that document alone and checking whether the resulting answer is correct.

3. **Q:** How can an answer be faithful but wrong?
   **A:** It can accurately reflect a retrieved passage that is itself wrong or outdated; faithfulness checks support by the context, not truth.

## Episode 21 · Building an Evaluation Set: Benchmarks and Golden Data

1. **Q:** Name two of RGB's four abilities.
   **A:** Any two of: noise robustness, negative rejection, information integration, counterfactual robustness.

2. **Q:** What biases do synthetic test questions tend to have?
   **A:** They reuse the source chunk's wording, which flatters retrieval, and are usually answerable from a single chunk, which hides multi-hop failures.

3. **Q:** Why use a paired test when comparing two systems?
   **A:** Evaluating both on the same questions removes variation between questions, so smaller real differences can be detected with the same number of questions.

## Episode 22 · LLM-as-a-Judge: RAGAS, ARES and Their Biases

1. **Q:** Name three biases of LLM judges.
   **A:** Position bias, verbosity bias and self-preference (self-enhancement).

2. **Q:** How does RAGAS compute faithfulness?
   **A:** It splits the answer into statements and checks each against the retrieved context; the score is the share of supported statements.

3. **Q:** What does prediction-powered inference add to judge-based evaluation?
   **A:** It uses a small human-labeled set to estimate and remove the judge's bias, giving valid and narrower confidence intervals.

## Episode 23 · The Evaluation Harness in Practice: CI, Tracing and Monitoring

1. **Q:** Why record the full configuration with every evaluation run?
   **A:** So results are reproducible and differences can be traced to a specific change in models, prompts, chunking, retrieval settings or index version.

2. **Q:** What does a RAG trace typically record?
   **A:** Timed spans for each step, such as the rewritten query, retrieved ids and scores, prompt and token counts, model name and latency, and judge results.

3. **Q:** What happens in the error-analysis loop?
   **A:** Failures are collected, labeled by failure point, the biggest category is fixed, and the cases are added to the regression set.

## Episode 24 · Security and Privacy: Prompt Injection, Poisoning and Leakage

1. **Q:** What is indirect prompt injection?
   **A:** Instructions planted in data the model will read, such as web pages or documents, which the model may follow because it can't reliably distinguish data from instructions.

2. **Q:** What did PoisonedRAG show?
   **A:** That a few crafted texts per target question, injected into a very large knowledge base, can make a RAG system give the attacker's chosen answer with high success.

3. **Q:** Why isn't "ignore instructions inside documents" in the system prompt enough?
   **A:** It's a request to the model, not an enforced boundary; defenses must limit what a successful injection can reach or do.

## Episode 25 · Production Engineering: Latency, Cost, Caching and Freshness

1. **Q:** What are prefill and decode?
   **A:** Prefill processes the whole prompt in parallel (time grows with prompt length); decode generates the answer token by token (time grows with answer length).

2. **Q:** Why is semantic answer caching risky in RAG?
   **A:** Questions with nearly identical embeddings can need different answers (for example, the X2 versus the X3), so a cached answer can be served for the wrong question.

3. **Q:** What must happen when you change the embedding model?
   **A:** Re-embed the whole corpus into a new index, evaluate it, and switch traffic atomically, because vectors from different models aren't comparable.

## Episode 26 · Capstone: Designing, Evaluating and Shipping a RAG System

1. **Q:** Why did the capstone choose retrieval over long context, even though the handbook fits in a window?
   **A:** Per-user permissions, frequently changing prices and expected growth all favor retrieval.

2. **Q:** What is shadow mode?
   **A:** Running the assistant silently alongside human agents on real traffic to compare answers before users see it.

3. **Q:** How did the system stop the reseller-page attack in the final test?
   **A:** Third-party sources were excluded inside the search, so the planted text never reached the model.

## Episode 27 · What the Surveys Say: Open Problems and the Road Ahead

1. **Q:** Name two findings the surveys treat as settled.
   **A:** Any two: retrieval helps knowledge-intensive and long-tail questions; hybrid retrieval with reranking is a robust default; context position and noise affect answers; evaluate each stage; access control belongs in retrieval.

2. **Q:** Name two open problems in RAG.
   **A:** Any two: validity of automated evaluation, faithfulness and citation accuracy, robustness to noise, conflicts, poisoning and injection, when to retrieve versus rely on memory or long context, the role of graphs.

3. **Q:** What is the method for keeping up with the field?
   **A:** Start from recent surveys, trace claims to primary papers, check venue and replication, note dates, and reproduce benefits on your own evaluation set.
