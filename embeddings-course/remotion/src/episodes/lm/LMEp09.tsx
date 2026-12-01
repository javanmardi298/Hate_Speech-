// LM 9 · Pretraining Data: Web Crawls, Filtering and Deduplication
// s10/s11 side pictures follow the real panel outputs (Gopher rules: ✓ ✓ ✓ ✗ ✗; MinHash 0.94 vs 0.0).
// s05/s07 charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, pipeline, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const S01 = custom((f, at) => {
  const junk = ["cookie banner", "Home | About | Login", "#deals #cheap", "© 2024 template", "click here", "menu", "spam spam", "subscribe!"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {junk.map((j, i) => {
        const t = (f * 2 + i * 60) % 420;
        return <div key={i} style={{ position: "absolute", left: 300 + (i % 4) * 330, top: 100 + t, padding: "10px 18px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.muted, opacity: fade(f, i * 4, 10) * (1 - t / 420) }}>{j}</div>;
      })}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("keep only a fraction"), 12) }}>
        <path d="M 360 560 L 1560 560 L 1060 820 L 860 820 Z" fill={`${C.primary}22`} stroke={C.primary} strokeWidth={4} />
        <rect x={930} y={820} width={60} height={120} fill={C.primary} />
      </svg>
      <div style={{ position: "absolute", left: 1010, top: 880, fontSize: 36, color: C.primary, opacity: fade(f, at("keep only a fraction") + 20, 12) }}>training tokens</div>
    </div>
  );
});

const S03 = pipeline([
  { text: "crawl", at: "Common Crawl" }, { text: "extract text", at: "extract the main text" }, { text: "language", at: "target language" },
  { text: "heuristics", at: "heuristic filters" }, { text: "deduplicate", at: "Then deduplicate" },
], { notes: [{ text: "96 snapshots → 15 trillion tokens", at: "ninety-six crawl snapshots", color: "secondary" }, { text: "every step tested with small models", at: "tested every step", color: "primary" }] });

const RULES = ["50–100,000 words", "mean word length 3–10", "few # or …", "80% words with letters"];
const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {RULES.map((r, i) => <div key={r} style={{ position: "absolute", left: 150 + i * 420, top: 240, width: 380, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 34, color: C.text, opacity: fade(f, at(["fifty and a hundred thousand", "average word length", "few symbols", "at least one letter"][i]), 12) }}>{r}</div>)}
    {[["article", true], ["keyword list", false], ["table of numbers", false], ["essay", true]].map(([d, ok], i) => (
      <div key={d as string} style={{ position: "absolute", left: 300 + i * 360, top: lerp(800, ok ? 460 : 620, progress(f, at("Rules like these") + i * 8, 20)), padding: "16px 24px", borderRadius: 12, border: `3px solid ${ok ? C.primary : C.negative}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("Rules like these") + i * 8, 10) }}>{d} {ok ? "✓" : "✗"}</div>
    ))}
  </div>
));

const S05 = custom((f, at) => {
  const a = at("FineWeb-Edu, a large model");
  const docs = [4.5, 1.2, 3.8, 0.6, 2.9, 4.1];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 280, padding: "22px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.tertiary}`, fontSize: 36, color: C.text, opacity: fade(f, a, 12) }}>educational?</div>
      {docs.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: 520 + i * 120, top: 210, width: 100, padding: "16px 0", textAlign: "center", borderRadius: 10, border: `2px solid ${s >= 3 ? C.primary : C.panelBorder}`, fontFamily: font.mono, fontSize: 34, color: s >= 3 ? C.primary : C.muted, opacity: fade(f, a + 20 + i * 5, 10) }}>{s.toFixed(1)}</div>
      ))}
      <div style={{ position: "absolute", left: 520, top: 310, fontSize: 30, color: C.muted, opacity: fade(f, a + 40, 12) }}>score 0–5 · keep the high scorers</div>
      {[["unfiltered", 0.5, C.muted], ["FineWeb-Edu", 0.75, C.primary], ["DCLM-Baseline", 0.78, C.secondary]].map(([l, v, c], i) => (
        <React.Fragment key={l as string}>
          <div style={{ position: "absolute", left: 500 + i * 300, top: 880 - 400 * (v as number), width: 200, height: lerp(0, 400 * (v as number), progress(f, at(i === 2 ? "DataComp-LM" : "markedly better") + i * 6, 18)), borderRadius: "10px 10px 0 0", background: c as string }} />
          <div style={{ position: "absolute", left: 470 + i * 300, top: 890, width: 260, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, at("markedly better"), 12) }}>{l}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1450, top: 700, width: 360, fontSize: 30, color: C.muted, opacity: fade(f, at("markedly better"), 12) }}>benchmark score (schematic heights)</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("near-copies"), rm = at("removing them");
  const meet = progress(f, a, 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: lerp(i ? 1200 : 300, i ? 900 : 600, meet), top: 240, width: 420, height: 420, borderRadius: 14, border: `3px solid ${i ? C.secondary : C.primary}`, background: C.panel, opacity: i ? 1 - progress(f, rm, 15) : 1 }}>
          <div style={{ padding: 16, fontSize: 28, color: C.muted }}>{i ? "Breaking news" : "Local news"}</div>
          {Array.from({ length: 8 }).map((_, k) => <div key={k} style={{ margin: "12px 16px 0", height: 18, borderRadius: 4, background: `${C.secondary}${meet > 0.9 ? "aa" : "44"}` }} />)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 1400, top: 720, fontSize: 32, color: C.muted, opacity: fade(f, rm, 12) }}>memorized text emitted</div>
      <div style={{ position: "absolute", left: 1400, top: 770, height: 30, width: lerp(400, 40, progress(f, rm + 10, 25)), borderRadius: 8, background: C.negative, opacity: fade(f, rm, 12) }} />
      <div style={{ position: "absolute", left: 1400, top: 820, fontSize: 32, color: C.primary, opacity: fade(f, rm + 30, 12) }}>≈ 10× less</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("training on repeated data");
  const pts = Array.from({ length: 40 }, (_, i) => { const e = (i / 39) * 10; const v = e <= 4 ? 1 - 0.03 * e : 0.88 - 0.25 * (1 - Math.exp(-(e - 4) / 3)); return `${300 + i * 32},${780 - v * 420}`; });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a, 12) }}>
        <line x1={300} y1={800} x2={1600} y2={800} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.slice(0, Math.max(2, Math.round(40 * progress(f, a, 60)))).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} />
        <line x1={300 + 16 * 32} y1={320} x2={300 + 16 * 32} y2={800} stroke={C.secondary} strokeWidth={3} strokeDasharray="10 8" />
      </svg>
      <div style={{ position: "absolute", left: 300 + 16 * 32 + 14, top: 300, fontSize: 32, color: C.secondary, opacity: fade(f, at("four epochs"), 12) }}>≈ 4 epochs</div>
      <div style={{ position: "absolute", left: 300, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, a, 12) }}>value of repeated data vs fresh (schematic) · epochs →</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const a = at("audited the websites"), b = at("Synthetic data");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 700, display: "flex", flexWrap: "wrap", gap: 16 }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const blocked = [1, 3, 4, 7, 9, 10, 12, 15, 18, 20, 21, 23].includes(i);
          return <div key={i} style={{ width: 100, height: 100, borderRadius: 14, border: `3px solid ${blocked && f > a + 40 ? C.negative : C.panelBorder}`, background: C.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: C.negative, opacity: fade(f, a + i, 8) }}>{blocked && f > a + 40 + i ? "no AI" : ""}</div>;
        })}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, b, 12) }}>
        {[0, 1, 2].map((g) => {
          const s = 1 - g * 0.3;
          return <path key={g} d={Array.from({ length: 50 }, (_, i) => { const x = -3 + (i / 49) * 6; return `${i ? "L" : "M"}${1020 + i * 15},${760 - 300 * Math.exp(-(x * x) / (2 * s * s)) / (1 + g * 0.1)}`; }).join(" ")} fill="none" stroke={[C.primary, C.secondary, C.negative][g]} strokeWidth={4} opacity={fade(f, b + 20 + g * 20, 12)} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 1020, top: 800, fontSize: 32, color: C.muted, opacity: fade(f, b + 20, 12) }}>generation 1 → 2 → 3: tails shrink</div>
    </div>
  );
});

const S09 = statement([{ text: "More data isn't always better data.", at: 0 }, { text: "cleaner · deduplicated · filtered", at: "cleaner, deduplicated", color: "primary", size: size.label + 4 }]);

const Verdicts: React.FC = () => {
  const out = usePanelOutput();
  const vals = (out[0] ?? "").match(/True|False/g) ?? [];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1250, top: 230, fontFamily: font.sans }}>
      {["article", "article copy", "recipe", "keyword spam", "menu"].map((d, i) => {
        const ok = vals[i] === "True";
        return <div key={d} style={{ marginBottom: 22, padding: "14px 22px", width: 520, borderRadius: 12, border: `3px solid ${ok ? C.primary : C.negative}`, fontSize: 34, color: C.text, opacity: fade(f, at("The article, its copy") + i * 6, 10) }}>{d} {ok ? "✓" : "✗"}</div>;
      })}
    </div>
  ));
  return vals.length ? <Inner /> : null;
};
const S10 = notebookWith(Verdicts, { width: 1150 });

const MinBars: React.FC = () => {
  const out = usePanelOutput();
  const [ab, ac] = (out[0] ?? "").split(/\s+/).map(Number);
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1250, top: 260, fontFamily: font.sans }}>
      {[["article vs copy", ab, C.primary], ["article vs recipe", ac, C.negative]].map(([l, v, c], i) => (
        <div key={l as string} style={{ marginBottom: 40, opacity: fade(f, at("match on most") + i * 10, 12) }}>
          <div style={{ fontSize: 34, color: C.text }}>{l} · {(v as number).toFixed(2)}</div>
          <div style={{ marginTop: 10, height: 44, width: lerp(0, 560 * (v as number), progress(f, at("match on most") + i * 10, 18)) + 4, borderRadius: 8, background: c as string }} />
        </div>
      ))}
      <div style={{ fontSize: 30, color: C.muted, opacity: fade(f, at("match on most") + 30, 12) }}>share of 64 matching fingerprints</div>
    </div>
  ));
  return Number.isNaN(ab) || ab === undefined ? null : <Inner />;
};
const S11 = notebookWith(MinBars, { width: 1150 });

export const lmEp09: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s01",
  recapLabels: ["Crawl, extract, filter, deduplicate", "Quality classifiers beat raw volume", "Repeats, consent, synthetic data"],
  citations: { s03: "Penedo et al., 2024 (FineWeb)", s04: "Rae et al., 2021", s05: ["Penedo et al., 2024", "Li et al., 2024 (DCLM)"], s06: ["Lee et al., 2022", "Broder, 1997"], s07: "Muennighoff et al., 2023", s08: ["Longpre et al., 2024", "Shumailov et al., 2024"], s11: "Broder, 1997" },
  thumbnailWords: "Cleaning the Web",
};
