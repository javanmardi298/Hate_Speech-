// LM 3 · N-gram Models, Smoothing and Infini-gram
// s01 uses the real Shakespeare bigram counts (handson panel 1: P(internet | good) = 0).
// s04/s07 bar heights are schematic (labelled where numbers appear).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { Window } from "../../motifs";
import { Dice } from "../../motifs/lm";
import { font, size } from "../../style";

const S01 = custom((f, at) => {
  const words = ["good", "grief,", "the", "internet", "is", "down"];
  const probs = ["0.0005", "0.04", "0", "0.03", "0.002"];
  const zero = at("Probability zero");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 46 }}>
        {words.map((w, i) => <div key={i} style={{ fontFamily: font.mono, fontSize: 56, color: C.text, opacity: fade(f, i * 5, 10) }}>{w}</div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", gap: 120, paddingLeft: 140 }}>
        {probs.map((p, i) => <div key={i} style={{ fontFamily: font.mono, fontSize: 34, color: p === "0" ? C.negative : C.muted, opacity: fade(f, at("meets a pair") + i * 6, 10), fontWeight: p === "0" ? 800 : 400 }}>{p}</div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at("meets a pair"), 10) }}>P(word | previous word) · Shakespeare bigrams (illustrative except the 0)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: font.mono, fontSize: 72, color: C.negative, opacity: fade(f, at("perplexity goes to infinity"), 10) }}>perplexity = ∞</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, zero + 10, 10) }}>“good internet”: never seen → probability 0</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const toks = ["the", "keys", "to", "the", "cabinet", "are"];
  const w = [at("A bigram looks"), at("a trigram, two"), at("how often did these three")];
  const size_ = f >= w[1] ? 3 : f >= w[0] ? 2 : 1;
  const name = ["unigram", "bigram", "trigram"][size_ - 1];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Window tokens={toks} start={6 - size_} size={size_} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontSize: 44, color: C.primary, opacity: fade(f, at("Markov assumption"), 12) }}>{name}: {size_ - 1} context word{size_ === 2 ? "" : "s"} + the next word</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", gap: 120, fontFamily: font.mono, fontSize: 60 }}>
        {["V", "V²", "V³"].map((v, i) => <span key={v} style={{ color: [C.primary, C.secondary, C.negative][i], opacity: fade(f, at("grows explosively") + i * 12, 10), fontSize: 54 + i * 18 }}>{v}</span>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("over a hundred trillion"), 12) }}>50,000³ ≈ 1.25 × 10¹⁴ possible trigrams</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const real = [9, 6, 4, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const a = at("pretend you saw");
  const t = progress(f, a, 30);
  const steal = progress(f, at("steal a big chunk"), 30);
  const total = real.reduce((s, x) => s + x, 0);
  const V = 16;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: font.mono, fontSize: 48, color: C.text, opacity: fade(f, a, 12) }}>(count + 1) ÷ (total + V)</div>
      <div style={{ position: "absolute", left: 260, top: 300, width: 1400, height: 500, display: "flex", alignItems: "flex-end", gap: 14 }}>
        {real.map((c, i) => {
          const p0 = c / total, p1 = (c + 1) / (total + V);
          const p = lerp(p0, p1, Math.max(t, steal));
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
              <div style={{ height: 1200 * p, background: c ? C.primary : C.secondary, borderRadius: "6px 6px 0 0" }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 260, top: 820, fontSize: 36, color: C.primary, opacity: fade(f, a, 12) }}>seen pairs</div>
      <div style={{ position: "absolute", left: 1300, top: 820, fontSize: 36, color: C.secondary, opacity: fade(f, a + 20, 12) }}>unseen: no more zeros</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 40, color: C.negative, opacity: fade(f, at("steal a big chunk"), 12) }}>too generous to the unseen ✗</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const ai = at("Interpolation always"), ab = at("Backoff uses");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 44, color: C.text, opacity: fade(f, at("borrow strength"), 12) }}>borrow strength from shorter contexts</div>
      <div style={{ position: "absolute", left: 160, top: 260, fontSize: 44, fontWeight: 700, color: C.primary, opacity: fade(f, ai, 12) }}>Interpolation</div>
      {["trigram", "bigram", "unigram"].map((n, i) => (
        <div key={n} style={{ position: "absolute", left: 160, top: 360 + i * 120, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, ai + i * 8, 10) }}>
          <div style={{ width: 220, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.primary}`, fontSize: 36, color: C.text }}>{n}</div>
          <div style={{ fontFamily: font.mono, fontSize: 40, color: C.muted }}>× λ{["₁", "₂", "₃"][i]}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 600, top: 480, fontSize: 60, color: C.muted, opacity: fade(f, ai + 30, 10) }}>→</div>
      <div style={{ position: "absolute", left: 700, top: 420, width: 60, height: 200, borderRadius: 10, background: `linear-gradient(0deg, ${C.primary} 40%, ${C.secondary} 40% 75%, ${C.tertiary} 75%)`, opacity: fade(f, ai + 30, 10) }} />
      <div style={{ position: "absolute", left: 1060, top: 260, fontSize: 44, fontWeight: 700, color: C.secondary, opacity: fade(f, ab, 12) }}>Backoff</div>
      {["trigram: 0", "bigram: 0", "unigram ✓"].map((n, i) => (
        <React.Fragment key={n}>
          <div style={{ position: "absolute", left: 1060 + i * 160, top: 360 + i * 150, width: 280, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${i === 2 ? C.primary : C.panelBorder}`, fontSize: 36, color: i === 2 ? C.text : C.muted, opacity: fade(f, ab + i * 14, 10) }}>{n}</div>
          {i < 2 && <div style={{ position: "absolute", left: 1220 + i * 160, top: 440 + i * 150, fontSize: 48, color: C.secondary, opacity: fade(f, ab + i * 14 + 8, 10) }}>↘</div>}
        </React.Fragment>
      ))}
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("Francisco\" may be"), g = at("\"Glasses\" follows");
  const pre = ["reading", "wine", "sun", "my"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["Francisco", 420, a], ["glasses", 1260, g]].map(([w, x, t]) => (
        <React.Fragment key={w as string}>
          <div style={{ position: "absolute", left: (x as number) - 150, top: 560, width: 300, padding: "18px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 44, color: C.text, opacity: fade(f, at("Kneser-Ney smoothing"), 12) }}>{w}</div>
          <div style={{ position: "absolute", left: (x as number) - 150, top: 680, width: 300, height: 26, borderRadius: 13, background: C.muted, opacity: fade(f, at("frequent"), 12) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 270, top: 300, width: 300, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.secondary}`, fontSize: 38, color: C.text, opacity: fade(f, a, 12) }}>San</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={420} y1={370} x2={420} y2={550} stroke={C.secondary} strokeWidth={4} opacity={fade(f, a + 6, 10)} />
        {pre.map((_, i) => <line key={i} x1={1010 + i * 165} y1={370} x2={1260} y2={550} stroke={C.secondary} strokeWidth={4} opacity={fade(f, g + 6 + i * 4, 10)} />)}
      </svg>
      {pre.map((p, i) => <div key={p} style={{ position: "absolute", left: 930 + i * 165, top: 300, width: 160, padding: "12px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.secondary}`, fontSize: 32, color: C.text, opacity: fade(f, g + i * 4, 10) }}>{p}</div>)}
      <div style={{ position: "absolute", left: 220, top: 760, width: 400, textAlign: "center", fontSize: 36, color: C.negative, opacity: fade(f, a + 30, 12) }}>1 context ✗</div>
      <div style={{ position: "absolute", left: 1060, top: 760, width: 400, textAlign: "center", fontSize: 36, color: C.primary, opacity: fade(f, g + 30, 12) }}>many contexts ✓</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 42, color: C.secondary, opacity: fade(f, at("continuation probability"), 12) }}>continuation probability</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("Then data got big");
  const t = progress(f, a, 60);
  const n = Math.round(lerp(1, 2000, t));
  const pts = (fn: (x: number) => number) => Array.from({ length: 30 }, (_, i) => `${300 + i * 45},${800 - fn(i / 29) * 420}`).join(" ");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 150, fontFamily: font.mono, fontSize: 56, color: C.secondary, opacity: fade(f, a, 12) }}>{n < 1000 ? `${n} billion` : `${(n / 1000).toFixed(1)} trillion`} tokens</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("Stupid Backoff"), 12) }}>
        <line x1={300} y1={820} x2={1640} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={300} y1={820} x2={300} y2={320} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts((x) => 0.55 + 0.4 * x)} fill="none" stroke={C.primary} strokeWidth={5} />
        <polyline points={pts((x) => 0.25 + 0.68 * Math.pow(x, 0.7))} fill="none" stroke={C.secondary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 320, top: 470, fontSize: 34, color: C.primary, opacity: fade(f, at("Stupid Backoff"), 12) }}>Kneser-Ney</div>
      <div style={{ position: "absolute", left: 320, top: 740, fontSize: 34, color: C.secondary, opacity: fade(f, at("Stupid Backoff"), 12) }}>Stupid Backoff</div>
      <div style={{ position: "absolute", left: 1200, top: 840, fontSize: 32, color: C.muted, opacity: fade(f, at("Stupid Backoff"), 12) }}>more data → (schematic)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("With enough data"), 12) }}>enough data → simple can be enough</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const a = at("suffix array");
  const sfx = ["… the keys to the cabinet …", "… the keys to the car …", "… the keys to the castle …", "… the keys to the city …", "… the keys to the door …"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 200, fontSize: 36, color: C.muted, opacity: fade(f, a, 12) }}>sorted suffixes of the corpus</div>
      {sfx.map((s, i) => <div key={s} style={{ position: "absolute", left: 140, top: 260 + i * 92, width: 760, padding: "14px 22px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 32, color: C.text, opacity: fade(f, a + i * 5, 10) }}>{s}</div>)}
      <div style={{ position: "absolute", left: 140, top: 760, padding: "14px 22px", borderRadius: 12, border: `3px solid ${C.secondary}`, fontFamily: font.mono, fontSize: 36, color: C.secondary, opacity: fade(f, at("longest suffix"), 12) }}>query: “… the keys to the”</div>
      <Dice tokens={[{ text: " door", p: 0.3 }, { text: " city", p: 0.25 }, { text: " car", p: 0.2 }, { text: " castle", p: 0.15 }, { text: " cabinet", p: 0.1 }]} left={1020} top={290} width={760} at={at("longest suffix") + 20} />
      <div style={{ position: "absolute", left: 1020, top: 760, fontSize: 32, color: C.muted, opacity: fade(f, at("longest suffix") + 30, 12) }}>next-word counts (illustrative)</div>
    </div>
  );
});

const S09 = custom((f, at) => {
  const open = at("still the strongest");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>N-grams aren't just history.</div>
      <div style={{ position: "absolute", left: 660, top: 330, width: 600, height: 460, borderRadius: 16, border: `4px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, 0, 15) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontSize: 40, color: C.muted }}>n-grams</div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 100, bottom: 40, borderRadius: 10, border: `3px solid ${C.muted}`, background: `${C.muted}22`, opacity: 1 - progress(f, open, 25) }} />
      </div>
      {["strongest simple baseline", "smoothing and sparsity", "data analysis"].map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 1320, top: 380 + i * 120, padding: "14px 24px", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, fontSize: 36, color: C.text, opacity: fade(f, at(["strongest simple baseline", "clearest way", "trillion-token scale"][i]), 12) }}>{t}</div>
      ))}
    </div>
  );
});

const SideBars: React.FC = () => <></>;
export const lmEp03: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s06",
  recapLabels: ["Short windows, sparse counts", "Kneser-Ney: continuation counts", "Big data, infini-gram"],
  citations: { s03: "SLP3, Ch. 3", s04: "SLP3, Ch. 3", s05: "SLP3, Ch. 3 & App. C", s06: ["Kneser & Ney, 1995", "Chen & Goodman, 1999"], s07: "Brants et al., 2007", s08: "Liu et al., 2024 (infini-gram)" },
  thumbnailWords: "Counting Words",
};
void SideBars; void notebookWith; void statement;
