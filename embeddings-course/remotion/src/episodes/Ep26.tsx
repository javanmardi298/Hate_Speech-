// Episode 26 · General-Purpose Embedders: E5, GTE, BGE and Instructions
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, layer, pipeline, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const tasks = ["search the web", "cluster news", "find duplicates", "sort emails", "find code"];
  const ok = at("did all of them well");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 760, top: 400, width: 400, height: 240, borderRadius: 22, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, ok - 20, 15) }}>one model</div>
      {tasks.map((t, i) => {
        const a = (i / tasks.length) * Math.PI * 2 - Math.PI / 2;
        return <div key={t} style={{ position: "absolute", left: 960 + 560 * Math.cos(a) - 170, top: 520 + 340 * Math.sin(a) - 30, width: 340, textAlign: "center", padding: "12px 0", borderRadius: 14, border: `2px solid ${f >= ok ? C.primary : C.panelBorder}`, fontSize: size.minText, color: C.text, opacity: fade(f, i * 6, 12) }}>{t}{f >= ok + i * 6 ? " ✓" : ""}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontSize: size.label + 4, color: C.secondary, opacity: fade(f, at("How?"), 15) }}>One model for all?</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const pairs = ["title ↔ article", "question ↔ forum answer", "post ↔ comment", "query ↔ clicked page"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 180, fontSize: size.label + 4, color: C.primary, fontWeight: 700, opacity: fade(f, at("Stage one"), 15) }}>Stage 1 · weakly supervised pre-training</div>
      {pairs.map((p, i) => <div key={p} style={{ position: "absolute", left: 200 + (i % 2) * 520, top: 280 + Math.floor(i / 2) * 100, padding: "12px 22px", borderRadius: 12, border: `2px solid ${C.primary}`, fontSize: size.minText, color: C.text, opacity: fade(f, at(["A title and its article", "A question and an answer", "A post and its comment", "Hundreds of millions"][i]), 12) }}>{p}</div>)}
      <div style={{ position: "absolute", left: 200, top: 500, fontSize: size.minText, color: C.muted, opacity: fade(f, at("Hundreds of millions"), 15) }}>hundreds of millions of pairs · in-batch negatives · large batches</div>
      <div style={{ position: "absolute", left: 160, top: 620, fontSize: size.label + 4, color: C.secondary, fontWeight: 700, opacity: fade(f, at("Stage two"), 15) }}>Stage 2 · labeled fine-tuning</div>
      <div style={{ position: "absolute", left: 200, top: 710, fontSize: size.label, color: C.text, opacity: fade(f, at("smaller, high-quality labeled datasets"), 15) }}>queries with relevant passages · NLI · mined hard negatives</div>
    </div>
  );
});

const S04 = layer(
  labels([{ text: "Reddit", at: "sources like Reddit" }, { text: "Stack Exchange", at: "Stack Exchange", color: C.secondary }, { text: "Wikipedia", at: "Wikipedia", color: C.tertiary }, { text: "papers", at: "scientific papers" }], { top: 200, title: "CCPairs (E5)" }),
  custom((f, at) => (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontSize: size.label + 2, color: C.primary, opacity: fade(f, at("first model to beat BM25"), 15) }}>first to beat BM25 on BEIR without labeled data</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 580, display: "flex", justifyContent: "center", gap: 60, opacity: fade(f, at("inputs carry prefixes"), 15) }}>
        {["query:", "passage:"].map((p) => <div key={p} style={{ padding: "18px 34px", borderRadius: 14, border: `4px solid ${C.secondary}`, fontFamily: font.mono, fontSize: 56, color: C.secondary }}>{p}</div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.negative, opacity: fade(f, at("Leave them out"), 15) }}>leave them out → quality drops</div>
    </div>
  )),
);

const S05 = compare(
  { title: "GTE (Alibaba, 2023)", items: [{ text: "diverse multi-stage data", at: "especially diverse mix" }, { text: "~100M params beat much larger models", at: "about a hundred million parameters" }], color: C.primary },
  { title: "BGE · C-Pack (BAAI)", items: [{ text: "training data", at: "training data, a benchmark" }, { text: "Chinese benchmark", at: "a benchmark for Chinese" }, { text: "models: small · base · large", at: "a family of models" }], color: C.secondary },
);

const S06 = custom((f, at) => {
  const insts: [string, string, string][] = [["Represent the question for retrieving supporting documents", C.primary, "retrieving supporting documents"], ["Represent the question for classifying its topic", C.tertiary, "different vectors for different"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: 56, color: C.text, opacity: fade(f, 0, 15) }}>“How do vaccines work?”</div>
      {insts.map(([t, c, cue], i) => (
        <div key={t} style={{ position: "absolute", left: 160, top: 320 + i * 180, display: "flex", alignItems: "center", gap: 40, opacity: fade(f, at(cue), 15) }}>
          <div style={{ width: 1100, padding: "16px 24px", borderRadius: 14, border: `3px solid ${c}`, fontSize: size.minText, color: C.text }}>{t}</div>
          <div style={{ width: 30, height: 30, borderRadius: 15, background: c, boxShadow: `0 0 20px ${c}` }} />
          <div style={{ fontSize: size.minText, color: c }}>vector {i + 1}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("similarity depends on the task"), 15) }}>similarity depends on the task</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 300, width: 900, padding: "24px 30px", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 36, color: C.text, lineHeight: 1.4, opacity: fade(f, 0, 15) }}>
      Instruct: Given a web search query,<br />retrieve relevant passages<br />Query: …
    </div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1250, top: 240 + i * 150, width: 460, padding: "26px 24px", borderRadius: 14, border: `2px solid ${C.primary}`, fontSize: size.minText, color: C.text, opacity: fade(f, at("documents are embedded without one") + i * 6, 12) }}>document {i + 1} · no instruction</div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("serve many tasks"), 15) }}>one document index, many tasks</div>
  </div>
));

const S08 = compare(
  { title: "symmetric", items: [{ text: "sentence ↔ sentence", at: "Symmetric tasks" }, { text: "duplicates, similarity", at: "finding duplicate questions" }], color: C.primary },
  { title: "asymmetric", items: [{ text: "short query ↔ long passage", at: "Asymmetric tasks" }, { text: "search", at: "with a long passage" }], color: C.secondary },
  { notes: [{ text: "Prefixes and instructions handle both", at: "Prefixes and instructions are how", color: "primary" }] },
);

const S09 = labels([
  { text: "✗ missing prefix", at: 'missing "query:" prefix', color: C.negative }, { text: "✗ wrong instruction", at: "the wrong instruction", color: C.negative },
  { text: "✗ wrong pooling", at: "the wrong pooling", color: C.negative }, { text: "✗ not normalized", at: "skipped normalization", color: C.negative },
], { layout: "grid", cols: 2, top: 260, notes: [{ text: "Read the model card.", at: "Always read the model card", color: "primary", size: size.heading - 6 }] });

export const ep26: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Weak pairs, then labeled data", "E5, GTE and BGE", "Instructions pick the similarity"],
  citations: { s01: ["Neelakantan et al., 2022", "Ni et al., 2022 (GTR)"], s03: ["Wang et al., 2022 (E5)", "Li et al., 2023 (GTE)"], s04: "Wang et al., 2022 (E5)", s05: ["Li et al., 2023 (GTE)", "Xiao et al., 2023 (BGE)"], s06: "Su et al., 2023 (INSTRUCTOR)", s07: "Su et al., 2023" },
  thumbnailWords: "Universal Embedders",
};
