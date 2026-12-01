// LM 19 · Reasoning Models and Test-Time Compute
// s10/s11 side pictures follow the real outputs (vote simulation; Qwen3 thinking off/on token counts).
// Charts in s03, s06–s08 are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { OutputChip } from "../../motifs";
import { TokenTape } from "../../motifs/lm";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 46, color: C.text, opacity: fade(f, 6, 12) }}>3 pens cost $2. How much do 12 pens cost?</div>
    <div style={{ position: "absolute", left: 220, top: 330, width: 560, padding: 26, borderRadius: 16, border: `3px solid ${C.negative}`, background: C.panel, opacity: fade(f, at("blurt out"), 12) }}>
      <div style={{ fontSize: 30, color: C.muted }}>model A · 3 tokens</div><div style={{ fontSize: 52, color: C.text }}>$6 ✗</div>
    </div>
    <div style={{ position: "absolute", left: 960, top: 330, width: 760, padding: 26, borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, opacity: fade(f, at("write out the steps"), 12) }}>
      <div style={{ fontSize: 30, color: C.muted }}>model B · 40 tokens</div>
      <div style={{ fontFamily: font.mono, fontSize: 34, color: C.text, marginTop: 8 }}>12 pens = 4 groups of 3</div>
      <div style={{ fontFamily: font.mono, fontSize: 34, color: C.text }}>4 × $2 = $8</div>
      <div style={{ fontSize: 52, color: C.text, marginTop: 8 }}>$8 ✓</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("thinks, sometimes"), 12) }}>think first, then answer</div>
  </div>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 760, padding: 24, borderRadius: 14, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, at("step-by-step reasoning"), 12) }}>
      <div>Q: … A: first … then … so 11.</div><div style={{ marginTop: 10 }}>Q: … A: first … then … so 9.</div><div style={{ marginTop: 10, color: C.primary }}>Q: … A: first …</div>
    </div>
    <div style={{ position: "absolute", left: 160, top: 520, fontFamily: font.mono, fontSize: 34, color: C.secondary, opacity: fade(f, at("Let's think step by step"), 12) }}>“Let's think step by step.”</div>
    {[0, 1, 2].map((s) => (
      <React.Fragment key={s}>
        <div style={{ position: "absolute", left: 1080 + s * 240, top: 820 - (100 + s * 40), width: 80, height: lerp(0, 100 + s * 40, progress(f, at("far more math") + s * 6, 18)), background: C.muted, borderRadius: "8px 8px 0 0" }} />
        <div style={{ position: "absolute", left: 1170 + s * 240, top: 820 - (110 + s * 140), width: 80, height: lerp(0, 110 + s * 140, progress(f, at("far more math") + s * 6, 18)), background: C.primary, borderRadius: "8px 8px 0 0" }} />
        <div style={{ position: "absolute", left: 1070 + s * 240, top: 840, width: 200, textAlign: "center", fontSize: 28, color: C.text, opacity: fade(f, at("far more math"), 12) }}>{["small", "medium", "100B+"][s]}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 1080, top: 900, fontSize: 28, color: C.muted, opacity: fade(f, at("far more math"), 12) }}>grey: standard · teal: chain of thought (schematic)</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, fontSize: 34, color: C.muted, opacity: fade(f, at("fixed amount of computation"), 12) }}>direct answer: one forward pass</div>
    <TokenTape tokens={["Q", "→", "8"]} top={280} left={160} width={500} tile={60} at={at("fixed amount of computation")} />
    <div style={{ position: "absolute", left: 160, top: 470, fontSize: 34, color: C.primary, opacity: fade(f, at("Every reasoning token"), 12) }}>chain of thought: one more pass per token, written to the tape</div>
    <TokenTape tokens={["Q", "12", "=", "4", "×", "3", ";", "4", "×", "2", "=", "8", "→", "8"]} top={530} left={160} width={1600} tile={60} stagger={8} at={at("Every reasoning token")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 38, color: C.secondary, opacity: fade(f, at("William Merrill"), 12) }}>more steps → more problems solvable (theory)</div>
  </div>
));

const S05 = custom((f, at) => {
  const ans = ["$8", "$6", "$8", "$10", "$8"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("samples several chains"), 12) }}>
        {ans.map((_, i) => <path key={i} d={`M 300 520 C 600 520, 600 ${240 + i * 120}, 900 ${240 + i * 120}`} fill="none" stroke={C.muted} strokeWidth={3} />)}
      </svg>
      <div style={{ position: "absolute", left: 160, top: 490, fontSize: 34, color: C.text, opacity: fade(f, at("samples several chains"), 12) }}>question</div>
      {ans.map((a, i) => <div key={i} style={{ position: "absolute", left: 920, top: 215 + i * 120, padding: "10px 22px", borderRadius: 12, border: `3px solid ${a === "$8" ? C.primary : C.negative}`, fontSize: 36, color: C.text, opacity: fade(f, at("samples several chains") + 10 + i * 5, 10) }}>{a}</div>)}
      <div style={{ position: "absolute", left: 1200, top: 460, padding: "20px 30px", borderRadius: 16, border: `3px solid ${C.secondary}`, fontSize: 44, color: C.text, opacity: fade(f, at("majority vote"), 12) }}>🗳 $8</div>
      <div style={{ position: "absolute", left: 1200, top: 620, fontSize: 34, color: C.tertiary, opacity: fade(f, at("Hunter Lightman"), 12) }}>verifier: ✓ ✓ ✗ per step</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const X = (x: number) => 300 + x * 1300, Y = (y: number) => 820 - y * 500;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("studied the trade-off"), 12) }}>
        <line x1={300} y1={820} x2={1600} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={300} y1={820} x2={300} y2={300} stroke={C.muted} strokeWidth={3} />
        <line x1={X(0)} y1={Y(0.6)} x2={X(1)} y2={Y(0.6)} stroke={C.tertiary} strokeWidth={4} strokeDasharray="12 8" />
        <polyline points={Array.from({ length: 30 }, (_, i) => `${X(i / 29)},${Y(0.3 + 0.45 * (1 - Math.exp(-3 * i / 29)))}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 1260, top: Y(0.6) - 50, fontSize: 30, color: C.tertiary, opacity: fade(f, at("studied the trade-off"), 12) }}>14× larger model</div>
      <div style={{ position: "absolute", left: 1260, top: Y(0.74) - 50, fontSize: 30, color: C.primary, opacity: fade(f, at("studied the trade-off"), 12) }}>small model + search</div>
      <div style={{ position: "absolute", left: 1200, top: 840, fontSize: 30, color: C.muted }}>test-time compute → (schematic)</div>
      <div style={{ position: "absolute", left: 310, top: 260, fontSize: 30, color: C.muted }}>accuracy (medium problems)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 34, color: C.negative, opacity: fade(f, at("hardest"), 12) }}>hardest problems: still need a bigger model</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("large-scale reinforcement learning"), r1 = at("R1 paper");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, display: "flex", gap: 20, alignItems: "center", opacity: fade(f, a, 12) }}>
        {["write long reasoning", "check the answer → 1 or 0", "compare with group average", "update"].map((t, i) => <React.Fragment key={t}><div style={{ padding: "16px 22px", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary, C.text][i]}`, fontSize: 30, color: C.text }}>{t}</div>{i < 3 && <div style={{ fontSize: 34, color: C.muted }}>→</div>}</React.Fragment>)}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, r1, 12) }}>
        <line x1={300} y1={820} x2={1200} y2={820} stroke={C.muted} strokeWidth={3} />
        <polyline points={Array.from({ length: 30 }, (_, i) => `${300 + i * 31},${800 - 380 * (1 - Math.exp(-i / 10))}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
        <polyline points={Array.from({ length: 30 }, (_, i) => `${300 + i * 31},${800 - 300 * (i / 29)}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={4} strokeDasharray="10 8" />
      </svg>
      <div style={{ position: "absolute", left: 1220, top: 420, fontSize: 30, color: C.secondary, opacity: fade(f, r1, 12) }}>AIME accuracy</div>
      <div style={{ position: "absolute", left: 1220, top: 500, fontSize: 30, color: C.primary, opacity: fade(f, r1, 12) }}>chain length</div>
      <div style={{ position: "absolute", left: 300, top: 840, fontSize: 28, color: C.muted, opacity: fade(f, r1, 12) }}>RL training steps → (schematic)</div>
      <div style={{ position: "absolute", left: 1220, top: 700, fontFamily: font.mono, fontSize: 36, color: C.tertiary, opacity: fade(f, at("Wait"), 12) }}>… Wait,</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const X = (x: number) => 300 + x * 1300, Y = (y: number) => 820 - y * 500;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("pass at k"), 12) }}>
        <line x1={300} y1={820} x2={1600} y2={820} stroke={C.muted} strokeWidth={3} />
        <polyline points={Array.from({ length: 30 }, (_, i) => `${X(i / 29)},${Y(0.5 + 0.3 * (1 - Math.exp(-4 * i / 29)))}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
        <polyline points={Array.from({ length: 30 }, (_, i) => `${X(i / 29)},${Y(0.3 + 0.55 * (1 - Math.exp(-2.5 * i / 29)))}`).join(" ")} fill="none" stroke={C.muted} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 320, top: Y(0.52) - 50, fontSize: 30, color: C.secondary, opacity: fade(f, at("won clearly"), 12) }}>RL-trained</div>
      <div style={{ position: "absolute", left: 320, top: Y(0.3) + 10, fontSize: 30, color: C.muted, opacity: fade(f, at("won clearly"), 12) }}>base model</div>
      <div style={{ position: "absolute", left: 1150, top: 840, fontSize: 30, color: C.muted }}>k = 1 … 256 samples (schematic)</div>
    </div>
  );
});

const S09 = statement([{ text: "More thinking isn't always better.", at: 0 }, { text: "2 + 3 → ~20× more tokens", at: "about twenty times more", color: "secondary", size: size.label + 4 }]);

const SideVotes: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(\d+) samples: ([\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1400, top: 320, fontFamily: font.sans, opacity: fade(f, at("Far more"), 12) }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 30 }}>
          <div style={{ fontSize: 28, color: C.text }}>{m[1]} vote{m[1] === "1" ? "" : "s"} · {Math.round(Number(m[2]) * 100)}%</div>
          <div style={{ marginTop: 8, height: 36, width: lerp(0, 440 * Number(m[2]), progress(f, at("Far more") + i * 8, 18)), borderRadius: 8, background: C.primary }} />
        </div>
      ))}
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const SideThink: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(True|False) (\d+) tokens \| (.*)$/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1420, top: 360, fontFamily: font.sans }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 30, width: 620, opacity: fade(f, at("Typically tens") + i * 10, 12) }}>
          <div style={{ fontSize: 28, color: C.text }}>thinking {m[1] === "True" ? "on" : "off"} · {m[2]} tokens</div>
          <div style={{ marginTop: 8, height: 34, width: lerp(0, Math.min(440, 440 * Number(m[2]) / 1500) + 8, progress(f, at("Typically tens") + i * 10, 18)), borderRadius: 8, background: m[1] === "True" ? C.secondary : C.primary }} />
        </div>
      ))}
      <OutputChip text="Qwen3-0.6B · T 0.6, top-p 0.95, top-k 20" at={at("Typically tens") + 20} left={0} top={260}  />
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const S10 = notebookWith(SideVotes, { width: 1150 });
const S11 = notebookWith(SideThink, { width: 1150 });

export const lmEp19: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s05",
  recapLabels: ["Chains of thought add computation", "RL on verifiable rewards", "More thinking isn't always better"],
  citations: { s03: ["Wei et al., 2022", "Kojima et al., 2022"], s04: "Merrill & Sabharwal, 2024", s05: ["Wang et al., 2023", "Lightman et al., 2024"], s06: "Snell et al., 2025", s07: ["Zelikman et al., 2022", "Shao et al., 2024", "Guo et al., 2025", "Muennighoff et al., 2025"], s08: "Yue et al., 2025", s09: "Chen et al., 2025" },
  thumbnailWords: "Think, Then Answer",
};
