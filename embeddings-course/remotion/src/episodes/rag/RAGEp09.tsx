// RAG 9 · Reranking: Cross-Encoders and LLM Rerankers
// s01/s06 lists and spans are illustrative; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { OnScreenText } from "../../motifs";
import { ContextWindow, Trace } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelOutput, useReveal } from "./util";

const S01 = custom((f, at) => {
  const sweep = at("reads the ten candidates");
  const moved = progress(f, at("moves position seven"), 20);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const ans = i === 6;
        const slot = ans ? lerp(6, 0, moved) : i < 6 ? i + moved : i;
        return <div key={i} style={{ position: "absolute", left: 160, top: 120 + slot * 82, width: 600, height: 66, borderRadius: 10, border: `3px solid ${ans ? C.secondary : C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text, display: "flex", alignItems: "center", paddingLeft: 18, boxShadow: ans ? `0 0 ${10 + 8 * Math.sin(f / 6)}px ${C.secondary}` : "none", opacity: fade(f, i * 2, 8) }}>{i + 1}. passage{ans ? " — the answer" : ""}</div>;
      })}
      <div style={{ position: "absolute", left: 150, top: lerp(100, 940, progress(f, sweep, 30)), width: 620, height: 6, background: C.primary, opacity: fade(f, sweep, 5) * (1 - fade(f, sweep + 30, 5)) }} />
      <ContextWindow left={1100} top={160} height={420} width={520} title="context: 3 slots" at={at("only has room")} cards={[0, 1, 2].map((k) => ({ label: moved > 0.9 && k === 0 ? "7. the answer" : `${k + (moved > 0.9 && k > 0 ? 0 : 1)}. passage`, at: at("only has room") + k * 6, tone: moved > 0.9 && k === 0 ? "good" : "normal" }))} />
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["first stage: fast, recall", "first stage must be fast", "⏱ milliseconds for millions", 900, C.primary], ["reranker: slow, precision", "second stage only sees", "⏱ a model call per candidate", 600, C.secondary], ["context window", "where the context window", "", 340, C.tertiary]].map(([l, cue, t, w, c], i) => (
      <div key={l as string} style={{ position: "absolute", left: 960 - (w as number) / 2, top: 200 + i * 220, width: w as number, opacity: fade(f, at(cue as string), 12) }}>
        <div style={{ padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${c}`, background: C.panel, fontSize: 34, color: C.text }}>{l}</div>
        {t && <div style={{ marginTop: 10, textAlign: "center", fontSize: 26, color: C.muted }}>{t}</div>}
      </div>
    ))}
  </div>
));

const S04 = custom((f, at) => {
  const bi = at("A bi-encoder"), cross = at("A cross-encoder reads");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 140, top: 140, fontSize: 38, fontWeight: 700, color: C.text, opacity: fade(f, bi, 10) }}>bi-encoder</div>
      {["query", "passage"].map((t, i) => (
        <React.Fragment key={t}>
          <div style={{ position: "absolute", left: 160 + i * 300, top: 520, width: 220, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.panelBorder}`, fontSize: 28, color: C.text, opacity: fade(f, bi, 10) }}>{t}</div>
          <div style={{ position: "absolute", left: 180 + i * 300, top: 260, width: 180, height: 240, borderRadius: 14, border: `3px solid ${C.primary}`, background: `${C.primary}18`, opacity: fade(f, bi + 8, 10) }} />
          <div style={{ position: "absolute", left: 250 + i * 300, top: 200, width: 40, height: 40, borderRadius: 20, background: C.primary, opacity: fade(f, bi + 16, 10) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 360, top: 160, fontSize: 32, color: C.secondary, opacity: fade(f, at("never look at each other"), 10) }}>· dot product</div>
      <div style={{ position: "absolute", left: 1040, top: 140, fontSize: 38, fontWeight: 700, color: C.text, opacity: fade(f, cross, 10) }}>cross-encoder</div>
      <div style={{ position: "absolute", left: 1060, top: 520, width: 680, padding: "16px 0", textAlign: "center", borderRadius: 12, border: `2px solid ${C.panelBorder}`, fontSize: 28, color: C.text, opacity: fade(f, cross, 10) }}>query + passage</div>
      <div style={{ position: "absolute", left: 1100, top: 260, width: 600, height: 240, borderRadius: 14, border: `3px solid ${C.secondary}`, background: `${C.secondary}14`, opacity: fade(f, cross + 8, 10) }} />
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("attend to every passage word"), 10) }}>
        {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={1140 + (i % 4) * 40} y1={480} x2={1460 + ((i * 3) % 6) * 40} y2={290} stroke={C.secondary} strokeWidth={2} opacity={0.6} />)}
      </svg>
      <div style={{ position: "absolute", left: 1300, top: 190, fontSize: 32, color: C.secondary, opacity: fade(f, cross + 16, 10) }}>one score</div>
      <div style={{ position: "absolute", left: 140, top: 680, fontSize: 30, color: C.muted, opacity: fade(f, at("one full model pass"), 12) }}>one model pass per pair: fine for 50, impossible for millions</div>
      <div style={{ position: "absolute", left: 140, top: 760, fontSize: 30, color: C.muted, opacity: fade(f, at("MS MARCO"), 12) }}>BERT reranking BM25 → large gains on MS MARCO</div>
      <div style={{ position: "absolute", left: 140, top: 840, fontSize: 30, color: C.muted, opacity: fade(f, at("monoT5"), 12) }}>monoT5: p(“true”) as the score</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const lw = at("Or listwise");
  const win = at("sliding window");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["Pointwise", "Pairwise", "listwise"].map((s, i) => <div key={s} style={{ position: "absolute", left: 160 + i * 320, top: 140, padding: "12px 24px", borderRadius: 30, border: `2px solid ${i === 2 ? C.secondary : C.panelBorder}`, fontSize: 30, color: C.text, opacity: fade(f, at(s), 10) }}>{s.toLowerCase()}</div>)}
      {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 160, top: 260 + i * 76, width: 520, height: 60, borderRadius: 10, border: `2px solid ${f > win && i >= 4 - Math.floor(progress(f, win, 40) * 4) && i < 8 - Math.floor(progress(f, win, 40) * 4) ? C.secondary : C.panelBorder}`, background: C.panel, fontSize: 26, color: C.text, display: "flex", alignItems: "center", paddingLeft: 16, opacity: fade(f, lw + i * 2, 8) }}>[{i + 1}] passage</div>)}
      <div style={{ position: "absolute", left: 820, top: 420, width: 260, padding: "30px 0", textAlign: "center", borderRadius: 16, border: `3px solid ${C.tertiary}`, fontSize: 34, color: C.text, opacity: fade(f, lw + 10, 10) }}>LLM</div>
      <div style={{ position: "absolute", left: 1180, top: 440, fontFamily: font.mono, fontSize: 40, color: C.secondary, opacity: fade(f, lw + 20, 10) }}>[3] &gt; [1] &gt; [7] &gt; [2]</div>
      <div style={{ position: "absolute", left: 820, top: 640, fontSize: 30, color: C.negative, opacity: fade(f, at("Two cautions"), 12) }}>order-sensitive · latency and cost</div>
      <div style={{ position: "absolute", left: 820, top: 700, fontSize: 30, color: C.muted, opacity: fade(f, at("shuffled"), 12) }}>remedy: rerank twice, shuffled, combine</div>
      <div style={{ position: "absolute", left: 820, top: 780, fontSize: 32, color: C.primary, opacity: fade(f, at("efficient default"), 12) }}>default: a cross-encoder · LLM: hardest queries</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const g = progress(f, at("a relevance score per passage"), 60);
  const rr = lerp(120, 600, g);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Trace at={0} top={180} total={1800} spans={[{ name: "embed query", start: 0, end: 30 }, { name: "hybrid search", start: 30, end: 90 }, { name: `rerank ${Math.round(lerp(10, 200, g))}`, start: 90, end: 90 + rr, depth: 1, label: "grows with candidates" }, { name: "LLM answer", start: 90 + rr, end: 90 + rr + 900, depth: 2 }]} />
      <div style={{ position: "absolute", left: 160, top: 640, fontFamily: font.sans, fontSize: 32, color: C.secondary, opacity: fade(f, at("Set a threshold"), 12) }}>threshold: drop clearly irrelevant passages</div>
      <div style={{ position: "absolute", left: 160, top: 710, fontFamily: font.sans, fontSize: 30, color: C.muted, opacity: fade(f, at("not probabilities"), 12) }}>calibrate on your test set · scores are not probabilities</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="A reranker can't rescue what wasn't retrieved." at={0} />
    <div style={{ position: "absolute", left: 300, top: 440, width: 1000, height: 120, borderRadius: 16, border: `3px solid ${C.primary}`, background: `${C.primary}11` }} />
    <div style={{ position: "absolute", left: 320, top: 400, fontSize: 28, color: C.primary }}>first stage: top 20</div>
    <div style={{ position: "absolute", left: 300, top: 470, width: lerp(0, 1000, progress(f, 20, 40)), height: 60, background: `${C.secondary}55`, borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 1450, top: 460, width: 260, padding: "20px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.negative}`, fontSize: 30, color: C.text }}>the answer · #34</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 32, color: C.secondary, opacity: fade(f, at("rerank up to where recall stops"), 12) }}>rerank up to where recall stops climbing</div>
  </div>
));

const Reorder: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const first = idsIn(out.find((l) => l.startsWith("first")) ?? "");
  const rr = idsIn(out.find((l) => l.startsWith("rerank")) ?? "");
  return (
    <div style={{ position: "absolute", left: 1230, top: 180, width: 660, fontFamily: font.sans }}>
      {[["first stage", first], ["reranked", rr]].map(([n, ids], i) => (
        <div key={n as string} style={{ marginBottom: 36, opacity: fade(f, a + i * 20, 12) }}>
          <div style={{ fontSize: 28, color: C.muted, marginBottom: 10 }}>{n as string}</div>
          {(ids as string[]).map((id, k) => <div key={id} style={{ marginBottom: 8, padding: "10px 16px", borderRadius: 10, border: `2px solid ${id === "battery-safety" ? C.primary : C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 24, color: C.text }}>{k + 1}. {id}</div>)}
        </div>
      ))}
    </div>
  );
};
const S08 = notebookWith(Reorder, { width: 1130 });

const Cost: React.FC = () => {
  const out = usePanelOutput();
  const f = useCurrentFrame();
  const a = useReveal();
  const t = out.find((l) => l.startsWith("cross-encoder")) ?? "";
  const order = out.filter((l) => !l.startsWith("cross-encoder")).join(" ").slice(0, 120);
  return (
    <div style={{ position: "absolute", left: 1240, top: 220, width: 640, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted }}>⏱ cross-encoder</div>
      <div style={{ marginTop: 10, padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.primary}`, background: C.panel, fontFamily: font.mono, fontSize: 26, color: C.text, opacity: fade(f, 20, 10) }}>{t}</div>
      <div style={{ marginTop: 40, fontSize: 28, color: C.muted }}>LLM listwise order</div>
      <div style={{ marginTop: 10, padding: "16px 20px", borderRadius: 12, border: `2px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, a, 12) }}>{order}</div>
    </div>
  );
};
const S09 = notebookWith(Cost, { width: 1150 });

export const ragEp09: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s04",
  recapLabels: ["Fast recall, then precise reranking", "Cross-encoders read pairs together", "LLM rerankers: for hard cases"],
  citations: { s04: ["Nogueira & Cho, 2019", "Nogueira et al., 2020"], s05: ["Sun et al., 2023 (RankGPT)", "Pradeep et al., 2023"], s06: "Lin, Nogueira & Yates, 2021" },
  thumbnailWords: "Rerank It",
};
