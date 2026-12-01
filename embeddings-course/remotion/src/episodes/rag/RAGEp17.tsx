// RAG 17 · Agentic RAG: Tools, Loops and the Agent Harness
// Diagrams are illustrative; notebook visuals read real output (the agent's printed trace).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { DateStamp, Loop } from "../../motifs";
import { ContextWindow, Trace } from "../../motifs/rag";
import { font } from "../../style";
import { usePanelOutput, useReveal, OnScreenText } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 140, padding: "18px 26px", borderRadius: 18, border: `3px solid ${C.primary}`, background: `${C.primary}22`, fontSize: 34, color: C.text }}>Is the customer from ticket 1182 still under warranty?</div>
    {[["🎫 ticket shelf", "you need the ticket", 200, 420], ["🗄 customers database", "customer database", 760, 560], ["📄 warranty policy", "the warranty policy", 1320, 420], ["📅 today", "today's date", 1320, 720]].map(([l, cue, x, y]) => (
      <div key={l as string} style={{ position: "absolute", left: x as number, top: y as number, width: 400, padding: "26px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue as string), 10), boxShadow: `0 0 ${12 + 8 * Math.sin(f / 7)}px ${C.secondary}55` }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 160, top: 900, fontSize: 34, color: C.secondary, opacity: fade(f, at("Something has to plan"), 12) }}>plan → act → look → decide</div>
  </div>
));

const S03 = custom((f, at) => {
  const icons = ["🔍", "📖", "🗄", "🧮"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Loop labels={["think", "act", "observe"]} active={Math.floor(Math.max(0, f - at("alternates between")) / 30) % 3} cx={760} cy={540} r={250} />
      {icons.map((ic, i) => {
        const ang = f / 60 + (i * Math.PI) / 2;
        return <div key={i} style={{ position: "absolute", left: 760 + Math.cos(ang) * 400 - 40, top: 540 + Math.sin(ang) * 400 - 40, fontSize: 64, opacity: fade(f, at("which tool to call"), 12) }}>{ic}</div>;
      })}
      <div style={{ position: "absolute", left: 1300, top: 300, width: 560, fontSize: 32, color: C.text, opacity: fade(f, at("the model decides"), 12) }}>pipeline: code decides<br />agent: the model decides</div>
      <div style={{ position: "absolute", left: 1300, top: 520, width: 560, fontSize: 30, color: C.primary, opacity: fade(f, at("more grounded"), 12) }}>ReAct: reasoning + actions → more grounded</div>
      <div style={{ position: "absolute", left: 1300, top: 640, width: 560, fontSize: 30, color: C.muted, opacity: fade(f, at("call tools natively"), 12) }}>native tool calls match each tool's schema</div>
    </div>
  );
});

const PARTS: [string, string][] = [["loop", "The loop calls"], ["tools", "The tools each have"], ["MCP", "The tools each have"], ["memory", "Memory comes"], ["context", "Memory comes"], ["budgets", "Memory comes"], ["permissions", "Memory comes"], ["tracing", "Memory comes"]];
const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 860, top: 460, width: 200, height: 160, borderRadius: 18, background: `${C.tertiary}44`, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, color: C.text }}>model</div>
    {PARTS.map(([l, cue], i) => {
      const ang = (i / PARTS.length) * Math.PI * 2 - Math.PI / 2;
      return <div key={l} style={{ position: "absolute", left: 960 + Math.cos(ang) * 520 - 120, top: 540 + Math.sin(ang) * 340 - 34, width: 240, padding: "16px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at(cue) + (i % 5) * 6, 10) }}>{l}</div>;
    })}
    <div style={{ position: "absolute", left: 120, top: 980, fontSize: 28, color: C.negative, opacity: fade(f, at("ten thousand tokens"), 12) }}>a 10,000-token tool result floods the context</div>
  </div>
));

const S05 = custom((f, at) => {
  const apps = ["chat app", "IDE", "agent"], servers = ["handbook search", "ticket system", "database"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {apps.map((a, i) => <div key={a} style={{ position: "absolute", left: 160, top: 260 + i * 180, width: 340, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.tertiary}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("any MCP-capable application") + i * 6, 10) }}>{a}</div>)}
      <div style={{ position: "absolute", left: 840, top: 300, width: 240, height: 440, borderRadius: 20, border: `4px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, fontWeight: 700, color: C.secondary, opacity: fade(f, at("Model Context Protocol"), 10) }}>MCP</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("wrapped once"), 10) }}>
        {[0, 1, 2].map((i) => <React.Fragment key={i}><line x1={500} y1={300 + i * 180} x2={840} y2={520} stroke={C.panelBorder} strokeWidth={4} /><line x1={1080} y1={520} x2={1420} y2={300 + i * 180} stroke={C.panelBorder} strokeWidth={4} /></React.Fragment>)}
      </svg>
      {servers.map((s, i) => <div key={s} style={{ position: "absolute", left: 1420, top: 260 + i * 180, width: 360, padding: "26px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, fontSize: 30, color: C.text, opacity: fade(f, at("wrapped once") + i * 6, 10) }}>{s}</div>)}
      <div style={{ position: "absolute", right: 120, top: 120 }}><DateStamp at={6} /></div>
      <div style={{ position: "absolute", left: 160, top: 900, fontSize: 30, color: C.negative, opacity: fade(f, at("Treat third-party servers"), 12) }}>review third-party servers: descriptions and outputs reach the model</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const tactics: [string, string][] = [["compact results", "keep tool results compact"], ["just in time", "just in time"], ["compaction", "Compact the history"], ["notes", "structured notes"], ["sub-agents", "sub-agents"]];
  const fill = progress(f, at("finite resource"), 60);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <ContextWindow left={180} top={160} height={760} width={440} title="context" budget={100} used={92} usedAt={at("finite resource")} cards={Array.from({ length: 7 }, (_, i) => ({ label: `tool output ${i + 1}`, at: at("context engineering") + i * 6, tone: i > 4 && fill > 0.8 ? "dim" : "normal" }))} />
      {tactics.map(([l, cue], i) => <div key={l} style={{ position: "absolute", left: 900, top: 180 + i * 150, width: 860, padding: "22px 28px", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary, C.primary, C.secondary][i]}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at(cue), 10) }}>{l}</div>)}
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["steps", "6 max"], ["tokens", "budget"], ["seconds", "timer"]].map(([l, v], i) => <div key={l} style={{ position: "absolute", left: 160 + i * 300, top: 180, width: 260, padding: "18px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 30, color: C.text, opacity: fade(f, at("Budgets") + i * 6, 10) }}>{l}<div style={{ fontSize: 24, color: C.muted }}>{v}</div></div>)}
    <div style={{ position: "absolute", left: 1150, top: 180, width: 560, padding: "22px 26px", borderRadius: 14, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, at("human approval"), 10) }}>🔒 send email · needs human approval</div>
    <Trace at={at("tracing")} top={440} total={100} spans={[{ name: "think", start: 0, end: 10 }, { name: "search", start: 10, end: 30, depth: 1 }, { name: "read", start: 30, end: 45, depth: 1 }, { name: "answer", start: 45, end: 80, depth: 2 }]} unit="s" />
    <div style={{ position: "absolute", left: 160, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("untrusted data"), 12) }}>tool outputs are untrusted data</div>
  </div>
));

const S08 = custom((f, at) => {
  const s = 0.5 + 0.45 * Math.sin((f - at("use the simplest design")) / 30);
  const agent = s < 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, opacity: fade(f, at("workflows"), 12) }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: !agent ? C.primary : C.muted }}>workflow</div>
        <div style={{ display: "flex", gap: 16, marginTop: 20 }}>{["A", "B", "C", "D"].map((b) => <div key={b} style={{ width: 120, padding: "24px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${!agent ? C.primary : C.panelBorder}`, fontSize: 30, color: C.text }}>{b}</div>)}</div>
      </div>
      <div style={{ position: "absolute", left: 1060, top: 200, opacity: fade(f, at("and agents"), 12) }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: agent ? C.secondary : C.muted }}>agent</div>
      </div>
      <Loop labels={["think", "act", "observe"]} active={agent ? Math.floor(f / 20) % 3 : undefined} cx={1360} cy={460} r={150} fontSize={26} />
      <div style={{ position: "absolute", left: 460, top: 760, width: 1000, opacity: fade(f, at("use the simplest design"), 12) }}>
        <div style={{ height: 10, borderRadius: 5, background: C.panelBorder }} />
        <div style={{ position: "absolute", left: s * 980, top: -16, width: 42, height: 42, borderRadius: 21, background: C.secondary }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30, fontSize: 28, color: C.muted }}><span>unpredictable</span><span>task predictability</span><span>predictable</span></div>
      </div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Start read-only, bounded and traced." at={0} />
    {Array.from({ length: 20 }).map((_, i) => {
      const ang = (i / 20) * Math.PI * 2 + f / 20;
      return <div key={i} style={{ position: "absolute", left: 960 + Math.cos(ang) * 220 - 20, top: 620 + Math.sin(ang) * 160 - 20, width: 40, height: 40, borderRadius: 8, border: `2px solid ${C.muted}`, opacity: fade(f, at("many overlapping tools"), 10) }} />;
    })}
    <div style={{ position: "absolute", left: 760, top: 560, padding: "16px 26px", borderRadius: 10, background: C.negative, color: C.background, fontSize: 34, fontWeight: 700, transform: `rotate(-8deg) scale(${lerp(1.6, 1, progress(f, at("can't undo"), 8))})`, opacity: fade(f, at("can't undo"), 6) }}>budget exhausted</div>
  </div>
));

const Registry: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 1400, top: 220, width: 480, fontFamily: font.sans }}>
      {[["search", "top 3 doc ids"], ["read", "400 characters of a doc"], ["purchase_date", "ticket → date"]].map(([n, d], i) => (
        <div key={n} style={{ marginBottom: 24, padding: "18px 22px", borderRadius: 14, border: `3px solid ${C.primary}`, background: C.panel, opacity: fade(f, 20 + i * 25, 10) }}>
          <div style={{ fontFamily: font.mono, fontSize: 30, color: C.text }}>{n}</div>
          <div style={{ fontSize: 24, color: C.muted, marginTop: 6 }}>{d}</div>
        </div>
      ))}
    </div>
  );
};
const S10 = notebookWith(Registry, { width: 1150 });

const AgentTrace: React.FC = () => {
  const out = usePanelOutput().filter((l) => /^\d+\s/.test(l));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1400, top: 160, width: 480, fontFamily: font.sans }}>
      <div style={{ fontSize: 26, color: C.muted, marginBottom: 12 }}>trace · steps {out.length} / 6</div>
      {out.map((l, i) => {
        const fin = l.includes("FINAL");
        return <div key={i} style={{ marginBottom: 12, padding: "12px 16px", borderRadius: 10, border: `2px solid ${fin ? C.primary : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 21, color: fin ? C.primary : C.text, lineHeight: 1.35, opacity: fade(f, a + i * 10, 10) }}>{l}</div>;
      })}
    </div>
  );
};
const S11 = notebookWith(AgentTrace, { width: 1110 });

export const ragEp17: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s04",
  recapLabels: ["Think · act · observe", "Tools, MCP, memory, context, limits", "Read-only, bounded, traced"],
  citations: { s03: "Yao et al., 2023 (ReAct)", s05: "Model Context Protocol, 2024", s06: "Anthropic, 2025", s08: "Anthropic, 2024 (Building effective agents)" },
  thumbnailWords: "Agentic RAG",
};
