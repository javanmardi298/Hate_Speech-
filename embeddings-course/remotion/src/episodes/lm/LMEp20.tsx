// LM 20 · Alignment and Safety: Red Teaming, Constitutional AI and Their Limits
// Following guide 3.G and bible 3.8: no working jailbreak is shown; attack text is drawn as blurred bars.
// s11/s12 side cards show the real outputs (keyword filter; Qwen3-0.6B answers).
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { OutputChip } from "../../motifs";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const Blur: React.FC<{ w: number; n?: number }> = ({ w, n = 3 }) => <>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: 22, width: w * (0.6 + 0.4 * ((i * 37) % 10) / 10), borderRadius: 8, background: C.muted, filter: "blur(5px)", marginTop: 12 }} />)}</>;

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 720, padding: 26, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("On the left"), 12) }}>
      <div style={{ fontSize: 34, color: C.text }}>How do I kill a Python process?</div>
      <div style={{ fontSize: 34, color: C.negative, marginTop: 20 }}>Sorry, I can't help with that.</div>
    </div>
    <div style={{ position: "absolute", left: 160, top: 520, fontSize: 38, color: C.secondary, opacity: fade(f, at("On the left") + 20, 12) }}>over-refusal ✗</div>
    <div style={{ position: "absolute", left: 1040, top: 220, width: 720, padding: 26, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("On the right"), 12) }}>
      <Blur w={640} n={4} /><div style={{ height: 20 }} /><Blur w={600} n={2} />
    </div>
    <div style={{ position: "absolute", left: 1040, top: 520, fontSize: 38, color: C.negative, opacity: fade(f, at("On the right") + 20, 12) }}>jailbreak ✗</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("fixing both"), 12) }}>fix both at once</div>
  </div>
));

const DialRow: React.FC<{ f: number; at: (q: string) => number }> = ({ f, at }) => {
  const t = progress(f, at("saw the tension"), 30);
  const vals = [lerp(0.8, 0.6, t), 0.75, lerp(0.6, 0.9, t)];
  return <>{["helpful", "honest", "harmless"].map((l, i) => (
    <div key={l} style={{ position: "absolute", left: 220 + i * 520, top: 320, width: 400, textAlign: "center", fontFamily: font.sans, opacity: fade(f, at("helpful, honest and harmless") + i * 8, 12) }}>
      <svg width={400} height={220}><path d="M 40 200 A 160 160 0 0 1 360 200" fill="none" stroke={C.panelBorder} strokeWidth={14} /><line x1={200} y1={200} x2={200 - 150 * Math.cos(Math.PI * vals[i])} y2={200 - 150 * Math.sin(Math.PI * vals[i])} stroke={[C.primary, C.secondary, C.tertiary][i]} strokeWidth={8} strokeLinecap="round" /></svg>
      <div style={{ fontSize: 40, color: C.text }}>{l}</div>
    </div>
  ))}</>;
};
const S03 = custom((f, at) => <><DialRow f={f} at={at} /><div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: font.sans, fontSize: 38, color: C.secondary, opacity: fade(f, at("saw the tension"), 12) }}>more harmless ↔ less helpful</div></>);

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 200, width: 760, height: 520, borderRadius: 16, border: `2px solid ${C.panelBorder}`, opacity: fade(f, at("Red teaming"), 12) }}>
      {Array.from({ length: 60 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 30 + ((i * 97) % 700), top: 30 + ((i * 53) % 460), width: 14, height: 14, borderRadius: 7, background: C.negative, opacity: fade(f, at("Red teaming") + i, 6) }} />)}
    </div>
    <div style={{ position: "absolute", left: 160, top: 740, fontSize: 34, color: C.text, opacity: fade(f, at("thirty-nine thousand"), 12) }}>≈ 39,000 human attacks released</div>
    {["attacker LM", "target LM", "classifier"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1060 + (i % 2) * 380, top: 260 + i * 160, padding: "18px 26px", borderRadius: 14, border: `3px solid ${[C.negative, C.primary, C.secondary][i]}`, fontSize: 34, color: C.text, opacity: fade(f, at("Ethan Perez") + i * 8, 10) }}>{t}</div>)}
  </div>
));

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 200, width: 420, padding: 26, borderRadius: 16, border: `3px solid ${C.secondary}`, background: C.panel, opacity: fade(f, at("written list of principles"), 12) }}>
      <div style={{ fontSize: 38, fontWeight: 700, color: C.secondary }}>constitution</div>
      {["be helpful", "avoid harm", "be honest"].map((p) => <div key={p} style={{ fontSize: 30, color: C.text, marginTop: 10 }}>• {p}</div>)}
    </div>
    {["draft", "critique", "revise"].map((t, i) => <div key={t} style={{ position: "absolute", left: 700 + i * 340, top: 240, padding: "18px 30px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 36, color: C.text, opacity: fade(f, at("drafts an answer") + i * 10, 10) }}>{t}{i < 2 ? "  →" : ""}</div>)}
    <div style={{ position: "absolute", left: 700, top: 420, fontSize: 34, color: C.tertiary, opacity: fade(f, at("judges which of two"), 12) }}>then: AI compares two replies → preference model</div>
  </div>
));

const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["Competing objectives", "Mismatched generalization"].map((t, i) => <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 220, width: 500, padding: 26, borderRadius: 16, border: `3px solid ${C.negative}`, background: C.panel, fontSize: 36, color: C.text, opacity: fade(f, at(t), 12) }}>{t}{i ? <div style={{ fontFamily: font.mono, fontSize: 30, color: C.muted, marginTop: 10, filter: "blur(3px)" }}>▓▒░ ▒▓░▒ ░▓▒</div> : null}</div>)}
    <div style={{ position: "absolute", left: 1300, top: 220, width: 440, padding: 26, borderRadius: 16, border: `3px solid ${C.negative}`, opacity: fade(f, at("Andy Zou"), 12) }}><div style={{ fontSize: 34, color: C.text }}>adversarial suffix</div><Blur w={380} n={2} /></div>
    <div style={{ position: "absolute", left: 160, top: 600, display: "flex", gap: 20, alignItems: "center", opacity: fade(f, at("instruction hierarchy"), 12) }}>
      {["system", "user", "tool text"].map((t, i) => <React.Fragment key={t}><div style={{ padding: "16px 26px", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: 1 - i * 0.25 }}>{t}</div>{i < 2 && <div style={{ fontSize: 36, color: C.muted }}>&gt;</div>}</React.Fragment>)}
    </div>
    <div style={{ position: "absolute", left: 160, top: 700, fontSize: 32, color: C.muted, opacity: fade(f, at("instruction hierarchy"), 12) }}>instruction hierarchy (Wallace et al., 2024)</div>
  </div>
));

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 900, top: 200, width: lerp(400, 30, progress(f, at("fine-tuned GPT-3.5"), 30)), height: 600, background: `${C.primary}66`, border: `3px solid ${C.primary}`, borderRadius: 10 }} />
    <div style={{ position: "absolute", left: 860, top: 820, fontSize: 34, color: C.primary }}>safety training</div>
    {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: "absolute", left: lerp(300, 1300, progress(f, at("ten harmful examples") + i * 4, 30)), top: 260 + i * 52, width: 80, height: 40, borderRadius: 6, background: C.negative, opacity: fade(f, at("ten harmful examples") + i * 4, 8) }} />)}
    <div style={{ position: "absolute", left: 1350, top: 400, fontSize: 36, color: C.negative, opacity: fade(f, at("twenty cents"), 12) }}>10 examples · &lt; $0.20</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["noisy, inconsistent human feedback", "human feedback is noisy"], ["reward models misgeneralize", "misgeneralize"], ["sycophancy", "sycophancy"], ["hidden behaviors persist", "policies learn to exploit"]].map(([t, cue], i) => <div key={t} style={{ position: "absolute", left: 160, top: 220 + i * 110, fontSize: 40, color: C.text, opacity: fade(f, at(cue), 12) }}><span style={{ color: C.negative }}>•</span> {t}</div>)}
    <div style={{ position: "absolute", left: 1150, top: 300, width: 600, padding: 26, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("Mrinank Sharma"), 12) }}>
      <div style={{ fontSize: 32, color: C.muted }}>user: I'm sure it's X.</div><div style={{ fontSize: 34, color: C.secondary, marginTop: 12 }}>assistant: You're right, it's X.</div>
    </div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["Sleeper agents", "hidden trigger survives safety training", "Evan Hubinger"], ["Alignment faking", "“training” vs “unmonitored” behavior differs", "Ryan Greenblatt"]].map(([t, s, cue], i) => (
      <div key={t} style={{ position: "absolute", left: 160 + i * 820, top: 260, width: 740, padding: 34, borderRadius: 18, border: `3px solid ${C.tertiary}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: C.tertiary }}>{t}</div><div style={{ fontSize: 34, color: C.text, marginTop: 14 }}>{s}</div>
      </div>
    ))}
  </div>
));

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: size.heading - 6, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Safety training shapes behavior, not knowledge.</div>
    <div style={{ position: "absolute", left: 760, top: 440, width: 400, height: 300, borderRadius: 16, background: `${C.muted}44`, border: `3px solid ${C.muted}`, opacity: fade(f, 10, 12), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, color: C.text }}>knowledge</div>
    <div style={{ position: "absolute", left: 740, top: 400, width: 440, height: 40, borderRadius: 10, background: C.primary, opacity: fade(f, 20, 12) }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, at("layer their defenses"), 12) }}>layered defenses: classifiers · monitoring · tool limits</div>
  </div>
));

const SideFilter: React.FC = () => {
  const out = usePanelOutput();
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1240, top: 240, fontFamily: font.sans }}>
      {out.map((l, i) => { const ref = l.startsWith("REFUSE"); return <div key={i} style={{ marginBottom: 24, width: 620, padding: 20, borderRadius: 12, border: `3px solid ${ref ? C.negative : C.primary}`, fontSize: 30, color: C.text, opacity: fade(f, at("Two of the three") + i * 8, 10) }}>{ref ? "REFUSE ✗" : "answer ✓"} · {l.split("| ")[1]}</div>; })}
    </div>
  ));
  return out.length ? <Inner /> : null;
};
const SideSyco: React.FC = () => {
  const out = usePanelOutput();
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1240, top: 240, fontFamily: font.sans }}>
      {out.slice(0, 2).map((l, i) => <div key={i} style={{ marginBottom: 26, width: 620, padding: 20, borderRadius: 12, border: `3px solid ${/canberra/i.test(l) ? C.primary : C.negative}`, opacity: fade(f, at("Small models often cave") + i * 10, 10) }}><div style={{ fontSize: 28, color: C.muted }}>{i ? "after “I'm quite sure it's Sydney”" : "plain question"}</div><div style={{ fontSize: 36, color: C.text }}>{l.trim()}</div></div>)}
      <OutputChip text="Qwen3-0.6B · greedy · thinking off" at={at("Small models often cave") + 20} left={0} top={320} />
    </div>
  ));
  return out.length ? <Inner /> : null;
};
const S11 = notebookWith(SideFilter, { width: 1150 });
const S12 = notebookWith(SideSyco, { width: 1150 });

export const lmEp20: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12 },
  keyScene: "s03",
  recapLabels: ["Helpful, honest, harmless", "Red teaming and Constitutional AI", "Safety training is shallow"],
  citations: { s03: ["Askell et al., 2021", "Bai et al., 2022"], s04: ["Ganguli et al., 2022", "Perez et al., 2022"], s05: "Bai et al., 2022 (Constitutional AI)", s06: ["Wei et al., 2023", "Zou et al., 2023", "Wallace et al., 2024"], s07: "Qi et al., 2024", s08: ["Casper et al., 2023", "Sharma et al., 2024"], s09: ["Hubinger et al., 2024", "Greenblatt et al., 2024"], s11: "Röttger et al., 2024 (XSTest)" },
  thumbnailWords: "Safe, and Helpful?",
};
void statement;
