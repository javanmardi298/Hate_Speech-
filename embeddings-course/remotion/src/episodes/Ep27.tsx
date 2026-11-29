// Episode 27 · LLMs as Embedding Models
// s11 shows an excerpt of the panel's real printed output (data/handson.json, output_full), with "…" where
// the long model summary is cut, so the last-token pooling line the narration points to stays readable.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, progress, resolve, statement } from "../templates";
import { useCues, useEpisode } from "../lib/episode";
import { Grid, Notebook } from "../motifs";
import { font, size } from "../style";

const tri = (n: number, full = false) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (full || j <= i ? 1 : 0)));
const T = ["t1", "t2", "t3", "t4", "t5"];

const S01 = custom((f, at) => {
  const turn = progress(f, at("producing a single vector"), 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 300, width: 420, height: 300, borderRadius: 24, border: `4px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 6, color: C.text, opacity: fade(f, 0, 15) }}>LLM</div>
      <div style={{ position: "absolute", left: 700, top: 400, fontSize: 44, color: C.text, opacity: fade(f, 10, 15) * (1 - turn), whiteSpace: "nowrap" }}>Once upon a time, there was…</div>
      <div style={{ position: "absolute", left: 760, top: 420, width: 60, height: 60, borderRadius: 30, background: C.primary, boxShadow: `0 0 40px ${C.primary}`, opacity: turn, scale: lerp(0.2, 1, turn) }} />
      {[["8B", 0.9], ["7B", 0.8], ["4B", 0.7], ["0.6B", 0.55]].map(([s, w], i) => <div key={s as string} style={{ position: "absolute", left: 1150, top: 240 + i * 110, width: 560 * (w as number), height: 70, borderRadius: 10, background: `${C.muted}44`, display: "flex", alignItems: "center", paddingLeft: 16, fontSize: size.minText, color: C.text, opacity: fade(f, at("top of today's embedding leaderboards") + i * 6, 12) }}>{s} parameters</div>)}
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Grid rows={T} cols={T} values={tri(5)} at={0} cell={100} showValues={false} left={260} top={220} highlight={f >= at("last-token pooling") ? [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4]] : [[0, 0]]} />
    <div style={{ position: "absolute", left: 1100, top: 300, fontSize: size.label, color: C.negative, opacity: fade(f, at("average all the token vectors"), 15) }}>average all tokens: early ones see little</div>
    <div style={{ position: "absolute", left: 1100, top: 420, fontSize: size.label, color: C.primary, opacity: fade(f, at("last-token pooling"), 15) }}>last token: has seen everything</div>
  </div>
));

const S04 = custom((f, at) => {
  const cards = ["task description", "query", "positive passage", "hard negative"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 250, width: 360, height: 220, borderRadius: 20, border: `4px solid ${C.muted}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text, opacity: fade(f, at("proprietary LLMs"), 15) }}>proprietary LLM</div>
      {cards.map((c, i) => <div key={c} style={{ position: "absolute", left: 620 + i * 20, top: 220 + i * 70, padding: "12px 22px", borderRadius: 12, border: `2px solid ${[C.text, C.secondary, C.primary, C.negative][i]}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: fade(f, at("synthetic training examples") + i * 8, 12) }}>{c}</div>)}
      <div style={{ position: "absolute", left: 1300, top: 280, width: 440, height: 220, borderRadius: 20, border: `4px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label + 2, color: C.text, opacity: fade(f, at("seven-billion-parameter decoder"), 15) }}>Mistral-7B</div>
      <div style={{ position: "absolute", left: 1300, top: 520, width: 440, textAlign: "center", fontSize: size.minText, color: C.muted, opacity: fade(f, at("Use last-token pooling"), 15) }}>last token · contrastive · instructions</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("ninety-three languages"), 15) }}>hundreds of thousands of tasks · 93 languages · under 1,000 steps</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const fill = f >= at("Switch on bidirectional attention");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Grid rows={T} cols={T} values={tri(5, fill)} at={-60} cell={90} showValues={false} left={200} top={200} />
      {["1 · bidirectional attention", "2 · masked next-token training", "3 · unsupervised contrastive (SimCSE)"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1000, top: 250 + i * 110, fontSize: size.label, color: C.text, opacity: fade(f, at(["Switch on bidirectional", "masked next-token objective", "unsupervised contrastive learning"][i]), 15) }}>{t}</div>)}
      <div style={{ position: "absolute", left: 1000, top: 640, fontSize: size.label, color: C.secondary, opacity: fade(f, at("NV-Embed"), 15) }}>NV-Embed: no mask + attention pooling</div>
      <div style={{ position: "absolute", left: 1000, top: 720, fontSize: size.minText, color: C.muted, opacity: fade(f, at("first place on the MTEB"), 15) }}>MTEB #1 in 2024</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontSize: 50, color: C.text, opacity: fade(f, 0, 15) }}>
      <span style={{ color: C.muted }}>the cat sat on the mat</span> · <span style={{ color: C.primary, opacity: fade(f, at("Repeat the input twice"), 12) }}>the cat sat on the mat</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("pool only the second copy"), 15) }}>pool only the second copy: it has seen the whole text</div>
    <div style={{ position: "absolute", left: 360, right: 360, top: 560, padding: "24px 30px", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, at("simply prompt the model"), 15) }}>This sentence means, in one word: “</div>
  </div>
));

const S07 = compare(
  { title: "Embed mode", items: [{ text: "bidirectional attention", at: "switching modes" }, { text: "pooling → a vector", at: "produce embeddings" }], color: C.primary },
  { title: "Generate mode", items: [{ text: "causal attention", at: "switching modes" }, { text: "→ text", at: "generate text" }], color: C.secondary },
  { notes: [{ text: "GritLM: one model, both jobs (good for RAG)", at: "retrieval-augmented systems", color: "primary" }] },
);

const S08 = labels([
  { text: "Gemini Embedding · 2025", at: "Gemini Embedding" }, { text: "Qwen3 Embedding · 0.6–8B · Apache-2.0", at: "The Qwen3 Embedding series", color: C.secondary },
  { text: "EmbeddingGemma · 308M · 2025", at: "EmbeddingGemma", color: C.tertiary }, { text: "Llama-Embed-Nemotron-8B · 2025", at: "Llama-Embed-Nemotron-8B" },
  { text: "jina-embeddings-v5 · 2026", at: { after: "Llama-Embed-Nemotron-8B", by: 60 }, color: C.secondary },
], { layout: "column", top: 170 });

const S09 = labels([{ text: "↑ bigger backbones", at: "as the backbone" }, { text: "↑ synthetic data from LLMs", at: "generator of training data", color: C.secondary }, { text: "↓ distillation into small models", at: "distilled into smaller", color: C.tertiary }], { layout: "column", big: true, top: 260 });

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["small", 160, 1], ["8B", 360, 30]].map(([l, s, cost], i) => (
      <div key={l as string} style={{ position: "absolute", left: 420 + i * 640, top: 520 - (s as number) / 2, width: s as number, height: s as number, borderRadius: 20, border: `4px solid ${i ? C.secondary : C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size.label, color: C.text, opacity: fade(f, i * 10, 15) }}>{l}</div>
    ))}
    <div style={{ position: "absolute", left: 280, top: 760, width: 440, textAlign: "center", fontSize: size.minText, color: C.primary, opacity: fade(f, at("dozens of times more"), 15) }}>cost ×1</div>
    <div style={{ position: "absolute", left: 1060, top: 760, width: 440, textAlign: "center", fontSize: size.minText, color: C.negative, opacity: fade(f, at("dozens of times more"), 15) }}>cost × dozens</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.heading - 8, fontWeight: 600, color: C.secondary, opacity: fade(f, at("picking the biggest model"), 15) }}>Bigger isn't free.</div>
  </div>
));

const S11: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const f = useCurrentFrame();
  const scene = ep.script.scenes.find((s) => s.id === "s11")!;
  const full = ep.handson?.panels.find((p) => p.scene === "s11")?.output_full ?? "";
  const lines = full.split("\n");
  const top = lines.filter((l) => /^(values|indices)=/.test(l));
  const lt = /'pooling_mode_lasttoken': True/.test(full);
  const excerpt = ["SentenceTransformer(", lt ? "  (1): Pooling({… 'pooling_mode_lasttoken': True …})" : "  (1): Pooling(…)", "  (2): Normalize()", ")", ...top];
  const predict = c.silences.find((s) => s.kind === "predict")!;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Notebook lines={scene.code!.lines} output={full ? excerpt : []} typeFrom={c.firstSpeech} typeTo={resolve(c, "look for the pooling layer") + 20}
        predict predictFrom={predict.from} predictTo={predict.to} outputAt={resolve(c, "look for the pooling layer") + 30} width={1250} left={40} top={90} title="Episode 27 · panel 1 (output excerpt)" />
      <div style={{ position: "absolute", left: 1340, top: 760, fontFamily: font.sans, fontSize: 30, color: C.secondary, opacity: fade(f, resolve(c, "last-token pooling switched on"), 15) }}>last-token pooling ✓</div>
    </div>
  );
};

export const ep27: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s05",
  recapLabels: ["Fix causal attention", "LLMs also make the data", "Big backbones, small students"],
  citations: { s03: "Tao et al., 2025 (survey)", s04: "Wang et al., 2024 (E5-Mistral)", s05: ["BehnamGhader et al., 2024 (LLM2Vec)", "Lee et al., 2024 (NV-Embed)"], s06: ["Springer et al., 2024", "Jiang et al., 2023"], s07: "Muennighoff et al., 2024 (GritLM)", s08: ["Lee et al., 2025", "Zhang et al., 2025", "Schechter Vera et al., 2025", "Babakhin et al., 2025", "Akram et al., 2026"], s10: "Tao et al., 2025" },
  thumbnailWords: "LLMs That Embed",
};
