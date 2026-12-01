// LM 10 · Scaling Laws: Kaplan, Chinchilla and Beyond
// s05's IsoFLOP curves and s11's side plot are computed from the Hoffmann et al. parametric fit used in
// the panel (E=1.69, A=406.4, B=410.7, α=0.34, β=0.28). s03's runs are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { ScalingPlot } from "../../motifs/lm";
import { font, size } from "../../style";

const L = (N: number, D: number) => 1.69 + 406.4 / N ** 0.34 + 410.7 / D ** 0.28;

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 460, top: 640, width: 1000, height: 10, background: C.muted, opacity: fade(f, 0, 12) }} />
    <div style={{ position: "absolute", left: 940, top: 650, width: 40, height: 200, background: C.muted, opacity: fade(f, 0, 12) }} />
    {[["Gopher", "280B parameters", "300B tokens", C.muted, 0], ["Chinchilla", "70B parameters", "1.4T tokens", C.primary, 1]].map(([n, p, d, c, i]) => (
      <div key={n as string} style={{ position: "absolute", left: (i ? 1060 : 480), top: 350, width: 380, padding: 26, borderRadius: 16, border: `3px solid ${c}`, background: C.panel, opacity: fade(f, at(i ? "seventy-billion" : "two-hundred-eighty"), 12) }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: c as string }}>{n}</div>
        <div style={{ fontSize: 34, color: C.text, marginTop: 10 }}>{p}</div>
        <div style={{ fontSize: 34, color: C.text }}>{d}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("same compute budget"), 12) }}>same compute budget</div>
    <div style={{ position: "absolute", left: 1060, top: 900, width: 420, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("saw far more data"), 12) }}>Chinchilla wins ✓</div>
  </div>
));

const S03 = custom((f, at) => {
  const runs = Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, i) => { const x = Math.pow(10, 18 + r * 0.8 + i * 0.12); const env = 2.2 * Math.pow(x / 1e18, -0.05); return [x, env * (1 + 0.6 * Math.exp(-i / 3))] as [number, number]; }));
  return (
    <ScalingPlot axes={{ x: "compute", y: "loss", xMin: 1e18, xMax: 1e24, yMin: 1.0, yMax: 5 }} at={at("plotted the final loss")}
      lines={runs.map((pts, r) => ({ pts, color: C.muted, at: at("plotted the final loss") + r * 6 }))}
      fit={{ a: 2.2 * Math.pow(1e18, 0.05), b: 0.05, label: "straight on log-log = power law", at: at("power laws") }} />
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: font.mono, fontSize: 96, color: C.text, opacity: fade(f, at("six times"), 12) }}>
      C ≈ 6 × <span style={{ color: C.primary }}>N</span> × <span style={{ color: C.secondary }}>D</span>
    </div>
    <div style={{ position: "absolute", left: 560, top: 470, fontSize: 36, color: C.primary, opacity: fade(f, at("number of parameters"), 12) }}>N: parameters</div>
    <div style={{ position: "absolute", left: 1060, top: 470, fontSize: 36, color: C.secondary, opacity: fade(f, at("training tokens"), 12) }}>D: training tokens</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontSize: 38, color: C.muted, opacity: fade(f, at("forward pass"), 12) }}>2 forward + 4 backward, per parameter per token</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("how to split the budget"), 12) }}>fixed C: bigger model ↔ fewer tokens</div>
  </div>
));

const Rule = custom((f, at) => <div style={{ position: "absolute", left: 1300, top: 110, whiteSpace: "nowrap", padding: "14px 24px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontFamily: font.sans, fontSize: 34, color: C.secondary, opacity: fade(f, at("about twenty"), 12) }}>≈ 20 tokens per parameter</div>);
const S05 = custom((f, at) => {
  const a = at("fixed the compute");
  const budgets = [1e20, 1e21, 1e22, 1e23];
  const curves = budgets.map((C0) => Array.from({ length: 40 }, (_, i) => { const N = Math.pow(10, 7.5 + i * 0.1); const D = C0 / (6 * N); return [N, L(N, D)] as [number, number]; }).filter(([, y]) => y < 4.5));
  const mins = curves.map((c) => c.reduce((m, p) => (p[1] < m[1] ? p : m)));
  return (
    <>
      <ScalingPlot axes={{ x: "model size N", y: "loss", xMin: 3e7, xMax: 1e12, yMin: 1.8, yMax: 4.5, logY: false }} at={a}
        lines={curves.map((pts, i) => ({ pts, color: [C.tertiary, C.primary, C.secondary, C.text][i], at: a + 10 + i * 10 }))}
        points={mins.map(([x, y]) => ({ x, y, color: C.negative }))} />
      <Rule />
    </>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Kaplan 2020", "Chinchilla 2022"].map((t, i) => <div key={t} style={{ position: "absolute", left: 200, top: 250 + i * 200, width: 420, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${i ? C.primary : C.muted}`, fontSize: 40, color: C.text, opacity: fade(f, at("disagree"), 12) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 700, top: 380, fontSize: 60, color: C.muted, opacity: fade(f, at("traced it to methodology"), 12) }}>→</div>
    <div style={{ position: "absolute", left: 820, top: 220, width: 520, padding: 28, borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, opacity: fade(f, at("Tomer Porian"), 12) }}>
      {["counting the last layer", "warmup length", "optimizer tuning per scale"].map((x, i) => <div key={x} style={{ fontSize: 34, color: C.text, marginBottom: 14, opacity: fade(f, at("Tomer Porian") + 15 + i * 8, 10) }}>• {x}</div>)}
    </div>
    <div style={{ position: "absolute", left: 1400, top: 300, width: 400, padding: 24, borderRadius: 16, border: `3px solid ${C.negative}`, fontSize: 34, color: C.text, opacity: fade(f, at("Tamay Besiroglu"), 12) }}>replication found an error in one fit</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("checked, debated"), 12) }}>checked · debated · refined</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 300, width: 120, height: 120, borderRadius: 16, border: `3px solid ${C.primary}`, opacity: fade(f, at("trained once"), 12) }} />
    <div style={{ position: "absolute", left: 340, top: 340, height: 40, width: lerp(0, 700, progress(f, at("far more tokens"), 40)), borderRadius: 8, background: `linear-gradient(90deg, ${C.secondary}, ${C.secondary}55)` }} />
    <div style={{ position: "absolute", left: 200, top: 450, fontSize: 38, color: C.text, opacity: fade(f, at("Llama 3"), 12) }}>8B params, 15T tokens ≈ 1,900 tokens per parameter</div>
    <div style={{ position: "absolute", left: 1250, top: 260, width: 120, height: lerp(0, 120, progress(f, at("billions of times"), 20)), borderRadius: 8, background: C.muted, transform: "translateY(400px) scaleY(-1)", transformOrigin: "top" }} />
    <div style={{ position: "absolute", left: 1420, top: 260, width: 120, height: lerp(0, 520, progress(f, at("billions of times") + 10, 30)), borderRadius: 8, background: C.tertiary, transform: "translateY(520px) scaleY(-1)", transformOrigin: "top" }} />
    <div style={{ position: "absolute", left: 1230, top: 800, width: 160, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, at("billions of times"), 12) }}>training</div>
    <div style={{ position: "absolute", left: 1400, top: 800, width: 160, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, at("billions of times"), 12) }}>inference</div>
    <div style={{ position: "absolute", left: 1180, top: 860, fontSize: 28, color: C.muted, opacity: fade(f, at("billions of times"), 12) }}>lifetime cost (schematic)</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <polyline points={Array.from({ length: 30 }, (_, i) => `${200 + i * 22},${300 + i * 14}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} opacity={fade(f, at("predict loss"), 12)} />
      <polyline points={Array.from({ length: 30 }, (_, i) => `${1100 + i * 22},${i < 20 ? 760 : 760 - (i - 19) * 40}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} opacity={fade(f, at("seem to jump"), 12)} />
    </svg>
    <div style={{ position: "absolute", left: 200, top: 760, fontSize: 34, color: C.primary, opacity: fade(f, at("predict loss"), 12) }}>loss: smooth</div>
    <div style={{ position: "absolute", left: 1100, top: 800, fontSize: 34, color: C.secondary, opacity: fade(f, at("seem to jump"), 12) }}>task accuracy: jumps?</div>
    <div style={{ position: "absolute", left: 880, top: 440, fontSize: 120, color: C.muted, opacity: fade(f, at("much harder"), 12) }}>?</div>
  </div>
));

const S09 = custom((f, at) => (
  <>
    <ScalingPlot axes={{ x: "compute", y: "loss", xMin: 1e18, xMax: 1e28, yMin: 1, yMax: 5 }} at={6} points={Array.from({ length: 8 }, (_, i) => ({ x: Math.pow(10, 18.5 + i * 0.6), y: 4 * Math.pow(10, -(i * 0.6) * 0.05) }))}
      lines={[{ pts: [[Math.pow(10, 22.7), 4 * Math.pow(10, -4.2 * 0.05)], [1e28, 4 * Math.pow(10, -9.5 * 0.05)]], dashed: true, color: C.muted, at: 10 }]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", fontFamily: font.sans, fontSize: size.heading - 4, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Scaling laws describe loss, not destiny.</div>
  </>
));

const SideFlat: React.FC = () => {
  const Inner = custom((f, at) => {
    const a = at("look at the three splits");
    const pts = [5, 10, 20, 40, 80].map((tpp) => { const N = Math.sqrt(5.76e23 / (6 * tpp)); return [tpp, L(N, tpp * N)] as [number, number]; });
    const X = (t: number) => 1280 + ((Math.log2(t) - Math.log2(5)) / 4) * 520, Y = (l: number) => 760 - (l - 1.92) * 6000;
    return (
      <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <polyline points={pts.map(([t, l]) => `${X(t)},${Y(l)}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
          {pts.map(([t, l], i) => <circle key={i} cx={X(t)} cy={Y(l)} r={9} fill={C.secondary} />)}
        </svg>
        {pts.map(([t, l], i) => <div key={i} style={{ position: "absolute", left: X(t) - 40, width: 80, textAlign: "center", top: 790, fontSize: 28, color: C.text }}>{t}</div>)}
        <div style={{ position: "absolute", left: 1280, top: 840, fontSize: 28, color: C.muted }}>tokens per parameter · same budget</div>
        <div style={{ position: "absolute", left: 1300, top: 480, fontSize: 28, color: C.muted }}>predicted loss: a very flat optimum</div>
      </div>
    );
  });
  return <Inner />;
};
const S11 = notebookWith(SideFlat, { width: 1150 });

export const lmEp10: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s11: S11 },
  keyScene: "s05",
  recapLabels: ["Power laws; C ≈ 6 × N × D", "Chinchilla: ~20 tokens per parameter", "Train small models longer"],
  citations: { s01: "Hoffmann et al., 2022", s03: "Kaplan et al., 2020", s05: "Hoffmann et al., 2022 (Chinchilla)", s06: ["Porian et al., 2024", "Besiroglu et al., 2024"], s07: ["Sardana et al., 2024", "Grattafiori et al., 2024"], s11: ["Hoffmann et al., 2022", "Besiroglu et al., 2024"] },
  thumbnailWords: "Scaling Laws",
};
void statement;
