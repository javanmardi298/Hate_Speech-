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


# ---------------------------------------------------------------- LM series objects (guide 3.E–3.F)
# Project Gutenberg eBook #100 from an official mirror (gutenberg.org refuses automated downloads)
GUTENBERG_SHAKESPEARE = "https://mirrors.xmission.com/gutenberg/1/0/100/100-0.txt"


def shakespeare_text() -> str:
    """The complete works (public domain, Project Gutenberg eBook #100), header and licence
    footer removed, as one string (guide 3.E)."""
    out = WORK / "shakespeare.txt"
    if not out.exists():
        raw = download(GUTENBERG_SHAKESPEARE, "pg100-0.txt").read_text(encoding="utf-8-sig")
        a = raw.find("*** START OF THE PROJECT GUTENBERG EBOOK")
        b = raw.find("*** END OF THE PROJECT GUTENBERG EBOOK")
        body = raw[raw.find("\n", a) + 1: b] if a != -1 and b != -1 else raw
        out.write_text(body.strip() + "\n", encoding="utf-8")
    return out.read_text(encoding="utf-8")


def load_gpt2(name: str = "gpt2"):
    from transformers import AutoModelForCausalLM, AutoTokenizer
    tok = AutoTokenizer.from_pretrained(name)
    model = AutoModelForCausalLM.from_pretrained(name).eval()
    return model, tok


def load_qwen(name: str = "Qwen/Qwen3-0.6B"):
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer
    tok = AutoTokenizer.from_pretrained(name)
    model = AutoModelForCausalLM.from_pretrained(name, torch_dtype=torch.float32).eval()
    return model, tok


def next_token_probs(model, tok, text: str, k: int = 5):
    import torch
    ids = tok(text, return_tensors="pt").input_ids
    with torch.no_grad():
        p = torch.softmax(model(ids).logits[0, -1], -1)
    top = torch.topk(p, k)
    return [(tok.decode(int(i)), float(v)) for v, i in zip(*top)]


def lm_objects(ns: dict, gpt2: bool = True, qwen: bool = False, corpus: bool = False) -> None:
    """Define the shared notebook objects in namespace ns, once per module (guide 3.F)."""
    if corpus and "shakespeare" not in ns:
        ns["shakespeare"] = shakespeare_text()
    if gpt2 and "gpt2" not in ns:
        ns["gpt2"], ns["tok"] = load_gpt2()
    if qwen and "qwen" not in ns:
        ns["qwen"], ns["qtok"] = load_qwen()
    ns["next_token_probs"] = next_token_probs
