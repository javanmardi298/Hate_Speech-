// RAG 4 · Parsing Real Documents: PDFs, Tables and Layout
// The s01 scrambled line is the guide's illustration; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp, Library } from "../../motifs";
import { Pipeline } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelFull, usePanelOutput, useReveal, OnScreenText } from "./util";

const ROWS = [["Wheels", "inspection", "every 6 months"], ["Lidar", "cleaning", "monthly"], ["Battery", "check", "every 3 months"]];
const Table: React.FC<{ f: number; at: number; left: number; top: number; hi?: number; hiAt?: number }> = ({ f, at, left, top, hi, hiAt = 0 }) => (
  <div style={{ position: "absolute", left, top, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
    {[["Component", "Task", "Interval"], ...ROWS].map((r, i) => (
      <div key={i} style={{ display: "flex", borderBottom: `2px solid ${C.panelBorder}`, background: hi === i - 1 && f > hiAt ? `${C.primary}22` : "transparent" }}>
        {r.map((c, k) => <div key={k} style={{ width: k === 2 ? 300 : 230, whiteSpace: "nowrap", padding: "16px 18px", fontSize: 32, fontWeight: i === 0 ? 700 : 400, color: i === 0 ? C.text : C.muted }}>{c}</div>)}
      </div>
    ))}
  </div>
);
const OFF = ["Load", "Parse", "Chunk", "Embed", "Index"];

const S01 = custom((f, at) => {
  const drag = at("extract its text");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Table f={f} at={0} left={180} top={140} />
      <div style={{ position: "absolute", left: 180, top: 140, height: 250, width: lerp(0, 780, progress(f, drag, 25)), background: `${C.primary}22` }} />
      <div style={{ position: "absolute", left: 180, top: 500, width: 1500, padding: "18px 22px", borderRadius: 12, border: `2px dashed ${C.negative}`, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, drag + 25, 12) }}>Wheels Lidar Battery inspection cleaning check every 6 months monthly every 3 months</div>
      <div style={{ position: "absolute", left: 180, top: 640, padding: "16px 22px", borderRadius: 16, background: `${C.primary}22`, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: fade(f, at("how often to clean"), 12) }}>How often should the lidar be cleaned?</div>
      <div style={{ position: "absolute", left: 180, top: 770, padding: "16px 22px", borderRadius: 16, background: C.panel, border: `3px solid ${C.panelBorder}`, fontSize: 34, color: C.text, opacity: fade(f, at("every six months"), 12) }}>Every 6 months <span style={{ color: C.negative, marginLeft: 20 }}>✗</span></div>
      <div style={{ position: "absolute", left: 1100, top: 700, fontSize: 34, color: C.secondary, opacity: fade(f, at("broken before"), 12) }}>broken before retrieval began</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const zoom = at("drawing instructions");
  const letters = "Lidar monthly".split("");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(0.7)", transformOrigin: "50% 0" }}><Pipeline stations={OFF} active="Parse" activeAt={6} top={60} token={false} /></div>
      {letters.map((ch, i) => {
        const p = progress(f, zoom + i * 2, 20);
        return (
          <div key={i} style={{ position: "absolute", left: lerp(500 + i * 40, 160 + (i % 7) * 230, p), top: lerp(500, 380 + Math.floor(i / 7) * 220, p), textAlign: "center" }}>
            <div style={{ fontFamily: font.mono, fontSize: lerp(40, 72, p), color: C.text }}>{ch === " " ? "␣" : ch}</div>
            <div style={{ fontFamily: font.mono, fontSize: 20, color: C.muted, opacity: p }}>x={312 + i * 9} y=488</div>
            <div style={{ fontFamily: font.mono, fontSize: 20, color: C.tertiary, opacity: p }}>Helvetica 10pt</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 32, color: C.muted, opacity: fade(f, at("no notion of a paragraph"), 12) }}>no paragraphs · no reading order · tables = text that lines up</div>
      <div style={{ position: "absolute", left: 160, top: 920, fontSize: 32, color: C.negative, opacity: fade(f, at("scanned page"), 12) }}>scans: maybe no text at all · headers and footers repeat</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const lanes: [string, string, string][] = [["text layer", "first reads the text layer", "pypdf: fast, flat stream, no scans"], ["layout-aware pipeline", "layout-aware pipeline", "Docling · GROBID · MinerU · Marker"], ["vision-language model", "reads the page like a person", "Nougat · olmOCR: page image → clean text"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {lanes.map(([l, cue, sub], i) => (
        <div key={l} style={{ position: "absolute", left: 120, top: 150 + i * 260, width: 1680, height: 220, borderRadius: 18, border: `3px solid ${[C.muted, C.primary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
          <div style={{ position: "absolute", left: 30, top: 24, fontSize: 38, fontWeight: 700, color: C.text }}>{l}</div>
          <div style={{ position: "absolute", left: 30, top: 90, fontSize: 30, color: C.muted }}>{sub}</div>
          <div style={{ position: "absolute", left: 1000, top: 30, width: 640, height: 160 }}>
            {i === 0 && <div style={{ fontFamily: font.mono, fontSize: 24, color: C.muted, lineHeight: 1.4 }}>Wheels Lidar Battery inspection cleaning check every 6 months monthly …</div>}
            {i === 1 && ["title", "paragraph", "table", "figure"].map((b, k) => <div key={b} style={{ display: "inline-block", margin: 8, padding: "10px 18px", border: `2px solid ${C.primary}`, borderRadius: 8, fontSize: 26, color: C.text, opacity: fade(f, at("finds the regions") + k * 5, 8) }}>{k + 1} · {b}</div>)}
            {i === 2 && <div style={{ fontSize: 28, color: C.text, opacity: fade(f, at("olmOCR"), 10) }}>1M pages ≈ $176 (authors' report)<br /><span style={{ color: C.negative, fontSize: 26 }}>can occasionally invent text</span></div>}
          </div>
        </div>
      ))}
      
    </div>
  );
});

const S05 = custom((f, at) => {
  const n = 8, cell = 80;
  const hit = new Set([10, 11, 19, 26, 27, 43]);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 180, width: n * cell, height: 10 * cell, borderRadius: 10, background: C.panel, border: `3px solid ${C.panelBorder}` }} />
      {Array.from({ length: n * 10 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 200 + (i % n) * cell, top: 180 + Math.floor(i / n) * cell, width: cell, height: cell, border: `1px solid ${C.panelBorder}`, background: hit.has(i) && f > at("matched against all the patches") ? `${C.secondary}aa` : `rgba(79,209,197,${0.05 + 0.1 * ((i * 7) % 5) / 5})`, opacity: fade(f, at("Each patch") + (i % 13), 8) }} />
      ))}
      {["lidar", "cleaning", "interval"].map((w, i) => <div key={w} style={{ position: "absolute", left: 1100, top: 300 + i * 110, padding: "14px 24px", borderRadius: 12, border: `3px solid ${C.secondary}`, fontSize: 32, color: C.text, opacity: fade(f, at("a query is matched") + i * 6, 10) }}>{w} → ●</div>)}
      <div style={{ position: "absolute", left: 1100, top: 680, fontSize: 32, color: C.primary, opacity: fade(f, at("come along for free"), 12) }}>charts, tables, layout: for free</div>
      <div style={{ position: "absolute", left: 1100, top: 740, fontSize: 30, color: C.negative, opacity: fade(f, at("The costs"), 12) }}>many vectors per page · generator must read images</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const peel = at("self-contained line");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Table f={f} at={0} left={160} top={140} />
      {ROWS.map((r, i) => (
        <div key={i} style={{ position: "absolute", left: lerp(160, 1000, progress(f, peel + i * 8, 20)), top: lerp(210 + i * 68, 160 + i * 110, progress(f, peel + i * 8, 20)), width: 780, padding: "14px 20px", borderRadius: 12, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, peel + i * 8, 8) }}>Maintenance schedule — {r[0].toLowerCase()} — {r[1]} — {r[2]}</div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 560, fontSize: 32, color: C.secondary, opacity: fade(f, at("parsing errors are silent"), 12) }}>check samples: reading order · tables · headers and footers</div>
      <div style={{ position: "absolute", left: 160, top: 630, fontSize: 30, color: C.muted, opacity: fade(f, at("fourteen hundred"), 12) }}>olmOCR-Bench: 1,400 difficult PDFs</div>
      <div style={{ position: "absolute", left: 160, top: 700, fontSize: 30, color: C.primary, opacity: fade(f, at("keep the page number"), 12) }}>keep page number + link with every chunk</div>
      <div style={{ position: "absolute", left: 1000, top: 520, transform: "scale(0.5)", transformOrigin: "0 0", opacity: fade(f, peel + 40, 12) }}><Library cards={Array.from({ length: 12 }, (_, i) => `chunk ${i + 1}`)} at={peel + 40} perShelf={4} /></div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0 }}>
    <OnScreenText text="Parsing is not solved preprocessing." at={0} />
    <Pipeline stations={OFF.concat(["Retrieve", "Generate"])} top={460} cracks={[{ station: "Parse", at: 10 }]} stain={{ from: "Parse", at: at("lost here") }} token={false} />
  </div>
));

const TwoWays: React.FC = () => {
  const out = usePanelFull("s08").split("\n");
  const f = useCurrentFrame();
  const a = useReveal();
  const i = out.findIndex((l) => l.trim().startsWith("|") || l.trim().startsWith("#"));
  const raw = (i > 0 ? out.slice(0, i) : out.slice(0, 3)).join(" ").slice(0, 160);
  const md = (i >= 0 ? out.slice(i) : []).filter((l) => l.includes("|") && !/^\|-/.test(l.trim())).slice(0, 4).map((l) => l.replace(/\s{2,}/g, " "));
  return (
    <div style={{ position: "absolute", left: 1400, top: 140, width: 480, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted }}>text layer</div>
      <div style={{ marginTop: 10, padding: "16px 18px", borderRadius: 12, border: `2px solid ${C.negative}`, background: C.panel, fontFamily: font.mono, fontSize: 22, color: C.text, lineHeight: 1.35, opacity: fade(f, a, 12) }}>{raw}</div>
      <div style={{ fontSize: 28, color: C.muted, marginTop: 30 }}>layout-aware (Docling)</div>
      <div style={{ marginTop: 10, padding: "16px 18px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 17, color: C.text, lineHeight: 1.45, whiteSpace: "pre", overflow: "hidden", opacity: fade(f, a + 20, 12) }}>{md.join("\n")}</div>
    </div>
  );
};
const S08 = notebookWith(TwoWays, { width: 1130 });

const RowPick: React.FC = () => {
  const full = usePanelFull("s09");
  const f = useCurrentFrame();
  const a = useReveal();
  const lines = full.split("\n").filter((l) => l.startsWith("Maintenance schedule"));
  const chunks = lines.slice(0, 3), best = lines[3];
  return (
    <div style={{ position: "absolute", left: 1400, top: 200, width: 480, fontFamily: font.sans }}>
      {chunks.map((c, i) => <div key={i} style={{ marginBottom: 20, padding: "16px 20px", borderRadius: 12, border: `3px solid ${best === c && f > a ? C.primary : C.panelBorder}`, background: best === c && f > a ? `${C.primary}22` : C.panel, fontSize: 26, color: C.text, opacity: fade(f, 10 + i * 8, 10) }}>{c}</div>)}
      <div style={{ marginTop: 30, padding: "14px 20px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 28, color: C.text, opacity: fade(f, 40, 10) }}>How often should the lidar be cleaned?</div>
    </div>
  );
};
const S09 = notebookWith(RowPick, { width: 1150 });

export const ragEp04: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["PDFs store glyphs, not text", "Text layer · layout · VLM · ColPali", "Rows as sentences; check samples"],
  citations: { s03: "Poznanski et al., 2025", s04: ["Auer et al., 2024", "Blecher et al., 2024", "Poznanski et al., 2025"], s05: "Faysse et al., 2025 (ColPali)", s06: "Poznanski et al., 2025" },
  thumbnailWords: "PDFs Break RAG",
};
