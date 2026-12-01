// LM 12 · Emergent Abilities: Real or Mirage?
// s04 and s09 use the panel's own numbers (logistic per-token accuracy, exact match = p⁵); s10 shows
// the real GPT-2 small / medium / large results. s01, s03, s05–s07 charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const P = (lc: number) => 1 / (1 + Math.exp(-(lc - 22.5) * 1.2));
const Chart: React.FC<{ f: number; at: number; fn: (x: number) => number; color: string; x0?: number; y0?: number; w?: number; h?: number; label?: string }> = ({ f, at, fn, color, x0 = 300, y0 = 820, w = 1300, h = 520, label }) => {
  const pts = Array.from({ length: 60 }, (_, i) => `${x0 + (i / 59) * w},${y0 - fn(i / 59) * h}`);
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke={C.muted} strokeWidth={3} /><line x1={x0} y1={y0} x2={x0} y2={y0 - h} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.slice(0, Math.max(2, Math.round(60 * progress(f, at, 50)))).join(" ")} fill="none" stroke={color} strokeWidth={5} />
      </svg>
      {label && <div style={{ position: "absolute", left: x0 + w - 520, width: 520, textAlign: "right", top: y0 - h - 50, fontFamily: font.sans, fontSize: 32, color, opacity: fade(f, at, 12) }}>{label}</div>}
    </>
  );
};

const S01 = custom((f, at) => (
  <>
    <Chart f={f} at={at("Plot a model family")} fn={(x) => Math.max(0, (x - 0.6) / 0.4) ** 2 * 0.9} color={C.secondary} label="accuracy on multi-digit addition" />
    <div style={{ position: "absolute", left: 1080, top: 640, fontSize: 70, opacity: fade(f, at("shoots up"), 10) }}>✨</div>
    <div style={{ position: "absolute", left: 1160, top: 660, fontFamily: font.sans, fontSize: 38, color: C.secondary, opacity: fade(f, at("shoots up"), 10) }}>emergence?</div>
    <div style={{ position: "absolute", left: 1300, top: 840, fontFamily: font.sans, fontSize: 30, color: C.muted, opacity: fade(f, 10, 12) }}>model size → (schematic)</div>
  </>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["arithmetic", "word unscrambling", "transliteration", "task D", "task E", "task F"].map((t, i) => {
      const x0 = 160 + (i % 3) * 560, y0 = 500 + Math.floor(i / 3) * 360;
      const s = 0.45 + i * 0.07;
      return (
        <React.Fragment key={t}>
          <Chart f={f} at={at("collected dozens") + i * 6} fn={(x) => (x < s ? 0.08 : 0.08 + 0.8 * Math.min(1, (x - s) / 0.25))} color={C.primary} x0={x0} y0={y0} w={480} h={240} />
          <div style={{ position: "absolute", left: x0, top: y0 + 14, fontSize: 30, color: C.text, opacity: fade(f, at("collected dozens") + i * 6, 10) }}>{t}</div>
        </React.Fragment>
      );
    })}
    <div style={{ position: "absolute", left: 160, top: 160, fontSize: 32, color: C.muted, opacity: fade(f, at("collected dozens"), 12) }}>flat near random, then rising (schematic)</div>
  </div>
));

const S04 = custom((f, at) => (
  <>
    <Chart f={f} at={at("improves smoothly")} fn={(x) => P(20 + 5 * x)} color={C.primary} label="per-token accuracy p" />
    <Chart f={f} at={at("fifth power")} fn={(x) => P(20 + 5 * x) ** 5} color={C.secondary} />
    <div style={{ position: "absolute", left: 1040, top: 620, fontFamily: font.mono, fontSize: 40, color: C.secondary, opacity: fade(f, at("fifth power"), 12) }}>exact match = p⁵</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 40, color: C.text, opacity: fade(f, at("lives in the metric"), 12) }}>the jump lives in the metric</div>
  </>
));

const S05 = custom((f, at) => (
  <>
    <Chart f={f} at={at("all-or-nothing")} fn={(x) => (x < 0.7 ? 0.03 : 0.03 + 0.85 * Math.min(1, (x - 0.7) / 0.15))} color={C.negative} x0={160} w={700} label="exact match" />
    <Chart f={f} at={at("re-scored")} fn={(x) => 0.1 + 0.75 * x} color={C.primary} x0={1060} w={700} label="token edit distance" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 34, color: C.muted, opacity: fade(f, at("re-scored"), 12) }}>same outputs, two metrics (schematic)</div>
  </>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, right: 200, top: 400, height: 8, background: C.muted, opacity: fade(f, at("loss falls below"), 12) }} />
    <div style={{ position: "absolute", left: 200, top: 430, fontSize: 30, color: C.muted, opacity: fade(f, at("loss falls below"), 12) }}>high loss</div>
    <div style={{ position: "absolute", right: 200, top: 430, fontSize: 30, color: C.muted, opacity: fade(f, at("loss falls below"), 12) }}>low loss</div>
    <div style={{ position: "absolute", left: 1150, top: 300, width: 6, height: 200, background: C.secondary, opacity: fade(f, at("threshold"), 12) }} />
    <div style={{ position: "absolute", left: 1170, top: 300, fontSize: 34, color: C.secondary, opacity: fade(f, at("threshold"), 12) }}>ability appears</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("sudden internal changes"), 12) }}>
      <polyline points={Array.from({ length: 30 }, (_, i) => `${400 + i * 36},${700 + (i < 12 ? i * 4 : i < 15 ? 48 - (i - 11) * 14 : 6 + (i - 15) * 1.5)}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={4} />
    </svg>
    <div style={{ position: "absolute", left: 820, top: 820, fontSize: 32, color: C.primary, opacity: fade(f, at("sudden internal changes"), 12) }}>induction heads form</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("Part of the disagreement"), 12) }}>“unpredictable” vs “discontinuous”</div>
  </div>
));

const S07 = custom((f, at) => {
  const pts = [[0.1, 0.12], [0.25, 0.2], [0.4, 0.31], [0.55, 0.4]];
  const X = (x: number) => 300 + x * 1300, Y = (y: number) => 820 - y * 520;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={300} y1={820} x2={1600} y2={820} stroke={C.muted} strokeWidth={3} />
        <path d={`M ${X(0.55)} ${Y(0.36)} L ${X(0.95)} ${Y(0.55)} L ${X(0.95)} ${Y(0.75)} L ${X(0.55)} ${Y(0.44)} Z`} fill={`${C.secondary}33`} opacity={fade(f, at("fit trends"), 12)} />
        <line x1={X(0.05)} y1={Y(0.09)} x2={X(0.95)} y2={Y(0.65)} stroke={C.secondary} strokeWidth={4} strokeDasharray="12 8" opacity={fade(f, at("fit trends"), 12)} />
        {pts.map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r={12} fill={C.primary} opacity={fade(f, at("across many model sizes") + i * 6, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: 300, top: 840, fontSize: 32, color: C.muted, opacity: fade(f, at("continuous metrics"), 12) }}>probability of the correct answer vs model size</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Neither magic nor myth.</div>
    {["emergence is magic!", "emergence is debunked!"].map((t, i) => (
      <div key={t} style={{ position: "absolute", left: 300 + i * 700, top: 420, padding: "26px 34px", borderRadius: 30, border: `3px solid ${C.muted}`, background: C.panel, fontSize: 40, color: C.text, opacity: fade(f, at(i ? "fully debunked" : "mysterious new properties"), 12) }}>{t} <span style={{ color: C.negative, opacity: fade(f, at("narrower conclusion"), 10) }}>✗</span></div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 38, color: C.primary, opacity: fade(f, at("remains open"), 12) }}>many jumps are artifacts · some may be real · open</div>
  </div>
));

const SideMirage: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/1e(\d+): per-token ([\d.]+), exact match ([\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => {
    const a = at("At ten to the twenty-three");
    return (
      <div style={{ position: "absolute", left: 1390, top: 260, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        {rows.map((m, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <div style={{ width: 80, fontFamily: font.mono, fontSize: 28, color: C.text }}>1e{m[1]}</div>
            <div style={{ width: lerp(0, 200 * Number(m[2]), progress(f, a + i * 4, 15)), height: 22, borderRadius: 4, background: C.primary }} />
            <div style={{ width: lerp(0, 200 * Number(m[3]), progress(f, a + i * 4, 15)), height: 22, borderRadius: 4, background: C.secondary }} />
          </div>
        ))}
        <div style={{ fontSize: 28, color: C.primary }}>per-token</div><div style={{ fontSize: 28, color: C.secondary }}>exact match</div>
      </div>
    );
  });
  return rows.length ? <Inner /> : null;
};
const SideGpt2: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(\S+) (-?[\d.]+) \| exact (\d) \/ 4/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => {
    const a = at("The log-probability improves");
    return (
      <div style={{ position: "absolute", left: 1390, top: 260, width: 500, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        {rows.map((m, i) => (
          <div key={i} style={{ marginBottom: 30 }}>
            <div style={{ fontSize: 26, color: C.text }}>{m[1]} · log p {m[2]} · exact {m[3]}/4</div>
            <div style={{ marginTop: 8, height: 34, width: lerp(0, 440 * (1 - Math.abs(Number(m[2])) / 8), progress(f, a + i * 8, 18)), borderRadius: 8, background: C.primary }} />
          </div>
        ))}
        <div style={{ fontSize: 28, color: C.muted }}>continuous metric moves; exact match doesn't</div>
      </div>
    );
  });
  return rows.length ? <Inner /> : null;
};
const S09 = notebookWith(SideMirage, { width: 1150 });
const S10 = notebookWith(SideGpt2, { width: 1150 });

export const lmEp12: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["Emergent: absent small, present large", "Many jumps live in the metric", "Forecast with continuous metrics"],
  citations: { s03: ["Wei et al., 2022", "Srivastava et al., 2023"], s04: "Schaeffer, Miranda & Koyejo, 2023", s05: "Schaeffer, Miranda & Koyejo, 2023", s06: ["Du et al., 2024", "Olsson et al., 2022"], s07: "Ganguli et al., 2022" },
  thumbnailWords: "Real or Mirage?",
};
void statement;
