// RAG 20 · What to Measure: A Map of RAG Evaluation
// s01 scoreboards are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress, Tex } from "../../templates";
import { OnScreenText } from "../../motifs";
import { Pipeline, Scoreboard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => {
  const open = at("Open them up");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 200 + i * 820, top: 160, width: 700 }}>
          <div style={{ fontSize: 34, color: C.text }}>System {"AB"[i]}</div>
          <div style={{ marginTop: 14, padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 56, color: C.text }}>accuracy: 82%</div>
          <div style={{ position: "relative", height: 380, opacity: fade(f, open, 12) }}>
            <Scoreboard left={40} top={70} width={620} height={220} at={open} metrics={[{ name: "retrieval", value: i ? 0.45 : 0.92, threshold: 0.7 }, { name: "faithfulness", value: i ? 0.93 : 0.48, threshold: 0.7 }]} />
          </div>
          <div style={{ padding: "16px 0", textAlign: "center", borderRadius: 40, border: `3px solid ${C.secondary}`, fontSize: 30, color: C.text, opacity: fade(f, at("opposite fixes"), 10) }}>→ fix the {i ? "retriever" : "prompt"}</div>
        </div>
      ))}
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.8)", transformOrigin: "50% 0" }}>
      <Pipeline stations={["Retrieve", "Rerank", "Generate", "End to end"]} top={140} token={false} active={["Retrieve", "Rerank", "Generate", "End to end"]} activeAt={at("Component evaluation")} />
    </div>
    {[["component ↔ end-to-end", "Component evaluation"], ["offline ↔ online", "Offline evaluation"], ["with reference ↔ without", "reference-based metrics"]].map(([l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 260 + i * 480, top: 560, width: 440, padding: "22px 0", textAlign: "center", borderRadius: 40, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("uses all of them"), 12) }}>each catches problems the others miss</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 160, top: 140 + i * 80, width: 360, height: 64, borderRadius: 10, border: `3px solid ${i === 2 ? C.secondary : C.panelBorder}`, background: i === 2 ? `${C.secondary}22` : C.panel, fontSize: 26, color: C.text, display: "flex", alignItems: "center", paddingLeft: 16 }}>{i + 1}. {i === 2 ? "relevant" : "passage"}</div>)}
    {[["\\text{recall@}k=\\frac{\\text{found}}{\\text{relevant}}", "Recall at k asks", "rank 3, k=3 → 1"], ["\\text{MRR}=\\frac{1}{\\text{rank of first hit}}", "Mean reciprocal rank", "rank 3 → 1/3"], ["\\text{nDCG@}k=\\frac{\\sum \\text{rel}_i/\\log_2(i+1)}{\\text{ideal}}", "nDCG at k", "rank 3 → 0.5"]].map(([t, cue, ex], i) => (
      <div key={cue} style={{ position: "absolute", left: 640, top: 160 + i * 240, width: 1160, display: "flex", alignItems: "center", gap: 40, opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 44, color: C.text, width: 720 }}><Tex tex={t} /></div>
        <div style={{ fontFamily: font.mono, fontSize: 30, color: C.secondary }}>{ex}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 640, top: 900, fontSize: 28, color: C.muted, opacity: fade(f, at("at the k your system actually uses"), 12) }}>first stage: recall at a generous k · final ranking: nDCG/MRR at small k</div>
  </div>
));

const S05 = custom((f, at) => {
  const a = at("give the generator each retrieved document on its own");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1, 2, 3].map((i) => {
        const ok = i !== 1 && i !== 3;
        return (
          <div key={i} style={{ position: "absolute", left: 200, top: 200 + i * 170, width: 1500, display: "flex", alignItems: "center", gap: 40, opacity: fade(f, a + i * 10, 10) }}>
            <div style={{ width: 300, padding: "20px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text }}>doc {i + 1}</div>
            <div style={{ fontSize: 40, color: C.muted }}>→</div>
            <div style={{ width: 260, padding: "20px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.tertiary}`, fontSize: 28, color: C.text }}>generator</div>
            <div style={{ fontSize: 40, color: C.muted }}>→</div>
            <div style={{ fontSize: 48, color: ok ? C.primary : C.negative, opacity: fade(f, a + i * 10 + 15, 8) }}>{ok ? "✓" : "✗"}</div>
            <div style={{ fontSize: 28, color: C.muted, opacity: fade(f, at("use that as the document's relevance label"), 8) }}>label: {ok ? "relevant" : "not relevant"}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 200, top: 900, fontSize: 30, color: C.secondary, opacity: fade(f, at("correlated better"), 12) }}>eRAG: correlates better with downstream quality, far cheaper</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Scoreboard top={180} left={120} width={1200} height={300} at={at("Correctness compares")} metrics={[{ name: "correctness", value: 0.8 }, { name: "faithfulness", value: 0.86 }, { name: "answer relevance", value: 0.9 }, { name: "citations", value: 0.75 }, { name: "abstention", value: 0.7 }]} />
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("RAG triad"), 12) }}><polygon points="1600,220 1440,480 1760,480" fill="none" stroke={C.secondary} strokeWidth={5} /></svg>
    {[["context relevance", 1480, 170], ["faithfulness", 1300, 500], ["answer relevance", 1660, 500]].map(([l, x, y]) => <div key={l as string} style={{ position: "absolute", left: x as number, top: y as number, width: 260, textAlign: "center", fontFamily: font.sans, fontSize: 24, color: C.text, opacity: fade(f, at("RAG triad"), 12) }}>{l as string}</div>)}
    <div style={{ position: "absolute", left: 160, top: 760, fontFamily: font.sans, fontSize: 32, color: C.text, opacity: fade(f, at("system metrics"), 12) }}>latency p50 / p95 · cost per query</div>
    <div style={{ position: "absolute", left: 160, top: 830, fontFamily: font.sans, fontSize: 28, color: C.muted, opacity: fade(f, at("slow tail"), 12) }}>an average hides the slow tail users remember</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["faithful but wrong", "faithful to an outdated policy", "copies the 2024 policy exactly: €40"], ["correct but unfaithful", "from the model's memory", "right answer, no passage supports it"]].map(([t, cue, d], i) => (
      <div key={t} style={{ position: "absolute", left: 200 + i * 820, top: 260, width: 700, padding: 30, borderRadius: 18, border: `3px solid ${C.secondary}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: C.text }}>⚠ {t}</div>
        <div style={{ fontSize: 30, color: C.muted, marginTop: 20 }}>{d}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontSize: 32, color: C.primary, opacity: fade(f, at("context recall"), 12) }}>context recall: does the context hold every needed fact?</div>
  </div>
));

const S08 = custom((f, at) => {
  const crack = progress(f, at("Measure each station"), 20);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="One number hides where it broke." at={0} />
      <div style={{ position: "absolute", left: 760, top: 460, width: 400, padding: "40px 0", textAlign: "center", borderRadius: 20, border: `3px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 72, color: C.text, opacity: 1 - crack }}>82%</div>
      {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 360 + i * 210, top: 480, width: 180, padding: "24px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${i === 3 ? C.negative : C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 34, color: C.text, opacity: crack }}>{[0.91, 0.84, 0.88, 0.52, 0.87, 0.9][i].toFixed(2)}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("slice the results"), 12) }}>slice by question type (illustrative)</div>
    </div>
  );
});

const Formulas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 1240, top: 220, width: 640, fontFamily: font.sans }}>
      {["recall_at_k", "mrr", "ndcg_at_k"].map((n, i) => <div key={n} style={{ marginBottom: 26, padding: "18px 22px", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, 20 + i * 40, 10) }}>{n}()</div>)}
    </div>
  );
};
const S09 = notebookWith(Formulas, { width: 1150 });

const Table: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const ex = out[0] ?? "";
  const rows = out.map((l) => l.match(/^(\w+)\s+recall@3=([\d.]+)\s+MRR=([\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      <div style={{ fontSize: 26, color: C.muted }}>worked example (rank 3)</div>
      <div style={{ marginTop: 8, padding: "12px 16px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 26, color: C.text, opacity: fade(f, a, 10) }}>{ex}</div>
      <div style={{ marginTop: 34, display: "flex", fontSize: 26, color: C.muted }}><div style={{ width: 220 }}>retriever</div><div style={{ width: 200 }}>recall@3</div><div>MRR</div></div>
      {rows.map((m, i) => <div key={m[1]} style={{ display: "flex", marginTop: 14, padding: "12px 0", borderTop: `2px solid ${C.panelBorder}`, fontFamily: font.mono, fontSize: 30, color: m[1] === "hybrid" ? C.primary : C.text, opacity: fade(f, a + 20 + i * 10, 10) }}><div style={{ width: 220 }}>{m[1]}</div><div style={{ width: 200 }}>{m[2]}</div><div>{m[3]}</div></div>)}
    </div>
  );
};
const S10 = notebookWith(Table, { width: 1130 });

export const ragEp20: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Measure each station and the whole", "Recall, MRR, nDCG; eRAG relevance", "Correctness, faithfulness, latency, cost"],
  citations: { s03: ["Yu et al., 2024", "Gan et al., 2025"], s04: ["Manning, Raghavan & Schütze, 2008", "Järvelin & Kekäläinen, 2002"], s05: "Salemi & Zamani, 2024 (eRAG)", s06: "TruLens" },
  thumbnailWords: "Measure RAG",
};
