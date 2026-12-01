// RAG 23 · The Evaluation Harness in Practice: CI, Tracing and Monitoring
// s04 span values and s05 dashboards are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp, Loop } from "../../motifs";
import { Scoreboard, Trace } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal, OnScreenText } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Fri", "Sat", "Sun", "Mon"].map((d, i) => <div key={d} style={{ position: "absolute", left: 160 + i * 420, top: 160, width: 380, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.panelBorder}`, fontSize: 32, color: C.text }}>{d}</div>)}
    <div style={{ position: "absolute", left: 160, top: 260, width: 380, padding: "18px 20px", borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 26, color: C.text, opacity: fade(f, at("shrinks the chunk size"), 10) }}>chunk size 300 → 120, no titles</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("support tickets spike"), 10) }}><polyline points="1440,700 1520,690 1580,680 1620,420 1680,320 1760,300" fill="none" stroke={C.negative} strokeWidth={6} /></svg>
    <div style={{ position: "absolute", left: 1160, top: 760, width: 620, padding: "16px 20px", borderRadius: 12, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 24, color: C.text, opacity: fade(f, at("answered from the X3 manual"), 10) }}>“Assistant gave me the X3's error meaning for my X2.”</div>
    <div style={{ position: "absolute", left: 160, top: 900, fontSize: 34, color: C.secondary, opacity: fade(f, at("would have blocked"), 12) }}>no test ran</div>
  </div>
));

const PARTS: [string, string][] = [["versioned dataset", "A versioned dataset"], ["config under test (hashed)", "A record of the configuration"], ["deterministic runner", "A runner"], ["per-stage metrics", "Metrics for every station"], ["report with slices", "A report"], ["gate", "And a gate"]];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 120, top: 220, width: 1680, height: 440, borderRadius: 30, border: `3px dashed ${C.tertiary}`, opacity: fade(f, at("continuous integration"), 12) }} />
    <div style={{ position: "absolute", left: 150, top: 180, padding: "4px 16px", background: C.background, fontSize: 28, color: C.tertiary, opacity: fade(f, at("continuous integration"), 12) }}>CI · every change</div>
    {PARTS.map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + (i % 3) * 540, top: 280 + Math.floor(i / 3) * 200, width: 500, padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${i === 5 ? C.secondary : C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
    <div style={{ position: "absolute", left: 160, top: 760, fontSize: 30, color: C.muted, opacity: fade(f, at("cache embeddings"), 12) }}>smoke test per commit · full judge suite nightly</div>
    <div style={{ position: "absolute", left: 160, top: 830, fontSize: 32, color: C.secondary, opacity: fade(f, at("a code change"), 12) }}>in RAG, a data change is a code change</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Trace at={at("tree of timed steps")} top={150} total={2000} spans={[{ name: "rewrite", start: 0, end: 220, label: "query: X2 E-217" }, { name: "hybrid search", start: 220, end: 300, depth: 1, label: "ids, scores" }, { name: "rerank", start: 300, end: 520, depth: 1 }, { name: "prompt", start: 520, end: 540, depth: 2, label: "1,840 tokens" }, { name: "LLM", start: 540, end: 1700, depth: 2, label: "model, latency" }, { name: "judge", start: 1700, end: 1950, depth: 1, label: "faithfulness 1.0" }]} />
    <div style={{ position: "absolute", left: 160, top: 740, fontFamily: font.sans, fontSize: 30, color: C.text, opacity: fade(f, at("OpenTelemetry"), 12) }}>OpenTelemetry GenAI conventions · OpenInference for retrieval spans</div>
    <div style={{ position: "absolute", left: 160, top: 810, fontFamily: font.sans, fontSize: 30, color: C.negative, opacity: fade(f, at("redact personal data"), 12) }}>redact personal data · retention limits</div>
    <div style={{ position: "absolute", left: 160, top: 880, fontFamily: font.sans, fontSize: 30, color: C.primary, opacity: fade(f, at("replay that exact request"), 12) }}>replay the exact request against a fix</div>
  </div>
));

const S05 = custom((f, at) => {
  const dash: [string, string][] = [["faithfulness (sampled)", "Run reference-free judges"], ["abstention rate", "how often the system abstains"], ["fallback rate", "how often it falls back"], ["p95 latency", "ninety-fifth percentile"], ["cost per query", "cost per query"], ["👍 / 👎", "thumbs up or down"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 12 }).map((_, i) => { const x = ((f * 6 + i * 150) % 1800); return <div key={i} style={{ position: "absolute", left: x, top: 160, width: 50, height: 30, borderRadius: 6, background: i % 6 === 0 ? C.secondary : C.panelBorder }} />; })}
      <div style={{ position: "absolute", left: 160, top: 220, fontSize: 26, color: C.secondary, opacity: fade(f, at("sample it"), 10) }}>1 in 50 → judge queue</div>
      {dash.map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + (i % 3) * 540, top: 320 + Math.floor(i / 3) * 200, width: 500, padding: "28px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
      <div style={{ position: "absolute", left: 160, top: 780, fontSize: 30, color: C.muted, opacity: fade(f, at("human review queue"), 12) }}>low scores → human review → new test case</div>
      <div style={{ position: "absolute", left: 160, top: 850, fontSize: 32, color: C.secondary, opacity: fade(f, at("Alert on rates"), 12) }}>alert on rates, not single events</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Loop labels={["collect failures", "label failure point", "fix + add to regression set"]} active={Math.floor(Math.max(0, f - at("Read failures")) / 40) % 3} cx={620} cy={540} r={260} fontSize={26} />
    {["1 missing content", "2 missed top-ranked", "4 not extracted"].map((t, i) => (
      <div key={t} style={{ position: "absolute", left: 1150, top: 260 + i * 180, width: 600, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, at(["Missing content", "missed top-ranked", "Not extracted"][i]), 10) }}>
        <div style={{ width: 260, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.negative}`, fontSize: 26, color: C.text }}>{t}</div>
        <div style={{ fontSize: 28, color: C.muted }}>→ {["ingestion", "retrieval / rerank", "prompt / model"][i]}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 1150, top: 820, fontSize: 30, color: C.secondary, opacity: fade(f, at("Count the piles"), 12) }}>fix the biggest pile first</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["RAGAS", "DeepEval", "TruLens", "Phoenix", "Langfuse", "promptfoo", "Inspect", "commercial platforms"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160 + (i % 4) * 420, top: 200 + Math.floor(i / 4) * 140, width: 380, padding: "24px 0", textAlign: "center", borderRadius: 14, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("open-source options") + i * 5, 10) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 160, top: 560, width: 1100, padding: 26, borderRadius: 16, border: `3px solid ${C.secondary}`, fontSize: 30, color: C.text, lineHeight: 1.6, opacity: fade(f, at("Choose by a few questions"), 12) }}>open standards? · self-host? · CI? · transparent judges?</div>
    <div style={{ position: "absolute", right: 120, top: 100 }}><DateStamp at={6} /></div>
    <div style={{ position: "absolute", left: 160, top: 820, fontSize: 30, color: C.primary, opacity: fade(f, at("your golden set does that"), 12) }}>your golden set decides the metrics</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Evaluation that isn't automatic doesn't happen." at={0} />
    <div style={{ position: "absolute", left: 300, top: 480, width: 460, padding: "30px 24px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 30, color: C.muted, filter: "sepia(0.4)" }}>☐ manual eval before release</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: lerp(900, 1800, progress(f, at("evaluate manually") + i * 20, 30)), top: 480 + i * 70, padding: "10px 20px", borderRadius: 10, background: C.primary, color: C.background, fontSize: 26, fontWeight: 700 }}>release v1.{i + 1}</div>)}
  </div>
));

const Harness: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "relative" }}>
      <Scoreboard left={1240} top={260} width={640} height={300} at={60} metrics={[{ name: "recall", value: 0.9, text: "recall" }, { name: "abstention correct", value: 0.85, text: "abstain" }, { name: "p95 latency", value: 0.6, text: "p95" }]} />
      <div style={{ position: "absolute", left: 1240, top: 720, fontFamily: font.sans, fontSize: 24, color: C.muted, opacity: fade(f, 60, 10) }}>three numbers per run</div>
    </div>
  );
};
const S09 = notebookWith(Harness, { width: 1150 });

const Gate: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const cur = out[0] ?? "";
  const nums = Object.fromEntries([...cur.matchAll(/'(\w+)':\s*(?:np\.float64\()?([\d.]+)/g)].map((m) => [m[1], Number(m[2])]));
  const verdict = out.find((l) => l.startsWith("PASS") || l.startsWith("BLOCKED")) ?? "";
  const blocked = verdict.startsWith("BLOCKED");
  return (
    <div style={{ position: "absolute", left: 1230, top: 170, width: 660, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted, marginBottom: 14 }}>candidate (Friday's change)</div>
      {["recall", "abstain_ok", "p95_s"].filter((k) => k in nums).map((k, i) => <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, padding: "12px 18px", borderRadius: 10, border: `2px solid ${blocked && verdict.includes(k) ? C.negative : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, a + i * 8, 10) }}><span>{k}</span><span>{nums[k].toFixed(k === "p95_s" ? 1 : 2)}</span></div>)}
      <div style={{ marginTop: 40, display: "inline-block", padding: "16px 30px", borderRadius: 12, background: blocked ? C.negative : C.primary, color: C.background, fontSize: 40, fontWeight: 800, transform: `rotate(-4deg) scale(${lerp(1.5, 1, progress(f, a + 30, 8))})`, opacity: fade(f, a + 30, 6) }}>{verdict}</div>
    </div>
  );
};
const S10 = notebookWith(Gate, { width: 1130 });

export const ragEp23: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Versioned data, metrics, gate in CI", "Open traces; sampled monitoring", "Every failure becomes a test"],
  citations: { s04: ["OpenTelemetry GenAI conventions", "OpenInference"], s06: ["Barnett et al., 2024", "Shankar et al., 2024"], s07: "Inspect, U.K. AI Security Institute" },
  thumbnailWords: "Blocked by CI",
};
