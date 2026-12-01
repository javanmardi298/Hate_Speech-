// RAG 15 · Adaptive Retrieval: When and How Much to Retrieve
// s04 token probabilities are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal, MiniPipeline } from "./util";

const S01 = custom((f, at) => {
  const qs: [string, string][] = [["Thanks, that helped!", "Thanks, that helped"], ["What is the X2's payload?", "A simple lookup"], ["X3 shows E-217 — install what?", "the hard, two-step question"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {qs.map(([q, cue], i) => (
        <div key={q} style={{ position: "absolute", left: 120, top: 200 + i * 230, width: 1680, opacity: fade(f, at(cue), 10) }}>
          <div style={{ display: "inline-block", width: 480, padding: "16px 20px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 28, color: C.text }}>{q}</div>
          {["search", "rerank", "3 passages"].map((s, k) => <div key={s} style={{ display: "inline-block", marginLeft: 20, padding: "16px 22px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 26, color: C.muted, opacity: fade(f, at(cue) + 8 + k * 5, 8) }}>{s}</div>)}
          <div style={{ display: "inline-block", marginLeft: 30, fontSize: 30, color: i === 1 ? C.primary : C.negative, opacity: fade(f, at(cue) + 30, 8) }}>{["⏱ cluttered", "⏱ ok", "⏱ fails ✗"][i]}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, at("One fixed recipe"), 12) }}>too much for easy · too little for hard</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const g: [string, string, number, number][] = [["rare or popular?", "how rare the knowledge is", 360, 380], ["model confident?", "model's own uncertainty", 1260, 380], ["question complex?", "question's complexity", 360, 700], ["results any good?", "quality of what retrieval returns", 1260, 700]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <MiniPipeline active="Retrieve" at={6} />
      <div style={{ position: "absolute", left: 860, top: 480, width: 200, height: 200, transform: "rotate(45deg)", border: `4px solid ${C.secondary}`, background: C.panel, opacity: fade(f, 10, 10) }} />
      <div style={{ position: "absolute", left: 860, top: 555, width: 200, textAlign: "center", fontSize: 32, color: C.text }}>retrieve?</div>
      {g.map(([l, cue, x, y]) => (
        <div key={l} style={{ position: "absolute", left: x, top: y, width: 320, textAlign: "center", opacity: fade(f, at(cue), 10) }}>
          <svg width={120} height={70}><path d="M 10 65 A 50 50 0 0 1 110 65" fill="none" stroke={C.panelBorder} strokeWidth={8} /><path d="M 10 65 A 50 50 0 0 1 110 65" fill="none" stroke={C.primary} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - 0.7 * progress(f, at(cue), 15)} /></svg>
          <div style={{ fontSize: 30, color: C.text }}>{l}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("All four are cheap"), 12) }}>all four are cheap to compute</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const words: [string, number][] = [["The", 0.92], ["X3", 0.88], ["battery", 0.9], ["lasts", 0.81], ["about", 0.7], ["11", 0.18], ["hours", 0.85], ["per", 0.4], ["charge", 0.83]];
  const pause = at("turns the draft into a search query");
  const re = at("regenerates the sentence");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 300, display: "flex", gap: 22, flexWrap: "wrap", width: 1600 }}>
        {words.map(([w, p], i) => {
          const low = p < 0.5;
          const shown = f > re + 10 && w === "11" ? "9" : w;
          return <div key={i} style={{ textAlign: "center", opacity: fade(f, at("drafts its next sentence") + i * 4, 6) }}>
            <div style={{ fontSize: 48, color: low && f > at("low probability") && f < re + 10 ? C.secondary : C.primary }}>{shown}</div>
            <div style={{ fontFamily: font.mono, fontSize: 22, color: C.muted }}>{p.toFixed(2)}</div>
          </div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 160, top: 500, padding: "16px 22px", borderRadius: 14, border: `3px dashed ${C.secondary}`, fontSize: 30, color: C.text, opacity: fade(f, pause, 10) }}>🔍 X3 battery hours per charge</div>
      <EvidenceCard id="rover-x3-manual" title="Rover X3 manual" text="battery life 9 hours on a full charge" highlight="9 hours" left={900} top={480} width={640} at={pause + 15} hiAt={re} />
      <div style={{ position: "absolute", left: 160, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("long answers"), 12) }}>retrieve only where, and when, the model is unsure (illustrative probabilities)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const bins: [string, string, string][] = [["A", "no retrieval", "small"], ["B", "one retrieval", "medium"], ["C", "multi-step", "large"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 420, width: 300, padding: "40px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.secondary}`, fontSize: 32, color: C.text, opacity: fade(f, at("A small classifier"), 10) }}>small classifier</div>
      {bins.map(([b, l, c], i) => (
        <div key={b} style={{ position: "absolute", left: 760, top: 200 + i * 240, width: 960, display: "flex", gap: 30, alignItems: "center", opacity: fade(f, at("whether it needs no retrieval") + i * 10, 10) }}>
          <div style={{ width: 100, height: 100, borderRadius: 16, border: `3px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, color: C.text }}>{b}</div>
          <div style={{ width: 360, fontSize: 34, color: C.text }}>{l}</div>
          <div style={{ height: 30, width: [80, 200, 400][i], borderRadius: 8, background: C.secondary }} />
          <div style={{ fontSize: 26, color: C.muted }}>{c}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("training labels come from"), 12) }}>labels: which strategy answered correctly</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const outs: [string, string, string][] = [["correct", "If they look correct", "keep useful strips"], ["incorrect", "If they look wrong", "discard → 🌐 other source"], ["ambiguous", "If it's unsure", "both"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 430, width: 320, padding: "40px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.secondary}`, fontSize: 32, color: C.text, opacity: fade(f, at("lightweight evaluator"), 10) }}>grader</div>
      {outs.map(([l, cue, d], i) => (
        <div key={l} style={{ position: "absolute", left: 700, top: 200 + i * 240, width: 1000, padding: "26px 30px", borderRadius: 16, border: `3px solid ${[C.primary, C.negative, C.tertiary][i]}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10) }}><b>{l}</b> — {d}</div>
      ))}
      <div style={{ position: "absolute", left: 140, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("Self-RAG, from Episode fourteen"), 12) }}>Self-RAG: a learned “retrieve” token</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const steps: [string, string][] = [["router", "A cheap router"], ["single-step hybrid + rerank", "simple questions"], ["score below threshold?", "quality gate"], ["escalate: rewrite, multi-hop, other source, or abstain", "escalate"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {steps.map(([l, cue], i) => (
        <div key={l} style={{ position: "absolute", left: 160 + i * 100, top: 180 + i * 170, width: 1100, padding: "26px 30px", borderRadius: 16, border: `3px solid ${[C.secondary, C.primary, C.tertiary, C.negative][i]}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("health signals"), 12) }}>log routing and escalation rates: health signals</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="'Are you sure?' is a weak signal." at={0} />
    <div style={{ position: "absolute", left: 600, top: 460, padding: "26px 36px", borderRadius: 30, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 40, color: C.text, opacity: fade(f, at("are you sure"), 10) }}>“I'm 95% confident.” <span style={{ color: C.negative, opacity: fade(f, at("overconfident"), 10) }}>✗</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 32, color: C.primary, opacity: fade(f, at("Prefer signals you can measure"), 12) }}>retrieval scores · sufficiency checks · token probabilities</div>
  </div>
));

const Routes: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.includes("|"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1240, top: 220, width: 640, fontFamily: font.sans }}>
      {out.map((l, i) => {
        const [lab, q] = l.split("|");
        return <div key={i} style={{ marginBottom: 26, display: "flex", gap: 16, alignItems: "center", opacity: fade(f, a + i * 12, 10) }}>
          <div style={{ width: 150, padding: "8px 0", textAlign: "center", borderRadius: 8, background: [C.muted, C.primary, C.secondary][["CHAT", "SIMPLE", "COMPLEX"].indexOf(lab.trim())] ?? C.muted, color: C.background, fontWeight: 700, fontSize: 24 }}>{lab.trim()}</div>
          <div style={{ fontSize: 26, color: C.text }}>{q.trim()}</div>
        </div>;
      })}
    </div>
  );
};
const S09 = notebookWith(Routes, { width: 1150 });

const Cascade: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const esc = out.findIndex((l) => l.includes("escalate"));
  const first = (esc > 0 ? out.slice(0, esc) : out.slice(0, 1)).join(" ").slice(0, 170);
  return (
    <div style={{ position: "absolute", left: 1230, top: 200, width: 660, fontFamily: font.sans }}>
      <div style={{ fontSize: 26, color: C.muted }}>X2 payload</div>
      <div style={{ marginTop: 8, padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 25, color: C.text, lineHeight: 1.35, opacity: fade(f, a + 20, 12) }}>{first}</div>
      <div style={{ marginTop: 36, fontSize: 26, color: C.muted }}>1998 World Cup</div>
      <div style={{ marginTop: 8, padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 25, color: C.secondary, opacity: fade(f, a, 12) }}>{esc >= 0 ? out[esc] : ""}</div>
    </div>
  );
};
const S10 = notebookWith(Cascade, { width: 1130 });

export const ragEp15: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s07",
  recapLabels: ["One recipe fits no question", "Rarity · uncertainty · complexity · quality", "Cascade with a quality gate"],
  citations: { s03: "Mallen et al., 2023", s04: "Jiang et al., 2023 (FLARE)", s05: "Jeong et al., 2024 (Adaptive-RAG)", s06: ["Yan et al., 2024 (Corrective RAG)", "Asai et al., 2024 (Self-RAG)"], s08: "Xiong et al., 2024" },
  thumbnailWords: "Retrieve or Not?",
};
void lerp;
