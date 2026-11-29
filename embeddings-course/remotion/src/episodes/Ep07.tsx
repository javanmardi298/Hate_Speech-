// Episode 7 · word2vec, Part 2: Negative Sampling and the Training Tricks
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, bars, custom, fade, formula, graph, interpolate, inOut, labels, layer, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const snap = progress(f, at("just yes or no"), 25);
  const scroll = (f * 14) % 4000;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 660, top: 120, width: 600, height: 760, overflow: "hidden", opacity: 1 - snap }}>
        <div style={{ translate: `0px ${-scroll}px` }}>
          {Array.from({ length: 120 }, (_, i) => <div key={i} style={{ height: 70, fontSize: size.label, color: C.muted, borderBottom: `1px solid ${C.panelBorder}`, paddingTop: 14 }}>○ option {(i * 853 + 1).toLocaleString("en-US")}</div>)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, 0, 15) * (1 - snap) }}>option 1 … option 100,000</div>
      <div style={{ position: "absolute", left: 460, top: 380, width: 1000, padding: "40px 0", textAlign: "center", borderRadius: 26, background: C.panel, border: `4px solid ${C.primary}`, fontSize: 64, color: C.text, opacity: snap, scale: lerp(0.8, 1, snap) }}>
        ‘quick’ near ‘fox’? <span style={{ color: C.primary }}>Yes</span> / <span style={{ color: C.negative }}>No</span>
      </div>
    </div>
  );
});

const S03 = labels([
  { text: "(fox, quick) · real → yes", at: '"fox" and "quick"', color: C.primary },
  { text: "(fox, democracy) · noise → no", at: '"Fox" and "democracy"', color: C.negative },
  { text: "(fox, the) · noise → no", at: { after: '"Fox" and "democracy"', by: 12 }, color: C.negative },
  { text: "(fox, carburetor) · noise → no", at: '"Fox" and "carburetor"', color: C.negative },
], { layout: "column", top: 200, notes: [{ text: "Negative samples", at: "These are the negative samples", color: "secondary" }] });

const S04 = custom((f, at) => {
  const x0 = 360, x1 = 1560, y0 = 720, y1 = 220;
  const X = (z: number) => x0 + ((z + 6) / 12) * (x1 - x0);
  const Y = (p: number) => y0 - p * (y0 - y1);
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const pts = Array.from({ length: 121 }, (_, i) => -6 + i * 0.1).map((z) => `${X(z)},${Y(sig(z))}`).join(" ");
  const z = interpolate(f, [at("squashes the score"), at("pushes the real pair toward one"), at("each fake pair toward zero"), at("each fake pair toward zero") + 40], [0, 0, 4, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const draw = progress(f, 0, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={x0} x2={x1} y1={y0} y2={y0} stroke={C.muted} strokeWidth={3} />
        <line x1={X(0)} x2={X(0)} y1={y0} y2={y1 - 30} stroke={C.muted} strokeWidth={2} strokeDasharray="6 8" />
        <polyline points={pts} fill="none" stroke={C.primary} strokeWidth={6} strokeDasharray={2400} strokeDashoffset={2400 * (1 - draw)} />
        <circle cx={X(z)} cy={Y(sig(z))} r={18} fill={z >= 0 ? C.primary : C.negative} opacity={fade(f, at("squashes the score"), 12)} />
      </svg>
      <div style={{ position: "absolute", left: x1 - 300, top: y0 + 20, fontSize: size.minText, color: C.muted }}>dot product</div>
      <div style={{ position: "absolute", left: x0 - 80, top: y1 - 30, fontSize: size.minText, color: C.muted }}>1</div>
      <div style={{ position: "absolute", left: x0 - 80, top: y0 - 30, fontSize: size.minText, color: C.muted }}>0</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label + 6, color: C.secondary, opacity: fade(f, at("we do a handful"), 15) }}>a handful of comparisons, not 100,000</div>
    </div>
  );
});

const S05 = formula([
  { tex: "\\log \\sigma(\\color{#F6AD55}{u_o} \\cdot \\color{#4FD1C5}{v_c})", at: 0 },
  { tex: "+", at: 10 },
  { tex: "\\sum_{k} \\log \\sigma(-\\color{#F6AD55}{u_k} \\cdot \\color{#4FD1C5}{v_c})", at: 20 },
], { parts: [{ tex: "\\text{real pair}", label: "push toward 1", at: 30, color: C.primary }, { tex: "k\\ \\text{noise pairs}", label: "push toward 0", at: 40, color: C.negative }],
  notes: [{ text: "k = 5–20 small data · 2–5 large data", at: "five to twenty", color: "secondary" }] });

const S06 = custom((f, at) => {
  const t = progress(f, at("power of three quarters"), 40);
  const words = ["the", "of", "and", "wolf", "fox", "aardwolf"];
  const freq = [60, 34, 27, 2.0, 1.6, 0.2];
  const B = bars(words.map((w, i) => ({ label: w, value: lerp(freq[i], Math.pow(freq[i], 0.75) * 2.4, t), text: "", color: i < 3 ? C.secondary : C.primary })), { max: 60, at: 0 });
  return (
    <>
      <B />
      <div style={{ position: "absolute", left: 1450, top: 160, fontFamily: font.sans, fontSize: size.label + 6, color: C.primary, fontWeight: 700, opacity: fade(f, at("power of three quarters"), 15) }}>power 3/4</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.muted, opacity: fade(f, at("flatten the distribution"), 15) }}>flatten: frequent words shrink, rare words grow</div>
    </>
  );
});

const PARA = "the fox ran to the edge of the wood and the wolf saw the den in the snow".split(" ");
const S07 = custom((f, at) => {
  const drop = progress(f, at("randomly skips frequent words"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 260, right: 260, top: 200, display: "flex", flexWrap: "wrap", gap: "18px 26px", fontSize: 58 }}>
        {PARA.map((w, i) => {
          const the = w === "the";
          const gone = the && (i * 7) % 5 !== 0;
          return <span key={i} style={{ color: the ? C.secondary : C.text, opacity: gone ? 1 - 0.9 * drop : 1, textDecoration: gone && drop > 0.5 ? "line-through" : undefined }}>{w}</span>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", fontSize: 64, color: C.text, opacity: fade(f, at("The more frequent the word"), 15) }}>
        <Tex tex="P(\text{drop}) = 1 - \sqrt{t / f(w)}, \quad t = 10^{-5}" />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontSize: size.label + 4, color: C.secondary, opacity: fade(f, at("ninety-seven percent"), 15) }}>1 % of all text → skipped ~97 % of the time</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 810, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("This makes training faster"), 15) }}>faster, and better rare-word vectors</div>
    </div>
  );
});

const tree = (() => {
  const nodes: { id: string; x: number; y: number; label?: string }[] = [];
  const edges: { a: string; b: string }[] = [];
  const add = (id: string, depth: number, idx: number) => {
    const n = 2 ** depth;
    nodes.push({ id, x: 160 + ((idx + 0.5) * 1600) / n, y: 150 + depth * 150 });
    if (depth < 4) {
      add(id + "L", depth + 1, idx * 2); add(id + "R", depth + 1, idx * 2 + 1);
      edges.push({ a: id, b: id + "L" }, { a: id, b: id + "R" });
    }
  };
  add("r", 0, 0);
  const leaf = nodes.find((n) => n.id === "rLRRL")!;
  leaf.label = "quick";
  return { nodes, edges };
})();
const S08 = graph(tree.nodes.map((n) => ({ ...n, at: 0 })), tree.edges.map((e) => ({ ...e, at: 5 })), {
  path: { ids: ["r", "rL", "rLR", "rLRR", "rLRRL"], at: "chain of left-or-right decisions", step: 20 },
  notes: [{ text: "about 17 decisions, not 100,000.", at: "about seventeen", color: "secondary", size: size.heading - 8 }],
});

const S09 = custom((f, at) => {
  const t = progress(f, at("glues them into single tokens"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: lerp(80, 0, t), fontFamily: font.sans, fontSize: 96, fontWeight: 700 }}>
      <span style={{ color: C.text, opacity: fade(f, 0, 15) }}>New</span>
      <span style={{ color: C.primary, opacity: t }}>_</span>
      <span style={{ color: C.text, opacity: fade(f, 8, 15) }}>York</span>
    </div>
  );
});

const S10 = layer(
  labels([{ text: "negative sampling", at: 0 }, { text: "noise-contrastive estimation", at: "noise-contrastive estimation", color: C.tertiary }], { big: true, top: 300 }),
  statement([{ text: "", at: 0 }, { text: "Contrast real against noise.", at: "contrast real against noise", color: "primary" }]),
);

const S11 = statement([{ text: "Not a true probability model.", at: 0, color: "negative" }, { text: "Great vectors, not next-word probabilities", at: "excellent vectors", color: "primary", size: size.label + 8 }]);

export const ep07: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s04",
  recapLabels: ["Yes-or-no instead of 100,000", "Negatives: frequency to the ¾", "Skip frequent words, glue phrases"],
  citations: {
    s03: "Mikolov et al., 2013b", s04: ["Goldberg & Levy, 2014", "Zhang et al., d2l 15.2"], s05: "Mikolov et al., 2013b",
    s06: "Mikolov et al., 2013b", s07: "Mikolov et al., 2013b", s08: "Morin & Bengio, 2005", s09: "Mikolov et al., 2013b", s10: "Gutmann & Hyvärinen, 2010",
  },
  thumbnailWords: "Yes or No?",
};
