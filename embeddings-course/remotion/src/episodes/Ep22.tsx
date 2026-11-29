// Episode 22 · Contrastive Learning, SimCSE and Hard Negatives
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, grid, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const pull = progress(f, at("stand close to your friend"), 40);
  const all = progress(f, at("for every person in the room"), 40);
  const people = Array.from({ length: 22 }, (_, i) => ({ x: 300 + random(`px${i}`) * 1320, y: 200 + random(`py${i}`) * 600 }));
  const me = { x: 960, y: 500 }, friend = { x: lerp(1300, 1040, pull), y: lerp(250, 470, pull) };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {people.map((p, i) => {
        const dx = p.x - me.x, dy = p.y - me.y, d = Math.hypot(dx, dy) || 1;
        const push = pull * Math.max(0, 260 - d) / d;
        const pair = all * 50 * (i % 2 ? 1 : -1);
        return <div key={i} style={{ position: "absolute", left: p.x + dx * push + pair, top: p.y + dy * push, width: 26, height: 26, borderRadius: 13, background: all > 0.3 ? (i % 2 ? C.secondary : C.tertiary) : C.muted, opacity: fade(f, i, 10) }} />;
      })}
      <div style={{ position: "absolute", left: me.x - 18, top: me.y - 18, width: 36, height: 36, borderRadius: 18, background: C.text }} />
      <div style={{ position: "absolute", left: friend.x - 18, top: friend.y - 18, width: 36, height: 36, borderRadius: 18, background: C.primary, boxShadow: `0 0 20px ${C.primary}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("contrastive learning"), 15) }}>contrastive learning</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const sims: [string, number, string][] = [["p+", 0.82, C.primary], ["p−", 0.4, C.negative], ["p−", 0.3, C.negative], ["p−", 0.2, C.negative]];
  const soft = progress(f, at("Turn those similarities into probabilities"), 30);
  const z = sims.reduce((s, [, v]) => s + Math.exp(v / 0.1), 0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {sims.map(([l, v, c], i) => {
        const p = Math.exp(v / 0.1) / z, h = lerp(v, p, soft) * 420;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 560 + i * 220, top: 720 - h, width: 140, height: h, background: c, borderRadius: "10px 10px 0 0", opacity: fade(f, at(["A positive", "And negatives", "And negatives", "And negatives"][i]) + i * 4, 12) }} />
            <div style={{ position: "absolute", left: 540 + i * 220, width: 180, textAlign: "center", top: 740, fontSize: size.label, color: C.text }}>{l}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 240, top: 420, fontSize: size.label + 6, color: C.text, opacity: fade(f, at("An anchor"), 15) }}>anchor q</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("InfoNCE"), 15) }}>{soft > 0.5 ? "after softmax: the positive should win" : "similarities"} · InfoNCE</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", fontSize: 76, color: C.text, opacity: fade(f, 0, 15) }}>
      <Tex tex={`L = -\\log \\dfrac{\\exp(\\mathrm{sim}(q, p^{+}) / \\color{${C.secondary}}{\\tau})}{\\sum_j \\exp(\\mathrm{sim}(q, p_j) / \\color{${C.secondary}}{\\tau})}`} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontSize: size.label + 4, color: C.secondary, opacity: fade(f, at("the temperature"), 15) }}>τ = temperature: small τ sharpens the softmax</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("Contrast real against noise"), 15) }}>negative sampling, grown up</div>
  </div>
));

const S05 = grid(["q1", "q2", "q3", "q4"], ["a1", "a2", "a3", "a4"], [[9, -3, -3, -3], [-3, 9, -3, -3], [-3, -3, 9, -3], [-3, -3, -3, 9]], {
  at: "Put many pairs in one training batch", showValues: false, cell: 140, top: 200,
  notes: [{ text: "diagonal = positives · the rest = free negatives", at: "every other answer in the batch", color: "primary" }, { text: "bigger batches, more negatives", at: "larger batches", color: "muted" }], notesTop: 830,
});

const S06 = custom((f, at) => {
  const unif = progress(f, at("Uniformity is exactly the cure"), 50);
  const pts = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2, cone = -Math.PI / 2 + (random(`c${i}`) - 0.5) * 0.6;
    const ang = lerp(cone, a, unif);
    return [960 + 300 * Math.cos(ang), 520 + 300 * Math.sin(ang)] as [number, number];
  });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <circle cx={960} cy={520} r={300} fill="none" stroke={C.muted} strokeWidth={3} />
        {pts.map(([x, y], i) => i % 2 === 0 && <line key={`l${i}`} x1={x} y1={y} x2={pts[i + 1][0]} y2={pts[i + 1][1]} stroke={C.primary} strokeWidth={3} opacity={fade(f, at("Alignment"), 15)} />)}
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={i % 2 ? C.secondary : C.primary} />)}
      </svg>
      <div style={{ position: "absolute", left: 140, top: 300, fontSize: size.label + 4, color: C.primary, fontWeight: 700, opacity: fade(f, at("Alignment"), 15) }}>Alignment</div>
      <div style={{ position: "absolute", left: 140, top: 380, fontSize: size.minText, color: C.text, opacity: fade(f, at("Alignment"), 15) }}>positive pairs close</div>
      <div style={{ position: "absolute", left: 1400, top: 300, fontSize: size.label + 4, color: C.secondary, fontWeight: 700, opacity: fade(f, at("And uniformity"), 15) }}>Uniformity</div>
      <div style={{ position: "absolute", left: 1400, top: 380, fontSize: size.minText, color: C.text, opacity: fade(f, at("And uniformity"), 15) }}>spread over the sphere</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("It fixes the geometry"), 15) }}>the cone from Episode 20 unfolds</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const twice = at("Feed the same sentence into the encoder twice");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 470, fontSize: size.label, color: C.text, opacity: fade(f, 0, 15) }}>“A cat sat on the mat.”</div>
      {[0, 1].map((k) => (
        <div key={k} style={{ position: "absolute", left: 720, top: 260 + k * 320, width: 420, height: 200, borderRadius: 18, border: `4px solid ${C.primary}`, opacity: fade(f, twice + k * 10, 15), display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 6, padding: 14, boxSizing: "border-box" }}>
          {Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ background: random(`d${k}${i}`) < 0.15 ? "#05080f" : `${C.primary}66`, borderRadius: 3 }} />)}
        </div>
      ))}
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <circle cx={1450} cy={470} r={14} fill={C.primary} opacity={fade(f, at("slightly different"), 12)} />
        <circle cx={1490} cy={505} r={14} fill={C.primary} opacity={fade(f, at("slightly different") + 6, 12)} />
        {[[1650, 250], [1300, 800], [1700, 760]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={C.negative} opacity={fade(f, at("as negatives"), 12)} />)}
      </svg>
      <div style={{ position: "absolute", left: 1380, top: 560, fontSize: size.minText, color: C.primary, opacity: fade(f, at("Treat those two as a positive pair"), 15) }}>positive pair (dropout noise)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("No data augmentation"), 15) }}>no labels, no augmentation</div>
    </div>
  );
});

const Card: React.FC<{ t: string; x: number; y: number; c: string; o: number }> = ({ t, x, y, c, o }) => (
  <div style={{ position: "absolute", left: x, top: y, padding: "18px 28px", borderRadius: 16, border: `3px solid ${c}`, background: C.panel, fontFamily: font.sans, fontSize: size.label, color: C.text, opacity: o, whiteSpace: "nowrap" }}>{t}</div>
);

const S08 = custom((f, at) => {
  const ent = progress(f, at("the sentence it entails is the positive"), 30), con = progress(f, at("contradicts it is a hard negative"), 30);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Card t="A man is playing a guitar." x={680} y={440} c={C.text} o={fade(f, 0, 15)} />
      <Card t="A person plays music." x={lerp(1400, 1180, ent)} y={lerp(200, 320, ent)} c={C.primary} o={fade(f, at("entails"), 15)} />
      <Card t="Nobody is playing an instrument." x={lerp(900, 1200, con)} y={lerp(640, 760, con)} c={C.negative} o={fade(f, at("contradicts"), 15)} />
      <div style={{ position: "absolute", left: 1220, top: 850, fontFamily: font.sans, fontSize: size.minText, color: C.negative, opacity: fade(f, at("hard negative"), 15) }}>hard negative</div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Card t="symptoms of a cold" x={760} y={420} c={C.secondary} o={fade(f, 0, 15)} />
    <Card t="football scores" x={180} y={160} c={C.muted} o={fade(f, at("football scores"), 15)} />
    <Card t="how to keep food cold" x={1060} y={580} c={C.negative} o={fade(f, at("how to keep food cold"), 15)} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: font.sans, fontSize: size.label, color: C.primary, opacity: fade(f, at("mine hard negatives on purpose"), 15) }}>mine hard negatives with an existing retriever</div>
  </div>
));

const S10 = custom((f, at) => {
  const flip = progress(f, at("actually correct answers"), 20);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Card t={flip > 0.5 ? "Colds cause a sore throat and a runny nose." : "hard negative"} x={flip > 0.5 ? 500 : 780} y={380} c={flip > 0.5 ? C.primary : C.negative} o={1} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontSize: size.label + 2, color: C.negative, fontWeight: 700, opacity: fade(f, at("checking candidates with a cross-encoder"), 15) }}>false negative · remove</div>
    </div>
  );
});

const S11 = statement([{ text: "Better negatives beat more negatives.", at: 0 }, { text: "Hard, correctly labeled, diverse", at: "quality matters more", color: "primary", size: size.label + 8 }]);

export const ep22: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s06",
  recapLabels: ["InfoNCE: pick the right partner", "Alignment and uniformity", "Hard negatives teach details"],
  citations: { s03: "van den Oord et al., 2018", s04: ["van den Oord et al., 2018", "Chen et al., 2020 (SimCLR)"], s05: ["Henderson et al., 2017", "sbert.net"], s06: "Wang & Isola, 2020", s07: "Gao, Yao & Chen, 2021", s08: "Gao, Yao & Chen, 2021", s10: "Qu et al., 2021 (RocketQA)" },
  thumbnailWords: "Pull, Push",
};
