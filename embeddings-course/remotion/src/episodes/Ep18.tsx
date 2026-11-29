// Episode 18 · Transformers in One Picture: How Tokens Become Contextual Vectors
// s08's two grids show the real attention weights printed by this episode's notebook panels
// (random weights, no mask vs causal mask). s01/s06 attention lines are diagrams.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, custom, fade, formula, interpolate, inOut, lerp, progress, resolve, statement } from "../templates";
import { useCues, useEpisode } from "../lib/episode";
import { Grid } from "../motifs";
import { font, size } from "../style";

const SENT = ["The", "cup", "didn't", "fit", "in", "the", "box", "because", "it", "was", "too", "big."];
const S01 = custom((f, at) => {
  const swap = f >= at('"big" to "small"');
  const words = SENT.map((w, i) => (i === 11 && swap ? "small." : w));
  const x = (i: number) => 140 + i * 140;
  const target = swap ? 6 : 1;
  const lines = progress(f, at('what does "it" refer to'), 25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {words.map((_, i) => i !== 8 && <path key={i} d={`M ${x(8) + 40} 560 Q ${(x(8) + x(i)) / 2 + 40} ${380 - Math.abs(8 - i) * 18} ${x(i) + 40} 560`} fill="none" stroke={i === target ? C.secondary : C.muted} strokeOpacity={(i === target ? 1 : 0.25) * lines} strokeWidth={i === target ? 6 : 2} />)}
      </svg>
      {words.map((w, i) => <div key={i} style={{ position: "absolute", left: x(i), width: 120, textAlign: "center", top: 580, fontSize: size.label, color: i === 8 ? C.primary : i === target ? C.secondary : C.text, fontWeight: i === 8 || i === target ? 700 : 400, opacity: fade(f, i * 2, 10) }}>{w}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("That's attention"), 15) }}>attention: look at the whole sentence</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const toks = ["dog", "bites", "man"];
  const pos = progress(f, at("adds position information"), 25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {toks.map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 420 + i * 420, top: 260, width: 300, textAlign: "center", opacity: fade(f, i * 8, 12) }}>
          <div style={{ fontSize: size.label + 6, color: C.text }}>{t}</div>
          <div style={{ marginTop: 20, height: 70, borderRadius: 12, background: `${C.primary}55`, border: `3px solid ${C.primary}`, opacity: fade(f, at("look up a vector") + i * 6, 12) }} />
          <svg width={300} height={110} style={{ marginTop: 16, opacity: pos }}>
            <polyline fill="none" stroke={C.secondary} strokeWidth={4} points={Array.from({ length: 60 }, (_, k) => `${k * 5},${55 - 40 * Math.sin(k / (3 + i * 2) + i)}`).join(" ")} />
          </svg>
          <div style={{ fontSize: size.minText, color: C.secondary, opacity: pos }}>+ position {i + 1}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("knows nothing about order"), 15) }}>a lookup alone knows nothing about order</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const toks = ["The", "cup", "fit", "it", "big"];
  const x = (i: number) => 260 + i * 320;
  const qkv = at("projected into three new vectors");
  const w = [0.08, 0.62, 0.05, 0.15, 0.1];
  const mix = progress(f, at("becomes a weighted mix"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {toks.map((t, i) => (
        <div key={t} style={{ position: "absolute", left: x(i), top: 200, width: 200, textAlign: "center", opacity: fade(f, i * 4, 12) }}>
          <div style={{ fontSize: size.label + 2, color: i === 3 ? C.primary : C.text, fontWeight: i === 3 ? 700 : 400 }}>{t}</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 20 }}>
            {[["q", C.secondary, "A query"], ["k", C.primary, "A key"], ["v", C.tertiary, "And a value"]].map(([l, c, cue]) => <div key={l} style={{ width: 50, height: 50, borderRadius: 10, border: `3px solid ${c}`, color: c, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", opacity: fade(f, at(cue) + i * 3, 10) }}>{l}</div>)}
          </div>
          <div style={{ marginTop: 26, height: 160, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <div style={{ width: 70, height: 150 * w[i] * progress(f, at("A softmax turns them into weights"), 25), background: C.secondary, borderRadius: "8px 8px 0 0" }} />
          </div>
          <div style={{ fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, at("A softmax turns them into weights"), 12) }}>{w[i].toFixed(2)}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: mix }}>new “it” = Σ weight × value</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 840, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, qkv, 15) }}>illustrative weights</div>
    </div>
  );
});

const S05 = formula([
  { tex: "\\mathrm{softmax}\\Big(", at: 0 }, { tex: "\\frac{Q K^{\\top}}{\\sqrt{d}}", at: 8 }, { tex: "\\Big)\\, V", at: 16 },
], { parts: [
  { tex: "Q K^{\\top}", label: "match", at: "Dot products of queries", color: C.secondary },
  { tex: "\\sqrt{d}", label: "keep numbers in range", at: "square root", color: C.primary },
  { tex: "\\mathrm{softmax}", label: "turn into weights", at: "A softmax", color: C.tertiary },
  { tex: "V", label: "mix the values", at: "weighted sum of the values", color: C.text },
], notes: [{ text: "The dot product, deciding what to attend to", at: "the dot product, as a measure", color: "primary" }] });

const S06 = custom((f, at) => {
  const words = ["The", "cup", "didn't", "fit", "because", "it", "was", "big"];
  const x = (i: number) => 220 + i * 200;
  const heads: [number, number, string, string][] = [[5, 1, C.secondary, "pronouns to nouns"], [0, 1, C.primary, "neighboring words"], [2, 3, C.primary, "neighboring words"], [6, 7, C.primary, "neighboring words"], [4, 5, C.primary, "neighboring words"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {heads.map(([a, b, c, cue], i) => <path key={i} d={`M ${x(a) + 60} 520 Q ${(x(a) + x(b)) / 2 + 60} ${a === 5 ? 280 : 430} ${x(b) + 60} 520`} fill="none" stroke={c} strokeWidth={5} opacity={progress(f, at(cue), 20)} />)}
      </svg>
      {words.map((w, i) => <div key={i} style={{ position: "absolute", left: x(i), width: 120, textAlign: "center", top: 540, fontSize: size.label, color: C.text, opacity: fade(f, i * 2, 10) }}>{w}</div>)}
      <div style={{ position: "absolute", left: 220, top: 700, fontSize: size.label, color: C.secondary, opacity: fade(f, at("pronouns to the nouns"), 15) }}>head 1: pronouns → nouns</div>
      <div style={{ position: "absolute", left: 1000, top: 700, fontSize: size.label, color: C.primary, opacity: fade(f, at("neighboring words"), 15) }}>head 2: neighbours</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const stack = progress(f, at("Stack twelve"), 50);
  const n = 1 + Math.floor(stack * 11);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 360, top: 780 - i * 52, width: 600, height: 44, borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: `hsl(${175 + i * 6}, 50%, ${18 + i * 1.5}%)`, display: "flex", fontSize: 26, color: C.text, alignItems: "center", gap: 20, paddingLeft: 16, opacity: i === 0 ? fade(f, 0, 15) : 1 }}>
          {i === 0 && <>attention → + → feed-forward → +</>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 1060, top: 300, width: 700, fontSize: size.label, color: C.text, opacity: fade(f, at("residual connection"), 15) }}>residual: add the result back</div>
      <div style={{ position: "absolute", left: 1060, top: 400, width: 700, fontSize: size.label, color: C.primary, opacity: fade(f, at("Stack twelve"), 15) }}>× 12, 24, or more layers</div>
      <div style={{ position: "absolute", left: 1060, top: 500, width: 700, fontSize: size.label, color: C.secondary, opacity: fade(f, at("Those top-layer vectors"), 15) }}>top layer = contextual embeddings</div>
    </div>
  );
});

const parse = (lines: string[]) => lines.map((l) => (l.match(/-?\d*\.\d+|-?\d+\.?/g) ?? []).map(Number)).filter((r) => r.length === 6);
const S08: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const f = useCurrentFrame();
  const p = ep.handson?.panels ?? [];
  const enc = parse(p[0]?.output ?? []), dec = parse(p[1]?.output ?? []);
  const toks = ["t1", "t2", "t3", "t4", "t5", "t6"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {enc.length === 6 && <div style={{ position: "absolute", left: -120, top: 0, scale: 0.8, transformOrigin: "0 0" }}><Grid rows={toks} cols={toks} values={enc} at={0} cell={95} showValues={false} left={250} top={300} /></div>}
      {dec.length === 6 && <div style={{ position: "absolute", left: 780, top: 0, scale: 0.8, transformOrigin: "0 0", opacity: fade(f, resolve(c, "In a decoder"), 15) }}><Grid rows={toks} cols={toks} values={dec} at={resolve(c, "In a decoder")} cell={95} showValues={false} left={250} top={300} fill={C.secondary} /></div>}
      <div style={{ position: "absolute", left: 230, top: 130, fontSize: size.label + 4, color: C.primary, fontWeight: 700 }}>Encoder (BERT): all see all</div>
      <div style={{ position: "absolute", left: 1130, top: 130, fontSize: size.label + 4, color: C.secondary, fontWeight: 700, opacity: fade(f, resolve(c, "In a decoder"), 15) }}>Decoder (GPT): only earlier</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, resolve(c, "Why did Transformers replace LSTMs"), 15) }}>parallel on hardware · any two words in one step</div>
    </div>
  );
};

const S09 = statement([{ text: "Attention weights ≠ explanation.", at: 0 }, { text: "Hints, not proofs", at: "treat attention maps as hints", color: "secondary", size: size.label + 8 }]);

export const ep18: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Tokens plus positions", "Attention: query–key dot products", "Encoders both ways, decoders back"],
  citations: { s01: "Vaswani et al., 2017", s03: ["Vaswani et al., 2017", "SLP3, Ch. 7"], s04: ["Vaswani et al., 2017", "Zhang et al., d2l Ch. 11"], s05: "Vaswani et al., 2017", s06: "Vaswani et al., 2017", s07: "SLP3, Ch. 7", s08: "Vaswani et al., 2017", s09: ["Jain & Wallace, 2019", "Wiegreffe & Pinter, 2019"] },
  thumbnailWords: "Attention, Explained",
};
