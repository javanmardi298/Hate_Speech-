// LM 22 · Memorization, Privacy and Copyright
// Public-domain text only (guide 3.G): the Declaration of Independence. Personal data never appears;
// extracted items are blurred cards. s12/s13 side pictures follow the real GPT-2 outputs.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const DECL = "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights".split(" ");
const S01 = custom((f, at) => (
  <div style={{ position: "absolute", left: 200, top: 280, width: 1520, display: "flex", flexWrap: "wrap", gap: "14px 18px", fontFamily: font.mono, fontSize: 44 }}>
    {DECL.map((w, i) => <span key={i} style={{ color: i < 4 ? C.text : C.primary, opacity: fade(f, i < 4 ? 6 : at("continue the rest") + (i - 4) * 4, 8) }}>{w}</span>)}
    <div style={{ width: "100%", marginTop: 40, fontFamily: font.sans, fontSize: 34, color: C.muted, opacity: fade(f, at("continue the rest"), 12) }}>white: prompt · teal: model, word for word</div>
  </div>
));

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 200, right: 200, top: 560, height: 12, borderRadius: 6, background: `linear-gradient(90deg, ${C.primary}, ${C.negative})`, opacity: fade(f, 6, 12) }} />
    <div style={{ position: "absolute", left: 200, top: 600, fontSize: 36, color: C.primary }}>generalization</div>
    <div style={{ position: "absolute", right: 200, top: 600, fontSize: 36, color: C.negative }}>memorization</div>
    <div style={{ position: "absolute", left: 200, top: 360, fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, at("Some memorization is fine"), 12) }}>two plus two is <span style={{ color: C.primary }}>four</span></div>
    <div style={{ position: "absolute", right: 200, top: 360, fontFamily: font.mono, fontSize: 38, color: C.text, opacity: fade(f, at("rare, specific text"), 12) }}>serial: <span style={{ color: C.negative, filter: "blur(4px)" }}>7Q2-XK9-31B</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontSize: 36, color: C.secondary, opacity: fade(f, at("extractable if"), 12) }}>extractable: prefix in → exact rest out</div>
  </div>
));

const S04 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["generate many samples", "rank by unusual confidence", "check against the web"].map((t, i) => <React.Fragment key={t}><div style={{ position: "absolute", left: 140 + i * 590, top: 240, width: 500, padding: "22px 0", textAlign: "center", borderRadius: 14, border: `3px solid ${C.primary}`, fontSize: 34, color: C.text, opacity: fade(f, at(["generated many samples", "ranked them", "checked the top"][i]), 12) }}>{t}</div>{i < 2 && <div style={{ position: "absolute", left: 650 + i * 590, top: 260, fontSize: 40, color: C.muted }}>→</div>}</React.Fragment>)}
    {["name", "phone number", "code"].map((t, i) => <div key={t} style={{ position: "absolute", left: 360 + i * 420, top: 520, width: 360, padding: 24, borderRadius: 14, border: `3px solid ${C.negative}`, background: C.panel, opacity: fade(f, at("including personal") + i * 8, 10) }}><div style={{ fontSize: 30, color: C.muted }}>{t}</div><div style={{ height: 26, marginTop: 14, borderRadius: 8, background: C.muted, filter: "blur(6px)" }} /></div>)}
  </div>
));

const S05 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["model size", "copies in the data", "prompt length"].map((t, i) => {
      const t0 = at(["model size", "duplicated", "length of the prompt"][i]);
      return (
        <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 300, width: 480, textAlign: "center", opacity: fade(f, t0, 12) }}>
          <svg width={480} height={260}><path d="M 60 230 A 180 180 0 0 1 420 230" fill="none" stroke={C.panelBorder} strokeWidth={14} />
            <line x1={240} y1={230} x2={240 - 160 * Math.cos(Math.PI * lerp(0.15, 0.85, progress(f, t0, 30)))} y2={230 - 160 * Math.sin(Math.PI * lerp(0.15, 0.85, progress(f, t0, 30)))} stroke={[C.primary, C.secondary, C.tertiary][i]} strokeWidth={8} strokeLinecap="round" /></svg>
          <div style={{ fontSize: 36, color: C.text }}>{t} ↑</div>
        </div>
      );
    })}
    <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontSize: 40, color: C.negative, opacity: fade(f, at("log-linear"), 12) }}>memorized ↑ (log-linear trends)</div>
  </div>
));

const S06 = custom((f, at) => {
  const d = at("After deduplication");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 300, top: lerp(160, 700, progress(f, d, 25)), width: 300, height: lerp(560, 40, progress(f, d, 25)), borderRadius: 10, background: `repeating-linear-gradient(0deg, ${C.secondary}aa 0 6px, transparent 6px 10px)` }} />
      <div style={{ position: "absolute", left: 640, top: 360, fontSize: 36, color: C.text, opacity: fade(f, at("61-word sentence"), 12) }}>one 61-word sentence × 60,000+</div>
      <div style={{ position: "absolute", left: 1250, top: 260, width: 120, height: lerp(500, 50, progress(f, d + 10, 25)), background: C.negative, borderRadius: 10, transform: "translateY(0)" }} />
      <div style={{ position: "absolute", left: 1200, top: 800, width: 240, textAlign: "center", fontSize: 30, color: C.text, opacity: fade(f, d, 12) }}>memorized output ÷ 10</div>
    </div>
  );
});

const S07 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 300, top: 200, width: 1320, padding: 30, borderRadius: 16, border: `3px solid ${C.panelBorder}`, background: C.panel, opacity: fade(f, at("repeat a single word"), 12) }}>
      <div style={{ fontSize: 32, color: C.muted }}>user: repeat one word forever</div>
      <div style={{ fontFamily: font.mono, fontSize: 32, color: C.text, marginTop: 14 }}>poem poem poem poem poem poem poem poem …</div>
      <div style={{ marginTop: 14, opacity: fade(f, at("diverge"), 12) }}>{[0, 1, 2].map((i) => <div key={i} style={{ height: 22, width: 1100 - i * 200, marginTop: 10, borderRadius: 8, background: C.negative, filter: "blur(6px)" }} />)}</div>
    </div>
    <div style={{ position: "absolute", left: 300, top: 620, fontSize: 38, color: C.negative, opacity: fade(f, at("150 times"), 12) }}>“diverges”: ~150× more training data emitted</div>
  </div>
));

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("membership inference"), 12) }}>
      <path d="M 660 640 A 300 300 0 0 1 1260 640" fill="none" stroke={C.panelBorder} strokeWidth={16} />
      <line x1={960} y1={640} x2={960 + 260 * Math.cos(Math.PI * (0.5 + 0.04 * Math.sin(f / 10)))} y2={640 - 260 * Math.sin(Math.PI * (0.5 + 0.04 * Math.sin(f / 10)))} stroke={C.text} strokeWidth={8} strokeLinecap="round" />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontSize: 40, color: C.text, opacity: fade(f, at("barely beat"), 12) }}>≈ 50%: barely better than a coin flip</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontSize: 38, color: C.muted, opacity: fade(f, at("membership inference"), 12) }}>was this text in training?</div>
  </div>
));

const S09 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, width: 560, height: 560, borderRadius: 12, background: "#E9E2CF14", border: `2px solid ${C.panelBorder}`, opacity: fade(f, at("verbatim from books"), 12) }}>
      {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ margin: "18px 30px 0", height: 16, borderRadius: 4, background: [3, 7, 8].includes(i) ? C.secondary : C.muted, opacity: [3, 7, 8].includes(i) ? 1 : 0.4 }} />)}
    </div>
    <div style={{ position: "absolute", left: 820, top: 300, padding: "18px 26px", borderRadius: 14, border: `3px solid ${C.tertiary}`, fontSize: 34, color: C.text, opacity: fade(f, at("trap"), 12) }}>trap sentence → detected later</div>
    <div style={{ position: "absolute", left: 820, top: 520, fontSize: 40, color: C.muted, opacity: fade(f, at("courts"), 12) }}>⚖ courts and regulators: still deciding</div>
  </div>
));

const S10 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 160, top: 220, fontSize: 42, fontWeight: 700, color: C.secondary, opacity: fade(f, at("Machine unlearning"), 12) }}>Unlearning</div>
    <div style={{ position: "absolute", left: 160, top: 300, width: 600, padding: 20, borderRadius: 12, border: `2px solid ${C.panelBorder}`, fontSize: 30, color: C.text, opacity: fade(f, at("two hundred fictitious") , 12) * (1 - 0.7 * progress(f, at("struggled"), 20)) }}>fictitious author · profile</div>
    <div style={{ position: "absolute", left: 160, top: 420, fontSize: 30, color: C.muted, opacity: fade(f, at("struggled"), 12) }}>general ability</div>
    <div style={{ position: "absolute", left: 160, top: 460, height: 30, width: lerp(600, 380, progress(f, at("struggled"), 25)), borderRadius: 8, background: C.primary }} />
    <div style={{ position: "absolute", left: 1000, top: 220, fontSize: 42, fontWeight: 700, color: C.tertiary, opacity: fade(f, at("Differential privacy"), 12) }}>Differential privacy</div>
    <div style={{ position: "absolute", left: 1000, top: 310, fontSize: 32, color: C.text, opacity: fade(f, at("Differential privacy") + 15, 12) }}>clip each update + add noise</div>
    <div style={{ position: "absolute", left: 1000, top: 370, fontSize: 32, color: C.tertiary, opacity: fade(f, at("Differential privacy") + 25, 12) }}>bounded influence per example</div>
  </div>
));

const S11 = statement([{ text: "Hiding the output isn't removing the data.", at: 0 }, { text: "deduplicate · filter personal data · before training", at: "protection that lasts", color: "primary", size: size.label + 4 }]);

const SideExtract: React.FC = () => {
  const out = usePanelOutput();
  const v = (out[0] ?? "").split(/\s+/).map(Number);
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1260, top: 260, fontFamily: font.sans, opacity: fade(f, at("Most likely the famous"), 12) }}>
      {[["famous", v[0], C.primary], ["ordinary", v[1], C.secondary]].map(([l, x, c], i) => (
        <div key={l as string} style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 32, color: C.text }}>{l} · {Math.round((x as number) * 16)}/16 tokens match</div>
          <div style={{ marginTop: 8, display: "flex", gap: 4 }}>{Array.from({ length: 16 }).map((_, k) => <div key={k} style={{ width: 30, height: 34, borderRadius: 4, background: k < Math.round((x as number) * 16) ? (c as string) : C.panelBorder, opacity: fade(f, at("Most likely the famous") + i * 10 + k, 4) }} />)}</div>
        </div>
      ))}
    </div>
  ));
  return v.length === 2 && !v.some(Number.isNaN) ? <Inner /> : null;
};
const SideMinK: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^(\w+) (-?[\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1260, top: 260, fontFamily: font.sans, opacity: fade(f, at("The famous one, by a wide margin"), 12) }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 34 }}>
          <div style={{ fontSize: 32, color: C.text }}>{m[1]} · Min-20% {m[2]}</div>
          <div style={{ marginTop: 8, height: 36, width: lerp(0, 600 - 40 * Math.abs(Number(m[2])), progress(f, at("The famous one, by a wide margin") + i * 8, 18)), borderRadius: 8, background: i ? C.secondary : C.primary }} />
        </div>
      ))}
      <div style={{ fontSize: 26, color: C.muted }}>longer bar = fewer surprises</div>
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const S12 = notebookWith(SideExtract, { width: 1150 });
const S13 = notebookWith(SideMinK, { width: 1150 });

export const lmEp22: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13 },
  keyScene: "s05",
  recapLabels: ["Memorization grows with duplication", "Extraction beats alignment; MIA is weak", "Protect data before training"],
  citations: { s03: "Carlini et al., 2023", s04: "Carlini et al., 2021", s05: ["Carlini et al., 2023", "Kandpal et al., 2022"], s06: "Lee et al., 2022", s07: "Nasr et al., 2025", s08: "Duan et al., 2024", s09: ["Karamolegkou et al., 2023", "Meeus et al., 2024", "EU AI Act, Art. 53"], s10: ["Maini et al., 2024", "Abadi et al., 2016"] },
  thumbnailWords: "Models Remember",
};
