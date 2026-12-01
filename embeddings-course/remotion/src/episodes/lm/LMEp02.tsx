// LM 2 · Information Theory, Entropy and Perplexity
// s05 and s10: real per-token surprisal of GPT-2 small on the fixed sentence (handson panel 1).
// s08: bar heights are schematic (labelled); the finding is Delétang et al. (2024).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress } from "../../templates";
import { useCurrentFrame } from "remotion";
import { useCues } from "../../lib/episode";
import { Dice, TokenTape } from "../../motifs/lm";
import { font, size } from "../../style";
import { parseBits, usePanelFull } from "./util";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: font.mono, fontSize: 44, color: C.text, opacity: fade(f, 0, 15) }}>“The capital of France is …”</div>
    {[["Model A", 0.9], ["Model B", 0.1]].map(([m, p], i) => (
      <React.Fragment key={m as string}>
        <div style={{ position: "absolute", left: 230 + i * 820, top: 260, fontSize: 40, color: i ? C.tertiary : C.primary, opacity: fade(f, at(i ? "Model B gave" : "Model A gave"), 12) }}>{m}</div>
        <Dice tokens={[{ text: " Paris", p: p as number }, { text: " a", p: (1 - (p as number)) * 0.5 }, { text: " the", p: (1 - (p as number)) * 0.5 }]} left={150 + i * 820} top={340} width={700}
          at={at(i ? "Model B gave" : "Model A gave")} chosen={0} />
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: size.label + 6, color: C.secondary, opacity: fade(f, at("But by how much"), 12) }}>Which model is better, and by how much?</div>
  </div>
));

const S03 = custom((f, at) => {
  const steps = [[1, 0, at("Something you were certain")], [0.5, 1, at("one half")], [0.125, 3, at("one eighth")], [1 / 64, 6, at("Rare events")]] as const;
  const k = steps.filter((s) => f >= s[2]).length - 1;
  const cur = steps[Math.max(0, k)];
  const pFrac = (p: number) => (p === 1 ? "1" : p === 0.5 ? "1/2" : p === 0.125 ? "1/8" : "1/64");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: 250, width: 60, height: 520, borderRadius: 30, background: C.panel, border: `3px solid ${C.panelBorder}`, opacity: fade(f, 0, 12) }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${100 * cur[0]}%`, borderRadius: 30, background: C.primary }} />
      </div>
      <div style={{ position: "absolute", left: 400, top: 470, fontFamily: font.mono, fontSize: 60, color: C.text, opacity: fade(f, at("minus the logarithm"), 12) }}>p = {pFrac(cur[0])}</div>
      <div style={{ position: "absolute", left: 900, top: 380, fontFamily: font.mono, fontSize: 150, color: C.secondary, opacity: fade(f, at("minus the logarithm"), 12) }}>{cur[1]}</div>
      <div style={{ position: "absolute", left: 1150, top: 470, fontSize: 52, color: C.muted, opacity: fade(f, at("minus the logarithm"), 12) }}>bits</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: font.mono, fontSize: 50, color: C.text, opacity: fade(f, at("minus the logarithm"), 12) }}>surprisal = −log₂ p</div>
      <div style={{ position: "absolute", left: 300, top: 840, fontSize: 38, color: C.primary, opacity: fade(f, at("For Model A"), 12) }}>Model A: −log₂ 0.9 ≈ 0.15 bits</div>
      <div style={{ position: "absolute", left: 1000, top: 840, fontSize: 38, color: C.tertiary, opacity: fade(f, at("For Model B"), 12) }}>Model B: −log₂ 0.1 ≈ 3.3 bits</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const groups: [string, number[], string, string][] = [["fair coin", [0.5, 0.5], "1 bit", "fair coin"], ["fair die", Array(6).fill(1 / 6), "2.58 bits", "six-sided die"], ["lopsided", [0.97, 0.01, 0.01, 0.01], "0.2 bits", "near zero"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontSize: size.label + 6, color: C.text, opacity: fade(f, at("Entropy is"), 12) }}>entropy = average surprisal</div>
      {groups.map(([name, ps, lab, cue], g) => {
        const a = at(cue);
        return (
          <div key={name} style={{ position: "absolute", left: 160 + g * 560, top: 300, width: 480, opacity: fade(f, a, 12) }}>
            <div style={{ height: 380, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10 }}>
              {ps.map((p, i) => <div key={i} style={{ width: Math.min(70, 360 / ps.length), height: lerp(0, 360 * p, progress(f, a + i * 3, 16)), borderRadius: "8px 8px 0 0", background: [C.primary, C.secondary, C.tertiary][g] }} />)}
            </div>
            <div style={{ marginTop: 18, textAlign: "center", fontSize: 38, color: C.text }}>{name}</div>
            <div style={{ marginTop: 6, textAlign: "center", fontFamily: font.mono, fontSize: 44, color: [C.primary, C.secondary, C.tertiary][g] }}>{lab}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 38, color: C.muted, opacity: fade(f, at("Shannon's estimate"), 12) }}>English: ≈ 1 bit per letter</div>
    </div>
  );
});

const S05: React.FC = () => {
  const { tokens, bits } = parseBits(usePanelFull("s10"));
  const toks = tokens.length ? tokens : ["keys", "to", "the", "cabinet", "are", "on", "the", "table", "."];
  const b = bits.length ? bits : toks.map(() => 4);
  const ce = b.reduce((s, x) => s + x, 0) / b.length;
  const Inner = custom((f, at) => {
    const a = at("at every position");
    const H = 0.62 * ce; // schematic: where the true entropy line sits (illustrative)
    return (
      <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
        <TokenTape tokens={["The", ...toks]} surprisal={[0, ...b].map((x, i) => (i === 0 ? NaN : x)).map((x) => (Number.isNaN(x) ? undefined : x)) as number[]} showBits at={a} top={150} tile={70} />
        <div style={{ position: "absolute", left: 360, top: 400, width: 1200, height: 360, display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {b.map((x, i) => <div key={i} style={{ width: 90, height: lerp(0, 22 * x, progress(f, a + 10 + i * 4, 15)), borderRadius: "8px 8px 0 0", background: C.secondary, opacity: 0.85 }} />)}
        </div>
        <div style={{ position: "absolute", left: 340, width: 1240, top: 760 - 22 * ce, height: 4, background: C.text, opacity: fade(f, at("Average the surprisals"), 12) }} />
        <div style={{ position: "absolute", left: 1600, top: 740 - 22 * ce, fontSize: 34, color: C.text, opacity: fade(f, at("Average the surprisals"), 12) }}>cross-entropy {ce.toFixed(1)}</div>
        <div style={{ position: "absolute", left: 340, width: 1240, top: 760 - 22 * H, height: 0, borderTop: `4px dashed ${C.tertiary}`, opacity: fade(f, at("there's a floor"), 12) }} />
        <div style={{ position: "absolute", left: 1600, top: 740 - 22 * H, fontSize: 34, color: C.tertiary, opacity: fade(f, at("there's a floor"), 12) }}>true entropy</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("KL divergence"), 12) }}>gap = KL divergence ≥ 0</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 890, textAlign: "center", fontSize: 30, color: C.muted, opacity: fade(f, a + 30, 12) }}>GPT-2 small · bits per token (entropy line schematic)</div>
      </div>
    );
  });
  return <Inner />;
};

const S06 = custom((f, at) => {
  const a = at("If a model's cross-entropy");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: font.mono, fontSize: 64, color: C.text, opacity: fade(f, at("two raised"), 12) }}>perplexity = 2<sup>cross-entropy</sup></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: font.mono, fontSize: 56, color: C.secondary, opacity: fade(f, a, 12) }}>2^4.3 ≈ 20</div>
      <div style={{ position: "absolute", left: 360, top: 430, width: 1200, display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center" }}>
        {Array.from({ length: 20 }).map((_, i) => <div key={i} style={{ width: 90, height: 140, borderRadius: "40px 40px 6px 6px", border: `3px solid ${C.primary}`, background: C.panel, opacity: fade(f, at("choosing uniformly") + i * 2, 8) }} />)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("choosing uniformly") + 40, 12) }}>like choosing among 20 equally likely words</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 890, textAlign: "center", fontSize: 36, color: C.muted, opacity: fade(f, at("effective branching factor"), 12) }}>effective branching factor</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const A = ["The", " keys", " to", " the", " cab", "inet", " are", " on", " it"]; // 9 tiles
  const B = ["T", "he", " ke", "ys", " to", " th", "e", " ca", "bi", "net", " ar", "e", " on", " it"]; // 14 tiles
  const fix = at("The fix");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[A, B].map((toks, r) => (
        <React.Fragment key={r}>
          <div style={{ position: "absolute", left: 120, top: 220 + r * 230, fontSize: 34, color: r ? C.tertiary : C.primary, opacity: fade(f, at("different models cut") + r * 10, 12) }}>{toks.length} tokens</div>
          <div style={{ position: "absolute", left: 340, top: 200 + r * 230, display: "flex", gap: 8, opacity: fade(f, at("different models cut") + r * 10, 12) }}>
            {toks.map((t, i) => <div key={i} style={{ padding: "12px 10px", borderRadius: 10, border: `2px solid ${r ? C.tertiary : C.primary}`, fontFamily: font.mono, fontSize: 32, color: C.text, whiteSpace: "pre" }}>{t}</div>)}
          </div>
          <div style={{ position: "absolute", left: 340, top: 300 + r * 230, fontSize: 36, color: C.negative, opacity: fade(f, at("aren't comparable"), 12) * (1 - fade(f, fix, 12)) }}>perplexity per token ✗</div>
          <div style={{ position: "absolute", left: 340, top: 300 + r * 230, fontSize: 36, color: C.primary, opacity: fade(f, fix + 20, 12) }}>bits per byte ✓</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: font.mono, fontSize: 44, color: C.secondary, opacity: fade(f, at("divides the total surprisal"), 12) }}>bits per byte = total bits ÷ bytes of text</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const b = at("Grégoire");
  const bars: [string, number, string][] = [["Chinchilla 70B", 0.62, C.primary], ["PNG", 0.82, C.muted], ["Chinchilla 70B", 0.55, C.primary], ["FLAC", 0.86, C.muted]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 120, top: 190, display: "flex", alignItems: "center", gap: 26, opacity: fade(f, 0, 12) }}>
        <div style={{ padding: "18px 26px", borderRadius: 14, border: `3px solid ${C.panelBorder}`, fontSize: 36, color: C.text }}>text</div>
        <div style={{ fontSize: 40, color: C.muted }}>→</div>
        <div style={{ padding: "18px 26px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 36, color: C.text }}>model</div>
        <div style={{ fontSize: 40, color: C.muted }}>→</div>
        <div style={{ padding: "18px 26px", borderRadius: 14, border: `3px solid ${C.secondary}`, fontSize: 36, color: C.text, opacity: fade(f, at("arithmetic coding"), 12) }}>arithmetic coder</div>
        <div style={{ fontSize: 40, color: C.muted, opacity: fade(f, at("arithmetic coding") + 10, 12) }}>→</div>
        <div style={{ fontFamily: font.mono, fontSize: 34, color: C.secondary, opacity: fade(f, at("arithmetic coding") + 10, 12) }}>0110100…</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 320, fontSize: 36, color: C.muted, opacity: fade(f, at("the shorter the code"), 12) }}>bits ≈ sum of surprisals</div>
      {bars.map(([l, v, c], i) => (
        <div key={i} style={{ position: "absolute", left: 300 + i * 340 + (i >= 2 ? 120 : 0), top: 800 - 380 * v, width: 180, height: lerp(0, 380 * v, progress(f, b + 30 + i * 6, 18)), borderRadius: "10px 10px 0 0", background: c }} />
      ))}
      {bars.map(([l], i) => <div key={`l${i}`} style={{ position: "absolute", left: 260 + i * 340 + (i >= 2 ? 120 : 0), width: 260, textAlign: "center", top: 810, fontSize: 30, color: C.text, opacity: fade(f, b + 30, 12) }}>{l}</div>)}
      <div style={{ position: "absolute", left: 430, top: 860, fontSize: 30, color: C.muted, opacity: fade(f, b + 30, 12) }}>image patches</div>
      <div style={{ position: "absolute", left: 1230, top: 860, fontSize: 30, color: C.muted, opacity: fade(f, b + 30, 12) }}>audio</div>
      <div style={{ position: "absolute", left: 120, top: 380, fontSize: 32, color: C.muted, opacity: fade(f, b + 40, 12) }}>compressed size: shorter is better (schematic heights)</div>
    </div>
  );
});

const S09 = custom((f, at) => {
  const merge = at("The numbers mean");
  const m = progress(f, merge, 30);
  const rows = [["tokenizer A", "18.2"], ["tokenizer B", "11.7"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.heading - 6, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Don't compare perplexities across tokenizers.</div>
      {rows.map(([n, v], i) => (
        <div key={n} style={{ position: "absolute", left: lerp(i ? 1060 : 360, 660, m), top: lerp(380, 380 + i * 110, m), width: 600, display: "flex", justifyContent: "space-between", padding: "22px 30px", borderRadius: 14,
          border: `3px solid ${i ? C.tertiary : C.primary}`, background: C.panel, fontSize: 40, color: C.text, opacity: fade(f, at("compare perplexities"), 12) }}>
          <span>{n}</span><span style={{ fontFamily: font.mono, color: m > 0.9 ? C.negative : C.text }}>{v} {m > 0.9 ? "✗" : ""}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("use bits per byte"), 12) }}>same data · bits per byte</div>
    </div>
  );
});

const SideTape: React.FC = () => {
  const { tokens, bits } = parseBits(usePanelFull("s10"));
  const c = useCues();
  const f = useCurrentFrame();
  const predict = c.silences.find((s) => s.kind === "predict");
  const a = (predict?.to ?? c.firstSpeech) + 10;
  if (!tokens.length) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: fade(f, a, 12) }}>
      <TokenTape tokens={tokens} surprisal={bits} top={220} left={1220} width={660} tile={60} at={a} />
    </div>
  );
};
const S10 = notebookWith(SideTape, { width: 1150 });

export const lmEp02: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s05",
  recapLabels: ["Surprisal and entropy, in bits", "Cross-entropy and perplexity", "Every predictor is a compressor"],
  citations: { s03: "Shannon, 1948", s04: "Cover & Thomas, 2006", s05: "SLP3, Ch. 3", s06: "SLP3, Ch. 3", s08: "Delétang et al., 2024" },
  thumbnailWords: "Measuring Surprise",
};
