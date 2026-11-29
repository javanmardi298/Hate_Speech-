// Episode 6 · word2vec, Part 1: Skip-gram and CBOW
// Choice: s04 and s05 draw the context words as chips flowing into (CBOW) or out of (skip-gram) the centre word.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, labels, layer, lerp, map, network, progress } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const a = progress(f, at("one point six billion"), 45), b = progress(f, at("in less than a day"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 70, fontFamily: font.sans }}>
      <div style={{ fontSize: 84, color: C.primary, fontWeight: 700, opacity: fade(f, at("one point six billion"), 10) }}>{(1.6 * a).toFixed(1)} billion words of text</div>
      <div style={{ fontSize: 70, color: C.secondary, fontWeight: 600, opacity: fade(f, at("in less than a day"), 10) }}>less than {Math.max(1, Math.round(24 * (1 - b) + 1 * b))} {b > 0.98 ? "day" : "hours"} of training</div>
      <div style={{ fontSize: size.label + 6, color: C.text, opacity: fade(f, at("It was a smaller one"), 15) }}>a smaller network, not a bigger one</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const dissolve = progress(f, at("Drop the hidden layer"), 30);
  const Full = network([
    { label: "lookup table", nodes: 3, at: 0, color: C.secondary },
    { label: "hidden layer", nodes: 5, at: 0 },
    { label: "output scores", nodes: 7, at: 0, color: C.tertiary },
  ], { edgesAt: [0, 0] });
  const Lean = network([
    { label: "lookup table", nodes: 3, at: 0, color: C.secondary },
    { label: "average", nodes: 1, at: 0 },
    { label: "output scores", nodes: 7, at: 0, color: C.tertiary },
  ], { edgesAt: [0, 0] });
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - dissolve }}><Full /></div>
      <div style={{ position: "absolute", inset: 0, opacity: dissolve }}><Lean /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("a table of word vectors"), 15) }}>table of vectors + a simple task</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.secondary, opacity: fade(f, at("mirror images"), 15) }}>two tasks, mirror images</div>
    </>
  );
});

const WORDS = ["the", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"];
const flow = (mode: "cbow" | "sg") => custom((f, at) => {
  const go = progress(f, at(mode === "cbow" ? "predict it from the words around it" : "predict each word around it"), 40);
  const tokenW = 180, x0 = (size.width - tokenW * WORDS.length) / 2, y = 250;
  const ctx = [1, 2, 4, 5];
  const cx = x0 + 3 * tokenW + tokenW / 2, cy = 640;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {WORDS.map((w, i) => (
        <div key={i} style={{ position: "absolute", left: x0 + i * tokenW, width: tokenW, top: y, textAlign: "center", fontSize: size.label + 4,
          color: i === 3 ? C.secondary : ctx.includes(i) ? C.text : C.muted, opacity: i === 3 && mode === "cbow" ? 1 - 0.8 * progress(f, 10, 20) : 1 }}>{i === 3 && mode === "cbow" && f > 20 ? "___" : w}</div>
      ))}
      <div style={{ position: "absolute", left: x0 + 1 * tokenW - 8, top: y - 20, width: 5 * tokenW + 16, height: 100, borderRadius: 24, border: `4px solid ${C.primary}`, opacity: fade(f, 0, 15) }} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {ctx.map((i) => {
          const sx = x0 + i * tokenW + tokenW / 2, sy = y + 80;
          const [ax, ay, bx, by] = mode === "cbow" ? [sx, sy, cx, cy - 50] : [cx, cy - 50, sx, sy];
          return <line key={i} x1={ax} y1={ay} x2={lerp(ax, bx, go)} y2={lerp(ay, by, go)} stroke={mode === "cbow" ? C.primary : C.secondary} strokeWidth={4} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: cx - 190, top: cy - 50, width: 380, textAlign: "center", padding: "18px 0", borderRadius: 18, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: size.label + 6, color: C.text, opacity: fade(f, 0, 15) }}>
        {mode === "cbow" ? (go > 0.95 ? "average → fox ✓" : "average") : "fox"}
      </div>
      {mode === "sg" && ["(fox, quick)", "(fox, brown)", "(fox, jumps)", "(fox, over)"].map((p, k) => (
        <div key={p} style={{ position: "absolute", left: 1460, top: 520 + k * 70, fontFamily: font.mono, fontSize: size.minText, color: C.text, opacity: fade(f, at(k === 0 ? '"Fox" and "quick"' : k === 1 ? '"Fox" and "brown"' : "And so on") + (k > 1 ? (k - 2) * 10 : 0), 12) }}>{p}</div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 4, fontWeight: 600, color: C.primary, opacity: fade(f, at(mode === "cbow" ? "CBOW is fast" : "Skip-gram is slower"), 15) }}>
        {mode === "cbow" ? "CBOW: fast, good for frequent words" : "Skip-gram: better for rare words"}
      </div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const lit = at("we take the dot product");
  const rowsV = ["fox", "quick", "wolf", "forest"];
  const table = (title: string, c: string, x: number, hot: string, when: number) => (
    <div style={{ position: "absolute", left: x, top: 220, width: 460, fontFamily: font.sans, opacity: fade(f, title.includes("center") ? 0 : at("One for when it's a context word"), 15) }}>
      <div style={{ fontSize: size.label, color: c, fontWeight: 700, marginBottom: 20 }}>{title}</div>
      {rowsV.map((r) => (
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14 }}>
          <div style={{ width: 120, fontSize: size.minText, color: C.text, textAlign: "right" }}>{r}</div>
          <div style={{ flex: 1, height: 46, borderRadius: 8, background: c, opacity: r === hot && f >= when ? 1 : 0.25, boxShadow: r === hot && f >= when ? `0 0 20px ${c}` : undefined }} />
        </div>
      ))}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {table("center vectors v", C.primary, 260, "fox", lit)}
      {table("context vectors u", C.secondary, 1200, "quick", lit)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", fontSize: 70, color: C.text, opacity: fade(f, lit, 15) }}>
        <Tex tex={`\\color{${C.secondary}}{u_{\\text{quick}}} \\cdot \\color{${C.primary}}{v_{\\text{fox}}} = \\text{score}`} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 850, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.muted, opacity: fade(f, at("Then a softmax"), 15) }}>softmax over every word → probabilities</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const den = at("Every word in the vocabulary sits in the denominator");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", alignItems: "center", gap: 24, fontSize: 84, color: C.text }}>
        <span style={{ opacity: fade(f, 0, 15) }}><Tex tex="P(o \mid c) =" /></span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <span style={{ opacity: fade(f, at("its score sits on top"), 15) }}><Tex tex={`\\exp(\\color{${C.secondary}}{u_o} \\cdot \\color{${C.primary}}{v_c})`} /></span>
          <div style={{ width: 600 * progress(f, den - 10, 15), height: 5, background: C.text, margin: "10px 0" }} />
          <span style={{ opacity: fade(f, den, 15) }}><Tex tex={`\\sum_w \\exp(\\color{${C.secondary}}{u_w} \\cdot \\color{${C.primary}}{v_c})`} /></span>
        </div>
        <div style={{ fontSize: size.label, color: C.negative, border: `3px solid ${C.negative}`, borderRadius: 14, padding: "8px 18px", opacity: fade(f, den + 20, 15) }}>× V words</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("Training pushes"), 15) }}>real neighbour up, everyone else down</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, at('"fox" and "wolf"'), 15) }}>fox, wolf → forest, hunt, den</div>
    </div>
  );
});

const S08 = map([
  { label: "fox", x: -0.2, y: 0.1 }, { label: "wolf", x: 0.15, y: -0.05 },
  { label: "forest", x: -0.7, y: 0.75, color: C.secondary }, { label: "hunt", x: 0.75, y: 0.7, color: C.secondary }, { label: "den", x: 0.05, y: -0.45, color: C.secondary },
], { at: 0, box: { left: 240, top: 80, width: 1440, height: 700 }, highlights: [{ labels: ["fox", "wolf"], at: 15 }], links: [{ pair: ["forest", "fox"], at: 10 }, { pair: ["hunt", "wolf"], at: 10 }, { pair: ["den", "fox"], at: 10 }, { pair: ["den", "wolf"], at: 10 }],
  notes: [{ text: "The distributional hypothesis, optimized", at: "written as an optimization", color: "primary" }] });

const S09 = labels([
  { text: "window ≈ 5", at: "The window size first" }, { text: "dimensions 100–300", at: "the number of dimensions", color: C.secondary }, { text: "minimum count ≈ 5", at: "dropped entirely", color: C.tertiary },
], { big: true, top: 300, notes: [{ text: "Small window: same role (wolf ~ fox)", at: "Small windows" }, { text: "Large window: topic (wolf ~ forest)", at: "Larger windows", color: "secondary" }] });

const S10 = layer(
  custom((f, at) => <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", fontSize: 80, color: C.text, opacity: fade(f, 0, 15) }}><Tex tex={`\\sum_{w=1}^{V} \\exp(u_w \\cdot v_c)`} /></div>),
  custom((f, at) => <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: font.mono, fontSize: 52, color: C.secondary, opacity: fade(f, at("for every single training pair"), 15) }}>100,000 terms for every training pair</div>),
  custom((f, at) => <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: font.sans, fontSize: size.heading, fontWeight: 600, color: C.negative, opacity: fade(f, at("far too slow"), 15) }}>This part is too slow.</div>),
  custom((f, at) => <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("negative sampling"), 15) }}>cheaper: negative sampling</div>),
);

export const ep06: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: flow("cbow"), s05: flow("sg"), s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s08",
  recapLabels: ["A lookup table plus a task", "CBOW: context → middle word", "Skip-gram: middle → context"],
  citations: {
    s01: "Mikolov et al., 2013a",
    s04: ["Mikolov et al., 2013a", "Zhang et al., d2l 15.1"],
    s05: "Mikolov et al., 2013a",
    s06: ["Mikolov et al., 2013b", "Rong, 2014"],
    s07: ["Jurafsky & Martin, SLP3, Ch. 5", "Rong, 2014"],
    s09: "Levy & Goldberg, 2014",
  },
  thumbnailWords: "word2vec, Explained",
};
