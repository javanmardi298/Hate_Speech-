// Episode 30 · Benchmarks: MTEB, MMTEB and BEIR, and How to Read a Leaderboard
// Leaderboard bars in s01 are schematic (Model A–F); counts (58 datasets, 112 languages, 500+ tasks) are the papers'.
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const order = ["A", "B", "C", "D", "E", "F"];
  const yours = ["C", "E", "B", "F", "A", "D"];
  const t = progress(f, at("often not the best model for your problem"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 260, top: 150, fontSize: size.label, color: C.muted }}>{t > 0.5 ? "your data" : "public leaderboard"}</div>
      {order.map((m, i) => {
        const r = lerp(i, yours.indexOf(m), t);
        return <div key={m} style={{ position: "absolute", left: 260, top: 230 + r * 100, width: 1300 - i * 120, height: 76, borderRadius: 10, background: m === "A" ? C.secondary : `${C.primary}77`, display: "flex", alignItems: "center", paddingLeft: 20, fontSize: size.label, color: C.text, opacity: fade(f, i * 4, 12) }}>Model {m}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.minText, color: C.muted }}>(schematic)</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const n = 40;
  const pts = Array.from({ length: n }, (_, i) => { const h = random(`h${i}`) * 5; return [h, h / 5 + (random(`n${i}`) - 0.5) * 0.4] as [number, number]; });
  const rho = (0.8 * progress(f, at("rank the pairs in the same order"), 40)).toFixed(2);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={400} x2={1300} y1={780} y2={780} stroke={C.muted} strokeWidth={3} /><line x1={400} x2={400} y1={780} y2={200} stroke={C.muted} strokeWidth={3} />
        {pts.map(([x, y], i) => <circle key={i} cx={420 + x * 170} cy={760 - y * 500} r={9} fill={C.primary} opacity={progress(f, i, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: 1100, top: 800, fontSize: size.minText, color: C.muted }}>human rating (0–5)</div>
      <div style={{ position: "absolute", left: 250, top: 160, fontSize: size.minText, color: C.muted }}>cosine</div>
      <div style={{ position: "absolute", left: 1400, top: 400, fontFamily: font.mono, fontSize: 56, color: C.secondary }}>ρ = {rho}</div>
      <div style={{ position: "absolute", left: 1400, top: 500, width: 420, fontSize: size.minText, color: C.muted, opacity: fade(f, at("Useful, but narrow"), 15) }}>useful, but narrow</div>
    </div>
  );
});

const S04 = labels([
  { text: "Retrieval", at: "eight task types" }, { text: "Reranking", at: { after: "eight task types", by: 6 }, color: C.secondary }, { text: "Classification", at: { after: "eight task types", by: 12 }, color: C.tertiary }, { text: "Clustering", at: { after: "eight task types", by: 18 } },
  { text: "Pair classification", at: { after: "eight task types", by: 24 }, color: C.secondary }, { text: "STS", at: { after: "eight task types", by: 30 }, color: C.tertiary }, { text: "Bitext mining", at: { after: "eight task types", by: 36 } }, { text: "Summarization", at: { after: "eight task types", by: 42 }, color: C.secondary },
], { layout: "grid", cols: 4, top: 220, notes: [{ text: "58 datasets · 112 languages", at: "fifty-eight datasets", color: "text" }, { text: "No single method dominated", at: "no single method dominated", color: "secondary" }] });

const S05 = custom((f, at) => {
  const rel = [3, 0, 2, 1, 0, 0, 2, 0, 0, 1];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {rel.map((r, i) => (
        <div key={i} style={{ position: "absolute", left: 260, top: 140 + i * 66, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, i * 3, 10) }}>
          <div style={{ width: 50, fontSize: 32, color: C.muted, textAlign: "right" }}>{i + 1}</div>
          <div style={{ width: 160, fontSize: 32, color: C.secondary }}>{"★".repeat(r)}</div>
          <div style={{ width: 420 / Math.log2(i + 2), height: 26, borderRadius: 6, background: C.primary, opacity: fade(f, at("the points shrink"), 12) }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 1000, top: 380, fontSize: size.label + 4, color: C.text, opacity: fade(f, at("divide by the best possible score"), 15) }}>nDCG@10 = score ÷ ideal score</div>
      <div style={{ position: "absolute", left: 1000, top: 480, fontSize: size.label, color: C.primary, opacity: fade(f, at("perfect ranking gets exactly one"), 15) }}>perfect order = 1.0</div>
      <div style={{ position: "absolute", left: 1000, top: 600, fontSize: size.label, color: C.tertiary, opacity: fade(f, at("Recall at k"), 15) }}>recall@k: share of relevant docs in the top k</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 150, width: 1520, height: 560, display: "grid", gridTemplateColumns: "repeat(40, 1fr)", gap: 4 }}>
      {Array.from({ length: 40 * 14 }).map((_, i) => <div key={i} style={{ borderRadius: 3, background: [C.primary, C.secondary, C.tertiary][i % 3], opacity: progress(f, at("MMTEB") + (i % 40) * 1.2, 15) * (0.3 + 0.5 * random(`t${i}`)) }} />)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: font.mono, fontSize: 52, color: C.text, opacity: fade(f, at("More than five hundred"), 15) }}>500+ tasks · 250+ languages</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("instruction following"), 15) }}>instruction following · long documents · code</div>
  </div>
));

const S07 = labels([
  { text: "BEIR · zero-shot", at: "BEIR, from episode" }, { text: "MIRACL · 18 languages", at: "MIRACL", color: C.secondary }, { text: "LongEmbed · long docs", at: "LongEmbed", color: C.tertiary },
  { text: "CoIR · code", at: "CoIR" }, { text: "BRIGHT · reasoning", at: "BRIGHT", color: C.secondary }, { text: "FollowIR · instructions", at: "FollowIR", color: C.tertiary }, { text: "MIEB · images", at: "MIEB" },
], { layout: "grid", cols: 3, top: 240 });

const S08 = labels([
  { text: "⚠ Averages hide", at: "averages hide things", color: C.secondary }, { text: "⚠ Seen the test?", at: "Now, the traps", color: C.secondary }, { text: "⚠ Not your data", at: "Now, the traps", color: C.secondary },
], { big: true, top: 300, notes: [{ text: "Look at the column for your task", at: "Look at the column for your task", color: "primary" }] });

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 200, width: 700, padding: "26px 30px", borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, 0, 15) }}>
      <div style={{ fontSize: size.label, color: C.text, marginBottom: 16 }}>training data</div>
      {["NQ (train)", "MS MARCO", "SciFact (train)", "web pairs"].map((d, i) => <div key={d} style={{ fontSize: size.minText, color: i === 0 || i === 2 ? C.secondary : C.muted, marginBottom: 8 }}>• {d}</div>)}
    </div>
    <div style={{ position: "absolute", left: 1150, top: 250, fontSize: 120, opacity: fade(f, at("RTEB"), 15) }}>🔒</div>
    <div style={{ position: "absolute", left: 1100, top: 430, fontSize: size.label, color: C.text, opacity: fade(f, at("RTEB"), 15) }}>RTEB: private test sets</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label + 2, color: C.primary, opacity: fade(f, at("your data isn't the benchmark"), 15) }}>your data isn't the benchmark</div>
  </div>
));

const S10 = labels([
  { text: "☑ 100 real queries", at: "A hundred real queries" }, { text: "☑ relevant documents marked", at: "the documents that should come back", color: C.secondary },
  { text: "☑ BM25 baseline", at: "a BM25 baseline", color: C.tertiary }, { text: "☑ recall@10 · nDCG@10", at: "It takes an afternoon" },
], { layout: "column", big: true, top: 180 });

const S11 = statement([{ text: "v1 ≠ v2", at: 0, size: size.heading }, { text: "Compare scores on the same benchmark.", at: "Compare like with like", color: "primary", size: size.label + 8 }]);

export const ep30: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s04",
  recapLabels: ["MTEB: eight task types", "Specialist benchmarks fill gaps", "Your own test set wins"],
  citations: { s03: "Cer et al., 2017", s04: "Muennighoff et al., 2023 (MTEB)", s05: "Järvelin & Kekäläinen, 2002", s06: "Enevoldsen et al., 2025 (MMTEB)", s07: ["Thakur et al., 2021", "Zhang et al., 2023", "Zhu et al., 2024", "Li et al., 2025", "Su et al., 2025", "Weller et al., 2024", "Xiao et al., 2025"], s09: "MTEB maintainers, 2025 (RTEB)" },
  thumbnailWords: "Read the Leaderboard",
};
