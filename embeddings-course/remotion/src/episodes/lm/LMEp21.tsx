// LM 21 · Evaluating Language Models: Benchmarks and Contamination
// s12/s13 side pictures follow the real outputs (Qwen3-0.6B option log-probs; 13-gram overlap).
// Charts in s01, s04–s10 are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const Card: React.FC<{ x: number; t: string; v: string; c: string; o: number }> = ({ x, t, v, c, o }) => (
  <div style={{ position: "absolute", left: x, top: 300, width: 560, padding: 30, borderRadius: 18, border: `3px solid ${c}`, background: C.panel, opacity: o, fontFamily: font.sans }}>
    <div style={{ fontSize: 34, color: C.muted }}>{t}</div><div style={{ fontSize: 80, fontWeight: 700, color: c }}>{v}</div>
  </div>
);
const S01 = custom((f, at) => (
  <>
    <Card x={260} t="Famous math test" v="90%" c={C.primary} o={fade(f, 6, 12)} />
    <Card x={1100} t="Fresh questions, same style" v={`${Math.round(lerp(90, 82, progress(f, at("its score drops"), 30)))}%`} c={C.secondary} o={fade(f, at("fresh questions"), 12)} />
    <div style={{ position: "absolute", left: 900, top: 380, fontFamily: font.sans, fontSize: 100, color: C.muted, opacity: fade(f, at("really measuring"), 12) }}>?</div>
    <div style={{ position: "absolute", left: 1100, top: 560, fontFamily: font.sans, fontSize: 28, color: C.muted, opacity: fade(f, at("its score drops"), 12) }}>(illustrative numbers)</div>
  </>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["multiple choice", "compare each option's probability", "Multiple-choice tests"], ["generation", "match the final answer", "Generation tasks"], ["code", "run unit tests · pass@k", "code benchmarks"]].map(([t, s, cue], i) => (
      <div key={t} style={{ position: "absolute", left: 140 + i * 570, top: 300, width: 520, padding: 34, borderRadius: 18, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: C.text }}>{t}</div><div style={{ fontSize: 34, color: C.muted, marginTop: 14 }}>{s}</div>
      </div>
    ))}
  </div>
));

const S04 = custom((f, at) => {
  const lines: [string, number, number, string, string][] = [["MMLU", 0.0, 0.25, C.muted, "Benchmarks have a life cycle"], ["MMLU-Pro", 0.35, 0.12, C.primary, "MMLU-Pro adds"], ["GPQA", 0.5, 0.1, C.secondary, "GPQA, from"], ["Humanity's Last Exam", 0.72, 0.03, C.tertiary, "Humanity's Last Exam"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={260} y1={820} x2={1660} y2={820} stroke={C.muted} strokeWidth={3} />
        {lines.map(([, s, y0, c, cue], i) => <polyline key={i} points={Array.from({ length: 20 }, (_, k) => { const x = s + (k / 19) * (1 - s); return `${260 + x * 1400},${820 - 520 * Math.min(0.95, y0 + (0.95 - y0) * (1 - Math.exp(-((x - s) / (1 - s)) * 2.5)))}`; }).join(" ")} fill="none" stroke={c} strokeWidth={5} opacity={fade(f, at(cue), 12)} />)}
      </svg>
      {lines.map(([n, s, , c, cue]) => <div key={n} style={{ position: "absolute", left: 260 + s * 1400, top: 840, fontSize: 28, color: c, opacity: fade(f, at(cue), 12) }}>{n}</div>)}
      <div style={{ position: "absolute", left: 270, top: 260, fontSize: 30, color: C.muted }}>scores over time (schematic): saturation, then harder tests</div>
    </div>
  );
});

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["wrong answer key", "two correct options", "unclear question"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160, top: 240 + i * 120, padding: "16px 26px", borderRadius: 14, border: `3px solid ${C.negative}`, fontSize: 36, color: C.text, opacity: fade(f, at("contain errors") + i * 8, 10) }}>🚩 {t}</div>)}
    <div style={{ position: "absolute", left: 160, top: 640, fontSize: 56, fontWeight: 700, color: C.secondary, opacity: fade(f, at("six and a half percent"), 12) }}>≈ 6.5% of questions</div>
    {["A", "B", "C", "D", "E"].map((m, i) => { const order = [2, 0, 4, 1, 3]; const pos = lerp(i, order[i], progress(f, at("changed the model r"), 30)); return <div key={m} style={{ position: "absolute", left: 1200, top: 240 + pos * 100, width: 400, padding: "14px 22px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 34, color: C.text, opacity: fade(f, at("Re-scoring"), 12) }}>{i + 1}. model {m}</div>; })}
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, opacity: fade(f, at("HELM, from"), 12) }}>
      <div style={{ display: "flex", gap: 6, marginLeft: 100 }}>{["acc", "cal", "rob", "fair", "bias", "tox", "eff"].map((m) => <div key={m} style={{ width: 70, fontSize: 24, color: C.muted, textAlign: "center" }}>{m}</div>)}</div>
      {Array.from({ length: 6 }).map((_, r) => <div key={r} style={{ display: "flex", gap: 6, marginTop: 6, alignItems: "center" }}><div style={{ width: 94, fontSize: 24, color: C.text }}>model {r + 1}</div>{Array.from({ length: 7 }).map((__, c) => <div key={c} style={{ width: 70, height: 50, borderRadius: 6, background: `rgba(79,209,197,${0.2 + 0.7 * (((r * 7 + c * 3) % 10) / 10)})` }} />)}</div>)}
    </div>
    {["Answer A", "Answer B"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1000 + i * 380, top: 260, width: 340, height: 260, borderRadius: 16, border: `3px solid ${i && f > at("collects a vote") ? C.primary : C.panelBorder}`, background: C.panel, padding: 22, fontSize: 32, color: C.text, opacity: fade(f, at("Chatbot Arena"), 12) }}>{t} · anonymous</div>)}
    <div style={{ position: "absolute", left: 1000, top: 560, fontSize: 32, color: C.secondary, opacity: fade(f, at("Chatbot Arena") + 20, 12) }}>votes → rating table</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {Array.from({ length: 27 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 200 + (i % 9) * 90, top: 250 + Math.floor(i / 9) * 90, width: 70, height: 70, borderRadius: 10, background: i === 13 ? C.secondary : C.panel, border: `2px solid ${C.panelBorder}`, opacity: fade(f, at("twenty-seven") + i, 6) * (i === 13 ? 1 : 0.6) }} />)}
    <div style={{ position: "absolute", left: 200, top: 540, fontSize: 34, color: C.text, opacity: fade(f, at("twenty-seven"), 12) }}>27 private variants · only the best published</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("a fifth"), 12) }}>
      <circle cx={1450} cy={480} r={200} fill={C.panelBorder} />
      <path d={`M1450 480 L1450 280 A200 200 0 0 1 ${1450 + 200 * Math.sin(0.4 * Math.PI)} ${480 - 200 * Math.cos(0.4 * Math.PI)} Z`} fill={C.secondary} />
      <path d={`M1450 480 L${1450 + 200 * Math.sin(0.4 * Math.PI)} ${480 - 200 * Math.cos(0.4 * Math.PI)} A200 200 0 0 1 ${1450 + 200 * Math.sin(0.8 * Math.PI)} ${480 - 200 * Math.cos(0.8 * Math.PI)} Z`} fill={C.tertiary} />
    </svg>
    <div style={{ position: "absolute", left: 1250, top: 720, width: 400, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, at("a fifth"), 12) }}>two providers ≈ a fifth of the data each</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["test question", "web page", "training corpus", "model “aces” it"].map((t, i) => <React.Fragment key={t}><div style={{ position: "absolute", left: 140 + i * 450, top: 260, width: 360, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${i === 3 ? C.negative : C.panelBorder}`, fontSize: 34, color: C.text, opacity: fade(f, at("contamination") + i * 10, 10) }}>{t}</div>{i < 3 && <div style={{ position: "absolute", left: 510 + i * 450, top: 280, fontSize: 40, color: C.muted, opacity: fade(f, at("contamination") + i * 10, 10) }}>→</div>}</React.Fragment>)}
    {Array.from({ length: 4 }).map((_, i) => (
      <React.Fragment key={i}>
        <div style={{ position: "absolute", left: 300 + i * 340, top: 820 - 340, width: 90, height: lerp(0, 340, progress(f, at("Hugh Zhang") + i * 5, 18)), background: C.primary, borderRadius: "8px 8px 0 0" }} />
        <div style={{ position: "absolute", left: 400 + i * 340, top: 820 - (340 - [10, 25, 45, 60][i]), width: 90, height: lerp(0, 340 - [10, 25, 45, 60][i], progress(f, at("Hugh Zhang") + i * 5, 18)), background: C.secondary, borderRadius: "8px 8px 0 0" }} />
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 300, top: 840, fontSize: 30, color: C.muted, opacity: fade(f, at("Hugh Zhang"), 12) }}>teal: original test · amber: fresh look-alike (schematic)</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["published order", 1, C.secondary], ["shuffled", 0.7, C.muted], ["shuffled", 0.68, C.muted], ["shuffled", 0.71, C.muted]].map(([l, v, c], i) => (
      <React.Fragment key={i}>
        <div style={{ position: "absolute", left: 200 + i * 150, top: 760 - 400 * (v as number), width: 110, height: lerp(0, 400 * (v as number), progress(f, at("Yonatan Oren") + i * 5, 18)), background: c as string, borderRadius: "8px 8px 0 0" }} />
        <div style={{ position: "absolute", left: 180 + i * 150, top: 780, width: 150, textAlign: "center", fontSize: 24, color: C.text, opacity: fade(f, at("Yonatan Oren"), 12) }}>{l}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 200, top: 840, fontSize: 28, color: C.muted, opacity: fade(f, at("Yonatan Oren"), 12) }}>likelihood (schematic)</div>
    <div style={{ position: "absolute", left: 1050, top: 300, display: "flex", gap: 10, opacity: fade(f, at("Min-K"), 12) }}>
      {[-0.5, -2.1, -0.3, -4.2, -0.8, -3.6, -0.4, -1.1].map((v, i) => <div key={i} style={{ width: 70, height: 140, borderRadius: 8, border: `3px solid ${v < -3 ? C.secondary : C.panelBorder}`, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 8, fontFamily: font.mono, fontSize: 22, color: C.text }}>{v}</div>)}
    </div>
    <div style={{ position: "absolute", left: 1050, top: 480, fontSize: 32, color: C.secondary, opacity: fade(f, at("Min-K"), 12) }}>average the lowest 20% → one score</div>
  </div>
));

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["Answer:", 0.62], ["A:", 0.69]].map(([p, v], i) => (
      <div key={p as string} style={{ position: "absolute", left: 300 + i * 700, top: 300, width: 560, padding: 30, borderRadius: 16, border: `3px solid ${i ? C.secondary : C.primary}`, background: C.panel, opacity: fade(f, at("prompt format") + i * 10, 12) }}>
        <div style={{ fontFamily: font.mono, fontSize: 40, color: C.text }}>Q: … {p}</div>
        <div style={{ fontSize: 64, fontWeight: 700, color: i ? C.secondary : C.primary, marginTop: 14 }}>{Math.round((v as number) * 100)}%</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at("prompt format") + 20, 12) }}>same model, same question (illustrative)</div>
  </div>
));

const S11 = statement([{ text: "A score is a measurement, not a fact.", at: 0 }, { text: "which prompt? · which scoring? · contaminated?", at: "many hidden choices", color: "secondary", size: size.label + 4 }]);

const SideMC: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^'(.+?)'\s+total\s+(-?[\d.]+)\s+per token\s+(-?[\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1420, top: 300, fontFamily: font.sans, opacity: fade(f, at("The short one"), 12) }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 30, color: C.text }}>{m[1].trim()}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <div style={{ height: 26, width: lerp(0, 32 * Math.abs(Number(m[2])), progress(f, at("The short one") + i * 6, 15)), background: C.secondary, borderRadius: 6 }} />
            <div style={{ fontFamily: font.mono, fontSize: 24, color: C.muted }}>{m[2]} total</div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <div style={{ height: 26, width: lerp(0, 32 * Math.abs(Number(m[3])), progress(f, at("dividing by length") + i * 6, 15)), background: C.primary, borderRadius: 6 }} />
            <div style={{ fontFamily: font.mono, fontSize: 24, color: C.muted }}>{m[3]} per token</div>
          </div>
        </div>
      ))}
      <div style={{ fontSize: 26, color: C.muted }}>shorter bar = higher log-probability</div>
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const SideOverlap: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(\w+) (\d+)\/(\d+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1420, top: 360, fontFamily: font.sans, opacity: fade(f, at("All of them for the leaked"), 12) }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 34 }}>
          <div style={{ fontSize: 28, color: C.text }}>{m[1]} · {m[2]}/{m[3]} 13-grams seen</div>
          <div style={{ marginTop: 8, display: "flex", gap: 3 }}>{Array.from({ length: Number(m[3]) }).map((_, k) => <div key={k} style={{ width: Math.max(4, 440 / Number(m[3]) - 3), height: 34, borderRadius: 3, background: k < Number(m[2]) ? C.primary : C.panelBorder }} />)}</div>
        </div>
      ))}
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const S12 = notebookWith(SideMC, { width: 1150 });
const S13 = notebookWith(SideOverlap, { width: 1150 });

export const lmEp21: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13 },
  keyScene: "s08",
  recapLabels: ["Scoring, saturation, label errors", "Arenas and selective reporting", "Contamination and hidden choices"],
  citations: { s03: "Hendrycks et al., 2021", s04: ["Wang et al., 2024", "Rein et al., 2024", "Phan et al., 2026"], s05: "Gema et al., 2025", s06: ["Liang et al., 2023", "Chiang et al., 2024"], s07: "Singh et al., 2025", s08: ["Sainz et al., 2023", "Zhang et al., 2024"], s09: ["Oren et al., 2024", "Shi et al., 2024"], s10: "Biderman et al., 2024" },
  thumbnailWords: "Trust the Score?",
};
