// RAG 6 · Metadata, Filters, Access Control and Hierarchies
// s01 salary summary is blurred (no invented figures); notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { Library, OnScreenText } from "../../motifs";
import { EvidenceCard, Gate, Pipeline } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 180, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 36, color: C.text }}>What are the salary bands?</div>
    <div style={{ position: "absolute", left: 160, top: 320, width: 820, padding: "20px 26px", borderRadius: 18, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("helpfully"), 12) }}>
      {["Level 1", "Level 2", "Level 3", "Level 4"].map((l) => <div key={l} style={{ display: "flex", gap: 20, fontSize: 30, color: C.text, marginBottom: 10 }}>{l}<span style={{ flex: 1, height: 26, marginTop: 6, borderRadius: 6, background: C.muted, filter: "blur(4px)" }} /></div>)}
    </div>
    <div style={{ position: "absolute", left: 1150, top: 260, transform: "scale(0.55)", transformOrigin: "0 0" }}><Library cards={Array.from({ length: 12 }, (_, i) => `doc ${i + 1}`)} at={0} perShelf={4} /></div>
    <div style={{ position: "absolute", left: 1350, top: 640, width: 300, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `4px solid ${C.negative}`, background: `${C.negative}22`, fontSize: 30, color: C.text, boxShadow: `0 0 ${30 + 20 * Math.sin(f / 5)}px ${C.negative}`, opacity: fade(f, at("only HR"), 10) }}>salary-bands · hr-only</div>
    <div style={{ position: "absolute", left: 160, top: 820, fontSize: 36, color: C.secondary, opacity: fade(f, at("nobody told it"), 12) }}>nobody told the retriever who was asking</div>
  </div>
));

const META = [["source", "travel-policy-2026"], ["product", "—"], ["date", "2026-03-01"], ["version", "2026"], ["status", "current"], ["access", "staff"], ["section", "meals"]];
const S03 = custom((f, at) => {
  const flip = progress(f, at("besides its text"), 18);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", inset: 0, transform: "scale(0.7)", transformOrigin: "50% 0" }}><Pipeline stations={["Load", "Parse", "Chunk", "Embed", "Index"]} active="Index" activeAt={6} top={60} token={false} /></div>
      <div style={{ position: "absolute", left: 610, top: 300, width: 700, height: 520, transform: `perspective(1600px) rotateY(${flip * 180}deg)`, transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", padding: 30, borderRadius: 18, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 30, color: C.muted, lineHeight: 1.5 }}>The meal allowance on business trips is €55 per day. Hotels should be booked through the company portal…</div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", padding: 30, borderRadius: 18, border: `3px solid ${C.secondary}`, background: C.panel }}>
          {META.map(([k, v], i) => <div key={k} style={{ display: "flex", gap: 20, fontSize: 30, marginBottom: 16, opacity: fade(f, at("besides its text") + 18 + i * 4, 8) }}><span style={{ width: 160, color: C.secondary }}>{k}</span><span style={{ fontFamily: font.mono, color: C.text }}>{v}</span></div>)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("Where does metadata come from"), 12) }}>from the source system · from structure · from a model (validated)</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const pre = at("Pre-filtering"), post = at("Post-filtering searches");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["Pre-filter", pre, ["product: X3", "search", "top 5 ✓"]], ["Post-filter", post, ["search", "top 5", "filter → 1 left"]]].map(([l, a, steps], i) => (
        <div key={l as string} style={{ position: "absolute", left: 200 + i * 820, top: 180, width: 700, opacity: fade(f, a as number, 12) }}>
          <div style={{ fontSize: 42, fontWeight: 700, color: i ? C.secondary : C.primary, marginBottom: 30 }}>{l as string}</div>
          {(steps as string[]).map((s, k) => (
            <div key={s} style={{ margin: "0 auto 26px", width: 600 - k * 140, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${i && k === 2 ? C.negative : C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, (a as number) + 10 + k * 10, 10) }}>{s}</div>
          ))}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 34, color: C.text, opacity: fade(f, at("filtering inside the search"), 12) }}>selective filters: inside the search</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const g = at("only ever searches");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Gate rule="allowed for this user?" at={0} top={160} items={[{ label: "travel-policy-2026", at: g }, { label: "salary-bands · hr-only", at: g + 10, blocked: "hr-only" }, { label: "warranty", at: g + 20 }, { label: "it-onboarding", at: g + 30 }]} />
      <div style={{ position: "absolute", left: 160, top: 860, padding: "14px 22px", borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 30, color: C.muted, opacity: fade(f, at("tempting shortcut"), 12) }}>
        “Please don't reveal HR documents”
        <div style={{ position: "absolute", left: 10, right: 10, top: "50%", height: 5, background: C.negative, transform: `scaleX(${progress(f, at("doesn't work"), 10)})`, transformOrigin: "0 50%" }} />
      </div>
      <div style={{ position: "absolute", left: 1000, top: 870, fontSize: 28, color: C.secondary, opacity: fade(f, at("separate indexes"), 12) }}>separate indexes or a code-enforced tenant filter · log every answer's sources</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <EvidenceCard id="travel-policy-2024" title="Travel policy 2024" meta="v2024" text="The meal allowance is €40 per day." left={240} top={260} width={620} at={0} tone={f > at("filter or down-rank") ? "dim" : "normal"} stamp={f > at("Mark versions") ? "status: superseded" : undefined} />
    <EvidenceCard id="travel-policy-2026" title="Travel policy 2026" meta="v2026 · current" text="The meal allowance is €55 per day." left={1060} top={260} width={620} at={4} tone="good" />
    <div style={{ position: "absolute", left: 1060, top: 520, fontSize: 32, color: C.secondary, opacity: fade(f, at("effective date"), 12) }}>⏱ effective 1 March 2026</div>
    <div style={{ position: "absolute", left: 240, top: 760, fontSize: 32, color: C.muted, opacity: fade(f, at("deletions propagate"), 12) }}>withdrawn → removed from index and caches</div>
  </div>
));

const S07 = custom((f, at) => {
  const leaves = Array.from({ length: 8 }, (_, i) => i);
  const t = at("RAPTOR");
  const big = at("broad question");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 140, fontSize: 32, color: C.muted, opacity: fade(f, at("parent-child retrieval"), 12) }}>parent-child: search small, return the parent section</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {leaves.map((i) => <line key={i} x1={260 + i * 200} y1={840} x2={360 + Math.floor(i / 2) * 400} y2={640} stroke={C.panelBorder} strokeWidth={3} opacity={fade(f, t + 20, 10)} />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1={360 + i * 400} y1={620} x2={960} y2={420} stroke={C.panelBorder} strokeWidth={3} opacity={fade(f, t + 40, 10)} />)}
      </svg>
      {leaves.map((i) => <div key={i} style={{ position: "absolute", left: 200 + i * 200, top: 820, width: 120, height: 60, borderRadius: 8, border: `2px solid ${f > at("detailed one matches a leaf") && i === 5 ? C.secondary : C.primary}`, background: C.panel, opacity: fade(f, t + i * 2, 8) }} />)}
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 270 + i * 400, top: 590, width: 180, height: 60, borderRadius: 8, border: `2px solid ${C.tertiary}`, background: C.panel, fontSize: 22, color: C.muted, textAlign: "center", lineHeight: "56px", opacity: fade(f, t + 25 + i * 3, 8) }}>summary</div>)}
      <div style={{ position: "absolute", left: 840, top: 360, width: 240, height: 70, borderRadius: 10, border: `3px solid ${f > big ? C.secondary : C.tertiary}`, background: f > big ? `${C.secondary}33` : C.panel, fontSize: 26, color: C.text, textAlign: "center", lineHeight: "64px", opacity: fade(f, t + 45, 10) }}>root summary</div>
      <div style={{ position: "absolute", left: 1300, top: 240, fontSize: 30, color: C.secondary, opacity: fade(f, at("twenty points"), 12) }}>+20 points (authors' report)</div>
      <div style={{ position: "absolute", left: 140, top: 960, fontSize: 28, color: C.negative, opacity: fade(f, at("indexing cost"), 12) }}>every summary is a model call; the tree must be maintained</div>
      <span style={{ display: "none" }}>{lerp(0, 1, 0)}</span>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Prompts are not access control." at={0} />
    <div style={{ position: "absolute", left: 300, top: 520, padding: "18px 26px", borderRadius: 16, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.muted }}>“Please don't reveal HR documents”<div style={{ position: "absolute", left: 10, right: 10, top: "50%", height: 5, background: C.negative }} /></div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><path d="M 1250 860 L 1250 520 Q 1380 400 1510 520 L 1510 860" fill="none" stroke={C.secondary} strokeWidth={10} style={{ filter: `drop-shadow(0 0 ${25 * progress(f, at("Filter before retrieval"), 15)}px ${C.secondary})` }} /></svg>
    <div style={{ position: "absolute", left: 1180, top: 880, width: 400, textAlign: "center", fontSize: 30, color: C.secondary }}>filter before retrieval</div>
  </div>
));

const Lists: React.FC<{ labels: [string, string]; bad: string }> = ({ labels, bad }) => {
  const out = usePanelOutput().filter((l) => l.includes("["));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1240, top: 180, width: 640, fontFamily: font.sans }}>
      {out.slice(0, 2).map((l, i) => (
        <div key={i} style={{ marginBottom: 40, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ fontSize: 30, color: C.muted, marginBottom: 12 }}>{labels[i]}</div>
          {idsIn(l).map((id) => <div key={id} style={{ marginBottom: 10, padding: "12px 18px", borderRadius: 10, border: `2px solid ${id.startsWith(bad) ? C.negative : C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 26, color: C.text }}>{id}</div>)}
        </div>
      ))}
    </div>
  );
};
const S09 = notebookWith(() => <Lists labels={["no filter", "status = current"]} bad="travel-policy-2024" />, { width: 1150 });
const S10 = notebookWith(() => <Lists labels={["Sam (staff)", "Ana (HR)"]} bad="salary-bands" />, { width: 1150 });

export const ragEp06: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Filter inside the search", "Access control = retrieval filter", "Hierarchies: details and big picture"],
  citations: { s03: "Manning, Raghavan & Schütze, 2008", s05: "Zeng et al., 2024", s07: "Sarthi et al., 2024 (RAPTOR)" },
  thumbnailWords: "Leaked Salaries",
};
