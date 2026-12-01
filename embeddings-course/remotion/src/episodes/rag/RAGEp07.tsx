// RAG 7 · Hybrid Retrieval: BM25, Dense Vectors and Fusion
// s01 glossary wording follows the Lumen corpus; s07 recall curve is schematic; notebook visuals read real output.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, Tex } from "../../templates";
import { Dial } from "../../motifs";
import { EvidenceCard } from "../../motifs/rag";
import { font } from "../../style";
import { idsIn, usePanelFull, usePanelOutput, useReveal, MiniPipeline, OnScreenText } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["ticket 1182", 120], ["Where do I charge the robot at night?", 1000]].map(([q, x], i) => (
      <div key={i} style={{ position: "absolute", left: x as number, top: 180, width: 800, padding: "18px 24px", borderRadius: 40, border: `3px solid ${C.panelBorder}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, i ? at("Ask") : 0, 10) }}>🔍 {q}</div>
    ))}
    <EvidenceCard id="ticket-1182" title="Support ticket 1182" meta="keywords ✓" left={120} top={330} width={640} at={at("finds it instantly")} tone="good" />
    <div style={{ position: "absolute", left: 1000, top: 330, fontSize: 32, color: C.negative, opacity: fade(f, at("keyword search stumbles"), 10) }}>keywords: nothing useful ✗</div>
    <EvidenceCard id="glossary" title="Glossary" meta="unlit" text="Dock: the charging station in which a Rover parks overnight." highlight="Dock" left={1000} top={420} width={780} at={at("the handbook says")} hiAt={at("the handbook says")} tone="dim" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("Why not use both"), 12) }}>exact matches + meaning</div>
  </div>
));

const S03 = custom((f, at) => {
  const parts: [string, string, string, string][] = [["\\mathrm{IDF}(w)", "how rare is the word?", "Rarity", C.primary], ["\\frac{tf\\,(k_1+1)}{tf + k_1(\\ldots)}", "how often in this document? (diminishing returns)", "Frequency", C.secondary], ["\\big(1-b+b\\,\\tfrac{|d|}{\\overline{|d|}}\\big)", "how long is the document?", "And length", C.tertiary]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <MiniPipeline active="Retrieve" at={6} />
      <div style={{ position: "absolute", left: 120, top: 330, display: "flex", gap: 30, alignItems: "center", fontSize: 56, color: C.text }}>
        <div style={{ opacity: fade(f, 10, 10) }}><Tex tex="\mathrm{BM25}(q,d)=\sum_{w\in q}" /></div>
        {parts.map(([t, , cue, c]) => <div key={cue} style={{ color: c, opacity: fade(f, at(cue), 12) }}><Tex tex={t} /></div>)}
      </div>
      {parts.map(([, l, cue, c], i) => (
        <div key={cue} style={{ position: "absolute", left: 160 + i * 560, top: 620, width: 500, opacity: fade(f, at(cue), 12) }}>
          <div style={{ height: 8, borderRadius: 4, background: C.panelBorder }}><div style={{ height: 8, width: `${40 + 30 * Math.sin(f / 30 + i)}%`, borderRadius: 4, background: c }} /></div>
          <div style={{ marginTop: 18, fontSize: 30, color: C.text }}>{l}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 840, fontSize: 30, color: C.muted, opacity: fade(f, at("needs no training"), 12) }}>no training · any language · millions of docs on a laptop</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const cols: [string, string, [string, boolean][]][] = [["BM25", "BM25", [["exact codes", true], ["rare names", true], ["new terms", true], ["synonyms", false]]], ["dense", "Dense retrieval", [["paraphrases", true], ["synonyms", true], ["codes and numbers", false], ["unseen jargon", false]]]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {cols.map(([n, cue, items], i) => (
        <div key={n} style={{ position: "absolute", left: 260 + i * 760, top: 180, width: 640, opacity: fade(f, at(cue), 12) }}>
          <div style={{ fontSize: 46, fontWeight: 700, color: i ? C.tertiary : C.secondary, marginBottom: 30 }}>{n}</div>
          {items.map(([t, ok], k) => <div key={t} style={{ fontSize: 36, color: C.text, marginBottom: 22, opacity: fade(f, at(cue) + 10 + k * 8, 10) }}><span style={{ color: ok ? C.primary : C.negative, marginRight: 16 }}>{ok ? "✓" : "✗"}</span>{t}</div>)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at("BEIR benchmark"), 12) }}>BEIR: BM25 a strong baseline outside the training domain</div>
    </div>
  );
});

const L1 = ["battery", "x2 manual", "x3 manual", "glossary"], L2 = ["glossary", "x2 manual", "battery", "x3 manual"];
const S05 = custom((f, at) => {
  const chip = at("one over sixty");
  const fuse = at("add up the earnings");
  const score = (d: string) => [L1, L2].reduce((s, l) => s + (l.includes(d) ? 1 / (60 + l.indexOf(d) + 1) : 0), 0);
  const fused = [...new Set([...L1, ...L2])].sort((a, b) => score(b) - score(a));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["BM25", L1, 160], ["dense", L2, 1360]].map(([n, l, x]) => (
        <div key={n as string} style={{ position: "absolute", left: x as number, top: 180, width: 400 }}>
          <div style={{ fontSize: 36, color: C.text, marginBottom: 20 }}>{n as string}</div>
          {(l as string[]).map((d, r) => <div key={d} style={{ marginBottom: 16, padding: "14px 18px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, fontSize: 28, color: C.text }}>{r + 1}. {d}<span style={{ float: "right", fontFamily: font.mono, fontSize: 24, color: C.secondary, opacity: fade(f, chip + r * 4, 8) }}>1/{61 + r}</span></div>)}
        </div>
      ))}
      <div style={{ position: "absolute", left: 710, top: 180, width: 500, opacity: fade(f, fuse, 12) }}>
        <div style={{ fontSize: 36, color: C.primary, marginBottom: 20 }}>fused</div>
        {fused.map((d, i) => <div key={d} style={{ marginBottom: 16, padding: "14px 18px", borderRadius: 10, border: `2px solid ${C.primary}`, background: C.panel, fontSize: 28, color: C.text, transform: `translateY(${(1 - progress(f, fuse + i * 5, 12)) * 40}px)` }}>{d}<span style={{ float: "right", fontFamily: font.mono, fontSize: 24, color: C.muted }}>{score(d).toFixed(4)}</span></div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at("ignores: the raw scores"), 12) }}>ranks only · no score calibration (illustrative lists)</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const alpha = 0.5 + 0.4 * Math.sin((f - at("mix them with a weight")) / 25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontSize: 48, color: C.text, opacity: fade(f, at("normalize"), 12) }}><Tex tex="s = \alpha\cdot \hat s_{\mathrm{dense}} + (1-\alpha)\cdot \hat s_{\mathrm{BM25}}" /></div>
      <div style={{ position: "absolute", left: 460, top: 460, width: 1000, opacity: fade(f, at("mix them with a weight"), 12) }}>
        <div style={{ height: 10, borderRadius: 5, background: C.panelBorder }} />
        <div style={{ position: "absolute", left: alpha * 980, top: -16, width: 42, height: 42, borderRadius: 21, background: C.secondary }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30, fontSize: 30, color: C.muted }}><span>all keywords</span><span>α = {alpha.toFixed(2)}</span><span>all dense</span></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, at("open question"), 12) }}>which fusion is best: measure it</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, at("SPLADE"), 12) }}>SPLADE: learned sparse — words + model-added terms</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const d = at("how many candidates");
  const p = progress(f, at("stops improving"), 50);
  const v = lerp(10, 100, p);
  const rec = 0.95 - 0.6 * Math.exp(-v / 22);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["first stage: top 50", 700], ["reranker: top 5", 460], ["context: 3", 260]].map(([l, w], i) => (
        <div key={l as string} style={{ position: "absolute", left: 500 - (w as number) / 2, top: 220 + i * 170, width: w as number, padding: "28px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, fontSize: 32, color: C.text, opacity: fade(f, d + i * 8, 10) }}>{l}</div>
      ))}
      <div style={{ position: "absolute", left: 1100, top: 200 }}><Dial value={v} min={0} max={100} digits={0} label="candidates" at={at("stops improving")} /></div>
      <div style={{ position: "absolute", left: 1600, top: 800 - 500 * rec, width: 90, height: 500 * rec, borderRadius: "8px 8px 0 0", background: C.primary, opacity: fade(f, at("stops improving"), 10) }} />
      <div style={{ position: "absolute", left: 1560, top: 820, width: 170, textAlign: "center", fontSize: 28, color: C.muted, opacity: fade(f, at("stops improving"), 10) }}>recall</div>
      <div style={{ position: "absolute", left: 160, top: 860, fontSize: 30, color: C.muted, opacity: fade(f, at("log the rank"), 12) }}>log the rank of the correct passage for every test question</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <OnScreenText text="Embeddings don't replace keyword search." at={0} />
    <div style={{ position: "absolute", left: lerp(200, 1500, progress(f, at("part number"), 50)), top: 560, width: 200, padding: "20px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 36, color: C.text }}>E-217</div>
    <div style={{ position: "absolute", left: 800, top: 480, width: 10, height: 240, background: C.tertiary, opacity: 0.6 }} />
    <div style={{ position: "absolute", left: 740, top: 740, fontSize: 28, color: C.tertiary }}>dense</div>
    <div style={{ position: "absolute", left: 1500, top: 470, width: 14, height: 260, background: C.primary, boxShadow: `0 0 ${20 * progress(f, at("part number") + 45, 8)}px ${C.primary}` }} />
    <div style={{ position: "absolute", left: 1460, top: 740, fontSize: 28, color: C.primary }}>BM25 ✓</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 34, color: C.secondary, opacity: fade(f, at("safe default"), 12) }}>hybrid retrieval: the safe default</div>
  </div>
));

const Disagree: React.FC = () => {
  const text = usePanelOutput().join(" ").replace(/\s+/g, " ");
  const out = text.split(/(?=ticket 1182 \||Where do I)/).filter((l) => l.includes("|"));
  const f = useCurrentFrame();
  const a = useReveal();
  return (
    <div style={{ position: "absolute", left: 1400, top: 150, width: 480, fontFamily: font.sans }}>
      {out.slice(0, 2).map((l, i) => {
        const [q, b, d] = l.split("|");
        return (
          <div key={i} style={{ marginBottom: 34, opacity: fade(f, a + i * 20, 12) }}>
            <div style={{ fontSize: 26, color: C.secondary, marginBottom: 10 }}>{q.trim()}</div>
            <div style={{ display: "flex", gap: 14 }}>
              {[["BM25", b], ["dense", d]].map(([n, s]) => (
                <div key={n} style={{ flex: 1, padding: "12px 14px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel }}>
                  <div style={{ fontSize: 22, color: C.muted, marginBottom: 6 }}>{n}</div>
                  {idsIn(s ?? "").map((id) => <div key={id} style={{ fontFamily: font.mono, fontSize: 21, color: id === "glossary" || id === "ticket-1182" ? C.primary : C.text }}>{id}</div>)}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
const S09 = notebookWith(Disagree, { width: 1130 });

const Fused: React.FC = () => {
  const full = usePanelFull("s10");
  const f = useCurrentFrame();
  const a = useReveal();
  const ids = idsIn(full).slice(0, 3);
  return (
    <div style={{ position: "absolute", left: 1400, top: 220, width: 480, fontFamily: font.sans }}>
      <div style={{ fontSize: 28, color: C.muted, marginBottom: 20 }}>hybrid · fused top 3</div>
      {ids.map((id, i) => <div key={id} style={{ position: "relative", height: 130 }}><EvidenceCard id={id} title={`${i + 1}. ${id}`} meta="RRF" left={0} top={0} width={470} at={a + i * 10} tone={id === "glossary" ? "good" : "normal"} /></div>)}
    </div>
  );
};
const S10 = notebookWith(Fused, { width: 1150 });

export const ragEp07: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["BM25: rarity, frequency, length", "Dense: meaning; BM25: codes", "Fuse by rank; size by recall"],
  citations: { s03: "Robertson & Zaragoza, 2009", s04: "Thakur et al., 2021 (BEIR)", s05: "Cormack et al., 2009", s06: ["Bruch et al., 2023", "Formal et al., 2021"] },
  thumbnailWords: "Keywords + Vectors",
};
