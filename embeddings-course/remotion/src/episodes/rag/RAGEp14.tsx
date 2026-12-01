// RAG 14 · Training for RAG: RA-DIT, Self-RAG, RAFT and Fine-Tuning
// s07 bars and curve are schematic shapes of the cited findings; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal } from "./util";

const Fork: React.FC<{ f: number; left: string; at: number }> = ({ f, left, at }) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><path d="M 960 1000 L 960 640 L 560 340 M 960 640 L 1360 340" stroke={C.panelBorder} strokeWidth={40} fill="none" strokeLinecap="round" /></svg>
    <div style={{ position: "absolute", left: 300, top: 200, width: 520, padding: "22px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 34, color: C.text }}>{left}</div>
    <div style={{ position: "absolute", left: 1100, top: 200, width: 520, padding: "22px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 34, color: C.text }}>Retrieve from our documents</div>
  </div>
);

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Fork f={f} at={0} left="Fine-tune on our documents" />
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 900 + i * 10, top: 860 - i * 22, width: 120, height: 20, borderRadius: 4, background: C.tertiary, opacity: fade(f, 10, 10) }} />)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 960, textAlign: "center", fontFamily: font.sans, fontSize: 34, color: C.secondary, opacity: fade(f, at("more interesting"), 12) }}>tested directly — not a simple yes or no</div>
  </div>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["web text", "learned from web text"], ["instructions and chats", "instructions and conversations"]].map(([l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 560, top: 640 - i * 150, width: 800, padding: "36px 0", textAlign: "center", borderRadius: 14, background: `${[C.primary, C.secondary][i]}33`, border: `3px solid ${[C.primary, C.secondary][i]}`, fontSize: 34, color: C.text, opacity: fade(f, at(cue), 12) }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 560, top: 190, width: 800, padding: "36px 0", textAlign: "center", borderRadius: 14, border: `4px dashed ${C.negative}`, fontSize: 32, color: C.text, opacity: fade(f, at("Very little of that"), 12) * (0.6 + 0.4 * Math.sin(f / 6)) }}>read noisy passages, ignore distractors, cite</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 400, width: 360, padding: "60px 0", textAlign: "center", borderRadius: 20, border: `3px solid ${C.tertiary}`, fontSize: 38, color: C.text }}>language model</div>
    <div style={{ position: "absolute", left: 1260, top: 400, width: 360, padding: "60px 0", textAlign: "center", borderRadius: 20, border: `3px solid ${C.primary}`, fontSize: 38, color: C.text }}>retriever</div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M 1260 430 Q 960 250 660 430" fill="none" stroke={C.secondary} strokeWidth={5} opacity={fade(f, at("First, fine-tune the language model"), 10)} markerEnd="" />
      <path d="M 660 560 Q 960 740 1260 560" fill="none" stroke={C.primary} strokeWidth={5} opacity={fade(f, at("Second, fine-tune the retriever"), 10)} />
    </svg>
    <div style={{ position: "absolute", left: 660, top: 230, width: 600, textAlign: "center", fontSize: 30, color: C.secondary, opacity: fade(f, at("First, fine-tune the language model"), 10) }}>step 1: learn to use retrieved passages</div>
    <div style={{ position: "absolute", left: 660, top: 720, width: 600, textAlign: "center", fontSize: 30, color: C.primary, opacity: fade(f, at("Second, fine-tune the retriever"), 10) }}>step 2: fetch what the model finds useful</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("the two together help more"), 12) }}>each step helps; both together help more</div>
  </div>
));

const TAGS: [string, string][] = [["Retrieve?", "whether to retrieve"], ["Relevant?", "passage is relevant"], ["Supported?", "supported by it"], ["Useful?", "response is useful"]];
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 300, width: 1600, fontSize: 36, color: C.text, lineHeight: 2.2 }}>
      {TAGS.map(([t, cue], i) => (
        <React.Fragment key={t}>
          <span style={{ padding: "6px 14px", borderRadius: 8, background: [C.primary, C.secondary, C.tertiary, C.muted][i], color: C.background, fontSize: 28, fontWeight: 700, opacity: fade(f, at(cue), 10) }}>{t}</span>
          <span style={{ opacity: fade(f, at(cue) + 6, 10) }}>{[" Batteries are covered ", " for 12 months ", " [warranty] ", " … "][i]}</span>
        </React.Fragment>
      ))}
    </div>
    <div style={{ position: "absolute", left: 160, top: 640, fontSize: 30, color: C.muted, opacity: fade(f, at("critic model"), 12) }}>labels from a critic model, offline</div>
    <div style={{ position: "absolute", left: 160, top: 710, fontSize: 30, color: C.primary, opacity: fade(f, at("become controls"), 12) }}>inference: retrieve only when needed · prefer supported continuations</div>
    <div style={{ position: "absolute", left: 160, top: 780, fontSize: 30, color: C.negative, opacity: fade(f, at("The cost"), 12) }}>needs training with new tokens</div>
  </div>
));

const S06 = custom((f, at) => {
  const g = at("the golden document that answers it");
  const miss = at("the golden document is removed");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1].map((s) => (
        <div key={s} style={{ position: "absolute", left: 200 + s * 780, top: 220, opacity: fade(f, s ? miss : g, 12) }}>
          <div style={{ fontSize: 30, color: C.muted, marginBottom: 14 }}>{s ? "golden removed" : "golden + distractors"}</div>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ marginBottom: 14, width: 560, padding: "16px 20px", borderRadius: 12, border: `3px solid ${!s && k === 1 ? C.secondary : C.panelBorder}`, background: C.panel, fontSize: 28, color: !s && k === 1 ? C.text : C.muted }}>{!s && k === 1 ? "★ golden document" : "distractor"}</div>)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 200, top: 720, width: 1500, padding: "18px 24px", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, at("quote the golden document"), 12) }}>##begin_quote## Batteries are covered for 12 months. ##end_quote## …</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const b = at("Retrieval consistently won");
  const h = at("tendency to hallucinate increases");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 160, fontSize: 32, color: C.text, opacity: fade(f, at("Oded Ovadia"), 12) }}>injecting knowledge</div>
      {[["retrieval", 420, C.primary], ["fine-tuning on documents", 170, C.secondary]].map(([l, hh, c], i) => (
        <React.Fragment key={l as string}>
          <div style={{ position: "absolute", left: 200 + i * 300, top: 760 - lerp(0, hh as number, progress(f, b + i * 6, 20)), width: 180, height: lerp(0, hh as number, progress(f, b + i * 6, 20)), borderRadius: "10px 10px 0 0", background: c as string }} />
          <div style={{ position: "absolute", left: 150 + i * 300, top: 780, width: 280, textAlign: "center", fontSize: 26, color: C.text, opacity: fade(f, b, 10) }}>{l as string}</div>
        </React.Fragment>
      ))}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("Zorik Gekhman"), 12) }}>
        <line x1={1000} y1={760} x2={1760} y2={760} stroke={C.muted} strokeWidth={3} /><line x1={1000} y1={760} x2={1000} y2={300} stroke={C.muted} strokeWidth={3} />
        <path d="M 1000 700 Q 1400 690 1740 360" fill="none" stroke={C.negative} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, h, 30)} />
      </svg>
      <div style={{ position: "absolute", left: 1010, top: 790, fontSize: 26, color: C.muted, opacity: fade(f, at("Zorik Gekhman"), 12) }}>new facts learned during fine-tuning →</div>
      <div style={{ position: "absolute", left: 1500, top: 300, fontSize: 28, color: C.negative, opacity: fade(f, h, 12) }}>hallucination</div>
      <div style={{ position: "absolute", left: 160, top: 900, fontSize: 30, color: C.secondary, opacity: fade(f, at("one consistent picture"), 12) }}>two studies, one picture (schematic)</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["Retrieve", "Retrieve facts", ["facts that change", "facts that need citations", "data with permissions"], C.primary], ["Fine-tune", "Fine-tune skills", ["format and style", "domain language", "tool use", "reading noisy context"], C.secondary]].map(([h, cue, items, c], i) => (
      <div key={h as string} style={{ position: "absolute", left: 200 + i * 820, top: 180, width: 700, opacity: fade(f, at(cue as string), 12) }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: c as string, marginBottom: 26 }}>{h as string}</div>
        {(items as string[]).map((t, k) => <div key={t} style={{ fontSize: 34, color: C.text, marginBottom: 18, opacity: fade(f, at(cue as string) + 8 + k * 6, 8) }}>• {t}</div>)}
      </div>
    ))}
    <div style={{ position: "absolute", left: 660, top: 720, width: 600, padding: "20px 0", textAlign: "center", borderRadius: 40, border: `3px solid ${C.tertiary}`, fontSize: 34, color: C.text, opacity: fade(f, at("do both"), 12) }}>combine</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("next six months"), 12) }}>changes within six months? keep it out of the weights</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <Fork f={f} at={0} left={f > at("start with retrieval") ? "Fine-tune for skills" : "Fine-tune on our documents"} />
    <OnScreenText text="Fine-tune for skills, retrieve for facts." at={6} />
  </div>
));

const Raft: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const ctxPart = out.match(/'context':\s*\[([^\]]*)\]/)?.[1] ?? "";
  const ctx = idsIn(ctxPart);
  const hasGold = ctx.includes("warranty");
  return (
    <div style={{ position: "absolute", left: 1240, top: 160, width: 640, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted, marginBottom: 14 }}>context (shuffled)</div>
      {ctx.map((id, i) => <div key={id} style={{ marginBottom: 10, padding: "12px 16px", borderRadius: 10, border: `2px solid ${id === "warranty" ? C.secondary : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 24, color: C.text, opacity: fade(f, a + i * 6, 10) }}>{id === "warranty" ? "★ " : ""}{id}</div>)}
      <div style={{ marginTop: 20, fontSize: 28, color: hasGold ? C.primary : C.secondary, opacity: fade(f, a + 30, 10) }}>{hasGold ? "golden document present" : "no golden document this time"}</div>
    </div>
  );
};
const S10 = notebookWith(Raft, { width: 1150 });

const Reflect: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const keep = [...out.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  return (
    <div style={{ position: "absolute", left: 1240, top: 220, width: 640, fontFamily: font.sans }}>
      {[["Batteries are covered for 12 months.", "relevant · fully"], ["Shipping is always free.", "irrelevant · no"]].map(([s, tag]) => {
        const kept = keep.includes(s);
        return <div key={s} style={{ marginBottom: 24, padding: "16px 20px", borderRadius: 12, border: `3px solid ${kept && f > a ? C.primary : C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, opacity: f > a && !kept ? 0.35 : 1 }}>{s}<div style={{ fontSize: 22, color: C.muted, marginTop: 6 }}>{tag}</div></div>;
      })}
    </div>
  );
};
const S11 = notebookWith(Reflect, { width: 1150 });

export const ragEp14: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s08",
  recapLabels: ["Train the skill of reading context", "Retrieval beats fine-tuning for facts", "Fine-tune skills, retrieve facts"],
  citations: { s04: "Lin et al., 2024 (RA-DIT)", s05: "Asai et al., 2024 (Self-RAG)", s06: "Zhang et al., 2024 (RAFT)", s07: ["Ovadia et al., 2024", "Gekhman et al., 2024"] },
  thumbnailWords: "Fine-Tune or Retrieve?",
};
