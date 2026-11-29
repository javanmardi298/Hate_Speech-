// Episode 17 · Context Changes Everything: ELMo
// s06's layer-weight bars are schematic (labeled).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, pipeline, progress, statement } from "../templates";
import { MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const split = progress(f, at("gets two different vectors"), 35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["She sat on the river bank.", "She deposited cash at the bank."].map((s, i) => (
        <div key={s} style={{ position: "absolute", left: 120, top: 220 + i * 110, fontSize: 50, color: C.text, opacity: fade(f, i * 10, 15) }}>
          {s.replace(/bank\.$/, "")}<span style={{ color: i ? C.secondary : C.primary, fontWeight: 700 }}>bank</span>.
        </div>
      ))}
      <MeaningMap at={-1000} box={{ left: 980, top: 120, width: 820, height: 700 }} points={[
        { label: "river", x: -0.8, y: 0.7, color: C.muted }, { label: "money", x: 0.8, y: -0.6, color: C.muted },
        { label: "bank (river)", x: lerp(0, -0.55, split), y: lerp(0, 0.45, split), color: C.primary },
        { label: "bank (money)", x: lerp(0.02, 0.5, split), y: lerp(0.01, -0.35, split), color: C.secondary },
      ]} />
      <div style={{ position: "absolute", left: 120, top: 560, fontSize: size.label + 6, color: C.tertiary, fontWeight: 700, opacity: fade(f, at("That's a contextual embedding"), 15) }}>a contextual embedding</div>
    </div>
  );
});

const S03 = compare(
  { title: "lookup table", items: [{ text: "one row per word", at: "a lookup table" }, { text: "same in every context", at: "the same no matter" }], color: C.muted },
  { title: "f(sentence, position)", items: [{ text: "reads the whole sentence", at: "takes the whole sentence" }, { text: "a vector for each word", at: "returns a vector for each word" }, { text: "CoVe (2017) came first", at: "CoVe", color: C.tertiary }], color: C.primary },
);

const S04 = custom((f, at) => {
  const words = ["She", "sat", "by", "the", "bank"];
  const x = (i: number) => 360 + i * 300;
  const rows: [string, number, string, string][] = [["characters", 760, C.tertiary, "from its characters"], ["→ layer 1", 600, C.primary, "One LSTM reads"], ["→ layer 2", 480, C.primary, "Each has two layers"], ["← layer 1", 360, C.secondary, "Another reads right to left"], ["← layer 2", 240, C.secondary, "Each has two layers"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {words.map((w, i) => <div key={w} style={{ position: "absolute", left: x(i) - 80, width: 160, textAlign: "center", top: 880, fontSize: size.label, color: C.text, opacity: fade(f, i * 4, 12) }}>{w}</div>)}
      {rows.map(([label, y, c, cue], r) => (
        <React.Fragment key={label}>
          <div style={{ position: "absolute", left: 60, top: y - 22, fontSize: size.minText, color: c, opacity: fade(f, at(cue), 15) }}>{label}</div>
          {words.map((_, i) => <div key={i} style={{ position: "absolute", left: x(i) - 40, top: y - 30, width: 80, height: 60, borderRadius: 12, border: `3px solid ${c}`, background: `${c}22`, opacity: fade(f, at(cue) + i * (label.startsWith("←") ? -3 : 3) + 12, 10) }} />)}
          {r > 0 && words.slice(1).map((_, i) => <div key={`a${i}`} style={{ position: "absolute", left: x(i) + 45, top: y - 3, width: 210, height: 6, background: c, opacity: 0.5 * progress(f, at(cue) + 20, 15) }} />)}
        </React.Fragment>
      ))}
    </div>
  );
});

const S05 = custom((f, at) => {
  const layers: [string, string, number][] = [["layer 0 · characters", C.tertiary, 0.2], ["layer 1", C.primary, 0.5], ["layer 2", C.secondary, 0.3]];
  const mix = at("learns its own weighted mix");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 160, fontSize: size.label + 4, color: C.text, fontWeight: 700, opacity: fade(f, 0, 15) }}>bank</div>
      {layers.map(([l, c, w], i) => (
        <React.Fragment key={l}>
          <div style={{ position: "absolute", left: 300, top: 640 - i * 150, width: 520, height: 90, borderRadius: 14, border: `3px solid ${c}`, background: `${c}22`, display: "flex", alignItems: "center", paddingLeft: 26, fontSize: size.label, color: C.text, opacity: fade(f, at("not one vector, but a stack") + i * 10, 15) }}>{l}</div>
          <div style={{ position: "absolute", left: 870, top: 666 - i * 150, fontFamily: font.mono, fontSize: 40, color: c, opacity: fade(f, mix + i * 6, 12) }}>× {w.toFixed(1)}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1150, top: 470, width: 420, height: 110, borderRadius: 16, border: `4px solid ${C.text}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, mix + 25, 15) }}>γ · Σ = one vector</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("let the task decide"), 15) }}>let the task decide the mix</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const tasks: [string, number[]][] = [["parts of speech", [0.2, 0.6, 0.2]], ["word sense", [0.1, 0.25, 0.65]]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 260, fontSize: size.label, color: C.primary, opacity: fade(f, at("lower LSTM layer"), 15) }}>layer 1 → syntax · parts of speech</div>
      <div style={{ position: "absolute", left: 200, top: 340, fontSize: size.label, color: C.secondary, opacity: fade(f, at("The top layer"), 15) }}>layer 2 → meaning · word sense</div>
      {tasks.map(([t, ws], k) => (
        <div key={t} style={{ position: "absolute", left: 1150 + k * 330, top: 260, width: 280, opacity: fade(f, at(k ? "The top layer" : "lower LSTM layer") + 10, 15) }}>
          <div style={{ height: 360, display: "flex", alignItems: "flex-end", gap: 14 }}>{ws.map((w, i) => <div key={i} style={{ width: 70, height: 340 * w * progress(f, at(k ? "The top layer" : "lower LSTM layer") + 10, 20), background: [C.tertiary, C.primary, C.secondary][i], borderRadius: "8px 8px 0 0" }} />)}</div>
          <div style={{ marginTop: 14, fontSize: size.minText, color: C.text, textAlign: "center" }}>{t}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1150, top: 720, fontSize: size.minText, color: C.muted }}>layer weights per task (schematic)</div>
    </div>
  );
});

const S07 = labels([
  { text: "questions", at: "answering questions" }, { text: "entailment", at: "textual entailment", color: C.secondary }, { text: "roles", at: "semantic roles", color: C.tertiary },
  { text: "coreference", at: "resolving coreference" }, { text: "names", at: "finding names", color: C.secondary }, { text: "sentiment", at: "and sentiment", color: C.tertiary },
], { layout: "grid", cols: 3, top: 260, notes: [{ text: "ULMFiT: fine-tune the whole model", at: "ULMFiT", color: "primary" }] });

const S08 = pipeline([{ text: "pre-train on lots of raw text", at: 0 }, { text: "reuse for many tasks", at: 15, color: C.secondary }], { notes: [{ text: "BERT · GPT · modern embedders", at: "BERT, GPT", color: "primary" }] });

const S09 = statement([{ text: "Contextual ≠ a good sentence vector.", at: 0 }, { text: "Trained to predict words, not compare sentences", at: "trained to predict words", color: "secondary", size: size.label + 6 }]);

export const ep17: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s01",
  recapLabels: ["A vector per occurrence", "ELMo: two-way LSTM LMs", "Low layers syntax, high meaning"],
  citations: { s01: "Pilehvar & Camacho-Collados, 2020", s03: ["Peters et al., 2018", "McCann et al., 2017 (CoVe)"], s04: ["Peters et al., 2018", "SLP3, Ch. 14"], s05: "Peters et al., 2018", s06: "Peters et al., 2018", s07: ["Peters et al., 2018", "Howard & Ruder, 2018"] },
  thumbnailWords: "Bank ≠ Bank",
};
