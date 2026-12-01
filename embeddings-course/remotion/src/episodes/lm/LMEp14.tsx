// LM 14 · Decoding: Greedy, Beam, Sampling and Min-p
// s12's counts are the real GPT-2 result (top-k 40, top-p 1,972, min-p 12). Dice in s03/s06–s08 are
// illustrative distributions; s05/s09 charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { Dice, type DiceToken } from "../../motifs/lm";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const CONF: DiceToken[] = [{ text: " Paris", p: 0.82 }, { text: " the", p: 0.05 }, { text: " a", p: 0.04 }, { text: " located", p: 0.03 }, { text: " in", p: 0.02 }, { text: " banana", p: 0.01 }];
const UNC: DiceToken[] = [{ text: " was", p: 0.14 }, { text: " had", p: 0.12 }, { text: " flew", p: 0.11 }, { text: " roared", p: 0.1 }, { text: " slept", p: 0.09 }, { text: " ate", p: 0.08 }];

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.mono }}>
    {Array.from({ length: 6 }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 260, top: 200 + i * 100, fontSize: 44, color: i ? C.text : C.primary, opacity: fade(f, at("always choosing") + i * 14, 10) * (0.4 + 0.1 * i) }}>I don't know what to do.</div>
    ))}
    <div style={{ position: "absolute", left: 1150, top: 480, fontFamily: font.sans, fontSize: 40, color: C.negative, opacity: fade(f, at("falls into a loop"), 12) }}>↻ greedy loop</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 38, color: C.secondary, opacity: fade(f, at("how we turn"), 12) }}>the problem is the decoding, not the model</div>
  </div>
));

const S03 = custom((f, at) => {
  const b = at("Beam search is");
  const tree = [[0, 0], [1, -1], [1, 0], [1, 1], [2, -1.5], [2, -0.5], [2, 0.5]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Dice tokens={CONF.slice(0, 4)} left={120} top={260} width={680} at={at("take the most likely")} chosen={0} barH={50} />
      <div style={{ position: "absolute", left: 120, top: 600, fontSize: 34, color: C.secondary, opacity: fade(f, at("take the most likely"), 12) }}>greedy: take the tallest bar</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, b, 12) }}>
        {tree.slice(1).map(([d, y], i) => { const [pd, py] = d === 1 ? [0, 0] : [1, Math.round(y)]; return <line key={i} x1={1000 + pd * 280} y1={500 + py * 150} x2={1000 + d * 280} y2={500 + y * 150} stroke={C.primary} strokeWidth={4} opacity={fade(f, b + d * 15, 10)} />; })}
        {tree.map(([d, y], i) => <circle key={i} cx={1000 + d * 280} cy={500 + y * 150} r={20} fill={C.primary} opacity={fade(f, b + d * 15, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: 950, top: 820, fontSize: 34, color: C.text, opacity: fade(f, b + 30, 12) }}>keeps the B most probable sequences</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 900, top: 160, width: 30, height: lerp(0, 520, progress(f, at("exact search"), 40)), background: C.muted }} />
    <div style={{ position: "absolute", left: 780, top: 700, width: 270, height: 140, borderRadius: 14, border: `4px dashed ${C.secondary}`, opacity: fade(f, at("was empty"), 12), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, color: C.secondary }}>“”</div>
    <div style={{ position: "absolute", left: 1150, top: 720, fontSize: 52, fontWeight: 700, color: C.secondary, opacity: fade(f, at("over half the sentences"), 12) }}>&gt; 50% of sentences</div>
    <div style={{ position: "absolute", left: 1150, top: 800, fontSize: 32, color: C.muted, opacity: fade(f, at("over half the sentences"), 12) }}>most probable translation: empty</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 36, color: C.primary, opacity: fade(f, at("spreads information evenly"), 12) }}>beam's shortcuts favor evenly spread information</div>
  </div>
));

const S05 = custom((f, at) => {
  const h = Array.from({ length: 30 }, (_, i) => 0.5 + 0.35 * Math.sin(i * 1.7) * Math.cos(i * 0.6));
  const X = (i: number) => 260 + i * 45;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <polyline points={h.map((v, i) => `${X(i)},${700 - v * 400}`).join(" ")} fill="none" stroke={C.tertiary} strokeWidth={4} opacity={fade(f, at("compared human text"), 12)} />
        <polyline points={h.map((_, i) => `${X(i)},${700 - 0.9 * 400}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={4} opacity={fade(f, at("maximum probability"), 12)} />
      </svg>
      <div style={{ position: "absolute", left: 260, top: 720, fontSize: 32, color: C.tertiary, opacity: fade(f, at("compared human text"), 12) }}>human text: zigzags</div>
      <div style={{ position: "absolute", left: 260, top: 770, fontSize: 32, color: C.secondary, opacity: fade(f, at("maximum probability"), 12) }}>beam text: flat and high</div>
      <div style={{ position: "absolute", left: 1640, top: 220, fontSize: 30, color: C.muted, opacity: fade(f, at("compared human text"), 12) }}>token probability (schematic)</div>
      <div style={{ position: "absolute", left: 260, top: 860, fontSize: 36, color: C.negative, opacity: fade(f, at("repetition feeds itself"), 12) }}>each repeat makes the next repeat more likely</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const lo = at("below one sharpens"), hi = at("above one flattens");
  const T = f < lo ? 1 : f < hi ? lerp(1, 0.5, progress(f, lo, 20)) : lerp(0.5, 2.2, progress(f, hi, 25));
  const toks = [...UNC.slice(0, 4), { text: " ⟨junk⟩", p: 0.02 }, { text: " ⟨junk⟩", p: 0.015 }, { text: " ⟨junk⟩", p: 0.01 }];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Dice tokens={toks} temperature={T} left={440} top={180} width={900} at={at("sample instead")} barH={54} />
      <div style={{ position: "absolute", left: 1400, top: 300, fontFamily: font.mono, fontSize: 56, color: C.secondary, opacity: fade(f, lo - 10, 12) }}>T = {T.toFixed(1)}</div>
      <div style={{ position: "absolute", left: 1400, top: 700, fontSize: 34, color: C.negative, opacity: fade(f, at("long tail holds real mass"), 12) }}>junk tokens: tiny each, real in total</div>
    </div>
  );
});

const cutAt = (toks: DiceToken[], rule: "k" | "p" | "min") => {
  if (rule === "k") return 5;
  if (rule === "p") { let s = 0; for (let i = 0; i < toks.length; i++) { s += toks[i].p; if (s >= 0.9) return i + 1; } return toks.length; }
  return toks.filter((t) => t.p >= 0.1 * toks[0].p).length;
};
const TwoDice: React.FC<{ f: number; at: number; rule: "k" | "p" | "min"; label: string }> = ({ f, at, rule, label }) => {
  const conf = [...CONF, { text: " ⟨junk⟩", p: 0.01 }], unc = [...UNC, { text: " sang", p: 0.07 }, { text: " wept", p: 0.06 }];
  return (
    <>
      <Dice tokens={conf.slice(0, 7)} left={120} top={200} width={760} barH={44} at={at} cutoff={cutAt(conf, rule)} cutoffLabel={label} />
      <Dice tokens={unc.slice(0, 7)} left={1020} top={200} width={760} barH={44} at={at} cutoff={Math.min(7, cutAt(unc, rule))} cutoffLabel={label} />
    </>
  );
};
const S07 = custom((f, at) => {
  const p = at("nucleus or top-p");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <TwoDice f={f} at={at("keeps only the k")} rule={f >= p ? "p" : "k"} label={f >= p ? "top-p = 0.9" : "top-k = 5"} />
      <div style={{ position: "absolute", left: 120, top: 860, fontSize: 32, color: C.muted, opacity: fade(f, at("keeps only the k"), 12) }}>confident model</div>
      <div style={{ position: "absolute", left: 1020, top: 860, fontSize: 32, color: C.muted, opacity: fade(f, at("keeps only the k"), 12) }}>uncertain model</div>
    </div>
  );
});
const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <TwoDice f={f} at={at("min-p sampling")} rule="min" label="min-p: ≥ 0.1 × top" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 36, color: C.tertiary, opacity: fade(f, at("Typical sampling"), 12) * (1 - fade(f, at("min-p sampling"), 12)) }}>typical sampling: surprisal close to the entropy</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, at("high temperatures"), 12) }}>reported: coherent at high temperature</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["top-p", 0.62, C.primary], ["min-p", 0.66, C.secondary]].map(([l, v, c], i) => (
      <React.Fragment key={l as string}>
        <div style={{ position: "absolute", left: 700 + i * 300, top: 820 - 500 * (v as number), width: 160, height: lerp(0, 500 * (v as number), progress(f, at("re-analysis") + i * 6, 18)), borderRadius: "10px 10px 0 0", background: c as string }} />
        <div style={{ position: "absolute", left: 776 + i * 300, top: 820 - 500 * (v as number) - 70, width: 8, height: 140, background: C.text, opacity: fade(f, at("doesn't show"), 12) }} />
        <div style={{ position: "absolute", left: 680 + i * 300, top: 840, width: 200, textAlign: "center", fontSize: 34, color: C.text, opacity: fade(f, at("re-analysis"), 12) }}>{l}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at("doesn't show"), 12) }}>overlapping error bars (schematic): not a proven upgrade</div>
  </div>
));

const S10 = custom((f, at) => {
  const rows = [["one right answer (math, code, extraction)", "greedy or low temperature", "one right answer"], ["creative writing", "sampling with top-p or min-p", "creative or conversational"], ["structured output", "constrained decoding", "follow a format"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {rows.map(([a, b, cue], i) => (
        <div key={a} style={{ position: "absolute", left: 160, top: 200 + i * 150, width: 1600, display: "flex", alignItems: "center", gap: 30, padding: "22px 30px", borderRadius: 16, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
          <div style={{ flex: 1, fontSize: 36, color: C.text }}>{a}</div><div style={{ fontSize: 40, color: C.muted }}>→</div><div style={{ flex: 1, fontSize: 36, color: [C.primary, C.secondary, C.tertiary][i] }}>{b}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 700, fontFamily: font.mono, fontSize: 34, color: C.text, opacity: fade(f, at("mask out every token"), 12) }}>{'{"name": "' }<span style={{ color: C.tertiary }}>▮</span>{'", "age": … }'}</div>
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 32, color: C.muted, opacity: fade(f, at("even at temperature zero"), 12) }}>temperature 0 can still vary slightly on some servers</div>
    </div>
  );
});

const S11 = statement([{ text: "The most likely text isn't the best text.", at: 0 }, { text: "open-ended text needs truncated randomness", at: "good text needs", color: "primary", size: size.label + 4 }]);

const SideKept: React.FC = () => {
  const out = usePanelOutput();
  const m = (out[0] ?? "").match(/kept: (\d+) (\d+) (\d+)/);
  const Inner = custom((f, at) => {
    const a = at("Top-p, probably by far");
    return (
      <div style={{ position: "absolute", left: 1420, top: 260, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        {[["top-k", m![1], C.muted], ["top-p 0.9", m![2], C.primary], ["min-p 0.1", m![3], C.secondary]].map(([l, v, c], i) => (
          <div key={l} style={{ marginBottom: 30 }}>
            <div style={{ fontSize: 30, color: C.text }}>{l} · keeps {v}</div>
            <div style={{ marginTop: 8, height: 36, width: lerp(0, 30 + 420 * (Math.log10(Number(v)) / Math.log10(2000)), progress(f, a + i * 8, 18)), borderRadius: 8, background: c }} />
          </div>
        ))}
        <div style={{ fontSize: 28, color: C.muted }}>tokens kept (log scale) · GPT-2</div>
      </div>
    );
  });
  return m ? <Inner /> : null;
};
const S12 = notebookWith(SideKept, { width: 1150 });

export const lmEp14: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12 },
  keyScene: "s07",
  recapLabels: ["Maximizing: fine for short answers", "Sample with truncation", "Match decoding to the task"],
  citations: { s04: ["Stahlberg & Byrne, 2019", "Meister et al., 2020"], s05: "Holtzman et al., 2020", s06: "SLP3, Ch. 7", s07: ["Fan et al., 2018", "Holtzman et al., 2020"], s08: ["Meister et al., 2023", "Nguyen et al., 2025"], s09: "Schaeffer et al., 2026", s10: "Willard & Louf, 2023" },
  thumbnailWords: "Greedy or Sample?",
};
