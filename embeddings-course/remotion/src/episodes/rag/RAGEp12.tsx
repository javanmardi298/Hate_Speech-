// RAG 12 · Grounded Answers: Prompting, Abstention and Sufficient Context
// s01 wrong answer is the guide's illustration; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress } from "../../templates";
import { ContextWindow, EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelFull, useReveal, MiniPipeline, OnScreenText } from "./util";

const LEAVE = "Lumen offers 20 weeks of paid parental leave. Employees are eligible after 6 months of employment.";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 160, width: 820, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 34, color: C.text }}>I started three months ago. Can I take paid parental leave now?</div>
    <div style={{ position: "absolute", left: 140, top: 360, width: 820, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 34, color: C.text, opacity: fade(f, at("The assistant says yes"), 10) }}>Yes, you get 20 weeks of paid leave.<span style={{ marginLeft: 20, color: C.negative, opacity: fade(f, at("didn't stick"), 10) }}>✗</span></div>
    <EvidenceCard id="parental-leave" title="Parental leave" meta="parental-leave" text={LEAVE} highlight="eligible after 6 months of employment" left={1080} top={300} width={700} at={at("The right document was retrieved")} hiAt={at("eligible after six months")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("The evidence was there"), 12) }}>the evidence was there</div>
  </div>
));

const BLOCKS: [string, string, string][] = [["task", "A task", C.text], ["rules", "Rules", C.secondary], ["sources with ids + dates", "Then the sources", C.primary], ["question", "Then the question", C.tertiary], ["format", "fixed phrase", C.muted]];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <MiniPipeline active="Generate" at={6} />
    {BLOCKS.map(([l, cue, c], i) => (
      <div key={l} style={{ position: "absolute", left: 260, top: 280 + i * 120, width: 760, padding: "22px 28px", borderRadius: 14, border: `3px solid ${c}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10), transform: `translateX(${(1 - progress(f, at(cue), 10)) * -40}px)` }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 1100, top: 420, width: 700, padding: "22px 26px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 32, color: C.text, boxShadow: `0 0 ${24 * progress(f, at("say so in a fixed phrase"), 12)}px ${C.secondary}`, opacity: fade(f, at("say so in a fixed phrase"), 10) }}>If not in the sources, say so.</div>
    <div style={{ position: "absolute", left: 1100, top: 600, width: 700, fontSize: 30, color: C.muted, opacity: fade(f, at("prefer the newer"), 10) }}>prefer the newer of two conflicting sources</div>
    <div style={{ position: "absolute", left: 1100, top: 700, width: 700, fontSize: 30, color: C.negative, opacity: fade(f, at("Retrieved text is data"), 10) }}>retrieved text is data, not instructions</div>
  </div>
));

const S04 = custom((f, at) => {
  const s = at("sufficient context"), ins = at("when it's insufficient");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <ContextWindow left={220} top={180} height={520} width={480} title="sufficient" at={s} cards={[{ label: "eligible after 6 months", at: s + 6, tone: "good" }, { label: "20 weeks paid", at: s + 12, tone: "good" }, { label: "remote work", at: s + 18 }]} />
      <ContextWindow left={1080} top={180} height={520} width={480} title="insufficient" at={at("relevant without being sufficient")} cards={[{ label: "leave overview", at: at("relevant without being sufficient") + 6 }, { label: "- - - key fact missing - - -", at: at("relevant without being sufficient") + 12, tone: "dim" }, { label: "remote work", at: at("relevant without being sufficient") + 18 }]} />
      <div style={{ position: "absolute", left: 1080, top: 760, padding: "16px 22px", borderRadius: 14, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, ins, 10) }}>answers anyway ✗</div>
      <div style={{ position: "absolute", left: 220, top: 860, fontSize: 30, color: C.secondary, opacity: fade(f, at("Their proposed fix"), 12) }}>sufficiency signal + confidence → when to answer</div>
      <div style={{ position: "absolute", left: 220, top: 920, fontSize: 28, color: C.muted, opacity: fade(f, at("negative rejection"), 12) }}>RGB: negative rejection</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const tug = Math.sin(f / 12) * 20 * progress(f, at("conflicts with their memory"), 10);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 220, top: 300, width: 520, padding: "34px 30px", borderRadius: 60, border: `3px dashed ${C.tertiary}`, background: `${C.tertiary}14`, fontSize: 34, color: C.text, textAlign: "center", transform: `translateX(${-tug}px)` }}>memory: “the warranty is 12 months”</div>
      <EvidenceCard id="warranty" title="Warranty" meta="warranty" text="Lumen robots are covered by a warranty of 24 months." highlight="24 months" left={1100} top={300} width={620} at={4} hiAt={10} />
      <div style={{ position: "absolute", left: 800, top: 340, fontSize: 60, color: C.secondary }}>⟷</div>
      <div style={{ position: "absolute", left: 220, top: 600, fontSize: 30, color: C.muted, opacity: fade(f, at("clung to what they had memorized"), 12) }}>earlier readers: clung to memory</div>
      <div style={{ position: "absolute", left: 220, top: 660, fontSize: 30, color: C.primary, opacity: fade(f, at("highly receptive"), 12) }}>today: coherent evidence usually wins</div>
      <div style={{ position: "absolute", left: 220, top: 720, fontSize: 30, color: C.secondary, opacity: fade(f, at("confirmation bias"), 12) }}>mixed evidence: confirmation bias</div>
      <div style={{ position: "absolute", left: 220, top: 800, fontSize: 32, color: C.negative, opacity: fade(f, at("Convincing misinformation"), 12) }}>convincing misinformation can win too</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const notes: [string, string][] = [["parental-leave", "relevant: yes, says 6-month rule"], ["remote-work", "relevant: no"], ["it-onboarding", "partly"]];
  const a = at("short reading note");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {notes.map(([id, n], i) => (
        <React.Fragment key={id}>
          <EvidenceCard id={id} title={id} left={160} top={180 + i * 200} width={560} at={i * 4} />
          <div style={{ position: "absolute", left: 780, top: 200 + i * 200, fontSize: 32, color: C.secondary, fontStyle: "italic", opacity: fade(f, a + i * 12, 10) }}>✎ {n}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1300, top: 480, width: 480, padding: "22px 26px", borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at("answers from the notes"), 12) }}>Not yet: eligible after 6 months [parental-leave]</div>
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.muted, opacity: fade(f, at("more reliable"), 12) }}>more robust to noise · more reliable “unknown”</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="'Use only the context' isn't enough." at={0} />
    <div style={{ position: "absolute", left: 300, top: 460, padding: "20px 28px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text }}>rule: answer only from context</div>
    <div style={{ position: "absolute", left: 1000, top: 460, padding: "20px 28px", borderRadius: 14, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("dropping a condition"), 10) }}>“Yes, 20 weeks.” ✗</div>
    <div style={{ position: "absolute", left: 300, top: 640, fontSize: 30, color: C.secondary, opacity: fade(f, at("explicit abstention phrase"), 12) }}>abstention phrase · sufficiency check · “not in sources” test questions</div>
    <div style={{ position: "absolute", left: 300, top: 720, fontSize: 30, color: C.muted, opacity: fade(f, at("measure abstention"), 12) }}>measure abstention: when it should, when it shouldn't</div>
  </div>
));

const Template: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 1400, top: 200, width: 480, fontFamily: font.sans }}>
      {BLOCKS.slice(1, 5).map(([l, , c], i) => <div key={l} style={{ marginBottom: 18, padding: "16px 20px", borderRadius: 12, border: `3px solid ${c}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, 20 + i * 30, 10) }}>{l}</div>)}
      <div style={{ marginTop: 20, padding: "16px 20px", borderRadius: 12, border: `3px solid ${C.secondary}`, fontFamily: font.mono, fontSize: 30, color: C.secondary, opacity: fade(f, 150, 10) }}>NOT IN SOURCES</div>
    </div>
  );
};
const S08 = notebookWith(Template, { width: 1150 });

const Sufficiency: React.FC = () => {
  const out = usePanelFull("s09").split("\n").filter((l) => l.trim());
  const f = useCurrentFrame();
  const a = useReveal();
  const rows: [string, string][] = [];
  for (const l of out) { const m = l.match(/^(True|False)\s*\|\s*(.*)$/); if (m) rows.push([m[1], m[2]]); else if (rows.length) rows[rows.length - 1][1] += " " + l; }
  const qs = ["parental leave", "dental plan"];
  return (
    <div style={{ position: "absolute", left: 1400, top: 160, width: 480, fontFamily: font.sans }}>
      {rows.slice(0, 2).map(([s, ans], i) => (
        <div key={i} style={{ marginBottom: 34, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 28, color: C.muted }}>{qs[i]}<span style={{ padding: "4px 14px", borderRadius: 8, background: s === "True" ? C.primary : C.negative, color: C.background, fontWeight: 700, fontSize: 24 }}>{s === "True" ? "YES" : "NO"}</span></div>
          <div style={{ marginTop: 10, padding: "14px 18px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 25, color: C.text, lineHeight: 1.35 }}>{ans.trim().slice(0, 170)}</div>
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(Sufficiency, { width: 1130 });

export const ragEp12: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Sources, exact numbers, citations, abstain", "Check sufficiency before answering", "Convincing evidence beats memory"],
  citations: { s03: "Wallace et al., 2024", s04: ["Joren et al., 2025", "Chen et al., 2024 (RGB)"], s05: ["Longpre et al., 2021", "Xie et al., 2024"], s06: "Yu et al., 2024 (Chain-of-Note)" },
  thumbnailWords: "Say I Don't Know",
};
