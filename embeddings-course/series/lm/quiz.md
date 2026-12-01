# LM · Check yourself

## Episode 1 · What Is a Language Model?

1. **Q:** How does the chain rule turn sentence probability into next-word prediction?
   **A:** P(x₁…x_T) = P(x₁)·P(x₂|x₁)·…·P(x_T|x₁…x_{T−1}), so scoring a sentence only requires predicting each word given the previous ones.

2. **Q:** What did Shannon's guessing game estimate?
   **A:** That printed English carries only about one bit of information per letter for a skilled predictor.

3. **Q:** What does softmax do?
   **A:** It turns a vector of real-valued scores (logits) into positive probabilities that sum to one.

## Episode 2 · Information Theory, Entropy and Perplexity

1. **Q:** What is the surprisal of an event with probability 1/8?
   **A:** −log₂(1/8) = 3 bits.

2. **Q:** What does a perplexity of 20 mean?
   **A:** The model is, on average, as uncertain as if it were choosing uniformly among 20 equally likely tokens at each step.

3. **Q:** Why use bits per byte instead of perplexity to compare two models?
   **A:** Perplexity is per token and depends on the tokenizer; bits per byte normalizes by the text itself, so models with different tokenizers can be compared.

## Episode 3 · N-gram Models, Smoothing and Infini-gram

1. **Q:** What is the Markov assumption in an n-gram model?
   **A:** That the next word depends only on the previous n−1 words.

2. **Q:** Why is add-one smoothing a poor choice for large vocabularies?
   **A:** It adds a count to every possible pair, so the many unseen pairs steal too much probability from the observed ones.

3. **Q:** What does Kneser-Ney's continuation probability measure?
   **A:** How many different words a word follows, rather than how frequent it is, which predicts how likely it is to appear in a new context.

## Episode 4 · Tokenization for Language Models

1. **Q:** How does byte-pair encoding build its vocabulary?
   **A:** It starts from characters or bytes and repeatedly merges the most frequent adjacent pair into a new symbol until the vocabulary reaches the target size.

2. **Q:** Why do byte-level vocabularies never produce unknown tokens?
   **A:** Any text can be represented as a sequence of bytes, and all 256 bytes are in the base vocabulary.

3. **Q:** What did Petrov et al. find about tokenizers across languages?
   **A:** The same content can require up to fifteen times more tokens in some languages than in English, raising cost and latency and reducing usable context.

## Episode 5 · From Feedforward to Recurrent: Bengio, RNNs and LSTMs

1. **Q:** How does Bengio's neural language model generalize to unseen word sequences?
   **A:** Words get learned vectors; similar words get similar vectors, so evidence about one context transfers to similar contexts.

2. **Q:** Why do gradients vanish in recurrent networks?
   **A:** Backpropagation through time multiplies the error signal by similar factors at every step; factors below one shrink it toward zero over long distances.

3. **Q:** What did Khandelwal et al. find about LSTM language models?
   **A:** They used about 200 tokens of context on average and were sensitive to word order only within roughly the last 50 tokens.

## Episode 6 · The Transformer Language Model, Layer by Layer

1. **Q:** Why must attention in a language model be causal?
   **A:** Each position predicts the next token, so it must not see future tokens; a triangular mask blocks them.

2. **Q:** What is teacher forcing, and why does it make training efficient?
   **A:** Feeding the true sequence so that one forward pass produces next-token predictions at every position in parallel, instead of generating step by step.

3. **Q:** Roughly how many parameters does a transformer block have, and how are they split?
   **A:** About 12·d²: 4·d² in attention (queries, keys, values, output) and 8·d² in the MLP.

## Episode 7 · The Modern Recipe: RoPE, RMSNorm, SwiGLU and GQA

1. **Q:** How does RMSNorm differ from LayerNorm?
   **A:** It doesn't subtract the mean; it divides by the root-mean-square of the vector and applies a learned scale.

2. **Q:** Why does RoPE make attention scores depend on relative position?
   **A:** Queries and keys are rotated by angles proportional to their positions, so in their dot product the rotations combine into an angle that depends only on the distance between them.

3. **Q:** What does grouped-query attention save?
   **A:** Memory for the KV cache during generation, by letting groups of query heads share one key-value head, with little loss in quality.

## Episode 8 · Training Large Models: Optimizers, Schedules and Stability

1. **Q:** What does AdamW change compared with Adam plus L2 regularization?
   **A:** It applies weight decay directly to the weights, separately from the adaptive gradient update, so the adaptive scaling doesn't distort the decay.

2. **Q:** What is the practical advantage of a warmup-stable-decay schedule?
   **A:** The learning rate stays constant for most of training, so you can decay at any point to get a finished checkpoint without fixing the total length in advance.

3. **Q:** What does ZeRO shard across GPUs?
   **A:** Optimizer states, gradients and parameters, removing the duplicate copies kept by plain data parallelism.

## Episode 9 · Pretraining Data: Web Crawls, Filtering and Deduplication

1. **Q:** What did FineWeb-Edu and DCLM show about data quality?
   **A:** Filtering web data with a learned quality classifier gave markedly better downstream results than simply using more unfiltered data.

2. **Q:** Why deduplicate pretraining data?
   **A:** Near-duplicates waste compute and increase memorization; deduplication made training more efficient and cut emitted memorized text about tenfold.

3. **Q:** How many times can data be repeated before its value drops sharply?
   **A:** About four epochs were almost as good as fresh data; beyond that, returns diminish quickly.

## Episode 10 · Scaling Laws: Kaplan, Chinchilla and Beyond

1. **Q:** What is the approximate training compute of a model with N parameters trained on D tokens?
   **A:** About 6·N·D floating-point operations.

2. **Q:** What did the Chinchilla study conclude?
   **A:** Model size and training tokens should scale in roughly equal proportion, about 20 tokens per parameter for compute-optimal training.

3. **Q:** Why do many deployed models train far beyond 20 tokens per parameter?
   **A:** Inference costs: a smaller model trained longer is cheaper every time it is used, which outweighs the extra training compute for heavily used models.

## Episode 11 · In-Context Learning

1. **Q:** What changes inside a model during in-context learning?
   **A:** Only its activations; the weights are frozen, so the "learning" exists only while the prompt is in context.

2. **Q:** What did Min et al. find when they randomized demonstration labels?
   **A:** Accuracy barely dropped on many tasks, suggesting demonstrations mostly convey format, label space and input distribution.

3. **Q:** What is an induction head?
   **A:** An attention circuit that finds an earlier occurrence of the current token and copies the token that followed it, forming in a phase change linked to in-context learning.

## Episode 12 · Emergent Abilities: Real or Mirage?

1. **Q:** How did Wei et al. define an emergent ability?
   **A:** An ability absent in smaller models and present in larger ones, so it can't be predicted by extrapolating smaller models' performance.

2. **Q:** How can a smooth improvement look like a sudden jump?
   **A:** With an all-or-nothing metric such as exact match on a multi-token answer, the score behaves like p^k, staying near zero until per-token accuracy p gets high, then rising fast.

3. **Q:** What metric choice makes capability trends easier to forecast?
   **A:** Continuous metrics, such as the probability of the correct answer or edit distance, measured across many model sizes.

## Episode 13 · What Language Models Know About Language

1. **Q:** How does a minimal-pair test work?
   **A:** Two sentences differ in one grammatical feature; the model passes if it assigns higher probability to the grammatical one.

2. **Q:** What did Oh and Schuler find about large models and reading times?
   **A:** Beyond a point, larger, better models fit human reading times worse, because they predict some words much better than people do.

3. **Q:** What did the impossible-languages experiments show?
   **A:** GPT-2 learned synthetic impossible languages less efficiently than natural English, challenging the claim that models learn possible and impossible languages equally well.

## Episode 14 · Decoding: Greedy, Beam, Sampling and Min-p

1. **Q:** Why does maximizing probability degrade open-ended text?
   **A:** Human text isn't the most probable text; maximization yields bland, repetitive output, and repetition reinforces itself.

2. **Q:** How does top-p differ from top-k?
   **A:** Top-k keeps a fixed number of tokens; top-p keeps the smallest set whose probabilities sum to p, adapting to the model's confidence.

3. **Q:** What does min-p keep?
   **A:** Tokens whose probability is at least a fixed fraction of the most likely token's probability.

## Episode 15 · Fast Inference: KV Cache, Quantization and Speculative Decoding

1. **Q:** Why is decoding usually limited by memory bandwidth?
   **A:** Each new token requires reading all the weights (and the KV cache) from memory, while doing relatively little arithmetic with them.

2. **Q:** What does the KV cache store, and why does it grow?
   **A:** The keys and values of all previous tokens in every layer; it grows by one entry per layer for every generated token.

3. **Q:** Why doesn't speculative decoding change the output quality?
   **A:** Its acceptance and resampling rule makes the accepted tokens follow exactly the large model's distribution.

## Episode 16 · Long Context: Positions, Extrapolation and Memory

1. **Q:** Why do rotary embeddings fail beyond the training length?
   **A:** The slowly rotating dimension pairs reach angles the model never saw during training.

2. **Q:** What does position interpolation do?
   **A:** It scales positions down so that a longer context maps into the trained position range, followed by brief fine-tuning.

3. **Q:** What did RULER show about context length?
   **A:** Effective context is often much shorter than claimed; performance drops with length on tasks harder than a single needle.

## Episode 17 · Beyond Dense Transformers: Mixture of Experts and State-Space Models

1. **Q:** What is the difference between total and active parameters in an MoE model?
   **A:** Total parameters are all weights (which must be stored); active parameters are those used per token (which set compute per token).

2. **Q:** What makes Mamba "selective"?
   **A:** The parameters that control what the state keeps or forgets depend on the current input, so it can choose what to remember.

3. **Q:** What did Jelassi et al. find about transformers and state-space models?
   **A:** Transformers are much better at exact copying and retrieval from long contexts than models with a fixed-size state.

## Episode 18 · Instruction Tuning and RLHF

1. **Q:** Why does a base model often fail to answer a question directly?
   **A:** It was trained to continue text, and on the web a question is often followed by more text of the same kind rather than an answer.

2. **Q:** What does the KL penalty in RLHF do?
   **A:** It keeps the policy close to the reference model, limiting how far it can exploit the imperfect reward model.

3. **Q:** How does DPO differ from PPO-based RLHF?
   **A:** It trains directly on preference pairs with a supervised loss built from policy-to-reference log-ratios, with no separate reward model or sampling loop.

## Episode 19 · Reasoning Models and Test-Time Compute

1. **Q:** Why can a chain of thought help a transformer solve harder problems?
   **A:** Each generated token adds another forward pass of computation, and intermediate results are written into the context for later steps to use.

2. **Q:** What does self-consistency do, and when does it fail?
   **A:** It samples several reasoning chains and takes a majority vote over their answers; it fails when one wrong answer is more common than the right one.

3. **Q:** What did Yue et al. find when comparing RL-trained and base models with pass@k?
   **A:** RL models win at small k, but base models match or beat them at large k, suggesting RL mainly sharpens reasoning paths the base model already had.

## Episode 20 · Alignment and Safety: Red Teaming, Constitutional AI and Their Limits

1. **Q:** What two failure modes behind jailbreaks did Wei et al. identify?
   **A:** Competing objectives (helpfulness set against safety) and mismatched generalization (capabilities reaching beyond what safety training covered).

2. **Q:** What replaces most human harmlessness labels in Constitutional AI?
   **A:** A written list of principles, which the model uses to critique and revise its own answers and to judge pairs of answers.

3. **Q:** What did Qi et al. show about fine-tuning and safety?
   **A:** Fine-tuning on as few as ten harmful examples largely removed GPT-3.5 Turbo's safety guardrails, and even harmless fine-tuning weakened safety somewhat.

## Episode 21 · Evaluating Language Models: Benchmarks and Contamination

1. **Q:** What is benchmark contamination?
   **A:** Test questions or close copies appearing in a model's training data, which inflates its score.

2. **Q:** How did the GSM1k study detect overfitting?
   **A:** It wrote new problems matching the original benchmark's style and difficulty and compared each model's scores on the old and new sets.

3. **Q:** What idea does Oren et al.'s contamination test use?
   **A:** A model that saw a test set prefers its examples in their published order over random shuffles; for an unseen set, all orders are equally likely.

## Episode 22 · Memorization, Privacy and Copyright

1. **Q:** Which three factors increase memorization, according to Carlini et al. (2023)?
   **A:** Model size, the number of duplicates of a sequence in the training data, and the length of the prompt.

2. **Q:** Why is deduplication a privacy defense?
   **A:** Memorization rises steeply with duplication, so removing repeated text sharply reduces verbatim regurgitation.

3. **Q:** Why don't refusals or output filters solve memorization?
   **A:** They hide outputs, but the memorized data stays in the weights, where new attacks may extract it.

## Episode 23 · What the Surveys Say: Open Problems in Language Modeling

1. **Q:** According to Villalobos et al., when might training sets reach the stock of public human text if trends continue?
   **A:** Sometime between 2026 and 2032, at around 300 trillion tokens.

2. **Q:** Why do Kalai et al. argue that evaluation encourages hallucination?
   **A:** Most benchmarks give no credit for "I don't know", so guessing always scores at least as well as admitting uncertainty.

3. **Q:** How should surveys be used when learning a field?
   **A:** As maps: trace important claims back to primary papers, check venue, date and replication, and test on your own data.
