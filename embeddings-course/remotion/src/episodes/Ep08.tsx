// Episode 8 · GloVe: Meaning from Co-occurrence Ratios
// s03 shows the probabilities and ratios from Table 1 of Pennington et al. (2014), cited on screen.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, compare, custom, fade, formula, labels, layer, lerp, progress, statement, vectors } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const apart = progress(f, 0, 40);
  const probes = ["solid", "gas", "water", "fashion"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: lerp(820, 300, apart), top: 440, fontSize: 90, fontWeight: 700, color: C.primary }}>ice</div>
      <div style={{ position: "absolute", left: lerp(980, 1400, apart), top: 440, fontSize: 90, fontWeight: 700, color: C.secondary }}>steam</div>
      {probes.map((p, i) => <div key={p} style={{ position: "absolute", left: 760, width: 400, textAlign: "center", top: 250 + i * 130, fontSize: size.label + 6, color: C.text, opacity: fade(f, 20 + i * 8, 15) }}>{p}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("with a ratio"), 15) }}>the answer: a ratio</div>
    </div>
  );
});

const COLS = ["solid", "gas", "water", "fashion"];
const ROWS: [string, string[], string][] = [
  ["P(k | ice)", ["1.9 × 10⁻⁴", "6.6 × 10⁻⁵", "3.0 × 10⁻³", "1.7 × 10⁻⁵"], C.primary],
  ["P(k | steam)", ["2.2 × 10⁻⁵", "7.8 × 10⁻⁴", "2.2 × 10⁻³", "1.8 × 10⁻⁵"], C.secondary],
  ["ratio", ["≈ 8.9", "≈ 0.085", "≈ 1.36", "≈ 0.96"], C.text],
];
const S03 = custom((f, at) => {
  const cueRatio = [at('"Solid" appears near'), at('"Gas" appears near'), at('"Water" relates'), at('"fashion" relates')];
  return (
    <div style={{ position: "absolute", left: 200, top: 210, fontFamily: font.sans }}>
      <div style={{ display: "flex", marginLeft: 330 }}>{COLS.map((c, j) => <div key={c} style={{ width: 330, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, j * 4, 12) }}>{c}</div>)}</div>
      {ROWS.map(([name, vals, col], i) => (
        <div key={name} style={{ display: "flex", alignItems: "center", height: 130, opacity: fade(f, i === 2 ? cueRatio[0] - 10 : 10 + i * 15, 15) }}>
          <div style={{ width: 330, fontSize: size.label + 2, color: col, fontWeight: 600 }}>{name}</div>
          {vals.map((v, j) => {
            const big = i === 2 && (j === 0 || j === 1);
            return <div key={j} style={{ width: 330, textAlign: "center", fontFamily: font.mono, fontSize: i === 2 ? 52 : 40, color: i === 2 ? (big ? (j === 0 ? C.primary : C.secondary) : C.muted) : C.text, fontWeight: i === 2 ? 700 : 400, opacity: i === 2 ? fade(f, cueRatio[j], 12) : 1 }}>{v}</div>;
          })}
        </div>
      ))}
      <div style={{ marginTop: 50, textAlign: "center", width: 1650, fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("Meaning, GloVe argues"), 15) }}>Meaning lives in ratios</div>
    </div>
  );
});

const S04 = layer(
  vectors([
    { to: [3.2, 1.0], label: "ice", at: 0 },
    { to: [1.0, 3.0], label: "steam", at: 8, color: C.secondary },
    { from: [1.0, 3.0], to: [3.2, 1.0], label: "ice − steam", at: "difference of vectors", color: C.tertiary },
    { to: [2.6, 0.2], label: "solid", at: "difference of vectors", color: C.text },
  ], { origin: [520, 760], unit: 140, xr: [0, 5], yr: [0, 4] }),
  custom((f, at) => <div style={{ position: "absolute", left: 1180, top: 300, display: "flex", flexDirection: "column", gap: 40, fontSize: 56, color: C.text }}>
    <div style={{ opacity: fade(f, at("dot product predicts"), 15) }}><Tex tex="w_i \cdot \tilde w_j \approx \log X_{ij}" /></div>
    <div style={{ opacity: fade(f, at("log of a ratio"), 15) }}><Tex tex="\log \tfrac{a}{b} = \log a - \log b" /></div>
  </div>),
);

const S05 = formula([
  { tex: "\\color{#4FD1C5}{w_i} \\cdot", at: 0 }, { tex: "\\color{#F6AD55}{\\tilde w_j}", at: 8 }, { tex: "+ \\color{#B794F4}{b_i + \\tilde b_j}", at: 16 }, { tex: "\\approx \\log X_{ij}", at: 24 },
], { parts: [
  { tex: "w_i", label: "word vector", at: "the word vector", color: C.primary },
  { tex: "\\tilde w_j", label: "context vector", at: "the context vector", color: C.secondary },
  { tex: "b_i, \\tilde b_j", label: "two biases", at: "two bias numbers", color: C.tertiary },
  { tex: "\\log X_{ij}", label: "log co-occurrence count", at: "log of their count", color: C.text },
], notes: [{ text: "Minimize squared error over non-zero cells", at: "squared error", color: "muted" }] });

const S06 = custom((f, at) => {
  const x0 = 360, x1 = 1560, y0 = 700, y1 = 260, xmax = 100, X = (x: number) => x0 + (x / 150) * (x1 - x0), Y = (w: number) => y0 - w * (y0 - y1);
  const pts = Array.from({ length: 151 }, (_, x) => `${X(x)},${Y(x < xmax ? Math.pow(x / xmax, 0.75) : 1)}`).join(" ");
  const draw = progress(f, at("weights the error"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={C.muted} strokeWidth={3} />
        <line x1={x0} x2={x0} y1={y0} y2={y1 - 40} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts} fill="none" stroke={C.primary} strokeWidth={6} strokeDasharray={2200} strokeDashoffset={2200 * (1 - draw)} />
        <line x1={X(xmax)} x2={X(xmax)} y1={y0} y2={y1} stroke={C.secondary} strokeWidth={3} strokeDasharray="8 8" opacity={fade(f, at("a hundred co-occurrences"), 15)} />
      </svg>
      <div style={{ position: "absolute", left: X(xmax) - 120, top: y0 + 20, fontSize: size.minText, color: C.secondary, opacity: fade(f, at("a hundred co-occurrences"), 15) }}>x_max = 100</div>
      <div style={{ position: "absolute", left: x1 - 260, top: y0 + 20, fontSize: size.minText, color: C.muted }}>count</div>
      <div style={{ position: "absolute", left: x0 - 140, top: y1 - 40, fontSize: size.minText, color: C.muted }}>weight</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", fontSize: size.label + 2, color: C.text, opacity: fade(f, at("Pairs that never co-occur"), 15) }}>zero counts get zero weight</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const slide = progress(f, at("simply add them together"), 30);
  const table = (name: string, c: string, x: number) => (
    <div style={{ position: "absolute", left: x, top: 260, width: 300, height: 380, borderRadius: 16, border: `3px solid ${c}`, background: `${c}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, color: C.text, fontFamily: font.sans }}>{name}</div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {table("W", C.primary, lerp(560, 810, slide))}
      {table("W̃", C.secondary, lerp(1060, 810, slide))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.label + 8, color: C.primary, fontWeight: 600, opacity: fade(f, at("simply add them together") + 20, 15) }}>Final vector = word + context</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("pre-trained GloVe vectors"), 15) }}>pre-trained: Wikipedia + news · Twitter · web crawls</div>
    </div>
  );
});

const S08 = compare(
  { title: "word2vec", items: [{ text: "local windows", at: 0 }, { text: "streams through the text", at: 6 }], color: C.primary },
  { title: "GloVe", items: [{ text: "global counts", at: 12 }, { text: "fits the table", at: 18 }], color: C.secondary },
  { notes: [{ text: "Well tuned, they perform similarly", at: "perform similarly", color: "primary" }] },
);

const S09 = statement([{ text: "GloVe isn't really a neural network.", at: 0 }, { text: "A weighted least-squares fit", at: "weighted least-squares", color: "primary", size: size.label + 8 }]);

export const ep08: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Ratios carry meaning", "Dot product ≈ log count", "Weights ignore zeros, cap big counts"],
  citations: { s03: "Pennington et al., 2014, Table 1", s04: "Pennington et al., 2014", s05: ["Pennington et al., 2014", "Zhang et al., d2l 15.5"], s06: "Pennington et al., 2014", s07: "GloVe project page", s08: "Levy, Goldberg & Dagan, 2015", s09: "Jurafsky & Martin, SLP3, Ch. 5" },
  thumbnailWords: "Meaning in Ratios",
};
