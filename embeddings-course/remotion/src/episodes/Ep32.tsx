// Episode 32 · Capstone: Choosing, Fine-tuning and Shipping an Embedding Model
// s05's bars are illustrative (the VISUAL line says so, and the label is on screen).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, lerp, pipeline, progress } from "../templates";
import { Dial, Loop, MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const items = ["Arrow", "Window", "Grid", "Dial", "Loop", "Library"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <MeaningMap at={0} box={{ left: 640, top: 300, width: 640, height: 460 }} points={[{ label: "cat", x: -0.5, y: 0.3 }, { label: "dog", x: -0.4, y: 0.4 }, { label: "carburetor", x: 0.7, y: -0.6, color: C.secondary }]} />
      {items.map((m, i) => {
        const a = (i / items.length) * Math.PI * 2, t = progress(f, at("We've come a long way") + i * 6, 25);
        return <div key={m} style={{ position: "absolute", left: lerp(960, 960 + 700 * Math.cos(a), t) - 90, top: lerp(540, 520 + 380 * Math.sin(a), t) - 26, width: 180, textAlign: "center", padding: "10px 0", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: t }}>{m}</div>;
      })}
    </div>
  );
});

const step = (n: number, title: string) => custom((f) => <div style={{ position: "absolute", left: 120, top: 100, padding: "12px 26px", borderRadius: 14, background: C.primary, color: C.background, fontFamily: font.sans, fontSize: size.label, fontWeight: 700, opacity: fade(f, 0, 12) }}>{n} · {title}</div>);
const withStep = (n: number, title: string, Body: React.FC): React.FC => () => { const S = step(n, title); return <><S /><Body /></>; };

const S03 = withStep(1, "Define the job", labels([
  { text: "languages", at: "Which languages" }, { text: "query style", at: "Short questions or long", color: C.secondary }, { text: "document length", at: "How long are the articles", color: C.tertiary }, { text: "speed", at: "How fast must results" },
  { text: "cost", at: "at what cost", color: C.secondary }, { text: "where it runs", at: "run on your own machines", color: C.tertiary }, { text: "privacy", at: "Can the data leave" }, { text: "license", at: "which licenses", color: C.secondary },
], { layout: "grid", cols: 4, top: 300, notes: [{ text: "Rules out half the leaderboard", at: "rule out half the leaderboard", color: "primary" }] }));

const S04 = withStep(2, "Build the test", custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 220, width: 900, height: 560, borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, padding: 26, boxSizing: "border-box", opacity: fade(f, 0, 15) }}>
      {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: C.text, marginBottom: 18, opacity: fade(f, at("A hundred real questions") + i * 4, 10) }}><span>query {i + 1}: “how do I …?”</span><span style={{ color: C.primary }}>→ article #{100 + i * 37}</span></div>)}
    </div>
    {["recall@10", "nDCG@10"].map((m, i) => <div key={m} style={{ position: "absolute", left: 1320, top: 320 + i * 120, padding: "14px 26px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: size.label, color: C.text, opacity: fade(f, at("This is the benchmark") + i * 8, 12) }}>{m}</div>)}
  </div>
)));

const S05 = withStep(3, "Baselines", custom((f, at) => {
  const b: [string, number, string][] = [["BM25", 0.55, "Start with BM25"], ["small embedder", 0.6, "a small open embedder"], ["large embedder", 0.66, "and a larger one"], ["hybrid", 0.72, "Then hybrid search"], ["hybrid + reranker", 0.8, "cross-encoder reranker"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {b.map(([l, h, cue], i) => (
        <React.Fragment key={l}>
          <div style={{ position: "absolute", left: 300 + i * 290, top: 760 - 480 * h * progress(f, at(cue), 25), width: 180, height: 480 * h * progress(f, at(cue), 25), background: i > 2 ? C.primary : C.muted, borderRadius: "10px 10px 0 0" }} />
          <div style={{ position: "absolute", left: 250 + i * 290, width: 280, textAlign: "center", top: 780, fontSize: 30, color: C.text }}>{l}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1500, top: 200, fontSize: size.minText, color: C.muted }}>illustrative</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("Measure; don't assume"), 15) }}>Measure; don't assume.</div>
    </div>
  );
}));

const S06 = withStep(4, "Choose", labels([
  { text: "license", at: "Check the license" }, { text: "languages", at: "the languages", color: C.secondary }, { text: "max tokens", at: "maximum input length", color: C.tertiary },
  { text: "prefix or instruction", at: "required prefixes", mark: "a missing prefix can quietly cost" }, { text: "pooling", at: { after: "required prefixes", by: 10 }, color: C.secondary }, { text: "Matryoshka dims", at: "supports truncation", color: C.tertiary }, { text: "quantization", at: "and quantization" },
], { layout: "grid", cols: 4, top: 300 }));

const S07 = withStep(5, "Fine-tune, if needed", custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 300, width: 340, padding: "22px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.muted}`, fontSize: size.label, color: C.text, opacity: fade(f, at("generate questions for your own documents"), 15) }}>your articles</div>
    <div style={{ position: "absolute", left: 560, top: 300, width: 340, padding: "22px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.tertiary}`, fontSize: size.label, color: C.text, opacity: fade(f, at("let a language model generate") , 15) }}>LLM writes questions</div>
    <div style={{ position: "absolute", left: 980, top: 300, width: 240, padding: "22px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.negative}`, fontSize: size.label, color: C.text, opacity: fade(f, at("good enough for simple"), 15) }}>filter</div>
    <div style={{ position: "absolute", left: 1280, top: 140, scale: 0.6, transformOrigin: "0 0", opacity: fade(f, at("Then train with the contrastive recipe"), 15) }}><Loop step={(["predict", "compare", "nudge"] as const)[Math.floor(f / 30) % 3]} cx={420} cy={420} r={200} /></div>
    <div style={{ position: "absolute", left: 140, top: 560, fontSize: size.label, color: C.text, opacity: fade(f, at("in-batch negatives plus mined hard negatives"), 15) }}>in-batch + hard negatives · false negatives removed</div>
    <div style={{ position: "absolute", left: 140, top: 640, fontSize: size.label, color: C.secondary, opacity: fade(f, at("Matryoshka training"), 15) }}>🪆 Matryoshka loss → truncatable vectors</div>
    <div style={{ position: "absolute", left: 140, top: 760, fontSize: size.label, color: C.primary, opacity: fade(f, at("keep checking your held-out test set"), 15) }}>keep checking the held-out test set</div>
  </div>
)));

const S08 = withStep(6, "Ship", custom((f, at) => {
  const docs = ["chunk", "embed in batches", "normalize", "quantize", "index (HNSW)"];
  const qs = ["add prefix", "embed", "top 100", "fuse with BM25", "rerank top 20", "results"];
  const row = (items: string[], y: number, cue: string, c: string) => items.map((t, i) => (
    <React.Fragment key={t}>
      {i > 0 && <div style={{ position: "absolute", left: 140 + i * (1700 / items.length) - 34, top: y + 26, width: 28, height: 4, background: C.muted, opacity: fade(f, at(cue) + i * 8, 10) }} />}
      <div style={{ position: "absolute", left: 140 + i * (1700 / items.length), top: y, width: 1700 / items.length - 44, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${c}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at(cue) + i * 8, 10) }}>{t}</div>
    </React.Fragment>
  ));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 260, fontSize: size.minText, color: C.muted }}>documents</div>
      {row(docs, 320, "Documents are chunked", C.primary)}
      <div style={{ position: "absolute", left: 140, top: 520, fontSize: size.minText, color: C.muted, opacity: fade(f, at("At query time"), 15) }}>queries</div>
      {row(qs, 580, "At query time", C.secondary)}
    </div>
  );
}));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 260, width: 440, height: 300, borderRadius: 16, border: `3px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text }}>vector index</div>
    <div style={{ position: "absolute", left: 660, top: 300, padding: "16px 22px", borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, at("Store the model name"), 15) }}>model · version · prefix · pooling · chunking</div>
    {["ANN recall", "latency", "test-set score"].map((l, i) => <div key={l} style={{ position: "absolute", left: 1300, top: 620 + i * 80, display: "flex", alignItems: "center", gap: 20, fontSize: size.label, color: C.text, opacity: fade(f, at("Monitor approximate-search recall") + i * 8, 12) }}><div style={{ width: 30, height: 30, borderRadius: 15, background: C.primary, boxShadow: `0 0 16px ${C.primary}` }} />{l}</div>)}
    <div style={{ position: "absolute", left: 200, top: 640, width: 900, fontSize: size.label, color: C.negative, opacity: fade(f, at("Protect the vector store"), 15) }}>protect vectors like text · delete a person's vectors too</div>
  </div>
));

const S13 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <MeaningMap at={-1000} points={[{ label: "cat (model A)", x: -0.6, y: 0.4, color: C.primary }, { label: "cat (model B)", x: 0.6, y: -0.5, color: C.tertiary }, { label: "", x: -1, y: -1, color: "transparent" }, { label: "", x: 1, y: 1, color: "transparent" }]} links={f >= at("Mixing them in one index") ? [["cat (model A)", "cat (model B)"]] : []} linkAt={at("Mixing them in one index")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.heading - 8, fontWeight: 600, color: C.negative, opacity: fade(f, at("Change the model, re-embed everything"), 15) }}>New model? Re-embed everything.</div>
  </div>
));

const ERAS = ["one-hot", "co-occurrence", "PMI & SVD", "word2vec · GloVe · fastText", "subwords", "ELMo · BERT", "SBERT · SimCSE", "DPR · ColBERT · SPLADE", "E5 · GTE · BGE", "LLM embedders", "Matryoshka · quantization", "benchmarks & limits"];
const S14 = custom((f, at) => {
  const fold = progress(f, at("one idea held"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {ERAS.map((e, i) => {
        const t = progress(f, (i * at("one idea held")) / ERAS.length, 12);
        const x = 160 + (i % 4) * 420, y = 200 + Math.floor(i / 4) * 170;
        return <div key={e} style={{ position: "absolute", left: lerp(x, 900, fold), top: lerp(y, 500, fold), width: 380, padding: "16px 0", textAlign: "center", borderRadius: 14, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: t * (1 - fold) }}>{e}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontSize: size.heading - 4, fontWeight: 700, color: C.primary, opacity: fold }}>meaning, stored as geometry</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, at("Now go build something"), 15) }}>Now go build something.</div>
    </div>
  );
});

export const ep32: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s13: S13, s14: S14 },
  keyScene: "s08",
  recapLabels: ["Define, test, baseline", "Choose, fine-tune, ship", "Re-embed on model change"],
  citations: { s04: "Aarsen, 2024", s05: ["Cormack et al., 2009", "Nogueira & Cho, 2019"], s06: "sbert.net", s07: ["Wang et al., 2022 (GPL)", "Bonifacio et al., 2022", "Dai et al., 2023"], s08: ["Lewis et al., 2020 (RAG)", "SLP3, Ch. 11"], s09: "Morris et al., 2023" },
  thumbnailWords: "Ship It",
};
