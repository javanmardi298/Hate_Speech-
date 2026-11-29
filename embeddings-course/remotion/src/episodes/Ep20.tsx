// Episode 20 · The Shape of Contextual Space: Anisotropy and Whitening
// s01 quotes the real average cosine measured in this episode's notebook (0.51 over 1,000 random pairs,
// mean-pooled bert-base-uncased). Cones, spheres and ellipses are diagrams.
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, interpolate, inOut, lerp, progress, statement } from "../templates";
import { Dial } from "../motifs";
import { font, size } from "../style";

const cone = (n: number, spread: number, seed: string, cx: number, cy: number, r: number, dir = -Math.PI / 2) =>
  Array.from({ length: n }, (_, i) => {
    const a = dir + (random(`${seed}a${i}`) - 0.5) * spread, rr = r * (0.75 + 0.25 * random(`${seed}r${i}`));
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as [number, number];
  });

const S01 = custom((f, at) => {
  const c = progress(f, at("Almost every vector points"), 40);
  const pts = cone(60, lerp(Math.PI * 2, 0.6, c), "s1", 1350, 620, 280);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["I love pizza.", "The stock market fell."], ["Cats sleep a lot.", "Taxes are due in April."]].map((p, i) => (
        <div key={i} style={{ position: "absolute", left: 120, top: 220 + i * 170, fontSize: size.label, color: C.text, opacity: fade(f, i * 12, 15) }}>{p[0]} / {p[1]}</div>
      ))}
      <div style={{ position: "absolute", left: 120, top: 600, fontSize: size.label + 6, color: C.secondary, fontWeight: 700, opacity: fade(f, at("surprisingly high"), 15) }}>average cosine ≈ 0.51</div>
      <div style={{ position: "absolute", left: 120, top: 670, fontSize: size.minText, color: C.muted, opacity: fade(f, at("surprisingly high"), 15) }}>measured: 1,000 random pairs, raw BERT, mean pooling</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {pts.map(([x, y], i) => <line key={i} x1={1350} y1={620} x2={x} y2={y} stroke={C.primary} strokeOpacity={0.45} strokeWidth={2} />)}
      </svg>
    </div>
  );
});

const Sphere: React.FC<{ cx: number; label: string; pts: [number, number][]; o: number }> = ({ cx, label, pts, o }) => (
  <div style={{ position: "absolute", inset: 0, opacity: o }}>
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
      <circle cx={cx} cy={500} r={260} fill="none" stroke={C.muted} strokeWidth={3} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={C.primary} />)}
    </svg>
    <div style={{ position: "absolute", left: cx - 200, width: 400, textAlign: "center", top: 800, fontFamily: font.sans, fontSize: size.label + 2, color: C.text }}>{label}</div>
  </div>
);
const S03 = custom((f, at) => (
  <>
    <Sphere cx={560} label="isotropic" pts={cone(40, Math.PI * 2, "iso", 560, 500, 260)} o={fade(f, 0, 15)} />
    <Sphere cx={1360} label="anisotropic" pts={cone(40, 0.5, "an", 1360, 500, 260)} o={fade(f, at('"Anisotropic" means'), 15)} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.secondary, opacity: fade(f, at("Kawin Ethayarajh"), 15) }}>stronger in upper layers (ELMo, BERT, GPT-2)</div>
  </>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
      {cone(30, 0.45, "s4", 600, 800, 520).map(([x, y], i) => <line key={i} x1={600} y1={800} x2={x} y2={y} stroke={C.primary} strokeOpacity={0.5} strokeWidth={2} />)}
    </svg>
    <Dial value={0.51} at={10} cx={1400} cy={600} r={160} label="cos" />
    <div style={{ position: "absolute", left: 1100, top: 760, width: 600, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.secondary, opacity: fade(f, at("all cosines are high"), 15) }}>every pair looks similar</div>
  </div>
));

const S05 = custom((f, at) => {
  const freq = [90, 60, 40, 22, 12, 6, 3, 2, 1.5, 1];
  const drift = progress(f, at("rare tokens drift in a shared direction"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {freq.map((v, i) => <div key={i} style={{ position: "absolute", left: 300 + i * 70, top: 700 - v * 4.5, width: 50, height: v * 4.5, background: i < 5 ? C.secondary : C.primary, borderRadius: "6px 6px 0 0", opacity: fade(f, i * 2, 10) }} />)}
      <div style={{ position: "absolute", left: 300, top: 720, fontSize: size.minText, color: C.muted }}>frequent → rare tokens</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {Array.from({ length: 8 }, (_, i) => { const a = -0.3 + i * 0.07; const x0 = 1200 + random(`rx${i}`) * 300, y0 = 300 + random(`ry${i}`) * 400; return <circle key={i} cx={lerp(x0, 1650 + 40 * Math.cos(a * 10), drift)} cy={lerp(y0, 300 + i * 18, drift)} r={10} fill={C.primary} />; })}
      </svg>
      <div style={{ position: "absolute", left: 1150, top: 780, fontSize: size.label, color: C.text, opacity: fade(f, at("representation degeneration"), 15) }}>“representation degeneration”</div>
      <div style={{ position: "absolute", left: 1150, top: 850, fontSize: size.minText, color: C.tertiary, opacity: fade(f, at("all-but-the-top"), 15) }}>fix: subtract the mean, drop top directions</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const t = progress(f, at("normalizing flow"), 50);
  const iso = cone(50, Math.PI * 2, "f6", 960, 520, 300), an = cone(50, 0.55, "f6", 960, 640, 380);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {an.map(([x, y], i) => <circle key={i} cx={lerp(x, iso[i][0], t)} cy={lerp(y, iso[i][1], t)} r={8} fill={C.primary} />)}
      </svg>
      <div style={{ position: "absolute", left: 120, top: 140, fontSize: size.label + 4, color: C.tertiary, fontWeight: 700, opacity: fade(f, at("BERT-flow"), 15) }}>BERT-flow, 2020</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("whitening"), 15) }}>simpler and as good: whitening (2021)</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const s1 = progress(f, at("Subtract the mean"), 25), s2 = progress(f, at("Rotate to their main directions"), 25), s3 = progress(f, at("rescale every direction"), 25), s4 = progress(f, at("keep only the strongest"), 25);
  const cx = lerp(1300, 960, s1), cy = lerp(330, 520, s1), rot = lerp(-28, 0, s2), rx = lerp(330, 220, s3), ry = lerp(110, 220, s3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={560} x2={1360} y1={520} y2={520} stroke={C.muted} strokeWidth={2} /><line x1={960} x2={960} y1={160} y2={880} stroke={C.muted} strokeWidth={2} opacity={1 - 0.7 * s4} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry * (1 - 0.6 * s4)} transform={`rotate(${rot} ${cx} ${cy})`} fill={C.primary} fillOpacity={0.2} stroke={C.primary} strokeWidth={4} />
      </svg>
      {["1 · center", "2 · rotate", "3 · rescale", "4 · drop weak axes"].map((t, i) => <div key={t} style={{ position: "absolute", left: 120, top: 260 + i * 90, fontSize: size.label, color: [s1, s2, s3, s4][i] > 0.5 ? C.primary : C.muted }}>{t}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("much more meaningful"), 15) }}>cosines become meaningful again</div>
    </div>
  );
});

const S08 = compare(
  { title: "fix the geometry afterwards", items: [{ text: "all-but-the-top, flow, whitening", at: 0 }, { text: "treats the symptom", at: "they treat the symptom", color: C.muted }], color: C.muted },
  { title: "train the geometry directly", items: [{ text: "train for similarity", at: "training the space directly" }, { text: "spreads vectors apart by design", at: "explicitly spreads the vectors apart" }], color: C.primary },
  { notes: [{ text: "LLMs show anisotropy too", at: "large decoder language models", color: "muted" }] },
);

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["model A", "0.8 = nearly identical", C.primary], ["model B", "0.8 = unrelated", C.negative]].map(([m, t, c], i) => (
      <div key={m} style={{ position: "absolute", left: 300 + i * 700, top: 260, width: 560, textAlign: "center", opacity: fade(f, i * 12, 15) }}>
        <div style={{ fontSize: size.label, color: C.muted }}>{m}</div>
        <div style={{ fontSize: size.label + 6, color: c, marginTop: 20 }}>{t}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontSize: size.heading - 6, fontWeight: 600, color: C.text, opacity: fade(f, at("What matters is the ranking"), 15) }}>Compare rankings, not raw cosines.</div>
  </div>
));

export const ep20: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Vectors crowd into a cone", "Frequency is one cause", "Whitening helps; training wins"],
  citations: { s03: "Ethayarajh, 2019", s05: ["Gao et al., 2019", "Mu & Viswanath, 2018"], s06: ["Li et al., 2020 (BERT-flow)", "Su et al., 2021"], s07: "Su et al., 2021", s08: "Nie et al., 2024–25 (survey)" },
  thumbnailWords: "Everything Looks Similar",
};
