// Episode 4 · Compressing Meaning: SVD and Latent Semantic Analysis
// s05 uses the real singular values of the text8 PPMI matrix (data/singular_values.json, Episode 4 notebook).
// Choice: s05 shows the first 60 of 300 values, so the cut line is labeled "keep the top k" rather than placed at 300.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, blocks, custom, fade, grid, layer, lerp, library, pipeline, progress, resolve } from "../templates";
import { useCues, useEpisode, visual } from "../lib/episode";
import { Dial, MeaningMap, OnScreenText } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const zoom = lerp(3.2, 1, progress(f, 0, at("Almost all of them") + 20));
  const cells = 60;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 960 - 330, top: 520 - 330, width: 660, height: 660, scale: zoom, display: "grid", gridTemplateColumns: `repeat(${cells}, 1fr)`, gap: 2, opacity: fade(f, 0, 20) }}>
        {Array.from({ length: cells * cells }, (_, i) => {
          const lit = random(`c${i}`) > 0.985;
          return <div key={i} style={{ background: lit ? C.primary : "#141a28", opacity: lit ? 0.6 + 0.4 * Math.sin(f / 20 + i) : 1, borderRadius: 1 }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontFamily: font.mono, fontSize: 56, color: C.text, opacity: fade(f, at("Two and a half billion"), 15) }}>50,000 × 50,000</div>
    </div>
  );
});

const S03 = layer(
  grid(["car", "automobile"], ["drive", "park", "industry", "manufacturer"], [[8, 7, 0, 1], [0, 1, 8, 7]], {
    at: 0, showValues: false, cell: 210, top: 200,
    highlights: [{ cells: [[0, 0], [0, 1], [1, 2], [1, 3]], at: "non-zero columns hardly overlap" }],
    notes: [{ text: "Find the hidden themes", at: "hidden themes", color: "primary" }], notesTop: 880,
  }),
  custom((f, at) => (f >= at("their cosine is low") - 5 ? <Dial value={0.08} at={at("their cosine is low")} cx={1640} cy={800} r={110} label="cos" /> : null)),
);

const S04 = blocks([
  { label: "X", w: 300, h: 340, at: 0, sub: "words × contexts" },
  { label: "U", w: 220, h: 340, at: "product of three pieces", op: "=", color: C.primary },
  { label: "Σ", w: 220, h: 220, at: { after: "product of three pieces", by: 10 }, op: "×", color: C.secondary, sub: "singular values" },
  { label: "Vᵀ", w: 340, h: 220, at: { after: "product of three pieces", by: 20 }, op: "×", color: C.tertiary },
], { notes: [{ text: "Axis 1: the strongest pattern", at: "The first new axis" }, { text: "Singular values shrink quickly", at: "they shrink quickly", color: "secondary" }] });

const S05: React.FC = () => {
  const f = useCurrentFrame();
  const ep = useEpisode();
  const c = useCues();
  const sv = visual<number[]>(ep, "singular_values");
  const max = sv[0];
  const cut = Math.round(sv.length * 0.7);
  const W = 1500, x0 = 210, y0 = 760, H = 480, bw = W / sv.length;
  const cutAt = resolve(c, "Keep only the top");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {sv.map((v, i) => {
        const h = (v / max) * H * progress(f, i * 0.6, 20);
        const dim = i >= cut ? 1 - 0.75 * progress(f, cutAt + 20, 20) : 1;
        return <div key={i} style={{ position: "absolute", left: x0 + i * bw + 2, top: y0 - h, width: bw - 4, height: h, background: C.secondary, opacity: 0.9 * dim, borderRadius: "4px 4px 0 0" }} />;
      })}
      <div style={{ position: "absolute", left: x0 + cut * bw - 2, top: y0 - H - 40, width: 4, height: (H + 60) * progress(f, cutAt, 20), background: C.text }} />
      <div style={{ position: "absolute", left: x0 + cut * bw + 20, top: y0 - H - 40, fontSize: size.label, color: C.text, opacity: fade(f, cutAt + 10, 15) }}>keep the top k</div>
      <div style={{ position: "absolute", left: x0, top: y0 + 20, fontSize: size.minText, color: C.muted }}>singular values of the text8 PPMI table (first {sv.length})</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880 }}><div style={{ display: "flex", justifyContent: "center" }}><OnScreenText text="300 numbers instead of 50,000" at={resolve(c, "three hundred numbers")} colorName="primary" /></div></div>
    </div>
  );
};

const S06: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const t = progress(f, resolve(c, '"Car" and "automobile" now land close'), 45);
  const pts = [
    { label: "car", x: lerp(-0.6, -0.12, t), y: lerp(0.5, 0.1, t), color: C.primary },
    { label: "automobile", x: lerp(0.5, 0.12, t), y: lerp(-0.4, -0.05, t), color: C.primary },
    { label: "drive", x: -0.9, y: 0.75, color: C.muted }, { label: "industry", x: 0.8, y: -0.7, color: C.muted },
    { label: "music", x: -0.85, y: -0.8, color: C.secondary }, { label: "piano", x: -0.6, y: -0.95, color: C.secondary },
  ];
  const ax = progress(f, resolve(c, "compressed axes capture"), 25);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <MeaningMap points={pts} at={-1000} highlight={t > 0.9 ? ["car", "automobile"] : []} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={300} y1={900} x2={lerp(300, 1650, ax)} y2={lerp(900, 180, ax)} stroke={C.tertiary} strokeWidth={3} strokeDasharray="10 10" opacity={0.8} />
      </svg>
      <div style={{ position: "absolute", left: 1450, top: 230, fontFamily: font.sans, fontSize: size.label, color: C.tertiary, opacity: fade(f, resolve(c, "compressed axes capture") + 20, 15) }}>vehicles?</div>
    </div>
  );
};

const S07 = library(["engines and gears", "automobile sales rose", "piano lessons", "football scores", "cooking pasta", "train timetables", "garden roses", "used automobile prices", "tax forms", "weather today"], {
  at: 0, perShelf: 5, query: { text: "cars", at: 10 },
  highlights: [{ indexes: [1, 7], at: 'documents that only said "automobile"' }],
  notes: [{ text: "LSA, 1990", at: "Latent Semantic Analysis", color: "secondary", size: size.heading - 6 }, { text: "Latent = hidden", at: '"Latent" means hidden', color: "primary" }],
});

const S08 = pipeline([
  { text: "count", at: 0 }, { text: "PPMI", at: 8 }, { text: "SVD", at: 16, mark: "how much to trust each axis" }, { text: "dense vectors", at: 24 },
], { notes: [{ text: "Damp the singular values", at: "Damping them", color: "secondary" }, { text: "Keep a few hundred dimensions", at: "A few hundred is the usual", color: "primary" }] });

const S09 = custom((f, at) => {
  const slide = progress(f, at("mostly tracks how frequent"), 40);
  const words: [string, number, boolean][] = [["the", 0.2, true], ["of", 0.35, true], ["and", 0.5, true], ["aardwolf", 0.15, false], ["piston", 0.4, false], ["sonata", 0.62, false]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={220} y1={560} x2={1700} y2={560} stroke={C.muted} strokeWidth={4} opacity={fade(f, 0, 15)} />
      </svg>
      <div style={{ position: "absolute", left: 220, top: 600, fontSize: size.label, color: C.muted, opacity: fade(f, 0, 15) }}>dimension 1 = ?</div>
      {words.map(([w, x, freq], i) => {
        const px = 220 + 1480 * (freq ? lerp(x, 0.74 + i * 0.09, slide) : x);
        return <div key={w} style={{ position: "absolute", left: px - 60, top: freq ? 470 : 420, fontSize: size.label, color: freq ? C.secondary : C.text, opacity: fade(f, i * 6, 15) }}>{w}</div>;
      })}
      <div style={{ position: "absolute", left: 1450, top: 640, fontSize: size.minText, color: C.secondary, opacity: fade(f, at("mostly tracks how frequent") + 30, 15) }}>frequency, not meaning</div>
    </div>
  );
});

export const ep04: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s06",
  recapLabels: ["Count, reweight, compress", "Compression generalizes", "SVD is costly to update"],
  citations: {
    s03: "Jurafsky & Martin, SLP3, Ch. 5",
    s04: "Manning et al., 2008, Ch. 18",
    s05: "Eckart & Young, 1936",
    s07: ["Deerwester et al., 1990", "Landauer & Dumais, 1997"],
    s08: "Levy, Goldberg & Dagan, 2015",
  },
  thumbnailWords: "Compress Meaning",
};
