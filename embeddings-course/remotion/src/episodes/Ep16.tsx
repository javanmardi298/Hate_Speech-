// Episode 16 · Sentence Embeddings Before Transformers
// s01's cosine of 1.0 is exact (same words → same average); s04's weight bars are illustrative of SIF weights.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, network, progress, statement } from "../templates";
import { Dial } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const avg = progress(f, at("averaging word vectors"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["The dog bit the man.", "The man bit the dog."].map((s, i) => <div key={s} style={{ position: "absolute", left: lerp(i ? 1000 : 260, 660, avg), width: 600, textAlign: "center", top: lerp(260, i ? 250 : 160, avg), fontSize: 56, color: i ? C.secondary : C.primary }}>{s}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontFamily: font.mono, fontSize: 40, color: C.muted, opacity: fade(f, at("averaging word vectors") + 30, 15) }}>{"{ the, dog, bit, the, man }"} → one average</div>
      {f >= at("they become identical") - 5 && <Dial value={1} at={at("they become identical")} cx={960} cy={720} r={150} label="cos" />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label + 2, color: C.negative, opacity: fade(f, at("Very different news"), 15) }}>same vector, very different news</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const words = ["a", "cat", "is", "sitting", "on", "the", "mat"];
  const freq = [true, false, true, false, true, true, false];
  const sif = progress(f, at("smooth inverse frequency"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", gap: 30 }}>
        {words.map((w, i) => (
          <div key={i} style={{ textAlign: "center", opacity: fade(f, i * 5, 12) }}>
            <div style={{ height: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
              <div style={{ width: 70, height: (freq[i] ? lerp(280, 30, sif) : lerp(140, 240, sif)), background: freq[i] ? C.secondary : C.primary, borderRadius: "8px 8px 0 0" }} />
            </div>
            <div style={{ marginTop: 12, fontSize: size.label, color: C.text }}>{w}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("pull the average around") - 10, 15) * (1 - sif) }}>frequent words dominate the average</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.label + 2, color: C.primary, opacity: sif }}>SIF: frequent words weigh little (illustrative)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontSize: size.label, color: C.tertiary, opacity: fade(f, at("remove the single direction"), 15) }}>then remove the shared direction</div>
    </div>
  );
});

const S04 = statement([{ text: "“A Simple but Tough-to-Beat Baseline”", at: 0, size: size.heading - 6 }, { text: "Beat far more complex models", at: "beat far more complex", color: "primary", size: size.label + 8 }]);

const S05 = custom((f, at) => {
  const ctx = ["the", "cat", "on", "mat"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {ctx.map((w, i) => <div key={w} style={{ position: "absolute", left: 300 + i * 200, top: 260, padding: "14px 22px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: size.label, color: C.text, opacity: fade(f, i * 5, 12) }}>{w}</div>)}
      <div style={{ position: "absolute", left: 1150, top: 260, padding: "14px 22px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: size.label, color: C.secondary, fontWeight: 700, opacity: fade(f, at("Every paragraph gets its own ID"), 12) }}>¶42</div>
      <div style={{ position: "absolute", left: 760, top: 560, padding: "18px 40px", borderRadius: 16, border: `3px solid ${C.tertiary}`, fontSize: size.label + 4, color: C.text, opacity: fade(f, at("joins the context when predicting"), 12) }}>predict: “sat”</div>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {[...ctx.map((_, i) => 360 + i * 200), 1200].map((x, i) => <line key={i} x1={x} y1={330} x2={lerp(x, 930, progress(f, at("joins the context when predicting"), 25))} y2={lerp(330, 560, progress(f, at("joins the context when predicting"), 25))} stroke={i === 4 ? C.secondary : C.primary} strokeWidth={3} opacity={0.7} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("hard to reproduce"), 15) }}>doc2vec: strong, but sensitive to settings</div>
    </div>
  );
});

const S06 = network([
  { label: "previous sentence", nodes: 3, at: "generate the sentences before", color: C.secondary },
  { label: "encoder", nodes: 1, at: "Encode a sentence" },
  { label: "next sentence", nodes: 3, at: "and after it", color: C.secondary },
], { notes: [{ text: "Skip-Thought: skip-gram for sentences", at: "applied the skip-gram idea", color: "primary" }] });

const S07 = custom((f, at) => {
  const comb = at("a small classifier looks at their vectors");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["premise", "hypothesis"].map((s, i) => (
        <React.Fragment key={s}>
          <div style={{ position: "absolute", left: 150, top: 220 + i * 260, fontSize: size.label, color: C.text, opacity: fade(f, at("Given two sentences") + i * 8, 12) }}>{s}</div>
          <div style={{ position: "absolute", left: 470, top: 190 + i * 260, width: 300, height: 110, borderRadius: 16, border: `3px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.minText, color: C.text, opacity: fade(f, 0, 15) }}>BiLSTM ⇄</div>
          <div style={{ position: "absolute", left: 830, top: 220 + i * 260, fontSize: size.label + 6, color: i ? C.secondary : C.primary, fontWeight: 700, opacity: fade(f, 10, 12) }}>{i ? "v" : "u"}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 960, top: 340, padding: "16px 24px", borderRadius: 14, background: C.panel, border: `3px solid ${C.tertiary}`, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, comb, 15) }}>u, v, |u − v|, u × v</div>
      {["entails", "contradicts", "neutral"].map((o, i) => <div key={o} style={{ position: "absolute", left: 1560, top: 260 + i * 100, fontSize: size.label, color: [C.primary, C.negative, C.muted][i], opacity: fade(f, comb + 15 + i * 6, 12) }}>{o}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("two sentences through one shared encoder"), 15) }}>two sentences, one shared encoder → Sentence-BERT</div>
    </div>
  );
});

const S08 = compare(
  { title: "Transformer version", items: [{ text: "more accurate", at: "a Transformer-based one" }], color: C.primary },
  { title: "Deep averaging version", items: [{ text: "faster", at: "deep averaging network" }], color: C.secondary },
);

const S09 = labels([{ text: "SentEval", at: 0, color: C.tertiary }, { text: "frozen vectors → small classifiers", at: "trains simple classifiers" }, { text: "many tasks", at: "across many tasks", color: C.secondary }], { big: true, top: 320 });

const S10 = statement([{ text: "Similar topic ≠ same meaning.", at: 0 }, { text: "Test order, negation and numbers", at: "word order, negation and numbers", color: "secondary", size: size.label + 8 }]);

export const ep16: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s07",
  recapLabels: ["Averages: a strong baseline", "doc2vec: a vector per document", "Trained encoders, e.g. InferSent"],
  citations: { s03: "Arora, Liang & Ma, 2017", s04: "Arora, Liang & Ma, 2017", s05: ["Le & Mikolov, 2014", "Lau & Baldwin, 2016"], s06: "Kiros et al., 2015", s07: ["Conneau et al., 2017", "Bowman et al., 2015"], s08: "Cer et al., 2018", s09: "Conneau & Kiela, 2018" },
  thumbnailWords: "Sentence Vectors",
};
