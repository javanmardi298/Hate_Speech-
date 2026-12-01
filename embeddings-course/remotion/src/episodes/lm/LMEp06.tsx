// LM 6 · The Transformer Language Model, Layer by Layer
// Numbers for GPT-2 small are read from the model (handson panel 1). s04/s05 attention rows are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { Grid, Stack } from "../../motifs";
import { Dice } from "../../motifs/lm";
import { font, size } from "../../style";
import { usePanelFull } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 120, top: 860, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, 0, 12) }}>“The capital of France is”</div>
    <Stack layers={12} left={760} top={130} width={460} height={760} at={10} stagger={3} highwayLabel="" />
    <div style={{ position: "absolute", left: 760, top: 380, width: 300, height: 260, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 160, color: C.muted, opacity: fade(f, 20, 12) * (1 - fade(f, at("Today we open"), 12)) }}>?</div>
    <Dice tokens={[{ text: " the", p: 0.085 }, { text: " now", p: 0.048 }, { text: " a", p: 0.046 }, { text: " France", p: 0.032 }, { text: " Paris", p: 0.032 }]} left={1280} top={150} width={560} barH={44} labelW={160} at={at("twelve layers later")} />
    <div style={{ position: "absolute", left: 1280, top: 520, fontSize: 30, color: C.muted, opacity: fade(f, at("twelve layers later") + 20, 12) }}>GPT-2 small · real</div>
    <div style={{ position: "absolute", left: 1280, top: 640, fontSize: 40, color: C.secondary, opacity: fade(f, at("hundred and twenty-four million"), 12) }}>124 million numbers</div>
  </div>
));

const S03 = custom((f, at) => {
  const e = at("looked up"), p = at("adds a learned vector"), r = at("highway");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["The", "capital", "of", "France"].map((w, i) => (
        <React.Fragment key={w}>
          <div style={{ position: "absolute", left: 120 + i * 150, top: 900, width: 140, textAlign: "center", fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, 0, 12) }}>{w}</div>
          <div style={{ position: "absolute", left: 160 + i * 150, top: 640, width: 60, height: 200, borderRadius: 8, background: `${C.primary}55`, border: `3px solid ${C.primary}`, opacity: fade(f, e + i * 5, 10) }} />
          <div style={{ position: "absolute", left: 175 + i * 150, top: 580, fontSize: 36, color: C.secondary, opacity: fade(f, p + i * 5, 10) }}>+</div>
          <div style={{ position: "absolute", left: 160 + i * 150, top: 440, width: 60, height: 120, borderRadius: 8, background: `${C.secondary}44`, border: `3px solid ${C.secondary}`, opacity: fade(f, p + i * 5, 10) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 120, top: 380, fontSize: 30, color: C.secondary, opacity: fade(f, p, 12) }}>position vectors</div>
      <div style={{ position: "absolute", left: 120, top: 860, fontSize: 30, color: C.primary, opacity: fade(f, e, 12) }}>embeddings · 768 numbers</div>
      <Stack layers={12} left={900} top={130} width={600} height={820} at={r} stagger={3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("makes an edit"), 12) }}>read · compute · add back</div>
    </div>
  );
});

const TOKS = ["The", "capital", "of", "France", "is"];
const S04 = custom((f, at) => {
  const q = at("a query, a key and a value"), c = at("compares its query"), m = at("triangular mask");
  const w = [0.05, 0.25, 0.05, 0.55, 0.1];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {TOKS.map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 160 + i * 190, top: 760, width: 170, textAlign: "center", fontFamily: font.mono, fontSize: 36, color: i === 4 ? C.secondary : C.text, opacity: fade(f, 0, 12) }}>{t}</div>
      ))}
      {["query", "key", "value"].map((l, k) => (
        <div key={l} style={{ position: "absolute", left: 160 + 4 * 190 + 20, top: 360 + k * 90, padding: "8px 16px", borderRadius: 10, border: `3px solid ${[C.secondary, C.primary, C.tertiary][k]}`, fontSize: 32, color: C.text, opacity: fade(f, q + k * 8, 10) }}>{l}</div>
      ))}
      {TOKS.slice(0, 4).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: 200 + i * 190, top: 700 - lerp(0, 220 * w[i], progress(f, c + i * 4, 15)), width: 90, height: lerp(0, 220 * w[i], progress(f, c + i * 4, 15)), borderRadius: "8px 8px 0 0", background: C.primary, opacity: 0.85 }} />
      ))}
      <div style={{ position: "absolute", left: 160, top: 420, fontSize: 32, color: C.muted, opacity: fade(f, c + 20, 12) }}>attention weights from “is”</div>
      <div style={{ position: "absolute", left: 1220, top: 200, opacity: fade(f, m, 12) }}>
        <div style={{ fontSize: 34, color: C.muted, marginBottom: 14 }}>causal mask</div>
        {TOKS.map((_, r) => (
          <div key={r} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            {TOKS.map((__, c2) => <div key={c2} style={{ width: 70, height: 70, borderRadius: 8, background: c2 <= r ? `${C.primary}99` : C.panel, border: `2px solid ${C.panelBorder}` }} />)}
          </div>
        ))}
        <div style={{ fontSize: 30, color: C.text, marginTop: 10 }}>no looking ahead</div>
      </div>
    </div>
  );
});

const pattern = (k: number) => Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) => (c > r ? 0 : k % 3 === 0 ? (c === r - 1 || (r === 0 && c === 0) ? 1 : 0.1) : k % 3 === 1 ? (c === 0 ? 1 : 0.1) : (c === r ? 0.9 : (r + c) % 3 === 0 ? 0.5 : 0.1))));
const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontSize: 44, color: C.text, opacity: fade(f, at("twelve heads"), 12) }}>12 heads, 12 different questions</div>
    {Array.from({ length: 12 }).map((_, k) => (
      <div key={k} style={{ position: "absolute", left: 150 + (k % 6) * 280, top: 260 + Math.floor(k / 6) * 320, opacity: fade(f, at("twelve heads") + k * 3, 10) }}>
        {pattern(k).map((row, r) => <div key={r} style={{ display: "flex", gap: 3, marginBottom: 3 }}>{row.map((v, c) => <div key={c} style={{ width: 34, height: 34, borderRadius: 4, background: c > r ? "transparent" : `rgba(79,209,197,${0.12 + 0.88 * v})` }} />)}</div>)}
      </div>
    ))}
    <div style={{ position: "absolute", left: 150, top: 900, fontSize: 32, color: C.muted, opacity: fade(f, at("Different heads learn"), 12) }}>previous word · first token · matching words … (schematic)</div>
  </div>
));

const S06 = custom((f, at) => {
  const a = at("expand the vector"), pie = at("holds about two thirds");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[1, 4, 1].map((wd, i) => (
        <div key={i} style={{ position: "absolute", left: 220 + i * 260, top: 540 - wd * 60, width: 90, height: wd * 120, borderRadius: 10, background: [C.primary, C.secondary, C.primary][i] + "66", border: `3px solid ${[C.primary, C.secondary, C.primary][i]}`, opacity: fade(f, a + i * 10, 10) }} />
      ))}
      <div style={{ position: "absolute", left: 200, top: 820, fontSize: 34, color: C.text, opacity: fade(f, a + 20, 12) }}>768 → 3,072 → 768</div>
      <div style={{ position: "absolute", left: 200, top: 880, fontSize: 32, color: C.muted, opacity: fade(f, at("Attention moves"), 12) }}>attention: between positions · MLP: at each position</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, pie, 12) }}>
        <circle cx={1400} cy={480} r={220} fill={C.panelBorder} />
        <path d={`M1400 480 L1400 260 A220 220 0 1 1 ${1400 + 220 * Math.sin(-2 * Math.PI / 3)} ${480 - 220 * Math.cos(-2 * Math.PI / 3)} Z`} fill={C.secondary} />
      </svg>
      <div style={{ position: "absolute", left: 1180, top: 740, width: 440, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, pie, 12) }}>MLP ≈ 2/3 of block parameters</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontSize: 38, color: C.tertiary, opacity: fade(f, at("unembedding matrix"), 12) }}>final norm → unembedding → softmax → the Dice</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("feed in a whole sequence");
  const sent = ["The", "keys", "to", "the", "cabinet", "are", "on", "the", "table"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {sent.map((w, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: 110 + i * 190, top: 760, width: 170, textAlign: "center", fontFamily: font.mono, fontSize: 32, color: C.text, opacity: fade(f, a, 10) }}>{w}</div>
          <div style={{ position: "absolute", left: 130 + i * 190, top: 460, width: 130, height: 220, borderRadius: 10, border: `2px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("single forward pass"), 12) }}>
            {[0.6, 0.3, 0.15].map((v, k) => <div key={k} style={{ margin: "14px 10px 0", height: 22, width: 110 * v, borderRadius: 4, background: k === 0 ? C.primary : C.muted }} />)}
          </div>
          {i < sent.length - 1 && <div style={{ position: "absolute", left: 130 + i * 190, top: 700, width: 130, textAlign: "center", fontSize: 24, whiteSpace: "nowrap", color: C.primary, opacity: fade(f, at("average cross-entropy"), 12) }}>{sent[i + 1]} ✓</div>}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontSize: 46, color: C.secondary, opacity: fade(f, at("single forward pass"), 12) }}>one pass, every position</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 36, color: C.muted, opacity: fade(f, at("An LSTM must"), 12) }}>LSTM: one token after another · transformer: all at once</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: font.mono, fontSize: 48, color: C.secondary, opacity: fade(f, at("rule of thumb"), 12) }}>parameters ≈ 12 × layers × width²</div>
    <div style={{ position: "absolute", left: 300, top: 600, width: 160, height: 240, borderRadius: 10, border: `3px solid ${C.primary}`, background: `${C.primary}22`, opacity: fade(f, at("GPT-2 small:"), 12) }} />
    <div style={{ position: "absolute", left: 80, top: 860, width: 640, textAlign: "center", fontSize: 32, color: C.text, opacity: fade(f, at("GPT-2 small:"), 12) }}>GPT-2 small: 12 layers, width 768</div>
    <div style={{ position: "absolute", left: 80, top: 910, width: 640, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("eighty-five million"), 12) }}>≈ 85M in blocks</div>
    <div style={{ position: "absolute", left: 1150, top: 240, width: 480, height: 600, borderRadius: 14, border: `3px solid ${C.tertiary}`, background: `${C.tertiary}22`, opacity: fade(f, at("GPT-3"), 12) }} />
    <div style={{ position: "absolute", left: 1090, top: 860, width: 600, textAlign: "center", fontSize: 32, color: C.text, opacity: fade(f, at("GPT-3"), 12) }}>GPT-3: 96 layers, width 12,288</div>
    <div style={{ position: "absolute", left: 1090, top: 910, width: 600, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, at("hundred seventy-four billion"), 12) }}>≈ 174B by the formula · 175B reported</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Attention isn't the whole model.</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, 10, 12) }}>
      <circle cx={960} cy={580} r={240} fill={C.panelBorder} />
      <path d={`M960 580 L960 340 A240 240 0 1 1 ${960 + 240 * Math.sin(-2 * Math.PI / 3)} ${580 - 240 * Math.cos(-2 * Math.PI / 3)} Z`} fill={C.secondary} style={{ filter: `drop-shadow(0 0 ${20 * progress(f, at("most of the parameters"), 15)}px ${C.secondary})` }} />
    </svg>
    <div style={{ position: "absolute", left: 1240, top: 560, fontSize: 40, color: C.secondary, opacity: fade(f, at("most of the parameters"), 12) }}>MLPs ≈ 2/3</div>
    <div style={{ position: "absolute", left: 400, top: 380, fontSize: 40, color: C.muted, opacity: fade(f, at("routes information"), 12) }}>attention ≈ 1/3</div>
  </div>
));

const S10 = notebookWith(() => {
  const full = usePanelFull("s10");
  const Inner = custom((f, at) => {
    const m = full.match(/total ([\d.]+)M, 12Ld\^2 ([\d.]+)M/);
    if (!m) return null;
    const [tot, blk] = [Number(m[1]), Number(m[2])];
    const a = at("About forty million apart");
    return (
      <div style={{ position: "absolute", left: 1260, top: 220, width: 600, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        {[["total", tot, C.primary], ["12·L·d² (blocks)", blk, C.secondary], ["embeddings ≈", tot - blk, C.tertiary]].map(([l, v, c], i) => (
          <div key={l as string} style={{ marginBottom: 30 }}>
            <div style={{ fontSize: 32, color: C.text }}>{l} · {(v as number).toFixed(1)}M</div>
            <div style={{ marginTop: 8, height: 40, width: lerp(0, 4 * (v as number), progress(f, a + i * 8, 18)), borderRadius: 8, background: c as string }} />
          </div>
        ))}
      </div>
    );
  });
  return <Inner />;
}, { width: 1150 });

export const lmEp06: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s03",
  recapLabels: ["Residual stream: attention and MLPs", "One pass trains every position", "Size ≈ 12 × layers × width²"],
  citations: { s03: "Radford et al., 2019", s04: "Vaswani et al., 2017", s05: "Vaswani et al., 2017", s06: ["SLP3, Ch. 7", "Xiong et al., 2020"], s07: "Prince, 2023, Ch. 12", s08: ["Brown et al., 2020", "Kaplan et al., 2020"] },
  thumbnailWords: "Inside a Transformer",
};
void Grid;
