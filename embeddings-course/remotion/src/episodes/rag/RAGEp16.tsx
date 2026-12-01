// RAG 16 · GraphRAG and Structured Knowledge
// s04-s06 graphs are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, notebookWith, progress } from "../../templates";
import { Library } from "../../motifs";
import { Graph } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, usePanelFull, useReveal, OnScreenText } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 140, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 34, color: C.text }}>What are the main themes across all our support tickets this year?</div>
    {Array.from({ length: 120 }).map((_, i) => {
      const lit = [7, 23, 41, 66, 98].includes(i) && f > at("five tickets most similar");
      return <div key={i} style={{ position: "absolute", left: 160 + (i % 24) * 66, top: 320 + Math.floor(i / 24) * 110, width: 54, height: 90, borderRadius: 6, background: lit ? C.secondary : C.panel, border: `2px solid ${lit ? C.secondary : C.panelBorder}`, opacity: fade(f, 4 + (i % 24), 6) * (f > at("spread across all of them") && !lit ? 0.5 + 0.5 * Math.sin(f / 8 + i) : 1) }} />;
    })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, at("shape of the whole collection"), 12) }}>the shape of the whole collection</div>
  </div>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["🔍", "Local", "Local questions", "What's the X2's payload?"], ["🌐", "Global", "Global questions", "What are the recurring problems?"], ["⛓", "Relational", "relational questions", "Products affected by issues 4.2 fixes?"]].map(([ic, l, cue, ex], i) => (
      <div key={l} style={{ position: "absolute", left: 160 + i * 560, top: 260, width: 480, textAlign: "center", opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 110 }}>{ic}</div>
        <div style={{ fontSize: 42, fontWeight: 700, color: C.text, marginTop: 20 }}>{l}</div>
        <div style={{ fontSize: 28, color: C.muted, marginTop: 16 }}>{ex}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 32, color: C.secondary, opacity: fade(f, at("sensemaking"), 12) }}>global = sensemaking · passage search is built for local</div>
  </div>
));

const N = [{ id: "x3", x: 380, y: 520, label: "Rover X3" }, { id: "e217", x: 820, y: 360, label: "E-217" }, { id: "mm", x: 1260, y: 520, label: "lidar fw mismatch" }, { id: "fw", x: 1640, y: 360, label: "firmware 4.2" }];
const S04 = custom((f, at) => {
  const a = at("A knowledge graph stores");
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Graph at={a} nodes={N.map((n, i) => ({ ...n, at: a + i * 12 }))} edges={[{ a: "x3", b: "e217", label: "shows", at: at("shows error") }, { a: "e217", b: "mm", label: "means", at: at("means, lidar") }, { a: "mm", b: "fw", label: "resolved by", at: at("resolved by") }]} />
      <div style={{ position: "absolute", left: 160, top: 780, fontFamily: font.sans, fontSize: 32, color: C.text, opacity: fade(f, at("extract such triples"), 12) }}>a language model extracts triples from text</div>
      <div style={{ position: "absolute", left: 160, top: 850, fontFamily: font.sans, fontSize: 30, color: C.primary, opacity: fade(f, at("pointer back to the passage"), 12) }}>each edge points back to its passage → still citable</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const c = at("split into communities");
  const nodes = [[300, 300, 0], [420, 420, 0], [260, 480, 0], [800, 260, 1], [920, 380, 1], [780, 420, 1], [1300, 340, 2], [1420, 460, 2], [1260, 500, 2]].map(([x, y, k], i) => ({ id: `n${i}`, x, y, community: k, label: "·" }));
  const edges = [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5], [6, 7], [7, 8], [6, 8], [2, 5], [4, 6]].map(([a, b]) => ({ a: `n${a}`, b: `n${b}` }));
  const map = at("map-reduce style");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(0.85)", transformOrigin: "0 0" }}>
        <Graph at={0} nodes={nodes} edges={edges} communities={[0, 1, 2].map((k) => ({ id: k, label: ["battery issues", "firmware issues", "shipping delays"][k], at: c + k * 8, x: [140, 660, 1160][k], y: 640 }))} />
      </div>
      <div style={{ position: "absolute", left: 1520, top: 200, width: 340, padding: "16px 20px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 28, color: C.text, opacity: fade(f, map, 10) }}>global question</div>
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 1540, top: 320 + k * 90, width: 300, padding: "10px 16px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 24, color: C.muted, opacity: fade(f, map + 15 + k * 8, 10) }}>partial answer {k + 1}</div>)}
      <div style={{ position: "absolute", left: 1520, top: 620, width: 340, padding: "16px 20px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 28, color: C.text, opacity: fade(f, at("merged into one"), 10) }}>merged answer</div>
      <div style={{ position: "absolute", left: 140, top: 930, fontSize: 28, color: C.negative, opacity: fade(f, at("The price is indexing"), 12) }}>indexing: many model calls per chunk, repeated as the corpus changes</div>
      <div style={{ position: "absolute", left: 140, top: 870, fontSize: 28, color: C.muted, opacity: fade(f, at("judged head to head"), 12) }}>gains judged by an LLM head to head (Episode 22)</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const l = at("LightRAG"), h = at("HippoRAG");
  const pts: [number, number][] = [[1200, 300], [1350, 420], [1500, 300], [1300, 600], [1550, 560], [1700, 440], [1150, 500]];
  const edges = [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [2, 5], [0, 6], [6, 3]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 200, width: 760, opacity: fade(f, l, 12) }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: C.text }}>LightRAG</div>
        <div style={{ marginTop: 24, fontSize: 30, color: C.primary }}>↳ specific entities</div>
        <div style={{ marginTop: 14, fontSize: 30, color: C.secondary }}>↳ broad themes</div>
        <div style={{ marginTop: 24, fontSize: 30, color: C.muted, opacity: fade(f, at("incrementally"), 10) }}>＋ new documents merge in, no rebuild</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, h, 12) }}>
        {edges.map(([a, b], i) => <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={C.panelBorder} strokeWidth={4} />)}
        {pts.map(([x, y], i) => {
          const d = [0, 1, 2, 2, 3, 3, 1][i];
          const glow = progress(f, at("Personalized PageRank") + d * 12, 12);
          return <circle key={i} cx={x} cy={y} r={22} fill={i === 0 ? C.secondary : C.primary} opacity={0.25 + 0.75 * glow} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 1100, top: 700, fontSize: 40, fontWeight: 700, color: C.text, opacity: fade(f, h, 12) }}>HippoRAG</div>
      <div style={{ position: "absolute", left: 1100, top: 760, fontSize: 28, color: C.muted, opacity: fade(f, at("Personalized PageRank"), 12) }}>Personalized PageRank: multi-hop in one step</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 180 }}>
      {[["product", "price"], ["Rover X2", "€18,500"], ["Rover X3", "€24,900"]].map((r, i) => <div key={i} style={{ display: "flex", borderBottom: `2px solid ${C.panelBorder}` }}>{r.map((c) => <div key={c} style={{ width: 260, padding: "16px 18px", fontSize: 32, fontWeight: i ? 400 : 700, color: i ? C.muted : C.text }}>{c}</div>)}</div>)}
    </div>
    <div style={{ position: "absolute", left: 900, top: 200, padding: "18px 24px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 30, color: C.text, opacity: fade(f, at("write a database query"), 10) }}>What is the average price of our robots?</div>
    <div style={{ position: "absolute", left: 900, top: 340, padding: "18px 24px", borderRadius: 14, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 28, color: C.secondary, opacity: fade(f, at("write a database query") + 15, 10) }}>SELECT AVG(price) FROM products;</div>
    <div style={{ position: "absolute", left: 900, top: 480, fontFamily: font.mono, fontSize: 48, color: C.primary, opacity: fade(f, at("check the result"), 10) }}>€21,700</div>
    <div style={{ position: "absolute", left: 160, top: 720, fontSize: 32, color: C.text, opacity: fade(f, at("arithmetic, not retrieval"), 12) }}>averages and counts are arithmetic, not retrieval</div>
    <div style={{ position: "absolute", left: 160, top: 790, fontSize: 30, color: C.negative, opacity: fade(f, at("failure modes"), 12) }}>validate: wrong joins, misread columns · read-only</div>
  </div>
));

const S08 = custom((f, at) => {
  const t = Math.sin(f / 15) * 4;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 950, top: 300, width: 20, height: 480, background: C.panelBorder }} />
      <div style={{ position: "absolute", left: 360, top: 300, width: 1200, height: 10, background: C.muted, transform: `rotate(${t}deg)` }}>
        <div style={{ position: "absolute", left: 0, top: 30, width: 460, textAlign: "center", fontSize: 34, fontWeight: 700, color: C.text }}>GraphRAG</div>
        <div style={{ position: "absolute", left: 0, top: 90, width: 460, textAlign: "center", fontSize: 26, color: C.secondary, opacity: fade(f, at("more diverse"), 10) }}>diverse summaries, global questions</div>
        <div style={{ position: "absolute", left: 740, top: 30, width: 460, textAlign: "center", fontSize: 34, fontWeight: 700, color: C.text }}>plain RAG</div>
        <div style={{ position: "absolute", left: 740, top: 90, width: 460, textAlign: "center", fontSize: 26, color: C.primary, opacity: fade(f, at("fine-grained details"), 10) }}>fine-grained details, lower cost</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("almost vanished"), 12) }}>matched retrieved text → the gap almost vanished</div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Add a graph when your evaluation demands one." at={0} />
    <div style={{ position: "absolute", left: 660, top: 460, width: 600, padding: "40px 0", textAlign: "center", borderRadius: 18, border: `3px solid ${C.tertiary}`, background: C.panel, fontSize: 40, color: C.text }}>knowledge graph project</div>
    <div style={{ position: "absolute", left: 1150, top: 600, padding: "14px 22px", borderRadius: 10, background: C.secondary, color: C.background, fontSize: 26, fontWeight: 700, transform: "rotate(-6deg)", opacity: fade(f, at("cost model calls"), 10) }}>indexing cost · extraction errors · upkeep</div>
  </div>
));

const Triples: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const n = out[0]?.trim();
  const ts = [...(out.slice(1).join(" ")).matchAll(/\(([^()]*)\)/g)].map((m) => m[1].replace(/'/g, "")).slice(0, 5);
  return (
    <div style={{ position: "absolute", left: 1400, top: 180, width: 480, fontFamily: font.sans }}>
      <div style={{ fontSize: 30, color: C.muted, opacity: fade(f, a, 10) }}>facts extracted: <span style={{ fontFamily: font.mono, fontSize: 44, color: C.primary }}>{n}</span></div>
      {ts.map((t, i) => <div key={i} style={{ marginTop: 14, padding: "10px 16px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 22, color: C.text, opacity: fade(f, a + 10 + i * 6, 10) }}>{t}</div>)}
    </div>
  );
};
const S10 = notebookWith(Triples, { width: 1150 });

const Paths: React.FC = () => {
  const full = usePanelFull("s11");
  const f = useCurrentFrame();
  const a = useReveal();
  const paths = full.split("\n").filter((l) => l.includes("->")).slice(0, 3).map((p) => (p.length > 110 ? p.slice(0, 110) + " …" : p));
  return (
    <div style={{ position: "absolute", left: 1400, top: 220, width: 480, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted, marginBottom: 16 }}>two-step paths from E-217</div>
      {paths.length ? paths.map((p, i) => <div key={i} style={{ marginBottom: 14, padding: "12px 16px", borderRadius: 10, border: `2px solid ${/4\.2/.test(p) ? C.primary : C.panelBorder}`, background: C.panel, fontSize: 24, color: C.text, opacity: fade(f, a + i * 8, 10) }}>{p}</div>) : <div style={{ fontSize: 30, color: C.negative, opacity: fade(f, a, 10) }}>no path: names didn't match</div>}
    </div>
  );
};
const S11 = notebookWith(Paths, { width: 1150 });

export const ragEp16: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s05",
  recapLabels: ["Local, global, relational questions", "GraphRAG · LightRAG · HippoRAG", "Complementary; add graphs when needed"],
  citations: { s05: "Edge et al., 2024 (GraphRAG)", s06: ["Guo et al., 2025 (LightRAG)", "Gutiérrez et al., 2024 (HippoRAG)"], s08: "Han et al., 2025" },
  thumbnailWords: "Graphs for RAG",
};
void Library;
