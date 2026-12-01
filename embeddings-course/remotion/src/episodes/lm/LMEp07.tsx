// LM 7 · The Modern Recipe: RoPE, RMSNorm, SwiGLU and GQA
// s01's configuration values are the real ones (handson panel 1): Qwen3-0.6B has 16 query and 8 key-value heads.
// s05's loss bars are schematic (Shazeer, 2020 reports GLU variants lower loss).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";

const Card: React.FC<{ title: string; rows: string[]; x: number; f: number; at: number; c: string; hl?: number[] }> = ({ title, rows, x, f, at, c, hl = [] }) => (
  <div style={{ position: "absolute", left: x, top: 200, width: 640, padding: "26px 34px", borderRadius: 18, border: `3px solid ${c}`, background: C.panel, opacity: fade(f, at, 12), fontFamily: font.sans }}>
    <div style={{ fontSize: 42, fontWeight: 700, color: c, marginBottom: 20 }}>{title}</div>
    {rows.map((r, i) => <div key={i} style={{ fontFamily: font.mono, fontSize: 34, color: hl.includes(i) ? C.secondary : C.text, marginBottom: 14 }}>{r}</div>)}
  </div>
);

const S01 = custom((f, at) => (
  <>
    <Card title="GPT-2 · 2019" rows={["LayerNorm (post)", "learned positions", "GELU MLP", "12 heads", "vocab 50,257"]} x={220} f={f} at={6} c={C.muted} />
    <Card title="Qwen3-0.6B · 2025" rows={["RMSNorm (pre)", "RoPE", "SwiGLU MLP", "16 query + 8 key-value", "vocab 151,936"]} x={1060} f={f} at={at("small open model")} c={C.primary} hl={[0, 1, 2, 3]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: font.sans, fontSize: 40, color: C.secondary, opacity: fade(f, at("almost every component"), 12) }}>same skeleton · refined parts</div>
  </>
));

const S03 = custom((f, at) => {
  const a = at("Layer normalization centers"), b = at("proposed RMSNorm"), p = at("Where you normalize");
  const slide = progress(f, p + 20, 30);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 170, fontSize: 40, color: C.muted, opacity: fade(f, a, 12) * (1 - 0.5 * fade(f, b, 12)) }}>LayerNorm: subtract mean, divide by spread, shift, scale</div>
      <div style={{ position: "absolute", left: 160, top: 250, fontSize: 44, color: C.primary, opacity: fade(f, b, 12) }}>RMSNorm: divide by root-mean-square, scale</div>
      <div style={{ position: "absolute", left: 160, top: 320, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, b + 20, 12) }}>x / √(mean(x²)) · g</div>
      <div style={{ position: "absolute", left: 1300, top: 400, width: 18, height: 520, borderRadius: 9, background: `${C.primary}88`, opacity: fade(f, p, 12) }} />
      <div style={{ position: "absolute", left: 900, top: 620, width: 300, height: 110, borderRadius: 14, border: `3px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: C.text, opacity: fade(f, p, 12) }}>attention</div>
      <div style={{ position: "absolute", left: 950, top: lerp(500, 770, slide), width: 200, height: 60, borderRadius: 10, background: `${C.tertiary}55`, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, color: C.text, opacity: fade(f, p, 12) }}>norm</div>
      <div style={{ position: "absolute", left: 1340, top: 640, fontSize: 32, color: C.primary, opacity: fade(f, p, 12) }}>residual highway untouched</div>
      <div style={{ position: "absolute", left: 860, top: 880, fontSize: 40, color: C.secondary, opacity: fade(f, p + 40, 12) }}>pre-norm: more stable training</div>
    </div>
  );
});

const Rot: React.FC<{ cx: number; f: number; at: number; pq: number; pk: number; label: string }> = ({ cx, f, at, pq, pk, label }) => {
  const t = progress(f, at, 30);
  const w = 0.35;
  const aq = -0.3 + pq * w * t, ak = 0.4 + pk * w * t;
  const P = (a: number, r: number) => [cx + r * Math.cos(a), 520 - r * Math.sin(a)];
  const [qx, qy] = P(aq, 200), [kx, ky] = P(ak, 170);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade(f, at - 10, 12) }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={cx} cy={520} r={220} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        <line x1={cx} y1={520} x2={qx} y2={qy} stroke={C.secondary} strokeWidth={8} strokeLinecap="round" />
        <line x1={cx} y1={520} x2={kx} y2={ky} stroke={C.primary} strokeWidth={8} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: cx - 200, width: 400, textAlign: "center", top: 790, fontFamily: font.sans, fontSize: 36, color: C.text }}>{label}</div>
    </div>
  );
};
const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Rot cx={560} f={f} at={at("rotate each pair")} pq={5} pk={3} label="query @ 5 · key @ 3" />
    <Rot cx={1360} f={f} at={at("partly cancel")} pq={12} pk={10} label="query @ 12 · key @ 10" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 870, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("depends only on their distance"), 12) }}>distance 2 → same score</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: 38, color: C.muted, opacity: fade(f, at("learned vector for each absolute"), 12) }}>GPT-2: learned absolute positions · RoPE: rotations</div>
  </div>
));

const S05 = custom((f, at) => {
  const g = at("two parallel projections");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 170, fontSize: 38, color: C.muted, opacity: fade(f, 0, 12) }}>GELU MLP: expand → nonlinearity → contract</div>
      {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: 300, top: 320 + k * 200, width: 380, height: 120, borderRadius: 14, border: `3px solid ${k ? C.secondary : C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: C.text, opacity: fade(f, g + k * 8, 12) }}>{k ? "projection → Swish (gate)" : "projection"}</div>)}
      <div style={{ position: "absolute", left: 760, top: 430, fontSize: 80, color: C.text, opacity: fade(f, at("multiplying the other"), 12) }}>⊗</div>
      <div style={{ position: "absolute", left: 880, top: 420, width: 260, height: 120, borderRadius: 14, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: C.text, opacity: fade(f, at("multiplying the other") + 10, 12) }}>contract</div>
      {[["GELU", 0.8], ["SwiGLU", 0.66]].map(([l, v], i) => (
        <React.Fragment key={l as string}>
          <div style={{ position: "absolute", left: 1350 + i * 200, top: 820 - 500 * (v as number), width: 140, height: lerp(0, 500 * (v as number), progress(f, at("gave better results") + i * 8, 18)), borderRadius: "10px 10px 0 0", background: i ? C.secondary : C.muted }} />
          <div style={{ position: "absolute", left: 1330 + i * 200, top: 840, width: 180, textAlign: "center", fontSize: 32, color: C.text, opacity: fade(f, at("gave better results"), 12) }}>{l}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 1300, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("gave better results"), 12) }}>loss (schematic heights)</div>
    </div>
  );
});

const Heads: React.FC<{ x: number; f: number; at: number; title: string; kv: number; mem: number; c: string }> = ({ x, f, at, title, kv, mem, c }) => (
  <div style={{ position: "absolute", left: x, top: 200, width: 500, opacity: fade(f, at, 12), fontFamily: font.sans }}>
    <div style={{ fontSize: 40, fontWeight: 700, color: c, textAlign: "center", marginBottom: 20 }}>{title}</div>
    <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>{Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ width: 22, height: 90, borderRadius: 6, background: C.secondary }} />)}</div>
    <div style={{ marginTop: 14, display: "flex", gap: 6, justifyContent: "center" }}>{Array.from({ length: kv }).map((_, i) => <div key={i} style={{ width: (16 * 28) / kv - 6, height: 70, borderRadius: 6, background: C.primary }} />)}</div>
    <div style={{ marginTop: 10, textAlign: "center", fontSize: 30, color: C.muted }}>16 query · {kv} key-value</div>
    <div style={{ marginTop: 40, height: 30, width: 460 * mem, borderRadius: 8, background: C.tertiary }} />
    <div style={{ marginTop: 8, fontSize: 28, color: C.tertiary }}>KV cache memory</div>
  </div>
);
const S06 = custom((f, at) => (
  <>
    <Heads x={110} f={f} at={at("grows with every head")} title="Multi-head" kv={16} mem={1} c={C.text} />
    <Heads x={710} f={f} at={at("Multi-query attention")} title="Multi-query" kv={1} mem={1 / 16} c={C.text} />
    <Heads x={1310} f={f} at={at("Grouped-query attention")} title="Grouped-query" kv={8} mem={0.5} c={C.primary} />
  </>
));

const S07 = custom((f, at) => {
  const items = ["no bias terms", "bigger vocabularies (~150K)", "separate input/output embeddings (large models)", "longer context"];
  const cues = ["dropping bias", "larger vocabularies", "technical reports", "longer training contexts"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {items.map((t, i) => <div key={t} style={{ position: "absolute", left: 360, top: 220 + i * 110, fontSize: 42, color: C.text, opacity: fade(f, at(cues[i]), 12) }}><span style={{ color: C.primary }}>✓</span> {t}</div>)}
      <div style={{ position: "absolute", left: 360, top: 720, fontSize: 38, color: C.secondary, opacity: fade(f, at("what didn't change"), 12) }}>unchanged: residual stream · causal attention · MLP · next-token loss</div>
    </div>
  );
});

const S08 = statement([{ text: "Same skeleton, refined parts.", at: 0 }, { text: "stability · fast inference · long context", at: "chosen for training stability", color: "primary", size: size.label + 4 }]);

const S10 = notebookWith(custom((f, at) => {
  const a = at("Exactly, up to rounding");
  return (
    <div style={{ position: "absolute", left: 1250, top: 260, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
      <div style={{ fontSize: 34, color: C.muted }}>score at 5 vs 3</div>
      <div style={{ fontFamily: font.mono, fontSize: 56, color: C.primary }}>= score at 12 vs 10</div>
      <div style={{ marginTop: 30, fontSize: 34, color: C.secondary }}>absolute rotations,</div>
      <div style={{ fontSize: 34, color: C.secondary }}>relative scores</div>
    </div>
  );
}), { width: 1150 });

export const lmEp07: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s10: S10 },
  keyScene: "s01",
  recapLabels: ["Pre-norm RMSNorm, rotary positions", "SwiGLU and grouped-query attention", "Same skeleton, refined parts"],
  citations: { s03: ["Zhang & Sennrich, 2019", "Xiong et al., 2020"], s04: ["Su et al., 2024 (RoPE)", "Press et al., 2022"], s05: "Shazeer, 2020", s06: ["Shazeer, 2019", "Ainslie et al., 2023"], s07: ["Touvron et al., 2023", "Yang et al., 2025"] },
  thumbnailWords: "The Modern Recipe",
};
