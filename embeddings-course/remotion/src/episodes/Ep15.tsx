// Episode 15 · Cross-lingual Embeddings: One Space for Many Languages
// The maps are diagrams (hand-placed points). s11's notebook output is the real result (CSLS 0.579 vs 0.542).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, interpolate, inOut, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const EN = [["cat", -0.6, 0.5], ["dog", -0.4, 0.65], ["horse", -0.7, 0.25], ["one", 0.5, -0.4], ["two", 0.65, -0.2], ["three", 0.4, -0.6]] as [string, number, number][];
const DE = ["Katze", "Hund", "Pferd", "eins", "zwei", "drei"];
const rot = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

const Maps: React.FC<{ f: number; angle: number; lines?: number; at?: number; deShape?: (i: number) => [number, number]; right?: string; names?: string[] }> = ({ f, angle, lines = 0, at = 0, deShape, right = "German", names = DE }) => {
  const L = (x: number, y: number): [number, number] => [520 + x * 330, 500 - y * 330];
  const R = (x: number, y: number): [number, number] => [1400 + x * 330, 500 - y * 330];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {EN.map(([, x, y], i) => { const [ax, ay] = L(...rot(x, y, angle)); const [bx, by] = R(...(deShape ? deShape(i) : rot(x, y, 0.9))); return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.muted} strokeOpacity={0.5 * lines} strokeWidth={2} />; })}
      </svg>
      {EN.map(([w, x, y], i) => { const [px, py] = L(...rot(x, y, angle)); return <div key={w} style={{ position: "absolute", left: px - 8, top: py - 8, opacity: fade(f, at + i * 3, 12) }}><div style={{ width: 16, height: 16, borderRadius: 8, background: C.primary }} /><div style={{ position: "absolute", left: 20, top: -14, fontSize: size.minText, color: C.text }}>{w}</div></div>; })}
      {names.map((w, i) => { const [x, y] = deShape ? deShape(i) : rot(EN[i][1], EN[i][2], 0.9); const [px, py] = R(x, y); return <div key={w} style={{ position: "absolute", left: px - 8, top: py - 8, opacity: fade(f, at + 10 + i * 3, 12) }}><div style={{ width: 16, height: 16, borderRadius: 8, background: C.tertiary }} /><div style={{ position: "absolute", left: 20, top: -14, fontSize: size.minText, color: C.text }}>{w}</div></div>; })}
      <div style={{ position: "absolute", left: 420, top: 880, fontSize: size.label, color: C.primary }}>English</div>
      <div style={{ position: "absolute", left: 1300, top: 880, fontSize: size.label, color: C.tertiary }}>{right}</div>
    </div>
  );
};

const S01 = custom((f, at) => <><Maps f={f} angle={0} /><div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("simply rotate one onto the other"), 15) }}>same shape, rotated</div></>);

const S03 = custom((f, at) => {
  const a = interpolate(f, [at("learned a linear map"), at("learned a linear map") + 60], [0, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  return <><Maps f={f} angle={a} lines={progress(f, at("seed dictionary"), 20)} /><div style={{ position: "absolute", left: 860, top: 140, fontSize: 70, color: C.text, opacity: fade(f, at("learned a linear map"), 15) }}><Tex tex="W" /></div><div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.muted, opacity: fade(f, at("take the nearest German word"), 15) }}>translate: map, then nearest German word</div></>;
});

const S04 = custom((f, at) => {
  const a = lerp(0, 0.6, progress(f, 0, 60));
  const pts = [-2, -1, 0, 1, 2];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {pts.map((k) => { const [x1, y1] = rot(-2.4, k, a), [x2, y2] = rot(2.4, k, a); return <line key={`h${k}`} x1={760 + x1 * 110} y1={460 - y1 * 110} x2={760 + x2 * 110} y2={460 - y2 * 110} stroke={C.primary} strokeOpacity={0.5} strokeWidth={2} />; })}
        {pts.map((k) => { const [x1, y1] = rot(k, -2.4, a), [x2, y2] = rot(k, 2.4, a); return <line key={`v${k}`} x1={760 + x1 * 110} y1={460 - y1 * 110} x2={760 + x2 * 110} y2={460 - y2 * 110} stroke={C.primary} strokeOpacity={0.5} strokeWidth={2} />; })}
      </svg>
      <div style={{ position: "absolute", left: 1140, top: 300, fontSize: size.label, color: C.text, opacity: fade(f, at("keeps every distance"), 15) }}>rotation: distances and angles kept</div>
      <div style={{ position: "absolute", left: 1140, top: 420, fontSize: 64, color: C.secondary, opacity: fade(f, at("orthogonal Procrustes"), 15) }}><Tex tex="W = U V^{\top}" /></div>
      <div style={{ position: "absolute", left: 1140, top: 520, fontSize: size.label, color: C.muted, opacity: fade(f, at("compute one SVD"), 15) }}>from one SVD</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const a = interpolate(f, [at("A mapper rotates"), at("can no longer tell") ], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const refine = progress(f, at("refines the rotation with Procrustes"), 30);
  return (
    <>
      <Maps f={f} angle={lerp(a, 0.9, refine)} lines={refine} />
      <div style={{ position: "absolute", left: 830, top: 130, width: 260, textAlign: "center", fontFamily: font.sans, opacity: fade(f, at("a discriminator"), 15) }}>
        <div style={{ fontSize: 70 }}>{f >= at("can no longer tell") ? "🤷" : "🧐"}</div>
        <div style={{ fontSize: size.minText, color: C.muted }}>discriminator</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.secondary, opacity: fade(f, at("MUSE"), 15) }}>MUSE: no dictionary at the start</div>
    </>
  );
});

const S06 = custom((f, at) => {
  const spread = progress(f, at("penalizes words that are close to everything"), 40);
  const src = Array.from({ length: 10 }, (_, i) => [300, 200 + i * 65] as [number, number]);
  const tgt = Array.from({ length: 10 }, (_, i) => [1500, 200 + i * 65] as [number, number]);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {src.map(([x, y], i) => { const hub = [1500, 490]; const t = tgt[i]; return <line key={i} x1={x} y1={y} x2={lerp(hub[0], t[0], spread)} y2={lerp(hub[1], t[1], spread)} stroke={spread > 0.5 ? C.primary : C.negative} strokeWidth={2.5} opacity={fade(f, i * 2, 10)} />; })}
        {src.map(([x, y], i) => <circle key={`s${i}`} cx={x} cy={y} r={9} fill={C.primary} />)}
        {tgt.map(([x, y], i) => <circle key={`t${i}`} cx={x} cy={y} r={9} fill={C.tertiary} />)}
      </svg>
      <div style={{ position: "absolute", left: 1540, top: 470, fontSize: size.label, color: C.negative, opacity: fade(f, at("hubness"), 15) * (1 - spread) }}>hub</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 810, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("cross-domain similarity local scaling"), 15) }}>CSLS: penalize words close to everything</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("VecMap"), 15) }}>VecMap: self-learning, more robust</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const ja = (i: number): [number, number] => [[0.7, 0.6], [-0.2, -0.8], [0.1, 0.9], [-0.8, 0.1], [0.6, -0.6], [-0.5, 0.5]][i] as [number, number];
  return (
    <>
      <Maps f={f} angle={progress(f, 10, 50) * 1.4} deShape={ja} lines={0.7} right="Japanese" names={["neko", "inu", "uma", "ichi", "ni", "san"]} />
      <div style={{ position: "absolute", left: 900, top: 420, fontFamily: font.sans, fontSize: 120, color: C.negative, opacity: fade(f, at("often fails"), 15) }}>✗</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.primary, opacity: fade(f, at("even a small seed dictionary"), 15) }}>a few hundred seed pairs help a lot</div>
    </>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["English reviews", "shared space", "German reviews"].map((t, i) => <div key={t} style={{ position: "absolute", left: 220 + i * 560, top: 360, width: 420, padding: "30px 0", textAlign: "center", borderRadius: 18, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, fontSize: size.label, color: C.text, opacity: fade(f, at(i === 2 ? "applied to another" : "trained on labeled data") + i * 10, 15) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 1000, top: 560, width: 600, height: 26, borderRadius: 13, background: C.panelBorder, opacity: fade(f, at("applied to another"), 15) }}><div style={{ width: `${70 * progress(f, at("applied to another") + 15, 40)}%`, height: "100%", borderRadius: 13, background: C.primary }} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("trained jointly on many languages"), 15) }}>today: trained jointly on many languages</div>
  </div>
));

const S09 = statement([{ text: "Word alignment ≠ translation.", at: 0 }, { text: "Order, grammar, idioms: out of reach", at: "Word order, grammar, idioms", color: "secondary", size: size.label + 8 }]);

export const ep15: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Languages share structure", "A rotation aligns them", "Unsupervised: hard for distant pairs"],
  citations: { s03: "Mikolov, Le & Sutskever, 2013d", s04: ["Xing et al., 2015", "Schönemann, 1966"], s05: "Conneau et al., 2018 (MUSE)", s06: ["Conneau et al., 2018", "Artetxe et al., 2018"], s07: "Søgaard et al., 2018", s08: "Ruder, Vulić & Søgaard, 2019" },
  thumbnailWords: "Rotate Languages",
};
