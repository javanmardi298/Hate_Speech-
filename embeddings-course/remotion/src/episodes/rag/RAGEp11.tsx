// RAG 11 · Building the Context: Lost in the Middle, Noise and Compression
// s03/s05 curves are schematic shapes of the cited results; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { ContextWindow } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal, MiniPipeline } from "./util";

const S01 = custom((f, at) => {
  const move = at("Move that same passage");
  const moved = f > move + 15;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <ContextWindow left={260} top={80} height={920} width={460} title="20 passages" at={0} cards={Array.from({ length: 20 }, (_, i) => ({ label: (moved ? i === 0 : i === 9) ? "the answer" : `passage`, at: i, tone: (moved ? i === 0 : i === 9) ? "good" : "dim" }))} />
      <div style={{ position: "absolute", left: 1000, top: 360, padding: "20px 28px", borderRadius: 18, border: `3px solid ${moved ? C.primary : C.negative}`, background: C.panel, fontSize: 40, color: C.text, opacity: fade(f, at("gets it wrong"), 10) }}>answer {moved ? <span style={{ color: C.primary }}>✓</span> : <span style={{ color: C.negative }}>✗</span>}</div>
      <div style={{ position: "absolute", left: 1000, top: 560, fontSize: 40, color: C.secondary, opacity: fade(f, at("Only the position changed"), 12) }}>only the position changed</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const c = at("U-shaped curve");
  const pts = Array.from({ length: 21 }, (_, i) => { const x = i / 20; return [300 + x * 1000, 300 + 400 * (1 - Math.pow(2 * x - 1, 2)) * 0.9 + (x > 0.95 ? -40 : 0)]; });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <MiniPipeline active="Assemble" at={6} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={300} y1={780} x2={1320} y2={780} stroke={C.muted} strokeWidth={3} /><line x1={300} y1={780} x2={300} y2={260} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, c, 40)} />
      </svg>
      <div style={{ position: "absolute", left: 300, top: 800, fontSize: 28, color: C.muted }}>first</div>
      <div style={{ position: "absolute", left: 720, top: 800, fontSize: 28, color: C.muted }}>position of the answer</div>
      <div style={{ position: "absolute", left: 1260, top: 800, fontSize: 28, color: C.muted }}>last</div>
      <div style={{ position: "absolute", left: 200, top: 240, fontSize: 28, color: C.muted, transform: "rotate(-90deg)", transformOrigin: "0 0" }}>accuracy</div>
      <div style={{ position: "absolute", left: 1400, top: 360, width: 440, fontSize: 30, color: C.negative, opacity: fade(f, at("worse than the same model"), 12) }}>middle can be worse than no documents</div>
      <div style={{ position: "absolute", left: 1400, top: 520, width: 440, fontSize: 30, color: C.muted, opacity: fade(f, at("flatten the curve"), 12) }}>newer models flatten it; attention bias partly calibratable</div>
      <div style={{ position: "absolute", left: 1400, top: 680, width: 440, fontSize: 32, color: C.secondary, opacity: fade(f, at("not read evenly"), 12) }}>long contexts aren't read evenly (schematic)</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 180, width: 760, padding: "24px 28px", borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 30, color: C.text, lineHeight: 1.45 }}>
      Mia has 3 boxes of 4 robots. <span style={{ background: `rgba(246,173,85,${0.4 * progress(f, at("single irrelevant sentence"), 10)})`, borderRadius: 4 }}>Her neighbour owns a red bicycle.</span> How many robots?
    </div>
    <div style={{ position: "absolute", left: 140, top: 420, fontSize: 34, color: C.negative, opacity: fade(f, at("accuracy dropped"), 10) }}>answer ✓ → ✗</div>
    <ContextWindow left={1100} top={170} height={600} width={520} title="X3 question" at={at("near misses")} cards={[{ label: "rover-x3-manual", at: at("near misses"), tone: "good" }, { label: "rover-x2-manual", at: at("near misses") + 6, tone: "bad" }, { label: "travel-policy-2024", at: at("near misses") + 12, tone: "bad" }, { label: "glossary", at: at("near misses") + 18 }]} />
    <div style={{ position: "absolute", left: 140, top: 640, fontSize: 32, color: C.secondary, opacity: fade(f, at("leans on them"), 12) }}>near misses look relevant — the model leans on them</div>
  </div>
));

const S05 = custom((f, at) => {
  const c = at("first rises");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={200} y1={780} x2={1100} y2={780} stroke={C.muted} strokeWidth={3} /><line x1={200} y1={780} x2={200} y2={260} stroke={C.muted} strokeWidth={3} />
        <path d="M 200 700 Q 520 260 1100 560" fill="none" stroke={C.primary} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, c, 40)} />
      </svg>
      <div style={{ position: "absolute", left: 500, top: 800, fontSize: 28, color: C.muted }}>passages in context</div>
      <div style={{ position: "absolute", left: 220, top: 230, fontSize: 28, color: C.muted }}>answer quality (schematic)</div>
      <div style={{ position: "absolute", left: 800, top: 600, fontSize: 28, color: C.negative, opacity: fade(f, at("hard negatives"), 12) }}>hard negatives</div>
      <div style={{ position: "absolute", left: 1250, top: 340, width: 520, padding: "30px 26px", borderRadius: 16, border: `3px dashed ${C.tertiary}`, fontSize: 34, color: C.text, opacity: fade(f, at("muddies the water"), 12) }}>random documents helped? <span style={{ fontSize: 60, color: C.tertiary }}>?</span></div>
      <div style={{ position: "absolute", left: 1250, top: 620, width: 560, fontSize: 32, color: C.secondary, opacity: fade(f, at("What's not debated"), 12) }}>remove related-but-wrong passages</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const steps: [string, string][] = [["rerank + threshold", "fewer, better passages"], ["deduplicate", "deduplicate"], ["token budget", "token budget"], ["best at both ends", "order deliberately"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {steps.map(([l, cue], i) => (
        <React.Fragment key={l}>
          <div style={{ position: "absolute", left: 120 + i * 300, top: 300, width: 260, padding: "28px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary, C.primary][i]}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at(cue), 12) }}>{l}</div>
          {i < 3 && <div style={{ position: "absolute", left: 385 + i * 300, top: 320, fontSize: 40, color: C.muted, opacity: fade(f, at(steps[i + 1][1]), 10) }}>→</div>}
        </React.Fragment>
      ))}
      <ContextWindow left={1340} top={160} height={620} width={420} title="context" at={at("order deliberately")} cards={[{ label: "best", at: at("strongest passage first"), tone: "good" }, { label: "weaker", at: at("weaker ones"), tone: "dim" }, { label: "weaker", at: at("weaker ones") + 5, tone: "dim" }, { label: "second best", at: at("second strongest last"), tone: "good" }]} />
      <div style={{ position: "absolute", left: 120, top: 560, width: 1100, fontSize: 30, color: C.muted, opacity: fade(f, at("keep each passage intact"), 12) }}>keep id, title and date · group by document, original order</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 160, width: 520, padding: 22, borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 26, color: C.muted, lineHeight: 1.5, opacity: fade(f, at("Extractive compression"), 12) }}>
      {["Batteries are covered for 12 months.", "The company was founded in 2019.", "Never charge below 0 °C.", "Store at 5–25 °C."].map((s, i) => <div key={i} style={{ color: i !== 1 ? C.text : C.muted, background: i !== 1 && f > at("Extractive compression") + 20 ? `${C.primary}33` : "transparent", textDecoration: i === 1 && f > at("Extractive compression") + 30 ? "line-through" : "none" }}>{s}</div>)}
    </div>
    <div style={{ position: "absolute", left: 140, top: 110, fontSize: 30, color: C.primary, opacity: fade(f, at("Extractive compression"), 12) }}>extractive</div>
    <div style={{ position: "absolute", left: 760, top: 110, fontSize: 30, color: C.secondary, opacity: fade(f, at("Abstractive compression"), 12) }}>abstractive</div>
    <div style={{ position: "absolute", left: 760, top: 160, width: 520, padding: 22, borderRadius: 14, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: 28, color: C.text, opacity: fade(f, at("Abstractive compression") + 10, 12) }}>Charge above 0 °C; store at 5–25 °C.</div>
    <div style={{ position: "absolute", left: 1380, top: 160, width: 400, height: 140, borderRadius: 14, border: `3px dashed ${C.muted}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: C.muted, opacity: fade(f, at("output nothing at all"), 12) }}>nothing relevant → (empty)</div>
    <div style={{ position: "absolute", left: 140, top: 560, fontSize: 30, color: C.text, opacity: fade(f, at("LongLLMLingua"), 12) }}>LongLLMLingua: drop low-information tokens, question-aware</div>
    <div style={{ position: "absolute", left: 140, top: 640, fontSize: 30, color: C.negative, opacity: fade(f, at("test it on questions where details matter"), 12) }}>test on numbers, conditions, exceptions</div>
    <div style={{ position: "absolute", left: 140, top: 720, fontSize: 30, color: C.muted, opacity: fade(f, at("weaken citations"), 12) }}>summaries weaken citations</div>
  </div>
));

const S08 = custom((f, at) => {
  const p = progress(f, at("just in case"), 60);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <OnScreenText text="More context isn't always better." at={0} />
      {[["cost", lerp(0.2, 0.95, p), C.negative], ["accuracy", lerp(0.8, 0.45, Math.max(0, p - 0.3) / 0.7), C.primary]].map(([l, v, c], i) => (
        <div key={l as string} style={{ position: "absolute", left: 640 + i * 400, top: 380, width: 200 }}>
          <div style={{ height: 420, borderRadius: 14, border: `3px solid ${C.panelBorder}`, position: "relative" }}><div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 416 * (v as number), borderRadius: 12, background: c as string }} /></div>
          <div style={{ marginTop: 16, textAlign: "center", fontSize: 32, color: C.text }}>{l as string}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 32, color: C.secondary, opacity: fade(f, at("smallest one"), 12) }}>the smallest context that contains the answer</div>
    </div>
  );
});

const Positions: React.FC = () => {
  const out = usePanelOutput().filter((l) => l.includes("|"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1240, top: 200, width: 640, fontFamily: font.sans }}>
      {out.map((l, i) => {
        const [pos, ans] = l.split("|");
        return (
          <div key={i} style={{ marginBottom: 30, opacity: fade(f, a + i * 15, 12) }}>
            <div style={{ fontSize: 26, color: C.muted }}>answer document at slot {pos.trim()} {["(start)", "(middle)", "(end)"][i] ?? ""}</div>
            <div style={{ marginTop: 8, padding: "14px 18px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 26, color: C.text }}>{ans?.trim()}</div>
          </div>
        );
      })}
    </div>
  );
};
const S09 = notebookWith(Positions, { width: 1150 });

const Assembled: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const ranked = idsIn(out[0] ?? "");
  const order = idsIn(out.slice(1).join(" "));
  const used = (out.slice(1).join(" ").match(/,\s*(\d+)\)/) ?? [])[1];
  return (
    <div style={{ position: "absolute", left: 1240, top: 150, width: 640, fontFamily: font.sans }}>
      <div style={{ fontSize: 26, color: C.muted, marginBottom: 10 }}>assembled order{used ? ` · ${used} words` : ""}</div>
      {order.map((id, i) => {
        const r = ranked.indexOf(id) + 1;
        return <div key={id} style={{ marginBottom: 10, padding: "12px 16px", borderRadius: 10, border: `2px solid ${r <= 2 ? C.primary : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 24, color: C.text, opacity: fade(f, a + i * 8, 10) }}>{id}<span style={{ float: "right", color: C.muted }}>rank {r}</span></div>;
      })}
    </div>
  );
};
const S10 = notebookWith(Assembled, { width: 1150 });

export const ragEp11: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Middle of the context is read least", "Near-miss distractors hurt most", "Few, deduped, budgeted, ordered"],
  citations: { s03: ["Liu et al., 2024", "Hsieh et al., 2024"], s04: "Shi et al., 2023", s05: ["Jin et al., 2025", "Cuconasu et al., 2024"], s07: ["Xu et al., 2024 (RECOMP)", "Jiang et al., 2024 (LongLLMLingua)"] },
  thumbnailWords: "Lost in the Middle",
};
