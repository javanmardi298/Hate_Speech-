// Episode 19 · Inside BERT: Layers, Pooling and Probing
// s01's guess bars and s07's layer heat map are schematic (labeled); s09's numbers are not shown.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const g: [string, number][] = [["soup", 0.6], ["sauce", 0.3], ["dish", 0.15]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 58, color: C.text, opacity: fade(f, 0, 15) }}>The chef tasted the <span style={{ color: C.secondary, fontFamily: font.mono }}>[MASK]</span> and added more salt.</div>
      {g.map(([w, p], i) => {
        const a = at("Soup? Sauce?") + i * 10;
        return (
          <div key={w} style={{ position: "absolute", left: 620 + i * 240, top: 560 - 320 * p * progress(f, a, 20), width: 160, height: 320 * p * progress(f, a, 20), background: [C.primary, C.secondary, C.tertiary][i], borderRadius: "10px 10px 0 0" }}>
            <div style={{ position: "absolute", top: -50, left: 0, right: 0, textAlign: "center", fontSize: size.label, color: C.text }}>{w}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("Train on billions"), 15) }}>billions of fill-in-the-blank puzzles → BERT</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const toks = ["the", "chef", "tasted", "the", "soup", "and", "added", "salt"];
  const flip = (i: number) => (i === 1 ? "[MASK]" : i === 4 ? "[MASK]" : i === 6 ? "ran" : null);
  const t = at("Pick about fifteen percent");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 18 }}>
        {toks.map((w, i) => {
          const fl = flip(i) && f >= t + i * 4;
          return <div key={i} style={{ padding: "14px 20px", borderRadius: 12, border: `3px solid ${fl ? C.secondary : C.panelBorder}`, fontFamily: fl ? font.mono : font.sans, fontSize: size.label, color: fl ? C.secondary : C.text, opacity: fade(f, i * 3, 10) }}>{fl ? flip(i) : w}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("must recover the originals"), 15) }}>recover the originals, from both sides</div>
      <div style={{ position: "absolute", left: 360, top: 560, width: 1200, padding: "26px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.tertiary}`, fontSize: size.label, color: C.text, opacity: fade(f, at("next-sentence prediction"), 15) }}>segment A <span style={{ fontFamily: font.mono, color: C.tertiary }}>[SEP]</span> segment B → is next / not next</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("RoBERTa"), 15) }}>RoBERTa: the second task wasn't needed</div>
    </div>
  );
});

const S04 = compare(
  { title: "BERT-base", items: [{ text: "12 layers", at: "twelve layers" }, { text: "768 numbers", at: "seven hundred and sixty-eight" }, { text: "110M parameters", at: "seven hundred and sixty-eight" }], color: C.primary },
  { title: "BERT-large", items: [{ text: "24 layers", at: "twenty-four layers" }, { text: "1,024 numbers", at: "one thousand and twenty-four" }, { text: "340M parameters", at: "one thousand and twenty-four" }], color: C.secondary },
  { notes: [{ text: "about 30,000 WordPiece tokens", at: "thirty thousand WordPiece", color: "muted" }] },
);

const S05 = custom((f, at) => {
  const toks = ["[CLS]", "the", "chef", "tasted", "the", "soup", "[SEP]"];
  const grow = progress(f, at("at every layer"), 50);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {toks.map((t, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 300 + i * 200, width: 160, textAlign: "center", top: 860, fontSize: size.minText, color: i === 0 ? C.secondary : C.text, fontFamily: t.startsWith("[") ? font.mono : font.sans }}>{t}</div>
          {Array.from({ length: Math.round(13 * grow) }).map((_, l) => <div key={l} style={{ position: "absolute", left: 330 + i * 200, top: 810 - l * 50, width: 100, height: 40, borderRadius: 8, background: i === 0 && l === 12 && f >= at("called CLS") ? C.secondary : `hsl(${175 + l * 5}, 45%, ${20 + l * 2}%)` }} />)}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1720, top: 170, width: 180, fontSize: size.minText, color: C.muted }}>13 layers</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("tempting to treat it"), 15) }}>tempting: “the sentence embedding”?</div>
    </div>
  );
});

const S06 = labels([
  { text: "take the CLS vector", at: "take the CLS vector" }, { text: "average all token vectors", at: "average all the token vectors", color: C.secondary }, { text: "maximum per dimension", at: "take a maximum", color: C.tertiary },
  { text: "last layer", at: "Which layer?" }, { text: "second-to-last", at: { after: "Which layer?", by: 10 }, color: C.secondary }, { text: "last four combined", at: "combining the last four layers", color: C.tertiary, mark: "combining the last four layers" },
], { layout: "grid", cols: 3, top: 260 });

const S07 = custom((f, at) => {
  const props = ["parts of speech", "syntax", "relations between phrases"];
  const peak = [2, 6, 9];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {props.map((p, r) => (
        <div key={p} style={{ position: "absolute", left: 160, top: 300 + r * 130, display: "flex", alignItems: "center", opacity: fade(f, at(["parts of speech in lower", "syntax in the middle", "further up"][r]), 15) }}>
          <div style={{ width: 460, fontSize: size.label, color: C.text, textAlign: "right", paddingRight: 30 }}>{p}</div>
          {Array.from({ length: 12 }).map((_, l) => <div key={l} style={{ width: 90, height: 100, marginRight: 6, borderRadius: 8, background: C.primary, opacity: 0.12 + 0.85 * Math.exp(-((l - peak[r]) ** 2) / 6) }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 650, top: 700, fontSize: size.minText, color: C.muted }}>layer 1 → 12 (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 180, fontSize: size.label, color: C.secondary, opacity: fade(f, at("Researchers answer with probes"), 15) }}>probe: a small classifier on frozen vectors</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const words = ["the", "chef", "tasted", "the", "soup"];
  const x = (i: number) => 400 + i * 260;
  const arcs: [number, number][] = [[1, 0], [2, 1], [2, 4], [4, 3]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {arcs.map(([a, b], i) => <path key={i} d={`M ${x(a) + 50} 500 Q ${(x(a) + x(b)) / 2 + 50} ${500 - Math.abs(a - b) * 90} ${x(b) + 50} 500`} fill="none" stroke={C.secondary} strokeWidth={4} opacity={progress(f, at("structural probe") + i * 8, 20)} />)}
      </svg>
      {words.map((w, i) => <div key={i} style={{ position: "absolute", left: x(i), width: 100, textAlign: "center", top: 520, fontSize: size.label, color: C.text }}>{w}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("distances between word vectors approximate"), 15) }}>vector distances ≈ tree distances</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("A Primer in BERTology"), 15) }}>“A Primer in BERTology”</div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["A man is playing a guitar. / A person plays guitar.", "paraphrase"], ["A man is playing a guitar. / The stock market fell.", "unrelated"]].map(([p, t], i) => (
      <div key={t} style={{ position: "absolute", left: 200, top: 250 + i * 200, display: "flex", alignItems: "center", gap: 40, opacity: fade(f, i * 12, 15) }}>
        <div style={{ width: 1000, fontSize: size.label, color: C.text }}>{p}</div>
        <div style={{ width: 300, height: 30, borderRadius: 15, background: C.panelBorder }}><div style={{ width: `${(i ? 82 : 88) * progress(f, at("compare sentences with cosine"), 25)}%`, height: "100%", borderRadius: 15, background: C.negative }} /></div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.label + 2, color: C.negative, opacity: fade(f, at("The results are poor"), 15) }}>raw BERT: both pairs look similar</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("averaging GloVe vectors"), 15) }}>worse than averaged GloVe on similarity benchmarks</div>
  </div>
));

const S10 = statement([{ text: "Raw CLS ≠ a sentence embedding.", at: 0 }, { text: "Useful after training for your task", at: "becomes useful after", color: "primary", size: size.label + 8 }]);

export const ep19: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Masked language modeling", "A vector per token per layer", "Raw BERT: poor for similarity"],
  citations: { s01: "Devlin et al., 2019", s03: ["Devlin et al., 2019", "Liu et al., 2019 (RoBERTa)"], s04: ["Devlin et al., 2019", "Zhang et al., d2l 15.8"], s05: "SLP3, Ch. 9", s06: "Devlin et al., 2019", s07: "Tenney, Das & Pavlick, 2019", s08: ["Hewitt & Manning, 2019", "Rogers et al., 2020"], s09: "Reimers & Gurevych, 2019" },
  thumbnailWords: "Inside BERT",
};
