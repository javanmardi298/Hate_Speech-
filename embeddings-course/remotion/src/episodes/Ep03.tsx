// Episode 3 · Know a Word by Its Company: Co-occurrence and PMI
// The co-occurrence grids are schematic (brightness only, no numbers): real text8 counts are too sparse
// for these exact words, and a diagram without numbers claims no data.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, grid, labels, layer, lerp, progress, tokens } from "../templates";
import { font, size } from "../style";

const sentences = ["She sliced the florp into the salad.", "Florp is rich in vitamin C.", "The market had fresh florp today."];
const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 46, fontFamily: font.sans, fontSize: 60 }}>
    {sentences.map((s, i) => {
      const a = at(["She sliced", "Florp is rich", "The market had"][i]);
      return (
        <div key={i} style={{ opacity: fade(f, a, 15), translate: `${(1 - progress(f, a, 20)) * 40}px 0px`, color: C.text }}>
          {s.split(/(florp|Florp)/).map((p, k) => (/florp/i.test(p) ? <span key={k} style={{ color: C.secondary, fontWeight: 700 }}>{p}</span> : p))}
        </div>
      );
    })}
    <div style={{ marginTop: 30, fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("Some kind of fruit"), 15) }}>fruit? vegetable?</div>
  </div>
));

const S03 = labels([
  { text: "Harris, 1954", at: "Zellig Harris" },
  { text: "Firth, 1957", at: "J. R. Firth" },
], { big: true, top: 300, notes: [{ text: "Distributional hypothesis", at: "This is the distributional hypothesis", color: "primary", size: size.heading - 4 }] });

const S04 = tokens(["the", "cat", "sat", "on", "the", "soft", "mat"], {
  window: { size: 5, start: -1, at: 0, moves: [{ at: "Every time a word appears", start: -1 }] },
  center: 1,
  notes: [{ text: "Count the words inside the window", at: "look at the words inside" }, { text: "One row per word, one column per context", at: "you get a table", color: "primary" }],
});

const rows = ["cat", "dog", "engine"];
const cols = ["pet", "fur", "vet", "fuel", "oil"];
const raw = [[9, 8, 7, 1, 0], [9, 7, 8, 0, 1], [0, 1, 0, 9, 8]];
const S05 = grid(rows, cols, raw, {
  at: 0, showValues: false,
  highlights: [{ cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], at: '"Pet", "fur", "vet"' }, { cells: [[2, 3], [2, 4]], at: 'The row for "engine"' }],
  notes: [{ text: "cos(cat, dog) is high", at: "Take the cosine", color: "primary" }, { text: "Term–document matrix: columns are documents", at: "term-document matrix", color: "muted" }],
});

const colsThe = ["pet", "fur", "vet", "fuel", "oil", "the"];
const S06 = grid(rows, colsThe, [[9, 8, 7, 1, 0, 10], [9, 7, 8, 0, 1, 10], [0, 1, 0, 9, 8, 10]], {
  at: 0, showValues: false, cell: 100,
  highlights: [{ cells: [[0, 5], [1, 5], [2, 5]], at: 10 }],
  notes: [{ text: "‘the’ is everywhere.", at: 20, color: "secondary", size: size.heading - 6 }, { text: "More often than chance?", at: "how much more often", color: "primary" }],
});

const S07 = custom((f, at) => {
  const ratio = at("Divide it by");
  const log = at("take the logarithm");
  const tilt = progress(f, at("more often than chance"), 30) * 1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={960} y1={250} x2={960} y2={520} stroke={C.muted} strokeWidth={6} />
        <g transform={`rotate(${-8 * tilt} 960 250)`}>
          <line x1={640} y1={250} x2={1280} y2={250} stroke={C.text} strokeWidth={6} />
          <rect x={540} y={265} width={200} height={20} rx={10} fill={C.primary} />
          <rect x={1180} y={265} width={200} height={20} rx={10} fill={C.secondary} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 430, top: 320, width: 420, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, 0, 15) }}>seen together</div>
      <div style={{ position: "absolute", left: 1070, top: 320, width: 420, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, 10, 15) }}>expected if unrelated</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", fontSize: 76, color: C.text, opacity: fade(f, ratio, 15) }}>
        <Tex tex={`${f >= log ? "\\log" : ""}\\dfrac{\\color{${C.primary}}{P(w, c)}}{\\color{${C.secondary}}{P(w)\\,P(c)}}`} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, display: "flex", justifyContent: "center", gap: 60, fontSize: size.label + 4 }}>
        {[["> 0 together more", C.primary, "more often than chance"], ["= 0 chance", C.muted, "zero"], ["< 0 avoid", C.negative, "Less often"]].map(([t, c, q]) => (
          <div key={t} style={{ color: c, opacity: fade(f, at(q), 15) }}>{t}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: size.label + 4, color: C.primary, fontWeight: 700, opacity: fade(f, at("positive PMI, or PPMI"), 15) }}>PPMI = max(0, PMI)</div>
    </div>
  );
});

const S08 = layer(
  custom((f, at) => {
    const t = progress(f, at("Re-weight the table"), 40);
    const v = [[9, 8, 7, 1, 0, 10], [9, 7, 8, 0, 1, 10], [0, 1, 0, 9, 8, 10]];
    const p = [[9, 9, 9, 0, 0, 0], [9, 8, 9, 0, 0, 0], [0, 0, 0, 9, 9, 0]];
    const vals = v.map((r, i) => r.map((x, j) => lerp(x, p[i][j], t)));
    const G = grid(rows, colsThe, vals, { at: -90, showValues: false, cell: 100 });
    return <G />;
  }),
  custom((f, at) => <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 8, fontWeight: 600, color: C.primary, opacity: fade(f, at("TF-IDF"), 15) }}>TF-IDF: reward the informative</div>),
);

const S09 = grid(["aardwolf"], ["termites"], [[1]], {
  at: 0, showValues: false, cell: 200, top: 300,
  highlights: [{ cells: [[0, 0]], at: "always next to" }],
  notes: [{ text: "PMI loves rare words.", at: 10, color: "secondary", size: size.heading - 6 }, { text: "Fix: context counts to the power ¾", at: "power of three quarters", color: "primary" }],
});

export const ep03: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s05",
  recapLabels: ["Meaning lives in context", "Counts give every word a vector", "PPMI beats raw counts"],
  citations: {
    s03: ["Harris, 1954", "Firth, 1957"],
    s05: ["Jurafsky & Martin, SLP3, Ch. 5", "Turney & Pantel, 2010"],
    s07: ["Church & Hanks, 1990", "SLP3, App. J"],
    s08: "Manning et al., 2008, Ch. 6 (tf-idf)",
    s09: "Levy, Goldberg & Dagan, 2015",
  },
  thumbnailWords: "Meaning From Counting",
};
