// LM 1 · What Is a Language Model?
// s03's Dice: real top-5 next tokens of Qwen3-0.6B for the fixed prompt (data/dice_france.json, from
// series/lm/notebooks/visuals.py). s04 quotes Shannon's 1948 approximations of English (first words of
// each line). s05's guess counts are illustrative (labelled).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { useEpisode } from "../../lib/episode";
import { Dial } from "../../motifs";
import { Dice, TokenTape, type DiceToken } from "../../motifs/lm";
import { font, size } from "../../style";
import { SideDice } from "./util";

const Typed: React.FC<{ text: string; f: number; at: number; cps?: number; style?: React.CSSProperties }> = ({ text, f, at, cps = 0.9, style }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * cps)));
  return <span style={style}>{text.slice(0, n)}</span>;
};

const S01 = custom((f, at) => {
  const a2 = at("Now");
  const ok = at("You know it's");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans, fontSize: 64, color: C.text }}>
      <div style={{ position: "absolute", left: 260, top: 300 }}>
        <Typed text="The capital of France is " f={f} at={6} />
        <span style={{ display: "inline-block", width: 160, height: 8, background: C.primary, verticalAlign: "middle", opacity: f > 40 ? 0.4 + 0.6 * Math.abs(Math.sin(f / 10)) : 0 }} />
        <span style={{ color: C.primary, opacity: fade(f, at("Paris"), 12) }}> Paris</span>
      </div>
      <div style={{ position: "absolute", left: 260, top: 560 }}>
        <Typed text="The keys to the cabinet " f={f} at={a2} />
        {["is", "are"].map((w, i) => (
          <span key={w} style={{ position: "absolute", left: 760 + i * 170, top: -70 + i * 0, padding: "6px 22px", borderRadius: 14, fontSize: 52,
            border: `3px solid ${i === 1 ? C.primary : C.negative}`, color: C.text, opacity: fade(f, a2 + 30, 12) * (i === 0 ? 1 - 0.7 * progress(f, ok, 12) : 1),
            translate: `0px ${Math.sin((f + i * 20) / 14) * 6}px` }}>{w} {f > ok ? (i === 1 ? "✓" : "✗") : ""}</span>
        ))}
      </div>
    </div>
  );
});

const FRANCE_FALLBACK: DiceToken[] = [{ text: " Paris", p: 0.6 }, { text: " a", p: 0.1 }, { text: " the", p: 0.08 }, { text: " located", p: 0.04 }, { text: " known", p: 0.03 }];
const S03: React.FC = () => {
  const ep = useEpisode();
  const real = (ep.data["dice_france"]?.data as DiceToken[] | undefined) ?? FRANCE_FALLBACK;
  const Inner = custom((f, at) => (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: font.mono, fontSize: 48, color: C.text, opacity: fade(f, 0, 15) }}>“The capital of France is …”</div>
      <Dice tokens={real.slice(0, 5)} left={560} top={300} width={820} at={at("returns a probability")} chosen={0} />
      <div style={{ position: "absolute", left: 1400, top: 660, fontFamily: font.mono, fontSize: 36, color: C.muted, opacity: fade(f, at("banana"), 12) }}>“banana” ≈ 0</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: font.sans, fontSize: 30, color: C.muted, opacity: fade(f, at("returns a probability") + 30, 12) }}>{ep.data["dice_france"] ? "Qwen3-0.6B · top 5 next tokens" : ""}</div>
    </>
  ));
  return <Inner />;
};

const SHANNON: [string, string][] = [
  ["random letters", "XFOML RXKHRJFFJUJ ZLPWCFWKCYJ"],
  ["letter pairs", "ON IE ANTSOUTINYS ARE T INCTORE ST"],
  ["letter triples", "IN NO IST LAT WHEY CRATICT FROURE BIRS"],
  ["word pairs", "THE HEAD AND IN FRONTAL ATTACK ON AN"],
];
const S04 = custom((f, at) => {
  const cues = [at("Random letters"), at("previous one looked"), at("previous two letters"), at("choosing each word")];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 150, width: 1320, height: 700, borderRadius: 8, background: "#E9E2CF", opacity: 0.08 * fade(f, 0, 15) + 0.0, border: `2px solid ${C.panelBorder}` }} />
      {SHANNON.map(([label, line], i) => (
        <div key={label} style={{ position: "absolute", left: 360, top: 210 + i * 150, opacity: fade(f, cues[i], 12) }}>
          <div style={{ fontSize: 34, color: [C.muted, C.tertiary, C.secondary, C.primary][i] }}>{label}</div>
          <div style={{ marginTop: 8, fontFamily: font.mono, fontSize: 44, letterSpacing: 2, color: C.text }}>
            <Typed text={line} f={f} at={cues[i] + 4} cps={1.4} />
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontSize: size.label + 4, color: C.primary, opacity: fade(f, at("More context"), 12) }}>more context → better predictions</div>
    </div>
  );
});

const HIDDEN = "THE ROOM WAS NOT VERY LIGHT";
const GUESSES = [1, 1, 1, 1, 5, 1, 1, 1, 2, 1, 1, 1, 1, 6, 1, 1, 1, 1, 2, 1, 1, 1, 3, 1, 1, 1, 1]; // illustrative
const S05 = custom((f, at) => {
  const g0 = at("asked them to guess");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.mono }}>
      <div style={{ position: "absolute", left: 180, top: 260, display: "flex", gap: 10 }}>
        {HIDDEN.split("").map((ch, i) => {
          const a = g0 + i * 5;
          return (
            <div key={i} style={{ width: 48, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 48, height: 64, borderRadius: 8, border: `2px solid ${ch === " " ? "transparent" : C.panelBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: C.text }}>
                {f > a ? (ch === " " ? "␣" : ch) : ""}
              </div>
              <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 4, opacity: fade(f, a, 6) }}>
                {Array.from({ length: GUESSES[i] - 1 }).map((_, k) => <div key={k} style={{ width: 24, height: 5, borderRadius: 2, background: C.secondary }} />)}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 180, top: 520, fontFamily: font.sans, fontSize: 30, color: C.muted, opacity: fade(f, g0 + 40, 12) }}>marks = extra guesses (illustrative)</div>
      {f > at("about one bit") - 5 && <Dial value={1} min={0} max={5} at={at("about one bit")} cx={1380} cy={760} r={170} label="bits per letter" />}
      <div style={{ position: "absolute", left: 1170, top: 900, width: 420, textAlign: "center", fontFamily: font.sans, fontSize: 34, color: C.secondary, opacity: fade(f, at("nearly five bits"), 12) }}>random: ≈ 4.75 bits</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const steps = [at("probability of \"the\""), at("of \"cat\" given"), at("of \"sat\" given")];
  const cur = f >= steps[2] ? 3 : f >= steps[1] ? 2 : f >= steps[0] ? 1 : 0;
  const terms = ["P(the)", "P(cat | the)", "P(sat | the cat)"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <TokenTape tokens={["the", "cat", "sat"]} cursor={cur} top={200} at={0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, fontFamily: font.mono, fontSize: 44 }}>
        <span style={{ color: C.text, opacity: fade(f, at("equals"), 12) }}>P(the cat sat) =</span>
        {terms.map((t, i) => (
          <React.Fragment key={t}>
            {i > 0 && <span style={{ color: C.muted, opacity: fade(f, steps[i], 10) }}>×</span>}
            <span style={{ color: cur === i + 1 ? C.secondary : C.primary, opacity: fade(f, steps[i], 12), textShadow: cur === i + 1 ? `0 0 20px ${C.secondary}` : "none" }}>{t}</span>
          </React.Fragment>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: size.label + 6, color: C.secondary, opacity: fade(f, at("equivalently, a next-word predictor"), 12) }}>language model = next-word predictor</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = [at("to score"), at("to generate"), at("good compressor")];
  const gen = ["The", "cat", "sat", "on", "the", "mat"];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {["score", "generate", "compress"].map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 220, width: 480, textAlign: "center", fontSize: size.label + 8, fontWeight: 700, color: [C.primary, C.secondary, C.tertiary][i], opacity: fade(f, a[i], 12) }}>{t}</div>
      ))}
      <div style={{ position: "absolute", left: 180, top: 340, width: 440, opacity: fade(f, a[0] + 10, 12) }}>
        {["recognize speech", "wreck a nice beach"].map((s, i) => (
          <div key={s} style={{ marginBottom: 22, padding: "14px 20px", borderRadius: 14, border: `3px solid ${i === 0 ? C.primary : C.panelBorder}`, boxShadow: i === 0 ? `0 0 24px ${C.primary}55` : "none", fontSize: 36, color: i === 0 ? C.text : C.muted }}>{s} {i === 0 ? "✓" : ""}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 740, top: 360, width: 440, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
        {gen.map((w, i) => <span key={i} style={{ fontFamily: font.mono, fontSize: 40, color: C.text, opacity: fade(f, a[1] + 10 + i * 8, 8) }}>{w}</span>)}
      </div>
      <div style={{ position: "absolute", left: 1300, top: 360, width: 440, opacity: fade(f, a[2], 12) }}>
        <div style={{ height: 34, width: lerp(420, 120, progress(f, a[2] + 15, 30)), borderRadius: 8, background: C.tertiary, margin: "0 auto" }} />
        <div style={{ marginTop: 20, textAlign: "center", fontFamily: font.mono, fontSize: 32, color: C.muted }}>{f > a[2] + 40 ? "0110 1001" : "a long text…"}</div>
      </div>
    </div>
  );
});

const LOGITS = [3.1, 1.2, 0.8, -0.5, -1.4];
const S08 = custom((f, at) => {
  const a1 = at("compute a score"), a2 = at("softmax turns");
  const exps = LOGITS.map((x) => Math.exp(x)); const z = exps.reduce((s, x) => s + x, 0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 230, fontSize: 36, color: C.muted, opacity: fade(f, a1, 12) }}>logits</div>
      {LOGITS.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: 200, top: 300 + i * 90, display: "flex", alignItems: "center", gap: 14, opacity: fade(f, a1 + i * 4, 10) }}>
          <div style={{ width: 90, fontFamily: font.mono, fontSize: 34, color: C.text }}>{x.toFixed(1)}</div>
          <div style={{ position: "relative", width: 260, height: 40 }}>
            <div style={{ position: "absolute", left: 130, top: 0, width: 2, height: 40, background: C.muted }} />
            <div style={{ position: "absolute", left: x >= 0 ? 130 : 130 + x * 40, width: Math.abs(x) * 40, height: 40, borderRadius: 6, background: x >= 0 ? C.muted : C.negative }} />
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 810, top: 450, width: 280, height: 140, borderRadius: 20, border: `4px solid ${C.secondary}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, color: C.text, opacity: fade(f, a2, 12) }}>softmax</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a2, 12) }}>
        <line x1={690} y1={520} x2={800} y2={520} stroke={C.muted} strokeWidth={4} /><line x1={1100} y1={520} x2={1210} y2={520} stroke={C.muted} strokeWidth={4} />
      </svg>
      {exps.map((e, i) => (
        <div key={i} style={{ position: "absolute", left: 1240, top: 300 + i * 90, display: "flex", alignItems: "center", gap: 14, opacity: fade(f, a2 + 20 + i * 4, 10) }}>
          <div style={{ width: lerp(0, 440 * (e / z), progress(f, a2 + 20 + i * 4, 18)), height: 40, borderRadius: 6, background: C.primary }} />
          <div style={{ fontFamily: font.mono, fontSize: 32, color: C.muted }}>{(e / z).toFixed(2)}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 1240, top: 770, fontSize: 34, color: C.primary, opacity: fade(f, at("add up to one"), 12) }}>positive · sum = 1</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: size.label + 4, color: C.secondary, opacity: fade(f, at("the interface is the same"), 12) }}>text in → distribution out</div>
    </div>
  );
});

const S09 = custom((f, at) => {
  const cross = at("It doesn't store");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 260, width: 520, height: 460, opacity: fade(f, 0, 15) * (1 - 0.6 * progress(f, cross + 20, 20)) }}>
        {[0, 1, 2].map((d) => (
          <div key={d} style={{ height: 140, marginBottom: 14, borderRadius: 12, border: `3px solid ${C.panelBorder}`, background: C.panel, display: "flex", alignItems: "center", padding: "0 24px", fontFamily: font.mono, fontSize: 30, color: C.muted }}>
            {["“the cat sat on…”", "“to be or not…”", "“once upon a…”"][d]}
          </div>
        ))}
        <svg width={520} height={460} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={20} y1={20} x2={500} y2={440} stroke={C.negative} strokeWidth={10} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - progress(f, cross, 18))} />
          <line x1={500} y1={20} x2={20} y2={440} stroke={C.negative} strokeWidth={10} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - progress(f, cross + 8, 18))} />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 340, top: 750, fontSize: 36, color: C.negative, opacity: fade(f, cross + 10, 12) }}>✗ lookup table of sentences</div>
      <Dice tokens={FRANCE_FALLBACK} left={1000} top={300} width={720} at={at("computes a distribution")} showP={false} />
      <div style={{ position: "absolute", left: 1000, top: 750, fontSize: 36, color: C.primary, opacity: fade(f, at("computes a distribution") + 20, 12) }}>✓ computed from parameters</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontSize: size.heading - 4, fontWeight: 700, color: C.text, opacity: fade(f, 10, 15) }}>A language model doesn't look up sentences.</div>
    </div>
  );
});

const S11 = notebookWith(() => <SideDice title="GPT-2 small · next token" highlight="Paris" />, { width: 1330 });

export const lmEp01: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s11: S11 },
  keyScene: "s03",
  recapLabels: ["Chain rule: predict the next token", "More context, better predictions", "Text in, the Dice out"],
  citations: { s04: "Shannon, 1948", s05: "Shannon, 1951", s06: "SLP3, Ch. 3", s07: "Shannon, 1948", s11: "Radford et al., 2019" },
  thumbnailWords: "Predict the Next",
};
