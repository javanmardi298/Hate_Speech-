// RAG 22 · LLM-as-a-Judge: RAGAS, ARES and Their Biases
// s01 scores are illustrative; reported numbers are the papers'; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => {
  const pair = at("compares two answers");
  const swap = progress(f, at("when we swap"), 15);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 760, top: 160, width: 400, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 30, color: C.text }}>answer</div>
      {[["⚖ 9/10", 360, C.primary], ["⚖ 4/10", 1300, C.negative]].map(([t, x, c], i) => <div key={i} style={{ position: "absolute", left: x as number, top: 160, fontSize: 44, color: c as string, opacity: fade(f, 8 + i * 12, 10) }}>{t as string}</div>)}
      {[0, 1].map((i) => {
        const pos = i === 0 ? lerp(0, 1, swap) : lerp(1, 0, swap);
        return <div key={i} style={{ position: "absolute", left: 460 + pos * 560, top: 520, width: 440, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${pos < 0.5 ? C.secondary : C.panelBorder}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, pair, 10) }}>Answer {"AB"[i]}</div>;
      })}
      <div style={{ position: "absolute", left: 460, top: 640, fontSize: 30, color: C.secondary, opacity: fade(f, pair + 20, 10) }}>judge: first ✓</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("who judges the judges"), 12) }}>Who judges the judges?</div>
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["judge vs humans", 0.82, C.primary], ["human vs human", 0.81, C.secondary]].map(([l, v, c], i) => (
      <div key={l as string} style={{ position: "absolute", left: 160, top: 220 + i * 110, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, at("agreed with human preferences") + i * 10, 10) }}>
        <div style={{ width: 300, fontSize: 30, color: C.text }}>{l as string}</div>
        <div style={{ height: 50, width: 700 * (v as number) * progress(f, at("agreed with human preferences") + i * 10, 20), borderRadius: 8, background: c as string }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: 1220, top: 230, fontSize: 32, color: C.text, opacity: fade(f, at("agreed with human preferences"), 10) }}>&gt; 80% agreement</div>
    {[["position bias", "Position bias"], ["verbosity bias", "Verbosity bias"], ["self-enhancement", "self-enhancement"]].map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + i * 500, top: 520, width: 440, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.negative}`, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
    <div style={{ position: "absolute", left: 160, top: 700, width: 1600, fontSize: 30, color: C.primary, opacity: fade(f, at("Simple mitigations"), 12) }}>both orders · justification first · rubric with examples · reference answer</div>
  </div>
));

const S04 = custom((f, at) => {
  const claims = ["Batteries: 12 months", "Robots: 24 months", "Covers defects", "Free shipping"];
  const ok = [true, true, true, false];
  const fa = at("breaks the answer into individual statements");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {claims.map((c, i) => <div key={c} style={{ position: "absolute", left: 160, top: 200 + i * 110, width: 540, padding: "16px 20px", borderRadius: 30, border: `3px solid ${f > at("checks each statement") + i * 6 ? (ok[i] ? C.primary : C.negative) : C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, fa + i * 6, 10) }}>{c}<span style={{ float: "right", opacity: fade(f, at("checks each statement") + i * 6, 8), color: ok[i] ? C.primary : C.negative }}>{ok[i] ? "✓" : "✗"}</span></div>)}
      <div style={{ position: "absolute", left: 160, top: 680, fontSize: 34, color: C.text, opacity: fade(f, at("share that's supported"), 10) }}>faithfulness = 3/4</div>
      <div style={{ position: "absolute", left: 1000, top: 200, width: 760, opacity: fade(f, at("Answer relevance"), 12) }}>
        <div style={{ fontSize: 30, color: C.secondary }}>answer relevance</div>
        {["How long is the battery warranty?", "What does the warranty cover?"].map((q, i) => <div key={q} style={{ marginTop: 18, padding: "14px 18px", borderRadius: 12, border: `2px dashed ${C.secondary}`, fontSize: 26, color: C.text }}>{q}</div>)}
        <div style={{ marginTop: 22, fontSize: 26, color: C.muted }}>↔ compared with the original question's embedding</div>
      </div>
      <div style={{ position: "absolute", left: 1000, top: 700, fontSize: 28, color: C.muted, opacity: fade(f, at("context precision and recall"), 12) }}>later: context precision and recall (with references)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const steps: [string, string][] = [["synthetic Q&A", "generates synthetic training data"], ["fine-tuned small judges", "fine-tunes small"], ["thousands of labels", "labels thousands"], ["PPI", "prediction-powered inference"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {steps.map(([l, cue], i) => (
        <React.Fragment key={l}>
          <div style={{ position: "absolute", left: 120 + i * 440, top: 300, width: 380, padding: "34px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${i === 3 ? C.secondary : C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>
          {i < 3 && <div style={{ position: "absolute", left: 505 + i * 440, top: 320, fontSize: 40, color: C.muted, opacity: fade(f, at(steps[i + 1][1]), 10) }}>→</div>}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1440, top: 480, width: 300, padding: "18px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.tertiary}`, fontSize: 26, color: C.text, opacity: fade(f, at("few hundred examples"), 10) }}>few hundred human labels ↑</div>
      <div style={{ position: "absolute", left: 360, top: 680, width: 1200, height: 6, background: C.panelBorder, opacity: fade(f, at("confidence interval"), 10) }} />
      <div style={{ position: "absolute", left: lerp(560, 860, progress(f, at("much narrower"), 20)), top: 660, width: lerp(800, 200, progress(f, at("much narrower"), 20)), height: 46, borderRadius: 23, background: `${C.secondary}55`, border: `3px solid ${C.secondary}`, opacity: fade(f, at("confidence interval"), 10) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("confidence interval"), 10) }}>valid interval, much narrower than humans alone</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const g = ["claim recall", "context precision", "context utilization", "noise sensitivity", "hallucination"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["answer", "reference", "context"].map((r, i) => <div key={r} style={{ position: "absolute", left: 160, top: 220 + i * 110, width: 240, fontSize: 30, color: C.text, opacity: fade(f, at("comparing claims") + i * 6, 10) }}>{r}</div>)}
      {Array.from({ length: 15 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 420 + (i % 5) * 110, top: 210 + Math.floor(i / 5) * 110, width: 90, height: 80, borderRadius: 10, background: [C.primary, C.panelBorder, C.secondary][(i * 7) % 3], opacity: 0.7 * fade(f, at("comparing claims") + i * 2, 8) }} />)}
      {g.map((x, i) => <div key={x} style={{ position: "absolute", left: 1100, top: 200 + i * 100, width: 600, padding: "16px 22px", borderRadius: 12, border: `3px solid ${C.tertiary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("a diagnosis rather than a grade") + i * 6, 10) }}>{x}</div>)}
      <div style={{ position: "absolute", left: 160, top: 760, fontSize: 30, color: C.primary, opacity: fade(f, at("correlated better"), 12) }}>better correlation with humans (their meta-evaluation)</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const steps: [string, string][] = [["200 answers labeled by 2 humans", "Label a sample"], ["human agreement (κ)", "agree with each other"], ["judge vs humans", "judge's agreement"], ["different model family", "different model family"], ["versioned judge prompt", "Fix the judge's model version"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {steps.map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 160 + i * 60, top: 170 + i * 130, width: 1000, padding: "20px 26px", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{i + 1}. {l}</div>)}
      <div style={{ position: "absolute", left: 1300, top: 780, width: 520, fontSize: 30, color: C.secondary, opacity: fade(f, at("criteria drift"), 12) }}>expect criteria drift: version your rubric</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="An unvalidated judge is an opinion." at={0} />
    {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 640 + i * 420, top: 480, width: 220, height: 220, borderRadius: 110, border: `4px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: C.text, transform: `rotate(${Math.sin(f / 8 + i) * 6}deg)` }}>{i ? "judge" : "generator"}</div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 30, color: C.negative, opacity: fade(f, at("an interested party"), 12) }}>no human in the loop</div>
  </div>
));

const Faith: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const score = Number(out[0]);
  const items = [...out.slice(1).join(" ").matchAll(/\((['"])(.*?)\1,\s*(True|False)\)/g)].map((m) => [m[2], m[3] === "True"] as const).slice(0, 5);
  return (
    <div style={{ position: "absolute", left: 1230, top: 170, width: 660, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted }}>faithfulness</div>
      <div style={{ marginTop: 8, height: 44, width: 600, borderRadius: 10, border: `2px solid ${C.panelBorder}` }}><div style={{ height: 40, width: 596 * (Number.isNaN(score) ? 0 : score) * progress(f, a, 20), borderRadius: 8, background: C.primary }} /></div>
      <div style={{ marginTop: 6, fontFamily: font.mono, fontSize: 36, color: C.text, opacity: fade(f, a, 10) }}>{out[0]}</div>
      {items.map(([c, ok], i) => <div key={i} style={{ marginTop: 12, padding: "10px 14px", borderRadius: 10, border: `2px solid ${ok ? C.primary : C.negative}`, background: C.panel, fontSize: 22, color: C.text, opacity: fade(f, a + 10 + i * 6, 10) }}>{ok ? "✓" : "✗"} {c.slice(0, 70)}</div>)}
    </div>
  );
};
const S09 = notebookWith(Faith, { width: 1130 });

const Pair: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const v1 = (out.find((l) => l.startsWith("good first")) ?? "").split(":").pop()?.trim();
  const v2 = (out.find((l) => l.startsWith("good second")) ?? "").split(":").pop()?.trim();
  const consistent = v1 === "1" && v2 === "2";
  return (
    <div style={{ position: "absolute", left: 1240, top: 220, width: 640, fontFamily: font.sans }}>
      {[["good answer first", v1], ["good answer second", v2]].map(([l, v], i) => <div key={l} style={{ marginBottom: 26, display: "flex", justifyContent: "space-between", padding: "16px 22px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, a + i * 15, 10) }}>{l}<span style={{ fontFamily: font.mono, color: C.secondary }}>→ {v}</span></div>)}
      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: C.text, opacity: fade(f, a + 35, 10) }}><div style={{ width: 36, height: 36, borderRadius: 18, background: consistent ? C.primary : C.secondary }} />{consistent ? "consistent" : "inconsistent"}</div>
    </div>
  );
};
const S10 = notebookWith(Pair, { width: 1150 });

export const ragEp22: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s07",
  recapLabels: ["Judges scale, with biases", "RAGAS · ARES + PPI · RAGChecker", "Validate, version, re-check"],
  citations: { s03: ["Zheng et al., 2023", "Wang et al., 2024", "Panickssery et al., 2024"], s04: "Es et al., 2024 (RAGAS)", s05: ["Saad-Falcon et al., 2024 (ARES)", "Angelopoulos et al., 2023"], s06: "Ru et al., 2024 (RAGChecker)", s07: "Shankar et al., 2024" },
  thumbnailWords: "Judging the Judges",
};
