// Episode 28 · Multilingual, Long-Context and Multimodal Embeddings
// s09's per-language bars are schematic (labeled). The Persian query in s01 was written for the episode
// ("When was this company founded?").
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, grid, labels, lerp, progress, statement } from "../templates";
import { MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const land = progress(f, 10, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <MeaningMap at={-1000} grid points={[{ label: "", x: -1, y: 1, color: "transparent" }, { label: "", x: 1, y: -1, color: "transparent" }]} />
      {[["English article", 880, 320, C.primary], ["German article", 1120, 580, C.tertiary]].map(([t, x, y, c]) => <div key={t as string} style={{ position: "absolute", left: x as number, top: y as number, padding: "14px 22px", borderRadius: 14, border: `3px solid ${c}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: fade(f, 5, 15) }}>{t}</div>)}
      <div style={{ position: "absolute", left: lerp(200, 960, land), top: lerp(160, 445, land), padding: "14px 22px", borderRadius: 14, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 44, color: C.text, direction: "rtl" }}>این شرکت کی تأسیس شد؟</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("not even an alphabet"), 15) }}>no shared words, not even an alphabet</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const sents: [string, string][] = [["The cat sleeps.", C.primary], ["Die Katze schläft.", C.tertiary], ["گربه خوابیده است.", C.secondary], ["Le chat dort.", C.primary]];
  const land = progress(f, 15, 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 760, top: 380, width: 400, height: 200, borderRadius: 20, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 2, color: C.text, opacity: fade(f, 0, 15) }}>one encoder</div>
      {sents.map(([s, c], i) => <div key={s} style={{ position: "absolute", left: lerp(120, 1240, land), top: lerp(200 + i * 150, 330 + i * 80, land), fontSize: size.label, color: c, direction: i === 2 ? "rtl" : "ltr", opacity: fade(f, i * 5, 12) }}>{s}</div>)}
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: size.label, color: C.text, opacity: fade(f, at("LASER"), 15) }}>LASER · 93 languages</div>
      <div style={{ position: "absolute", left: 960, top: 860, fontSize: size.label, color: C.text, opacity: fade(f, at("LaBSE"), 15) }}>LaBSE · 109 languages</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 300, width: 760, padding: "40px 30px", borderRadius: 20, border: `4px solid ${C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 36, color: C.text, opacity: fade(f, at("Multilingual E5"), 15) }}>multilingual-e5-large-instruct</div>
    <div style={{ position: "absolute", left: 300, top: 480, fontSize: size.label, color: C.secondary, opacity: fade(f, at("best publicly available model"), 15) }}>🏆 best public model across languages (MMTEB, 2025)</div>
    {[1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1400 + i * 40, top: 230 + i * 40, width: 380, height: 300, borderRadius: 20, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: 0.6 * fade(f, at("best publicly available model"), 15), display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 30, boxSizing: "border-box", fontSize: size.minText, color: C.muted }}>{i === 2 ? "larger LLM-based model" : ""}</div>)}
  </div>
));

const S05 = custom((f, at) => {
  const grow = [at("five hundred and twelve tokens"), at("about eight thousand tokens"), at("thirty-two thousand")];
  const h = f >= grow[2] ? 640 : f >= grow[1] ? 300 : 70;
  const label = f >= grow[2] ? "32,768 tokens" : f >= grow[1] ? "8,192 tokens" : "512 tokens";
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 600 + i * 8, top: 180 + i * 8, width: 420, height: 640, borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel }} />)}
      <div style={{ position: "absolute", left: 590, top: 170, width: 520, height: h, borderRadius: 14, border: `5px solid ${C.secondary}`, boxShadow: `0 0 30px ${C.secondary}55` }} />
      <div style={{ position: "absolute", left: 1180, top: 200, fontFamily: font.mono, fontSize: 56, color: C.secondary }}>{label}</div>
      <div style={{ position: "absolute", left: 1180, top: 600, width: 600, fontSize: size.label, color: C.primary, opacity: fade(f, at("split into chunks"), 15) }}>in practice: one vector per chunk</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Chunk 1: Acme Robotics is a company…", "…", "Chunk 7: It was founded in 1998."].map((c, i) => <div key={i} style={{ position: "absolute", left: 160, top: 220 + i * 120, width: 760, padding: "16px 22px", borderRadius: 12, border: `2px solid ${i === 2 ? C.negative : C.panelBorder}`, fontSize: size.minText, color: C.text, opacity: fade(f, i * 8, 12) }}>{c}</div>)}
    <div style={{ position: "absolute", left: 160, top: 600, fontSize: size.minText, color: C.negative, opacity: fade(f, at("has lost the company name"), 15) }}>chunk 7 lost the name</div>
    <div style={{ position: "absolute", left: 1050, top: 240, width: 720, padding: "18px 24px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: size.minText, color: C.text, opacity: fade(f, at("Late chunking"), 15) }}>late chunking: read the whole document, then pool per chunk</div>
    <div style={{ position: "absolute", left: 1050, top: 440, width: 720, padding: "18px 24px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: size.minText, color: C.text, opacity: fade(f, at("Contextual retrieval"), 15) }}>contextual retrieval: add a short context line to each chunk</div>
  </div>
));

const S07 = grid(["🐶 photo", "🌇 photo", "🍕 photo", "🚲 photo"], ["dog", "city", "pizza", "bike"], [[9, 1, 1, 1], [1, 9, 1, 1], [1, 1, 9, 1], [1, 1, 1, 9]], {
  at: "four hundred million image", showValues: false, cell: 130, top: 220,
  highlights: [{ cells: [[0, 0], [1, 1], [2, 2], [3, 3]], at: "match its own caption" }],
  notes: [{ text: "one space for images and words", at: "one shared space", color: "primary" }, { text: "“a photo of a dog”: zero-shot labels", at: "a photo of a dog", color: "muted" }], notesTop: 800,
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 180, width: 500, height: 660, borderRadius: 10, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, 0, 15), padding: 30, boxSizing: "border-box" }}>
      <div style={{ height: 40, width: "70%", background: C.muted, opacity: 0.4, borderRadius: 6 }} />
      <svg width={440} height={240} style={{ marginTop: 30 }}>{[0.3, 0.6, 0.45, 0.8, 0.55].map((v, i) => <rect key={i} x={20 + i * 80} y={220 - v * 200} width={50} height={v * 200} fill={C.primary} opacity={0.7} />)}</svg>
      {[0, 1, 2].map((i) => <div key={i} style={{ height: 30, marginTop: 20, background: C.muted, opacity: 0.3, borderRadius: 6 }} />)}
    </div>
    <div style={{ position: "absolute", left: 980, top: 400, padding: "16px 24px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: size.label, color: C.text, opacity: fade(f, at("in the same space as text"), 15) }}>“sales by quarter” → this page</div>
    {["single vector", "multi-vector"].map((t, i) => <div key={t} style={{ position: "absolute", left: 980 + i * 330, top: 560, padding: "12px 22px", borderRadius: 12, border: `3px solid ${i ? C.tertiary : C.primary}`, fontSize: size.minText, color: C.text, opacity: fade(f, at("single-vector and late-interaction") + i * 6, 12) }}>{t}</div>)}
  </div>
));

const S09 = custom((f, at) => {
  const langs: [string, number][] = [["English", 0.9], ["German", 0.85], ["Persian", 0.7], ["Swahili", 0.55], ["Yoruba", 0.45]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {langs.map(([l, h], i) => (
        <React.Fragment key={l}>
          <div style={{ position: "absolute", left: 400 + i * 230, top: 640 - 380 * h * progress(f, i * 5, 20), width: 140, height: 380 * h * progress(f, i * 5, 20), background: C.primary, borderRadius: "10px 10px 0 0", opacity: 0.5 + 0.5 * h }} />
          <div style={{ position: "absolute", left: 360 + i * 230, width: 220, textAlign: "center", top: 660, fontSize: size.minText, color: C.text }}>{l}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 400, top: 200, fontSize: size.minText, color: C.muted }}>quality per language (schematic)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.heading - 8, fontWeight: 600, color: C.text, opacity: fade(f, at("A common mistake"), 15) }}>Multilingual ≠ equally good everywhere.</div>
    </div>
  );
});

export const ep28: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Translations land together", "Long texts: smarter chunking", "CLIP: images and words"],
  citations: { s03: ["Artetxe & Schwenk, 2019 (LASER)", "Feng et al., 2022 (LaBSE)"], s04: ["Wang et al., 2024 (mE5)", "Enevoldsen et al., 2025 (MMTEB)"], s05: ["Günther et al., 2023", "Chen et al., 2024 (BGE-M3)"], s06: ["Günther et al., 2024 (late chunking)", "Anthropic, 2024"], s07: "Radford et al., 2021 (CLIP)", s08: "Jina AI, 2025 (v4)", s09: "Enevoldsen et al., 2025 (MMTEB)" },
  thumbnailWords: "Beyond English Text",
};
