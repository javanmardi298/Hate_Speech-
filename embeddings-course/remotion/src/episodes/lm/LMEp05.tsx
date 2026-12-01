// LM 5 · From Feedforward to Recurrent: Bengio, RNNs and LSTMs
// s10's loss curve is the real training run (handson panel 2, bits per character). s07's usage bar
// follows the reported ~50 / ~200 tokens (Khandelwal et al., 2018).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, pipeline, progress } from "../../templates";
import { useCurrentFrame } from "remotion";
import { useCues } from "../../lib/episode";
import { Dice } from "../../motifs/lm";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["the cat sat on the mat", "12", C.primary], ["the dog sat on the rug", "0", C.negative]].map(([s, n, c], i) => (
      <div key={s} style={{ position: "absolute", left: 220, top: 260 + i * 120, width: 900, display: "flex", justifyContent: "space-between", padding: "18px 28px", borderRadius: 14, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, at(i ? "knows nothing" : "has seen") , 12) }}>
        <span>{s}</span><span style={{ color: c }}>{n}</span>
      </div>
    ))}
    <div style={{ position: "absolute", left: 220, top: 520, fontSize: 34, color: C.muted, opacity: fade(f, at("just different strings"), 12) }}>to a table of counts: just different strings</div>
    <div style={{ position: "absolute", left: 1240, top: 230, width: 520, height: 360, borderRadius: "50%", border: `3px solid ${C.secondary}`, opacity: fade(f, at("You know they're similar"), 12) }}>
      {[["cat", "dog", 90], ["mat", "rug", 210]].map(([a, b, y]) => (
        <div key={a as string} style={{ position: "absolute", left: 90, top: y as number, width: 340, display: "flex", justifyContent: "space-between", fontSize: 44, color: C.text }}>
          <span>{a}</span><span style={{ color: C.secondary }}>≈</span><span>{b}</span>
        </div>
      ))}
    </div>
  </div>
));

const S03 = custom((f, at) => {
  const a = at("look up the vectors"), h = at("hidden layer"), s = at("softmax over the vocabulary");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["the", "cat", "sat"].map((w, i) => (
        <React.Fragment key={w}>
          <div style={{ position: "absolute", left: 200 + i * 200, top: 860, width: 160, textAlign: "center", fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, 0, 12) }}>{w}</div>
          <div style={{ position: "absolute", left: 220 + i * 200, top: 660, width: 120, height: 160, borderRadius: 10, background: `${C.primary}44`, border: `3px solid ${C.primary}`, opacity: fade(f, a + i * 5, 10) }} />
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 200, top: 580, fontSize: 30, color: C.muted, opacity: fade(f, a, 12) }}>learned vectors (shared table) → concatenate</div>
      <div style={{ position: "absolute", left: 250, top: 420, width: 500, height: 100, borderRadius: 14, border: `3px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, color: C.text, opacity: fade(f, h, 12) }}>hidden layer</div>
      <div style={{ position: "absolute", left: 250, top: 270, width: 500, height: 100, borderRadius: 14, border: `3px solid ${C.tertiary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, color: C.text, opacity: fade(f, s, 12) }}>softmax over vocabulary</div>
      <Dice tokens={[{ text: " on", p: 0.4 }, { text: " down", p: 0.2 }, { text: " there", p: 0.1 }]} left={820} top={250} width={560} barH={46} at={s + 10} showP={false} />
      <div style={{ position: "absolute", left: 1420, top: 560, width: 380, height: 320, borderRadius: 16, border: `2px solid ${C.panelBorder}`, opacity: fade(f, at("The magic is in the vectors"), 12) }}>
        {[["cat", 120, 120], ["dog", 175, 150], ["car", 280, 260]].map(([w, x, y]) => (
          <div key={w as string} style={{ position: "absolute", left: x as number, top: y as number, display: "flex", alignItems: "center", gap: 8, fontSize: 32, color: C.text }}><div style={{ width: 14, height: 14, borderRadius: 7, background: w === "car" ? C.muted : C.primary }} />{w}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 1420, top: 900, fontSize: 32, color: C.primary, opacity: fade(f, at("automatically raises"), 12) }}>evidence carries over</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const words = ["the", "keys", "to", "the", "cabinet"];
  const a = at("keeps a running summary");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {words.map((w, i) => {
        const t = a + i * 18;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 200 + i * 320, top: 760, width: 200, textAlign: "center", fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, t, 10) }}>{w}</div>
            <div style={{ position: "absolute", left: 230 + i * 320, top: 480, width: 140, height: 140, borderRadius: 18, border: `3px solid ${C.primary}`, background: C.panel, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font.mono, fontSize: 36, color: C.text, opacity: fade(f, t + 4, 10), boxShadow: `0 0 ${20 * progress(f, t + 4, 10)}px ${C.primary}66` }}>h{i + 1}</div>
            <div style={{ position: "absolute", left: 296 + i * 320, top: 640, width: 6, height: 100, background: C.muted, opacity: fade(f, t + 2, 10) }} />
            <div style={{ position: "absolute", left: 286 + i * 320, top: 380, fontSize: 40, color: C.secondary, opacity: fade(f, t + 8, 10) }}>↑</div>
          </React.Fragment>
        );
      })}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={370} y1={550} x2={lerp(370, 1600, progress(f, a, 18 * 5))} y2={550} stroke={C.secondary} strokeWidth={6} opacity={0.8} />
      </svg>
      <div style={{ position: "absolute", left: 230, top: 300, fontSize: 32, color: C.muted, opacity: fade(f, a + 10, 12) }}>each state → the Dice for the next word</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("cut perplexity dramatically"), 12) }}>recurrent LMs beat backoff n-grams</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const a = at("error backward"), v = at("vanishes"), x = at("explodes");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[0, 1].map((row) => (
        <React.Fragment key={row}>
          <div style={{ position: "absolute", left: 160, top: 300 + row * 300, fontSize: 40, color: row ? C.negative : C.tertiary, opacity: fade(f, row ? x : v, 12) }}>{row ? "exploding · ×1.5" : "vanishing · ×0.5"}</div>
          {Array.from({ length: 7 }).map((_, i) => {
            const mag = row ? Math.pow(1.5, i) : Math.pow(0.5, i);
            const t = (row ? x : v) + i * 6;
            return <div key={i} style={{ position: "absolute", left: 1600 - i * 200 - 60 * Math.min(mag, 4), top: 400 + row * 300 - 4 * Math.min(mag, 6), width: 120 * Math.min(mag, 4), height: 8 * Math.min(mag, 6) + 6, borderRadius: 8, background: row ? C.negative : C.tertiary, opacity: fade(f, t, 8) * Math.min(1, mag + 0.05) }} />;
          })}
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, a, 12) }}>error signal ← backpropagation through time</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 38, color: C.primary, opacity: fade(f, at("clipping"), 12) }}>gradient clipping tames explosions</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const a = at("cell state that runs"), g = at("Learned gates");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 120, right: 120, top: 330, height: 50, borderRadius: 25, background: `linear-gradient(90deg, ${C.primary}33, ${C.primary}aa)`, opacity: fade(f, a, 12) }} />
      <div style={{ position: "absolute", left: 120, top: 260, fontSize: 36, color: C.primary, opacity: fade(f, a, 12) }}>cell state (mostly additive updates)</div>
      {["forget", "input", "output"].map((g0, i) => (
        <div key={g0} style={{ position: "absolute", left: 470 + i * 400, top: 470, width: 220, padding: "18px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${[C.negative, C.secondary, C.tertiary][i]}`, fontSize: 38, color: C.text, opacity: fade(f, g + i * 8, 10),
          transform: `translateY(${Math.sin((f + i * 30) / 16) * 6}px)` }}>{g0}</div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontSize: 36, color: C.muted, opacity: fade(f, g + 20, 12) }}>erase · write · read</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("Sequence-to-sequence"), 12) }}>LSTM encoder → LSTM decoder</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: 40, color: C.secondary, opacity: fade(f, at("attend back"), 12) }}>attention (Bahdanau et al., 2015)</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("shuffling or deleting");
  const N = 60;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 220, width: 1600, display: "flex", flexWrap: "wrap", gap: 8, opacity: fade(f, 0, 12) }}>
        {Array.from({ length: 180 }).map((_, i) => <div key={i} style={{ width: 80, height: 14, borderRadius: 4, background: C.panelBorder }} />)}
      </div>
      <div style={{ position: "absolute", left: 160, top: 640, width: 1600, height: 50, display: "flex", flexDirection: "row-reverse", opacity: fade(f, a, 12) }}>
        {Array.from({ length: N }).map((_, i) => {
          const d = i * 5; // tokens back
          const w = d <= 50 ? 1 : d <= 200 ? 0.35 : 0.04;
          return <div key={i} style={{ flex: 1, background: C.secondary, opacity: w * progress(f, a + i, 10) }} />;
        })}
      </div>
      <div style={{ position: "absolute", right: 160, top: 710, fontSize: 32, color: C.secondary, opacity: fade(f, at("roughly the last fifty"), 12) }}>~50: word order matters</div>
      <div style={{ position: "absolute", right: 760, top: 710, fontSize: 32, color: C.muted, opacity: fade(f, at("two hundred tokens"), 12) }}>~200: used, fuzzy</div>
      <div style={{ position: "absolute", left: 160, top: 710, fontSize: 32, color: C.muted, opacity: fade(f, at("two hundred tokens"), 12) }}>beyond: unused</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 44, color: C.text, opacity: fade(f, at("Sharp nearby"), 12) }}>sharp nearby, fuzzy far away</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Unbounded context isn't used context.</div>
    <div style={{ position: "absolute", left: 160, right: 160, top: 480, height: 16, borderRadius: 8, background: `linear-gradient(270deg, ${C.secondary} 0%, ${C.secondary} 12%, ${C.muted}55 30%, ${C.panelBorder} 60%)`, opacity: fade(f, at("in practice"), 12) }} />
    <div style={{ position: "absolute", left: 160, top: 540, fontSize: 34, color: C.muted, opacity: fade(f, at("in practice"), 12) }}>start of the book</div>
    <div style={{ position: "absolute", right: 160, top: 540, fontSize: 34, color: C.secondary, opacity: fade(f, at("in practice"), 12) }}>now</div>
  </div>
));

const S09 = notebookWith(custom((f, at) => {
  const steps = ["characters → ids", "embedding", "LSTM · 128", "linear", "logits"];
  return (
    <div style={{ position: "absolute", left: 1310, top: 200, width: 570 }}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div style={{ padding: "16px 0", textAlign: "center", borderRadius: 12, border: `3px solid ${[C.muted, C.primary, C.secondary, C.tertiary, C.text][i]}`, fontFamily: font.sans, fontSize: 36, color: C.text, opacity: fade(f, at(["Each character", "embedding table", "an LSTM", "linear layer", "scores for the next"][i]), 12) }}>{s}</div>
          {i < steps.length - 1 && <div style={{ textAlign: "center", fontSize: 34, color: C.muted, opacity: fade(f, at(["embedding table", "an LSTM", "linear layer", "scores for the next"][i]), 12) }}>↓</div>}
        </React.Fragment>
      ))}
    </div>
  );
}), { width: 1230 });

const LossCurve: React.FC = () => {
  const out = usePanelOutput();
  const c = useCues();
  const f = useCurrentFrame();
  const pts = out.map((l) => l.trim().split(/\s+/).map(Number)).filter((x) => x.length === 2 && !x.some(Number.isNaN));
  const predict = c.silences.find((s) => s.kind === "predict");
  const a = (predict?.to ?? c.firstSpeech) + 10;
  if (!pts.length) return null;
  const X = (s: number) => 1330 + (s / 300) * 500, Y = (b: number) => 820 - (b / 7) * 520;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={1330} y1={820} x2={1840} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={1330} y1={820} x2={1330} y2={280} stroke={C.muted} strokeWidth={3} />
        <line x1={1330} y1={Y(1)} x2={1840} y2={Y(1)} stroke={C.tertiary} strokeWidth={3} strokeDasharray="10 8" />
        <polyline points={pts.map(([s, b]) => `${X(s)},${Y(b)}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(f, a, 30)} />
        {pts.map(([s, b], i) => <circle key={i} cx={X(s)} cy={Y(b)} r={9} fill={C.secondary} opacity={fade(f, a + i * 8, 8)} />)}
      </svg>
      <div style={{ position: "absolute", left: 1330, top: 230, fontSize: 30, color: C.muted }}>bits per character</div>
      <div style={{ position: "absolute", left: 1640, top: Y(1) - 44, fontSize: 28, color: C.tertiary }}>Shannon ≈ 1</div>
      <div style={{ position: "absolute", left: 1640, top: 830, fontSize: 28, color: C.muted }}>step 300</div>
    </div>
  );
};
const S10 = notebookWith(LossCurve, { width: 1230 });

export const lmEp05: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s04",
  recapLabels: ["Learned vectors share evidence", "Recurrence: vanishing gradients", "LSTMs: gated memory, short reach"],
  citations: { s03: "Bengio et al., 2003", s04: "Mikolov et al., 2010", s05: ["Bengio, Simard & Frasconi, 1994", "Pascanu et al., 2013"], s06: ["Hochreiter & Schmidhuber, 1997", "Bahdanau et al., 2015"], s07: "Khandelwal et al., 2018", s08: "Khandelwal et al., 2018" },
  thumbnailWords: "Memory in Networks",
};
void pipeline;
