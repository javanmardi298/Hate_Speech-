// LM 4 · Tokenization for Language Models
// Token splits are real GPT-2 tokenizer output (checked 1 Dec 2026): "strawberry" -> st|raw|berry,
// "123456789" -> 123|45|67|89, "987654321" -> 98|765|43|21. s07's language bars are schematic
// (the "up to 15×" figure is Petrov et al., 2023; languages anonymised so no invented per-language numbers).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, progress } from "../../templates";
import { TokenTape } from "../../motifs/lm";
import { font, size } from "../../style";

const Tiles: React.FC<{ toks: string[]; f: number; at: number; colors?: string[]; fs?: number; left?: number; top: number; center?: boolean }> = ({ toks, f, at, colors, fs = 44, left, top, center }) => (
  <div style={{ position: "absolute", left: center ? 0 : left, right: center ? 0 : undefined, top, display: "flex", justifyContent: center ? "center" : "flex-start", gap: 10 }}>
    {toks.map((t, i) => {
      const c = colors?.[i % colors.length] ?? C.primary;
      return <div key={i} style={{ padding: "12px 18px", borderRadius: 12, border: `3px solid ${c}`, background: `${c}22`, fontFamily: font.mono, fontSize: fs, color: C.text, whiteSpace: "pre", opacity: fade(f, at + i * 5, 10) }}>{t}</div>;
    })}
  </div>
);
const TRI = [C.primary, C.secondary, C.tertiary];

const S01 = custom((f, at) => {
  const view = at("Until you see");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 360, top: 180, padding: "22px 34px", borderRadius: "28px 28px 28px 6px", background: C.panel, border: `3px solid ${C.panelBorder}`, fontSize: 46, color: C.text, opacity: fade(f, 6, 12) }}>How many r's are in 'strawberry'?</div>
      <div style={{ position: "absolute", right: 420, top: 330, padding: "18px 34px", borderRadius: "28px 28px 6px 28px", background: `${C.tertiary}33`, border: `3px solid ${C.tertiary}`, fontSize: 46, color: C.text, opacity: fade(f, at("got it wrong"), 12) }}>Two. ✗</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontFamily: font.mono, fontSize: 64, letterSpacing: 6, color: C.text, opacity: fade(f, at("ten letters") - 20, 10) * (1 - progress(f, view + 30, 15)) }}>strawberry</div>
      <Tiles toks={["st", "raw", "berry"]} f={f} at={view + 35} colors={TRI} fs={64} top={500} center />
      <div style={{ position: "absolute", left: 0, right: 0, top: 660, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, view + 50, 12) }}>the model's view · GPT-2 tokenizer</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const pos = f >= at("Subwords sit") ? 1 : f >= at("Why not characters") ? 2 : 0;
  const xs = [360, 960, 1560];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 360, right: 360, top: 240, height: 8, borderRadius: 4, background: C.panelBorder, opacity: fade(f, 0, 12) }} />
      <div style={{ position: "absolute", left: lerp(xs[0], xs[pos], 1) - 22, top: 222, width: 44, height: 44, borderRadius: 22, background: C.secondary, transition: "none" }} />
      {["words", "subwords", "characters"].map((n, i) => <div key={n} style={{ position: "absolute", left: xs[i] - 160, width: 320, textAlign: "center", top: 290, fontSize: 42, fontWeight: 700, color: i === 1 ? C.primary : C.text, opacity: fade(f, 0, 12) }}>{n}</div>)}
      <div style={{ position: "absolute", left: 200, top: 400, width: 320, height: 260, borderRadius: 14, border: `3px solid ${C.negative}`, opacity: fade(f, at("no list of words"), 12) }}>
        <div style={{ position: "absolute", left: 20, top: 20, fontSize: 32, color: C.muted }}>vocabulary: 1,000,000+</div>
        <div style={{ position: "absolute", left: 20, bottom: 20, padding: "8px 14px", borderRadius: 10, background: `${C.negative}33`, fontSize: 32, color: C.negative }}>[unknown word] ✗</div>
      </div>
      <TokenTape tokens={"t o k e n i z a t i o n".split(" ")} top={420} left={1180} width={720} tile={40} stagger={2} at={at("Why not characters")} />
      <Tiles toks={["token", "ization"]} f={f} at={at("Subwords sit")} colors={[C.primary, C.secondary]} top={470} center />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("Common words stay whole"), 12) }}>common words whole · rare words in pieces</div>
    </div>
  );
});

const CORPUS = ["low", "lower", "lowest", "newer", "wider"];
const MERGES = ["l+o", "lo+w", "e+r", "er+</w>"];
const S04 = custom((f, at) => {
  const a = at("Start with individual characters");
  const k = [at("merge the most frequent"), at("Repeat"), at("Repeat") + 40, at("ordered list of merges")].filter((x) => f >= x).length;
  const seg = (w: string) => {
    let s = [...w.split(""), "</w>"];
    const ms: [string, string][] = [["l", "o"], ["lo", "w"], ["e", "r"], ["er", "</w>"]];
    for (let m = 0; m < k; m++) { const [x, y] = ms[m]; const o: string[] = []; for (let i = 0; i < s.length; i++) { if (s[i] === x && s[i + 1] === y) { o.push(x + y); i++; } else o.push(s[i]); } s = o; }
    return s;
  };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {CORPUS.map((w, r) => <Tiles key={w} toks={seg(w)} f={f} at={a + r * 4} colors={[C.panelBorder]} fs={34} left={160} top={190 + r * 110} />)}
      <div style={{ position: "absolute", left: 1300, top: 180, fontSize: 38, color: C.muted, opacity: fade(f, a, 12) }}>merge list</div>
      {MERGES.slice(0, k).map((m, i) => <div key={m} style={{ position: "absolute", left: 1300, top: 250 + i * 80, fontFamily: font.mono, fontSize: 40, color: C.secondary }}>{i + 1}. {m}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("thirty thousand"), 12) }}>vocabulary: 30,000 to a few hundred thousand tokens</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 870, textAlign: "center", fontSize: 38, color: C.primary, opacity: fade(f, at("two hundred fifty-six"), 12) }}>GPT-2: start from 256 bytes → no unknown tokens</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const a = at("starts with a large set");
  const n = Math.round(lerp(64, 12, progress(f, at("prunes"), 50)));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 760, display: "flex", flexWrap: "wrap", gap: 10, opacity: fade(f, a, 12) }}>
        {Array.from({ length: 64 }).map((_, i) => <div key={i} style={{ width: 80, height: 44, borderRadius: 8, background: i < n ? `${C.primary}55` : "transparent", border: `2px solid ${i < n ? C.primary : C.panelBorder}`, opacity: i < n ? 1 : 0.25 }} />)}
      </div>
      <div style={{ position: "absolute", left: 160, top: 640, fontSize: 36, color: C.muted, opacity: fade(f, a, 12) }}>candidate pieces: {n * 1000}… (schematic)</div>
      <div style={{ position: "absolute", left: 1080, top: 250, fontSize: 38, color: C.muted, opacity: fade(f, at("segmented in several ways"), 12) }}>one word, two segmentations</div>
      {[[["▁un", "believ", "ably"], "0.6"], [["▁unbe", "liev", "ably"], "0.3"]].map(([t, p], i) => (
        <React.Fragment key={i}>
          <Tiles toks={t as string[]} f={f} at={at("segmented in several ways") + i * 15} colors={[i ? C.tertiary : C.secondary]} fs={34} left={1080} top={330 + i * 120} />
          <div style={{ position: "absolute", left: 1640, top: 345 + i * 120, fontFamily: font.mono, fontSize: 36, color: C.muted, opacity: fade(f, at("segmented in several ways") + i * 15 + 10, 10) }}>p {p}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1080, top: 600, fontSize: 34, color: C.primary, opacity: fade(f, at("subword regularization"), 12) }}>sampling them = subword regularization</div>
      <div style={{ position: "absolute", left: 1080, top: 680, fontSize: 34, color: C.text, opacity: fade(f, at("treats spaces"), 12) }}>SentencePiece: “▁” = a space</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Spelling", "Numbers", "Code and spaces"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160, top: 200 + i * 240, fontSize: 42, fontWeight: 700, color: TRI[i], opacity: fade(f, at(["Spelling and counting", "Numbers get split", "indentation"][i]), 12) }}>{t}</div>)}
    <Tiles toks={["st", "raw", "berry"]} f={f} at={at("Spelling and counting")} colors={TRI} fs={38} left={620} top={185} />
    <Tiles toks={["123", "45", "67", "89"]} f={f} at={at("Numbers get split")} colors={[C.secondary]} fs={38} left={620} top={410} />
    <Tiles toks={["98", "765", "43", "21"]} f={f} at={at("same digit") } colors={[C.tertiary]} fs={38} left={1180} top={410} />
    <Tiles toks={["␣", "␣", "␣", "␣return", "␣x"]} f={f} at={at("indentation")} colors={[C.primary]} fs={38} left={620} top={650} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("Many quirks"), 12) }}>“reasoning” quirks are often tokenization</div>
    <div style={{ position: "absolute", left: 160, top: 960, fontSize: 28, color: C.muted, opacity: fade(f, at("Spelling and counting"), 12) }}>real GPT-2 tokens</div>
  </div>
));

const LANGS: [string, number][] = [["English", 1], ["language B", 1.5], ["language C", 3], ["language D", 8], ["language E", 15]];
const S07 = custom((f, at) => {
  const a = at("measured the same content");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 170, fontSize: 38, color: C.muted, opacity: fade(f, a, 12) }}>same message, token counts (schematic; up to 15×, Petrov et al.)</div>
      {LANGS.map(([l, v], i) => (
        <div key={l} style={{ position: "absolute", left: 160, top: 260 + i * 110, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, a + i * 6, 10) }}>
          <div style={{ width: 200, fontSize: 38, color: C.text }}>{l}</div>
          <div style={{ width: lerp(0, 88 * v, progress(f, a + i * 6, 20)), height: 50, borderRadius: 8, background: i ? C.secondary : C.primary }} />
          <div style={{ fontFamily: font.mono, fontSize: 34, color: C.muted }}>{v}×</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 38, color: C.negative, opacity: fade(f, at("higher costs"), 12) }}>💲 cost ↑ · ⏱ latency ↑ · context ↓</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const a = at("ByT5"), b = at("Byte Latent Transformer, from");
  const ent = [2, 1, 0.5, 0.4, 0.3, 3, 2.5, 0.6, 0.4, 0.3, 0.2, 2.8, 0.7, 0.4];
  const patches = [[0, 1], [2, 4], [5, 5], [6, 6], [7, 10], [11, 11], [12, 13]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 170, fontSize: 38, color: C.muted, opacity: fade(f, a, 12) }}>ByT5: raw bytes, one per position</div>
      <TokenTape tokens={"the keys are on".split("")} top={230} width={1600} tile={52} at={a + 6} stagger={2} />
      <div style={{ position: "absolute", left: 160, top: 400, fontSize: 38, color: C.muted, opacity: fade(f, b, 12) }}>Byte Latent Transformer: patches of varying size</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("entropy idea"), 12) }}>
        <polyline points={ent.map((e, i) => `${300 + i * 100},${760 - e * 60}`).join(" ")} fill="none" stroke={C.tertiary} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 300, top: 790, display: "flex", gap: 0, opacity: fade(f, b + 20, 12) }}>
        {patches.map(([s, e], i) => <div key={i} style={{ width: (e - s + 1) * 100 - 8, marginRight: 8, height: 60, borderRadius: 10, border: `3px solid ${C.secondary}`, background: `${C.secondary}22` }} />)}
      </div>
      <div style={{ position: "absolute", left: 300, top: 870, fontSize: 32, color: C.muted, opacity: fade(f, b + 30, 12) }}>long patch = predictable · short patch = surprising (schematic)</div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>A token is not a word.</div>
    {[["English", 0.95, C.primary], ["Persian", 0.35, C.secondary]].map(([l, fill, c], i) => (
      <div key={l as string} style={{ position: "absolute", left: 460 + i * 600, top: 300, width: 400, height: 520, borderRadius: 16, border: `3px solid ${c}`, opacity: fade(f, at("same text costs") + i * 10, 12) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: -54, textAlign: "center", fontSize: 34, color: C.text }}>128K tokens</div>
        {Array.from({ length: Math.round(14 * (fill as number)) }).map((_, k) => <div key={k} style={{ margin: "12px 24px 0", height: 20, borderRadius: 6, background: `${c}66` }} />)}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: -54, textAlign: "center", fontSize: 34, color: c as string }}>{l}</div>
      </div>
    ))}
  </div>
));

export const lmEp04: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Subwords: BPE and unigram", "Quirks: spelling, numbers, languages", "Byte-level models: still open"],
  citations: { s04: "Sennrich et al., 2016", s05: ["Kudo, 2018", "Kudo & Richardson, 2018"], s07: ["Petrov et al., 2023", "Rust et al., 2021"], s08: ["Xue et al., 2022", "Pagnoni et al., 2024"] },
  thumbnailWords: "Tokens, Not Words",
};
