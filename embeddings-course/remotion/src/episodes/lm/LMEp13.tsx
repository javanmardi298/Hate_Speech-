// LM 13 · What Language Models Know About Language
// s09/s10 side pictures show the real GPT-2 results (handson). Other charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const Balance: React.FC<{ f: number; at: number; tilt: number; left: number; top: number; labels: [string, string] }> = ({ f, at, tilt, left, top, labels }) => {
  const t = tilt * progress(f, at, 25);
  return (
    <div style={{ position: "absolute", left, top, width: 600, height: 300, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 290, top: 120, width: 20, height: 180, background: C.muted }} />
      <div style={{ position: "absolute", left: 0, top: 110, width: 600, height: 10, background: C.text, transform: `rotate(${t}deg)` }}>
        <div style={{ position: "absolute", left: -10, top: 20, width: 200, textAlign: "center", fontSize: 34, color: C.primary }}>{labels[0]}</div>
        <div style={{ position: "absolute", right: -10, top: 20, width: 200, textAlign: "center", fontSize: 34, color: C.negative }}>{labels[1]}</div>
      </div>
    </div>
  );
};

const S01 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {["The keys to the cabinet are on the table.", "The keys to the cabinet is on the table."].map((s, i) => (
      <div key={s} style={{ position: "absolute", left: 0, right: 0, top: 200 + i * 90, textAlign: "center", fontFamily: font.mono, fontSize: 44, color: i ? C.muted : C.text, opacity: fade(f, at("differ in a single word") + i * 8, 12) }}>{s}</div>
    ))}
    <Balance f={f} at={at("compare the probabilities")} tilt={-10} left={660} top={420} labels={["are", "is"]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: font.mono, fontSize: 46, color: C.primary, opacity: fade(f, at("reliably prefers"), 12) }}>P(are) &gt; P(is)</div>
  </div>
));

const S03 = custom((f, at) => {
  const a = at("subject-verb agreement"), att = at("attractors");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 300, display: "flex", gap: 30, fontFamily: font.mono, fontSize: 48 }}>
        {["The", "keys", "to", "the", "cabinet", "are"].map((w, i) => <span key={i} style={{ color: w === "keys" || w === "are" ? C.primary : w === "cabinet" ? C.secondary : C.text, opacity: fade(f, a + i * 4, 10) }}>{w}</span>)}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, a + 30, 12) }}>
        <path d="M 330 290 C 450 180, 820 180, 940 290" fill="none" stroke={C.primary} strokeWidth={5} />
        <path d="M 770 370 L 920 370" fill="none" stroke={C.secondary} strokeWidth={4} strokeDasharray="10 8" opacity={fade(f, att, 12)} />
      </svg>
      <div style={{ position: "absolute", left: 640, top: 400, fontSize: 32, color: C.secondary, opacity: fade(f, att, 12) }}>attractor tugs at the verb</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, att + 15, 12) }}>
        <line x1={1200} y1={820} x2={1760} y2={820} stroke={C.muted} strokeWidth={3} />
        {[0.05, 0.15, 0.3, 0.42].map((v, i) => <rect key={i} x={1220 + i * 135} y={820 - 500 * v} width={100} height={500 * v} rx={8} fill={C.negative} opacity={fade(f, att + 15 + i * 6, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: 1200, top: 840, fontSize: 30, color: C.muted, opacity: fade(f, att + 15, 12) }}>errors vs number of attractors (schematic)</div>
      <div style={{ position: "absolute", left: 160, top: 700, fontFamily: font.mono, fontSize: 38, color: C.tertiary, opacity: fade(f, at("colorless green"), 12) }}>colorless green ideas sleep furiously</div>
      <div style={{ position: "absolute", left: 160, top: 770, fontSize: 34, color: C.primary, opacity: fade(f, at("tracking syntax"), 12) }}>meaningless, still agreement ✓</div>
    </div>
  );
});

const S04 = custom((f, at) => {
  const groups: [string, number][] = [["agreement", 0.95], ["argument structure", 0.8], ["islands", 0.5], ["negative polarity items", 0.6], ["quantifiers", 0.55]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 170, fontSize: 36, color: C.muted, opacity: fade(f, at("sixty-seven sets"), 12) }}>67 sets × 1,000 minimal pairs · 12 areas</div>
      {groups.map(([g, v], i) => (
        <div key={g} style={{ position: "absolute", left: 160, top: 260 + i * 130, display: "flex", alignItems: "center", gap: 20, opacity: fade(f, at("sixty-seven sets") + 10 + i * 6, 10) }}>
          <div style={{ width: 420, fontSize: 36, color: C.text }}>{g}</div>
          <div style={{ display: "flex", gap: 8 }}>{Array.from({ length: 12 }).map((_, k) => <div key={k} style={{ width: 70, height: 70, borderRadius: 8, background: `rgba(79,209,197,${0.15 + 0.85 * v * (0.85 + 0.15 * Math.sin(k + i))})` }} />)}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 160, top: 920, fontSize: 32, color: C.secondary, opacity: fade(f, at("substantial, and uneven"), 12) }}>substantial, and uneven (brightness schematic)</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const w = ["The", "horse", "raced", "past", "the", "barn", "fell."];
  const hum = [0.2, 0.25, 0.3, 0.2, 0.15, 0.25, 1];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 200, top: 800, display: "flex", gap: 0 }}>
        {w.map((x, i) => <div key={i} style={{ width: 220, textAlign: "center", fontFamily: font.mono, fontSize: 40, color: i === 6 ? C.secondary : C.text, opacity: fade(f, i * 4, 10) }}>{x}</div>)}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("people slow down"), 12) }}>
        <polyline points={hum.map((h, i) => `${310 + i * 220},${760 - h * 400}`).join(" ")} fill="none" stroke={C.tertiary} strokeWidth={5} />
      </svg>
      {hum.map((h, i) => <div key={i} style={{ position: "absolute", left: 330 + i * 220, top: 760 - h * 300, width: 60, height: lerp(0, h * 300, progress(f, at("surprisal spikes there") + i * 4, 15)), background: `${C.secondary}aa`, borderRadius: "6px 6px 0 0" }} />)}
      <div style={{ position: "absolute", left: 200, top: 200, fontSize: 34, color: C.tertiary, opacity: fade(f, at("people slow down"), 12) }}>reading time (human)</div>
      <div style={{ position: "absolute", left: 200, top: 250, fontSize: 34, color: C.secondary, opacity: fade(f, at("surprisal spikes there"), 12) }}>surprisal (model)</div>
      <div style={{ position: "absolute", left: 1400, top: 200, fontSize: 30, color: C.muted, opacity: fade(f, at("people slow down"), 12) }}>(schematic)</div>
    </div>
  );
});

const S06 = custom((f, at) => {
  const X = (x: number) => 300 + x * 1300, Y = (y: number) => 820 - y * 500;
  const pts = Array.from({ length: 12 }, (_, i) => { const x = i / 11; return [x, 0.2 + 0.7 * x - (x > 0.6 ? 1.6 * (x - 0.6) ** 1.5 : 0)]; });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={300} y1={820} x2={1600} y2={820} stroke={C.muted} strokeWidth={3} /><line x1={300} y1={820} x2={300} y2={300} stroke={C.muted} strokeWidth={3} />
        {pts.map(([x, y], i) => <circle key={i} cx={X(x)} cy={Y(y)} r={11} fill={x > 0.6 ? C.secondary : C.primary} opacity={fade(f, at(x > 0.6 ? "found a twist" : "predicts human reading") + i * 4, 10)} />)}
      </svg>
      <div style={{ position: "absolute", left: 1250, top: 840, fontSize: 30, color: C.muted }}>model quality →</div>
      <div style={{ position: "absolute", left: 310, top: 260, fontSize: 30, color: C.muted }}>fit to human reading times (schematic)</div>
      <div style={{ position: "absolute", left: 1150, top: 330, width: 500, fontSize: 32, color: C.secondary, opacity: fade(f, at("found a twist"), 12) }}>largest models: worse fit</div>
    </div>
  );
});

const S07 = custom((f, at) => {
  const a = at("Formal competence"), k = at("Julie Kallini"), b = at("One gap is undisputed");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <div style={{ position: "absolute", left: 160, top: 200, width: 440, height: 440, borderRadius: "50%", border: `4px solid ${C.primary}`, background: `${C.primary}22`, opacity: fade(f, a, 12) }} />
      <div style={{ position: "absolute", left: 440, top: 260, width: 400, height: 400, borderRadius: "50%", border: `4px dashed ${C.secondary}`, opacity: fade(f, at("Functional competence"), 12) }} />
      <div style={{ position: "absolute", left: 200, top: 680, width: 300, fontSize: 30, color: C.primary, opacity: fade(f, a, 12) }}>formal: rules and patterns</div>
      <div style={{ position: "absolute", left: 560, top: 680, width: 340, fontSize: 30, color: C.secondary, opacity: fade(f, at("Functional competence"), 12) }}>functional: reasoning, world, social use</div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, k, 12) }}>
        <line x1={1050} y1={720} x2={1800} y2={720} stroke={C.muted} strokeWidth={3} />
        {[[C.primary, 2.6], [C.secondary, 1.6], [C.tertiary, 1.3]].map(([c, s], i) => <polyline key={i} points={Array.from({ length: 20 }, (_, j) => `${1050 + j * 38},${300 + 400 * (1 - Math.exp(-j / ((s as number) * 4)))}`).join(" ")} fill="none" stroke={c as string} strokeWidth={4} opacity={fade(f, k + 20 + i * 10, 10)} />)}
      </svg>
      {["English", "reversed English", "count-based order"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1500, top: 300 + i * 50, fontSize: 28, color: [C.primary, C.secondary, C.tertiary][i], opacity: fade(f, k + 20 + i * 10, 10) }}>{t}</div>)}
      <div style={{ position: "absolute", left: 1050, top: 740, fontSize: 28, color: C.muted, opacity: fade(f, k + 20, 10) }}>loss over training (schematic): impossible languages learned more slowly</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 36, color: C.text, opacity: fade(f, b, 12) }}>children: tens of millions of words · models: trillions</div>
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontSize: size.heading, fontWeight: 700, color: C.text, opacity: fade(f, 6, 15) }}>Fluent isn't the same as understanding.</div>
    {["it understands everything", "it's just autocomplete"].map((t, i) => <div key={t} style={{ position: "absolute", left: 300 + i * 700, top: 440, padding: "24px 32px", borderRadius: 30, border: `3px solid ${C.muted}`, fontSize: 38, color: C.text, opacity: fade(f, at(i ? "just autocomplete" : "it writes perfectly"), 12) * (1 - 0.7 * fade(f, at("Careful minimal-pair"), 15)) }}>{t}</div>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontSize: 38, color: C.primary, opacity: fade(f, at("something in between"), 12) }}>substantial, uneven, measured one phenomenon at a time</div>
  </div>
));

const SidePairs: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/(True|False) (-?[\d.]+)/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1250, top: 240, fontFamily: font.sans }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 40, padding: 22, width: 600, borderRadius: 14, border: `3px solid ${m[1] === "True" ? C.primary : C.negative}`, opacity: fade(f, at("Very likely in the first") + i * 12, 12) }}>
          <div style={{ fontSize: 30, color: C.muted }}>{["keys … are / is", "author … laughs / laugh"][i]}</div>
          <div style={{ fontSize: 40, color: C.text }}>Δ log p = {m[2]} {m[1] === "True" ? "✓" : "✗"}</div>
        </div>
      ))}
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const SideFell: React.FC = () => {
  const out = usePanelOutput();
  const bits = out.map((l) => Number((l.match(/([\d.]+) bits/) ?? [])[1])).filter((x) => !Number.isNaN(x));
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1300, top: 260, fontFamily: font.sans }}>
      {bits.map((b, i) => (
        <div key={i} style={{ display: "inline-block", marginRight: 60, verticalAlign: "bottom", opacity: fade(f, at("In the garden-path version") + i * 10, 12) }}>
          <div style={{ width: 140, height: lerp(0, 22 * b, progress(f, at("In the garden-path version") + i * 10, 18)), background: i ? C.primary : C.secondary, borderRadius: "10px 10px 0 0" }} />
          <div style={{ width: 160, fontSize: 28, color: C.text, marginTop: 8 }}>{i ? "unambiguous" : "garden path"} · {b} bits</div>
        </div>
      ))}
    </div>
  ));
  return bits.length ? <Inner /> : null;
};
const S09 = notebookWith(SidePairs, { width: 1150 });
const S10 = notebookWith(SideFell, { width: 1150 });

export const lmEp13: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10 },
  keyScene: "s01",
  recapLabels: ["Grammar: substantial and uneven", "Surprisal tracks human reading", "Formal vs functional competence"],
  citations: { s03: ["Linzen, Dupoux & Goldberg, 2016", "Gulordava et al., 2018"], s04: "Warstadt et al., 2020 (BLiMP)", s05: ["Hale, 2001", "Levy, 2008"], s06: ["Wilcox et al., 2020", "Oh & Schuler, 2023"], s07: ["Mahowald et al., 2024", "Kallini et al., 2024"], s09: "Marvin & Linzen, 2018" },
  thumbnailWords: "Grammar Inside?",
};
void statement;
