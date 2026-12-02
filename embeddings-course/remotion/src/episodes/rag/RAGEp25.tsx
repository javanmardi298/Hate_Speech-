// RAG 25 · Production Engineering: Latency, Cost, Caching and Freshness
// s01/s08 numbers are the guide's illustration; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp } from "../../motifs";
import { Trace } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal, OnScreenText } from "./util";

const SPANS = [{ name: "embed", start: 0, end: 20 }, { name: "search", start: 20, end: 50 }, { name: "rerank", start: 50, end: 450, depth: 1 }, { name: "LLM", start: 450, end: 7250, depth: 2, label: "6,800 ms" }];

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 140, width: 120, height: 120, borderRadius: 60, border: `10px solid ${C.panelBorder}`, borderTopColor: C.primary, transform: `rotate(${f * 12}deg)`, opacity: 1 - fade(f, at("The trace shows"), 10) }} />
    <div style={{ position: "absolute", left: 320, top: 170, fontFamily: font.mono, fontSize: 56, color: C.secondary, opacity: 1 - fade(f, at("The trace shows"), 10) }}>{Math.min(8, (f / 30)).toFixed(1)} s</div>
    <Trace at={at("The trace shows")} top={330} total={7300} spans={SPANS} />
    <div style={{ position: "absolute", left: 160, top: 840, fontSize: 32, color: C.secondary, opacity: fade(f, at("saved fifty milliseconds"), 12) }}>tuning the vector database: −50 ms</div>
  </div>
));

const S03 = custom((f, at) => {
  const pre = at("Prefill reads"), dec = at("Decode then produces");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 300, width: lerp(0, 600, progress(f, pre, 20)), height: 90, borderRadius: 12, background: C.primary }} />
      <div style={{ position: "absolute", left: 180, top: 320, fontSize: 32, color: C.background, fontWeight: 700, opacity: fade(f, pre + 10, 10) }}>prefill · grows with prompt</div>
      <div style={{ position: "absolute", left: 770, top: 300, display: "flex", gap: 6, opacity: fade(f, dec, 10) }}>{Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ width: 34, height: 90, borderRadius: 6, background: C.secondary, opacity: progress(f, dec + i * 3, 4) }} />)}</div>
      <div style={{ position: "absolute", left: 790, top: 410, fontSize: 30, color: C.secondary, opacity: fade(f, dec, 10) }}>decode · one token at a time</div>
      <div style={{ position: "absolute", left: 756, top: 260, width: 6, height: 190, background: C.text, opacity: fade(f, at("Time to first token"), 10) }} />
      <div style={{ position: "absolute", left: 640, top: 210, fontSize: 28, color: C.text, opacity: fade(f, at("Time to first token"), 10) }}>time to first token</div>
      {[["shorter prompts", "Shorter prompts"], ["shorter answers", "Shorter answers"], ["streaming", "And streaming"]].map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + i * 520, top: 640, width: 460, padding: "24px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {Array.from({ length: 48 }).map((_, i) => {
      const req = i < 6 ? -1 : (i * 5) % 4;
      return <div key={i} style={{ position: "absolute", left: 160 + (i % 12) * 100, top: 220 + Math.floor(i / 12) * 100, width: 90, height: 90, borderRadius: 8, background: req < 0 ? `${C.secondary}aa` : [C.primary, C.tertiary, "#4FD1C588", "#B794F488"][req], opacity: fade(f, at("in pages") + i, 6) }} />;
    })}
    <div style={{ position: "absolute", left: 160, top: 640, fontSize: 30, color: C.secondary, opacity: fade(f, at("shared prompt prefix"), 10) }}>■ shared prefix: system prompt + tools (reused)</div>
    <div style={{ position: "absolute", left: 1450, top: 260, width: 400, fontSize: 34, color: C.text, opacity: fade(f, at("two to four times"), 12) }}>2–4× throughput (authors)</div>
    <div style={{ position: "absolute", left: 160, top: 760, fontSize: 30, color: C.muted, opacity: fade(f, at("right size of model"), 12) }}>small models for routing, rewriting, judging · large one for the answer</div>
  </div>
));

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("Approximate nearest-neighbor"), 10) }}>
      {[[300, 300], [420, 220], [520, 340], [380, 420], [600, 250], [650, 420]].map(([x, y], i, a) => <React.Fragment key={i}>{a.slice(i + 1, i + 3).map(([x2, y2], j) => <line key={j} x1={x} y1={y} x2={x2} y2={y2} stroke={C.panelBorder} strokeWidth={3} />)}<circle cx={x} cy={y} r={14} fill={C.primary} /></React.Fragment>)}
    </svg>
    <div style={{ position: "absolute", left: 260, top: 480, fontSize: 28, color: C.muted, opacity: fade(f, at("Approximate nearest-neighbor"), 10) }}>HNSW graph</div>
    <div style={{ position: "absolute", left: 900, top: 240, fontFamily: font.mono, fontSize: 26, color: C.text, opacity: fade(f, at("Compressed vectors"), 10) }}>[0.1213, −0.4471, 0.0932, …] → [17, 203, 88]</div>
    <div style={{ position: "absolute", left: 900, top: 320, fontSize: 28, color: C.secondary, opacity: fade(f, at("rescored with full precision"), 10) }}>rescore top 100 with full vectors</div>
    {["BM25", "dense"].map((l, i) => <div key={l} style={{ position: "absolute", left: 900, top: 460 + i * 90, width: lerp(0, 600, progress(f, at("in parallel"), 25)), padding: "16px 20px", borderRadius: 10, background: [C.secondary, C.tertiary][i], color: C.background, fontSize: 28, fontWeight: 700 }}>{l}</div>)}
    <div style={{ position: "absolute", left: 160, top: 760, fontSize: 30, color: C.muted, opacity: fade(f, at("reranker on a GPU"), 12) }}>reranker: GPU or a smaller model</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["embedding cache", "Caching embeddings", "safe", C.primary], ["exact answer cache", "Key an answer cache", "key: question + permissions + index version", C.secondary], ["semantic cache", "Semantic caching", "riskiest", C.negative]].map(([l, cue, d, c], i) => (
      <div key={l} style={{ position: "absolute", left: 140 + i * 580, top: 200, width: 540, padding: 26, borderRadius: 16, border: `3px solid ${c}`, background: C.panel, opacity: fade(f, at(cue), 10) }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: C.text }}>{l}</div>
        <div style={{ marginTop: 14, fontSize: 26, color: C.muted }}>{d}</div>
      </div>
    ))}
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("nearly identical vectors"), 10) }}><rect x={1300} y={520} width={460} height={320} rx={16} fill="none" stroke={C.panelBorder} strokeWidth={3} /><circle cx={1520} cy={680} r={14} fill={C.primary} /><circle cx={1544} cy={690} r={14} fill={C.secondary} /></svg>
    <div style={{ position: "absolute", left: 1320, top: 540, fontSize: 24, color: C.text, opacity: fade(f, at("nearly identical vectors"), 10) }}>X2 payload? · X3 payload?</div>
    <div style={{ position: "absolute", left: 1320, top: 780, fontSize: 26, color: C.negative, opacity: fade(f, at("different answers"), 10) }}>served X2's 120 kg for the X3 ✗</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["new", C.primary], ["edited", C.secondary], ["deleted ⚰", C.negative]].map(([l, c], i) => <div key={l} style={{ position: "absolute", left: lerp(120, 560, progress(f, at("Listen for changes") + i * 15, 25)), top: 220 + i * 100, padding: "12px 22px", borderRadius: 30, border: `3px solid ${c}`, fontSize: 28, color: C.text, opacity: fade(f, at("Listen for changes") + i * 15, 8) }}>{l}</div>)}
    <div style={{ position: "absolute", left: 800, top: 200, width: 380, height: 300, borderRadius: 16, border: `3px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: C.text }}>index v1</div>
    <div style={{ position: "absolute", left: 1300, top: 200, width: 380, height: 300, borderRadius: 16, border: `3px dashed ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: C.text, opacity: fade(f, at("Build the new index alongside"), 10) }}>embedder v2</div>
    <div style={{ position: "absolute", left: 1300, top: 520, fontSize: 28, color: C.secondary, opacity: fade(f, at("run the evaluation harness on it"), 10) }}>evaluated by the harness ✓</div>
    <div style={{ position: "absolute", left: 800, top: 640, width: 880, padding: "20px 0", textAlign: "center", borderRadius: 40, border: `3px solid ${C.primary}`, fontSize: 30, color: C.text, opacity: fade(f, at("switch traffic over in one step"), 10) }}>atomic switch · old index kept for rollback</div>
    <div style={{ position: "absolute", left: 120, top: 640, width: 600, fontSize: 28, color: C.negative, opacity: fade(f, at("aren't comparable"), 12) }}>new embedder → re-embed everything</div>
  </div>
));

const S08 = custom((f, at) => {
  const k5 = progress(f, at("Halving the passages"), 20);
  const segs: [string, number, string][] = [["embedding", 2, C.muted], ["reranker", 6, C.tertiary], ["LLM input", lerp(60, 30, k5), C.primary], ["LLM output", 25, C.secondary]];
  let x = 160;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 180, fontSize: 30, color: C.muted }}>cost per query · k = {k5 > 0.5 ? 5 : 10}</div>
      {segs.map(([l, w, c]) => { const el = <div key={l} style={{ position: "absolute", left: x, top: 230, width: w * 14, height: 80, background: c, borderRight: `3px solid ${C.background}`, opacity: fade(f, at("mostly tokens"), 10) }}><div style={{ position: "absolute", top: 90, left: 0, width: 220, fontSize: 22, color: C.text }}>{w > 4 ? l : ""}</div></div>; x += w * 14; return el; })}
      {[["vector DB down → BM25 only", "If the vector database is down"], ["LLM timeout → cached FAQ answer", "If the model times out"], ["else → honest error", "an honest error"]].map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + i * 60, top: 520 + i * 110, width: 900, padding: "18px 24px", borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
      
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Profile before you optimize." at={0} />
    <Trace at={6} top={420} total={7300} spans={SPANS} />
    <div style={{ position: "absolute", left: 540, top: 500, fontSize: 44, opacity: fade(f, at("fun to tune"), 10) }}>🧽</div>
    <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.secondary, opacity: fade(f, at("fix the biggest span"), 12) }}>fix the biggest span</div>
  </div>
));

const Profile: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const m = out.match(/retrieve (\d+) ms \| rerank (\d+) ms \| generate (\d+) ms/);
  if (!m) return null;
  const [t1, t2, t3] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const rows: [string, number, string][] = [["retrieve", t1, C.primary], ["rerank", t2, C.secondary], ["generate", t3, C.tertiary]];
  const mx = Math.max(t1, t2, t3);
  return (
    <div style={{ position: "absolute", left: 1400, top: 260, width: 480, fontFamily: font.sans }}>
      {rows.map(([n, v, c], i) => (
        <div key={n} style={{ marginBottom: 34, opacity: fade(f, a + i * 10, 10) }}>
          <div style={{ fontSize: 28, color: C.text }}>{n} · <span style={{ fontFamily: font.mono }}>{v.toLocaleString("en-US")} ms</span></div>
          <div style={{ marginTop: 8, height: 34, width: Math.max(6, 460 * v / mx * progress(f, a + i * 10, 18)), borderRadius: 8, background: c }} />
        </div>
      ))}
      <div style={{ fontSize: 22, color: C.muted, opacity: fade(f, a + 30, 10) }}>shared 4-core CPU, no GPU</div>
    </div>
  );
};
const S10 = notebookWith(Profile, { width: 1150 });

const Cached: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const m = out.match(/\[(\d+),\s*(\d+)\]/);
  if (!m) return null;
  return (
    <div style={{ position: "absolute", left: 1400, top: 240, width: 480, fontFamily: font.sans }}>
      {[["first call", m[1], C.secondary], ["second call (cache)", m[2], C.primary]].map(([l, v, c], i) => <div key={l} style={{ marginBottom: 40, opacity: fade(f, a + i * 20, 10) }}><div style={{ fontSize: 28, color: C.muted }}>{l}</div><div style={{ fontFamily: font.mono, fontSize: 60, color: c }}>{v} ms</div></div>)}
      <div style={{ fontSize: 24, color: C.muted, opacity: fade(f, a + 30, 10) }}>key = question + groups + index version</div>
    </div>
  );
};
const S11 = notebookWith(Cached, { width: 1150 });

export const ragEp25: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s01",
  recapLabels: ["The model dominates latency and cost", "Cache by permissions and version", "Freshness pipeline, graceful fallbacks"],
  citations: { s03: "Pope et al., 2023", s04: "Kwon et al., 2023 (vLLM)", s05: ["Douze et al., 2024 (FAISS)", "Malkov & Yashunin, 2020"], s08: "Wampler et al., 2026" },
  thumbnailWords: "Make RAG Fast",
};
