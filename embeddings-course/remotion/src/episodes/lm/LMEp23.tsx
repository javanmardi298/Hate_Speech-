// LM 23 · What the Surveys Say: Open Problems in Language Modeling (series finale)
// s12/s13 side pictures follow the real outputs. s04's band and crossing years are Villalobos et al.'s
// estimates (300T tokens, 100T–1,000T; 2026–2032); the model points are the three runs from the panel.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const S01 = custom((f, at) => {
  const v = Math.round(lerp(1, 19, progress(f, at("revised nineteen times"), 50)));
  const sats = ["long context", "test-time scaling", "mixture of experts", "efficient inference", "post-training", "evaluation"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 760, top: 380, width: 400, height: 300, borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: fade(f, 6, 12) }}>
        <div style={{ fontSize: 34, color: C.muted }}>A Survey of LLMs</div><div style={{ fontFamily: font.mono, fontSize: 80, color: C.primary }}>v{v}</div>
        <div style={{ fontSize: 28, color: C.muted }}>{v < 19 ? "March 2023 …" : "March 2026"}</div>
      </div>
      {sats.map((s, i) => { const a = (i / sats.length) * Math.PI * 2 - Math.PI / 2; return <div key={s} style={{ position: "absolute", left: 960 + 560 * Math.cos(a) - 150, top: 530 + 330 * Math.sin(a) - 26, width: 300, textAlign: "center", padding: "10px 0", borderRadius: 12, border: `2px solid ${C.secondary}`, fontSize: 30, color: C.text, opacity: fade(f, at("specialized surveys") + i * 5, 10) }}>{s}</div>; })}
    </div>
  );
});

const S03 = custom((f, at) => {
  const mods = ["prediction", "neural models", "scale", "prompting", "generation", "assistants", "measurement"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 120, right: 120, top: 520, height: 8, background: C.panelBorder, opacity: fade(f, at("organize the field"), 12) }} />
      {mods.map((m, i) => <div key={m} style={{ position: "absolute", left: 120 + i * 250, top: 440, width: 220, padding: "40px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at("organize the field") + i * 6, 10) }}>{m}</div>)}
    </div>
  );
});

const S04 = custom((f, at) => {
  const X = (y: number) => 260 + ((y - 2020) / 14) * 1400;
  const Y = (t: number) => 820 - ((Math.log10(t) - 11) / 4) * 560;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={260} y={Y(1e15)} width={1400} height={Y(1e14) - Y(1e15)} fill={`${C.secondary}22`} opacity={fade(f, at("effective stock"), 12)} />
        <line x1={260} y1={Y(3e14)} x2={1660} y2={Y(3e14)} stroke={C.secondary} strokeWidth={4} opacity={fade(f, at("effective stock"), 12)} />
        <rect x={X(2026)} y={Y(1e15)} width={X(2032) - X(2026)} height={Y(1e11) - Y(1e15)} fill={`${C.negative}22`} opacity={fade(f, at("between 2026 and 2032"), 12)} />
        {[[2022.2, 1.4e12], [2024.3, 1.5e13], [2024.6, 1.56e13]].map(([y, t], i) => <circle key={i} cx={X(y)} cy={Y(t)} r={12} fill={C.primary} opacity={fade(f, at("Pablo Villalobos") + i * 6, 10)} />)}
        <line x1={X(2021)} y1={Y(3e11)} x2={X(2031)} y2={Y(4e14)} stroke={C.primary} strokeWidth={4} strokeDasharray="12 8" opacity={fade(f, at("if trends continued"), 12)} />
      </svg>
      <div style={{ position: "absolute", left: 270, top: Y(3e14) - 50, fontSize: 30, color: C.secondary, opacity: fade(f, at("effective stock"), 12) }}>public human text ≈ 300T tokens (100T–1,000T)</div>
      <div style={{ position: "absolute", left: X(2026), top: 840, fontSize: 30, color: C.negative, opacity: fade(f, at("between 2026 and 2032"), 12) }}>2026–2032</div>
      <div style={{ position: "absolute", left: 270, top: 200, fontSize: 30, color: C.muted }}>training tokens (log) vs year</div>
      <div style={{ position: "absolute", left: 1000, top: 860, fontSize: 30, color: C.text, opacity: fade(f, at("Matthias Gerstgrasser"), 12) }}>add, don't replace, real data → collapse avoided</div>
    </div>
  );
});

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 260, padding: "24px 32px", borderRadius: 16, border: `3px solid ${C.negative}`, fontSize: 40, color: C.text, opacity: fade(f, at("state falsehoods"), 12) }}>“Confident wrong answer.” ✗</div>
    <div style={{ position: "absolute", left: 200, top: 480, width: 720, padding: 28, borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("how we g"), 12) }}>
      {["right: 1 point", "wrong: 0", "“I don't know”: 0"].map((r) => <div key={r} style={{ fontFamily: font.mono, fontSize: 36, color: C.text, marginBottom: 10 }}>{r}</div>)}
    </div>
    <div style={{ position: "absolute", left: 1000, top: 560, fontSize: 60, color: C.muted, opacity: fade(f, at("how we g") + 20, 12) }}>→</div>
    <div style={{ position: "absolute", left: 1120, top: 560, fontSize: 48, fontWeight: 700, color: C.secondary, opacity: fade(f, at("how we g") + 20, 12) }}>always guess</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["saturated benchmarks", C.muted], ["contamination", C.negative], ["hidden choices", C.secondary]].map(([t, c], i) => <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 320, width: 500, padding: "40px 0", textAlign: "center", borderRadius: 18, border: `3px solid ${c}`, background: C.panel, fontSize: 40, color: C.text, opacity: fade(f, at(["benchmarks saturate", "leak into", "hide important"][i]), 12) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 38, color: C.primary, opacity: fade(f, at("dynamic"), 12) }}>dynamic, contamination-resistant, real-world tests</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["test-time compute", C.secondary], ["context length", C.tertiary]].map(([t, c], i) => (
      <div key={t} style={{ position: "absolute", left: 200, top: 300 + i * 160 }}>
        <div style={{ fontSize: 36, color: C.text }}>{t}</div>
        <div style={{ marginTop: 10, height: 40, width: lerp(120, 900, progress(f, at("move cost") + i * 10, 40)), borderRadius: 10, background: c }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: 1400, top: 280, width: 120, height: lerp(80, 420, progress(f, at("move cost") + 20, 50)), borderRadius: 10, background: C.negative, transform: "translateY(0)" }} />
    <div style={{ position: "absolute", left: 1360, top: 740, width: 200, textAlign: "center", fontSize: 30, color: C.negative, opacity: fade(f, at("move cost"), 12) }}>⚡ cost per answer</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["bytes instead of tokens", "raw bytes"], ["diffusion: refine every position in parallel", "Diffusion language models"], ["recurrent and hybrid models", "hybrid"]].map(([t, cue], i) => <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 320, width: 500, padding: 34, borderRadius: 18, border: `3px dashed ${C.tertiary}`, fontSize: 36, color: C.text, opacity: fade(f, at(cue), 12) }}>{t} <span style={{ color: C.tertiary }}>?</span></div>)}
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 320, width: 360, height: 300, borderRadius: 16, background: C.panel, border: `3px solid ${C.muted}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: C.text, opacity: fade(f, at("don't fully understand"), 12) }}>model</div>
    <div style={{ position: "absolute", left: 560, top: 260, fontSize: 120, opacity: fade(f, at("don't fully understand") + 10, 12) }}>🔍</div>
    <div style={{ position: "absolute", left: 1000, top: 520, width: 600, height: 10, background: C.text, transform: "rotate(-8deg)", opacity: fade(f, at("can't easily check"), 12) }} />
    <div style={{ position: "absolute", left: 1000, top: 430, fontSize: 70, opacity: fade(f, at("can't easily check"), 12) }}>🧍</div>
    <div style={{ position: "absolute", left: 1480, top: 360, width: 130, height: 130, borderRadius: 14, background: C.tertiary, opacity: fade(f, at("can't easily check"), 12) }} />
    <div style={{ position: "absolute", left: 1150, top: 640, fontSize: 36, color: C.secondary, opacity: fade(f, at("can't easily check"), 12) }}>oversight</div>
  </div>
));

const S10 = custom((f, at) => {
  const items = ["primary source?", "peer-reviewed or preprint?", "replicated?", "date?", "tested on your data?"];
  const cues = ["primary paper", "peer-reviewed", "replicated", "Notice the date", "before you trust"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {items.map((t, i) => <div key={t} style={{ position: "absolute", left: 500, top: 200 + i * 120, fontSize: 46, color: C.text, opacity: fade(f, at(cues[i]), 12) }}><span style={{ color: C.primary }}>☐</span> {t}</div>)}
    </div>
  );
});

const S11 = statement([{ text: "Surveys summarize; papers prove.", at: 0 }, { text: "use surveys as maps", at: "Use surveys as maps", color: "primary", size: size.label + 4 }]);

const SideData: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(.+?)\s+(\d+) tokens\/param, ([\d.]+)% of the stock/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1410, top: 300, fontFamily: font.sans, opacity: fade(f, at("Almost nineteen hundred"), 12) }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 26 }}>
          <div style={{ fontSize: 30, color: C.text }}>{m[1].trim()} · {m[2]} tokens/param</div>
          <div style={{ marginTop: 6, height: 30, width: lerp(0, 460 * Number(m[3]) / 100 + 6, progress(f, at("Almost nineteen hundred") + i * 8, 18)), borderRadius: 6, background: C.primary }} />
          <div style={{ fontSize: 24, color: C.muted }}>{m[3]}% of the estimated stock</div>
        </div>
      ))}
      <div style={{ height: 30, width: 460, borderRadius: 6, background: `${C.secondary}55`, border: `2px solid ${C.secondary}` }} />
      <div style={{ fontSize: 24, color: C.secondary }}>stock ≈ 300T tokens</div>
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const SideGrade: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/penalty (\d), confidence (\d+)%: (.+)$/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1430, top: 360, fontFamily: font.sans, opacity: fade(f, at("Never: guessing"), 12) }}>
      <div style={{ display: "flex", gap: 10, marginLeft: 170 }}>{["20%", "50%", "80%"].map((p) => <div key={p} style={{ width: 130, textAlign: "center", fontSize: 28, color: C.muted }}>{p}</div>)}</div>
      {[0, 1].map((pen) => (
        <div key={pen} style={{ display: "flex", gap: 10, marginTop: 10, alignItems: "center" }}>
          <div style={{ width: 160, fontSize: 28, color: C.text }}>wrong = {pen ? "−1" : "0"}</div>
          {rows.filter((m) => Number(m[1]) === pen).map((m, i) => { const g = m[3].startsWith("guess"); return <div key={i} style={{ width: 130, padding: "16px 0", textAlign: "center", borderRadius: 10, border: `3px solid ${g ? C.secondary : C.primary}`, fontSize: 24, color: C.text }}>{g ? "guess" : "I don't know"}</div>; })}
        </div>
      ))}
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const S12 = notebookWith(SideData, { width: 1150 });
const S13 = notebookWith(SideGrade, { width: 1150 });

export const lmEp23: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13 },
  keyScene: "s03",
  recapLabels: ["The consensus core", "Six open problems", "Surveys as maps, papers as proof"],
  citations: { s01: "Zhao et al., 2023–2026", s03: ["Zhao et al., 2023–2026", "Minaee et al., 2024"], s04: ["Villalobos et al., 2024", "Shumailov et al., 2024", "Gerstgrasser et al., 2024"], s05: ["Kalai et al., 2025", "Kumar et al., 2025"], s06: "Chang et al., 2024", s07: ["Zhang et al., 2025", "Liu et al., 2025"], s08: ["Pagnoni et al., 2025", "Nie et al., 2025"], s13: "Kalai et al., 2025" },
  thumbnailWords: "What's Still Open",
};
