// RAG 10 · Multi-Hop Questions: Iterative Retrieval with Self-Ask and IRCoT
// s04 map is schematic; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { Loop } from "../../motifs";
import { ContextWindow, EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, usePanelFull, useReveal, OnScreenText } from "./util";

const MAN = "E-217: lidar firmware mismatch", REL = "Firmware 4.2 resolves a lidar firmware mismatch on the X3";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 160, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 36, color: C.text }}>My X3 shows E-217. What should I install?</div>
    <EvidenceCard id="rover-x3-manual" title="Rover X3 manual" text={MAN} left={160} top={360} width={640} at={at("One search finds")} tone="good" />
    <EvidenceCard id="firmware-4-2-notes" title="Release notes" text={REL} left={1120} top={620} width={640} at={at("That's in the release notes")} tone="dim" />
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("you first need"), 12) }}><path d="M 800 470 Q 1050 520 1120 660" fill="none" stroke={C.secondary} strokeWidth={5} strokeDasharray="10 10" /></svg>
    <div style={{ position: "absolute", left: 950, top: 470, fontSize: 30, color: C.secondary, opacity: fade(f, at("you first need"), 12) }}>second search</div>
  </div>
));

const S03 = custom((f, at) => {
  const b = at("The link between them is the bridge");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <EvidenceCard id="rover-x3-manual" title="X3 manual" text="E-217 = lidar firmware mismatch" highlight="lidar firmware mismatch" left={160} top={200} width={680} at={0} hiAt={b} />
      <EvidenceCard id="firmware-4-2-notes" title="Release notes" text="Firmware 4.2 resolves lidar firmware mismatch" highlight="lidar firmware mismatch" left={1080} top={200} width={680} at={6} hiAt={b} />
      <div style={{ position: "absolute", left: 860, top: 250, width: 200, textAlign: "center", fontSize: 32, color: C.secondary, opacity: fade(f, b, 10), transform: `scale(${1 + 0.06 * Math.sin(f / 6)})` }}>⟷ bridge</div>
      <div style={{ position: "absolute", left: 160, top: 520, fontSize: 32, color: C.text, opacity: fade(f, at("HotpotQA"), 12) }}>HotpotQA: 100k+ questions over pairs of Wikipedia paragraphs</div>
      <div style={{ position: "absolute", left: 160, top: 600, fontSize: 30, color: C.muted, opacity: fade(f, at("distractor setting"), 12) }}>distractor: 2 gold + 8 distractors</div>
      <div style={{ position: "absolute", left: 160, top: 660, fontSize: 30, color: C.primary, opacity: fade(f, at("full-wiki setting"), 12) }}>full-wiki: find them yourself — tests retrieval</div>
      <div style={{ position: "absolute", left: 160, top: 740, fontSize: 30, color: C.muted, opacity: fade(f, at("2WikiMultiHopQA"), 12) }}>2WikiMultiHopQA · MuSiQue: block shortcuts</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={160} y={140} width={1100} height={720} rx={20} fill="none" stroke={C.panelBorder} strokeWidth={3} />
      <circle cx={400} cy={500} r={22} fill={C.primary} />
      <circle cx={520} cy={420} r={18} fill={C.text} />
      <circle cx={1080} cy={260} r={18} fill={C.muted} />
      <line x1={400} y1={500} x2={520} y2={420} stroke={C.primary} strokeWidth={3} strokeDasharray="6 6" />
      <path d="M 520 420 L 1060 270" stroke={C.secondary} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, at("similar to the bridge"), 25)} />
    </svg>
    <div style={{ position: "absolute", left: 320, top: 540, fontSize: 28, color: C.primary }}>question</div>
    <div style={{ position: "absolute", left: 540, top: 370, fontSize: 28, color: C.text }}>manual</div>
    <div style={{ position: "absolute", left: 1000, top: 200, fontSize: 28, color: C.muted }}>release notes</div>
    <div style={{ position: "absolute", left: 700, top: 300, fontSize: 26, color: C.secondary, opacity: fade(f, at("similar to the bridge"), 10) }}>lidar firmware mismatch</div>
    <div style={{ position: "absolute", left: 1320, top: 260, width: 520, fontSize: 32, color: C.text, opacity: fade(f, at("rarely fixes this"), 12) }}>more documents in one go → mostly noise</div>
    <div style={{ position: "absolute", left: 1320, top: 480, width: 520, fontSize: 30, color: C.muted, opacity: fade(f, at("comparison questions"), 12) }}>comparison: two parallel searches</div>
    <div style={{ position: "absolute", left: 1320, top: 580, width: 520, fontSize: 30, color: C.secondary, opacity: fade(f, at("Decomposition handles"), 12) }}>decomposition handles both</div>
  </div>
));

const S05 = custom((f, at) => {
  const lines: [string, string][] = [["Follow-up: What does E-217 mean on the X3?", C.secondary], ["Intermediate answer: lidar firmware mismatch.", C.text], ["Follow-up: Which update fixes a lidar firmware mismatch?", C.secondary], ["Intermediate answer: firmware 4.2.", C.text], ["So the final answer is: install firmware 4.2.", C.primary]];
  const s = at("Self-Ask, makes");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 160, fontSize: 32, color: C.muted, opacity: fade(f, at("compositionality gap"), 12) }}>compositionality gap: sub-answers right, combined answer wrong</div>
      {lines.map(([t, c], i) => (
        <div key={i} style={{ position: "absolute", left: 160, top: 300 + i * 100, fontFamily: font.mono, fontSize: 32, color: c, opacity: fade(f, s + i * 25, 10) }}>{t}{c === C.secondary && <span style={{ marginLeft: 20, color: C.primary }}>→ 🔍</span>}</div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.primary, opacity: fade(f, at("inspectable trail"), 12) }}>an inspectable trail</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("interleaves retrieval");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 160, top: 160 + i * 230, width: 820, padding: "16px 22px", borderRadius: 12, border: `2px solid ${C.text}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, a + i * 40, 10) }}>reasoning sentence {i + 1} <span style={{ color: C.secondary }}>→ query</span></div>
          <div style={{ position: "absolute", left: 1060, top: 200 + i * 230, width: 600, height: 70, borderRadius: 10, border: `2px solid ${C.secondary}`, background: C.panel, opacity: fade(f, a + i * 40 + 20, 10) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.primary, opacity: fade(f, at("twenty-one points"), 12) }}>up to +21 retrieval · +15 answer quality (authors' report)</div>
      <div style={{ position: "absolute", left: 160, top: 920, fontSize: 30, color: C.muted, opacity: fade(f, at("Iter-RetGen"), 12) }}>Iter-RetGen: draft → next query → repeat</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const hops = Math.min(3, Math.floor(progress(f, at("another retrieval"), 60) * 4));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 220, fontSize: 40, color: C.text }}>hops: <span style={{ fontFamily: font.mono, color: C.secondary }}>{hops} / 3</span></div>
      <div style={{ position: "absolute", left: 200, top: 320, width: 600, height: 40, borderRadius: 10, border: `2px solid ${C.panelBorder}` }}><div style={{ height: 36, width: 196 * hops, borderRadius: 8, background: hops === 3 ? C.negative : C.primary }} /></div>
      <div style={{ position: "absolute", left: 200, top: 380, fontSize: 28, color: C.muted }}>latency budget</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("wrong first hop"), 10) }}>
        <path d="M 1000 300 L 1200 300 L 1400 200 L 1600 140" stroke={C.negative} strokeWidth={6} fill="none" />
        <path d="M 1200 300 L 1400 400 L 1600 460" stroke={C.panelBorder} strokeWidth={6} fill="none" strokeDasharray="10 8" />
      </svg>
      <div style={{ position: "absolute", left: 1300, top: 120, fontSize: 28, color: C.negative, opacity: fade(f, at("wrong first hop"), 10) }}>wrong first hop</div>
      <div style={{ position: "absolute", left: 200, top: 560, fontSize: 32, color: C.text, opacity: fade(f, at("stopping rule"), 12) }}>stop: max hops · “I can answer now” · “I can't”</div>
      <div style={{ position: "absolute", left: 200, top: 640, fontSize: 30, color: C.secondary, opacity: fade(f, at("log every hop"), 12) }}>log every hop</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <OnScreenText text="More documents won't fix a missing hop." at={0} />
    <ContextWindow left={700} top={330} height={640} title="k = 20" at={at("raising k")} cards={Array.from({ length: 20 }, (_, i) => ({ label: i === 0 ? "rover-x3-manual" : i === 1 ? "ticket-1182" : `passage ${i + 1}`, at: at("raising k") + i * 2, tone: i < 2 ? "normal" : "dim" }))} />
    <div style={{ position: "absolute", left: 1350, top: 600, fontFamily: font.sans, fontSize: 30, color: C.negative, opacity: fade(f, at("won't be in the top twenty"), 12) }}>release notes: still missing</div>
  </div>
));

const Hops: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const one = idsIn(out.find((l) => l.startsWith("one shot")) ?? "");
  const h1 = (out.find((l) => l.startsWith("hop 1")) ?? "").replace(/^hop 1:\s*/, "").slice(0, 120);
  const full = usePanelFull("s09");
  const h2 = idsIn((full.split("\n").find((l) => l.startsWith("hop 2")) ?? ""));
  return (
    <div style={{ position: "absolute", left: 1400, top: 140, width: 480, fontFamily: font.sans }}>
      {[["one shot", one.join(" · ")], ["hop 1 (bridge)", h1], ["hop 2", h2.join(" · ")]].map(([n, t], i) => (
        <div key={n} style={{ marginBottom: 30, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ fontSize: 26, color: C.muted, marginBottom: 8 }}>{n}</div>
          <div style={{ padding: "14px 18px", borderRadius: 12, border: `2px solid ${String(t).includes("firmware-4-2") ? C.primary : C.panelBorder}`, background: C.panel, fontFamily: i === 1 ? font.sans : font.mono, fontSize: 24, color: C.text, lineHeight: 1.35 }}>{t}</div>
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(Hops, { width: 1130 });

const Agent: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <>
    <Loop labels={["think", "search", "read"]} active={Math.floor(f / 40) % 3} cx={1560} cy={340} r={150} fontSize={28} />
    <div style={{ position: "absolute", left: 1400, top: 160, width: 480, fontFamily: font.sans }}>
      <div style={{ position: "relative", height: 400 }} />
      <div style={{ padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 28, color: C.text, lineHeight: 1.35, opacity: fade(f, a, 12) }}>{out.join(" ").slice(0, 200)}</div>
    </div>
    </>
  );
};
const S10 = notebookWith(Agent, { width: 1150 });

export const ragEp10: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Chains via a bridge fact", "Self-Ask · IRCoT · Iter-RetGen", "Budgets and stopping rules"],
  citations: { s03: ["Yang et al., 2018 (HotpotQA)", "Ho et al., 2020", "Trivedi et al., 2022 (MuSiQue)"], s05: "Press et al., 2023 (Self-Ask)", s06: ["Trivedi et al., 2023 (IRCoT)", "Shao et al., 2023"] },
  thumbnailWords: "Two Searches Needed",
};
void lerp;
