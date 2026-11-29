// Episode 12 · Evaluating Word Embeddings (and Visualization Traps)
// s07/s08 plot the real projections of 500 GloVe-100 words from the Episode 12 notebook (data/projections.json).
// s03's table and s05's error bars are illustrative (labeled), not dataset values.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeDefinition } from "./Episode";
import { C, compare, custom, fade, labels, lerp, network, progress, resolve, statement } from "../templates";
import { useCues, useEpisode, visual } from "../lib/episode";
import { font, size } from "../style";

type P = { label: string; x: number; y: number };
const Scatter: React.FC<{ pts: P[]; x: number; y: number; w: number; h: number; title: string; at: number; hl?: string[] }> = ({ pts, x, y, w, h, title, at, hl = ["king", "france", "music"] }) => {
  const f = useCurrentFrame();
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const o = fade(f, at, 20);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h + 60, opacity: o }}>
      <div style={{ fontFamily: font.sans, fontSize: size.label, color: C.text, fontWeight: 600, textAlign: "center", marginBottom: 10 }}>{title}</div>
      <svg width={w} height={h} style={{ border: `2px solid ${C.panelBorder}`, borderRadius: 14 }}>
        {pts.map((p, i) => {
          const px = 10 + ((p.x - x0) / (x1 - x0)) * (w - 20), py = 10 + (1 - (p.y - y0) / (y1 - y0)) * (h - 20);
          const hot = hl.includes(p.label);
          return <circle key={i} cx={px} cy={py} r={hot ? 7 : 2.6} fill={hot ? C.secondary : C.primary} opacity={hot ? 1 : 0.55 * progress(f, at + (i % 40), 15)} />;
        })}
      </svg>
    </div>
  );
};

const S01 = labels([
  { text: "car – automobile · similar", at: 0 },
  { text: "coffee – cup · related, not similar", at: "They're closely related", color: C.secondary },
], { layout: "column", big: true, top: 300 });

const PAIRS: [string, number, number][] = [["car – automobile", 9.1, 0.78], ["coffee – cup", 6.6, 0.55], ["king – queen", 8.6, 0.75], ["noon – string", 0.5, 0.08]];
const S03 = custom((f, at) => {
  const cosAt = at("compute the cosine"), rho = at("Spearman's rho");
  return (
    <div style={{ position: "absolute", left: 360, top: 180, fontFamily: font.sans }}>
      <div style={{ display: "flex", fontSize: size.label, color: C.muted, marginBottom: 16 }}><div style={{ width: 520 }}>pair</div><div style={{ width: 260 }}>people (0–10)</div><div style={{ width: 260, opacity: fade(f, cosAt, 12) }}>model cosine</div></div>
      {PAIRS.map(([p, h, c], i) => (
        <div key={p} style={{ display: "flex", fontSize: size.label + 4, height: 90, alignItems: "center", opacity: fade(f, 10 + i * 8, 12) }}>
          <div style={{ width: 520, color: i === 1 && f >= at("WordSim-353 was an early") ? C.secondary : C.text }}>{p}</div>
          <div style={{ width: 260, fontFamily: font.mono, color: C.text }}>{h.toFixed(1)}</div>
          <div style={{ width: 260, fontFamily: font.mono, color: C.primary, opacity: fade(f, cosAt + i * 6, 12) }}>{c.toFixed(2)}</div>
        </div>
      ))}
      <div style={{ marginTop: 30, fontSize: size.label + 6, color: C.primary, fontWeight: 600, opacity: fade(f, rho, 15) }}>Spearman ρ: do the two rankings agree?</div>
      <div style={{ marginTop: 10, fontSize: size.minText, color: C.muted }}>(illustrative numbers)</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const X = (s: number) => 420 + s * 1000, Y = (r: number) => 820 - r * 560;
  const pts: [string, number, number, string, string][] = [["car – automobile", 0.92, 0.9, "Felix Hill", C.primary], ["coffee – cup", 0.15, 0.85, "coffee", C.secondary], ["hot – cold", 0.1, 0.65, "opposites", C.negative]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={size.width} height={size.height} style={{ position: "absolute", opacity: fade(f, 0, 15) }}>
        <line x1={X(0)} x2={X(1.05)} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeWidth={3} /><line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(1.05)} stroke={C.muted} strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: X(0.75), top: Y(0) + 16, fontSize: size.label, color: C.muted }}>similarity →</div>
      <div style={{ position: "absolute", left: X(0) - 60, top: Y(1.05) - 50, fontSize: size.label, color: C.muted }}>relatedness ↑</div>
      {pts.map(([t, s, r, cue, c]) => (
        <React.Fragment key={t}>
          <div style={{ position: "absolute", left: X(s) - 12, top: Y(r) - 12, width: 24, height: 24, borderRadius: 12, background: c, opacity: fade(f, at(cue), 12) }} />
          <div style={{ position: "absolute", left: X(s) + 24, top: Y(r) - 28, fontSize: size.label, color: C.text, opacity: fade(f, at(cue), 12) }}>{t}{t === "hot – cold" ? "  (antonyms)" : ""}</div>
        </React.Fragment>
      ))}
    </div>
  );
});

const S05 = custom((f, at) => {
  const models = [0.62, 0.65, 0.63, 0.66];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {models.map((m, i) => {
        const x = 520 + i * 260, y = 760 - m * 700 * progress(f, i * 8, 20);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: y, width: 110, height: 760 - y, background: C.primary, opacity: 0.85, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", left: x + 53, top: y - 70, width: 4, height: 140, background: C.text, opacity: fade(f, at("often just noise"), 12) }} />
            <div style={{ position: "absolute", left: x - 20, width: 150, top: 780, textAlign: "center", fontSize: size.minText, color: C.text }}>model {String.fromCharCode(65 + i)}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 220, top: 220, padding: "12px 20px", borderRadius: 12, border: `3px solid ${C.secondary}`, fontSize: size.label, color: C.text, opacity: fade(f, 0, 15) }}>353 pairs</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label, color: C.secondary, opacity: fade(f, at("Tobias Schnabel"), 15) }}>intrinsic scores and real tasks often disagree (illustrative)</div>
    </div>
  );
});

const S06 = network([
  { label: "embeddings", nodes: 4, at: 0 },
  { label: "sentiment · names · parsing", nodes: 3, at: "sentiment classifier", color: C.secondary, names: [] },
  { label: "task scores", nodes: 3, at: "measure the result", color: C.tertiary },
], { notes: [{ text: "Best for sentiment ≠ best for names", at: "may not be the best", color: "primary" }, { text: "Benchmark suites: module 8", at: "large benchmark suites", color: "muted" }] });

const S07: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const v = visual<Record<string, P[]>>(ep, "projections");
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Scatter pts={v.PCA} x={110} y={160} w={540} h={500} title="PCA" at={resolve(c, "PCA, t-SNE")} />
      <Scatter pts={v["t-SNE 50"]} x={690} y={160} w={540} h={500} title="t-SNE" at={resolve(c, "t-SNE and UMAP") - 30} />
      <Scatter pts={v.UMAP} x={1270} y={160} w={540} h={500} title="UMAP" at={resolve(c, "t-SNE and UMAP") - 15} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontFamily: font.sans, fontSize: size.heading - 8, fontWeight: 600, color: C.text, opacity: fade(useCurrentFrame(), resolve(c, "PCA, t-SNE") + 30, 15) }}>Same data. Three pictures.</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: font.sans, fontSize: size.minText, color: C.muted }}>500 GloVe-100 words; highlighted: king, france, music</div>
    </div>
  );
};

const S08: React.FC = () => {
  const ep = useEpisode();
  const c = useCues();
  const f = useCurrentFrame();
  const v = visual<Record<string, P[]>>(ep, "projections");
  const sw = progress(f, resolve(c, "called perplexity"), 40);
  const pts = v["t-SNE 5"].map((p, i) => ({ ...p, x: lerp(p.x, v["t-SNE 50"][i].x * 3, sw), y: lerp(p.y, v["t-SNE 50"][i].y * 3, sw) }));
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Scatter pts={pts} x={460} y={140} w={1000} h={600} title={sw < 0.5 ? "t-SNE, perplexity 5" : "t-SNE, perplexity 50"} at={0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", gap: 60, fontFamily: font.sans, fontSize: size.label + 2 }}>
        <span style={{ color: C.negative, opacity: fade(f, resolve(c, "size of a cluster"), 12) }}>cluster size? ✗</span>
        <span style={{ color: C.negative, opacity: fade(f, resolve(c, "distance between clusters"), 12) }}>gap? ✗</span>
        <span style={{ color: C.primary, opacity: fade(f, resolve(c, "form hypotheses"), 12) }}>then check real cosines</span>
      </div>
    </div>
  );
};

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 820, top: 300, width: 22, height: 22, borderRadius: 11, background: C.primary, opacity: fade(f, 0, 12) }} />
    <div style={{ position: "absolute", left: 846, top: 306, width: 22, height: 22, borderRadius: 11, background: C.secondary, opacity: fade(f, 4, 12) }} />
    <div style={{ position: "absolute", left: 900, top: 230, padding: "10px 20px", borderRadius: 12, background: C.panel, border: `2px solid ${C.panelBorder}`, fontFamily: font.mono, fontSize: 44, color: C.negative, opacity: fade(f, at("Always check the real cosine") - 30, 12) }}>cos 0.12</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontSize: size.heading - 6, fontWeight: 600, color: C.text, opacity: fade(f, 15, 15) }}>Close in 2D ≠ close in 300D.</div>
  </div>
));

export const ep12: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09 },
  keyScene: "s07",
  recapLabels: ["Similarity tests: quick, noisy", "Extrinsic tests: real usefulness", "2D plots are hypotheses"],
  citations: { s03: "Finkelstein et al., 2002", s04: ["Hill et al., 2015", "Bruni et al., 2014"], s05: ["Schnabel et al., 2015", "Faruqui et al., 2016"], s06: "Schnabel et al., 2015", s07: ["van der Maaten & Hinton, 2008", "McInnes et al., 2018"], s08: "Wattenberg et al., 2016 (Distill)" },
  thumbnailWords: "Plots Can Lie",
};
