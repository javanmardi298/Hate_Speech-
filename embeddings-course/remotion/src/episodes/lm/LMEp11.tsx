// LM 11 · In-Context Learning
// s04/s05 bars and gauges are schematic; s09/s10 side cards show the real Qwen3-0.6B completions.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { OutputChip } from "../../motifs";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const Lines: React.FC<{ lines: string[]; f: number; at: number; left?: number; top?: number; fs?: number }> = ({ lines, f, at, left = 300, top = 260, fs = 46 }) => (
  <div style={{ position: "absolute", left, top, fontFamily: font.mono, fontSize: fs, color: C.text }}>
    {lines.map((l, i) => <div key={i} style={{ marginBottom: 18, opacity: fade(f, at + i * 12, 10) }}>{l}</div>)}
  </div>
);

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Lines lines={["sea otter → loutre de mer", "cheese → fromage", "peppermint →"]} f={f} at={6} />
    <div style={{ position: "absolute", left: 760, top: 388, fontFamily: font.mono, fontSize: 46, color: C.primary, opacity: fade(f, at("continues with the French"), 12) }}>menthe poivrée</div>
    <div style={{ position: "absolute", left: 1350, top: 560, width: 380, padding: "24px 0", textAlign: "center", borderRadius: 18, border: `3px solid ${C.muted}`, background: C.panel, fontSize: 36, color: C.text, opacity: fade(f, at("weights didn't change"), 12) }}>🔒 no weight updates</div>
  </div>
));

const S03 = custom((f, at) => {
  const cards = [["zero-shot", "instruction only"], ["one-shot", "one example"], ["few-shot", "several examples"]];
  const curve = (k: number) => Array.from({ length: 20 }, (_, i) => `${1000 + i * 40},${800 - (0.15 + k * 0.12) * 500 * (i / 19) ** (1.5 - k * 0.3) - 60}`).join(" ");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {cards.map(([t, s], i) => (
        <div key={t} style={{ position: "absolute", left: 160, top: 230 + i * 170, width: 600, padding: "18px 26px", borderRadius: 14, border: `3px solid ${[C.muted, C.tertiary, C.primary][i]}`, background: C.panel, opacity: fade(f, at(["Zero-shot", "One-shot", "Few-shot"][i]), 12) }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: C.text }}>{t}</div><div style={{ fontSize: 32, color: C.muted }}>{s}</div>
        </div>
      ))}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("grew with model size"), 12) }}>
        <line x1={1000} y1={800} x2={1800} y2={800} stroke={C.muted} strokeWidth={3} /><line x1={1000} y1={800} x2={1000} y2={300} stroke={C.muted} strokeWidth={3} />
        {[0, 1, 2].map((k) => <polyline key={k} points={curve(k)} fill="none" stroke={[C.muted, C.tertiary, C.primary][k]} strokeWidth={5} />)}
      </svg>
      <div style={{ position: "absolute", left: 1500, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("grew with model size"), 12) }}>model size → (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 800, fontSize: 38, color: C.secondary, opacity: fade(f, at("weights are frozen"), 12) }}>frozen weights: learning lives in activations</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const a = at("random ones"), b = at("flipped the labels consistently");
  const bar = (x: number, h: number, c: string, t: number, l: string) => (
    <React.Fragment key={l}>
      <div style={{ position: "absolute", left: x, top: 780 - h, width: 160, height: lerp(0, h, progress(f, t, 18)), borderRadius: "10px 10px 0 0", background: c }} />
      <div style={{ position: "absolute", left: x - 30, width: 220, textAlign: "center", top: 800, fontSize: 30, color: C.text, opacity: fade(f, t, 10) }}>{l}</div>
    </React.Fragment>
  );
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {bar(220, 380, C.primary, at("Sewon Min"), "correct labels")}
      {bar(440, 350, C.secondary, a, "random labels")}
      <div style={{ position: "absolute", left: 200, top: 880, fontSize: 32, color: C.muted, opacity: fade(f, a + 20, 12) }}>format and label space matter most</div>
      {bar(1100, 380, C.muted, b, "small: flipped")}
      {bar(1360, 120, C.tertiary, b + 20, "large: flipped")}
      <div style={{ position: "absolute", left: 1060, top: 880, fontSize: 32, color: C.muted, opacity: fade(f, b + 30, 12) }}>accuracy vs true labels (schematic)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const a = at("changing the order");
  const k = Math.floor(Math.max(0, f - a) / 25) % 4;
  const orders = [["+", "−", "+", "−"], ["−", "−", "+", "+"], ["+", "+", "−", "−"], ["−", "+", "−", "+"]];
  const acc = [0.88, 0.52, 0.75, 0.6];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 240, display: "flex", gap: 16, opacity: fade(f, at("most recent label"), 12) }}>
        {orders[f > a ? k : 0].map((s, i) => <div key={i} style={{ width: 140, height: 140, borderRadius: 16, border: `3px solid ${s === "+" ? C.primary : C.negative}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, color: C.text }}>{s}</div>)}
      </div>
      <div style={{ position: "absolute", left: 200, top: 420, fontSize: 34, color: C.muted, opacity: fade(f, at("most recent label"), 12) }}>biases: frequent label · recent label · common tokens</div>
      <div style={{ position: "absolute", left: 1150, top: 260, width: 600, height: 60, borderRadius: 30, background: C.panel, border: `2px solid ${C.panelBorder}`, opacity: fade(f, a, 12) }}>
        <div style={{ width: `${100 * lerp(acc[(k + 3) % 4], acc[k], progress(f, a + Math.floor(Math.max(0, f - a) / 25) * 25, 12))}%`, height: "100%", borderRadius: 30, background: C.secondary }} />
      </div>
      <div style={{ position: "absolute", left: 1150, top: 340, fontSize: 32, color: C.text, opacity: fade(f, a, 12) }}>accuracy swings with order (schematic)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("calibrating"), 12) }}>fix: calibrate the outputs</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const toks = ["…", "Harry", "Potter", "went", "…", "Harry"];
  const a = at("induction heads"), c = at("predict \"Potter\"");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 30 }}>
        {toks.map((t, i) => <div key={i} style={{ padding: "16px 22px", borderRadius: 12, border: `3px solid ${i === 2 || i === 5 ? C.secondary : C.panelBorder}`, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, a + i * 4, 10) }}>{t}</div>)}
        <div style={{ padding: "16px 22px", borderRadius: 12, border: `3px dashed ${C.primary}`, fontFamily: font.mono, fontSize: 40, color: C.primary, opacity: fade(f, c, 12) }}>Potter</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a + 30, 12) }}>
        <path d="M 1390 410 C 1200 250, 760 250, 700 410" fill="none" stroke={C.secondary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, a + 30, 12) }}>find the earlier “Harry”, copy what followed</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("form suddenly"), 12) }}>
        <polyline points={Array.from({ length: 30 }, (_, i) => `${600 + i * 25},${720 + (i < 12 ? -i * 2 : i < 15 ? -24 + (i - 11) * 8 : 0 - (i - 15) * 1.5) + 100}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 600, top: 880, fontSize: 30, color: C.muted, opacity: fade(f, at("form suddenly"), 12) }}>training loss: a bump where the heads form (schematic)</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("hidden concepts"), b = at("random linear functions");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, fontSize: 38, color: C.primary, opacity: fade(f, a, 12) }}>implicit Bayesian inference</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a + 10, 12) }}>
        {[0, 1, 2].map((k) => {
          const s = 1.4 - k * 0.45;
          return <path key={k} d={Array.from({ length: 40 }, (_, i) => { const x = -3 + (i / 39) * 6; return `${i ? "L" : "M"}${200 + i * 14},${700 - 260 * Math.exp(-((x - 0.8) ** 2) / (2 * s * s)) * (1 / s) * 0.5}`; }).join(" ")} fill="none" stroke={C.primary} strokeWidth={4} opacity={fade(f, a + 20 + k * 15, 12)} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 200, top: 740, fontSize: 30, color: C.muted, opacity: fade(f, a + 30, 12) }}>more examples → sharper guess of the concept</div>
      <div style={{ position: "absolute", left: 1000, top: 200, fontSize: 38, color: C.secondary, opacity: fade(f, b, 12) }}>toy tasks: (x, y) pairs</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, b + 10, 12) }}>
        <line x1={1050} y1={700} x2={1750} y2={330} stroke={C.secondary} strokeWidth={4} />
        {[0.1, 0.3, 0.45, 0.6, 0.8].map((t, i) => <circle key={i} cx={1050 + t * 700} cy={700 - t * 370 + (i % 2 ? 18 : -14)} r={10} fill={C.text} />)}
      </svg>
      <div style={{ position: "absolute", left: 1050, top: 740, fontSize: 30, color: C.muted, opacity: fade(f, at("gradient descent in its forward pass"), 12) }}>≈ least squares · gradient-descent steps</div>
    </div>
  );
});

const S08 = statement([{ text: "Examples don't update the weights.", at: 0 }, { text: "test on many inputs, vary the order", at: "Test prompts", color: "primary", size: size.label + 4 }]);

const Completions: React.FC<{ labels: [string, string]; cue: string }> = ({ labels, cue }) => {
  const out = usePanelOutput();
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1250, top: 240, fontFamily: font.sans }}>
      {out.slice(0, 2).map((o, i) => (
        <div key={i} style={{ marginBottom: 30, width: 600, padding: 22, borderRadius: 14, border: `3px solid ${i ? C.primary : C.muted}`, background: C.panel, opacity: fade(f, at(cue) + i * 10, 12) }}>
          <div style={{ fontSize: 30, color: C.muted }}>{labels[i]}</div>
          <div style={{ fontFamily: font.mono, fontSize: 36, color: C.text, whiteSpace: "pre" }}>{o.replace(/^(gold|flipped)\s+/, "").replace(/\\n/g, "↵")}</div>
        </div>
      ))}
      <OutputChip text="Qwen3-0.6B · greedy" at={at(cue) + 20} left={0} top={360} />
    </div>
  ));
  return out.length ? <Inner /> : null;
};
const S09 = notebookWith(() => <Completions labels={["zero-shot", "three examples"]} cue="It should" />, { width: 1150 });
const S10 = notebookWith(() => <Completions labels={["gold labels", "flipped labels"]} cue="A small model usually" />, { width: 1150 });

export const lmEp11: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s06",
  recapLabels: ["Learning from the prompt, frozen weights", "Format, priors, order sensitivity", "Three accounts, none complete"],
  citations: { s01: "inspired by Brown et al., 2020", s03: "Brown et al., 2020", s04: ["Min et al., 2022", "Wei et al., 2023"], s05: ["Zhao et al., 2021", "Lu et al., 2022"], s06: "Olsson et al., 2022", s07: ["Xie et al., 2022", "Garg et al., 2022", "von Oswald et al., 2023"], s10: "Wei et al., 2023" },
  thumbnailWords: "Learning in Context",
};
