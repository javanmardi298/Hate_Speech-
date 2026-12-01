// RAG 8 · Query Understanding: Rewriting, HyDE, Step-Back and Routing
// s05 map positions are schematic; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal, MiniPipeline } from "./util";

const Msg: React.FC<{ f: number; at: number; text: string; user?: boolean; left?: number; top: number; w?: number; dashed?: boolean }> = ({ f, at, text, user, left = 160, top, w = 760, dashed }) => (
  <div style={{ position: "absolute", left, top, width: w, padding: "16px 24px", borderRadius: 18, border: `3px ${dashed ? "dashed" : "solid"} ${user ? C.primary : C.panelBorder}`, background: user ? `${C.primary}22` : C.panel, fontFamily: font.sans, fontSize: 32, color: C.text, opacity: fade(f, at, 10) }}>{text}</div>
);

const S01 = custom((f, at) => {
  const rw = at("Rewrite the question");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Msg f={f} at={0} user text="Tell me about the Lumen Rover X3." top={140} />
      <Msg f={f} at={10} text="The X3 is Lumen's warehouse robot…" top={250} />
      <Msg f={f} at={at("follows up")} user text="And how long does its battery last?" top={360} />
      <EvidenceCard id="rover-x2-manual" title="Rover X2 manual" meta="battery 8 h" left={1100} top={340} width={600} at={at("happily returns")} tone="bad" stamp="✗" />
      <Msg f={f} at={rw} user text="How long does the Lumen Rover X3 battery last?" top={620} w={900} dashed />
      <EvidenceCard id="rover-x3-manual" title="Rover X3 manual" meta="battery 9 h" left={1100} top={620} width={600} at={at("right manual comes back")} tone="good" stamp="✓" />
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <MiniPipeline active="Rewrite" at={10} insert={{ after: "Query", label: "Rewrite", at: 10 }} />
    <div style={{ position: "absolute", left: 560, top: 440, padding: "22px 32px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 38, color: C.text }}>battery its?</div>
    {[["short", "They're short", 400, 340], ["ambiguous", "depend on the conversation", 1000, 360], ["different words", "everyday words", 700, 620]].map(([t, cue, x, y]) => (
      <div key={t as string} style={{ position: "absolute", left: x as number, top: (y as number) + Math.sin(f / 20) * 8, padding: "10px 20px", borderRadius: 30, border: `2px solid ${C.secondary}`, fontSize: 30, color: C.secondary, opacity: fade(f, at(cue as string), 10) }}>{t}</div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("Query expansion"), 12) }}>old ideas: query expansion · pseudo-relevance feedback</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 200, width: 520, padding: 24, borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.muted, lineHeight: 1.5, opacity: fade(f, 4, 10) }}>history: …Rover X3…<br />latest: and its battery?</div>
    <div style={{ position: "absolute", left: 760, top: 230, width: 260, padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: fade(f, at("standalone search query"), 10) }}>rewrite</div>
    <div style={{ position: "absolute", left: 1100, top: 230, width: 640, padding: "22px 24px", borderRadius: 16, border: `3px dashed ${C.primary}`, fontSize: 30, color: C.text, opacity: fade(f, at("resolve"), 10) }}>X3 battery life</div>
    <div style={{ position: "absolute", left: 300, top: 580, width: 200, padding: "24px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 28, color: C.text, opacity: fade(f, at("trained a small rewriting model"), 10) }}>trainable rewriter</div>
    <div style={{ position: "absolute", left: 1100, top: 540, width: 360, height: 180, borderRadius: 18, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: C.text, opacity: fade(f, at("frozen reader"), 10) }}>frozen reader 🔒</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("rewarded"), 10) }}><path d="M 1100 700 Q 800 820 500 660" fill="none" stroke={C.secondary} strokeWidth={5} strokeDasharray="12 8" strokeDashoffset={-f * 2} /></svg>
    <div style={{ position: "absolute", left: 640, top: 800, fontSize: 28, color: C.secondary, opacity: fade(f, at("rewarded"), 10) }}>reward: the reader got it right</div>
  </div>
));

const S05 = custom((f, at) => {
  const fake = at("hypothetical answer document");
  const lands = at("embeds that fake passage");
  const real: [number, number][] = [[1300, 300], [1420, 380], [1250, 450], [1600, 650], [1180, 700], [1700, 300]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 180, padding: "16px 22px", borderRadius: 16, border: `3px solid ${C.primary}`, fontSize: 30, color: C.text }}>Can I get money back for a taxi?</div>
      <div style={{ position: "absolute", left: 140, top: 320, width: 640, padding: "18px 22px", borderRadius: 14, border: `3px dashed ${C.secondary}`, fontSize: 28, color: C.text, lineHeight: 1.4, opacity: fade(f, fake, 12) }}><div style={{ fontSize: 22, color: C.secondary }}>hypothetical</div>Taxi costs are reimbursed as expense claims when filed with a receipt…</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={1100} y={200} width={700} height={600} rx={20} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        {real.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={i < 3 && f > lands + 20 ? C.secondary : C.muted} />)}
        <circle cx={lerp(780, 1340, progress(f, lands, 20))} cy={lerp(400, 380, progress(f, lands, 20))} r={18} fill="none" stroke={C.secondary} strokeWidth={4} strokeDasharray="6 4" opacity={fade(f, lands, 6)} />
      </svg>
      <div style={{ position: "absolute", left: 1100, top: 820, fontSize: 28, color: C.muted }}>meaning map (schematic)</div>
      <div style={{ position: "absolute", left: 140, top: 620, fontSize: 30, color: C.primary, opacity: fade(f, at("answer looks more like"), 12) }}>answers look like answers</div>
      <div style={{ position: "absolute", left: 140, top: 690, fontSize: 28, color: C.negative, opacity: fade(f, at("It can mislead"), 12) }}>risk: confidently wrong framing</div>
      <div style={{ position: "absolute", left: 140, top: 760, fontSize: 28, color: C.muted, opacity: fade(f, at("Query2doc"), 12) }}>Query2doc: append, don't replace</div>
      <div style={{ position: "absolute", left: 140, top: 830, fontSize: 28, color: C.muted, opacity: fade(f, at("multi-query retrieval"), 12) }}>multi-query: paraphrases → retrieve each → RRF</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const b = at("first asks a more general question");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 560, padding: "18px 24px", borderRadius: 16, border: `3px solid ${C.primary}`, fontSize: 32, color: C.text }}>Can I charge my Rover at minus five degrees?</div>
      <div style={{ position: "absolute", left: 520, top: lerp(560, 260, progress(f, b, 20)), padding: "18px 24px", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, b, 10) }}>What are the battery charging temperature rules?</div>
      <EvidenceCard id="battery-safety" title="Battery safety" meta="battery-safety" text="Never charge a battery below 0 °C." highlight="below 0 °C" left={1240} top={240} width={560} at={at("what the documents actually state")} hiAt={at("what the documents actually state") + 10} tone="good" />
      <div style={{ position: "absolute", left: 160, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("decomposition"), 12) }}>decomposition: two questions → two retrievals (Episode 10)</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const tracks = ["manuals index", "HR index", "no retrieval"];
  const qs: [string, number][] = [["X3 error codes?", 0], ["parental leave?", 1], ["thanks!", 2]];
  const r = at("deciding where a query should go");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 700, top: 440, width: 180, height: 180, borderRadius: 90, border: `4px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, color: C.text, opacity: fade(f, r, 10) }}>router</div>
      {tracks.map((t, i) => (
        <React.Fragment key={t}>
          <svg width={1920} height={1080} style={{ position: "absolute" }}><line x1={880} y1={530} x2={1300} y2={260 + i * 270} stroke={C.panelBorder} strokeWidth={4} /></svg>
          <div style={{ position: "absolute", left: 1300, top: 220 + i * 270, width: 380, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, r + 10 + i * 6, 10) }}>{t}</div>
        </React.Fragment>
      ))}
      {qs.map(([q, k], i) => {
        const p = progress(f, at("Manuals or HR") + i * 30, 30);
        const x = p < 0.5 ? lerp(120, 700, p * 2) : lerp(700, 1300, (p - 0.5) * 2);
        const y = p < 0.5 ? 520 : lerp(520, 240 + k * 270, (p - 0.5) * 2);
        return <div key={q} style={{ position: "absolute", left: x - 140, top: y, width: 280, padding: "10px 0", textAlign: "center", borderRadius: 30, border: `2px solid ${C.secondary}`, background: C.background, fontSize: 26, color: C.text, opacity: fade(f, at("Manuals or HR") + i * 30, 6) * (1 - fade(f, at("Manuals or HR") + i * 30 + 32, 6)) }}>{q}</div>;
      })}
      <div style={{ position: "absolute", left: 120, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("Log its decision"), 12) }}>log every routing decision</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const drop = at("drop a year");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="Don't rewrite every query by default." at={0} />
      <div style={{ position: "absolute", left: 200, top: 460, padding: "18px 24px", borderRadius: 16, border: `3px solid ${C.primary}`, fontSize: 32, color: C.text }}>meal allowance in the 2026 policy?</div>
      <div style={{ position: "absolute", left: 200, top: 600, padding: "18px 24px", borderRadius: 16, border: `3px dashed ${C.negative}`, fontSize: 32, color: C.text, opacity: fade(f, drop, 10) }}>meal allowance in the <span style={{ textDecoration: "line-through", color: C.negative }}>2026</span> policy?</div>
      <EvidenceCard id={f > drop + 20 ? "travel-policy-2024" : "travel-policy-2026"} title={f > drop + 20 ? "Travel policy 2024" : "Travel policy 2026"} meta={f > drop + 20 ? "outdated" : "current"} left={1150} top={500} width={560} at={10} tone={f > drop + 20 ? "bad" : "good"} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 32, color: C.secondary, opacity: fade(f, at("keep the original query"), 12) }}>measure it · fuse original + rewrite</div>
    </div>
  );
});

const BeforeAfter: React.FC<{ labels: [string, string]; keys: [string, string]; good: string }> = ({ labels, keys, good }) => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const top = out.filter((l) => !l.startsWith(keys[0]) && !l.startsWith(keys[1])).join(" ").slice(0, 180);
  const rows = keys.map((k) => out.find((l) => l.startsWith(k)) ?? "");
  return (
    <div style={{ position: "absolute", left: 1230, top: 150, width: 660, fontFamily: font.sans }}>
      <div style={{ padding: "16px 20px", borderRadius: 14, border: `3px dashed ${C.secondary}`, background: C.panel, fontSize: 26, color: C.text, lineHeight: 1.35, opacity: fade(f, a, 12) }}>{top}</div>
      {rows.map((r, i) => (
        <div key={i} style={{ marginTop: 30, opacity: fade(f, a + 20 + i * 15, 12) }}>
          <div style={{ fontSize: 28, color: C.muted, marginBottom: 10 }}>{labels[i]}</div>
          {idsIn(r).map((id) => <div key={id} style={{ marginBottom: 8, padding: "10px 16px", borderRadius: 10, border: `2px solid ${id === good ? C.primary : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 24, color: C.text }}>{id}</div>)}
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(() => <BeforeAfter labels={["before (follow-up)", "after (rewrite)"]} keys={["before", "after"]} good="rover-x3-manual" />, { width: 1130 });
const S10 = notebookWith(() => <BeforeAfter labels={["query", "HyDE"]} keys={["query", "HyDE"]} good="expenses-policy" />, { width: 1130 });

export const ragEp08: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["The query is often what fails", "Rewrite · HyDE · multi-query · step-back", "Route wisely; measure every transform"],
  citations: { s04: "Ma et al., 2023", s05: ["Gao et al., 2023 (HyDE)", "Wang et al., 2023 (Query2doc)"], s06: "Zheng et al., 2024" },
  thumbnailWords: "Fix the Query",
};
