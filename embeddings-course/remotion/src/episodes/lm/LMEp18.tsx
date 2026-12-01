// LM 18 · Instruction Tuning and RLHF
// s11's template is the real Qwen3 output (handson panel 1); s12 uses the panel's own numbers.
// s04/s08 charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, pipeline, progress, statement } from "../../templates";
import { Loop } from "../../motifs";
import { font, size } from "../../style";

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 760, padding: 26, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, 6, 12) }}>
      <div style={{ fontFamily: font.mono, fontSize: 36, color: C.text }}>What is the capital of France?</div>
      <div style={{ fontFamily: font.mono, fontSize: 36, color: C.muted, marginTop: 16, opacity: fade(f, at("may continue"), 12) }}>What is the capital of Germany?</div>
      <div style={{ fontFamily: font.mono, fontSize: 36, color: C.muted, opacity: fade(f, at("may continue") + 15, 12) }}>What is the capital of Italy? …</div>
      <div style={{ marginTop: 20, fontSize: 30, color: C.secondary, opacity: fade(f, at("may continue"), 12) }}>base model</div>
    </div>
    <div style={{ position: "absolute", left: 1100, top: 260, padding: "24px 34px", borderRadius: "28px 28px 6px 28px", background: `${C.primary}22`, border: `3px solid ${C.primary}`, fontSize: 44, color: C.text, opacity: fade(f, at("continue the text"), 12) }}>Paris.</div>
    <div style={{ position: "absolute", left: 1100, top: 380, fontSize: 30, color: C.primary, opacity: fade(f, at("continue the text"), 12) }}>assistant</div>
    <div style={{ position: "absolute", left: 160, top: 700, fontSize: 36, color: C.text, opacity: fade(f, at("On the web"), 12) }}>on the web, a question is often followed by another question</div>
  </div>
));

const S03 = pipeline([
  { text: "pretraining · trillions of tokens", at: "Pretraining, which" }, { text: "supervised fine-tuning", at: "supervised fine-tuning on examples" }, { text: "preference tuning", at: "tuning on human preferences", color: C.secondary },
], { notes: [{ text: "📖 → 💬", at: "changes how the model", size: 70 }] });

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Translate this sentence to French: …", "Is this review positive or negative? …", "Summarize the article: …", "Answer the question: …"].map((t, i) => (
      <div key={t} style={{ position: "absolute", left: 160, top: 220 + i * 100, padding: "14px 22px", borderRadius: 12, border: `2px solid ${C.panelBorder}`, background: C.panel, fontFamily: font.mono, fontSize: 30, color: C.text, opacity: fade(f, at("rewrote every example") + i * 6, 10) }}>{t}</div>
    ))}
    {[["GPT-3 zero-shot", 0.45, C.muted], ["FLAN zero-shot", 0.65, C.primary]].map(([l, v, c], i) => (
      <React.Fragment key={l as string}>
        <div style={{ position: "absolute", left: 1200 + i * 260, top: 820 - 500 * (v as number), width: 160, height: lerp(0, 500 * (v as number), progress(f, at("beat zero-shot") + i * 8, 18)), borderRadius: "10px 10px 0 0", background: c as string }} />
        <div style={{ position: "absolute", left: 1170 + i * 260, top: 840, width: 220, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, at("beat zero-shot"), 12) }}>{l}</div>
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", left: 1160, top: 900, fontSize: 30, color: C.secondary, opacity: fade(f, at("beat zero-shot"), 12) }}>FLAN better on 20 of 25 datasets</div>
  </div>
));

const S05 = custom((f, at) => {
  const toks: [string, boolean, boolean][] = [["<|im_start|>user", false, true], ["What is the capital of France?", false, false], ["<|im_end|>", false, true], ["<|im_start|>assistant", false, true], ["Paris.", true, false], ["<|im_end|>", true, true]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 300, width: 1600, display: "flex", flexWrap: "wrap", gap: 14 }}>
        {toks.map(([t, asst, special], i) => <div key={i} style={{ padding: "14px 20px", borderRadius: 10, border: `3px solid ${special ? C.secondary : asst ? C.primary : C.panelBorder}`, background: asst && f > at("loss is usually") ? `${C.primary}33` : C.panel, fontFamily: font.mono, fontSize: 34, color: asst ? C.text : C.muted, opacity: fade(f, at("chat template") + i * 6, 10) }}>{t}</div>)}
      </div>
      <div style={{ position: "absolute", left: 160, top: 560, fontSize: 38, color: C.primary, opacity: fade(f, at("loss is usually"), 12) }}>loss only on assistant tokens</div>
    </div>
  );
});

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Answer A", "Answer B"].map((t, i) => <div key={t} style={{ position: "absolute", left: 200 + i * 420, top: 260, width: 360, height: 300, borderRadius: 16, border: `3px solid ${i && f > at("comparing two answers") + 20 ? C.primary : C.panelBorder}`, background: C.panel, padding: 24, fontSize: 36, color: C.text, opacity: fade(f, at("comparing two answers") + i * 6, 10) }}>{t} {i && f > at("comparing two answers") + 20 ? "✓" : ""}</div>)}
    <div style={{ position: "absolute", left: 200, top: 600, fontFamily: font.mono, fontSize: 40, color: C.secondary, opacity: fade(f, at("comparing two answers"), 12) }}>comparisons: {Math.round(lerp(0, 900, progress(f, at("comparing two answers"), 120)))}</div>
    <div style={{ position: "absolute", left: 1300, top: 360, fontSize: 120, opacity: fade(f, at("backflips"), 12), transform: `rotate(${(f * 6) % 360}deg)` }}>🤸</div>
    <div style={{ position: "absolute", left: 1220, top: 560, fontSize: 32, color: C.text, opacity: fade(f, at("backflips"), 12) }}>learned from comparisons alone</div>
  </div>
));

const S07 = custom((f, at) => {
  const p = [at("Step one"), at("Step two"), at("Step three")];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {[["1 · demonstrations", "→ SFT model"], ["2 · rankings", "→ reward model"], ["3 · write, score, update", "PPO on a KL leash"]].map(([t, s], i) => (
        <div key={t} style={{ position: "absolute", left: 140 + i * 570, top: 200, width: 520, padding: 28, borderRadius: 16, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, p[i], 12) }}>
          <div style={{ fontSize: 38, fontWeight: 700, color: C.text }}>{t}</div><div style={{ fontSize: 32, color: C.muted, marginTop: 10 }}>{s}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 140, top: 460, fontFamily: font.mono, fontSize: 40, color: C.secondary, opacity: fade(f, at("Bradley"), 12) }}>P(A ≻ B) = σ(r(A) − r(B))</div>
      <div style={{ position: "absolute", inset: 0, opacity: fade(f, p[2], 12) }}><Loop labels={["generate", "judge", "update"]} active={Math.floor(f / 20) % 3} cx={1420} cy={600} r={120} fontSize={30} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("The headline result"), 12) }}>1.3B InstructGPT preferred over 175B GPT-3</div>
    </div>
  );
});

const S08 = custom((f, at) => {
  const a = at("measured it");
  const X = (x: number) => 260 + x * 1100;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a, 12) }}>
        <line x1={260} y1={800} x2={1360} y2={800} stroke={C.muted} strokeWidth={3} />
        <polyline points={Array.from({ length: 40 }, (_, i) => `${X(i / 39)},${800 - 480 * Math.sqrt(i / 39)}`).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
        <polyline points={Array.from({ length: 40 }, (_, i) => { const x = i / 39; return `${X(x)},${800 - 600 * x * Math.exp(-2.2 * x)}`; }).join(" ")} fill="none" stroke={C.primary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 1180, top: 300, fontSize: 32, color: C.secondary, opacity: fade(f, a, 12) }}>proxy reward</div>
      <div style={{ position: "absolute", left: 600, top: 560, fontSize: 32, color: C.primary, opacity: fade(f, a, 12) }}>gold (true) reward</div>
      <div style={{ position: "absolute", left: 260, top: 820, fontSize: 30, color: C.muted, opacity: fade(f, a, 12) }}>distance from the start (KL) → (schematic)</div>
      <div style={{ position: "absolute", left: 1480, top: 300, width: 80, height: lerp(100, 480, progress(f, at("longer answers"), 40)), background: C.tertiary, borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 1440, top: 820, width: 200, textAlign: "center", fontSize: 30, color: C.tertiary, opacity: fade(f, at("longer answers"), 12) }}>answer length</div>
    </div>
  );
});

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["reward model", "value model", "sampling loop"].map((t, i) => <div key={t} style={{ position: "absolute", left: 200 + i * 340, top: 260, padding: "18px 26px", borderRadius: 14, border: `3px solid ${C.muted}`, fontSize: 34, color: C.muted, opacity: fade(f, at("complicated"), 12) * (1 - fade(f, at("found a shortcut") + i * 8, 12)) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: font.mono, fontSize: 38, color: C.secondary, opacity: fade(f, at("found a shortcut") + 30, 12) }}>raise log π(chosen) − log π_ref(chosen)</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 550, textAlign: "center", fontFamily: font.mono, fontSize: 38, color: C.tertiary, opacity: fade(f, at("found a shortcut") + 40, 12) }}>lower the same for rejected</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 40, color: C.primary, opacity: fade(f, at("found a shortcut") + 50, 12) }}>DPO: one loss on preference pairs</div>
  </div>
));

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading - 6, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Post-training shapes behavior more than knowledge.</div>
    <div style={{ position: "absolute", left: 500, top: 700, width: 80, height: 40, background: C.primary, borderRadius: 6, opacity: fade(f, at("a thousand carefully"), 12) }} />
    <div style={{ position: "absolute", left: 440, top: 760, width: 200, textAlign: "center", fontSize: 32, color: C.primary, opacity: fade(f, at("a thousand carefully"), 12) }}>1,000 examples</div>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, 10, 12) }}><path d="M 900 740 L 1250 300 L 1600 740 Z" fill={`${C.muted}55`} /></svg>
    <div style={{ position: "absolute", left: 1050, top: 760, width: 400, textAlign: "center", fontSize: 32, color: C.muted, opacity: fade(f, 10, 12) }}>pretraining text</div>
  </div>
));

const SideTemplate = custom((f, at) => <div style={{ position: "absolute", left: 1250, top: 300, width: 620, fontFamily: font.sans, fontSize: 34, color: C.secondary, opacity: fade(f, at("Special tokens"), 12) }}>special tokens mark each turn and speaker; the text ends by opening the assistant's turn</div>);
const S11 = notebookWith(SideTemplate, { width: 1150 });

const S12 = notebookWith(custom((f, at) => {
  const a = at("Yes: from about");
  return (
    <div style={{ position: "absolute", left: 1250, top: 220, width: 620, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
      {[["chosen", -12, -10, C.primary], ["rejected", -11, -14, C.negative]].map(([l, r, p, c], i) => (
        <div key={l as string} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 32, color: C.text }}>{l}: {r} → {p}</div>
          <div style={{ marginTop: 8, height: 36, width: lerp(30 * (15 + (r as number)), 30 * (15 + (p as number)), progress(f, a + i * 8, 20)), borderRadius: 8, background: c as string }} />
        </div>
      ))}
      <div style={{ fontFamily: font.mono, fontSize: 40, color: C.secondary }}>loss {lerp(0.69, 0.47, progress(f, a + 20, 25)).toFixed(2)}</div>
    </div>
  );
}), { width: 1150 });

export const lmEp18: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12 },
  keyScene: "s07",
  recapLabels: ["Instructions and chat templates", "RLHF: reward model on a KL leash", "DPO: preferences without RL"],
  citations: { s04: ["Wei et al., 2022 (FLAN)", "Sanh et al., 2022"], s05: "SLP3, Ch. 8", s06: ["Christiano et al., 2017", "Stiennon et al., 2020"], s07: ["Ouyang et al., 2022", "Schulman et al., 2017"], s08: ["Gao et al., 2023", "Singhal et al., 2024"], s09: "Rafailov et al., 2023", s10: "Zhou et al., 2023 (LIMA)" },
  thumbnailWords: "Becoming an Assistant",
};
void statement;
