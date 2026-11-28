# Fact-check log

One section per episode. For every claim in the narration, note the source and the page or section that supports it. The Hands-on lines come from `tools/run_handson.py` (regenerate with `tools/make_factcheck.py --force`).

## Episode 1 · What Is an Embedding?

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Jurafsky & Martin, *Speech and Language Processing* (3rd ed. draft, Aug 2026), Ch. 5 "Embeddings". [web.stanford.edu/~jurafsky/slp3](https://web.stanford.edu/~jurafsky/slp3/)
- Harris, Z. (1954). Distributional Structure. *Word* 10(2–3). [doi.org/10.1080/00437956.1954.11659520](https://doi.org/10.1080/00437956.1954.11659520)
- Firth, J. R. (1957). A synopsis of linguistic theory 1930–1955. In *Studies in Linguistic Analysis*. Oxford: Blackwell. (Cited in SLP3 Ch. 5.)
- Pilehvar & Camacho-Collados (2020). *Embeddings in Natural Language Processing*, Ch. 1–2. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)
- Nie et al. (2024–2025). When Text Embedding Meets Large Language Model: A Comprehensive Survey (history section). [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(2, 384) / tensor([[0.4434]]) / {'a'}`
- notebook extras: `tire vs bike: 0.443408340215683 · tire vs cooking: 0.2035546451807022`

## Episode 2 · From One-Hot to Similarity: Vectors, Dot Products and Cosine

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 "Embeddings" (cosine similarity). [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 6 (vector space model and cosine). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)
- Goldberg (2016). A Primer on Neural Network Models for Natural Language Processing (one-hot versus dense features). [arXiv:1510.00726](https://arxiv.org/abs/1510.00726)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.1 (why one-hot vectors are a bad choice). [d2l.ai 15.1](https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `8.0 / 0.824 / 2.062`
- panel 2 (ok, 2026-11-28, cpu): `0.0 / 0.824`
- notebook extras: `  0°  cosine +1.000 /  45°  cosine +0.707 /  90°  cosine +0.000 / 135°  cosine -0.707 / 180°  cosine -1.000`

## Episode 3 · Know a Word by Its Company: Co-occurrence and PMI

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Harris, Z. (1954). Distributional Structure. *Word* 10(2–3). [doi.org/10.1080/00437956.1954.11659520](https://doi.org/10.1080/00437956.1954.11659520)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 "Embeddings" and Appendix J "PPMI". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Church, K. & Hanks, P. (1990). Word Association Norms, Mutual Information, and Lexicography. *Computational Linguistics* 16(1). [ACL Anthology J90-1003](https://aclanthology.org/J90-1003/)
- Turney, P. & Pantel, P. (2010). From Frequency to Meaning: Vector Space Models of Semantics. *JAIR* 37. [arXiv:1003.1141](https://arxiv.org/abs/1003.1141)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings (context distribution smoothing). *TACL*. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 6 (tf-idf). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `['dance', 'jazz', 'pop', 'art', 'modern', 'album', 'american', 'abba']`
- notebook extras: ``

## Episode 4 · Compressing Meaning: SVD and Latent Semantic Analysis

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Deerwester, S., Dumais, S., Furnas, G., Landauer, T. & Harshman, R. (1990). Indexing by Latent Semantic Analysis. *JASIS* 41(6). [DOI](https://doi.org/10.1002/%28SICI%291097-4571%28199009%2941%3A6%3C391%3A%3AAID-ASI1%3E3.0.CO%3B2-9)
- Landauer, T. & Dumais, S. (1997). A Solution to Plato's Problem: The Latent Semantic Analysis Theory. *Psychological Review* 104(2). [doi.org/10.1037/0033-295X.104.2.211](https://doi.org/10.1037/0033-295X.104.2.211)
- Eckart, C. & Young, G. (1936). The approximation of one matrix by another of lower rank. *Psychometrika* 1. [doi.org/10.1007/BF02288367](https://doi.org/10.1007/BF02288367)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 18 "Matrix decompositions and latent semantic indexing". [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Levy, Goldberg & Dagan (2015) (eigenvalue weighting and dimension choices). [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `50 ['racing', 'cars', 'stock', 'driver', 'audi', 'auto'] / 100 ['racing', 'cars', 'driver', 'auto', 'stock', 'audi'] / 300 ['racing', 'cars', 'driver', 'audi', 'automobile', 'auto']`
- panel 2 (ok, 2026-11-28, cpu): `car-vehicle: raw 0.12  compressed 0.26 / big-large: raw 0.08  compressed 0.21 / city-town: raw 0.17  compressed 0.54 / car-music: raw 0.08  compressed 0.15`
- notebook extras: ``

## Episode 5 · Neural Language Models: Embeddings as Learned Parameters

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Bengio, Y., Ducharme, R., Vincent, P. & Jauvin, C. (2003). A Neural Probabilistic Language Model. *JMLR* 3. [PDF on jmlr.org](https://www.jmlr.org/papers/volume3/bengio03a/bengio03a.pdf)
- Collobert, R. & Weston, J. (2008). A Unified Architecture for Natural Language Processing: Deep Neural Networks with Multitask Learning. *ICML*. [doi.org/10.1145/1390156.1390177](https://doi.org/10.1145/1390156.1390177)
- Collobert, R. et al. (2011). Natural Language Processing (Almost) from Scratch. *JMLR* 12. [arXiv:1103.0398](https://arxiv.org/abs/1103.0398)
- Turian, J., Ratinov, L. & Bengio, Y. (2010). Word Representations: A Simple and General Method for Semi-Supervised Learning. *ACL*. [ACL Anthology P10-1040](https://aclanthology.org/P10-1040/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 6 "Neural Networks". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Goodfellow, Bengio & Courville (2016), *Deep Learning*, Sec. 12.4. [deeplearningbook.org](https://www.deeplearningbook.org/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `['five', 'four', 'six', 'eight', 'seven']`
- notebook extras: ``

## Episode 6 · word2vec, Part 1: Skip-gram and CBOW

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Mikolov, T., Chen, K., Corrado, G. & Dean, J. (2013a). Efficient Estimation of Word Representations in Vector Space. [arXiv:1301.3781](https://arxiv.org/abs/1301.3781)
- Mikolov, T., Sutskever, I., Chen, K., Corrado, G. & Dean, J. (2013b). Distributed Representations of Words and Phrases and their Compositionality. *NeurIPS*. [arXiv:1310.4546](https://arxiv.org/abs/1310.4546)
- Rong, X. (2014). word2vec Parameter Learning Explained. [arXiv:1411.2738](https://arxiv.org/abs/1411.2738)
- Levy, O. & Goldberg, Y. (2014). Dependency-Based Word Embeddings (how the context definition changes similarity). *ACL*. [ACL Anthology P14-2050](https://aclanthology.org/P14-2050/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5 (word2vec). [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.1. [d2l.ai 15.1](https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `0 2 ['frog', 'robe', 'eyed', 'bearded', 'pink'] / 0 10 ['lion', 'eyed', 'lizard', 'haired', 'winged'] / 1 2 ['howlin', 'halfdan', 'bionic', 'eyed', 'sexy'] / 1 10 ['shepherd', 'howlin', 'tomte', 'ghouls', 'werewolves']`

## Episode 7 · word2vec, Part 2: Negative Sampling and the Training Tricks

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Mikolov et al. (2013b). Distributed Representations of Words and Phrases and their Compositionality (negative sampling, subsampling, phrases). [arXiv:1310.4546](https://arxiv.org/abs/1310.4546)
- Goldberg, Y. & Levy, O. (2014). word2vec Explained: Deriving Mikolov et al.'s Negative-Sampling Word-Embedding Method. [arXiv:1402.3722](https://arxiv.org/abs/1402.3722)
- Gutmann, M. & Hyvärinen, A. (2010). Noise-Contrastive Estimation: A New Estimation Principle for Unnormalized Statistical Models. *AISTATS*. [PMLR v9](https://proceedings.mlr.press/v9/gutmann10a.html)
- Morin, F. & Bengio, Y. (2005). Hierarchical Probabilistic Neural Network Language Model. *AISTATS*. [PMLR R5](https://proceedings.mlr.press/r5/morin05a.html)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.2 "Approximate Training". [d2l.ai 15.2](https://d2l.ai/chapter_natural-language-processing-pretraining/approx-training.html)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `the 0.012550597079098225 propri 1.0`

## Episode 8 · GloVe: Meaning from Co-occurrence Ratios

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Pennington, J., Socher, R. & Manning, C. (2014). GloVe: Global Vectors for Word Representation. *EMNLP*. [ACL Anthology D14-1162](https://aclanthology.org/D14-1162/)
- GloVe project page (pre-trained vectors and code). [nlp.stanford.edu/projects/glove](https://nlp.stanford.edu/projects/glove/)
- Levy, Goldberg & Dagan (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings. *TACL*. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.5 "Word Embedding with Global Vectors (GloVe)". [d2l.ai 15.5](https://d2l.ai/chapter_natural-language-processing-pretraining/glove.html)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 5. [Book site](https://web.stanford.edu/~jurafsky/slp3/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `GloVe ['melting', 'snow', 'cream', 'hot', 'hockey', 'water'] / word2vec ['frozen', 'melt', 'melts', 'rink', 'glaciers', 'hockey']`
- panel 2 (ok, 2026-11-28, cpu): `solid    ice 0.42  steam 0.38  diff +0.04 / gas      ice 0.42  steam 0.45  diff -0.03 / water    ice 0.61  steam 0.54  diff +0.07 / fashion  ice 0.32  steam 0.09  diff +0.22`
- notebook extras: `solid    P(k|ice) 0.00082  P(k|steam) 0.00024  ratio 3.44 / gas      P(k|ice) 0.00029  P(k|steam) 0.00142  ratio 0.20 / water    P(k|ice) 0.00460  P(k|steam) 0.00521  ratio 0.88 / fashion  P(k|ice) 0.00006  P(k|steam) 0.00000  ratio inf`

## Episode 9 · Count or Predict? word2vec as Matrix Factorization

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Baroni, M., Dinu, G. & Kruszewski, G. (2014). Don't count, predict! A systematic comparison of context-counting vs. context-predicting semantic vectors. *ACL*. [ACL Anthology P14-1023](https://aclanthology.org/P14-1023/)
- Levy, O. & Goldberg, Y. (2014). Neural Word Embedding as Implicit Matrix Factorization. *NeurIPS 27*. [proceedings.neurips.cc](https://proceedings.neurips.cc/paper/2014/hash/b78666971ceae55a8e87efb7cbfd9ad4-Abstract.html)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). Improving Distributional Similarity with Lessons Learned from Word Embeddings. *TACL* 3. [ACL Anthology Q15-1016](https://aclanthology.org/Q15-1016/)
- Eisenstein (2019), *Introduction to NLP*, Ch. 14. [Open draft (PDF)](https://github.com/jacobeisenstein/gt-nlp-class/blob/master/notes/eisenstein-nlp-notes.pdf)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `SVD 0.453 / skip-gram 0.721`

## Episode 10 · Subwords: fastText, BPE, WordPiece and SentencePiece

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Bojanowski, P., Grave, E., Joulin, A. & Mikolov, T. (2017). Enriching Word Vectors with Subword Information. *TACL* 5. [arXiv:1607.04606](https://arxiv.org/abs/1607.04606)
- Joulin, A., Grave, E., Bojanowski, P. & Mikolov, T. (2017). Bag of Tricks for Efficient Text Classification. *EACL*. [arXiv:1607.01759](https://arxiv.org/abs/1607.01759)
- Sennrich, R., Haddow, B. & Birch, A. (2016). Neural Machine Translation of Rare Words with Subword Units. *ACL*. [ACL Anthology P16-1162](https://aclanthology.org/P16-1162/)
- Wu, Y. et al. (2016). Google's Neural Machine Translation System (WordPiece). [arXiv:1609.08144](https://arxiv.org/abs/1609.08144)
- Kudo, T. (2018). Subword Regularization (unigram language model). *ACL*. [arXiv:1804.10959](https://arxiv.org/abs/1804.10959)
- Kudo, T. & Richardson, J. (2018). SentencePiece. *EMNLP: System Demonstrations*. [arXiv:1808.06226](https://arxiv.org/abs/1808.06226)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 2 "Words and Tokens". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.6 "Subword Embedding". [d2l.ai 15.6](https://d2l.ai/chapter_natural-language-processing-pretraining/subword-embedding.html)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `1000 ['un', 'f', 'ri', 'end', 'lin', 'ess', 'to', 'k', 'en', 'iz', 'ers… / 8000 ['un', 'friend', 'lin', 'ess', 'to', 'ken', 'iz', 'ers']`
- panel 2 (ok, 2026-11-28, cpu): `langauge False [('lange', 0.8703508377075195), ('langmuir', 0.852813839… / beautifull False [('beautiful', 0.889514148235321), ('beauty', 0.809293… / unfriendlyness False [('friendliness', 0.9264929294586182), ('unfairnes…`

## Episode 11 · The Geometry of Meaning: Analogies and Their Limits

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Mikolov, T., Yih, W. & Zweig, G. (2013c). Linguistic Regularities in Continuous Space Word Representations. *NAACL*. [ACL Anthology N13-1090](https://aclanthology.org/N13-1090/)
- Mikolov et al. (2013a) (the Google analogy dataset). [arXiv:1301.3781](https://arxiv.org/abs/1301.3781)
- Levy, O. & Goldberg, Y. (2014). Linguistic Regularities in Sparse and Explicit Word Representations (3CosMul). *CoNLL*. [ACL Anthology W14-1618](https://aclanthology.org/W14-1618/)
- Linzen, T. (2016). Issues in evaluating semantic spaces using word analogies. *RepEval workshop*. [ACL Anthology W16-2503](https://aclanthology.org/W16-2503/)
- Gladkova, A., Drozd, A. & Matsuoka, S. (2016). Analogy-based detection of morphological and semantic relations with word embeddings (the BATS dataset). *NAACL SRW*. [ACL Anthology N16-2002](https://aclanthology.org/N16-2002/)
- Nissim, M., van Noord, R. & van der Goot, R. (2020). Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor. *Computational Linguistics* 46(2). [arXiv:1905.09866](https://arxiv.org/abs/1905.09866)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.7 "Word Similarity and Analogy". [d2l.ai 15.7](https://d2l.ai/chapter_natural-language-processing-pretraining/similarity-analogy.html)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `[('queen', 0.7698540687561035), ('monarch', 0.6843381524085999), ('thro… / [('queen', 0.8964556455612183), ('monarch', 0.8495979309082031), ('thro… / [('king', 0.8551837205886841), ('queen', 0.783441424369812), ('monarch'…`

## Episode 12 · Evaluating Word Embeddings (and Visualization Traps)

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Finkelstein, L. et al. (2002). Placing Search in Context: The Concept Revisited (WordSim-353). *ACM TOIS* 20(1). [doi.org/10.1145/503104.503110](https://doi.org/10.1145/503104.503110)
- Hill, F., Reichart, R. & Korhonen, A. (2015). SimLex-999: Evaluating Semantic Models with (Genuine) Similarity Estimation. *Computational Linguistics* 41(4). [ACL Anthology J15-4004](https://aclanthology.org/J15-4004/)
- Bruni, E., Tran, N. & Baroni, M. (2014). Multimodal Distributional Semantics (the MEN dataset). *JAIR* 49. [doi.org/10.1613/jair.4135](https://doi.org/10.1613/jair.4135)
- Schnabel, T., Labutov, I., Mimno, D. & Joachims, T. (2015). Evaluation methods for unsupervised word embeddings. *EMNLP*. [ACL Anthology D15-1036](https://aclanthology.org/D15-1036/)
- Faruqui, M., Tsvetkov, Y., Rastogi, P. & Dyer, C. (2016). Problems With Evaluation of Word Embeddings Using Word Similarity Tasks. *RepEval*. [ACL Anthology W16-2506](https://aclanthology.org/W16-2506/)
- van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. *JMLR* 9. [jmlr.org](https://www.jmlr.org/papers/v9/vandermaaten08a.html)
- McInnes, L., Healy, J. & Melville, J. (2018). UMAP: Uniform Manifold Approximation and Projection. [arXiv:1802.03426](https://arxiv.org/abs/1802.03426)
- Wattenberg, M., Viégas, F. & Johnson, I. (2016). How to Use t-SNE Effectively. *Distill*. [distill.pub/2016/misread-tsne](https://distill.pub/2016/misread-tsne/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `GloVe     WordSim 0.53  SimLex 0.30  missing 0% / word2vec  WordSim 0.70  SimLex 0.30  missing 1% / SVD       WordSim 0.45  SimLex 0.11  missing 65%`
- panel 2 (ok, 2026-11-28, cpu): `(prints nothing)`
- notebook extras: ``

## Episode 13 · Bias in Embeddings: Measuring It and the Limits of Debiasing

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Bolukbasi, T., Chang, K.-W., Zou, J., Saligrama, V. & Kalai, A. (2016). Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings. *NeurIPS*. [arXiv:1607.06520](https://arxiv.org/abs/1607.06520)
- Caliskan, A., Bryson, J. & Narayanan, A. (2017). Semantics derived automatically from language corpora contain human-like biases. *Science* 356(6334). [doi.org/10.1126/science.aal4230](https://doi.org/10.1126/science.aal4230)
- Gonen, H. & Goldberg, Y. (2019). Lipstick on a Pig: Debiasing Methods Cover up Systematic Gender Biases in Word Embeddings But do not Remove Them. *NAACL*. [ACL Anthology N19-1061](https://aclanthology.org/N19-1061/)
- May, C., Wang, A., Bordia, S., Bowman, S. & Rudinger, R. (2019). On Measuring Social Biases in Sentence Encoders (SEAT). *NAACL*. [ACL Anthology N19-1063](https://aclanthology.org/N19-1063/)
- Nissim, van Noord & van der Goot (2020). Fair Is Better than Sensational. *Computational Linguistics* 46(2). [arXiv:1905.09866](https://arxiv.org/abs/1905.09866)
- Blodgett, S. L., Barocas, S., Daumé III, H. & Wallach, H. (2020). Language (Technology) is Power: A Critical Survey of "Bias" in NLP. *ACL*. [ACL Anthology 2020.acl-main.485](https://aclanthology.org/2020.acl-main.485/)
- Pilehvar & Camacho-Collados (2020), chapter on ethics and bias. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `1.5504773`

## Episode 14 · Beyond One Vector per Word: Senses, Hyperbolic Space and Semantic Change

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Camacho-Collados, J. & Pilehvar, M. T. (2018). From Word to Sense Embeddings: A Survey on Vector Representations of Meaning. *JAIR* 63. [arXiv:1805.04032](https://arxiv.org/abs/1805.04032)
- Reisinger, J. & Mooney, R. (2010). Multi-Prototype Vector-Space Models of Word Meaning. *NAACL*. [ACL Anthology N10-1013](https://aclanthology.org/N10-1013/)
- Huang, E., Socher, R., Manning, C. & Ng, A. (2012). Improving Word Representations via Global Context and Multiple Word Prototypes. *ACL*. [ACL Anthology P12-1092](https://aclanthology.org/P12-1092/)
- Neelakantan, A., Shankar, J., Passos, A. & McCallum, A. (2014). Efficient Non-parametric Estimation of Multiple Embeddings per Word in Vector Space. *EMNLP*. [ACL Anthology D14-1113](https://aclanthology.org/D14-1113/)
- Vilnis, L. & McCallum, A. (2015). Word Representations via Gaussian Embedding. *ICLR*. [arXiv:1412.6623](https://arxiv.org/abs/1412.6623)
- Nickel, M. & Kiela, D. (2017). Poincaré Embeddings for Learning Hierarchical Representations. *NeurIPS*. [arXiv:1705.08039](https://arxiv.org/abs/1705.08039)
- Hamilton, W., Leskovec, J. & Jurafsky, D. (2016). Diachronic Word Embeddings Reveal Statistical Laws of Semantic Change. *ACL*. [ACL Anthology P16-1141](https://aclanthology.org/P16-1141/)
- Jurafsky & Martin, SLP3 (Aug 2026), Appendix I "Word Senses and WordNet". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

Hands-on (real output, pinned environment):

- not run yet

## Episode 15 · Cross-lingual Embeddings: One Space for Many Languages

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Mikolov, T., Le, Q. & Sutskever, I. (2013d). Exploiting Similarities among Languages for Machine Translation. [arXiv:1309.4168](https://arxiv.org/abs/1309.4168)
- Xing, C., Wang, D., Liu, C. & Lin, Y. (2015). Normalized Word Embedding and Orthogonal Transform for Bilingual Word Translation. *NAACL*. [ACL Anthology N15-1104](https://aclanthology.org/N15-1104/)
- Schönemann, P. (1966). A generalized solution of the orthogonal Procrustes problem. *Psychometrika* 31. [doi.org/10.1007/BF02289451](https://doi.org/10.1007/BF02289451)
- Conneau, A., Lample, G., Ranzato, M., Denoyer, L. & Jégou, H. (2018). Word Translation Without Parallel Data (MUSE, CSLS). *ICLR*. [arXiv:1710.04087](https://arxiv.org/abs/1710.04087)
- Artetxe, M., Labaka, G. & Agirre, E. (2018). A robust self-learning method for fully unsupervised cross-lingual mappings of word embeddings (VecMap). *ACL*. [ACL Anthology P18-1073](https://aclanthology.org/P18-1073/)
- Søgaard, A., Ruder, S. & Vulić, I. (2018). On the Limitations of Unsupervised Bilingual Dictionary Induction. *ACL*. [ACL Anthology P18-1072](https://aclanthology.org/P18-1072/)
- Ruder, S., Vulić, I. & Søgaard, A. (2019). A Survey of Cross-lingual Word Embedding Models. *JAIR* 65. [arXiv:1706.04902](https://arxiv.org/abs/1706.04902)

Hands-on (real output, pinned environment):

- not run yet

## Episode 16 · Sentence Embeddings Before Transformers

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Arora, S., Liang, Y. & Ma, T. (2017). A Simple but Tough-to-Beat Baseline for Sentence Embeddings. *ICLR*. [OpenReview](https://openreview.net/forum?id=SyK00v5xx)
- Le, Q. & Mikolov, T. (2014). Distributed Representations of Sentences and Documents. *ICML*. [arXiv:1405.4053](https://arxiv.org/abs/1405.4053)
- Lau, J. H. & Baldwin, T. (2016). An Empirical Evaluation of doc2vec with Practical Insights into Document Embedding Generation. *RepL4NLP*. [ACL Anthology W16-1609](https://aclanthology.org/W16-1609/)
- Kiros, R. et al. (2015). Skip-Thought Vectors. *NeurIPS*. [arXiv:1506.06726](https://arxiv.org/abs/1506.06726)
- Conneau, A., Kiela, D., Schwenk, H., Barrault, L. & Bordes, A. (2017). Supervised Learning of Universal Sentence Representations from Natural Language Inference Data (InferSent). *EMNLP*. [ACL Anthology D17-1070](https://aclanthology.org/D17-1070/)
- Bowman, S., Angeli, G., Potts, C. & Manning, C. (2015). A large annotated corpus for learning natural language inference (SNLI). *EMNLP*. [ACL Anthology D15-1075](https://aclanthology.org/D15-1075/)
- Cer, D. et al. (2018). Universal Sentence Encoder. [arXiv:1803.11175](https://arxiv.org/abs/1803.11175)
- Conneau, A. & Kiela, D. (2018). SentEval: An Evaluation Toolkit for Universal Sentence Representations. *LREC*. [ACL Anthology L18-1269](https://aclanthology.org/L18-1269/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `1.0 1.0 / 0.963 0.836`
- notebook extras: `average STS-B test Spearman: 0.43 / SIF STS-B test Spearman: 0.571`

## Episode 17 · Context Changes Everything: ELMo

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Peters, M. et al. (2018). Deep Contextualized Word Representations (ELMo). *NAACL*. [ACL Anthology N18-1202](https://aclanthology.org/N18-1202/)
- McCann, B., Bradbury, J., Xiong, C. & Socher, R. (2017). Learned in Translation: Contextualized Word Vectors (CoVe). *NeurIPS*. [arXiv:1708.00107](https://arxiv.org/abs/1708.00107)
- Howard, J. & Ruder, S. (2018). Universal Language Model Fine-tuning for Text Classification (ULMFiT). *ACL*. [ACL Anthology P18-1031](https://aclanthology.org/P18-1031/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 14 "RNNs and LSTMs". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Pilehvar & Camacho-Collados (2020), chapter on contextualized embeddings. [doi.org/10.1007/978-3-031-02177-0](https://doi.org/10.1007/978-3-031-02177-0)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `1 She opened an account at the bank. / 1 She works as a teller at the bank. / 1 Robbers broke into the bank last night. / 1 I need to call the bank about my card. / 0 The boat drifted toward the bank. / 1 The bank closes at five on Fridays.`
- notebook extras: `layer 6 clusters: [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 1]`

## Episode 18 · Transformers in One Picture: How Tokens Become Contextual Vectors

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Vaswani, A. et al. (2017). Attention Is All You Need. *NeurIPS*. [arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 7 "Transformers and Pretraining". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Ch. 11 "Attention Mechanisms and Transformers". [d2l.ai Ch. 11](https://d2l.ai/chapter_attention-mechanisms-and-transformers/index.html)
- Jain, S. & Wallace, B. (2019). Attention is not Explanation. *NAACL*. [ACL Anthology N19-1357](https://aclanthology.org/N19-1357/)
- Wiegreffe, S. & Pinter, Y. (2019). Attention is not not Explanation. *EMNLP*. [ACL Anthology D19-1002](https://aclanthology.org/D19-1002/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `[[0.03 0.08 0.24 0.11 0.44 0.1 ] /  [0.07 0.18 0.17 0.12 0.37 0.1 ] /  [0.32 0.09 0.06 0.38 0.03 0.12] /  [0.1  0.13 0.2  0.17 0.14 0.26] /  [0.09 0.2  0.13 0.04 0.47 0.07] /  [0.1  0.1  0.11 0.45 0.08 0.17]]`
- panel 2 (ok, 2026-11-28, cpu): `[[1.   0.   0.   0.   0.   0.  ] /  [0.28 0.72 0.   0.   0.   0.  ] /  [0.68 0.2  0.13 0.   0.   0.  ] /  [0.17 0.21 0.33 0.28 0.   0.  ] /  [0.1  0.22 0.14 0.04 0.51 0.  ] /  [0.1  0.1  0.11 0.45 0.08 0.17]]`

## Episode 19 · Inside BERT: Layers, Pooling and Probing

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Devlin, J., Chang, M.-W., Lee, K. & Toutanova, K. (2019). BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. *NAACL*. [ACL Anthology N19-1423](https://aclanthology.org/N19-1423/)
- Liu, Y. et al. (2019). RoBERTa: A Robustly Optimized BERT Pretraining Approach. [arXiv:1907.11692](https://arxiv.org/abs/1907.11692)
- Tenney, I., Das, D. & Pavlick, E. (2019). BERT Rediscovers the Classical NLP Pipeline. *ACL*. [ACL Anthology P19-1452](https://aclanthology.org/P19-1452/)
- Hewitt, J. & Manning, C. (2019). A Structural Probe for Finding Syntax in Word Representations. *NAACL*. [ACL Anthology N19-1419](https://aclanthology.org/N19-1419/)
- Rogers, A., Kovaleva, O. & Rumshisky, A. (2020). A Primer in BERTology: What We Know About How BERT Works. *TACL* 8. [ACL Anthology 2020.tacl-1.54](https://aclanthology.org/2020.tacl-1.54/)
- Reimers, N. & Gurevych, I. (2019). Sentence-BERT (comparison with raw BERT and GloVe averages). *EMNLP*. [ACL Anthology D19-1410](https://aclanthology.org/D19-1410/)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 9 "Masked Language Models". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Zhang et al., *Dive into Deep Learning*, Sec. 15.8 "BERT". [d2l.ai 15.8](https://d2l.ai/chapter_natural-language-processing-pretraining/bert.html)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `cls 0.203 / mean 0.473`
- notebook extras: `layer  0: part-of-speech accuracy 0.788 / layer  4: part-of-speech accuracy 0.859 / layer  8: part-of-speech accuracy 0.865 / layer 12: part-of-speech accuracy 0.848`

## Episode 20 · The Shape of Contextual Space: Anisotropy and Whitening

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Ethayarajh, K. (2019). How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings. *EMNLP*. [ACL Anthology D19-1006](https://aclanthology.org/D19-1006/)
- Gao, J. et al. (2019). Representation Degeneration Problem in Training Natural Language Generation Models. *ICLR*. [arXiv:1907.12009](https://arxiv.org/abs/1907.12009)
- Mu, J. & Viswanath, P. (2018). All-but-the-Top: Simple and Effective Postprocessing for Word Representations. *ICLR*. [arXiv:1702.01417](https://arxiv.org/abs/1702.01417)
- Li, B. et al. (2020). On the Sentence Embeddings from Pre-trained Language Models (BERT-flow). *EMNLP*. [arXiv:2011.05864](https://arxiv.org/abs/2011.05864)
- Su, J., Cao, J., Liu, W. & Ou, Y. (2021). Whitening Sentence Representations for Better Semantics and Faster Retrieval. [arXiv:2103.15316](https://arxiv.org/abs/2103.15316)
- Nie et al. (2024–2025). When Text Embedding Meets Large Language Model: A Comprehensive Survey (anisotropy in LLM embedding spaces). [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `average cosine: 0.50576967`
- panel 2 (ok, 2026-11-28, cpu): `after whitening: -0.0019434436740589746`
- notebook extras: `STS-B Spearman, raw: 0.473 · whitened: 0.477`

## Episode 21 · Sentence-BERT: Siamese Networks for Similarity

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Reimers, N. & Gurevych, I. (2019). Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks. *EMNLP*. [ACL Anthology D19-1410](https://aclanthology.org/D19-1410/)
- Reimers, N. & Gurevych, I. (2020). Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation. *EMNLP*. [arXiv:2004.09813](https://arxiv.org/abs/2004.09813)
- Humeau, S., Shuster, K., Lachaux, M.-A. & Weston, J. (2020). Poly-encoders: Architectures and Pre-training Strategies for Fast and Accurate Multi-sentence Scoring. *ICLR*. [arXiv:1905.01969](https://arxiv.org/abs/1905.01969)
- Cer, D. et al. (2017). SemEval-2017 Task 1: Semantic Textual Similarity (the STS benchmark). [ACL Anthology S17-2001](https://aclanthology.org/S17-2001/)
- Sentence Transformers documentation. [sbert.net](https://sbert.net)

Hands-on (real output, pinned environment):

- not run yet

## Episode 22 · Contrastive Learning, SimCSE and Hard Negatives

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- van den Oord, A., Li, Y. & Vinyals, O. (2018). Representation Learning with Contrastive Predictive Coding (InfoNCE). [arXiv:1807.03748](https://arxiv.org/abs/1807.03748)
- Chen, T., Kornblith, S., Norouzi, M. & Hinton, G. (2020). A Simple Framework for Contrastive Learning of Visual Representations (SimCLR). *ICML*. [arXiv:2002.05709](https://arxiv.org/abs/2002.05709)
- Henderson, M. et al. (2017). Efficient Natural Language Response Suggestion for Smart Reply (in-batch negatives). [arXiv:1705.00652](https://arxiv.org/abs/1705.00652)
- Wang, T. & Isola, P. (2020). Understanding Contrastive Representation Learning through Alignment and Uniformity on the Hypersphere. *ICML*. [arXiv:2005.10242](https://arxiv.org/abs/2005.10242)
- Gao, T., Yao, X. & Chen, D. (2021). SimCSE: Simple Contrastive Learning of Sentence Embeddings. *EMNLP*. [ACL Anthology 2021.emnlp-main.552](https://aclanthology.org/2021.emnlp-main.552/)
- Qu, Y. et al. (2021). RocketQA: An Optimized Training Approach to Dense Passage Retrieval (denoised hard negatives). *NAACL*. [arXiv:2010.08191](https://arxiv.org/abs/2010.08191)
- Sentence Transformers documentation (contrastive losses with in-batch negatives). [sbert.net](https://sbert.net)

Hands-on (real output, pinned environment):

- not run yet

## Episode 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Robertson, S. & Zaragoza, H. (2009). The Probabilistic Relevance Framework: BM25 and Beyond. *Foundations and Trends in IR* 3(4). [doi.org/10.1561/1500000019](https://doi.org/10.1561/1500000019)
- Karpukhin, V. et al. (2020). Dense Passage Retrieval for Open-Domain Question Answering. *EMNLP*. [arXiv:2004.04906](https://arxiv.org/abs/2004.04906)
- Thakur, N. et al. (2021). BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models. *NeurIPS Datasets and Benchmarks*. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
- Izacard, G. et al. (2022). Unsupervised Dense Information Retrieval with Contrastive Learning (Contriever). *TMLR*. [arXiv:2112.09118](https://arxiv.org/abs/2112.09118)
- Nogueira, R. & Cho, K. (2019). Passage Re-ranking with BERT. [arXiv:1901.04085](https://arxiv.org/abs/1901.04085)
- Cormack, G., Clarke, C. & Büttcher, S. (2009). Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods. *SIGIR*. [doi.org/10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 11 "Information Retrieval and RAG". [Book site](https://web.stanford.edu/~jurafsky/slp3/)
- Manning, Raghavan & Schütze (2008), *Introduction to Information Retrieval*, Ch. 11 (Okapi BM25). [nlp.stanford.edu/IR-book](https://nlp.stanford.edu/IR-book/)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `(prints nothing)`
- panel 2 (ok, 2026-11-28, cpu): `(prints nothing)`
- notebook extras: `BM25                     nDCG@10 0.662 / dense                    nDCG@10 0.648 / fusion                   nDCG@10 0.690 / fusion + cross-encoder   nDCG@10 0.686`

## Episode 24 · Late Interaction and Learned Sparse: ColBERT and SPLADE

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Khattab, O. & Zaharia, M. (2020). ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT. *SIGIR*. [arXiv:2004.12832](https://arxiv.org/abs/2004.12832)
- Santhanam, K. et al. (2022). ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction. *NAACL*. [arXiv:2112.01488](https://arxiv.org/abs/2112.01488)
- Formal, T., Piwowarski, B. & Clinchant, S. (2021). SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking. *SIGIR*. [arXiv:2107.05720](https://arxiv.org/abs/2107.05720)
- Formal, T. et al. (2021). SPLADE v2: Sparse Lexical and Expansion Model for Information Retrieval. [arXiv:2109.10086](https://arxiv.org/abs/2109.10086)
- Chen, J. et al. (2024). BGE M3-Embedding: Multi-Lingual, Multi-Functionality, Multi-Granularity Text Embeddings. [arXiv:2402.03216](https://arxiv.org/abs/2402.03216)
- Faysse, M. et al. (2024). ColPali: Efficient Document Retrieval with Vision Language Models. [arXiv:2407.01449](https://arxiv.org/abs/2407.01449)
- Thakur et al. (2021). BEIR. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `['hub', 'shuttle', '##ble', 'telescope', 'discovery', 'galaxies', 'spac…`
- panel 2 (ok, 2026-11-28, cpu): `MaxSim: 9.41687297821045 / matches: [1, 1, 8, 8, 3, 8, 8, 11, 6, 6]`

## Episode 25 · Vector Search at Scale: ANN, HNSW and Product Quantization

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Malkov, Y. & Yashunin, D. (2020). Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs. *IEEE TPAMI* 42(4). [arXiv:1603.09320](https://arxiv.org/abs/1603.09320)
- Jégou, H., Douze, M. & Schmid, C. (2011). Product Quantization for Nearest Neighbor Search. *IEEE TPAMI* 33(1). [doi.org/10.1109/TPAMI.2010.57](https://doi.org/10.1109/TPAMI.2010.57)
- Johnson, J., Douze, M. & Jégou, H. (2019). Billion-scale similarity search with GPUs. *IEEE Transactions on Big Data*. [arXiv:1702.08734](https://arxiv.org/abs/1702.08734)
- Douze, M. et al. (2024). The Faiss library. [arXiv:2401.08281](https://arxiv.org/abs/2401.08281)
- Aumüller, M., Bernhardsson, E. & Faithfull, A. (2020). ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms. *Information Systems* 87. [arXiv:1807.05614](https://arxiv.org/abs/1807.05614)

Hands-on (real output, pinned environment):

- not run yet

## Episode 26 · General-Purpose Embedders: E5, GTE, BGE and Instructions

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Wang, L. et al. (2022). Text Embeddings by Weakly-Supervised Contrastive Pre-training (E5). [arXiv:2212.03533](https://arxiv.org/abs/2212.03533)
- Li, Z. et al. (2023). Towards General Text Embeddings with Multi-stage Contrastive Learning (GTE). [arXiv:2308.03281](https://arxiv.org/abs/2308.03281)
- Xiao, S. et al. (2023). C-Pack: Packed Resources For General Chinese Embeddings (BGE). *SIGIR 2024*. [arXiv:2309.07597](https://arxiv.org/abs/2309.07597)
- Su, H. et al. (2023). One Embedder, Any Task: Instruction-Finetuned Text Embeddings (INSTRUCTOR). *Findings of ACL*. [arXiv:2212.09741](https://arxiv.org/abs/2212.09741)
- Neelakantan, A. et al. (2022). Text and Code Embeddings by Contrastive Pre-Training. [arXiv:2201.10005](https://arxiv.org/abs/2201.10005)
- Ni, J. et al. (2022). Large Dual Encoders Are Generalizable Retrievers (GTR). *EMNLP*. [arXiv:2112.07899](https://arxiv.org/abs/2112.07899)

Hands-on (real output, pinned environment):

- not run yet

## Episode 27 · LLMs as Embedding Models

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Wang, L. et al. (2024). Improving Text Embeddings with Large Language Models (E5-Mistral). *ACL*. [arXiv:2401.00368](https://arxiv.org/abs/2401.00368)
- BehnamGhader, P. et al. (2024). LLM2Vec: Large Language Models Are Secretly Powerful Text Encoders. *COLM*. [arXiv:2404.05961](https://arxiv.org/abs/2404.05961)
- Lee, C. et al. (2024). NV-Embed: Improved Techniques for Training LLMs as Generalist Embedding Models. [arXiv:2405.17428](https://arxiv.org/abs/2405.17428)
- Springer, J. et al. (2024). Repetition Improves Language Model Embeddings (echo embeddings). [arXiv:2402.15449](https://arxiv.org/abs/2402.15449)
- Jiang, T. et al. (2023). Scaling Sentence Embeddings with Large Language Models (prompt-based embeddings). [arXiv:2307.16645](https://arxiv.org/abs/2307.16645)
- Muennighoff, N. et al. (2024). Generative Representational Instruction Tuning (GritLM). [arXiv:2402.09906](https://arxiv.org/abs/2402.09906)
- Lee, J. et al. (2025). Gemini Embedding: Generalizable Embeddings from Gemini. [arXiv:2503.07891](https://arxiv.org/abs/2503.07891)
- Zhang, Y. et al. (2025). Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. [arXiv:2506.05176](https://arxiv.org/abs/2506.05176)
- Schechter Vera, H. et al. (2025). EmbeddingGemma: Powerful and Lightweight Text Representations. [arXiv:2509.20354](https://arxiv.org/abs/2509.20354)
- Babakhin, Y. et al. (2025). Llama-Embed-Nemotron-8B: A Universal Text Embedding Model for Multilingual and Cross-Lingual Tasks. [arXiv:2511.07025](https://arxiv.org/abs/2511.07025)
- Akram, M. K. et al. (2026). jina-embeddings-v5-text: Task-Targeted Embedding Distillation. [arXiv:2602.15547](https://arxiv.org/abs/2602.15547) · [model card](https://huggingface.co/jinaai/jina-embeddings-v5-text-small)
- Tao, C. et al. (2025). LLMs are Also Effective Embedding Models: An In-depth Overview. [arXiv:2412.12591](https://arxiv.org/abs/2412.12591)

Hands-on (real output, pinned environment):

- not run yet

## Episode 28 · Multilingual, Long-Context and Multimodal Embeddings

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Artetxe, M. & Schwenk, H. (2019). Massively Multilingual Sentence Embeddings for Zero-Shot Cross-Lingual Transfer and Beyond (LASER). *TACL* 7. [arXiv:1812.10464](https://arxiv.org/abs/1812.10464)
- Feng, F. et al. (2022). Language-agnostic BERT Sentence Embedding (LaBSE). *ACL*. [arXiv:2007.01852](https://arxiv.org/abs/2007.01852)
- Wang, L. et al. (2024). Multilingual E5 Text Embeddings: A Technical Report. [arXiv:2402.05672](https://arxiv.org/abs/2402.05672)
- Enevoldsen, K. et al. (2025). MMTEB: Massive Multilingual Text Embedding Benchmark. *ICLR*. [arXiv:2502.13595](https://arxiv.org/abs/2502.13595)
- Günther, M. et al. (2023). Jina Embeddings 2: 8192-Token General-Purpose Text Embeddings for Long Documents. [arXiv:2310.19923](https://arxiv.org/abs/2310.19923)
- Chen, J. et al. (2024). BGE M3-Embedding. [arXiv:2402.03216](https://arxiv.org/abs/2402.03216)
- Günther, M. et al. (2024). Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models. [arXiv:2409.04701](https://arxiv.org/abs/2409.04701)
- Anthropic (2024). Introducing Contextual Retrieval. [anthropic.com/news/contextual-retrieval](https://www.anthropic.com/news/contextual-retrieval)
- Radford, A. et al. (2021). Learning Transferable Visual Models From Natural Language Supervision (CLIP). *ICML*. [arXiv:2103.00020](https://arxiv.org/abs/2103.00020)
- Jina AI (2025). jina-embeddings-v4: Universal Embeddings for Multimodal Multilingual Retrieval. [jina.ai news](https://jina.ai/news/jina-embeddings-v4-universal-embeddings-for-multimodal-multilingual-retrieval/)

Hands-on (real output, pinned environment):

- not run yet

## Episode 29 · Efficient Embeddings: Matryoshka and Quantization

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Kusupati, A. et al. (2022). Matryoshka Representation Learning. *NeurIPS*. [arXiv:2205.13147](https://arxiv.org/abs/2205.13147)
- OpenAI (2024). New embedding models and API updates. [openai.com](https://openai.com/index/new-embedding-models-and-api-updates/)
- Shakir, A., Aarsen, T. & Lee, S. (2024). Binary and Scalar Embedding Quantization for Significantly Faster & Cheaper Retrieval. Hugging Face blog. [huggingface.co/blog/embedding-quantization](https://huggingface.co/blog/embedding-quantization)
- Aarsen, T. (2025). Train 400x faster Static Embedding Models with Sentence Transformers. Hugging Face blog. [huggingface.co/blog/static-embeddings](https://huggingface.co/blog/static-embeddings)
- MinishLab (2024). Model2Vec: Distill a Small Fast Model from any Sentence Transformer. Hugging Face blog. [huggingface.co/blog/Pringled/model2vec](https://huggingface.co/blog/Pringled/model2vec)
- Sentence Transformers documentation: [Matryoshka Embeddings](https://sbert.net/examples/training/matryoshka/README.html) and [Embedding Quantization](https://sbert.net/examples/applications/embedding-quantization/README.html)
- Schechter Vera, H. et al. (2025). EmbeddingGemma: Powerful and Lightweight Text Representations. [arXiv:2509.20354](https://arxiv.org/abs/2509.20354)

Hands-on (real output, pinned environment):

- not run yet

## Episode 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Muennighoff, N., Tazi, N., Magne, L. & Reimers, N. (2023). MTEB: Massive Text Embedding Benchmark. *EACL*. [arXiv:2210.07316](https://arxiv.org/abs/2210.07316)
- Enevoldsen, K. et al. (2025). MMTEB: Massive Multilingual Text Embedding Benchmark. *ICLR*. [arXiv:2502.13595](https://arxiv.org/abs/2502.13595)
- MTEB leaderboard: [huggingface.co/spaces/mteb/leaderboard](https://huggingface.co/spaces/mteb/leaderboard) · code: [github.com/embeddings-benchmark/mteb](https://github.com/embeddings-benchmark/mteb)
- Cer, D. et al. (2017). SemEval-2017 Task 1: Semantic Textual Similarity Multilingual and Crosslingual Focused Evaluation. [ACL Anthology S17-2001](https://aclanthology.org/S17-2001/)
- Järvelin, K. & Kekäläinen, J. (2002). Cumulated Gain-Based Evaluation of IR Techniques. *ACM TOIS* 20(4). [doi.org/10.1145/582415.582418](https://doi.org/10.1145/582415.582418)
- Thakur, N. et al. (2021). BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models. *NeurIPS Datasets and Benchmarks*. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
- Zhang, X. et al. (2023). MIRACL: A Multilingual Retrieval Dataset Covering 18 Diverse Languages. *TACL* 11. [ACL Anthology 2023.tacl-1.63](https://aclanthology.org/2023.tacl-1.63/)
- Zhu, D. et al. (2024). LongEmbed: Extending Embedding Models for Long Context Retrieval. *EMNLP*. [arXiv:2404.12096](https://arxiv.org/abs/2404.12096)
- Li, X. et al. (2025). CoIR: A Comprehensive Benchmark for Code Information Retrieval Models. *ACL*. [arXiv:2407.02883](https://arxiv.org/abs/2407.02883)
- Su, H. et al. (2025). BRIGHT: A Realistic and Challenging Benchmark for Reasoning-Intensive Retrieval. *ICLR*. [arXiv:2407.12883](https://arxiv.org/abs/2407.12883)
- Weller, O. et al. (2024). FollowIR: Evaluating and Teaching Information Retrieval Models to Follow Instructions. [arXiv:2403.15246](https://arxiv.org/abs/2403.15246)
- Xiao, C. et al. (2025). MIEB: Massive Image Embedding Benchmark. *ICCV*. [arXiv:2504.10471](https://arxiv.org/abs/2504.10471)
- MTEB maintainers (2025). Introducing RTEB: A New Standard for Retrieval Evaluation. Hugging Face blog. [huggingface.co/blog/rteb](https://huggingface.co/blog/rteb)

Hands-on (real output, pinned environment):

- not run yet

## Episode 31 · The Limits of Embeddings and What the Surveys Say

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Weller, O., Boratko, M., Naim, I. & Lee, J. (2026). On the Theoretical Limitations of Embedding-Based Retrieval. *ICLR*. [arXiv:2508.21038](https://arxiv.org/abs/2508.21038)
- Weller, O., Lawrie, D. & Van Durme, B. (2024). NevIR: Negation in Neural Information Retrieval. *EACL*. [ACL Anthology 2024.eacl-long.139](https://aclanthology.org/2024.eacl-long.139/)
- van den Elsen, C. et al. (2025). Reproducing NevIR: Negation in Neural Information Retrieval. *SIGIR*. [arXiv:2502.13506](https://arxiv.org/abs/2502.13506)
- Su, H. et al. (2025). BRIGHT: A Realistic and Challenging Benchmark for Reasoning-Intensive Retrieval. *ICLR*. [arXiv:2407.12883](https://arxiv.org/abs/2407.12883)
- Shao, R. et al. (2025). ReasonIR: Training Retrievers for Reasoning Tasks. [arXiv:2504.20595](https://arxiv.org/abs/2504.20595)
- Weller, O. et al. (2025). Promptriever: Instruction-Trained Retrievers Can Be Prompted Like Language Models. *ICLR*. [arXiv:2409.11136](https://arxiv.org/abs/2409.11136)
- Morris, J. X., Kuleshov, V., Shmatikov, V. & Rush, A. M. (2023). Text Embeddings Reveal (Almost) As Much As Text. *EMNLP*. [arXiv:2310.06816](https://arxiv.org/abs/2310.06816)
- May, C. et al. (2019). On Measuring Social Biases in Sentence Encoders. *NAACL*. [ACL Anthology N19-1063](https://aclanthology.org/N19-1063/)
- Cao, H. (2024). Recent advances in universal text embeddings: A Comprehensive Review of Top-Performing Methods on the MTEB Benchmark. [arXiv:2406.01607](https://arxiv.org/abs/2406.01607)
- Nie, Z. et al. (2024). When Text Embedding Meets Large Language Model: A Comprehensive Survey. [arXiv:2412.09165](https://arxiv.org/abs/2412.09165)
- Tao, C. et al. (2025). LLMs are Also Effective Embedding Models: An In-depth Overview. [arXiv:2412.12591](https://arxiv.org/abs/2412.12591)
- Zhang, M. et al. (2025). On The Role of Pretrained Language Models in General-Purpose Text Embeddings: A Survey. [arXiv:2507.20783](https://arxiv.org/abs/2507.20783)
- Wei, Y., Song, T., Zhang, S. & Zhao, Y. (2026). A Survey of Reasoning-Intensive Retrieval: Progress and Challenges. *ACL*. [arXiv:2605.00063](https://arxiv.org/abs/2605.00063)

Hands-on (real output, pinned environment):

- panel 1 (ok, 2026-11-28, cpu): `bi-encoder: tensor([[0.8239, 0.8263]]) / cross-encoder: [4.8590274 7.8089366]`
- notebook extras: `bi-encoder    picks the right document in 14 of 20 pairs / cross-encoder picks the right document in 20 of 20 pairs / BM25          picks the right document in 20 of 20 pairs / LIMIT-small recall@2  all-MiniLM-L6-v2  0.162 / LIMIT-small recall@2  BM25              0.991`

## Episode 32 · Capstone: Choosing, Fine-tuning and Shipping an Embedding Model

| Claim (from the narration) | Source | Page / section | Checked by, date |
| --- | --- | --- | --- |
|  |  |  |  |

Sources listed in the guide:

- Wang, K., Thakur, N., Reimers, N. & Gurevych, I. (2022). GPL: Generative Pseudo Labeling for Unsupervised Domain Adaptation of Dense Retrieval. *NAACL*. [arXiv:2112.07577](https://arxiv.org/abs/2112.07577)
- Bonifacio, L., Abonizio, H., Fadaee, M. & Nogueira, R. (2022). InPars: Data Augmentation for Information Retrieval using Large Language Models. [arXiv:2202.05144](https://arxiv.org/abs/2202.05144)
- Dai, Z. et al. (2023). Promptagator: Few-shot Dense Retrieval From 8 Examples. *ICLR*. [arXiv:2209.11755](https://arxiv.org/abs/2209.11755)
- Aarsen, T. (2024). Training and Finetuning Embedding Models with Sentence Transformers v3. Hugging Face blog. [huggingface.co/blog/train-sentence-transformers](https://huggingface.co/blog/train-sentence-transformers)
- Sentence Transformers documentation: [Training Overview](https://sbert.net/docs/training/overview.html) and [Loss Overview](https://sbert.net/docs/training/loss_overview.html)
- Cormack, G., Clarke, C. & Büttcher, S. (2009). Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods. *SIGIR*. [doi.org/10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114)
- Nogueira, R. & Cho, K. (2019). Passage Re-ranking with BERT. [arXiv:1901.04085](https://arxiv.org/abs/1901.04085)
- Lewis, P. et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *NeurIPS*. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
- Morris, J. X. et al. (2023). Text Embeddings Reveal (Almost) As Much As Text. *EMNLP*. [arXiv:2310.06816](https://arxiv.org/abs/2310.06816)
- Jurafsky & Martin, SLP3 (Aug 2026), Ch. 11 "Information Retrieval and RAG". [Book site](https://web.stanford.edu/~jurafsky/slp3/)

Hands-on (real output, pinned environment):

- not run yet
