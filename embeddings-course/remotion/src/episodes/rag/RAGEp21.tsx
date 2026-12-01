// RAG 21 · Building an Evaluation Set: Benchmarks and Golden Data
// Benchmark numbers are as reported; notebook panel 2 uses simulated results (as the narration says).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, Tex } from "../../templates";
import { OnScreenText } from "../../motifs";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 220, fontSize: 200, opacity: 1 - 0.5 * progress(f, at("Only your own test set"), 20) }}>🏆</div>
    <div style={{ position: "absolute", left: 220, top: 520, width: 400, textAlign: "center", fontSize: 34, color: C.secondary }}>85% on a public benchmark</div>
    <div style={{ position: "absolute", left: 960, top: 260, width: 760, padding: "18px 24px", borderRadius: 16, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 32, color: C.text, opacity: fade(f, at("your users ask"), 10) }}>What's the meal allowance in the 2026 policy?</div>
    <div style={{ position: "absolute", left: 960, top: 400, width: 760, padding: "18px 24px", borderRadius: 16, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("your edge cases"), 10) }}>€40 per day ✗</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("You need both"), 12) }}>public benchmarks + your own test set</div>
  </div>
));

const BENCH: [string, string, string][] = [["KILT", "one Wikipedia, many tasks", "KILT"], ["RGB", "four abilities", "RGB"], ["CRAG", "changing facts, five domains", "CRAG, from Meta"], ["FRAMES", "2–15 articles per question", "FRAMES"], ["MultiHop-RAG", "news, multi-hop", "MultiHop-RAG"]];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {BENCH.map(([n, d, cue], i) => (
      <div key={n} style={{ position: "absolute", left: 100 + i * 350, top: 260, width: 320, height: 360, padding: 24, borderRadius: 18, border: `3px solid ${[C.primary, C.secondary, C.tertiary, C.primary, C.secondary][i]}`, background: C.panel, opacity: fade(f, at(cue), 10) }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: C.text }}>{n}</div>
        <div style={{ fontSize: 28, color: C.muted, marginTop: 20 }}>{d}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 100, top: 700, fontSize: 30, color: C.muted, opacity: fade(f, at("scored not only answers but provenance"), 12) }}>KILT scores provenance too</div>
    <div style={{ position: "absolute", left: 100, top: 770, fontSize: 30, color: C.secondary, opacity: fade(f, at("about forty percent"), 12) }}>FRAMES: ≈ 40% without retrieval → ≈ 66% with multi-step retrieval (authors)</div>
  </div>
));

const S04 = custom((f, at) => {
  const nug = ["24-month warranty", "robots", "batteries 12 months", "defects only", "no misuse"];
  const hit = [true, true, true, false, true];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 760, padding: 26, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.muted, lineHeight: 1.5 }}>Lumen robots carry a 24-month warranty; batteries are covered for 12 months, excluding misuse…</div>
      {nug.map((n, i) => <div key={n} style={{ position: "absolute", left: lerp(200 + i * 140, 1100, progress(f, at("atomic facts") + i * 5, 15)), top: lerp(330, 200 + i * 110, progress(f, at("atomic facts") + i * 5, 15)), padding: "12px 20px", borderRadius: 30, border: `3px solid ${f > at("match them against answers") + i * 5 ? (hit[i] ? C.primary : C.negative) : C.secondary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("nuggets") + i * 4, 8) }}>{n}</div>)}
      <div style={{ position: "absolute", left: 160, top: 800, fontSize: 30, color: C.primary, opacity: fade(f, at("strong correlation"), 12) }}>LLM nuggets ↔ human assessors: strong correlation</div>
    </div>
  );
});

const FIELDS = ["question", "gold answer", "nuggets", "supporting doc ids and spans", "type", "valid until"];
const TYPES = ["lookup", "conditional", "multi-hop", "comparison", "aggregation", "time-sensitive", "unanswerable", "adversarial"];
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 180, width: 640, padding: 28, borderRadius: 18, border: `3px solid ${C.secondary}`, background: C.panel, opacity: fade(f, at("For each question, store"), 12) }}>
      {FIELDS.map((x, i) => <div key={x} style={{ fontSize: 30, color: C.text, marginBottom: 16, opacity: fade(f, at("For each question, store") + i * 6, 8) }}>• {x}</div>)}
    </div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("Stratify it"), 12) }}>
      {TYPES.map((_, i) => {
        const a0 = (i / 8) * Math.PI * 2, a1 = ((i + 1) / 8) * Math.PI * 2;
        return <path key={i} d={`M1360 500 L${1360 + 260 * Math.sin(a0)} ${500 - 260 * Math.cos(a0)} A260 260 0 0 1 ${1360 + 260 * Math.sin(a1)} ${500 - 260 * Math.cos(a1)} Z`} fill={[C.primary, C.secondary, C.tertiary, C.muted][i % 4]} opacity={0.75} stroke={C.background} strokeWidth={4} />;
      })}
    </svg>
    {TYPES.map((t, i) => { const a = ((i + 0.5) / 8) * Math.PI * 2; return <div key={t} style={{ position: "absolute", left: 1360 + 330 * Math.sin(a) - 110, top: 500 - 330 * Math.cos(a) - 18, width: 220, textAlign: "center", fontSize: 24, color: C.text, opacity: fade(f, at("Stratify it"), 12) }}>{t}</div>; })}
    <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.muted, opacity: fade(f, at("Version the set"), 12) }}>version it · frozen held-out split · add every production failure</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 640, padding: 24, borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.muted, lineHeight: 1.5 }}>Employees may <span style={{ background: `${C.secondary}55` }}>work from home</span> up to three days a week…</div>
    {[["How many days can I work from home?", true], ["Can I work remotely on Fridays?", true], ["What is the work from home limit?", false]].map(([q, ok], i) => (
      <div key={i} style={{ position: "absolute", left: 1000, top: 200 + i * 160, width: 760, padding: "18px 22px", borderRadius: 14, border: `3px solid ${f > at("have a person review") ? (ok ? C.primary : C.negative) : C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("A model reads a chunk") + i * 10, 10) }}>
        {q as string}
        {f > at("have a person review") && <span style={{ float: "right", fontSize: 22, color: ok ? C.primary : C.negative }}>{ok ? "reviewed ✓" : "rejected"}</span>}
      </div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 760, fontSize: 30, color: C.secondary, opacity: fade(f, at("predictable biases"), 12) }}>biases: reuse chunk wording · single-chunk answers</div>
    <div style={{ position: "absolute", left: 160, top: 830, fontSize: 30, color: C.muted, opacity: fade(f, at("report results on real and synthetic"), 12) }}>report real and synthetic separately</div>
  </div>
));

const S07 = custom((f, at) => {
  const n = lerp(100, 400, progress(f, at("Four hundred questions"), 40));
  const se = Math.sqrt(0.8 * 0.2 / n);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 360, top: 400, width: 1200, height: 4, background: C.panelBorder }} />
      {[0.6, 0.7, 0.8, 0.9, 1].map((v) => <div key={v} style={{ position: "absolute", left: 360 + (v - 0.6) * 3000 - 30, top: 420, width: 60, textAlign: "center", fontSize: 26, color: C.muted }}>{v.toFixed(1)}</div>)}
      <div style={{ position: "absolute", left: 360 + (0.8 - 1.96 * se - 0.6) * 3000, top: 370, width: 1.96 * 2 * se * 3000, height: 60, borderRadius: 30, background: `${C.primary}55`, border: `3px solid ${C.primary}`, opacity: fade(f, at("standard error"), 10) }} />
      <div style={{ position: "absolute", left: 360 + 0.2 * 3000 - 8, top: 360, width: 16, height: 80, background: C.text }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", fontFamily: font.mono, fontSize: 36, color: C.text }}>n = {Math.round(n)} · ± {(1.96 * se * 100).toFixed(1)} points</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("standard error"), 12) }}><Tex tex="SE=\sqrt{p(1-p)/n}" /></div>
      <div style={{ position: "absolute", left: 360, top: 640, fontSize: 30, color: C.text, opacity: fade(f, at("paired test"), 12) }}>same questions · paired test (McNemar, paired bootstrap)</div>
      <div style={{ position: "absolute", left: 360, top: 710, fontSize: 30, color: C.muted, opacity: fade(f, at("Cohen's kappa"), 12) }}>two labelers on a sample · Cohen's κ</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const p = progress(f, at("tune prompts and settings"), 60);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="Don't tune on your test set." at={0} />
      <div style={{ position: "absolute", left: 500, top: 480, textAlign: "center" }}><div style={{ fontFamily: font.mono, fontSize: 90, color: C.primary }}>{lerp(0.74, 0.86, p).toFixed(2)}</div><div style={{ fontSize: 30, color: C.muted }}>test set (tuned on)</div></div>
      <div style={{ position: "absolute", left: 1150, top: 480, textAlign: "center", opacity: fade(f, at("confirm on the held-out split"), 10) }}><div style={{ fontFamily: font.mono, fontSize: 90, color: C.negative }}>0.75</div><div style={{ fontSize: 30, color: C.muted }}>held-out</div></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 30, color: C.secondary, opacity: fade(f, at("never build gold answers"), 12) }}>never build gold answers from your own system (illustrative numbers)</div>
    </div>
  );
});

const Synth: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const qs = [...out.matchAll(/'q':\s*(['"])(.*?)\1/g)].map((m) => m[2]);
  return (
    <div style={{ position: "absolute", left: 1240, top: 200, width: 640, fontFamily: font.sans }}>
      {qs.slice(0, 3).map((q, i) => (
        <div key={i} style={{ marginBottom: 24, padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, a + i * 15, 10) }}>
          <div style={{ fontSize: 26, color: C.text }}>{q}</div>
          <div style={{ marginTop: 10 }}>{["synthetic", "not reviewed"].map((t) => <span key={t} style={{ marginRight: 10, padding: "3px 10px", borderRadius: 6, background: `${C.secondary}33`, fontSize: 20, color: C.secondary }}>{t}</span>)}</div>
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(Synth, { width: 1150 });

const Boot: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const A = (out.find((l) => l.startsWith("A:")) ?? "").match(/([\d.]+) ± ([\d.]+)/);
  const B = (out.find((l) => l.startsWith("B - A")) ?? "").match(/([+-][\d.]+)\s+95% CI \[([+-][\d.]+), ([+-][\d.]+)\]/);
  if (!A || !B) return null;
  const X = (d: number) => 1560 + d * 3000;
  const [mean, lo, hi] = [Number(B[1]), Number(B[2]), Number(B[3])];
  const bars = Array.from({ length: 31 }, (_, i) => { const d = lo - 0.02 + (i / 30) * (hi - lo + 0.04); const sd = (hi - lo) / 3.92; return [d, Math.exp(-((d - mean) ** 2) / (2 * sd * sd))]; });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 1240, top: 180, fontSize: 28, color: C.muted }}>A accuracy</div>
      <div style={{ position: "absolute", left: 1240, top: 220, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, a - 30, 10) }}>{A[1]} ± {A[2]}</div>
      <div style={{ position: "absolute", left: 1240, top: 340, fontSize: 28, color: C.muted, opacity: fade(f, a, 10) }}>B − A · paired bootstrap</div>
      {bars.map(([d, h], i) => <div key={i} style={{ position: "absolute", left: X(d) - 7, top: 760 - 300 * h * progress(f, a + i, 10), width: 12, height: 300 * h * progress(f, a + i, 10), background: d >= lo && d <= hi ? C.primary : C.muted, opacity: 0.85 }} />)}
      <div style={{ position: "absolute", left: X(0) - 2, top: 420, width: 4, height: 360, background: C.secondary, opacity: fade(f, a, 10) }} />
      <div style={{ position: "absolute", left: X(0) + 8, top: 420, fontSize: 24, color: C.secondary, opacity: fade(f, a, 10) }}>0</div>
      <div style={{ position: "absolute", left: 1240, top: 800, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, a + 30, 10) }}>{B[1]} [{B[2]}, {B[3]}]</div>
    </div>
  );
};
const S10 = notebookWith(Boot, { width: 1150 });

export const ragEp21: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Benchmarks test general abilities", "Your golden set tests your system", "Intervals and paired tests"],
  citations: { s03: ["Petroni et al., 2021", "Chen et al., 2024 (RGB)", "Yang et al., 2024 (CRAG)", "Krishna et al., 2025", "Tang & Yang, 2024"], s04: "Pradeep et al., 2024 (TREC RAG)", s07: ["Dror et al., 2018", "Manning, Raghavan & Schütze, 2008"] },
  thumbnailWords: "Your Test Set",
};
