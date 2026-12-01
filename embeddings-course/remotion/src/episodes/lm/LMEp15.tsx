// LM 15 · Fast Inference: KV Cache, Quantization and Speculative Decoding
// s09/s10 side pictures show the real outputs (Qwen3-0.6B cache sizes; speculative sampling histogram).
// Gauges and timelines elsewhere are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { Cache, Dice } from "../../motifs/lm";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const Gauge: React.FC<{ x: number; label: string; v: number; c: string; f: number; at: number }> = ({ x, label, v, c, f, at }) => (
  <div style={{ position: "absolute", left: x, top: 260, width: 420, fontFamily: font.sans, opacity: fade(f, at, 12) }}>
    <div style={{ fontSize: 38, color: C.text, marginBottom: 14 }}>{label}</div>
    <div style={{ height: 60, borderRadius: 30, background: C.panel, border: `2px solid ${C.panelBorder}` }}><div style={{ width: `${100 * v}%`, height: "100%", borderRadius: 30, background: c }} /></div>
  </div>
);

const S01 = custom((f, at) => {
  const flick = 0.12 + 0.06 * Math.abs(Math.sin(f / 5));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Gauge x={260} label="compute" v={flick} c={C.primary} f={f} at={at("arithmetic units")} />
      <Gauge x={1200} label="memory traffic" v={0.97} c={C.negative} f={f} at={at("What's maxed out")} />
      <div style={{ position: "absolute", left: 260, top: 560, display: "flex", gap: 12 }}>
        {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ padding: "12px 16px", borderRadius: 10, border: `2px solid ${C.panelBorder}`, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, at("one token at a time") + i * 10, 6) }}>tok{i + 1}</div>)}
      </div>
      <div style={{ position: "absolute", left: 260, top: 660, fontSize: 32, color: C.muted, opacity: fade(f, at("read from memory"), 12) }}>every token → read all weights again</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 44, color: C.secondary, opacity: fade(f, at("moving fewer bytes"), 12) }}>fast inference = moving fewer bytes</div>
    </div>
  );
});

const S03 = custom((f, at) => {
  const p = at("In prefill"), d = at("In decode");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 360, width: lerp(0, 380, progress(f, p, 20)), height: 220, borderRadius: 14, background: `${C.primary}66`, border: `3px solid ${C.primary}` }} />
      <div style={{ position: "absolute", left: 160, top: 600, fontSize: 38, color: C.primary, opacity: fade(f, p, 12) }}>Prefill · compute-bound</div>
      {Array.from({ length: 22 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 600 + i * 52, top: 360, width: 36, height: 220, borderRadius: 8, background: `${C.secondary}66`, border: `2px solid ${C.secondary}`, opacity: fade(f, d + i * 3, 6) }} />)}
      <div style={{ position: "absolute", left: 600, top: 600, fontSize: 38, color: C.secondary, opacity: fade(f, d, 12) }}>Decode · memory-bound, one token per slice</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Cache tokens={["The", "keys", "to", "the", "cabinet", "are", "on", "the"]} at={at("they're stored")} stagger={14} layers={2} top={250} cell={110} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: font.mono, fontSize: 38, color: C.secondary, opacity: fade(f, at("two tensors"), 12) }}>2 × layers × KV heads × head size × bytes × tokens</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("larger than the model"), 12) }}>can outgrow the model itself</div>
  </div>
));

const S05 = custom((f, at) => {
  const b = at("Batching runs"), pg = at("paged attention"), fl = at("FlashAttention, from");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 4 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 160, top: 220 + i * 70, width: lerp(0, 500, progress(f, b + i * 5, 15)), height: 50, borderRadius: 10, background: `${[C.primary, C.secondary, C.tertiary, C.text][i]}55`, border: `2px solid ${[C.primary, C.secondary, C.tertiary, C.text][i]}` }} />)}
      <div style={{ position: "absolute", left: 160, top: 520, fontSize: 32, color: C.muted, opacity: fade(f, b, 12) }}>one weight read, many users</div>
      <div style={{ position: "absolute", left: 900, top: 200, opacity: fade(f, pg, 12) }}>
        {Array.from({ length: 4 }).map((_, r) => <div key={r} style={{ display: "flex", gap: 10, marginBottom: 10 }}>{Array.from({ length: 8 }).map((__, c) => { const owner = (r * 8 + c) % 3; const shared = r === 0 && c < 2; return <div key={c} style={{ width: 90, height: 60, borderRadius: 8, background: shared ? `${C.secondary}aa` : `${[C.primary, C.tertiary, C.muted][owner]}55`, border: `2px solid ${C.panelBorder}` }} />; })}</div>)}
        <div style={{ fontSize: 30, color: C.secondary, marginTop: 8 }}>pages · shared prefix</div>
      </div>
      <div style={{ position: "absolute", left: 900, top: 620, width: 820, padding: 24, borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: fade(f, fl, 12) }}>FlashAttention: exact attention in on-chip tiles</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("Quantization stores");
  const bits = f < a + 30 ? 16 : f < a + 60 ? 8 : 4;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 220, display: "flex", flexWrap: "wrap", width: 900, gap: 10, opacity: fade(f, a, 12) }}>
        {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ width: (bits / 16) * 120 + 10, height: 40, borderRadius: 6, background: i === 5 || i === 17 ? C.secondary : C.primary, boxShadow: i === 5 || i === 17 ? `0 0 18px ${C.secondary}` : "none" }} />)}
      </div>
      <div style={{ position: "absolute", left: 200, top: 560, fontFamily: font.mono, fontSize: 52, color: C.text, opacity: fade(f, a, 12) }}>{bits}-bit</div>
      <div style={{ position: "absolute", left: 200, top: 650, fontSize: 32, color: C.secondary, opacity: fade(f, at("outlier"), 12) }}>outliers stay in 16 bits</div>
      <div style={{ position: "absolute", left: 1250, top: 260, width: 380, height: lerp(500, (bits / 16) * 500, progress(f, a + 10, 50)), borderRadius: 14, background: `${C.tertiary}55`, border: `3px solid ${C.tertiary}` }} />
      <div style={{ position: "absolute", left: 1250, top: 790, fontSize: 32, color: C.tertiary, opacity: fade(f, a, 12) }}>memory footprint</div>
      <div style={{ position: "absolute", left: 200, top: 850, fontSize: 34, color: C.primary, opacity: fade(f, at("GPTQ"), 12) }}>GPTQ · AWQ: 4-bit with little loss</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const d = at("draft model to guess"), chk = at("checks all the guesses");
  const verdict = ["✓", "✓", "✓", "✗", ""];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 240, fontSize: 34, color: C.tertiary, opacity: fade(f, d, 12) }}>draft model</div>
      <div style={{ position: "absolute", left: 200, top: 300, display: "flex", gap: 16 }}>
        {["on", "the", "table", "near", "the"].map((t, i) => <div key={i} style={{ padding: "16px 24px", borderRadius: 12, border: `3px solid ${verdict[i] === "✓" ? C.primary : verdict[i] === "✗" && f > chk + 30 ? C.negative : C.tertiary}`, fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, d + i * 6, 8) }}>{t} <span style={{ opacity: fade(f, chk + 10 + i * 6, 8) }}>{verdict[i]}</span></div>)}
      </div>
      <div style={{ position: "absolute", left: 200, top: 440, fontSize: 34, color: C.primary, opacity: fade(f, chk, 12) }}>large model checks all five in one pass</div>
      <div style={{ position: "absolute", left: 800, top: 520, padding: "16px 24px", borderRadius: 12, border: `3px solid ${C.secondary}`, fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, at("acceptance rule"), 12) }}>“by” (large model's choice)</div>
      <div style={{ position: "absolute", left: 200, top: 700, fontSize: 40, color: C.secondary, opacity: fade(f, at("acceptance rule") + 20, 12) }}>4 tokens for about 1 large-model step</div>
      <div style={{ position: "absolute", left: 200, top: 800, fontSize: 36, color: C.text, opacity: fade(f, at("exactly the large model"), 12) }}>output = exactly the large model's distribution · 2–3× faster (reported)</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Latency and throughput pull apart.</div>
    <Gauge x={260} label="time to first token" v={lerp(0.2, 0.75, progress(f, at("batching trades"), 40))} c={C.secondary} f={f} at={at("what a user feels")} />
    <Gauge x={1200} label="total tokens per second" v={lerp(0.3, 0.9, progress(f, at("batching trades"), 40))} c={C.primary} f={f} at={at("pays the bills")} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontSize: 36, color: C.muted, opacity: fade(f, at("batching trades"), 12) }}>bigger batch → more throughput, slower for each user</div>
  </div>
));

const SideKV: React.FC = () => {
  const out = usePanelOutput();
  const nums = out.map((l) => Number((l.match(/(\d+) MiB/) ?? [])[1])).filter((x) => !Number.isNaN(x));
  const Inner = custom((f, at) => {
    const a = at("Bigger: about three");
    const rows: [string, number, string][] = [["1k tokens", nums[0], C.primary], ["32k tokens", nums[1], C.secondary], ["32k, no GQA", nums[2], C.negative], ["model weights (bf16)", 1150, C.muted]];
    return (
      <div style={{ position: "absolute", left: 1380, top: 260, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
        {rows.map(([l, v, c], i) => (
          <div key={l} style={{ marginBottom: 26 }}>
            <div style={{ fontSize: 32, color: C.text }}>{l} · {v} MiB</div>
            <div style={{ marginTop: 6, height: 32, width: lerp(0, 460 * (v / 7000) + 6, progress(f, a + i * 6, 18)), borderRadius: 8, background: c }} />
          </div>
        ))}
        <div style={{ fontSize: 26, color: C.muted }}>model weights ≈ 0.6B × 2 bytes (estimate)</div>
      </div>
    );
  });
  return nums.length >= 3 ? <Inner /> : null;
};
const SideSpec: React.FC = () => {
  const out = usePanelOutput();
  const v = ((out[0] ?? "").match(/[\d.]+/g) ?? []).map(Number);
  const Inner = custom((f, at) => {
    const a = at("The big model's");
    return (
      <div style={{ position: "absolute", left: 1380, top: 180, width: 500, opacity: fade(f, a, 12) }}>
        <Dice tokens={[{ text: "A", p: 0.4 }, { text: "B", p: 0.4 }, { text: "C", p: 0.2 }]} left={0} top={0} width={500} barH={40} labelW={80} at={a} title="draft" />
        <Dice tokens={v.map((p, i) => ({ text: "ABC"[i], p }))} left={0} top={300} width={500} barH={40} labelW={80} at={a + 15} title="accepted tokens (real run)" />
      </div>
    );
  });
  return v.length === 3 ? <Inner /> : null;
};
const S09 = notebookWith(SideKV, { width: 1150 });
const S10 = notebookWith(SideSpec, { width: 1150 });

export const lmEp15: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["Decoding is memory-bound; KV cache", "Batching, paging, quantization", "Speculative decoding: same answer"],
  citations: { s03: "Pope et al., 2023", s04: "Pope et al., 2023", s05: ["Kwon et al., 2023 (vLLM)", "Dao et al., 2022"], s06: ["Dettmers et al., 2022", "Frantar et al., 2023", "Lin et al., 2024"], s07: ["Leviathan et al., 2023", "Chen et al., 2023"], s08: "Zhou et al., 2024 (survey)" },
  thumbnailWords: "Fast Inference",
};
void statement;
