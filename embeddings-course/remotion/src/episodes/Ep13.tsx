// Episode 13 · Bias in Embeddings: Measuring It and the Limits of Debiasing
// s04/s06/s07 are labeled schematics of the patterns the cited papers report (no new measurements).
import React from "react";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, lerp, progress, statement } from "../templates";
import { MeaningMap } from "../motifs";
import { font, size } from "../style";

const S01 = custom((f, at) => {
  const flip = progress(f, at('"homemaker"'), 20);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontSize: 64, color: C.text, opacity: fade(f, 0, 15) }}>man : computer programmer :: woman : ?</div>
      <div style={{ position: "absolute", left: 710, top: 450, width: 500, height: 170, borderRadius: 24, border: `4px solid ${C.negative}`, background: C.panel, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, color: C.negative, fontWeight: 700, scale: `${Math.abs(1 - 2 * Math.min(flip, 0.5) * (flip < 0.5 ? 1 : 0)) || 1} 1`, opacity: fade(f, 10, 15) }}>{flip > 0.5 ? "homemaker" : "?"}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontSize: size.label + 2, color: C.muted, opacity: fade(f, at("They learned it from the text"), 15) }}>learned from the text, not designed</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const drift = progress(f, at("those patterns end up in the geometry"), 50);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["… the nurse said she …", "… the engineer said he …"].map((s, i) => <div key={s} style={{ position: "absolute", left: 120, top: 220 + i * 120, fontSize: size.label + 4, color: C.text, opacity: fade(f, i * 15, 15) }}>{s}</div>)}
      <MeaningMap at={-1000} box={{ left: 900, top: 140, width: 880, height: 640 }} points={[
        { label: "she", x: -0.8, y: 0.6, color: C.tertiary }, { label: "he", x: 0.8, y: 0.6, color: C.secondary },
        { label: "nurse", x: lerp(0, -0.55, drift), y: lerp(-0.6, 0.3, drift) }, { label: "engineer", x: lerp(0.05, 0.55, drift), y: lerp(-0.7, 0.25, drift) },
      ]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("statistics can turn into unfair decisions"), 15) }}>statistics → unfair decisions in search, hiring, translation</div>
    </div>
  );
});

const OCC: [string, number][] = [["homemaker", -0.85], ["nurse", -0.7], ["receptionist", -0.55], ["teacher", -0.15], ["doctor", 0.25], ["programmer", 0.6], ["carpenter", 0.8]];
const S04 = custom((f, at) => {
  const X = (p: number) => 960 + p * 760;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={X(-1)} x2={lerp(X(-1), X(1), progress(f, at("That gives a gender direction"), 30))} y1={560} y2={560} stroke={C.muted} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: X(-1) - 40, top: 590, fontSize: size.label, color: C.tertiary, opacity: fade(f, at("gender direction"), 15) }}>she</div>
      <div style={{ position: "absolute", left: X(1) - 40, top: 590, fontSize: size.label, color: C.secondary, opacity: fade(f, at("gender direction"), 15) }}>he</div>
      {OCC.map(([w, p], i) => {
        const a = at("project occupation words") + i * 6;
        const y = lerp(220, i % 2 ? 470 : 400, progress(f, a, 25));
        return (
          <React.Fragment key={w}>
            <div style={{ position: "absolute", left: X(p) - 9, top: 551, width: 18, height: 18, borderRadius: 9, background: p < 0 ? C.tertiary : C.secondary, opacity: progress(f, a + 15, 10) }} />
            <div style={{ position: "absolute", left: X(p) - 120, width: 240, textAlign: "center", top: y, fontSize: size.minText, color: C.text, opacity: fade(f, a, 12) }}>{w}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("Tolga Bolukbasi"), 15) }}>schematic of the pattern reported for Google News vectors</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const groups: [string, number, number, string][] = [["flowers", 360, 300, C.primary], ["insects", 360, 640, C.muted], ["pleasant", 1460, 300, C.secondary], ["unpleasant", 1460, 640, C.negative]];
  const lines = at("measure whether one target set");
  const meter = progress(f, at("how big that difference is"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        {[[0, 2, 0.9], [0, 3, 0.25], [1, 2, 0.3], [1, 3, 0.8]].map(([a, b, w], i) => <line key={i} x1={groups[a][1] + 200} y1={groups[a][2] + 30} x2={groups[b][1]} y2={groups[b][2] + 30} stroke={C.text} strokeOpacity={0.15 + 0.5 * w * progress(f, lines, 25)} strokeWidth={2 + 4 * w} />)}
      </svg>
      {groups.map(([g, x, y, c], i) => <div key={g} style={{ position: "absolute", left: x, top: y, padding: "14px 26px", borderRadius: 16, border: `3px solid ${c}`, background: C.panel, fontSize: size.label + 2, color: C.text, opacity: fade(f, at("two sets of target words") + i * 6, 15) }}>{g}</div>)}
      <div style={{ position: "absolute", left: 660, top: 820, width: 600, height: 26, borderRadius: 13, background: C.panelBorder, opacity: fade(f, lines, 15) }}>
        <div style={{ width: `${80 * meter}%`, height: "100%", borderRadius: 13, background: C.secondary }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 870, textAlign: "center", fontSize: size.label, color: C.text, opacity: fade(f, lines, 15) }}>WEAT effect size</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const squash = progress(f, at("remove their component along the gender direction"), 40);
  const bal = progress(f, at("equally distant from every neutral word"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={260} x2={1660} y1={560} y2={560} stroke={C.muted} strokeWidth={4} />
        <line x1={960} x2={960} y1={180} y2={900} stroke={C.primary} strokeWidth={3} strokeDasharray="10 10" opacity={fade(f, at("Then remove"), 15)} />
      </svg>
      <div style={{ position: "absolute", left: 980, top: 180, fontSize: size.minText, color: C.primary, opacity: fade(f, at("Then remove"), 15) }}>neutral plane</div>
      <div style={{ position: "absolute", left: lerp(1300, 960, squash) - 120, width: 240, textAlign: "center", top: 420, fontSize: size.label, color: C.text, opacity: fade(f, at("most job titles"), 15) }}>programmer</div>
      <div style={{ position: "absolute", left: lerp(1300, 960, squash) - 10, top: 550, width: 20, height: 20, borderRadius: 10, background: C.secondary, opacity: fade(f, at("most job titles"), 15) }} />
      <div style={{ position: "absolute", left: lerp(500, 600, bal), top: 650, fontSize: size.label, color: C.tertiary, opacity: fade(f, at('"grandmother"'), 15) }}>grandmother</div>
      <div style={{ position: "absolute", left: lerp(1400, 1150, bal), top: 650, fontSize: size.label, color: C.secondary, opacity: fade(f, at('"grandfather"'), 15) }}>grandfather</div>
      <div style={{ position: "absolute", left: 120, top: 120, fontSize: size.label + 4, fontWeight: 700, color: C.text, opacity: fade(f, 0, 15) }}>Hard debias</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("looks clean"), 15) }}>the projection test looks clean</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const g1 = ["nurse", "receptionist", "homemaker", "dancer"], g2 = ["carpenter", "programmer", "mechanic", "pilot"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}><line x1={960} x2={960} y1={150} y2={760} stroke={C.primary} strokeWidth={3} strokeDasharray="10 10" /></svg>
      {[...g1, ...g2].map((w, i) => {
        const left = i < 4;
        const x = 960 + (left ? -1 : 1) * (60 + (i % 4) * 30) - (left ? 260 : 0), y = 220 + (i % 4) * 130;
        return <div key={w} style={{ position: "absolute", left: x, top: y, padding: "10px 20px", borderRadius: 14, border: `3px solid ${left ? C.tertiary : C.secondary}`, fontSize: size.minText, color: C.text, opacity: fade(f, i * 4, 12) }}>{w}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label + 4, color: C.negative, opacity: fade(f, at("Lipstick on a pig"), 15) }}>“Lipstick on a pig”: the groups are still there</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.muted, opacity: fade(f, at("a simple classifier can still recover"), 15) }}>a classifier still recovers the association</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 660, top: 230, width: 600, padding: "40px 0", textAlign: "center", borderRadius: 24, border: `4px solid ${C.tertiary}`, background: C.panel, fontSize: size.label + 8, color: C.text, opacity: fade(f, 0, 15) }}>sentence encoder</div>
    <div style={{ position: "absolute", left: 660, top: 520, width: 600, height: 26, borderRadius: 13, background: C.panelBorder }}><div style={{ width: `${(55 + 10 * Math.sin(f / 9)) * progress(f, at("found such associations"), 30)}%`, height: "100%", borderRadius: 13, background: C.secondary }} /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 580, textAlign: "center", fontSize: size.label, color: C.text }}>association, less consistent</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label + 2, color: C.secondary, opacity: fade(f, at("quietly shape what people find"), 15) }}>bias can shape what search returns</div>
  </div>
));

const S09 = statement([{ text: "Check how a result was produced.", at: 0 }, { text: "The bias is still real", at: "doesn't make the bias unreal", color: "secondary", size: size.label + 8 }]);
const S10 = statement([{ text: "One post-processing step is not a fix.", at: 0, color: "negative" }, { text: "Several tests · new probes · fix the data", at: "Measuring bias needs several tests", color: "primary", size: size.label + 8 }]);

export const ep13: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["Embeddings absorb stereotypes", "Measure: projections and WEAT", "Debiasing hides, does not remove"],
  citations: { s01: "Bolukbasi et al., 2016", s03: ["Blodgett et al., 2020", "Pilehvar & Camacho-Collados, 2020"], s04: "Bolukbasi et al., 2016", s05: "Caliskan et al., 2017", s06: "Bolukbasi et al., 2016", s07: "Gonen & Goldberg, 2019", s08: "May et al., 2019", s09: "Nissim et al., 2020" },
  thumbnailWords: "Biased Vectors",
};
