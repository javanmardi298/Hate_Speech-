// RAG 19 · Long Context versus RAG
// s03/s04 bars are schematic shapes of the cited findings; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp, OnScreenText } from "../../motifs";
import { font } from "../../style";
import { usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => {
  const steps: [string, number, string][] = [["4K", 120, "a few thousand"], ["128K", 700, "a million"], ["1M tokens", 1600, "a million"]];
  const k = f > at("a million") + 10 ? 2 : f > at("a million") ? 1 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 360, height: 160, width: lerp(steps[Math.max(0, k - 1)][1], steps[k][1], progress(f, at(steps[k][2]), 20)), borderRadius: 16, border: `3px solid ${C.primary}`, background: `${C.primary}18` }} />
      <div style={{ position: "absolute", left: 180, top: 300, fontFamily: font.mono, fontSize: 40, color: C.primary }}>{steps[k][0]}</div>
      <div style={{ position: "absolute", left: 190, top: 390, width: 160, height: 100, borderRadius: 8, background: C.secondary, opacity: fade(f, at("The whole handbook fits"), 10) }} />
      <div style={{ position: "absolute", left: 190, top: 540, fontSize: 26, color: C.secondary, opacity: fade(f, at("The whole handbook fits"), 10) }}>handbook</div>
      {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 380 + i * 120, top: 390, width: 100, height: 100, borderRadius: 8, background: C.tertiary, opacity: fade(f, at("A whole shelf") + i * 3, 8) }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 56, color: C.secondary, opacity: fade(f, at("Why not paste"), 12) }}>Why retrieve?</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const r = at("made the test harder");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 600, height: 300, borderRadius: 20, background: "repeating-linear-gradient(60deg, #2D3748 0 6px, transparent 6px 22px)", opacity: fade(f, at("needle in a haystack"), 12) }} />
      <div style={{ position: "absolute", left: 420, top: 320, width: 80, height: 10, background: C.secondary, boxShadow: `0 0 20px ${C.secondary}`, opacity: fade(f, at("needle in a haystack"), 12) }} />
      <div style={{ position: "absolute", left: 160, top: 530, fontSize: 32, color: C.primary, opacity: fade(f, at("most models pass easily"), 10) }}>single needle ✓</div>
      {[["multi-needle", 1], ["variable tracing", 2], ["counting", 3]].map(([l, k]) => (
        <div key={l as string} style={{ position: "absolute", left: 960, top: 160 + (k as number) * 140, width: 800, opacity: fade(f, r + (k as number) * 8, 10) }}>
          <div style={{ fontSize: 28, color: C.text }}>{l as string}</div>
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>{[4, 16, 64, 128].map((L, j) => <div key={L} style={{ width: 80, height: lerp(90, 90 - j * (k as number) * 8, progress(f, at("degraded as length grew"), 20)), alignSelf: "flex-end", borderRadius: 6, background: C.primary }} />)}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 960, top: 740, fontSize: 26, color: C.muted, opacity: fade(f, r, 10) }}>4K → 128K context (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 760, width: 700, fontSize: 30, color: C.secondary, opacity: fade(f, at("only about half"), 12) }}>claimed ≥ 32K: only about half performed well at 32K</div>
      <div style={{ position: "absolute", left: 160, top: 880, fontSize: 32, color: C.text, opacity: fade(f, at("size of the room"), 12) }}>the size of the room ≠ how well it reads</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["long context", C.tertiary], ["RAG", C.primary]].map(([l, c], i) => <div key={l} style={{ position: "absolute", left: 200 + i * 800, top: 160, width: 720, textAlign: "center", fontSize: 44, fontWeight: 700, color: c }}>{l}</div>)}
    {[["quality", [0.8, 0.74], "better average quality"], ["cost", [0.95, 0.15], "far cheaper"]].map(([m, v, cue], r) => (
      <div key={m as string} style={{ position: "absolute", left: 200, top: 300 + r * 200, width: 1520, opacity: fade(f, at(cue as string), 10) }}>
        <div style={{ fontSize: 30, color: C.muted }}>{m as string}</div>
        {(v as number[]).map((x, i) => <div key={i} style={{ position: "absolute", left: i * 800, top: 50, height: 50, width: 700 * x * progress(f, at(cue as string), 15), borderRadius: 8, background: i ? C.primary : C.tertiary }} />)}
      </div>
    ))}
    <div style={{ position: "absolute", left: 660, top: 760, width: 600, padding: "20px 0", textAlign: "center", borderRadius: 40, border: `3px solid ${C.secondary}`, fontSize: 34, color: C.text, opacity: fade(f, at("Self-Route"), 12) }}>Self-Route: RAG first, long context if needed</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 28, color: C.muted, opacity: fade(f, at("no single answer"), 12) }}>depends on task, model, retriever (schematic)</div>
  </div>
));

const ROWS: [string, string, number][] = [["💵 cost per query", "Cost", 1], ["⏱ latency", "Latency", 1], ["📚 corpus larger than window", "Scale", 1], ["🔄 freshness", "Freshness", 1], ["🔒 access control", "access control", 1], ["🐞 debugging", "Debugging", 1], ["🛡 privacy", "privacy", 1]];
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 960, top: 120, fontSize: 32, color: C.tertiary }}>long context</div>
    <div style={{ position: "absolute", left: 1500, top: 120, fontSize: 32, color: C.primary }}>RAG</div>
    {ROWS.map(([l, cue], i) => (
      <div key={l} style={{ position: "absolute", left: 160, top: 200 + i * 110, width: 1600, display: "flex", alignItems: "center", opacity: fade(f, at(cue), 10) }}>
        <div style={{ width: 760, fontSize: 32, color: C.text }}>{l}</div>
        <div style={{ width: 540, fontSize: 30, color: C.muted }}>—</div>
        <div style={{ fontSize: 34, color: C.primary }}>✓</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 990, fontSize: 26, color: C.muted, opacity: fade(f, at("Prompt caching"), 12) }}>prompt caching softens cost for repeated prefixes</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 300, width: 360, padding: "40px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.primary}`, fontSize: 32, color: C.text, opacity: fade(f, at("Use retrieval to select"), 10) }}>retriever</div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: lerp(560, 760, progress(f, at("whole sections") + i * 6, 15)), top: 220 + i * 140, width: 320, height: 110, borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 26, color: C.text, display: "flex", alignItems: "center", justifyContent: "center", opacity: fade(f, at("whole sections") + i * 6, 10) }}>whole section {i + 1}</div>)}
    <div style={{ position: "absolute", left: 1200, top: 200, width: 560, height: 460, borderRadius: 20, border: `3px solid ${C.tertiary}`, background: `${C.tertiary}14`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, color: C.text, opacity: fade(f, at("read them generously"), 10) }}>long-context model</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("read them generously"), 12) }}>retrieve wide, read long</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("single long document"), 12) }}>one contract or one paper: long context alone is often right</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="It's not either-or." at={0} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M 400 500 Q 800 500 960 640" fill="none" stroke={C.primary} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, 10, 25)} />
      <path d="M 400 780 Q 800 780 960 640" fill="none" stroke={C.tertiary} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, 10, 25)} />
      <path d="M 960 640 L 1500 640" fill="none" stroke={C.secondary} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, 35, 20)} />
    </svg>
    <div style={{ position: "absolute", left: 220, top: 470, fontSize: 32, color: C.primary }}>retrieve</div>
    <div style={{ position: "absolute", left: 220, top: 750, fontSize: 32, color: C.tertiary }}>read long</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("Measure both"), 12) }}>measure both: quality, cost, latency</div>
  </div>
));

const Cost: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.includes("LC"));
  const f = useCurrentFrame();
  const a = useReveal();
  const rows = out.map((l) => { const m = l.match(/([\d,]+) tokens: LC \$([\d.]+) RAG \$([\d.]+)/); return m ? [m[1], Number(m[2]), Number(m[3])] as const : null; }).filter(Boolean) as (readonly [string, number, number])[];
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      <div style={{ marginBottom: 20 }}><DateStamp at={0} /></div>
      {rows.map(([n, lc, rag], i) => {
        const mx = Math.max(lc, rag);
        return <div key={i} style={{ marginBottom: 40, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ fontSize: 28, color: C.text }}>{i ? "company wiki" : "handbook"} · {n} tokens</div>
          {[["LC", lc, C.tertiary], ["RAG", rag, C.primary]].map(([l, v, c]) => <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}><div style={{ width: 70, fontSize: 24, color: C.muted }}>{l as string}</div><div style={{ height: 30, width: Math.max(6, 380 * (v as number) / mx), borderRadius: 6, background: c as string }} /><div style={{ fontFamily: font.mono, fontSize: 24, color: C.text }}>${(v as number).toFixed(3)}</div></div>)}
        </div>;
      })}
      <div style={{ fontSize: 22, color: C.muted, opacity: fade(f, a, 10) }}>illustrative $3 per 1M input tokens</div>
    </div>
  );
};
const S08 = notebookWith(Cost, { width: 1130 });

const Route: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const rows: [string, string][] = [];
  for (const l of out) { const m = l.match(/^(RAG|LONG)\s*\|\s*(.*)$/); if (m) rows.push([m[1], m[2]]); else if (rows.length) rows[rows.length - 1][1] += " " + l; }
  const qs = ["X3 payload?", "Which documents mention Rotterdam?"];
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      {rows.slice(0, 2).map(([r, ans], i) => (
        <div key={i} style={{ marginBottom: 34, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 26, color: C.muted }}>{qs[i]}<span style={{ padding: "4px 14px", borderRadius: 8, background: r === "RAG" ? C.primary : C.tertiary, color: C.background, fontWeight: 700, fontSize: 22 }}>{r}</span></div>
          <div style={{ marginTop: 8, padding: "14px 18px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 24, color: C.text, lineHeight: 1.35 }}>{ans.trim().slice(0, 160)}</div>
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(Route, { width: 1130 });

export const ragEp19: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Advertised ≠ effective length", "LC quality vs RAG cost and control", "Retrieve to select, read long, route"],
  citations: { s03: ["Hsieh et al., 2024 (RULER)", "Liu et al., 2025"], s04: "Li et al., 2024 (Self-Route)", s06: "Jin et al., 2025" },
  thumbnailWords: "Context vs RAG",
};
