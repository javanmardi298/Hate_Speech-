// Episode 23 · Dense Retrieval: Bi-encoders, Cross-encoders, DPR and Contriever
// s10's side chart shows the real SciFact nDCG@10 computed by this episode's notebook extras
// (BEIR relevance judgments): BM25 0.662, dense 0.648, fusion 0.690, fusion + cross-encoder 0.686.
// s05/s06 bars are schematic except the "9–19 points" quoted from DPR.
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, library, notebookWith, pipeline, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 360, top: 140, width: 1200, padding: "22px 30px", borderRadius: 40, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 48, color: C.text, opacity: fade(f, 0, 15) }}>🔍 Who wrote the novel about a whale?</div>
    {["Whale-watching tours this summer", "10 amazing whale facts", "Best whale photos of the year"].map((r, i) => <div key={r} style={{ position: "absolute", left: 360, top: 330 + i * 110, width: 760, padding: "18px 26px", borderRadius: 14, border: `2px solid ${C.negative}`, fontSize: size.label, color: C.text, opacity: fade(f, at("whale-watching tours") + i * 6, 12) }}>{r}</div>)}
    <div style={{ position: "absolute", left: 1220, top: 420, width: 520, padding: "22px 26px", borderRadius: 14, border: `3px solid ${C.primary}`, boxShadow: `0 0 26px ${C.primary}55`, fontSize: size.label, color: C.text, opacity: fade(f, at("Moby-Dick"), 15) }}>Moby-Dick … by Herman Melville</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("searching by meaning"), 15) }}>searching by meaning</div>
  </div>
));

const S03 = labels([
  { text: "term frequency (diminishing returns)", at: "diminishing returns" },
  { text: "rarity of the word", at: "more weight to rare words", color: C.secondary },
  { text: "document length", at: "And", color: C.tertiary },
], { layout: "column", top: 220, title: "BM25", notes: [{ text: "Strong on exact matches · blind to synonyms", at: "vocabulary mismatch", color: "secondary" }] });

const S04 = library(["Moby-Dick is a novel by Herman Melville", "Whales are marine mammals", "Melville was born in 1819", "Tours leave from Boston", "The Pequod's captain is Ahab", "Sperm whales dive deep", "A list of American novels", "Whale songs travel far", "Herman Melville's sea novels", "Ocean temperatures rise"], {
  at: "Encode every passage in the collection in advance", query: { text: "question encoder → vector", at: "At query time" },
  highlights: [{ indexes: [0, 8], at: "At query time" }],
  notes: [{ text: "Trained contrastively + one BM25 hard negative", at: "Training is contrastive", color: "primary" }],
});

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["BM25", 0.55, C.muted], ["DPR", 0.8, C.primary]].map(([l, h, c], i) => (
      <React.Fragment key={l as string}>
        <div style={{ position: "absolute", left: 640 + i * 360, top: 720 - 460 * (h as number) * progress(f, 10 + i * 10, 25), width: 200, height: 460 * (h as number) * progress(f, 10 + i * 10, 25), background: c as string, borderRadius: "12px 12px 0 0" }} />
        <div style={{ position: "absolute", left: 600 + i * 360, width: 280, textAlign: "center", top: 740, fontSize: size.label + 2, color: C.text }}>{l}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.label, color: C.muted }}>top-20 retrieval accuracy (bar heights schematic)</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 850, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("nine to nineteen points"), 15) }}>9–19 points better (open-domain QA)</div>
  </div>
));

const S06 = custom((f, at) => {
  const shelves = ["biomedical", "finance", "arguments", "tweets"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {shelves.map((s, i) => (
        <div key={s} style={{ position: "absolute", left: 200 + i * 400, top: 300, width: 340, opacity: fade(f, i * 6, 15) }}>
          <div style={{ height: 160, borderRadius: 14, border: `2px solid ${C.panelBorder}`, background: C.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text }}>{s}</div>
          <div style={{ marginTop: 20, fontSize: size.minText, color: C.primary, textAlign: "center", opacity: fade(f, at("BEIR benchmark") + i * 8, 12) }}>BM25 ✓</div>
          <div style={{ marginTop: 8, fontSize: size.minText, color: i % 2 ? C.primary : C.negative, textAlign: "center", opacity: fade(f, at("lost to BM25") + i * 8, 12) }}>dense {i % 2 ? "✓" : "✗"}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 200, top: 160, fontSize: size.label + 2, color: C.secondary, fontWeight: 700, opacity: fade(f, at("BEIR benchmark"), 15) }}>BEIR, 2021</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("Contriever"), 15) }}>Contriever: pre-train on random crops, no labels</div>
    </div>
  );
});

const S07 = pipeline([
  { text: "query", at: 0, color: C.secondary }, { text: "BM25 + dense (hybrid)", at: "Often that stage is hybrid" }, { text: "top 100", at: "a hundred, or a thousand", color: C.muted }, { text: "cross-encoder re-ranker", at: "Then a cross-encoder re-ranks", color: C.tertiary }, { text: "top 10", at: "On a hundred, it's fine", color: C.muted },
], { notes: [{ text: "Reciprocal rank fusion merges by rank", at: "reciprocal rank fusion", color: "primary" }] });

const S08 = statement([{ text: "Dense isn't always better than BM25.", at: 0 }, { text: "Codes, names, new terms: keep BM25", at: "product codes", color: "secondary", size: size.label + 8 }]);

const RESULTS: [string, number, string][] = [["BM25", 0.662, C.muted], ["dense", 0.648, C.primary], ["fusion", 0.69, C.secondary], ["+ cross-encoder", 0.686, C.tertiary]];
const S10 = notebookWith(custom((f, at) => {
  const a = at("The notebook computes the real numbers");
  return (
    <div style={{ position: "absolute", left: 1240, top: 160, width: 620, fontFamily: font.sans, opacity: fade(f, a, 15) }}>
      <div style={{ fontSize: size.minText, color: C.muted, marginBottom: 20 }}>notebook result · SciFact nDCG@10</div>
      {RESULTS.map(([l, v, c], i) => (
        <div key={l} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 22 }}>
          <div style={{ width: 230, fontSize: 32, color: C.text }}>{l}</div>
          <div style={{ width: 260 * (v / 0.7) * progress(f, a + i * 8, 20), height: 34, borderRadius: 8, background: c }} />
          <div style={{ fontFamily: font.mono, fontSize: 32, color: C.text }}>{v.toFixed(3)}</div>
        </div>
      ))}
    </div>
  );
}));

export const ep23: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s10: S10 },
  keyScene: "s07",
  recapLabels: ["BM25: exact matches", "Dense: search by meaning", "Hybrid first stage, then re-rank"],
  citations: { s03: ["Robertson & Zaragoza, 2009", "Manning et al., 2008, Ch. 11"], s04: "Karpukhin et al., 2020 (DPR)", s05: "Karpukhin et al., 2020", s06: ["Thakur et al., 2021 (BEIR)", "Izacard et al., 2022"], s07: ["Cormack et al., 2009", "Nogueira & Cho, 2019"], s08: "SLP3, Ch. 11", s10: "Thakur et al., 2021 (BEIR)" },
  thumbnailWords: "Search by Meaning",
};
