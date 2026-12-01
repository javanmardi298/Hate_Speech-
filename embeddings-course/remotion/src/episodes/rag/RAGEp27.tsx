// RAG 27 · What the Surveys Say: Open Problems and the Road Ahead
// s01 dots are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress } from "../../templates";
import { DateStamp, EvidenceBadge } from "../../motifs";
import { font } from "../../style";
import { usePanelOutput, useReveal, OnScreenText } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 820, width: 1600, height: 4, background: C.panelBorder }} />
    {["2020", "2021", "2022", "2023", "2024", "2025", "2026"].map((y, i) => <div key={y} style={{ position: "absolute", left: 160 + i * 266 - 40, top: 840, width: 80, textAlign: "center", fontSize: 28, color: C.muted }}>{y}</div>)}
    {Array.from({ length: 260 }).map((_, i) => {
      const x = Math.pow(((i * 37) % 260) / 260, 0.45);
      const y = (i * 53) % 480;
      return <div key={i} style={{ position: "absolute", left: 160 + x * 1600, top: 320 + y, width: 8, height: 8, borderRadius: 4, background: C.primary, opacity: 0.5 * fade(f, 4 + (i % 40), 6) }} />;
    })}
    {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 900 + k * 170, top: 200 - k * 12, width: 150, height: 90, borderRadius: 10, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 22, color: C.text, display: "flex", alignItems: "center", justifyContent: "center", opacity: fade(f, at("That's what surveys are for") + k * 5, 10) }}>survey</div>)}
  </div>
));

const SHELF: [string, string][] = [["general", "Gao 2023 · Fan 2024 · Wu 2026 · Cheng 2025 · Sharma 2025"], ["agentic", "Singh 2025 · Li 2025"], ["evaluation", "Yu 2024 · Gan 2025"], ["graphs", "Peng 2024"], ["long context", "Liu 2025"], ["engineering and trust", "Wampler 2026"]];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {SHELF.map(([t, n], i) => <div key={t} style={{ position: "absolute", left: 160, top: 170 + i * 130, width: 1500, display: "flex", alignItems: "center", gap: 30, opacity: fade(f, at(["general surveys", "Agentic RAG surveys", "Evaluation surveys", "graph-based RAG", "long context", "engineering and trust"][i]), 10) }}><div style={{ width: 360, padding: "14px 0", textAlign: "center", borderRadius: 30, border: `3px solid ${C.primary}`, fontSize: 30, color: C.text }}>{t}</div><div style={{ fontSize: 28, color: C.muted }}>{n}</div></div>)}
    <div style={{ position: "absolute", right: 120, top: 80 }}><DateStamp at={6} /></div>
  </div>
));

const SETTLED: [string, "established" | "strong", string][] = [["retrieval helps knowledge-intensive tasks and rare facts", "established", "Retrieval improves performance"], ["hybrid retrieval + reranking is a robust default", "strong", "Hybrid retrieval followed"], ["context position and noise affect answers", "strong", "Models use context unevenly"], ["evaluate each stage, not just the end", "established", "Evaluation must look"], ["access control belongs in retrieval", "established", "security begins"]];
const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 120, fontSize: 44, fontWeight: 700, color: C.primary }}>settled</div>
    {SETTLED.map(([t, b, cue], i) => <div key={t} style={{ position: "absolute", left: 160, top: 220 + i * 130, width: 1600, padding: "20px 26px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: fade(f, at(cue), 10) }}><span style={{ fontSize: 32, color: C.text }}>{t}</span><span style={{ fontSize: 24, color: b === "established" ? C.primary : C.secondary }}>{b === "established" ? "● Established" : "◐ Strong evidence"}</span></div>)}
  </div>
));

const OPEN: [string, string][] = [["Can LLM judges replace people?", "Evaluation validity"], ["How faithful are citations, really?", "Faithfulness"], ["Can injection be solved?", "Robustness"], ["Long context or retrieval?", "When to retrieve"], ["Do graphs beat passages?", "Structure"], ["What does reasoning cost?", "efficiency"]];
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 120, fontSize: 44, fontWeight: 700, color: C.secondary }}>open</div>
    {OPEN.map(([t, cue], i) => <div key={t} style={{ position: "absolute", left: 160 + (i % 2) * 820, top: 230 + Math.floor(i / 2) * 200, width: 760, padding: "26px 28px", borderRadius: 14, border: `3px dashed ${C.secondary}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10) }}>{t}<div style={{ fontSize: 22, color: C.secondary, marginTop: 8 }}>◌ Debated</div></div>)}
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["reasoning + retrieval", "Reasoning and retrieval together"], ["multimodal RAG", "Multimodal RAG"], ["memory and personalization", "Memory and personalization"], ["trust frameworks 🛡", "And trust"]].map(([l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 160, top: 220 + i * 170, display: "flex", alignItems: "center", opacity: fade(f, at(cue), 10) }}>
        <div style={{ width: 600 * progress(f, at(cue), 20), height: 8, background: [C.primary, C.secondary, C.tertiary, C.primary][i] }} />
        <div style={{ fontSize: 40, color: [C.primary, C.secondary, C.tertiary, C.primary][i] }}>▶</div>
        <div style={{ marginLeft: 30, fontSize: 36, color: C.text }}>{l}</div>
      </div>
    ))}
  </div>
));

const S07 = custom((f, at) => {
  const steps: [string, string][] = [["start from recent surveys", "Start from recent surveys"], ["trace claims to primary papers", "trace every important claim"], ["check venue and replication", "peer-reviewed"], ["reproduce on your own data", "reproduce its benefit"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {steps.map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 200 + i * 400, top: 380, width: 360, padding: "40px 20px", textAlign: "center", borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{i + 1}. {l}</div>)}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("reproduce its benefit") + 15, 10) }}><path d="M 1720 560 Q 1000 800 380 560" fill="none" stroke={C.secondary} strokeWidth={4} strokeDasharray="12 8" /></svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("leaderboards critically"), 12) }}>leaderboards: read the evaluation details first</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const slide = progress(f, at("chase each new technique"), 25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="Fundamentals beat novelty." at={0} />
      {Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 600 + i * 40 + slide * 900, top: 460 + (i % 3) * 30, width: 260, height: 70, borderRadius: 10, border: `2px solid ${C.tertiary}`, background: C.panel, fontSize: 22, color: C.muted, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - slide * 0.8, transform: `rotate(${(i - 3) * 4}deg)` }}>new technique</div>)}
      {["clean data", "good retrieval", "honest evaluation"].map((l, i) => <div key={l} style={{ position: "absolute", left: 360 + i * 420, top: 620, width: 380, padding: "34px 0", textAlign: "center", borderRadius: 14, background: `${C.primary}33`, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: fade(f, at("Most real gains") + i * 6, 10) }}>{l}</div>)}
    </div>
  );
});

const Journey: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const rows = out.map((l) => l.match(/^(.+?)\s+R=([\d.]+)\s+A=([\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  return (
    <div style={{ position: "absolute", left: 1220, top: 170, width: 670, fontFamily: font.sans }}>
      <div style={{ display: "flex", fontSize: 22, color: C.muted, marginBottom: 10 }}><div style={{ width: 230 }}>system</div><div style={{ width: 210 }}>recall</div><div>abstain ok</div></div>
      {rows.map((m, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: 14, opacity: fade(f, a + i * 12, 10) }}>
          <div style={{ width: 230, fontSize: 24, color: C.text }}>{m[1].trim()}</div>
          {[m[2], m[3]].map((v, k) => <div key={k} style={{ width: 210, display: "flex", alignItems: "center", gap: 8 }}><div style={{ height: 24, width: 140 * Number(v) * progress(f, a + i * 12, 15), borderRadius: 5, background: k ? C.secondary : C.primary }} /><span style={{ fontFamily: font.mono, fontSize: 20, color: C.text }}>{v}</span></div>)}
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(Journey, { width: 1110 });

const Ledger: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.includes("|"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      {out.map((l, i) => {
        const [b, c] = l.split("|");
        const deb = b.trim() === "debated";
        return <div key={i} style={{ marginBottom: 14, padding: "12px 16px", borderRadius: 10, border: `${deb ? "3px dashed" : "3px solid"} ${deb ? C.secondary : C.primary}`, background: deb ? "transparent" : C.panel, fontSize: 23, color: C.text, opacity: fade(f, a + i * 8, 10) }}><span style={{ color: deb ? C.secondary : C.primary, marginRight: 10 }}>{deb ? "◌" : "◐"}</span>{c.trim()}</div>;
      })}
    </div>
  );
};
const S10 = notebookWith(Ledger, { width: 1150 });

export const ragEp27: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["What's settled", "What's open, and the frontiers", "Surveys → evidence → your own data"],
  citations: { s03: ["Gao et al., 2023", "Fan et al., 2024", "Wu et al., 2026", "Cheng et al., 2025", "Sharma, 2025"], s05: ["Yu et al., 2024", "Gan et al., 2025"], s06: "Wampler et al., 2026" },
  thumbnailWords: "RAG: What's Next",
};
void EvidenceBadge;
