// Episode 10 · Subwords: fastText, BPE, WordPiece and SentencePiece
// Choice: s08 uses a short Japanese sentence written for the episode ("今日は天気がいい", "the weather is nice today").
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const Tile: React.FC<{ t: string; c?: string; o?: number }> = ({ t, c = C.primary, o = 1 }) => (
  <span style={{ display: "inline-block", padding: "10px 18px", margin: 6, borderRadius: 12, border: `3px solid ${c}`, background: `${c}22`, fontFamily: font.mono, fontSize: 46, color: C.text, opacity: o }}>{t}</span>
);

const split = (word: string, pieces: string[], y: number, at: number, f: number, c: string = C.primary) => {
  const t = progress(f, at, 25);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center" }}>
      <div style={{ fontFamily: font.sans, fontSize: 64, color: C.text, opacity: 1 - t, height: t > 0.99 ? 0 : undefined }}>{word}</div>
      <div style={{ opacity: t, gap: lerp(0, 18, t) }}>{pieces.map((p, i) => <Tile key={i} t={p} c={i % 2 ? C.secondary : c} />)}</div>
    </div>
  );
};

const S01 = custom((f, at) => {
  const words = ["unfriendliness", "Brexiteer", "recieve", "Zoom-call"];
  const stamp = at("new words, rare names and typos");
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 40, fontFamily: font.sans }}>
      {words.map((w, i) => (
        <div key={w} style={{ display: "flex", alignItems: "center", gap: 40, opacity: fade(f, i === 0 ? 0 : stamp - 20 + i * 8, 15) }}>
          <span style={{ fontSize: 60, color: C.text, width: 520, textAlign: "right" }}>{w}</span>
          <span style={{ fontSize: size.label, fontWeight: 800, color: C.negative, border: `4px solid ${C.negative}`, borderRadius: 10, padding: "4px 16px", rotate: "-6deg", opacity: fade(f, (i === 0 ? at("nothing to give you") : stamp + i * 8), 10) }}>UNKNOWN</span>
        </div>
      ))}
    </div>
  );
});

const S03 = custom((f, at) => {
  const chunks = ["<wh", "whe", "her", "ere", "re>", "<where>"];
  const cut = at("cut it into every chunk");
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: font.mono, fontSize: 90, color: C.text, opacity: fade(f, 0, 15) }}>
        <span style={{ color: C.secondary, opacity: fade(f, at("Add a boundary mark"), 12) }}>&lt;</span>where<span style={{ color: C.secondary, opacity: fade(f, at("Add a boundary mark"), 12) }}>&gt;</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center" }}>
        {chunks.map((ch, i) => <span key={ch} style={{ display: "inline-block", opacity: fade(f, cut + i * 8, 12), translate: `0px ${(1 - progress(f, cut + i * 8, 15)) * -40}px` }}><Tile t={ch} c={i === 5 ? C.tertiary : C.primary} /></span>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("simply the sum of its chunks"), 15) }}>vector(where) = sum of its chunk vectors</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const share = at("words that share pieces share parameters");
  const rows: [string, string[]][] = [["unfriendliness", ["un", "friend", "li", "ness"]], ["unfriendly", ["un", "friend", "ly"]], ["friend", ["friend"]], ["kindness", ["kind", "ness"]]];
  const hot = ["un", "friend", "ness"];
  return (
    <div style={{ position: "absolute", left: 300, top: 160, fontFamily: font.sans }}>
      {rows.map(([w, ps], i) => (
        <div key={w} style={{ display: "flex", alignItems: "center", height: 130, opacity: fade(f, i * 8, 15) }}>
          <div style={{ width: 460, fontSize: size.label + 6, color: C.text }}>{w}</div>
          {ps.map((p, k) => <Tile key={k} t={p} c={hot.includes(p) && f >= share ? C.secondary : C.panelBorder} />)}
        </div>
      ))}
      <div style={{ marginTop: 40, fontSize: size.label + 2, color: C.primary, opacity: fade(f, at("Misspellings land near"), 15) }}>unseen words, typos, word forms: all get vectors</div>
      <div style={{ marginTop: 16, fontSize: size.minText, color: C.muted, opacity: fade(f, at("hashed into a fixed number"), 15) }}>chunks hashed into ~2 million slots</div>
    </div>
  );
});

const MERGES: [string, string][] = [["e s", "es"], ["es t", "est"], ["l o", "lo"], ["lo w", "low"]];
const S05 = custom((f, at) => {
  const steps = [at('"E" and "s" become'), at('"Es" and "t" become'), at("After thousands of merges") - 20, at("After thousands of merges")];
  const k = steps.filter((s) => f >= s).length;
  const corpus = [["l", "o", "w"], ["l", "o", "w", "e", "r"], ["l", "o", "w", "e", "s", "t"], ["n", "e", "w", "e", "r"], ["n", "e", "w", "e", "s", "t"]];
  const apply = (w: string[]) => {
    let s = [...w];
    for (let m = 0; m < k; m++) {
      const [a, b] = MERGES[m][0].split(" ");
      const out: string[] = [];
      for (let i = 0; i < s.length; i++) { if (s[i] === a && s[i + 1] === b) { out.push(a + b); i++; } else out.push(s[i]); }
      s = out;
    }
    return s;
  };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 180, opacity: fade(f, at("It starts with single characters"), 15) }}>
        {corpus.map((w, i) => <div key={i} style={{ marginBottom: 6 }}>{apply(w).map((p, j) => <Tile key={j} t={p} c={p.length > 1 ? C.secondary : C.panelBorder} />)}</div>)}
      </div>
      <div style={{ position: "absolute", left: 1340, top: 180, width: 420 }}>
        <div style={{ fontSize: size.label, color: C.muted, marginBottom: 20, opacity: fade(f, steps[0] - 10, 15) }}>merges</div>
        {MERGES.map(([a, b], m) => <div key={m} style={{ fontFamily: font.mono, fontSize: 44, color: C.text, marginBottom: 14, opacity: fade(f, steps[m], 12) }}>{m + 1}. {a} → {b}</div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("byte-pair encoding"), 15) }}>byte-pair encoding (BPE)</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    {split("unhappiness", ["un", "happi", "ness"], 220, 10, f)}
    {split("tokenization", ["token", "ization"], 450, 30, f)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("thirty thousand"), 15) }}>30,000–100,000 tokens spell any word</div>
  </div>
));

const S07 = labels([
  { text: "WordPiece · likelihood merges · BERT", at: "WordPiece, used by BERT" },
  { text: "SentencePiece · spaces become symbols", at: "SentencePiece, from Taku Kudo", color: C.secondary },
  { text: "Byte-level BPE · any script", at: "byte-level BPE", color: C.tertiary },
], { layout: "column", big: true, top: 220, notes: [{ text: "Unigram LM: start big, prune down", at: "unigram language model", color: "muted" }] });

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", opacity: fade(f, 0, 15) }}>{["▁今日", "は", "天気", "が", "いい"].map((p, i) => <Tile key={i} t={p} c={i % 2 ? C.secondary : C.primary} />)}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center", opacity: fade(f, 15, 15) }}>{["▁the", "▁weather", "▁is", "▁nice", "▁today"].map((p, i) => <Tile key={i} t={p} c={i % 2 ? C.secondary : C.primary} />)}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: font.sans, fontSize: size.label + 4, color: C.text, opacity: fade(f, at("table of subword tokens"), 15) }}>From BERT on: a table of subword tokens</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    {split("playing", ["play", "ing"], 200, 10, f)}
    {split("embeddings", ["emb", "edd", "ings"], 420, at("Often they aren't"), f, C.negative)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontFamily: font.sans, fontSize: size.heading - 6, fontWeight: 600, color: C.secondary, opacity: fade(f, at("A common mistake"), 15) }}>Subwords ≠ morphemes.</div>
  </div>
));

export const ep10: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s05",
  recapLabels: ["fastText: vectors from pieces", "BPE, WordPiece, SentencePiece", "Subword tokens everywhere"],
  citations: { s03: "Bojanowski et al., 2017", s04: ["Bojanowski et al., 2017", "Zhang et al., d2l 15.6"], s05: "Sennrich et al., 2016", s06: "Jurafsky & Martin, SLP3, Ch. 2", s07: ["Wu et al., 2016", "Kudo, 2018", "Kudo & Richardson, 2018"], s08: "Kudo & Richardson, 2018" },
  thumbnailWords: "Inside Words",
};
