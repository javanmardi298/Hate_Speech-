# Glossary

Generated from Part 7 of the guide by `tools/make_glossary.py`. Do not edit by hand.

| Term | Meaning | Taught in |
| --- | --- | --- |
| Alignment and uniformity | Two properties of a good contrastive space: matching pairs sit close, and all vectors spread evenly over the sphere | Ep 22 · Contrastive Learning, SimCSE and Hard Negatives |
| ANN (approximate nearest neighbor) | Search that finds most of the true nearest neighbors while examining a small fraction of the collection | Ep 25 · Vector Search at Scale: ANN, HNSW and Product Quantization |
| Anisotropy | Vectors crowd into a narrow cone, so almost every pair looks similar | Ep 20 · The Shape of Contextual Space: Anisotropy and Whitening |
| Asymmetric task | Comparing different kinds of text, such as a short query with a long passage | Ep 26 · General-Purpose Embedders: E5, GTE, BGE and Instructions |
| Bi-encoder | Encodes query and document separately, so documents can be embedded in advance | Ep 21 · Sentence-BERT: Siamese Networks for Similarity, Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| BM25 | Classic keyword ranking based on term frequency, document frequency and document length | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| BPE (byte-pair encoding) | Builds a subword vocabulary by repeatedly merging the most frequent pair of symbols | Ep 10 · Subwords: fastText, BPE, WordPiece and SentencePiece |
| Chunking | Splitting long documents into passages that are embedded separately | Ep 28 · Multilingual, Long-Context and Multimodal Embeddings |
| Contrastive learning | Training that pulls matching pairs together and pushes non-matching pairs apart | Ep 22 · Contrastive Learning, SimCSE and Hard Negatives |
| Cosine similarity | The cosine of the angle between two vectors; ignores their lengths | Ep 2 · From One-Hot to Similarity: Vectors, Dot Products and Cosine |
| Cross-encoder | Reads query and document together and outputs a relevance score; accurate but slow | Ep 21 · Sentence-BERT: Siamese Networks for Similarity, Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| Dense retrieval | Search by nearest neighbors in an embedding space | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| Distillation | Training a small model to imitate a larger one | Ep 27 · LLMs as Embedding Models, Ep 29 · Efficient Embeddings: Matryoshka and Quantization |
| Distributional hypothesis | Words that occur in similar contexts tend to have similar meanings | Ep 1 · What Is an Embedding?, Ep 3 · Know a Word by Its Company: Co-occurrence and PMI |
| Dot product | Sum of element-wise products; equals cosine similarity for vectors of length one | Ep 2 · From One-Hot to Similarity: Vectors, Dot Products and Cosine |
| Hard negative | A non-relevant item that looks relevant, which makes training more informative | Ep 22 · Contrastive Learning, SimCSE and Hard Negatives |
| HNSW | A layered graph index for fast approximate search | Ep 25 · Vector Search at Scale: ANN, HNSW and Product Quantization |
| Hybrid search | Combining keyword and dense results, often with reciprocal rank fusion | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| In-batch negatives | Using the other examples in a training batch as negatives | Ep 22 · Contrastive Learning, SimCSE and Hard Negatives |
| InfoNCE | The softmax-based contrastive loss that scores one positive against many negatives | Ep 22 · Contrastive Learning, SimCSE and Hard Negatives |
| Instruction (for embeddings) | A task description added to the input to select a notion of similarity | Ep 26 · General-Purpose Embedders: E5, GTE, BGE and Instructions |
| IVF (inverted file index) | Cluster the vectors, then search only the clusters nearest the query | Ep 25 · Vector Search at Scale: ANN, HNSW and Product Quantization |
| Late interaction | Keep one vector per token and score with MaxSim, as in ColBERT | Ep 24 · Late Interaction and Learned Sparse: ColBERT and SPLADE |
| Matryoshka embedding | A vector whose leading dimensions form usable embeddings on their own | Ep 29 · Efficient Embeddings: Matryoshka and Quantization |
| Mean pooling | Averaging token vectors into one vector for the whole text | Ep 19 · Inside BERT: Layers, Pooling and Probing, Ep 21 · Sentence-BERT: Siamese Networks for Similarity |
| Negative sampling | Approximating the softmax by contrasting real context words with randomly sampled ones | Ep 7 · word2vec, Part 2: Negative Sampling and the Training Tricks |
| nDCG@10 | Ranking metric that rewards relevant results near the top; a perfect order scores 1 | Ep 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard |
| PMI and PPMI | How much more often two words co-occur than chance would predict; PPMI sets negative values to zero | Ep 3 · Know a Word by Its Company: Co-occurrence and PMI |
| Product quantization | Compressing vectors by replacing each chunk with the ID of its nearest codebook entry | Ep 25 · Vector Search at Scale: ANN, HNSW and Product Quantization |
| Quantization (scalar, binary) | Storing each number with fewer bits: an 8-bit integer or a single sign bit | Ep 29 · Efficient Embeddings: Matryoshka and Quantization |
| Recall@k | The fraction of relevant items that appear in the top k results | Ep 25 · Vector Search at Scale: ANN, HNSW and Product Quantization, Ep 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard |
| Reciprocal rank fusion (RRF) | Merges ranked lists by adding 1/(k + rank) for each list | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever |
| Reranker | A second-stage model, often a cross-encoder, that re-scores the top candidates | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever, Ep 32 · Capstone: Choosing, Fine-tuning and Shipping an Embedding Model |
| Skip-gram and CBOW | The two word2vec objectives: predict the context from a word, or a word from its context | Ep 6 · word2vec, Part 1: Skip-gram and CBOW |
| SPLADE | Learned sparse vectors over the vocabulary, searched with an inverted index | Ep 24 · Late Interaction and Learned Sparse: ColBERT and SPLADE |
| Static vs contextual embedding | One fixed vector per word, or a vector that depends on the surrounding sentence | Ep 17 · Context Changes Everything: ELMo, Ep 29 · Efficient Embeddings: Matryoshka and Quantization |
| Subword | A piece of a word, such as "un", "break" and "able", used to handle rare and new words | Ep 10 · Subwords: fastText, BPE, WordPiece and SentencePiece |
| SVD and LSA | Matrix factorization that compresses a count matrix into dense vectors | Ep 4 · Compressing Meaning: SVD and Latent Semantic Analysis |
| t-SNE and UMAP | Two-dimensional projections for visualization; distances in the plot can mislead | Ep 12 · Evaluating Word Embeddings (and Visualization Traps) |
| Zero-shot retrieval | Evaluation on datasets or domains the model never saw in training | Ep 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever, Ep 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard |
