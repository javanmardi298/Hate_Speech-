// Episode 24 · Late Interaction and Learned Sparse: ColBERT and SPLADE
// s05's term weights are illustrative; the notebook panel shows the real SPLADE output.
import React from "react";
import { random } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, lerp, progress, statement } from "../templates";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const sq = progress(f, at("into one vector"), 40);
  const words = "In 1851 Herman Melville published Moby-Dick, a novel of 135 chapters about Captain Ahab".split(" ");
  const crumbs = ["1851", "Melville", "135"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: lerp(260, 900, sq), top: lerp(300, 460, sq), width: lerp(1400, 120, sq), height: lerp(300, 120, sq), borderRadius: lerp(20, 60, sq), border: `3px solid ${C.primary}`, background: `${C.primary}${sq > 0.9 ? "ff" : "22"}`, overflow: "hidden", padding: sq < 0.5 ? 24 : 0, boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: 12, fontSize: 44, color: C.text }}>
        {sq < 0.6 && words.map((w, i) => <span key={i} style={{ opacity: 1 - sq * 1.6 }}>{w}</span>)}
      </div>
      {crumbs.map((c, i) => {
        const t = progress(f, at("Often the small details") + i * 8, 30);
        return <div key={c} style={{ position: "absolute", left: 800 + i * 160, top: lerp(600, 880, t), fontSize: size.label, color: C.secondary, opacity: fade(f, at("Often the small details") + i * 8, 10) * (1 - 0.5 * t), rotate: `${t * (i - 1) * 20}deg` }}>{c}</div>;
      })}
    </div>
  );
});

const S03 = custom((f, at) => {
  const q = ["who", "wrote", "moby", "dick"], d = ["Moby-Dick", "was", "written", "by", "Herman", "Melville"];
  const best = [5, 2, 0, 0];
  const lines = at("find the most similar passage token");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {q.map((t, i) => <div key={t} style={{ position: "absolute", left: 200, top: 220 + i * 140, width: 220, padding: "14px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.secondary}`, fontSize: size.label, color: C.text, opacity: fade(f, at("The query also gets") + i * 4, 12) }}>{t}</div>)}
      {d.map((t, j) => <div key={j} style={{ position: "absolute", left: 1300, top: 160 + j * 110, width: 300, padding: "12px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.primary}`, fontSize: size.label, color: C.text, opacity: fade(f, j * 4, 12) }}>{t}</div>)}
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {q.map((_, i) => <line key={i} x1={420} y1={250 + i * 140} x2={lerp(420, 1300, progress(f, lines + i * 8, 20))} y2={lerp(250 + i * 140, 190 + best[i] * 110, progress(f, lines + i * 8, 20))} stroke={C.tertiary} strokeWidth={4} />)}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 4, color: C.tertiary, fontWeight: 700, opacity: fade(f, at("This is called MaxSim"), 15) }}>MaxSim: sum of each query token's best match</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: fade(f, 0, 15) }}><line x1={300} y1={420} x2={1620} y2={420} stroke={C.muted} strokeWidth={4} /></svg>
    {[["bi-encoder", "fast, coarse", 300, C.primary], ["late interaction", "fast and precise", 960, C.tertiary], ["cross-encoder", "slow, precise", 1620, C.secondary]].map(([t, s, x, c], i) => (
      <div key={t as string} style={{ position: "absolute", left: (x as number) - 200, width: 400, top: 380, textAlign: "center", opacity: fade(f, i * 10, 15) }}>
        <div style={{ width: 36, height: 36, borderRadius: 18, margin: "0 auto", background: c as string }} />
        <div style={{ marginTop: 20, fontSize: size.label + 2, color: C.text, fontWeight: 700 }}>{t}</div>
        <div style={{ fontSize: size.minText, color: C.muted }}>{s}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontSize: size.label, color: C.negative, opacity: fade(f, at("The price is storage"), 15) }}>price: one vector per token (~100× more)</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("ColBERTv2 attacked this"), 15) }}>ColBERTv2: compressed 6–10×</div>
  </div>
));

const TERMS: [string, number, boolean][] = [["paris", 0.95, true], ["flights", 0.85, true], ["cheap", 0.7, true], ["airfare", 0.55, false], ["france", 0.45, false], ["ticket", 0.4, false]];
const S05 = custom((f, at) => {
  const filt = progress(f, at("A regularizer pushes most weights"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 54, color: C.text, opacity: fade(f, 0, 15) }}>cheap flights to paris</div>
      <div style={{ position: "absolute", left: 260, top: 300, width: 1400, height: 160, display: "flex", alignItems: "flex-end", gap: 2, opacity: fade(f, at("score every word in the vocabulary"), 15) * (1 - 0.8 * filt) }}>
        {Array.from({ length: 200 }).map((_, i) => <div key={i} style={{ flex: 1, height: 20 + random(`b${i}`) * 140, background: C.muted }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 30, opacity: filt }}>
        {TERMS.map(([t, w, inText]) => (
          <div key={t} style={{ textAlign: "center" }}>
            <div style={{ height: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }}><div style={{ width: 80, height: 200 * w, background: inText ? C.primary : C.secondary, borderRadius: "8px 8px 0 0" }} /></div>
            <div style={{ marginTop: 10, fontSize: size.label, color: C.text }}>{t}</div>
            {!inText && <div style={{ fontSize: 30, color: C.secondary, opacity: fade(f, at("expansion"), 12) }}>new</div>}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: size.minText, color: C.muted }}>illustrative weights</div>
    </div>
  );
});

const S06 = compare(
  { title: "dense vector", items: [{ text: "768 unlabeled numbers", at: 0 }], color: C.muted },
  { title: "SPLADE vector", items: [{ text: "paris 2.1 · flights 1.8 · airfare 1.2", at: 8 }, { text: "readable, debuggable", at: "you can read them" }, { text: "runs on existing search engines", at: "existing search infrastructure" }], color: C.primary },
  { notes: [{ text: "Multi-vector and sparse often generalize better", at: "tend to generalize better", color: "secondary" }] },
);

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 300, width: 400, height: 260, borderRadius: 20, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 4, color: C.text, opacity: fade(f, 0, 15) }}>one model</div>
    {["dense", "sparse", "multi-vector"].map((p, i) => <div key={p} style={{ position: "absolute", left: 680, top: 300 + i * 95, padding: "12px 22px", borderRadius: 12, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, fontSize: size.label, color: C.text, opacity: fade(f, at("dense, sparse and multi-vector") + i * 6, 12) }}>{p}</div>)}
    <div style={{ position: "absolute", left: 1200, top: 200, width: 480, height: 620, borderRadius: 10, border: `3px solid ${C.panelBorder}`, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, padding: 16, boxSizing: "border-box", opacity: fade(f, at("scanned documents"), 15) }}>
      {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ borderRadius: 6, background: `${C.tertiary}${random(`p${i}`) > 0.6 ? "88" : "33"}` }} />)}
    </div>
    <div style={{ position: "absolute", left: 1200, top: 850, width: 480, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("scanned documents"), 15) }}>one vector per page patch</div>
  </div>
));

const S08 = statement([{ text: "Sparse ≠ old-fashioned.", at: 0 }, { text: "Neural, in vocabulary coordinates", at: "neural models", color: "primary", size: size.label + 8 }]);

export const ep24: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08 },
  keyScene: "s03",
  recapLabels: ["ColBERT: a vector per token", "SPLADE: learned sparse terms", "Often better generalization"],
  citations: { s03: "Khattab & Zaharia, 2020", s04: "Santhanam et al., 2022 (ColBERTv2)", s05: ["Formal et al., 2021", "SPLADE v2, 2021"], s06: "Thakur et al., 2021 (BEIR)", s07: ["Chen et al., 2024 (BGE-M3)", "Faysse et al., 2024 (ColPali)"] },
  thumbnailWords: "Keep the Details",
};
