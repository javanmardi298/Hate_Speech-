// RAG 5 · Chunking: Size, Overlap and Context
// s04 and s05 are schematic; contextual-retrieval numbers in s06 are Anthropic's reported figures.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { Pipeline } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelFull, usePanelOutput, useReveal } from "./util";

const Card: React.FC<{ f: number; at: number; left: number; top: number; w: number; text: string; c?: string; size?: number }> = ({ f, at, left, top, w, text, c = C.panelBorder, size = 30 }) => (
  <div style={{ position: "absolute", left, top, width: w, padding: "18px 22px", borderRadius: 14, border: `3px solid ${c}`, background: C.panel, fontFamily: font.sans, fontSize: size, color: C.text, lineHeight: 1.35, opacity: fade(f, at, 10) }}>{text}</div>
);

const S01 = custom((f, at) => {
  const cut = at("split into two chunks");
  const sep = lerp(0, 60, progress(f, cut, 15));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Card f={f} at={0} left={160} top={200} w={760} text="… Daily use: check that the floor is clear. Error E-217 means" />
      <Card f={f} at={0} left={1000 + sep} top={200} w={760} text="lidar firmware mismatch. To fix it, update the lidar firmware …" />
      <div style={{ position: "absolute", left: 930 + sep / 2, top: 160, fontSize: 60, color: C.secondary, opacity: fade(f, cut, 10) }}>✂</div>
      <div style={{ position: "absolute", left: 560, top: 520, padding: "18px 28px", borderRadius: 16, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 36, color: C.text, opacity: fade(f, at("Ask what"), 12) }}>What does E-217 mean on the X3?</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 36, color: C.negative, opacity: fade(f, at("neither chunk"), 12) }}>neither chunk answers it alone</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, at("never says which robot"), 12) }}>…and chunk 2 never names the robot</div>
    </div>
  );
});

const OFF = ["Load", "Parse", "Chunk", "Embed", "Index"];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", inset: 0, transform: "scale(0.7)", transformOrigin: "50% 0" }}><Pipeline stations={OFF} active="Chunk" activeAt={6} top={60} token={false} /></div>
    <div style={{ position: "absolute", left: 120, top: 380, width: 1680, height: 120, borderRadius: 12, background: `repeating-linear-gradient(90deg, ${C.panel} 0 40px, ${C.panelBorder} 40px 42px)`, opacity: fade(f, 10, 12) }} />
    {[["embedder input limit", "limited number of tokens"], ["one topic per vector", "blurs many topics"], ["context budget", "has a budget"]].map(([l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 160 + i * 560, top: 580, width: 480, padding: "22px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, fontSize: 34, color: C.text, opacity: fade(f, at(cue), 12) }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("Chunks are also what we cite"), 12) }}>chunks set how precise a citation can be</div>
  </div>
));

const S04 = custom((f, at) => {
  const s = progress(f, at("Large chunks keep context"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 360, top: 200, width: 1200, height: 8, borderRadius: 4, background: C.panelBorder }} />
      <div style={{ position: "absolute", left: 360 + s * 1170, top: 184, width: 40, height: 40, borderRadius: 20, background: C.secondary }} />
      <div style={{ position: "absolute", left: 360, top: 240, fontSize: 30, color: C.muted }}>small</div>
      <div style={{ position: "absolute", left: 1480, top: 240, fontSize: 30, color: C.muted }}>large</div>
      <div style={{ position: "absolute", left: 860, top: 120, fontSize: 32, color: C.text }}>chunk size</div>
      <Card f={f} at={at("Small chunks match")} left={200} top={360} w={520} text="Error E-217 means a lidar firmware mismatch." c={C.primary} />
      <div style={{ position: "absolute", left: 200, top: 520, fontSize: 28, color: C.primary, opacity: fade(f, at("Small chunks match"), 12) }}>sharp · but no surroundings</div>
      <div style={{ position: "absolute", left: 1100, top: 340, width: 600, height: 300, borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: "linear-gradient(135deg, #4FD1C544, #F6AD5544, #B794F444)", opacity: fade(f, at("Large chunks keep context"), 12) }} />
      <div style={{ position: "absolute", left: 1100, top: 660, fontSize: 28, color: C.secondary, opacity: fade(f, at("Large chunks keep context"), 12) }}>complete · but a muddy average</div>
      <div style={{ position: "absolute", left: 200, top: 800, fontSize: 32, color: C.text, opacity: fade(f, at("propositions"), 12) }}>propositions: short self-contained facts → better dense retrieval (Chen et al.)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const methods: [string, string][] = [["Fixed-size", "Fixed-size chunking"], ["Structure-aware", "Structure-aware chunking"], ["Semantic", "Semantic chunking"], ["Propositions", "proposition chunking"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {methods.map(([m, cue], i) => {
        const a = at(cue);
        return (
          <div key={m} style={{ position: "absolute", left: 100 + i * 440, top: 180, width: 400, height: 620, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, a, 12) }}>
            <div style={{ padding: 18, fontSize: 32, fontWeight: 700, color: C.text }}>{m}</div>
            {Array.from({ length: 9 }).map((_, k) => <div key={k} style={{ margin: "10px 20px", height: 14, borderRadius: 4, background: C.panelBorder }} />)}
            {i === 0 && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 10, right: 10, top: 110 + k * 150, height: 50, background: `${C.secondary}33`, borderTop: `3px solid ${C.secondary}` }} />)}
            {i === 1 && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 10, right: 10, top: 180 + k * 200, borderTop: `4px solid ${C.primary}` }} />)}
            {i === 2 && <svg width={400} height={300} style={{ position: "absolute", left: 0, top: 380 }}><polyline points="20,60 80,40 140,50 200,200 260,50 320,60 380,40" fill="none" stroke={C.tertiary} strokeWidth={5} /><line x1={200} y1={0} x2={200} y2={240} stroke={C.negative} strokeWidth={3} strokeDasharray="8 6" /></svg>}
            {i === 3 && ["• The X3 carries 150 kg.", "• E-217: lidar firmware.", "• Battery life: 9 h."].map((t, k) => <div key={k} style={{ position: "absolute", left: 20, top: 380 + k * 60, fontSize: 24, color: C.text }}>{t}</div>)}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 100, top: 850, fontSize: 30, color: C.muted, opacity: fade(f, at("embedder's own tokenizer"), 12) }}>count tokens with the embedder's tokenizer</div>
      <div style={{ position: "absolute", left: 100, top: 910, fontSize: 30, color: C.secondary, opacity: fade(f, at("evidence is mixed"), 12) }}>semantic chunking: evidence mixed (Qu et al.)</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const ctx = at("contextual retrieval");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 220, width: 900, padding: "20px 26px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 34, color: C.text }}>
        <div style={{ fontSize: 26, color: C.secondary, marginBottom: 12, opacity: fade(f, ctx, 12) }}>From: Battery safety guide. This passage is about Lumen robot batteries.</div>
        <span style={{ background: f > at("What is") && f < ctx ? `${C.negative}44` : "transparent", borderRadius: 4 }}>It</span> must not be charged below zero degrees.
      </div>
      <div style={{ position: "absolute", left: 200, top: 160, fontSize: 30, color: C.muted, opacity: fade(f, at("prepend the document's title"), 12) }}>cheapest fix: prepend title + headings</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={1500} cy={360} r={20} fill={C.secondary} />
        <circle cx={lerp(1700, 1540, progress(f, ctx + 20, 25))} cy={lerp(620, 390, progress(f, ctx + 20, 25))} r={20} fill={C.primary} />
      </svg>
      <div style={{ position: "absolute", left: 1450, top: 300, fontSize: 24, color: C.secondary }}>question</div>
      <div style={{ position: "absolute", left: 200, top: 560, fontSize: 30, color: C.muted, opacity: fade(f, at("failed retrievals"), 12) }}>failed top-20 retrievals (Anthropic's report)</div>
      {[["contextual embeddings", 35], ["+ contextual BM25", 49], ["+ reranking", 67]].map(([l, v], i) => (
        <div key={l as string} style={{ position: "absolute", left: 200, top: 620 + i * 80, display: "flex", gap: 20, alignItems: "center", opacity: fade(f, at(["thirty-five percent", "forty-nine percent", "sixty-seven percent"][i]), 10) }}>
          <div style={{ width: 360, fontSize: 30, color: C.text }}>{l}</div>
          <div style={{ width: 10 * (v as number), height: 40, borderRadius: 8, background: C.primary }} />
          <div style={{ fontFamily: font.mono, fontSize: 30, color: C.text }}>−{v}%</div>
        </div>
      ))}
    </div>
  );
});

const S07 = custom((f, at) => {
  const run = at("over the whole document first");
  const pool = at("pools the token vectors");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 120, top: 260, width: 1680, padding: "18px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.tertiary}`, fontSize: 32, color: C.text, opacity: fade(f, run, 12) }}>long-context embedder · whole document in one pass</div>
      {Array.from({ length: 30 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 140 + i * 55, top: 420, width: 40, height: 90, borderRadius: 6, background: C.primary, opacity: 0.2 + 0.8 * progress(f, run + i, 6) }} />)}
      {[0, 1, 2].map((k) => (
        <React.Fragment key={k}>
          <div style={{ position: "absolute", left: 130 + k * 550, top: 530, width: 540, height: 30, borderLeft: `4px solid ${C.secondary}`, borderRight: `4px solid ${C.secondary}`, borderBottom: `4px solid ${C.secondary}`, opacity: fade(f, pool, 10) }} />
          <div style={{ position: "absolute", left: 370 + k * 550, top: 620, width: 60, height: 60, borderRadius: 30, background: C.secondary, opacity: fade(f, pool + 10 + k * 5, 10) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 34, color: C.primary, opacity: fade(f, at("already knows"), 12) }}>“it” already knows it's a battery</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 840, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("within a document"), 12) }}>needs a long input window · helps within a document only</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="There is no universal chunk size." at={0} />
    <div style={{ position: "absolute", left: 700, top: 480, width: 520, padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 38, color: C.text, opacity: fade(f, at("copy a chunk size"), 12) }}>512 tokens, 50 overlap</div>
    <div style={{ position: "absolute", left: 1150, top: 430, fontSize: 120, color: C.secondary, opacity: fade(f, at("never test it"), 8), transform: `scale(${lerp(1.6, 1, progress(f, at("never test it"), 8))})` }}>?</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 34, color: C.primary, opacity: fade(f, at("measure recall"), 12) }}>2–3 candidates · measure recall on your test set</div>
  </div>
));

const Windows: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  if (out.length < 2) return null;
  return (
    <div style={{ position: "absolute", left: 1240, top: 200, width: 640, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted }}>chunks: <span style={{ color: C.text, fontFamily: font.mono }}>{out[0]}</span></div>
      <div style={{ marginTop: 20, fontSize: 28, color: C.muted }}>chunk 2</div>
      <div style={{ marginTop: 10, padding: "18px 22px", borderRadius: 14, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 28, color: C.text, lineHeight: 1.4, opacity: fade(f, a, 12) }}>{out.slice(1).join(" ")}</div>
      <div style={{ marginTop: 20, fontSize: 28, color: /X3/.test(out.slice(1).join(" ")) ? C.primary : C.negative, opacity: fade(f, a + 20, 12) }}>{/X3/.test(out.slice(1).join(" ")) ? "names the X3" : "no product name"}</div>
    </div>
  );
};
const S09 = notebookWith(Windows, { width: 1150 });

const Rounds: React.FC = () => {
  const full = usePanelFull("s10");
  const f = useCurrentFrame();
  const a = useReveal();
  const res = [...full.matchAll(/(plain|header) -> (\S+)/g)].map((m) => [m[1], m[2]]);
  return (
    <div style={{ position: "absolute", left: 1260, top: 240, width: 620, fontFamily: font.sans }}>
      {res.map(([n, id], i) => (
        <div key={n} style={{ marginBottom: 40, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ fontSize: 30, color: C.muted }}>{n === "plain" ? "no headers" : "title prepended"}</div>
          <div style={{ marginTop: 10, padding: "18px 22px", borderRadius: 14, border: `3px solid ${id.includes("x3") ? C.primary : C.negative}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text }}>{id} {id.includes("x3") ? "✓" : "✗"}</div>
        </div>
      ))}
    </div>
  );
};
const S10 = notebookWith(Rounds, { width: 1150 });

export const ragEp05: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s06",
  recapLabels: ["Precision vs context: the unit matters", "Structure-aware first; measure size", "Restore context: titles, notes, late chunking"],
  citations: { s04: "Chen et al., 2024", s05: "Qu et al., 2025", s06: "Anthropic, 2024", s07: "Günther et al., 2024" },
  thumbnailWords: "Chunking Done Right",
};
