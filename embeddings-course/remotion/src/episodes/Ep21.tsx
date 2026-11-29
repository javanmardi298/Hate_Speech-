// Episode 21 · Sentence-BERT: Siamese Networks for Similarity
// s06's bars are qualitative (the VISUAL line asks for qualitative heights only; no numbers shown).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, lerp, pipeline, progress } from "../templates";
import { Dial } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const h = Math.round(65 * progress(f, at("about fifty million comparisons"), 60));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 240 + i * 6, top: 260 + i * 6, width: 380, height: 240, borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, i, 10) }} />)}
      <div style={{ position: "absolute", left: 270, top: 560, fontSize: size.label, color: C.text, opacity: fade(f, 10, 15) }}>10,000 sentences</div>
      <div style={{ position: "absolute", left: 900, top: 300, fontSize: size.label + 4, color: C.text, opacity: fade(f, at("about fifty million comparisons"), 15) }}>pairs to compare: about 50 million</div>
      <div style={{ position: "absolute", left: 900, top: 400, fontFamily: font.mono, fontSize: 70, color: C.negative, opacity: fade(f, at("about fifty million comparisons"), 15) }}>≈ {h} hours</div>
      <div style={{ position: "absolute", left: 900, top: 540, fontFamily: font.mono, fontSize: 70, color: C.primary, opacity: fade(f, at("about five seconds"), 15) }}>≈ 5 seconds</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const bi = at("A bi-encoder encodes");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 120, top: 150, width: 760, textAlign: "center", fontSize: size.label + 2, color: C.secondary, fontWeight: 700, opacity: fade(f, 0, 15) }}>cross-encoder</div>
      <div style={{ position: "absolute", left: 200, top: 260, width: 600, padding: "18px 0", textAlign: "center", borderRadius: 14, border: `2px solid ${C.panelBorder}`, fontSize: size.minText, color: C.text, opacity: fade(f, 5, 15) }}>sentence A + sentence B</div>
      <div style={{ position: "absolute", left: 300, top: 400, width: 400, height: 200, borderRadius: 18, border: `4px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, 10, 15) }}>BERT</div>
      <div style={{ position: "absolute", left: 200, top: 660, width: 600, textAlign: "center", fontFamily: font.mono, fontSize: 50, color: C.secondary, opacity: fade(f, at("it produces a score"), 15) }}>score 0.91</div>
      <div style={{ position: "absolute", left: 200, top: 760, width: 600, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("a million times"), 15) }}>accurate · a million runs per query</div>
      <div style={{ position: "absolute", left: 1040, top: 150, width: 760, textAlign: "center", fontSize: size.label + 2, color: C.primary, fontWeight: 700, opacity: fade(f, bi, 15) }}>bi-encoder</div>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 1080 + i * 360, top: 300, width: 300, height: 180, borderRadius: 18, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text, opacity: fade(f, bi + 8 + i * 6, 15) }}>BERT → {i ? "v" : "u"}</div>)}
      {f >= bi + 20 && <Dial value={0.72} at={bi + 25} cx={1420} cy={720} r={110} label="cos" />}
      <div style={{ position: "absolute", left: 1040, top: 880, width: 760, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("in milliseconds"), 15) }}>store vectors once · milliseconds per query</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[0, 1].map((i) => (
      <React.Fragment key={i}>
        <div style={{ position: "absolute", left: 300 + i * 500, top: 220, width: 320, height: 240, borderRadius: 18, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, i * 6, 15) }}>BERT</div>
        <div style={{ position: "absolute", left: 300 + i * 500, top: 500, width: 320, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("pooled into one vector"), 15) }}>mean pooling → {i ? "v" : "u"}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 660, top: 300, fontSize: 64, opacity: fade(f, at("share every weight"), 15) }}>🔗</div>
    <div style={{ position: "absolute", left: 1220, top: 300, padding: "16px 24px", borderRadius: 14, border: `3px solid ${C.tertiary}`, background: C.panel, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, at("plus their element-wise difference"), 15) }}>u, v, |u − v|</div>
    <div style={{ position: "absolute", left: 1220, top: 430, fontSize: size.label, color: C.text, opacity: fade(f, at("small classifier"), 15) }}>→ entails / contradicts / neutral</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("Siamese network"), 15) }}>Siamese: two copies, shared weights</div>
  </div>
));

const S05 = custom((f, at) => {
  const nudge = progress(f, at("directly adjusts the cosine"), 40);
  const trip = progress(f, at("triplet version"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Dial value={lerp(0.3, 0.8, nudge)} from={lerp(0.3, 0.8, nudge)} at={-100} cx={560} cy={560} r={160} label="cos" />
      <div style={{ position: "absolute", left: 360, top: 700, width: 400, textAlign: "center", fontSize: size.minText, color: C.secondary, opacity: fade(f, at("human similarity scores"), 15) }}>target: human score 0.8</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: fade(f, at("triplet version"), 15) }}>
        <circle cx={1400} cy={500} r={16} fill={C.text} />
        <circle cx={lerp(1650, 1520, trip)} cy={lerp(360, 430, trip)} r={16} fill={C.primary} />
        <circle cx={lerp(1500, 1700, trip)} cy={lerp(640, 700, trip)} r={16} fill={C.negative} />
      </svg>
      <div style={{ position: "absolute", left: 1280, top: 520, fontSize: size.minText, color: C.text, opacity: fade(f, at("triplet version"), 15) }}>anchor</div>
      <div style={{ position: "absolute", left: 1560, top: 380, fontSize: size.minText, color: C.primary, opacity: fade(f, at("triplet version"), 15) }}>positive</div>
      <div style={{ position: "absolute", left: 1600, top: 730, fontSize: size.minText, color: C.negative, opacity: fade(f, at("triplet version"), 15) }}>negative</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("the classifier is thrown away"), 15) }}>cosine now means similarity in meaning</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const models: [string, number][] = [["averaged GloVe", 0.45], ["BERT CLS", 0.25], ["BERT mean", 0.4], ["InferSent", 0.55], ["Universal Sentence Encoder", 0.6], ["SBERT", 0.85]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {models.map(([m, h], i) => (
        <React.Fragment key={m}>
          <div style={{ position: "absolute", left: 230 + i * 250, top: 720 - 440 * h * progress(f, at("clearly beat") + i * 5, 20), width: 150, height: 440 * h * progress(f, at("clearly beat") + i * 5, 20), background: i === 5 ? C.primary : C.muted, borderRadius: "10px 10px 0 0" }} />
          <div style={{ position: "absolute", left: 180 + i * 250, width: 250, top: 740, textAlign: "center", fontSize: 30, color: C.text }}>{m}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 230, top: 160, fontSize: size.minText, color: C.muted }}>semantic similarity benchmarks (qualitative)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("sentence-transformers library"), 15) }}>released as the sentence-transformers library</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 260, top: 240, padding: "26px 40px", borderRadius: 18, border: `4px solid ${C.secondary}`, fontSize: size.label + 2, color: C.text, opacity: fade(f, 0, 15) }}>English teacher</div>
    <div style={{ position: "absolute", left: 260, top: 560, padding: "26px 40px", borderRadius: 18, border: `4px solid ${C.primary}`, fontSize: size.label + 2, color: C.text, opacity: fade(f, at("multilingual student"), 15) }}>multilingual student</div>
    {["The cat sleeps.", "Die Katze schläft."].map((s, i) => <div key={s} style={{ position: "absolute", left: 900, top: 520 + i * 90, fontSize: size.label, color: i ? C.tertiary : C.text, opacity: fade(f, at("for its translations") - 20 + i * 15, 15) }}>{s}</div>)}
    <div style={{ position: "absolute", left: 1450, top: 260, width: 24, height: 24, borderRadius: 12, background: C.secondary, opacity: fade(f, at("reproduce the English teacher's vector"), 15) }} />
    <div style={{ position: "absolute", left: 1350, top: 300, width: 224, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("reproduce the English teacher's vector"), 15) }}>teacher's vector</div>
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>{[0, 1].map((i) => <line key={i} x1={1250} y1={545 + i * 90} x2={lerp(1250, 1460, progress(f, at("land in the same place"), 30))} y2={lerp(545 + i * 90, 272, progress(f, at("land in the same place"), 30))} stroke={i ? C.tertiary : C.primary} strokeWidth={4} />)}</svg>
  </div>
));

const S08 = pipeline([{ text: "all documents", at: 0, color: C.muted }, { text: "bi-encoder → 100", at: "quickly pulls the top hundred" }, { text: "cross-encoder → 10", at: "carefully re-ranks", color: C.secondary }], { notes: [{ text: "Bi-encoder for recall. Cross-encoder for precision.", at: "In practice, you combine them", color: "primary", size: size.label + 6 }] });

export const ep21: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08 },
  keyScene: "s04",
  recapLabels: ["Cross-encoders: accurate, slow", "Bi-encoders: reusable vectors", "SBERT made cosine meaningful"],
  citations: { s01: "Reimers & Gurevych, 2019", s03: ["Reimers & Gurevych, 2019", "Humeau et al., 2020"], s04: "Reimers & Gurevych, 2019", s05: ["Reimers & Gurevych, 2019", "Cer et al., 2017 (STS-B)"], s06: ["Reimers & Gurevych, 2019", "sbert.net"], s07: "Reimers & Gurevych, 2020", s08: "sbert.net" },
  thumbnailWords: "Sentence-BERT",
};
