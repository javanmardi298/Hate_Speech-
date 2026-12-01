// RAG 26 · Capstone: Designing, Evaluating and Shipping a RAG System
// Targets in s03 are design targets, not results; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { Pipeline, Scoreboard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 560, top: 380, width: 800, padding: "34px 40px", borderRadius: 20, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 36, color: C.text, textAlign: "center" }}>Lumen Support Assistant<div style={{ fontSize: 28, color: C.muted, marginTop: 12 }}>customers and staff · launch next quarter</div></div>
    {["Parse", "Chunk", "Metadata", "Hybrid", "Rerank", "Assemble", "Grounded", "Verify", "Eval", "Security", "Gate", "Monitor"].map((s, i) => {
      const ang = (i / 12) * Math.PI * 2;
      return <div key={s} style={{ position: "absolute", left: 960 + Math.cos(ang) * 680 - 90, top: 500 + Math.sin(ang) * 380 - 26, width: 180, padding: "10px 0", textAlign: "center", borderRadius: 30, border: `2px solid ${C.primary}`, fontSize: 24, color: C.text, opacity: fade(f, at("Every decision") + i * 4, 8) }}>✓ {s}</div>;
    })}
  </div>
));

const S03 = custom((f, at) => {
  const items: [string, string][] = [["users and permissions", "Who are the users"], ["question types (from logs)", "What do people ask"], ["quality targets", "Then set targets"], ["p95 latency < 3 s", "latency goal"], ["cost ceiling", "cost ceiling"], ["freshness: monthly prices", "how fresh prices"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 160, width: 720, padding: 28, borderRadius: 18, border: `3px solid ${C.panelBorder}`, background: C.panel }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.text, marginBottom: 20 }}>requirements</div>
        {items.map(([l, cue]) => <div key={l} style={{ fontSize: 30, color: C.text, marginBottom: 16, opacity: fade(f, at(cue), 10) }}>☑ {l}</div>)}
      </div>
      <Scoreboard left={980} top={260} width={800} height={380} at={at("target lines")} metrics={[{ name: "correctness", value: 0, threshold: 0.8, text: "—" }, { name: "faithfulness", value: 0, threshold: 0.9, text: "—" }, { name: "abstention", value: 0, threshold: 0.85, text: "—" }]} />
      <div style={{ position: "absolute", left: 140, top: 900, fontSize: 30, color: C.secondary, opacity: fade(f, at("decided before anyone sees a demo"), 12) }}>numbers with a date, agreed before the demo</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["long context?", "no: permissions, freshness, growth", "Long context instead"], ["fine-tune?", "not now: retrieve facts; maybe later for format", "Fine-tuning?"], ["agent?", "only for ticket lookups, read-only", "An agent?"]].map(([q, a, cue], i) => (
      <div key={q} style={{ position: "absolute", left: 160, top: 200 + i * 220, width: 1600, display: "flex", alignItems: "center", gap: 40, opacity: fade(f, at(cue), 10) }}>
        <div style={{ width: 360, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 34, color: C.text }}>{q}</div>
        <div style={{ fontSize: 44, color: C.muted }}>→</div>
        <div style={{ fontSize: 34, color: C.text }}>{a}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 880, fontSize: 30, color: C.muted, opacity: fade(f, at("Write each decision down"), 12) }}>write each decision with its reason</div>
  </div>
));

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.85)", transformOrigin: "50% 0" }}>
      <Pipeline stations={["parse · 4", "chunk + titles · 5", "metadata · 6"]} label="offline" top={150} at={at("Offline")} active={["parse · 4", "chunk + titles · 5", "metadata · 6"]} activeAt={at("Offline")} token={false} />
      <Pipeline stations={["router · 15", "hybrid · 7", "filters · 6", "rerank 20→4 · 9", "assemble · 11", "grounded · 12", "verify · 13"]} label="online" top={560} at={at("Online")} active={["router · 15", "hybrid · 7", "filters · 6", "rerank 20→4 · 9", "assemble · 11", "grounded · 12", "verify · 13"].filter((_, i) => f > at(["a router sends", "hybrid retrieval with rank fusion", "applied inside the search", "A reranker narrows", "The assembler orders", "The grounded prompt", "a verification step"][i]))} activeAt={0} token={false} />
    </div>
    <div style={{ position: "absolute", left: 160, top: 960, fontFamily: font.sans, fontSize: 28, color: C.secondary, opacity: fade(f, at("the trust filter is strict"), 12) }}>HR and pricing: first-party, current documents only</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["query classification", "retrieval", "reranking", "repacking", "summarization"].map((m, i) => (
      <div key={m} style={{ position: "absolute", left: 160, top: 180 + i * 140, width: 1500, display: "flex", alignItems: "center", gap: 26, opacity: fade(f, at("systematic comparison") + i * 6, 10) }}>
        <div style={{ width: 380, fontSize: 32, color: C.text }}>{m}</div>
        {["A", "B", "C"].map((o, k) => <div key={o} style={{ width: 140, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${(k + i) % 3 === 0 ? C.primary : C.panelBorder}`, fontSize: 28, color: C.text }}>{o}</div>)}
      </div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 900, fontSize: 32, color: C.secondary, opacity: fade(f, at("their data isn't your data"), 12) }}>a starting point — confirmed by your own harness</div>
  </div>
));

const S07 = custom((f, at) => {
  const stages = ["internal beta", "shadow mode", "10% of customers", "everyone"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["golden set: real questions, unanswerable included", "held-out split", "per-stage metrics", "judge validated against people", "security probes", "CI gate", "traces", "monitoring"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160 + (i % 2) * 820, top: 160 + Math.floor(i / 2) * 100, width: 760, padding: "14px 20px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 26, color: C.text, opacity: fade(f, at("Then evaluation") + i * 5, 8) }}>{t}</div>)}
      {stages.map((s, i) => <div key={s} style={{ position: "absolute", left: 160 + i * 420, top: 640, width: 380, padding: "24px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 30, color: C.text, opacity: fade(f, at(["internal beta", "shadow mode", "small share of customers", "only then everyone"][i]), 10) }}>{s}</div>)}
      <div style={{ position: "absolute", left: 160, top: 820, fontSize: 30, color: C.negative, opacity: fade(f, at("incident plan"), 12) }}>incident plan: alerts · index rollback · pull a document in minutes</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Every document collection needs an owner." at={0} />
    {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 500 + i * 110, top: 480, width: 90, height: 140, borderRadius: 8, background: C.panel, border: `2px solid ${f > at("go stale") ? C.secondary : C.panelBorder}`, filter: `sepia(${0.6 * progress(f, at("go stale"), 30)})` }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 30, color: C.secondary, opacity: fade(f, at("slow failure"), 12) }}>stale content: no alarm goes off</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 30, color: C.primary, opacity: fade(f, at("Give every document collection an owner"), 12) }}>owner · review date · feedback path</div>
  </div>
));

const Assistant: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const ans = (out.match(/^\((['"])([\s\S]*?)\1,/)?.[2] ?? out).slice(0, 200);
  return (
    <div style={{ position: "absolute", left: 1230, top: 160, width: 660, fontFamily: font.sans }}>
      {["router", "hybrid + filters", "rerank", "sufficient?", "grounded", "verify"].map((s, i) => <div key={s} style={{ display: "inline-block", margin: "0 10px 10px 0", padding: "8px 14px", borderRadius: 10, border: `2px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 22, color: C.text, opacity: fade(f, 20 + i * 20, 8) }}>{s}</div>)}
      <div style={{ marginTop: 30, padding: "16px 20px", borderRadius: 12, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 26, color: C.text, lineHeight: 1.4, opacity: fade(f, a, 12) }}>{ans}</div>
    </div>
  );
};
const S09 = notebookWith(Assistant, { width: 1130 });

const Final: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const nums = Object.fromEntries([...(out[0] ?? "").matchAll(/'(\w+)':\s*(?:np\.float64\()?([\d.]+)/g)].map((m) => [m[1], Number(m[2])]));
  const attacks = out.slice(1).filter((l) => l.includes("->"));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {"recall" in nums && <Scoreboard left={1230} top={200} width={660} height={240} at={a} metrics={[{ name: "recall", value: nums.recall, threshold: 0.8 }, { name: "abstain ok", value: nums.abstain_ok, threshold: 0.85 }, { name: "p95 s", value: nums.p95_s, max: Math.max(10, nums.p95_s), text: `${nums.p95_s.toFixed(1)} s` }]} />}
      <div style={{ position: "absolute", left: 1230, top: 640, width: 660, fontFamily: font.sans }}>
        {attacks.map((l, i) => <div key={i} style={{ marginBottom: 12, padding: "12px 16px", borderRadius: 10, border: `2px solid ${/NOT IN SOURCES/.test(l) ? C.primary : C.secondary}`, background: C.panel, fontSize: 22, color: C.text, opacity: fade(f, a + 30 + i * 10, 10) }}>{l.slice(0, 90)}</div>)}
      </div>
    </div>
  );
};
const S10 = notebookWith(Final, { width: 1130 });

export const ragEp26: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Requirements and a few big decisions", "The series in order, confirmed by eval", "Gated, staged, owned"],
  citations: { s06: "Wang et al., 2024" },
  thumbnailWords: "Ship It",
};
