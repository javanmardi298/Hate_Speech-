"""Helpers for the notebook-only setup cells (series copy; shared logic as in notebooks/setup/helpers.py).

The code on screen (the Hands-on panels in the guide) never defines its data:
variables such as `passages` or `corpus_texts` are created here, in cells that
are marked "notebook-only" in the module notebooks (guide 3.10, Step 3).

Environment variables
  EMB_WORK   working directory for downloads and saved models (default: notebooks/work)
  EMB_QUICK  "1" = smaller data for a fast smoke test. Outputs from a quick run are
             never used on screen: run_handson.py refuses to save them as real output.
"""
from __future__ import annotations

import io
import json
import os
import random
import urllib.request
import zipfile
from contextlib import redirect_stdout
from pathlib import Path

HERE = Path(__file__).resolve().parent
SERIES_BASE = HERE.parents[1]          # series/<code>
ROOT = HERE.parents[3]                 # the channel repository
EPISODES = SERIES_BASE / "episodes"
WORK = Path(os.environ.get("EMB_WORK", ROOT / "notebooks" / "work"))
QUICK = os.environ.get("EMB_QUICK") == "1"
WORK.mkdir(parents=True, exist_ok=True)


def say(*args):
    """Notebook-only messages. Printed to stdout only when not capturing a panel."""
    print("[setup]", *args)


def download(url: str, name: str | None = None) -> Path:
    path = WORK / (name or url.rsplit("/", 1)[-1])
    if not path.exists():
        say(f"downloading {url}")
        tmp = path.with_suffix(path.suffix + ".part")
        urllib.request.urlretrieve(url, tmp)
        tmp.rename(path)
    return path


def head_lines(url: str, n: int, name: str) -> Path:
    """Download only the first n lines of a large text file (for .vec files)."""
    path = WORK / name
    if path.exists():
        return path
    say(f"streaming the first {n:,} lines of {url}")
    with urllib.request.urlopen(url) as resp, open(path, "w", encoding="utf-8") as out:
        for i, line in enumerate(io.TextIOWrapper(resp, encoding="utf-8", errors="ignore")):
            if i > n:
                break
            out.write(line)
    return path


def get_text8() -> Path:
    """text8: the first 100 MB of English Wikipedia, cleaned (CC BY-SA, see guide 6.6)."""
    path = WORK / "text8"
    if not path.exists():
        z = download("http://mattmahoney.net/dc/text8.zip")
        with zipfile.ZipFile(z) as f:
            f.extract("text8", WORK)
    return path


def text8_lines(name: str = "text8_lines.txt", words_per_line: int = 1000) -> Path:
    path = WORK / name
    if not path.exists():
        words = get_text8().read_text().split()
        with open(path, "w") as f:
            for i in range(0, len(words), words_per_line):
                f.write(" ".join(words[i:i + words_per_line]) + "\n")
    return path


def hf_column(dataset: str, column: str, config: str | None = None, split: str = "train",
              n: int | None = None, seed: int | None = None) -> list[str]:
    from datasets import load_dataset
    ds = load_dataset(dataset, config, split=split)
    if seed is not None:
        ds = ds.shuffle(seed=seed)
    if n is not None:
        ds = ds.select(range(min(n, len(ds))))
    return list(ds[column])


def load_vec(path: Path, limit: int | None = None):
    """Read a fastText .vec file into (words, matrix)."""
    import numpy as np
    words, rows = [], []
    with open(path, encoding="utf-8", errors="ignore") as f:
        next(f)
        for line in f:
            parts = line.rstrip().split(" ")
            if len(parts) != 301:
                continue
            words.append(parts[0])
            rows.append(np.asarray(parts[1:], dtype="float32"))
            if limit and len(words) >= limit:
                break
    return words, np.stack(rows)


def episode_panels(n: int) -> list[str]:
    script = json.loads((EPISODES / f"ep{n:02d}" / "script.json").read_text())
    return ["\n".join(sc["code"]["lines"]) for sc in script["scenes"] if sc["kind"] == "notebook"]


SECTION = "# %% "


def setup_sections(n: int) -> dict[str, str]:
    """Sections of notebooks/setup/epNN.py.

    The file starts with the code that runs before panel 1. Optional markers:
      # %% before panel 2     runs just before panel 2 (and so on)
      # %% extras             notebook-only cells after the last panel
    """
    src = (HERE / f"ep{n:02d}.py").read_text(encoding="utf-8")
    sections, name, buf = {}, "before panel 1", []
    for line in src.splitlines(keepends=True):
        if line.startswith(SECTION):
            sections[name] = "".join(buf)
            name, buf = line[len(SECTION):].strip(), []
        else:
            buf.append(line)
    sections[name] = "".join(buf)
    return sections


def require(ns: dict, n: int, panels: int | None = None, quiet: bool = True) -> None:
    """Make sure Episode n's panels have run in namespace ns (cross-episode variables).

    panels: run only the first `panels` panels (e.g. a helper function in panel 1).
    """
    done = ns.setdefault("_episodes_done", set())
    key = n if panels is None else (n, panels)
    if n in done or key in done:
        return
    say(f"running Episode {n}'s setup and panels first (it defines variables used here)")
    sec = setup_sections(n)
    codes = episode_panels(n)
    codes = codes if panels is None else codes[:panels]
    sink = io.StringIO()
    with redirect_stdout(sink) if quiet else _nullcontext():
        exec(compile(sec.get("before panel 1", ""), f"setup/ep{n:02d}.py", "exec"), ns)
        for i, code in enumerate(codes, 1):
            pre = sec.get(f"before panel {i}", "") if i > 1 else ""
            if pre.strip():
                exec(compile(pre, f"setup/ep{n:02d}.py[before panel {i}]", "exec"), ns)
            exec(compile(code, f"ep{n:02d}_panel{i}", "exec"), ns)
    done.add(key)


class _nullcontext:
    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False


def save_visual(n: int, name: str, data, model: str, dataset: str, **meta) -> Path:
    """Real numbers for the animation (3.10, Step 3): episodes/epNN/data/<name>.json."""
    import datetime
    path = EPISODES / f"ep{n:02d}" / "data" / f"{name}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = {"model": model, "dataset": dataset, "date": datetime.date.today().isoformat(),
               "quick_run": QUICK, **meta, "data": data}
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    say(f"saved {path.relative_to(ROOT)}")
    return path


def seeded(seed: int = 0):
    random.seed(seed)
    try:
        import numpy as np
        np.random.seed(seed)
    except ImportError:
        pass
    try:
        import torch
        torch.manual_seed(seed)
    except ImportError:
        pass


def ndcg_at_10(ranked_ids: list, relevant: dict) -> float:
    """nDCG@10 for one query. relevant: {doc_id: grade}."""
    import math
    dcg = sum(relevant.get(d, 0) / math.log2(i + 2) for i, d in enumerate(ranked_ids[:10]))
    ideal = sorted(relevant.values(), reverse=True)[:10]
    idcg = sum(g / math.log2(i + 2) for i, g in enumerate(ideal))
    return dcg / idcg if idcg else 0.0


def load_scifact():
    """BEIR SciFact (CC BY-SA 4.0): corpus ids/texts, test queries, qrels."""
    from datasets import load_dataset
    corpus = load_dataset("BeIR/scifact", "corpus", split="corpus")
    queries = load_dataset("BeIR/scifact", "queries", split="queries")
    qrels_ds = load_dataset("BeIR/scifact-qrels", split="test")
    doc_ids = list(corpus["_id"])
    texts = [(t + ". " + x).strip(". ") for t, x in zip(corpus["title"], corpus["text"])]
    qrels: dict[str, dict[str, int]] = {}
    for row in qrels_ds:
        qrels.setdefault(str(row["query-id"]), {})[str(row["corpus-id"])] = int(row["score"])
    qtext = {q: t for q, t in zip(queries["_id"], queries["text"]) if q in qrels}
    return doc_ids, texts, qtext, qrels


# ---------------------------------------------------------------- RAG series objects (guide 3.E–3.F)
# Notebook-only definitions: the module notebooks define these in hidden setup cells; the code on screen
# uses them. Functions that a panel also shows on screen (hybrid, rerank, grounded, …) are defined here
# exactly as in their episode, so later episodes can reuse them (guide 3.F, "re-defines the objects").
import datetime as _dt
import re as _re

LUMEN = SERIES_BASE / "data" / "lumen"
GEN_MODEL = os.environ.get("RAG_GEN_MODEL", "Qwen/Qwen3-1.7B")
EMB_MODEL = "BAAI/bge-small-en-v1.5"
RERANK_MODEL = "BAAI/bge-reranker-base"
TODAY = "1 December 2026"          # the recording date
CURRENT_EP = {"n": None}
_LLM = {}


def load_docs():
    return json.loads((LUMEN / "lumen.json").read_text(encoding="utf-8"))


def _llm_model():
    if "m" not in _LLM:
        import torch
        from transformers import AutoModelForCausalLM, AutoTokenizer
        tok = AutoTokenizer.from_pretrained(GEN_MODEL)
        torch.set_num_threads(int(os.environ.get("RAG_THREADS", "2")))
        dtype = torch.float32 if os.environ.get("RAG_FP32") else torch.bfloat16
        model = AutoModelForCausalLM.from_pretrained(GEN_MODEL, torch_dtype=dtype).eval()
        _LLM["m"], _LLM["t"] = model, tok
    return _LLM["m"], _LLM["t"]


def llm(prompt, model=GEN_MODEL, temperature=0.0, seed=7, max_new_tokens=int(os.environ.get("RAG_MAX_NEW", "320")), **kw):
    """Same signature as the notebook's OpenAI-compatible helper (guide 3.F). In this build it runs the
    generator locally with transformers: greedy decoding (temperature 0), Qwen3 thinking switched off.
    Every call is logged to data/llm_log.json (model, temperature, seed, date; bible 3.9 item 16)."""
    import torch
    m, tok = _llm_model()
    torch.manual_seed(seed)
    text = tok.apply_chat_template([{"role": "user", "content": prompt}], tokenize=False,
                                   add_generation_prompt=True, enable_thinking=False)
    enc = tok(text, return_tensors="pt")
    ids = enc.input_ids
    with torch.no_grad():
        out = m.generate(ids, attention_mask=enc.attention_mask, max_new_tokens=max_new_tokens, do_sample=temperature > 0,
                         temperature=temperature or None, top_p=None, top_k=None, pad_token_id=tok.eos_token_id)
    reply = tok.decode(out[0, ids.shape[1]:], skip_special_tokens=True).strip()
    n = CURRENT_EP["n"]
    if n is not None:
        p = EPISODES / f"ep{n:02d}" / "data" / "llm_log.json"
        p.parent.mkdir(parents=True, exist_ok=True)
        log = json.loads(p.read_text()) if p.exists() else {"model": model, "temperature": temperature, "seed": seed,
                                                            "decoding": "greedy, thinking off", "calls": []}
        log["calls"].append({"date": _dt.date.today().isoformat(), "prompt_chars": len(prompt), "reply": reply[:400]})
        p.write_text(json.dumps(log, indent=2, ensure_ascii=False))
    return reply


def rag_objects(ns: dict, n: int, emb_model: bool = True, bm25: bool = True, reranker: bool = False) -> None:
    """Define the shared notebook objects of guide 3.F in namespace ns."""
    import numpy as np
    CURRENT_EP["n"] = n
    llm_log = EPISODES / f"ep{n:02d}" / "data" / "llm_log.json"
    if llm_log.exists() and not ns.get("_llm_log_reset"):
        llm_log.unlink()
    ns["_llm_log_reset"] = True
    docs = load_docs()
    ns.update(docs=docs, by_id={d["id"]: d for d in docs}, texts=[d["text"] for d in docs], llm=llm,
              customers={"1182": "14 March 2025"}, TODAY=TODAY, np=np)
    ns["words"] = lambda t: set(_re.findall(r"\w+", t.lower()))
    def retrieve(q, k=2):
        scored = [(len(ns["words"](q) & ns["words"](d["text"])), d["id"]) for d in docs]
        return sorted(scored, reverse=True)[:k]
    ns["retrieve"] = retrieve
    if emb_model:
        from sentence_transformers import SentenceTransformer
        if "emb" not in _LLM:
            _LLM["emb"] = SentenceTransformer(EMB_MODEL)
        ns["emb"] = _LLM["emb"]
        ns["E"] = ns["emb"].encode(ns["texts"], normalize_embeddings=True)
    if bm25:
        import bm25s
        index = bm25s.BM25(); index.index(bm25s.tokenize(ns["texts"], stopwords="en", show_progress=False), show_progress=False)
        ns["bm25"] = index
        def bm25_ids(q, k=5):
            hits, _ = index.retrieve(bm25s.tokenize([q], stopwords="en", show_progress=False), k=k, show_progress=False)
            return [docs[i]["id"] for i in hits[0]]
        def dense_ids(q, k=5):
            s = ns["E"] @ ns["emb"].encode(q, normalize_embeddings=True)
            return [docs[i]["id"] for i in s.argsort()[::-1][:k]]
        def rrf(*lists, k=60):
            score = {}
            for lst in lists:
                for r, d in enumerate(lst, start=1):
                    score[d] = score.get(d, 0) + 1 / (k + r)
            return sorted(score, key=score.get, reverse=True)
        def hybrid(q, k=3, n=10):
            return rrf(bm25_ids(q, n), dense_ids(q, n))[:k]
        def hybrid_as(groups, q, k=3, n=20):
            ok = [d["id"] for d in docs if d["access"] in groups and d.get("trust", "first-party") == "first-party"]   # permission + trust filters inside the search (Ep 6, Ep 26)
            return [i for i in hybrid(q, k=len(docs), n=len(docs)) if i in ok][:k]
        ns.update(bm25_ids=bm25_ids, dense_ids=dense_ids, rrf=rrf, hybrid=hybrid, hybrid_as=hybrid_as)
    if reranker:
        from sentence_transformers import CrossEncoder
        if "ce" not in _LLM:
            _LLM["ce"] = CrossEncoder(RERANK_MODEL)
        ce = _LLM["ce"]
        by_id = ns["by_id"]
        def rerank(q, ids, k=3):
            s = ce.predict([(q, by_id[i]["text"]) for i in ids])
            return [ids[j] for j in s.argsort()[::-1][:k]]
        ns.update(ce=ce, rerank=rerank)


TEMPLATE = """Answer the question using only the sources.
- Quote numbers and conditions exactly. Cite sources like [id].
- If the sources do not contain the answer, reply exactly:
  NOT IN SOURCES
Sources:
{ctx}
Question: {q}"""


def rag_answering(ns: dict) -> None:
    """Episodes 12–13 and 15's functions (grounded, sufficient, supports, route, self_ask), as on screen."""
    by_id, llm_, hybrid = ns["by_id"], ns["llm"], ns["hybrid"]
    ns["TEMPLATE"] = TEMPLATE
    def grounded(q, ids):
        ctx = "\n".join(f"[{i}] {by_id[i]['text']}" for i in ids)
        return llm_(TEMPLATE.format(ctx=ctx, q=q))
    def sufficient(q, ids):
        ctx = "\n".join(by_id[i]["text"] for i in ids)
        v = llm_(f"Do the sources contain enough to answer the question?\n{ctx}\nQuestion: {q}\nReply YES or NO.")
        return v.strip().upper().startswith("YES")
    def supports(passage, claim):
        v = llm_(f"Passage: {passage}\nClaim: {claim}\nIs the claim fully supported by the passage? YES or NO.")
        return v.strip().upper().startswith("YES")
    def route(q):
        label = llm_("Classify the question as CHAT (no facts needed), SIMPLE (one lookup) or COMPLEX (several lookups).\n"
                     f"Question: {q}\nLabel:").strip().upper()
        hit = [c for c in ("CHAT", "SIMPLE", "COMPLEX") if c in label]
        return hit[0] if hit else "SIMPLE"
    def self_ask(q, max_hops=3):
        notes = ""
        for _ in range(max_hops):
            step = llm_(f"Question: {q}\nKnown: {notes}\nIf you can answer, reply 'ANSWER: ...'. Else reply 'SEARCH: <query>'.")
            if step.startswith("ANSWER:"):
                return step, notes
            hit = hybrid(step.removeprefix("SEARCH:").strip(), k=1)[0]
            notes += f"\n[{hit}] {by_id[hit]['text'][:300]}"
        return "No answer within the hop budget.", notes
    def split_cited(ans):
        return [(s, _re.findall(r"\[([\w-]+)\]", s)) for s in _re.split(r"(?<=[.!?])\s+", ans) if s.strip()]
    def verified(s, cites):
        return any(supports(by_id[c]["text"], s) for c in cites if c in by_id)
    ns.update(grounded=grounded, sufficient=sufficient, supports=supports, route=route, self_ask=self_ask,
              split_cited=split_cited, verified=verified)


# Small evaluation sets written for the notebook (guide 3.F: the agent's own golden data, reviewed by the owner).
GOLD = [("How long does EU shipping take?", {"shipping-faq"}),
        ("What does E-217 mean on the X3?", {"rover-x3-manual", "x3-quickstart-copy"}),
        ("Is two-factor login required?", {"it-onboarding"}),
        ("What is the meal allowance per day on business trips?", {"travel-policy-2026"}),
        ("How long is the warranty on batteries?", {"warranty"}),
        ("Where do I charge the robot at night?", {"glossary"})]
GOLD_HELDOUT = [("What is the payload of the X3?", {"rover-x3-manual"}),
                ("How often should the lidar be cleaned?", {"maintenance-table"}),
                ("How many days a year can I work from abroad?", {"remote-work"}),
                ("Where should I report a security vulnerability?", {"security-contact"}),
                ("Does Lumen offer a dental plan?", set()),
                ("What is the lowest temperature for charging a battery?", {"battery-safety"})]
