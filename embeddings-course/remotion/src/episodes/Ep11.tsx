// Episode 11 · The Geometry of Meaning: Analogies and Their Limits
// s06 uses the real GloVe-100 output of this episode's panel (king 0.855, queen 0.783, nothing excluded).
// s03/s04/s08/s10 are diagrams (hand-placed points), s07's bars are schematic (labeled).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, labels, lerp, progress, statement } from "../templates";
import { Arrow } from "../motifs";
import { font, size } from "../style";

const Word: React.FC<{ x: number; y: number; t: string; o: number; c?: string }> = ({ x, y, t, o, c = C.text }) => (
  <>
    <div style={{ position: "absolute", left: x - 10, top: y - 10, width: 20, height: 20, borderRadius: 10, background: C.primary, opacity: o, boxShadow: `0 0 14px ${C.primary}` }} />
    <div style={{ position: "absolute", left: x + 18, top: y - 30, fontFamily: font.sans, fontSize: size.label, color: c, opacity: o, whiteSpace: "nowrap" }}>{t}</div>
  </>
);

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", fontSize: 92, color: C.text }}>
    <div style={{ display: "flex", gap: 26, alignItems: "center" }}>
      {["\\text{king}", "-\\ \\text{man}", "+\\ \\text{woman}", "\\approx"].map((t, i) => <span key={i} style={{ opacity: fade(f, at(["King", "minus man", "plus woman", "equals"][i]), 12) }}><Tex tex={t} /></span>)}
      <span style={{ color: C.primary, opacity: fade(f, at("queen"), 15), textShadow: `0 0 24px ${C.primary}` }}><Tex tex="\text{queen}" /></span>
      <span style={{ color: C.negative, fontFamily: font.sans, fontSize: 70, opacity: fade(f, at("widely misunderstood"), 15) }}>?</span>
    </div>
  </div>
));

const S03 = custom((f, at) => {
  const pts = { man: [520, 700], woman: [620, 420], king: [1180, 740], queen: [1280, 460] } as Record<string, [number, number]>;
  const arith = at("Start at");
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {Object.entries(pts).map(([w, [x, y]], i) => <Word key={w} x={x} y={y} t={w} o={fade(f, i * 6, 15)} />)}
      <Arrow from={pts.man} to={pts.woman} growAt={at('arrow from "man" to "woman"')} color={C.secondary} />
      <Arrow from={pts.king} to={pts.queen} growAt={at('from "king" to "queen"')} color={C.secondary} />
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={pts.king[0]} y1={pts.king[1]} x2={lerp(pts.king[0], pts.queen[0] + 18, progress(f, arith, 40))} y2={lerp(pts.king[1], pts.queen[1] + 12, progress(f, arith, 40))} stroke={C.tertiary} strokeWidth={4} strokeDasharray="10 8" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 870, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("Very often, it's"), 15) }}>nearest word to the landing point: queen</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const pairs: [string, string, [number, number], [number, number], string][] = [
    ["France", "Paris", [260, 360], [420, 220], "Countries and their capitals"], ["Italy", "Rome", [300, 620], [460, 480], "Countries and their capitals"],
    ["walk", "walked", [820, 380], [1000, 300], "past tenses"], ["swim", "swam", [860, 640], [1040, 560], "past tenses"],
    ["big", "bigger", [1380, 360], [1560, 420], "comparatives"], ["small", "smaller", [1380, 640], [1560, 700], "comparatives"],
  ];
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {pairs.map(([a, b, p, q, cue], i) => {
        const t0 = at(cue) + (i % 2) * 10;
        return (
          <React.Fragment key={a}>
            <Word x={p[0]} y={p[1]} t={a} o={fade(f, t0, 12)} />
            <Word x={q[0]} y={q[1]} t={b} o={fade(f, t0 + 8, 12)} />
            <Arrow from={p} to={q} growAt={t0 + 8} color={C.secondary} width={4} />
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 2, color: C.primary, opacity: fade(f, at("Why would that happen"), 15) }}>vectors approximate PMI → consistent differences</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const cards = ["Athens : Greece :: Oslo : ?", "good : better :: rough : ?"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {cards.map((c, i) => <div key={c} style={{ position: "absolute", left: 560, top: 230 + i * 170, width: 800, padding: "30px 0", textAlign: "center", borderRadius: 20, background: C.panel, border: `3px solid ${i ? C.secondary : C.primary}`, fontSize: 50, color: C.text, opacity: fade(f, i * 15, 15), rotate: `${(i ? 2 : -2) * (1 - progress(f, i * 15, 20))}deg` }}>{c}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: font.mono, fontSize: 64, color: C.text, opacity: fade(f, at("nineteen thousand"), 15) }}>19,544 questions</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("single closest word"), 15) }}>a point only if the closest word is exactly right</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const rows: [string, string, boolean][] = [["king", "0.855", true], ["queen", "0.783", false], ["monarch", "", false]];
  return (
    <div style={{ position: "absolute", left: 560, top: 220, fontFamily: font.sans }}>
      <div style={{ fontSize: size.label, color: C.muted, marginBottom: 30, opacity: fade(f, 0, 15) }}>closest to king − man + woman (GloVe-100)</div>
      {rows.map(([w, s, ex], i) => (
        <div key={w} style={{ display: "flex", alignItems: "center", gap: 36, height: 110, fontSize: 60, opacity: fade(f, 10 + i * 10, 15) }}>
          <span style={{ color: C.muted, width: 60 }}>{i + 1}.</span>
          <span style={{ color: ex && f >= at("not allowed as answers") ? C.muted : C.text, textDecoration: ex && f >= at("not allowed as answers") ? "line-through" : undefined, width: 300 }}>{w}</span>
          <span style={{ fontFamily: font.mono, color: C.primary, width: 200 }}>{s}</span>
          {ex && <span style={{ fontSize: size.label, color: C.negative, opacity: fade(f, at("not allowed as answers"), 12) }}>excluded</span>}
        </div>
      ))}
      <div style={{ marginTop: 40, fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("The offset is small"), 15) }}>the offset is small; queen is already a neighbour of king</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const cats = ["capitals", "plurals", "tenses", "gender"], full = [0.8, 0.75, 0.7, 0.8], short = [0.55, 0.6, 0.35, 0.5];
  const x0 = 340, y0 = 700, H = 420;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {cats.map((c, i) => {
        const t = progress(f, i * 6, 20), ts = progress(f, at("skipping the subtraction") + i * 6, 20);
        const gx = x0 + i * 320;
        return (
          <React.Fragment key={c}>
            <div style={{ position: "absolute", left: gx, top: y0 - full[i] * H * t, width: 90, height: full[i] * H * t, background: C.primary, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", left: gx + 105, top: y0 - short[i] * H * ts, width: 90, height: short[i] * H * ts, background: C.secondary, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", left: gx - 20, width: 240, top: y0 + 20, textAlign: "center", fontSize: size.minText, color: C.text }}>{c}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: x0, top: 170, display: "flex", gap: 40, fontSize: size.minText }}><span style={{ color: C.primary }}>■ full method</span><span style={{ color: C.secondary }}>■ shortcut</span><span style={{ color: C.muted }}>(schematic)</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", fontSize: size.label, color: C.tertiary, opacity: fade(f, at("three-cos-mul"), 15) }}>3CosMul: multiply instead of add</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const arrows: [[number, number], [number, number], string][] = [[[300, 300], [520, 450], "part of"], [[900, 860], [760, 720], "part of"], [[1300, 300], [1520, 260], "opposite of"], [[1250, 650], [1180, 820], "opposite of"], [[500, 700], [380, 860], "opposite of"]];
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {arrows.map(([a, b, l], i) => <React.Fragment key={i}><Arrow from={a} to={b} growAt={i * 8} color={i < 2 ? C.secondary : C.tertiary} width={4} /><div style={{ position: "absolute", left: b[0] + 10, top: b[1] - 20, fontFamily: font.sans, fontSize: size.minText, color: C.muted, opacity: fade(f, i * 8 + 20, 12) }}>{l}</div></React.Fragment>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: font.sans, fontSize: size.heading - 6, fontWeight: 600, color: C.text, opacity: fade(f, 20, 15) }}>Not every relation is a direction.</div>
    </div>
  );
});

const S09 = statement([{ text: "man : programmer :: woman : ?", at: 0, color: "text" }, { text: "⚠ biases learned from text", at: "social biases", color: "negative", size: size.label + 8 }]);

const S10 = custom((f, at) => {
  const pairs = ["he–she", "king–queen", "actor–actress", "uncle–aunt"];
  const avg = at("average their differences");
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {pairs.map((p, i) => {
        const a: [number, number] = [300, 260 + i * 140], b: [number, number] = [520, 210 + i * 140 + (i % 2 ? 20 : -10)];
        return <React.Fragment key={p}><Arrow from={a} to={b} growAt={at(["\"he\" and \"she\"", "\"king\" and \"queen\"", "\"actor\" and \"actress\"", "average their differences"][i]) - (i === 3 ? 20 : 0)} color={C.secondary} width={4} /><div style={{ position: "absolute", left: 560, top: b[1] - 24, fontFamily: font.sans, fontSize: size.minText, color: C.text, opacity: fade(f, i * 8, 12) }}>{p}</div></React.Fragment>;
      })}
      <Arrow from={[1050, 560]} to={[1550, 470]} growAt={avg + 15} color={C.primary} width={9} label="average direction" />
    </div>
  );
});

const S11 = statement([{ text: "A party trick, not a proof.", at: 0 }, { text: "Some regularities exist; that's all", at: "some regularities exist", color: "primary", size: size.label + 8 }]);

export const ep11: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s03",
  recapLabels: ["Relations as rough directions", "The test excludes the inputs", "Analogies ≠ usefulness"],
  citations: { s03: "Mikolov, Yih & Zweig, 2013c", s04: ["Mikolov et al., 2013c", "Gladkova et al., 2016"], s05: "Mikolov et al., 2013a", s06: ["Nissim et al., 2020", "Zhang et al., d2l 15.7"], s07: ["Linzen, 2016", "Levy & Goldberg, 2014"], s09: "Nissim et al., 2020" },
  thumbnailWords: "Word Arithmetic?",
};
