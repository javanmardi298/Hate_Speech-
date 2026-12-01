// RAG 18 · Deep Research Agents and Search-Trained Models
// s01 counters are illustrative; benchmark numbers are as reported at release; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp } from "../../motifs";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal, OnScreenText } from "./util";

const S01 = custom((f, at) => {
  const p = progress(f, at("runs dozens of searches"), 120);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 140, fontFamily: font.mono, fontSize: 56, color: C.secondary }}>⏱ {String(Math.floor(lerp(0, 7, p))).padStart(2, "0")}:{String(Math.floor((lerp(0, 7, p) % 1) * 60)).padStart(2, "0")}</div>
      <div style={{ position: "absolute", left: 860, top: 480, width: 120, height: 120, borderRadius: 60, background: `${C.primary}44`, border: `3px solid ${C.primary}` }} />
      {Array.from({ length: 14 }).map((_, i) => {
        const ang = (i / 14) * Math.PI * 2;
        const q = progress(f, at("runs dozens of searches") + i * 5, 20);
        return <svg key={i} width={1920} height={1080} style={{ position: "absolute" }}><line x1={920} y1={540} x2={920 + Math.cos(ang) * 380 * q} y2={540 + Math.sin(ang) * 320 * q} stroke={C.primary} strokeWidth={3} opacity={0.6} /></svg>;
      })}
      <div style={{ position: "absolute", left: 1400, top: 300, width: 380, height: 520, borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, padding: 20, opacity: fade(f, at("delivers a report"), 12) }}>
        {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ height: 14, margin: "18px 0", borderRadius: 4, width: `${70 + (i * 13) % 30}%`, background: C.panelBorder }} />)}
        <div style={{ fontSize: 24, color: C.secondary }}>[1] [2] [3] …</div>
      </div>
      <div style={{ position: "absolute", left: 160, top: 900, fontFamily: font.mono, fontSize: 32, color: C.text }}>searches: {Math.round(lerp(0, 47, p))} · pages read: {Math.round(lerp(0, 180, p))}</div>
    </div>
  );
});

const ST: [string, string][] = [["plan", "A planner"], ["search", "A searcher"], ["read", "A reader"], ["reflect", "A reflector"], ["write", "a writer"]];
const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 660, top: 450, width: 260, padding: "40px 0", textAlign: "center", borderRadius: 18, border: `3px solid ${C.tertiary}`, fontSize: 32, color: C.text }}>lead agent</div>
    {ST.map(([l, cue], i) => {
      const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
      return <div key={l} style={{ position: "absolute", left: 790 + Math.cos(ang) * 400 - 110, top: 520 + Math.sin(ang) * 330 - 34, width: 220, padding: "16px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${l === "reflect" ? C.secondary : C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>;
    })}
    {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 1400, top: 260 + k * 200, width: 380, padding: "18px 20px", borderRadius: 14, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 26, color: C.muted, opacity: fade(f, at("sub-agents that each pursue") + k * 8, 10) }}>sub-agent {k + 1} · own context → short note</div>)}
    <div style={{ position: "absolute", right: 120, top: 100 }}><DateStamp at={6} /></div>
  </div>
));

const S04 = custom((f, at) => {
  const b = at("outperformed a single agent");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["single agent", 220], ["lead + sub-agents", 420]].map(([l, h], i) => (
        <React.Fragment key={l as string}>
          <div style={{ position: "absolute", left: 220 + i * 320, top: 760 - lerp(0, h as number, progress(f, b + i * 8, 20)), width: 200, height: lerp(0, h as number, progress(f, b + i * 8, 20)), borderRadius: "10px 10px 0 0", background: i ? C.primary : C.muted }} />
          <div style={{ position: "absolute", left: 170 + i * 320, top: 780, width: 300, textAlign: "center", fontSize: 28, color: C.text }}>{l as string}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 540, top: 280, fontSize: 32, color: C.primary, opacity: fade(f, b + 20, 10) }}>≈ +90%</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("token usage alone"), 12) }}>
        <circle cx={1400} cy={480} r={200} fill={C.panelBorder} />
        <path d={`M1400 480 L1400 280 A200 200 0 1 1 ${1400 + 200 * Math.sin(-0.4 * Math.PI)} ${480 - 200 * Math.cos(-0.4 * Math.PI)} Z`} fill={C.secondary} />
      </svg>
      <div style={{ position: "absolute", left: 1200, top: 700, width: 400, textAlign: "center", fontSize: 28, color: C.text, opacity: fade(f, at("token usage alone"), 12) }}>what explains performance? tokens ≈ 80%</div>
      <div style={{ position: "absolute", left: 160, top: 900, fontSize: 32, color: C.negative, opacity: fade(f, at("fifteen times"), 12) }}>≈ 15× the tokens of a chat (Anthropic's account)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const segs: [string, string, string][] = [["think", "The model reasons", C.text], ["search: X3 battery life", "emits a search query", C.secondary], ["information …", "results are inserted", C.muted], ["think", "it continues", C.text], ["answer: 9 hours", "final answer is correct", C.primary]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 300, display: "flex", gap: 16 }}>
        {segs.map(([t, cue, c], i) => (
          <div key={i} style={{ padding: "22px 24px", borderRadius: 12, border: `3px solid ${c}`, background: i === 2 ? `${C.muted}33` : C.panel, fontFamily: font.mono, fontSize: 28, color: C.text, opacity: fade(f, at(cue), 10), position: "relative" }}>
            {t}
            {i === 2 && <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily: font.sans, fontSize: 22, color: C.muted, opacity: fade(f, at("masked out"), 10) }}>masked from the loss</div>}
          </div>
        ))}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("The only reward"), 10) }}><path d="M 1650 400 Q 1000 620 300 400" fill="none" stroke={C.primary} strokeWidth={4} strokeDasharray="12 8" strokeDashoffset={-f * 2} /></svg>
      <div style={{ position: "absolute", left: 800, top: 600, fontSize: 30, color: C.primary, opacity: fade(f, at("The only reward"), 10) }}>reward: final answer correct?</div>
      <div style={{ position: "absolute", left: 140, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("deliberately simple"), 12) }}>simple reward favors short factual answers</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 160, width: 760, padding: 26, borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, opacity: fade(f, at("BrowseComp, from OpenAI"), 12) }}>
      <div style={{ fontSize: 34, fontWeight: 700, color: C.text }}>BrowseComp</div>
      <div style={{ fontSize: 26, color: C.muted, marginTop: 8 }}>1,266 questions · hard to find, easy to verify</div>
      {[["browsing model", 0.02], ["deep research agent", 0.5]].map(([l, v], i) => <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 22 }}><div style={{ width: 280, fontSize: 26, color: C.text }}>{l as string}</div><div style={{ height: 34, width: Math.max(8, 400 * (v as number) * progress(f, at("solved almost none") + i * 15, 15)), borderRadius: 6, background: i ? C.primary : C.muted }} /></div>)}
    </div>
    <div style={{ position: "absolute", left: 1000, top: 160, width: 760, padding: 26, borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, opacity: fade(f, at("GAIA"), 12) }}>
      <div style={{ fontSize: 34, fontWeight: 700, color: C.text }}>GAIA</div>
      <div style={{ fontSize: 26, color: C.muted, marginTop: 8 }}>real assistant tasks</div>
      {[["humans", 0.92], ["GPT-4 with plugins", 0.15]].map(([l, v], i) => <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 22 }}><div style={{ width: 280, fontSize: 26, color: C.text }}>{l as string}</div><div style={{ height: 34, width: 400 * (v as number) * progress(f, at("humans solved") + i * 15, 15), borderRadius: 6, background: i ? C.muted : C.secondary }} /><div style={{ fontFamily: font.mono, fontSize: 24, color: C.text }}>{Math.round((v as number) * 100)}%</div></div>)}
    </div>
    <div style={{ position: "absolute", right: 120, top: 720 }}><DateStamp at={6} /></div>
    <div style={{ position: "absolute", left: 140, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, at("check the current leaderboards"), 12) }}>scores move fast: check current leaderboards</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, top: 200, width: 600, height: 640, borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, padding: 30 }}>
      {Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ height: 14, margin: "18px 0", borderRadius: 4, width: `${60 + (i * 17) % 40}%`, background: C.panelBorder }} />)}
    </div>
    {[["solid source ✓", C.primary], ["claim not on the page ✗", C.negative], ["content farm ⚠", C.secondary]].map(([l, c], i) => (
      <React.Fragment key={l}>
        <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("unsupported claims") + i * 15, 10) }}><path d={`M 800 ${320 + i * 180} C 950 ${320 + i * 180}, 1000 ${280 + i * 220}, 1150 ${280 + i * 220}`} fill="none" stroke={c} strokeWidth={4} /></svg>
        <div style={{ position: "absolute", left: 1150, top: 240 + i * 220, width: 520, padding: "18px 22px", borderRadius: 12, border: `3px solid ${c}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at("unsupported claims") + i * 15, 10) }}>{l}</div>
      </React.Fragment>
    ))}
  </div>
));

const S08 = custom((f, at) => {
  const p = progress(f, at("trust a report"), 60);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="Eighty citations aren't eighty checks." at={0} />
      <div style={{ position: "absolute", left: 500, top: 480, textAlign: "center" }}><div style={{ fontFamily: font.mono, fontSize: 96, color: C.text }}>{Math.round(lerp(0, 80, p))}</div><div style={{ fontSize: 30, color: C.muted }}>citations</div></div>
      <div style={{ position: "absolute", left: 1200, top: 480, textAlign: "center" }}><div style={{ fontFamily: font.mono, fontSize: 96, color: C.secondary }}>3</div><div style={{ fontSize: 30, color: C.muted }}>verified</div></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 30, color: C.primary, opacity: fade(f, at("check the dates"), 12) }}>spot-check key claims · source quality · dates</div>
    </div>
  );
});

const Plan: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.startsWith("-"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1400, top: 180, width: 480, fontFamily: font.sans }}>
      {out.slice(0, 3).map((l, i) => {
        const [sq, ids] = l.slice(1).split("->");
        return <div key={i} style={{ marginBottom: 26, opacity: fade(f, a + i * 15, 10) }}>
          <div style={{ padding: "12px 16px", borderRadius: 10, border: `2px solid ${C.secondary}`, fontSize: 24, color: C.text }}>{sq.trim().slice(0, 80)}</div>
          <div style={{ marginTop: 8, fontFamily: font.mono, fontSize: 22, color: C.primary }}>→ {idsIn(ids ?? "").join(" · ")}</div>
        </div>;
      })}
    </div>
  );
};
const S09 = notebookWith(Plan, { width: 1130 });

const Report: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const g = out.findIndex((l) => l.startsWith("GAPS"));
  const rep = (g > 0 ? out.slice(0, g) : out).join(" ").slice(0, 260);
  const gaps = g >= 0 ? out.slice(g).join(" ").replace(/^GAPS:\s*/, "").slice(0, 120) : "";
  return (
    <div style={{ position: "absolute", left: 1400, top: 160, width: 480, fontFamily: font.sans }}>
      <div style={{ padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 23, color: C.text, lineHeight: 1.4, opacity: fade(f, 30, 12) }}>{rep}</div>
      <div style={{ marginTop: 26, fontSize: 26, color: C.muted }}>reflector · gaps</div>
      <div style={{ marginTop: 8, padding: "14px 18px", borderRadius: 12, border: `3px solid ${/NONE/i.test(gaps) ? C.primary : C.secondary}`, background: C.panel, fontSize: 26, color: C.text, opacity: fade(f, a, 12) }}>{gaps}</div>
    </div>
  );
};
const S10 = notebookWith(Report, { width: 1130 });

export const ragEp18: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Plan, search, read, reflect, write", "RL can train when to search", "Check long reports claim by claim"],
  citations: { s03: "Huang et al., 2025", s04: "Anthropic, 2025", s05: "Jin et al., 2025 (Search-R1)", s06: ["Wei et al., 2025", "Mialon et al., 2024"] },
  thumbnailWords: "Deep Research",
};
