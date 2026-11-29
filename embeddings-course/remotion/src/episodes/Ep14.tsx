// Episode 14 · Beyond One Vector per Word: Senses, Hyperbolic Space and Semantic Change
// s05–s08 are diagrams of the ideas in the cited papers; s08's trend lines are schematic (labeled).
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, lerp, progress, statement } from "../templates";
import { MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => (
  <MeaningMap at={0} highlight={f >= at("somewhere in between") ? ["bank"] : []} points={[
    { label: "river", x: -0.9, y: 0.5, color: C.primary }, { label: "shore", x: -0.75, y: 0.75, color: C.primary }, { label: "water", x: -0.95, y: 0.2, color: C.primary },
    { label: "money", x: 0.9, y: -0.3, color: C.secondary }, { label: "loan", x: 0.75, y: -0.6, color: C.secondary }, { label: "account", x: 0.95, y: -0.05, color: C.secondary },
    { label: "bank", x: 0.0, y: 0.15, color: C.tertiary },
  ]} />
));

const S03 = custom((f, at) => {
  const cluster = progress(f, at("clustered the contexts"), 45);
  const dots = Array.from({ length: 40 }, (_, i) => {
    const g = i % 2;
    const sx = 300 + random(`x${i}`) * 1300, sy = 200 + random(`y${i}`) * 550;
    const tx = (g ? 1300 : 600) + (random(`a${i}`) - 0.5) * 260, ty = 470 + (random(`b${i}`) - 0.5) * 260;
    return { x: lerp(sx, tx, cluster), y: lerp(sy, ty, cluster), g };
  });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {dots.map((d, i) => <div key={i} style={{ position: "absolute", left: d.x, top: d.y, width: 16, height: 16, borderRadius: 8, background: cluster > 0.5 ? (d.g ? C.secondary : C.primary) : C.muted, opacity: fade(f, i, 10) }} />)}
      <div style={{ position: "absolute", left: 520, top: 660, fontSize: size.label + 6, color: C.primary, fontWeight: 700, opacity: fade(f, at("one vector per cluster"), 15) }}>bank₁</div>
      <div style={{ position: "absolute", left: 1220, top: 660, fontSize: size.label + 6, color: C.secondary, fontWeight: 700, opacity: fade(f, at("one vector per cluster"), 15) }}>bank₂</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("like WordNet"), 15) }}>or: one vector per dictionary sense (WordNet)</div>
    </div>
  );
});

const S04 = statement([{ text: "How many senses? Nobody agrees.", at: 0 }, { text: "Next: a fresh vector for every occurrence", at: "fresh vector for every occurrence", color: "primary", size: size.label + 8 }]);

const S05 = custom((f, at) => {
  const ell = (cx: number, cy: number, rx: number, ry: number, c: string, label: string, a: number) => (
    <React.Fragment key={label}>
      <ellipse cx={cx} cy={cy} rx={rx * progress(f, a, 25)} ry={ry * progress(f, a, 25)} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={3} />
      <text x={cx} y={cy - ry - 16} fill={C.text} fontFamily={font.sans} fontSize={size.label} textAnchor="middle" opacity={fade(f, a, 15)}>{label}</text>
    </React.Fragment>
  );
  return (
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
      {ell(960, 520, 560, 300, C.primary, "animal", at('"Animal" is a broader'))}
      {ell(780, 560, 170, 110, C.secondary, "dog", at('than "dog"'))}
      {ell(1150, 560, 150, 100, C.tertiary, "cat", at("specific clouds can sit inside"))}
    </svg>
  );
});

const S06 = custom((f, at) => {
  const R = 380, cx = 960, cy = 520;
  const nodes: { x: number; y: number; d: number; p?: [number, number] }[] = [];
  const grow = (x: number, y: number, ang: number, d: number) => {
    if (d > 4) return;
    for (let k = 0; k < 3; k++) {
      const a = ang + (k - 1) * (Math.PI / (2.2 ** d) );
      const r = R * (1 - 0.5 ** (d + 1));
      const nx = cx + r * Math.cos(a), ny = cy + r * Math.sin(a);
      nodes.push({ x: nx, y: ny, d: d + 1, p: [x, y] });
      grow(nx, ny, a, d + 1);
    }
  };
  for (let k = 0; k < 3; k++) { const a = (k * 2 * Math.PI) / 3; const nx = cx + R * 0.5 * Math.cos(a), ny = cy + R * 0.5 * Math.sin(a); nodes.push({ x: nx, y: ny, d: 1, p: [cx, cy] }); grow(nx, ny, a, 1); }
  const show = (d: number) => progress(f, at("embedded hierarchies in hyperbolic space") + d * 10, 15);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.muted} strokeWidth={3} opacity={fade(f, 0, 15)} />
        {nodes.map((n, i) => <line key={`l${i}`} x1={n.p![0]} y1={n.p![1]} x2={n.x} y2={n.y} stroke={C.primary} strokeOpacity={0.5 * show(n.d)} strokeWidth={Math.max(0.6, 3 - n.d * 0.5)} />)}
        {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={Math.max(1.5, 8 - n.d * 1.4)} fill={n.d > 3 ? C.secondary : C.primary} opacity={show(n.d)} />)}
        <circle cx={cx} cy={cy} r={11} fill={C.text} opacity={fade(f, 5, 12)} />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 260, width: 380, fontSize: size.label, color: C.text, opacity: fade(f, at("animal, mammal, dog, terrier"), 15) }}>animal → mammal → dog → terrier</div>
      <div style={{ position: "absolute", left: 1400, top: 300, width: 400, fontSize: size.label, color: C.secondary, opacity: fade(f, at("exponentially more room"), 15) }}>more room near the edge</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const years = ["1850", "1900", "1990"];
  const words: [string, [number, number][], string][] = [["broadcast", [[0.2, 0.75], [0.5, 0.36], [0.6, 0.3]], C.primary], ["awful", [[0.25, 0.25], [0.4, 0.64], [0.7, 0.78]], C.secondary]];
  const anchors: [string, number, number, string][] = [["seed, sow", 0.12, 0.88, "sowing seeds"], ["radio, television", 0.82, 0.1, "radio and television"], ["awe-inspiring", 0.15, 0.12, "awe-inspiring"], ["terrible", 0.8, 0.9, "terrible"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {years.map((y, k) => (
        <div key={y} style={{ position: "absolute", left: 110 + k * 580, top: 170, width: 540, height: 560, borderRadius: 20, border: `2px solid ${C.panelBorder}`, opacity: fade(f, k * 10, 15) }}>
          <div style={{ position: "absolute", top: -50, left: 0, right: 0, textAlign: "center", fontSize: size.label, color: C.muted }}>{y}</div>
          {anchors.map(([t, x, yy, cue]) => <div key={t} style={{ position: "absolute", left: x * 540 - 70, top: yy * 560 - 20, fontSize: 30, color: C.muted, opacity: fade(f, at(cue), 15) }}>{t}</div>)}
          {words.map(([w, path, c]) => (
            <div key={w} style={{ position: "absolute", left: path[k][0] * 540 - 8, top: path[k][1] * 560 - 8, opacity: fade(f, at(w === "broadcast" ? '"Broadcast" moved' : '"Awful" moved') + k * 15, 12) }}>
              <div style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
              <div style={{ position: "absolute", left: 20, top: -12, fontSize: size.minText, color: C.text }}>{w}</div>
            </div>
          ))}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label, color: C.tertiary, opacity: fade(f, at("orthogonal Procrustes"), 15) }}>spaces aligned by a rotation: orthogonal Procrustes</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const chart = (x: number, title: string, up: boolean, a: number) => (
    <div style={{ position: "absolute", left: x, top: 220, width: 640, opacity: fade(f, a, 15) }}>
      <svg width={640} height={380}>
        <line x1={40} y1={340} x2={620} y2={340} stroke={C.muted} strokeWidth={3} /><line x1={40} y1={340} x2={40} y2={20} stroke={C.muted} strokeWidth={3} />
        <line x1={60} y1={up ? 300 : 60} x2={lerp(60, 600, progress(f, a, 30))} y2={lerp(up ? 300 : 60, up ? 60 : 300, progress(f, a, 30))} stroke={up ? C.secondary : C.primary} strokeWidth={6} />
      </svg>
      <div style={{ fontFamily: font.sans, fontSize: size.minText, color: C.text, textAlign: "center", marginTop: 14 }}>{title}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {chart(180, "frequent words → change slowly", false, at("Frequent words change meaning more slowly"))}
      {chart(1100, "many senses → change faster", true, at("words with more senses"))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontFamily: font.sans, fontSize: size.minText, color: C.muted }}>(schematic)</div>
    </div>
  );
});

const S09 = statement([{ text: "Fancier geometry ≠ better everywhere.", at: 0 }, { text: "Great for hierarchies, senses, language change", at: "They shine on specific problems", color: "primary", size: size.label + 6 }]);

export const ep14: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s06",
  recapLabels: ["One vector blurs many senses", "Clouds and hyperbolic space", "Aligned spaces show change"],
  citations: { s01: "Camacho-Collados & Pilehvar, 2018", s03: ["Reisinger & Mooney, 2010", "Huang et al., 2012", "Neelakantan et al., 2014"], s04: "SLP3, App. I (WordNet)", s05: "Vilnis & McCallum, 2015", s06: "Nickel & Kiela, 2017", s07: "Hamilton et al., 2016", s08: "Hamilton et al., 2016" },
  thumbnailWords: "Beyond One Vector",
};
