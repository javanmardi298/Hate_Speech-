// RAG 1 · Why Language Models Need Retrieval
// s06 bar chart is schematic (no per-entity numbers on screen); notebook visuals read real output.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { Library } from "../../motifs";
import { EvidenceCard, Pipeline } from "../../motifs/rag";
import { font, size } from "../../style";
import { idsIn, usePanelOutput, usePanelFull, useReveal, OnScreenText } from "./util";
import { useCurrentFrame } from "remotion";

const Q = "What is the daily meal allowance in Lumen's 2026 travel policy?";
const Bubble: React.FC<{ text: string; left: number; top: number; width: number; at: number; mine?: boolean; mark?: "ok" | "bad"; markAt?: number; f: number }> = ({ text, left, top, width, at, mine, mark, markAt = 0, f }) => (
  <div style={{ position: "absolute", left, top, width, padding: "20px 26px", borderRadius: 22, background: mine ? `${C.primary}22` : C.panel, border: `3px solid ${mine ? C.primary : C.panelBorder}`, fontFamily: font.sans, fontSize: 34, color: C.text, opacity: fade(f, at, 10) }}>
    {text}
    {mark && <span style={{ position: "absolute", right: -70, top: 10, fontSize: 52, color: mark === "ok" ? C.primary : C.negative, opacity: fade(f, markAt, 10) }}>{mark === "ok" ? "✓" : "✗"}</span>}
  </div>
);

const S01 = custom((f, at) => {
  const second = at("Now give the same model");
  const top = (1 - progress(f, second, 15));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ opacity: top }}>
        <Bubble f={f} text={Q} left={360} top={200} width={1100} at={0} mine />
        <Bubble f={f} text="€40 per day." left={360} top={400} width={420} at={at("answers instantly")} mark="bad" markAt={at("the answer is wrong")} />
      </div>
      <div style={{ opacity: progress(f, second, 15) }}>
        <Bubble f={f} text={Q} left={360} top={200} width={1100} at={second} mine />
        <EvidenceCard id="travel-policy-2026" title="Travel policy 2026" meta="2026-03-01" text="The meal allowance on business trips is €55 per day." highlight="€55 per day" left={1000} top={380} width={600} at={second + 10} hiAt={at("Fifty-five euros")} fontSize={26} />
        <Bubble f={f} text="€55 per day [travel-policy-2026]" left={360} top={640} width={620} at={at("Fifty-five euros")} mark="ok" markAt={at("with the source")} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: font.sans, fontSize: 44, color: C.secondary, opacity: fade(f, at("What changed"), 12) }}>Same model. Same question.</div>
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <OnScreenText text="Your map for this series." at={0} />
    <Pipeline at={6} top={480} active={["Query", "Retrieve", "Assemble", "Generate", "Verify", "Log"]} activeAt={at("Each episode lights up")} />
  </div>
));

const Net: React.FC<{ f: number; at: number; left?: number; top?: number; scale?: number }> = ({ f, at, left = 760, top = 200, scale = 1 }) => {
  const nodes: [number, number][] = [];
  [4, 6, 6, 4].forEach((n, l) => { for (let i = 0; i < n; i++) nodes.push([l * 140, 80 + i * (560 / n) + (6 - n) * 40]); });
  return (
    <svg width={600} height={700} style={{ position: "absolute", left, top, transform: `scale(${scale})`, transformOrigin: "0 0", opacity: fade(f, at, 12) }}>
      {nodes.map(([x, y], i) => nodes.filter(([x2]) => x2 === x + 140).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x + 60} y1={y} x2={x2 + 60} y2={y2} stroke={C.primary} strokeOpacity={0.25} strokeWidth={2} />))}
      {nodes.map(([x, y], i) => <circle key={i} cx={x + 60} cy={y} r={16} fill={C.primary} opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />)}
    </svg>
  );
};

const S04 = custom((f, at) => {
  const stop = fade(f, at("parametric memory"), 12);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Net f={f} at={0} />
      {Array.from({ length: 8 }).map((_, i) => {
        const t = ((f + i * 22) % 120) / 120;
        return <div key={i} style={{ position: "absolute", left: lerp(80, 700, t), top: 260 + (i % 4) * 130, width: 90, height: 110, borderRadius: 8, background: C.panel, border: `2px solid ${C.panelBorder}`, opacity: (1 - t) * fade(f, 8, 10) * (1 - fade(f, at("Fabio Petroni"), 15) * 0.7) }} />;
      })}
      <div style={{ position: "absolute", left: 1450, top: 260, fontSize: 36, color: C.secondary, opacity: fade(f, at("parametric memory"), 12) }}>parametric memory</div>
      <div style={{ position: "absolute", left: 1450, top: 330, fontSize: 30, color: C.muted, opacity: fade(f, at("parametric memory"), 12) }}>knowledge in the weights</div>
      <div style={{ position: "absolute", left: 1450, top: 520, padding: "16px 22px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("Dante was born"), 12) }}>Dante was born in ____.</div>
      <div style={{ position: "absolute", left: 1450, top: 610, fontSize: 32, color: C.primary, opacity: fade(f, at("filled in the right fact"), 12) }}>→ Florence</div>
      <div style={{ position: "absolute", left: 1450, top: 700, fontSize: 28, color: C.muted, opacity: fade(f, at("filled in the right fact"), 12) }}>no database at all</div>
      <div style={{ position: "absolute", left: 120, top: 840, display: "flex", gap: 14, alignItems: "center", fontSize: 30, color: C.muted, opacity: fade(f, 20, 12) * stop }}>⏱ training cutoff</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const cracks = [["after the cutoff", "time"], ["private data", "privacy"], ["no source", "provenance"], ["rare facts", "long tail"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Net f={f} at={0} left={660} top={180} />
      {cracks.map(([l, cue], i) => {
        const a = at(cue);
        const x = [330, 1260, 330, 1260][i], y = [260, 260, 640, 640][i];
        return (
          <div key={l} style={{ position: "absolute", left: x, top: y, opacity: fade(f, a, 10) }}>
            <svg width={80} height={70}><path d="M40 0 L28 24 L50 36 L34 70" stroke={C.negative} strokeWidth={6} fill="none" /></svg>
            <div style={{ fontSize: 34, color: C.negative, marginTop: 6 }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
});

const S06 = custom((f, at) => {
  const n = 30;
  const h = (i: number) => 520 * Math.pow(0.82, i) + 12;
  const acc = (i: number) => 470 * Math.pow(0.9, i) + 90;
  const a = at("depends strongly");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: n }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 200 + i * 50, top: 800 - lerp(0, h(i), progress(f, 4 + i, 12)), width: 38, height: lerp(0, h(i), progress(f, 4 + i, 12)), borderRadius: "6px 6px 0 0", background: `${C.primary}88` }} />
      ))}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <polyline points={Array.from({ length: n }).map((_, i) => `${219 + i * 50},${800 - acc(i)}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, a, 40)} />
      </svg>
      <div style={{ position: "absolute", left: 200, top: 830, fontSize: 30, color: C.muted }}>entities, from famous → obscure (schematic)</div>
      <div style={{ position: "absolute", left: 1200, top: 260, fontSize: 32, color: C.secondary, opacity: fade(f, a, 12) }}>model accuracy</div>
      <div style={{ position: "absolute", left: 1200, top: 310, fontSize: 30, color: C.primary, opacity: fade(f, a, 12) }}>bars: how often the web mentions it</div>
      <div style={{ position: "absolute", left: 1140, top: 400, fontSize: 40, color: C.negative, opacity: fade(f, at("hallucination"), 12) }}>the long tail: hallucinations breed</div>
      <div style={{ position: "absolute", left: 1140, top: 470, fontSize: 30, color: C.muted, opacity: fade(f, at("bigger helped"), 12) }}>bigger models: mostly the popular side</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const lib = at("let the model look things up");
  const fly = at("place them in the model's input");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Net f={f} at={0} left={120} top={260} scale={0.7} />
      {Array.from({ length: 12 }).map((_, i) => {
        const pick = [1, 6, 10].indexOf(i);
        const p = pick >= 0 ? progress(f, fly + pick * 6, 20) : 0;
        const x0 = 1000 + (i % 4) * 200, y0 = 260 + Math.floor(i / 4) * 150;
        return <div key={i} style={{ position: "absolute", left: lerp(x0, 560 + pick * 40, p), top: lerp(y0, 640 + pick * 26, p), width: 170, height: 110, borderRadius: 10, border: `2px solid ${pick >= 0 && f > fly ? C.secondary : C.panelBorder}`, background: C.panel, fontSize: 24, color: C.muted, padding: 10, opacity: fade(f, lib + (i % 6) * 3, 10) }}>doc {i + 1}</div>;
      })}
      <div style={{ position: "absolute", left: 1000, top: 200, fontSize: 30, color: C.muted, opacity: fade(f, at("fetch the relevant"), 12) }}>search at question time</div>
      <div style={{ position: "absolute", left: 120, top: 160, fontSize: 32, color: C.tertiary, opacity: fade(f, at("non-parametric memory"), 12) }}>non-parametric memory</div>
      <div style={{ position: "absolute", left: 560, top: 860, fontSize: 30, color: C.secondary, opacity: fade(f, at("ideally with citations"), 12) }}>answer [1][2][3] — grounded in what was retrieved</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["✎", "update by editing", "edit a document"], ["🔒", "access control", "protect data"], ["⟲", "citations", "show the sources"]].map(([ic, l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 200 + i * 540, top: 300, width: 440, textAlign: "center", opacity: fade(f, at(cue), 12), transform: `scale(${0.9 + 0.1 * progress(f, at(cue), 12)})` }}>
        <div style={{ fontSize: 120, color: C.primary }}>{ic}</div>
        <div style={{ fontSize: 40, color: C.text, marginTop: 20 }}>{l}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, at("retrieve only for rare"), 12) }}>retrieve only for rare entities → better accuracy, fewer searches</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <OnScreenText text="RAG doesn't end hallucination." at={0} />
    <Pipeline at={6} top={430} cracks={[{ station: "Retrieve", at: at("retrieval can miss"), label: "misses" }, { station: "Assemble", at: at("the context can mislead"), label: "misleads" }, { station: "Generate", at: at("ignore what it was given"), label: "ignores" }]} token={false} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: font.sans, fontSize: 36, color: C.muted, opacity: fade(f, at("forty-four percent"), 12) }}>CRAG: straightforward RAG ≈ 44% accurate · best systems ≈ 63% hallucination-free</div>
  </div>
));

const OpenClosed: React.FC = () => {
  const full = usePanelFull("s10");
  const f = useCurrentFrame();
  const a = useReveal();
  const lines = full.trim().split("\n").filter((l) => l.trim());
  const open = (lines[lines.length - 1] ?? "").slice(0, 140);
  const closed = (lines[0] ?? "").slice(0, 150) + (lines.length > 2 ? " …" : "");
  return (
    <div style={{ position: "absolute", left: 1400, top: 180, width: 480, fontFamily: font.sans }}>
      {[["closed book", closed, C.muted], ["open book", open, C.primary]].map(([l, t, c], i) => (
        <div key={l} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 28, color: c as string, marginBottom: 10 }}>{l}</div>
          <div style={{ minHeight: 100, padding: "16px 20px", borderRadius: 18, border: `3px solid ${c}`, background: C.panel, fontSize: 25, color: C.text, lineHeight: 1.35 }}>
            <span style={{ opacity: fade(f, a + i * 20, 12) }}>{t}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
const S10 = notebookWith(OpenClosed, { width: 1150 });

const TopTwo: React.FC = () => {
  const out = usePanelOutput().join(" ");
  const f = useCurrentFrame();
  const a = useReveal();
  const ids = idsIn(out).slice(0, 2);
  return (
    <div style={{ position: "absolute", left: 1400, top: 200, width: 480 }}>
      <div style={{ fontFamily: font.sans, fontSize: 28, color: C.muted, marginBottom: 20, opacity: fade(f, a, 10) }}>top 2 by shared words · real output</div>
      {ids.map((id, i) => <div key={id} style={{ position: "relative", height: 150 }}><EvidenceCard id={id} title={`${i + 1}. ${id}`} meta={id.endsWith("2024") ? "outdated" : "current"} left={0} top={0} width={470} at={a + i * 12} tone={id.endsWith("2024") ? "warn" : "good"} /></div>)}
    </div>
  );
};
const S11 = notebookWith(TopTwo, { width: 1150 });

export const ragEp01: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s07",
  recapLabels: ["Weights: frozen, private-blind, sourceless", "Retrieval: searchable, updatable memory", "RAG moves the risk; measure it"],
  citations: { s04: "Petroni et al., 2019", s06: ["Mallen et al., 2023", "Kandpal et al., 2023"], s07: "Lewis et al., 2020", s08: "Mallen et al., 2023", s09: "Yang et al., 2024 (CRAG)" },
  thumbnailWords: "Why Retrieval?",
};
void size;
