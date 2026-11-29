// Episode 9 · Count or Predict? word2vec as Matrix Factorization
// s03/s08 bar charts are schematic (no numbers, labeled as such): they show the pattern the narration
// describes, not values from the papers.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, Tex, blocks, custom, fade, labels, lerp, pipeline, progress, resolve, statement } from "../templates";
import { useCues } from "../lib/episode";
import { font, size } from "../style";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 360, top: 280, width: 1200, height: 500, border: `6px solid ${C.panelBorder}`, borderRadius: 30, opacity: fade(f, 0, 15) }} />
    <div style={{ position: "absolute", left: 420, top: 470, fontSize: 84, fontWeight: 800, color: C.secondary, opacity: fade(f, 5, 15) }}>COUNT</div>
    <div style={{ position: "absolute", left: 1150, top: 470, fontSize: 84, fontWeight: 800, color: C.primary, opacity: fade(f, 10, 15) }}>PREDICT</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", opacity: fade(f, at("Don't count, predict"), 15), translate: `0px ${(1 - progress(f, at("Don't count, predict"), 20)) * -40}px` }}>
      <div style={{ padding: "18px 34px", borderRadius: 18, border: `3px solid ${C.text}`, fontSize: size.label + 6, color: C.text, background: C.panel }}>“Don't count, predict!” (2014)</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 4, color: C.tertiary, opacity: fade(f, at("much closer than anyone thought"), 15) }}>closer than anyone thought</div>
  </div>
));

const pairs = (equal: boolean): React.FC => () => {
  const f = useCurrentFrame();
  const c = useCues();
  const groups = 5, x0 = 300, W = 1320, y0 = 700, H = 420;
  const morph = equal ? progress(f, 0, 40) : 0;
  const predictH = [0.85, 0.8, 0.9, 0.75, 0.82], countH = [0.6, 0.55, 0.7, 0.5, 0.62];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}><line x1={x0 - 30} x2={x0 + W} y1={y0} y2={y0} stroke={C.muted} strokeWidth={3} /></svg>
      {Array.from({ length: groups }).map((_, g) => {
        const gx = x0 + (W / groups) * g + 40;
        const t = progress(f, g * 6, 20);
        const ch = lerp(countH[g], (countH[g] + predictH[g]) / 2 + 0.02, morph), ph = lerp(predictH[g], (countH[g] + predictH[g]) / 2, morph);
        return (
          <React.Fragment key={g}>
            <div style={{ position: "absolute", left: gx, top: y0 - ch * H * t, width: 80, height: ch * H * t, background: C.secondary, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", left: gx + 95, top: y0 - ph * H * t, width: 80, height: ph * H * t, background: C.primary, borderRadius: "8px 8px 0 0" }} />
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: x0, top: y0 + 24, display: "flex", gap: 40, fontSize: size.minText }}>
        <span style={{ color: C.secondary }}>■ count</span><span style={{ color: C.primary }}>■ predict</span><span style={{ color: C.muted }}>(schematic)</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.label + 6, color: equal ? C.primary : C.muted, fontWeight: 600, opacity: fade(f, equal ? 20 : resolve(c, "finished"), 15) }}>
        {equal ? "same tricks, same tuning" : "counting looked finished"}
      </div>
    </div>
  );
};

const S04 = blocks([
  { label: "PMI(w, c) − log k", w: 620, h: 360, at: "under idealized conditions", sub: "words × contexts" },
  { label: "word vectors", w: 220, h: 360, at: { after: "minus a constant", by: 20 }, op: "≈", color: C.primary },
  { label: "context vectors", w: 400, h: 160, at: { after: "minus a constant", by: 30 }, op: "×", color: C.secondary },
], { title: "What is skip-gram optimizing?", notes: [{ text: "k = number of negative samples", at: "number of negative samples", color: "muted" }] });

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", fontSize: 100, color: C.text, opacity: fade(f, 0, 15) }}>
      <Tex tex={`\\color{${C.primary}}{v} \\cdot \\color{${C.secondary}}{u} \\approx \\mathrm{PMI}(w, c) - \\log k`} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontSize: size.label + 6, color: C.primary, opacity: fade(f, at("implicitly factorizing a matrix"), 15) }}>word2vec implicitly factorizes a shifted PMI table</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("two roads"), 15) }}>two roads to similar destinations</div>
  </div>
));

const S06 = custom((f, at) => {
  const roadA = progress(f, 10, 40), roadB = progress(f, at("Build the shifted, positive PMI table"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <path d="M 330 520 C 700 520, 800 280, 1300 470" fill="none" stroke={C.primary} strokeWidth={8} strokeDasharray={1300} strokeDashoffset={1300 * (1 - roadA)} />
        <path d="M 330 520 C 700 520, 800 760, 1300 570" fill="none" stroke={C.secondary} strokeWidth={8} strokeDasharray={1300} strokeDashoffset={1300 * (1 - roadB)} />
      </svg>
      <div style={{ position: "absolute", left: 200, top: 490, fontSize: size.label + 6, color: C.text, fontWeight: 700 }}>text</div>
      <div style={{ position: "absolute", left: 620, top: 270, fontSize: size.label, color: C.primary, opacity: roadA }}>windows, one at a time</div>
      <div style={{ position: "absolute", left: 640, top: 730, fontSize: size.label, color: C.secondary, opacity: roadB }}>table, then SVD</div>
      <div style={{ position: "absolute", left: 1310, top: 490, padding: "16px 24px", borderRadius: 16, border: `3px solid ${C.tertiary}`, background: C.panel, fontSize: size.label, color: C.text }}>shifted PMI structure</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("On analogy questions"), 15) }}>similarity: a tie · analogies: word2vec ahead</div>
    </div>
  );
});

const S07 = labels([
  { text: "subsampling", at: "Randomly skipping frequent words" },
  { text: "dynamic window", at: "varies at random", color: C.secondary },
  { text: "context smoothing 0.75", at: "three-quarter power", color: C.tertiary },
  { text: "add context vectors", at: "Adding the context vectors" },
  { text: "eigenvalue weighting", at: "give the counting methods the same tricks", color: C.secondary },
  { text: "number of negatives", at: { after: "give the counting methods the same tricks", by: 10 }, color: C.tertiary },
], { layout: "grid", cols: 3, top: 260, notes: [{ text: "Tuned PPMI + SVD: competitive", at: "become competitive", color: "primary" }] });

const S09 = labels([
  { text: "☑ same data", at: 0 }, { text: "☑ same tuning budget", at: 10, color: C.secondary }, { text: "☑ same evaluation", at: 20, color: C.tertiary },
], { layout: "column", big: true, top: 220, notes: [{ text: "Gains often come from data and tricks", at: "not from the headline idea", color: "primary" }] });

const S10 = statement([{ text: "‘Equivalent in theory’ ≠ ‘identical in practice’.", at: 0, size: size.heading - 6 }, { text: "Idealized: enough dimensions, perfect optimization", at: "idealized conditions", color: "muted", size: size.label + 4 }]);

export const ep09: EpisodeDefinition = {
  scenes: { s01: S01, s03: pairs(false), s04: S04, s05: S05, s06: S06, s07: S07, s08: pairs(true), s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Predict seemed to beat count", "SGNS ≈ shifted PMI factorization", "Tricks matter as much as models"],
  citations: { s01: "Baroni et al., 2014", s03: "Baroni et al., 2014", s04: "Levy & Goldberg, 2014", s05: "Levy & Goldberg, 2014", s06: ["Levy & Goldberg, 2014", "Eisenstein, 2019, Ch. 14"], s07: "Levy, Goldberg & Dagan, 2015", s08: "Levy, Goldberg & Dagan, 2015" },
  thumbnailWords: "Count or Predict?",
};
