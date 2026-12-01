// LM 8 · Training Large Models: Optimizers, Schedules and Stability
// s05 and s12 curves use the panel's own schedule formulas (1,000 steps, 100 warmup, peak 3e-4).
// s01, s06 and s09 pictures are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, loop, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";

const cosine = (t: number) => (t < 100 ? (3e-4 * t) / 100 : 3e-4 * 0.5 * (1 + Math.cos((Math.PI * (t - 100)) / 900)));
const wsd = (t: number) => (t < 100 ? (3e-4 * t) / 100 : t < 900 ? 3e-4 : (3e-4 * (1000 - t)) / 100);

const S01 = custom((f, at) => {
  const spike = at("it spikes");
  const pts = Array.from({ length: 80 }, (_, i) => {
    const x = i / 79;
    let y = 0.8 * Math.exp(-3 * x) + 0.15;
    if (i > 60 && f > spike) y += 0.5 * Math.exp(-((i - 64) ** 2) / 6) * progress(f, spike, 12);
    return `${200 + x * 1200},${820 - y * 560}`;
  });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={200} y1={820} x2={1420} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={200} y1={820} x2={200} y2={240} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.slice(0, Math.max(2, Math.round(80 * progress(f, 0, spike + 10)))).join(" ")} fill="none" stroke={f > spike ? C.negative : C.primary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 200, top: 190, fontSize: 32, color: C.muted }}>loss</div>
      <div style={{ position: "absolute", left: 1300, top: 840, fontSize: 30, color: C.muted }}>steps →</div>
      <div style={{ position: "absolute", left: 1500, top: 300, width: 300, padding: "20px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, 10, 12) }}>
        <div style={{ fontSize: 30, color: C.muted }}>GPU-days used</div>
        <div style={{ fontFamily: font.mono, fontSize: 56, color: C.secondary }}>{Math.round(lerp(1200, 4800, progress(f, 0, 400))).toLocaleString("en-US")}</div>
      </div>
      <div style={{ position: "absolute", left: 1610, top: 520, width: 70, height: 70, borderRadius: 35, background: C.negative, opacity: f > spike ? 0.35 + 0.65 * Math.abs(Math.sin(f / 6)) : 0 }} />
    </div>
  );
});

const S03 = custom((f, at) => {
  const a = at("Plain gradient descent"), b = at("Adam, from");
  const zig = Array.from({ length: 12 }, (_, i) => `${300 + i * 90},${540 + (i % 2 ? -120 : 120) * Math.exp(-i / 10)}`);
  const smooth = Array.from({ length: 12 }, (_, i) => `${300 + i * 90},${540 - 10 * Math.sin(i / 3)}`);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 44, color: C.text, opacity: fade(f, 0, 12) }}>predict → compare → nudge</div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <ellipse cx={800} cy={540} rx={620} ry={170} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        <ellipse cx={800} cy={540} rx={420} ry={100} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        <ellipse cx={800} cy={540} rx={200} ry={40} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        <polyline points={zig.slice(0, Math.max(2, Math.round(12 * progress(f, a, 50)))).join(" ")} fill="none" stroke={C.negative} strokeWidth={5} />
        <polyline points={smooth.slice(0, Math.max(2, Math.round(12 * progress(f, b, 50)))).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 1460, top: 420, fontSize: 36, color: C.negative, opacity: fade(f, a, 12) }}>one step size: zigzag</div>
      <div style={{ position: "absolute", left: 1460, top: 500, fontSize: 36, color: C.primary, opacity: fade(f, b, 12) }}>Adam: steady steps</div>
      <div style={{ position: "absolute", left: 1460, top: 580, width: 380, fontSize: 32, color: C.muted, opacity: fade(f, at("The price is memory"), 12) }}>+2 numbers per parameter</div>
    </div>
  );
});

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["Adam + L2", "gradient + decay → adaptive scaling", C.negative, "distorted ✗", at("mixing weight decay")], ["AdamW", "adaptive step  ·  then  w ← w − λ·w", C.primary, "decay applied directly ✓", at("Their AdamW")]].map(([t, rule, c, note, a], i) => (
      <div key={t as string} style={{ position: "absolute", left: 180 + i * 820, top: 280, width: 740, padding: 34, borderRadius: 18, border: `3px solid ${c}`, background: C.panel, opacity: fade(f, a as number, 12) }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: c as string }}>{t}</div>
        <div style={{ marginTop: 26, fontFamily: font.mono, fontSize: 32, color: C.text }}>{rule}</div>
        <div style={{ marginTop: 26, fontSize: 36, color: c as string }}>{note}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("improved generalization"), 12) }}>small change, better generalization</div>
  </div>
));

const Sched: React.FC<{ f: number; at: (q: string) => number }> = ({ f, at }) => {
  const X = (t: number) => 260 + (t / 1000) * 1400, Y = (v: number) => 820 - (v / 3e-4) * 480;
  const line = (fn: (t: number) => number, upto: number) => Array.from({ length: 101 }, (_, i) => i * 10).filter((t) => t <= upto).map((t) => `${X(t)},${Y(fn(t))}`).join(" ");
  const w = progress(f, at("Almost every run starts"), 25), c = progress(f, at("cosine decay"), 40), s = progress(f, at("warmup-stable-decay, keeps"), 40);
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={260} y1={820} x2={1680} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={260} y1={820} x2={260} y2={300} stroke={C.muted} strokeWidth={3} />
        <polyline points={line(cosine, lerp(0, 100, w) + 900 * c)} fill="none" stroke={C.primary} strokeWidth={5} />
        <polyline points={line(wsd, 1000 * s)} fill="none" stroke={C.secondary} strokeWidth={5} opacity={s > 0 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: 270, top: 250, fontSize: 30, color: C.muted, fontFamily: font.sans }}>learning rate (peak 3e-4)</div>
      <div style={{ position: "absolute", left: 300, top: 840, fontSize: 30, color: C.text, fontFamily: font.sans, opacity: fade(f, at("Almost every run starts"), 12) }}>warmup</div>
      <div style={{ position: "absolute", left: 900, top: 520, fontSize: 34, color: C.primary, fontFamily: font.sans, opacity: c }}>cosine</div>
      <div style={{ position: "absolute", left: 1100, top: 280, fontSize: 34, color: C.secondary, fontFamily: font.sans, opacity: s }}>warmup-stable-decay</div>
    </>
  );
};
const S05 = custom((f, at) => <Sched f={f} at={at} />);

const S06 = custom((f, at) => {
  const mu = at("maximal update parametrization");
  const curve = (min: number, k: number) => Array.from({ length: 30 }, (_, i) => { const x = i / 29; return `${k + x * 640},${700 - 300 * Math.exp(-((x - min) ** 2) / 0.03)}`; }).join(" ");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1].map((p) => (
        <React.Fragment key={p}>
          <div style={{ position: "absolute", left: 180 + p * 820, top: 200, fontSize: 40, fontWeight: 700, color: p ? C.primary : C.muted, opacity: fade(f, p ? mu : 0, 12) }}>{p ? "with μP" : "standard"}</div>
          <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, p ? mu : at("depends on the model's size"), 12) }}>
            <polyline points={curve(0.6, 180 + p * 820)} fill="none" stroke={C.secondary} strokeWidth={4} transform={`scale(1,-1) translate(0,-1400)`} />
            <polyline points={curve(p ? 0.6 : 0.3, 180 + p * 820)} fill="none" stroke={C.tertiary} strokeWidth={4} transform={`scale(1,-1) translate(0,-1400)`} />
          </svg>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 180, top: 900, fontSize: 32, color: C.secondary }}>small model</div>
      <div style={{ position: "absolute", left: 420, top: 900, fontSize: 32, color: C.tertiary }}>large model</div>
      <div style={{ position: "absolute", left: 1000, top: 900, fontSize: 32, color: C.muted, opacity: fade(f, mu, 12) }}>loss vs learning rate (schematic): minima line up</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("Mixed precision"), b = at("loss spikes have known causes");
  const Strip: React.FC<{ y: number; bits: [number, number, number]; name: string; t: number }> = ({ y, bits, name, t }) => (
    <div style={{ position: "absolute", left: 200, top: y, display: "flex", gap: 3, alignItems: "center", opacity: fade(f, t, 12) }}>
      <div style={{ width: 120, fontFamily: font.mono, fontSize: 34, color: C.text }}>{name}</div>
      {Array.from({ length: bits[0] + bits[1] + bits[2] }).map((_, i) => <div key={i} style={{ width: 22, height: 40, borderRadius: 3, background: i < bits[0] ? C.negative : i < bits[0] + bits[1] ? C.secondary : C.primary }} />)}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Strip y={220} bits={[1, 8, 23]} name="fp32" t={a} />
      <Strip y={300} bits={[1, 8, 7]} name="bf16" t={a + 15} />
      <div style={{ position: "absolute", left: 320, top: 370, fontSize: 30, color: C.muted, opacity: fade(f, at("same range"), 12) }}>sign · exponent (range) · mantissa — bf16 keeps fp32's range</div>
      {["clip gradients", "normalize queries and keys", "penalize large logits"].map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 200 + i * 520, top: 620, padding: "16px 26px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 36, color: C.text, opacity: fade(f, at(["Gradient clipping", "Normalizing queries", "small penalty"][i]), 12) }}>{t}</div>
      ))}
      <div style={{ position: "absolute", left: 200, top: 540, fontSize: 34, color: C.negative, opacity: fade(f, b, 12) }}>loss spikes: attention and output scores grow too large</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const panels = ["Data parallel", "Tensor parallel", "Pipeline parallel", "ZeRO"];
  const cues = ["Data parallelism gives", "Tensor parallelism", "Pipeline parallelism", "ZeRO, from"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {panels.map((p, i) => (
        <div key={p} style={{ position: "absolute", left: 120 + i * 430, top: 250, width: 390, height: 520, borderRadius: 16, border: `3px solid ${[C.primary, C.secondary, C.tertiary, C.text][i]}`, background: C.panel, opacity: fade(f, at(cues[i]), 12) }}>
          <div style={{ padding: 20, fontSize: 36, fontWeight: 700, color: C.text }}>{p}</div>
          <div style={{ padding: "0 20px", display: "flex", flexDirection: i === 2 ? "column" : "row", gap: 10 }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ flex: 1, height: i === 2 ? 90 : 260, borderRadius: 10, background: `${[C.primary, C.secondary, C.tertiary, C.muted][i]}${i === 0 ? "88" : "55"}`, border: `2px solid ${C.panelBorder}` }} />)}
          </div>
          <div style={{ padding: 20, fontSize: 28, color: C.muted }}>{["same model, batch slices", "one matrix, sliced", "layer groups in sequence", "shard optimizer, grads, weights"][i]}</div>
        </div>
      ))}
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["AdamW", "the default", C.muted], ["Muon", "orthogonalized momentum", C.primary]].map(([t, s, c], i) => (
      <div key={t as string} style={{ position: "absolute", left: 300 + i * 760, top: 320, width: 560, padding: 34, borderRadius: 18, border: `3px solid ${c}`, background: C.panel, opacity: fade(f, at(i ? "Muon, for example" : "Optimizers are still"), 12) }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: c as string }}>{t}</div>
        <div style={{ marginTop: 16, fontSize: 34, color: C.text }}>{s}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 860, top: 600, width: 200, height: 8, background: C.text, transform: `rotate(${4 * progress(f, at("report clearly better"), 20)}deg)`, opacity: fade(f, at("report clearly better"), 12) }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("open question"), 12) }}>independent comparisons still accumulating</div>
  </div>
));

const S10 = statement([{ text: "A small model's learning rate won't transfer.", at: 0 }, { text: "retune · μP · scale it down", at: "Retune", color: "primary", size: size.label + 4 }]);

const S12 = notebookWith(custom((f, at) => <div style={{ position: "absolute", left: -120, top: 30, width: 1920, height: 1080, transform: "scale(0.55)", transformOrigin: "1900px 0px", opacity: fade(f, at("Warmup-stable-decay, still"), 12) }}><Sched f={f + 1000} at={() => 0} /></div>), { width: 1150 });

export const lmEp08: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s12: S12 },
  keyScene: "s05",
  recapLabels: ["AdamW and learning-rate schedules", "μP, mixed precision, stability", "Split across many GPUs"],
  citations: { s03: "Kingma & Ba, 2015", s04: "Loshchilov & Hutter, 2019", s05: "Hu et al., 2024 (WSD)", s06: "Yang et al., 2022 (μP)", s07: ["Micikevicius et al., 2018", "Wortsman et al., 2024"], s08: ["Shoeybi et al., 2019", "Rajbhandari et al., 2020"], s09: "Liu et al., 2025" },
  thumbnailWords: "Training at Scale",
};
void loop;
