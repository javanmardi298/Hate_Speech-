// RAG 3 · Anatomy of a RAG System: Pipelines and Harnesses
// s01 dashboards are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { EvidenceCard, Pipeline, Scoreboard } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, usePanelFull, useReveal } from "./util";

const Marks: React.FC<{ f: number; at: number; good: number; n?: number; left: number; top: number }> = ({ f, at, good, n = 20, left, top }) => (
  <div style={{ position: "absolute", left, top, width: 560, display: "flex", flexWrap: "wrap", gap: 10 }}>
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} style={{ width: 46, height: 46, borderRadius: 8, background: C.panel, border: `2px solid ${C.panelBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: i < good ? C.primary : C.negative, opacity: fade(f, at + i * 2, 6) }}>{i < good ? "✓" : "✗"}</div>
    ))}
  </div>
);

const S01 = custom((f, at) => {
  const day30 = at("a month later");
  const b = at("The second spends");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["Team A", "ships day 7", 160], ["Team B", "ships day 10", 1060]].map(([t, s, x], i) => (
        <div key={t as string} style={{ position: "absolute", left: x as number, top: 160, width: 700, opacity: fade(f, i ? b : 0, 12) }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: C.text }}>{t}</div>
          <div style={{ fontSize: 32, color: C.muted, marginTop: 10 }}>{s}</div>
          {i === 1 && <div style={{ fontSize: 30, color: C.secondary, marginTop: 10, opacity: fade(f, at("twenty test questions"), 12) }}>first: 20 test questions</div>}
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 360, fontSize: 30, color: C.muted, opacity: fade(f, day30, 12) }}>day 30</div>
      <Marks f={f} at={day30 + 6} good={6} left={160} top={420} />
      <Marks f={f} at={at("keeps improving")} good={17} left={1060} top={420} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("Which team was faster"), 12) }}>Which team was faster?</div>
    </div>
  );
});

const OFF = ["Load", "Parse", "Chunk", "Embed", "Index"];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.82)", transformOrigin: "0 0" }}>
      <Pipeline stations={OFF} label="offline (indexing)" top={190} left={150} width={1700} at={at("offline track")} active={OFF} activeAt={at("Load the documents")} />
      <Pipeline label="online (per question)" top={620} left={150} width={1700} at={at("online track")} active={["Query", "Retrieve", "Assemble", "Generate", "Verify", "Log"].filter((_, i) => f > at(["The query arrives", "Retrieval fetches", "Assembly orders", "The model generates", "verification step", "everything is logged"][i]))} activeAt={0} />
    </div>
    <div style={{ position: "absolute", left: 1500, top: 120, width: 380, padding: "20px 26px", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text, lineHeight: 1.6, opacity: fade(f, at("notation card"), 12) }}>
      q · question<br />C · corpus<br />R<sub>k</sub>(q) · top k<br />c · context<br />y · answer
    </div>
  </div>
));

const S04 = custom((f, at) => {
  const rows: [string, string[], string][] = [["Naive", ["Retrieve", "Generate"], "Naive RAG"], ["Advanced", ["Rewrite", "Retrieve", "Rerank", "Compress", "Generate"], "Advanced RAG"], ["Modular", ["Router", "Retrieve", "Rerank", "Generate", "↻ loop"], "Modular RAG"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {rows.map(([name, boxes, cue], r) => (
        <div key={name} style={{ position: "absolute", left: 120, top: 180 + r * 240, opacity: fade(f, at(cue), 12) }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: [C.muted, C.primary, C.secondary][r], width: 260 }}>{name}</div>
          <div style={{ position: "absolute", left: 300, top: -10, display: "flex", gap: r === 2 ? 40 : 20 }}>
            {boxes.map((b, i) => <div key={b} style={{ width: 230, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${b === "Retrieve" || b === "Generate" ? C.panelBorder : [C.muted, C.primary, C.secondary][r]}`, background: C.panel, fontSize: 30, color: C.text, transform: r === 2 ? `translateY(${Math.sin(f / 15 + i) * 6}px)` : undefined, opacity: fade(f, at(cue) + i * 4, 8) }}>{b}</div>)}
          </div>
        </div>
      ))}
    </div>
  );
});

const FAIL = ["missing content", "missed top-ranked", "not in context", "not extracted", "wrong format", "wrong specificity", "incomplete"];
const CUES = ["One: the answer", "Two: it is", "Three: it was", "Four: it reached", "Five: the answer", "Six: it was", "Seven: it was"];
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.8)", transformOrigin: "50% 0" }}>
      <Pipeline label="online" top={160} token={false} />
    </div>
    {FAIL.map((l, i) => (
      <div key={l} style={{ position: "absolute", left: 160 + (i % 4) * 420, top: 520 + Math.floor(i / 4) * 170, width: 380, display: "flex", gap: 16, alignItems: "center", opacity: fade(f, at(CUES[i]), 10) }}>
        <div style={{ width: 60, height: 60, borderRadius: 30, background: `${C.negative}33`, border: `3px solid ${C.negative}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: C.negative }}>{i + 1}</div>
        <div style={{ fontSize: 30, color: C.text }}>{l}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, at("only some of these"), 12) }}>most failures live in the pipeline, not the model</div>
  </div>
));

const S06 = custom((f, at) => {
  const frames: [string, string, number][] = [["application harness", "The application harness", 0], ["agent harness", "The agent harness", 1], ["evaluation harness", "the evaluation harness", 2]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 860, top: 440, width: 200, height: 160, borderRadius: 18, background: `${C.tertiary}44`, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, color: C.text, opacity: fade(f, at("the model is the engine"), 12) }}>model</div>
      {frames.map(([l, cue, i]) => {
        const pad = 140 + i * 130;
        const c = [C.primary, C.secondary, C.tertiary][i];
        return (
          <div key={l} style={{ position: "absolute", left: 960 - 100 - pad, top: 520 - 80 - pad * 0.6, width: 200 + pad * 2, height: 160 + pad * 1.2, borderRadius: 24, border: `4px dashed ${c}`, opacity: fade(f, at(cue), 12) }}>
            <div style={{ position: "absolute", left: 20, top: 8, fontSize: 30, color: c }}>{l}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 60, top: 980, fontSize: 28, color: C.muted, opacity: fade(f, at("That's Module six"), 12) }}>agent harness → Module 5 · evaluation harness → Module 6</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const tweak = at("tune the prompt");
  const hurt = at("hurts others");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="Five demo questions are not an evaluation." at={0} />
      <div style={{ position: "absolute", left: 300, top: 420, fontSize: 30, color: C.muted, opacity: fade(f, tweak, 12) }}>demo questions</div>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 300 + i * 90, top: 480, width: 70, height: 70, borderRadius: 10, background: C.panel, border: `2px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: C.primary, opacity: fade(f, tweak + 10 + i * 4, 8) }}>✓</div>)}
      <div style={{ position: "absolute", left: 800, top: 420, fontSize: 30, color: C.muted, opacity: fade(f, hurt, 12) }}>the questions nobody checked</div>
      {Array.from({ length: 10 }).map((_, i) => {
        const flipped = i % 3 !== 1 && f > hurt + 10 + i * 5;
        return <div key={i} style={{ position: "absolute", left: 800 + i * 86, top: 480, width: 70, height: 70, borderRadius: 10, background: C.panel, border: `2px solid ${flipped ? C.negative : C.panelBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: flipped ? C.negative : C.muted, opacity: 0.4 + 0.6 * fade(f, hurt, 12) }}>{flipped ? "✗" : "✓"}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 38, color: C.secondary, opacity: fade(f, at("on day one"), 12) }}>start the evaluation harness on day one</div>
    </div>
  );
});

const Naive: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const answer = out.slice(0, -1).join(" ").slice(0, 200);
  const used = idsIn(out[out.length - 1] ?? "");
  return (
    <div style={{ position: "absolute", left: 1240, top: 120, width: 640, fontFamily: font.sans }}>
      {["Retrieve", "Assemble", "Generate"].map((s, i) => (
        <div key={s} style={{ display: "inline-block", marginRight: 12, padding: "10px 18px", borderRadius: 12, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 28, color: C.text, opacity: fade(f, 20 + i * 40, 10) }}>{s}</div>
      ))}
      {answer && (
        <div style={{ marginTop: 40, padding: "20px 24px", borderRadius: 18, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 28, color: C.text, lineHeight: 1.35, opacity: fade(f, a, 12) }}>{answer}</div>
      )}
      <div style={{ marginTop: 26, fontSize: 26, color: C.muted, opacity: fade(f, a + 10, 12) }}>used: {used.join(", ")}</div>
    </div>
  );
};
const S08 = notebookWith(Naive, { width: 1150 });

const Hits: React.FC = () => {
  const full = usePanelFull("s09");
  const f = useCurrentFrame();
  const a = useReveal();
  const m = full.match(/(\d)\/(\d)/);
  const gold = [["How long does EU shipping take?", "shipping-faq"], ["What does E-217 mean on the X3?", "rover-x3-manual"], ["Is two-factor login required?", "it-onboarding"]];
  return (
    <div style={{ position: "absolute", left: 1240, top: 120, width: 640, fontFamily: font.sans }}>
      {gold.map(([q, id], i) => <div key={id} style={{ position: "relative", height: 150 }}><EvidenceCard id={id} title={q} meta={id} left={0} top={0} width={620} at={10 + i * 8} fontSize={24} /></div>)}
      {m && <div style={{ position: "absolute", left: 0, top: 470 }}><div style={{ position: "relative" }}><Scoreboard metrics={[{ name: "retrieval hit rate", value: Number(m[1]) / Number(m[2]), text: `${m[1]}/${m[2]}` }]} left={0} top={0} width={620} height={220} at={a} /></div></div>}
    </div>
  );
};
const S09 = notebookWith(Hits, { width: 1150 });

export const ragEp03: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s03",
  recapLabels: ["Offline track + online track", "Naive → Advanced → Modular", "Three harnesses: run, act, measure"],
  citations: { s04: "Gao et al., 2023", s05: "Barnett et al., 2024" },
  thumbnailWords: "Anatomy of RAG",
};
void lerp; void progress;
