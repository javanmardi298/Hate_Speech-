// Episode 5 · Neural Language Models: Embeddings as Learned Parameters
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, bars, compare, custom, fade, layer, lerp, loop, network, progress, resolve, statement } from "../templates";
import { useCues } from "../lib/episode";
import { Loop, MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const typed = "I'll see you";
  const n = Math.round(typed.length * progress(f, 0, 40, (t) => t));
  return (
    <div style={{ position: "absolute", left: 660, top: 140, width: 600, height: 800, borderRadius: 60, border: `4px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 50, top: 260, right: 50, padding: "24px 30px", borderRadius: 26, background: "#1d2537", fontSize: 50, color: C.text }}>{typed.slice(0, n)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 470, display: "flex", justifyContent: "space-between" }}>
        {["tomorrow", "soon", "later"].map((w, i) => (
          <div key={w} style={{ padding: "16px 22px", borderRadius: 18, background: "#222b3f", color: i === 0 ? C.primary : C.text, fontSize: size.minText, opacity: fade(f, at(["tomorrow", "Soon", "Later"][i]), 12) }}>{w}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.minText, color: C.secondary, opacity: fade(f, at("play the same role"), 15) }}>tomorrow ≈ later</div>
    </div>
  );
});

const S03 = layer(
  custom((f) => <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: font.sans, fontSize: 64, color: C.text, opacity: fade(f, 0, 15) }}>the cat sat on the ___</div>),
  bars([{ label: "mat", value: 0.5, at: 10 }, { label: "sofa", value: 0.3, at: 18, color: C.secondary }, { label: "floor", value: 0.2, at: 26, color: C.tertiary }], {
    max: 0.6, notes: [{ text: "n-gram counts", at: "called n-grams", color: "muted" }, { text: "“dog … rug” never seen: no help", at: "never \"the dog sat on the rug\"", color: "negative" }],
  }),
);

const S04 = network([
  { label: "3 previous words", nodes: 3, at: 0, names: ["the", "cat", "sat"] },
  { label: "table C (one row per word)", nodes: 3, at: "gets a row in a table", color: C.secondary },
  { label: "joined", nodes: 6, at: "joins them together" },
  { label: "hidden layer", nodes: 5, at: "hidden layer" },
  { label: "a score for every word", nodes: 9, at: "a score to every word", color: C.tertiary },
], { flowAt: "To predict the next word", highlight: [{ layer: 1, node: 0, at: "is not fixed" }, { layer: 1, node: 1, at: "is not fixed" }, { layer: 1, node: 2, at: "is not fixed" }], notes: [{ text: "The table is learned too", at: "is not fixed", color: "secondary" }] });

const S05 = loop([{ step: "predict", at: "The model predicts" }, { step: "compare", at: "We compare" }, { step: "nudge", at: "Then we nudge" }, { step: "predict", at: "Repeat it millions" }], {
  notes: [{ text: "Similar contexts → similar vectors", at: "similar predictions", color: "primary" }],
});

const S06: React.FC = () => {
  const f = useCurrentFrame();
  const c = useCues();
  const end = resolve(c, "Not because anyone") + 60;
  const t = progress(f, 0, end);
  const pulse = 0.5 + 0.5 * Math.sin((f / 30) * Math.PI);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <MeaningMap at={-1000} grid points={[
        { label: "cat", x: lerp(-0.8, -0.15, t), y: lerp(0.6, 0.12, t), color: C.primary },
        { label: "dog", x: lerp(0.7, 0.1, t), y: lerp(-0.5, -0.05, t), color: C.primary },
        { label: "democracy", x: 0.85, y: 0.8, color: C.muted }, { label: "carburetor", x: -0.85, y: -0.8, color: C.muted },
      ]} highlight={t > 0.95 ? ["cat", "dog"] : []} box={{ left: 120, top: 120, width: 1100, height: 760 }} />
      <div style={{ scale: 0.55, transformOrigin: "1540px 300px", opacity: 0.85 }}><Loop step={(["predict", "compare", "nudge"] as const)[Math.floor(f / 30) % 3]} cx={1540} cy={300} r={200} /></div>
      <div style={{ position: "absolute", left: 1300, top: 640, width: 520, fontFamily: font.sans, fontSize: size.label + 4, color: C.secondary, fontWeight: 600, opacity: fade(f, resolve(c, "Embeddings are learned parameters"), 15) * (0.8 + 0.2 * pulse) }}>Embeddings are learned parameters</div>
    </div>
  );
};

const S07 = custom((f, at) => {
  const cells = 40 * 14;
  const wall = progress(f, at("computing a score for every word"), 50);
  const counter = Math.round(100000 * wall);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 160, display: "grid", gridTemplateColumns: "repeat(40, 1fr)", gap: 4, width: 1600 }}>
        {Array.from({ length: cells }, (_, i) => <div key={i} style={{ height: 30, borderRadius: 4, background: C.tertiary, opacity: i / cells < wall ? 0.15 + 0.6 * ((i * 37) % 11) / 11 : 0.04 }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", fontSize: 54, color: C.text, opacity: fade(f, at("applies a function called softmax"), 15) }}>softmax: positive, sums to 1</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontFamily: font.mono, fontSize: 56, color: C.negative, opacity: fade(f, at("computing a score for every word"), 15) }}>{counter.toLocaleString("en-US")} scores per step</div>
    </div>
  );
});

const S08 = compare(
  { title: "the cat sat on the mat", items: [{ text: "real text: high score ✓", at: "a real piece of text" }], color: C.primary },
  { title: "the cat sat on the democracy", items: [{ text: "one word swapped: low score ✗", at: "swapped for a random one", color: C.negative }], color: C.negative },
  { notes: [{ text: "Tagging · names · who did what", at: "tagging parts of speech", color: "muted" }, { text: "2010: reusable word vectors", at: "Joseph Turian", color: "primary" }] },
);

const S09 = statement([{ text: "The goal was language modeling.", at: 0, color: "text" }, { text: "Embeddings: a side effect", at: "side effect", color: "secondary", size: size.label + 8 }]);

export const ep05: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Every word gets a learned vector", "Similar words, similar vectors", "Softmax over all words is slow"],
  citations: {
    s03: "Jurafsky & Martin, SLP3, Ch. 6",
    s04: "Bengio et al., 2003",
    s05: "Goodfellow et al., 2016, Sec. 12.4",
    s07: "Bengio et al., 2003",
    s08: ["Collobert & Weston, 2008", "Collobert et al., 2011", "Turian et al., 2010"],
  },
  thumbnailWords: "Learned Word Vectors",
};
