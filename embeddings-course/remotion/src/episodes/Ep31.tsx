// Episode 31 · The Limits of Embeddings and What the Surveys Say
// s13's side bars parse the panel's real output (data/handson.json). s04/s05 values are the paper's
// (dimension → documents) and schematic bar heights (labeled).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, custom, fade, labels, lerp, notebookWith, progress, statement } from "../templates";
import { useCues, useEpisode } from "../lib/episode";
import { MeaningMap } from "../motifs";
import { font, size } from "../style";

const PEOPLE = ["Mina likes apples and kites.", "Omid likes jazz and tea.", "Sara likes apples and chess.", "Leo likes kites and tea.", "Ana likes chess and jazz.", "Ravi likes tea and apples?".replace("?", "")];
const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontSize: 54, color: C.secondary, opacity: fade(f, at("Who likes apples"), 15) }}>“Who likes apples?”</div>
    {PEOPLE.map((p, i) => {
      const right = /apples/.test(p), wrong = [1, 3, 4].includes(i);
      const e = f >= at("get it wrong"), k = f >= at("Not because they're badly trained");
      return <div key={p} style={{ position: "absolute", left: 220 + (i % 3) * 520, top: 300 + Math.floor(i / 3) * 170, width: 460, padding: "20px 22px", borderRadius: 14, border: `3px solid ${e && wrong && !k ? C.negative : k && right ? C.primary : C.panelBorder}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: fade(f, i * 4, 12) }}>{p}</div>;
    })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.text, opacity: fade(f, at("because of geometry"), 15) }}>the limit is geometric</div>
  </div>
));

const S03 = custom((f, at) => {
  const rows = 8, cols = 10;
  const dims = progress(f, at("limited by the number of dimensions"), 40);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 180, display: "grid", gridTemplateColumns: `repeat(${cols}, 70px)`, gap: 8 }}>
        {Array.from({ length: rows * cols }).map((_, i) => {
          const r = Math.floor(i / cols), c = i % cols, on = (c === r || c === (r * 3 + 1) % cols);
          const flicker = dims > 0.5 && r > 4 && on && Math.floor(f / 8 + i) % 3 === 0;
          return <div key={i} style={{ height: 50, borderRadius: 6, background: on ? (flicker ? C.negative : C.primary) : C.panel, opacity: progress(f, at("its own particular set") + r * 3, 10) }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 1220, top: 300, fontSize: size.label, color: C.text, opacity: fade(f, at("Using results from learning theory"), 15) }}>dimensions</div>
      <div style={{ position: "absolute", left: 1220, top: 360, width: 400, height: 24, borderRadius: 12, background: C.panelBorder }}><div style={{ width: "45%", height: "100%", borderRadius: 12, background: C.secondary }} /></div>
      <div style={{ position: "absolute", left: 1220, top: 440, width: 560, fontSize: size.minText, color: C.negative, opacity: fade(f, at("can only express so many"), 15) }}>only so many top-k combinations</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const pts: [number, number, string][] = [[512, 0.5, "512 → ~0.5 M docs"], [1024, 4, "1,024 → ~4 M"], [4096, 250, "4,096 → ~250 M"]];
  const X = (d: number) => 300 + (Math.log2(d) - 8) * 280, Y = (m: number) => 780 - Math.log10(m * 10) * 170;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute" }}>
        <line x1={260} x2={1600} y1={780} y2={780} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.map(([d, m]) => `${X(d)},${Y(m)}`).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} strokeDasharray={2000} strokeDashoffset={2000 * (1 - progress(f, at("there's a breaking point"), 40))} />
        {pts.map(([d, m], i) => <circle key={i} cx={X(d)} cy={Y(m)} r={12} fill={C.secondary} opacity={fade(f, at("there's a breaking point") + 20 + i * 10, 12)} />)}
      </svg>
      {pts.map(([d, m, l], i) => <div key={l} style={{ position: "absolute", left: X(d) + 26, top: Y(m) - 4, fontSize: size.minText, color: C.text, opacity: fade(f, at("there's a breaking point") + 20 + i * 10, 12) }}>{l}</div>)}
      <div style={{ position: "absolute", left: 1100, top: 800, fontSize: size.minText, color: C.muted }}>dimension (log scale)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("The web is far bigger"), 15) }}>the web is far bigger</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const b: [string, number, string][] = [["embedder A", 0.15, C.negative], ["embedder B", 0.18, C.negative], ["multi-vector", 0.5, C.tertiary], ["BM25", 0.95, C.primary]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center", fontFamily: font.mono, fontSize: 44, color: C.text, opacity: fade(f, at("called LIMIT"), 15) }}>50,000 documents · 1,000 queries · 2 answers each</div>
      {b.map(([l, h, c], i) => {
        const a = at(i < 2 ? "struggled to reach" : i === 2 ? "A multi-vector model" : "BM25 came close");
        return (
          <React.Fragment key={l}>
            <div style={{ position: "absolute", left: 420 + i * 300, top: 780 - 460 * h * progress(f, a, 25), width: 180, height: 460 * h * progress(f, a, 25), background: c, borderRadius: "10px 10px 0 0" }} />
            <div style={{ position: "absolute", left: 370 + i * 300, width: 280, textAlign: "center", top: 800, fontSize: size.minText, color: C.text }}>{l}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 420, top: 250, fontSize: 30, color: C.muted }}>recall@100 (schematic heights)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("one vector has a finite capacity"), 15) }}>one vector, finite capacity</div>
    </div>
  );
});

const S06 = labels([{ text: "not", at: 0, color: C.negative }, { text: "why?", at: 8, color: C.secondary }, { text: "#A-7731", at: 16, color: C.tertiary }], { big: true, top: 380 });

const S07 = custom((f, at) => (
  <MeaningMap at={0} highlight={f >= at("did no better than random") ? ["…causes drowsiness.", "…does not cause drowsiness."] : []} points={[
    { label: "…causes drowsiness.", x: -0.02, y: 0.05, color: C.negative }, { label: "…does not cause drowsiness.", x: 0.03, y: -0.04, color: C.primary },
    { label: "weather report", x: 0.9, y: 0.8, color: C.muted }, { label: "pasta recipe", x: -0.85, y: -0.75, color: C.muted },
  ]} />
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 140, top: 240, width: 520, padding: "22px 26px", borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: fade(f, 0, 15) }}>“Why does my loop skip the last item?”</div>
    <div style={{ position: "absolute", left: 1260, top: 240, width: 520, padding: "22px 26px", borderRadius: 16, border: `3px solid ${C.primary}`, background: C.panel, fontSize: size.minText, color: C.text, opacity: fade(f, 10, 15) }}>docs: range(stop) excludes stop</div>
    <svg width={size.width} height={size.height} style={{ position: "absolute" }}>{[0, 1, 2].map((i) => <circle key={i} cx={lerp(760, 1160, (i + 1) / 4)} cy={290} r={12} fill={C.tertiary} opacity={fade(f, at("takes real reasoning") + i * 10, 10)} />)}</svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", fontFamily: font.mono, fontSize: 52, color: C.negative, opacity: fade(f, at("about fifty-nine"), 15) }}>nDCG@10: ~59 → ~18 on BRIGHT</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("LLM-written reasoning"), 15) }}>LLM reasoning in the query: up to +12</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("Exact matches"), 15) }}>exact matches: codes, IDs, names → keep keyword search</div>
  </div>
));

const S09 = custom((f, at) => {
  const words = "Dr. Laila Ahmadi prescribed the new medication on Monday".split(" ");
  const shown = Math.round(words.length * progress(f, at("repeatedly guesses some text"), 60));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 300, width: 34, height: 34, borderRadius: 17, background: C.primary, boxShadow: `0 0 30px ${C.primary}` }} />
      <div style={{ position: "absolute", left: 300, top: 290, fontSize: 50, color: C.text }}>
        {words.map((w, i) => <span key={i} style={{ opacity: i < shown ? 1 : 0.08, color: i === 1 || i === 2 ? C.secondary : C.text }}>{w} </span>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontSize: size.label + 2, color: C.negative, opacity: fade(f, at("ninety-two percent"), 15) }}>vec2text: 92% of short texts recovered exactly</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: size.label, color: C.primary, opacity: fade(f, at("protect embeddings as carefully"), 15) }}>protect embeddings like the text itself</div>
    </div>
  );
});

const S10 = labels([
  { text: "2024 · top MTEB methods", at: "Hongliu Cao" }, { text: "2024 · embeddings meet LLMs", at: "Zhijie Nie", color: C.secondary }, { text: "2025 · LLMs as embedders", at: { after: "Zhijie Nie", by: 60 }, color: C.tertiary },
  { text: "2025 · role of pretrained LMs", at: { after: "Zhijie Nie", by: 90 } }, { text: "2026 · reasoning-intensive retrieval", at: { after: "Zhijie Nie", by: 120 }, color: C.secondary },
], { layout: "column", top: 170 });

const S11 = labels([
  { text: "reasoning & instructions", at: "Retrievers that reason" }, { text: "beyond one vector", at: "go beyond one vector", color: C.secondary }, { text: "efficiency", at: "Smaller, cheaper models", color: C.tertiary },
  { text: "every language & modality", at: "Wider coverage" }, { text: "trust", at: "Trust: bias", color: C.secondary }, { text: "honest evaluation", at: "And evaluation", color: C.tertiary },
], { layout: "grid", cols: 3, top: 280 });

const S12 = custom((f, at) => {
  const route = f >= at("Route them to keyword search");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 330, padding: "24px 34px", borderRadius: 16, border: `3px solid ${C.muted}`, fontSize: size.label, color: C.text, scale: 1 - 0.05 * (Math.floor(f / 12) % 2) * (route ? 0 : 1) }}>bigger model</div>
      <div style={{ position: "absolute", left: 360, top: 480, width: 50, height: 50, borderRadius: 25, background: route ? C.primary : C.negative, boxShadow: `0 0 26px ${route ? C.primary : C.negative}` }} />
      {["BM25", "multi-vector", "reranker"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1150, top: 240 + i * 140, padding: "16px 28px", borderRadius: 14, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, fontSize: size.label, color: C.text, opacity: fade(f, at("Route them to keyword search") + i * 8, 12) }}>{t}</div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("Some failures are structural"), 15) }}>some failures are structural: route them</div>
    </div>
  );
});

const nums = (s: string) => (s.match(/-?\d+\.\d+/g) ?? []).map(Number);
const S13 = notebookWith(() => {
  const ep = useEpisode();
  const f = useCurrentFrame();
  const c = useCues();
  const out = ep.handson?.panels[0]?.output ?? [];
  const bi = nums(out.find((l) => l.startsWith("bi-encoder")) ?? ""), ce = nums(out.find((l) => l.startsWith("cross-encoder")) ?? "");
  const predict = c.silences.find((s) => s.kind === "predict");
  const a = (predict?.to ?? 0) + 10;
  const group = (name: string, v: number[], x: number) => {
    const mx = Math.max(...v.map(Math.abs), 1e-6);
    return (
      <div style={{ position: "absolute", left: x, top: 850, width: 280 }}>
        <div style={{ height: 140, display: "flex", alignItems: "flex-end", gap: 16 }}>{v.map((s, i) => <div key={i} style={{ width: 80, height: 130 * (Math.abs(s) / mx) * progress(f, a + i * 6, 20), background: i ? C.primary : C.negative, borderRadius: "8px 8px 0 0" }} />)}</div>
        <div style={{ marginTop: 12, fontSize: 30, color: C.text }}>{name}</div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, a, 15) }}>
      {bi.length === 2 && group("bi-encoder", bi, 1000)}
      {ce.length === 2 && group("cross-encoder", ce, 1320)}
      <div style={{ position: "absolute", left: 1640, top: 900, width: 260, fontSize: 28, color: C.muted }}>red: “causes” · teal: “does not cause”</div>
    </div>
  );
}, { width: 1840 });

export const ep31: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13 },
  keyScene: "s04",
  recapLabels: ["One vector has a capacity limit", "Negation, reasoning, exact matches", "Embeddings can leak text"],
  citations: { s01: "Weller et al., 2026 (LIMIT)", s03: "Weller et al., 2026", s04: "Weller et al., 2026", s05: "Weller et al., 2026", s07: ["Weller et al., 2024 (NevIR)", "van den Elsen et al., 2025"], s08: ["Su et al., 2025 (BRIGHT)", "Shao et al., 2025", "Weller et al., 2025"], s09: ["Morris et al., 2023 (vec2text)", "May et al., 2019"], s10: ["Cao, 2024", "Nie et al., 2024", "Tao et al., 2025", "Zhang et al., 2025", "Wei et al., 2026"] },
  thumbnailWords: "Where Embeddings Fail",
};
