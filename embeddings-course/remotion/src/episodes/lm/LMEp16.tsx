// LM 16 · Long Context: Positions, Extrapolation and Memory
// s04/s10 angles use the panel's numbers (d = 64, base 10,000, trained length 4,096). s11 shows the real
// Qwen3-0.6B answers. Other charts are schematic.
import React from "react";
import type { EpisodeDefinition } from "../Episode";
import { C, custom, fade, lerp, notebookWith, progress, statement } from "../../templates";
import { OutputChip } from "../../motifs";
import { font, size } from "../../style";
import { usePanelOutput } from "./util";

const SLOW = 1 / Math.pow(10000, 62 / 64);
const S01 = custom((f, at) => {
  const X = (p: number) => 200 + (p / 16000) * 1500;
  const pts = Array.from({ length: 80 }, (_, i) => { const p = (i / 79) * 16000; const y = p < 4096 ? 3 - 0.0001 * p : 2.6 + Math.min(4, (p - 4096) / 1500); return `${X(p)},${800 - y * 80}`; });
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={200} y={180} width={X(4096) - 200} height={640} fill={`${C.primary}14`} />
        <line x1={200} y1={820} x2={1700} y2={820} stroke={C.muted} strokeWidth={3} />
        <polyline points={pts.slice(0, Math.max(2, Math.round(80 * progress(f, at("hand it one"), 60)))).join(" ")} fill="none" stroke={C.secondary} strokeWidth={5} />
      </svg>
      <div style={{ position: "absolute", left: 210, top: 190, fontSize: 32, color: C.primary, opacity: fade(f, 6, 12) }}>trained: 4,096 tokens</div>
      <div style={{ position: "absolute", left: 1400, top: 840, fontSize: 30, color: C.muted }}>position → 16,000</div>
      <div style={{ position: "absolute", left: 200, top: 140, fontSize: 30, color: C.muted }}>loss (schematic)</div>
      <div style={{ position: "absolute", left: 1200, top: 300, fontFamily: font.mono, fontSize: 36, color: C.negative, opacity: fade(f, at("fall apart"), 12) }}>qz#;the the ?? kl…</div>
    </div>
  );
});

const S03 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["cost: attention grows with length²", "First, cost"], ["positions never seen in training", "Second, positions"], ["few long documents to learn from", "Third, data"]].map(([t, cue], i) => (
      <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 300, width: 500, height: 400, borderRadius: "250px 250px 14px 14px", border: `4px solid ${[C.negative, C.secondary, C.tertiary][i]}`, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 40, fontSize: 38, color: C.text, opacity: fade(f, at(cue), 12) }}>{t}</div>
    ))}
  </div>
));

const Angle: React.FC<{ cx: number; f: number; at: number; ang: number; trained: number; label: string }> = ({ cx, f, at, ang, trained, label }) => {
  const t = progress(f, at, 30);
  const a = ang * t;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: fade(f, at - 8, 10) }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={cx} cy={520} r={220} fill="none" stroke={C.panelBorder} strokeWidth={3} />
        <path d={`M ${cx} 520 L ${cx + 220} 520 A 220 220 0 ${trained > Math.PI ? 1 : 0} 0 ${cx + 220 * Math.cos(trained)} ${520 - 220 * Math.sin(trained)} Z`} fill={`${C.primary}33`} />
        <line x1={cx} y1={520} x2={cx + 210 * Math.cos(a)} y2={520 - 210 * Math.sin(a)} stroke={a > trained + 0.01 ? C.negative : C.secondary} strokeWidth={8} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: cx - 220, width: 440, textAlign: "center", top: 790, fontFamily: font.sans, fontSize: 34, color: C.text }}>{label} · {ang.toFixed(2)} rad</div>
    </div>
  );
};
const S04 = custom((f, at) => {
  const tr = 4096 * SLOW;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      <Angle cx={560} f={f} at={at("At positions beyond")} ang={16000 * SLOW} trained={tr} label="position 16,000" />
      <Angle cx={1360} f={f} at={at("squeeze the positions")} ang={(16000 * 4096) / 16000 * SLOW} trained={tr} label="16,000 ÷ 4 (interpolated)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontSize: 34, color: C.primary, opacity: fade(f, at("At positions beyond"), 12) }}>shaded: angles seen in training (slowest pair)</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontSize: 38, color: C.secondary, opacity: fade(f, at("thirty-two thousand"), 12) }}>LLaMA → 32k tokens with short fine-tuning</div>
    </div>
  );
});

const S05 = custom((f, at) => {
  const a = at("treats frequencies differently");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {Array.from({ length: 8 }).map((_, i) => {
        const mode = i < 3 ? "keep" : i > 4 ? "interp" : "blend";
        const speed = 8 - i;
        return (
          <div key={i} style={{ position: "absolute", left: 160 + i * 200, top: 300, width: 160, height: 160, borderRadius: 80, border: `4px solid ${mode === "keep" ? C.primary : mode === "interp" ? C.secondary : C.tertiary}`, opacity: fade(f, a + i * 4, 10) }}>
            <div style={{ position: "absolute", left: 76, top: 10, width: 8, height: 70, background: C.text, transformOrigin: "4px 70px", transform: `rotate(${(f * speed * (mode === "interp" ? 0.25 : mode === "blend" ? 0.6 : 1)) % 360}deg)` }} />
          </div>
        );
      })}
      {[["fast: untouched", 160, C.primary], ["blended", 760, C.tertiary], ["slow: interpolated", 1160, C.secondary]].map(([t, x, c]) => <div key={t as string} style={{ position: "absolute", left: x as number, top: 500, fontSize: 32, color: c as string, opacity: fade(f, a + 30, 12) }}>{t}</div>)}
      <div style={{ position: "absolute", left: 1600, top: 640, fontSize: 32, color: C.text, opacity: fade(f, at("sharpness of attention"), 12) }}>🌡 temperature</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center", fontSize: 38, color: C.text, opacity: fade(f, at("Data matters"), 12) }}>plus well-chosen long documents</div>
    </div>
  );
});

const Pattern: React.FC<{ kind: "full" | "window" | "sparse"; x: number; f: number; at: number }> = ({ kind, x, f, at }) => (
  <div style={{ position: "absolute", left: x, top: 240, opacity: fade(f, at, 12) }}>
    {Array.from({ length: 10 }).map((_, r) => <div key={r} style={{ display: "flex", gap: 3, marginBottom: 3 }}>{Array.from({ length: 10 }).map((__, c) => { const on = c <= r && (kind === "full" || r - c < 3 || (kind === "sparse" && c === 0)); return <div key={c} style={{ width: 30, height: 30, borderRadius: 4, background: on ? `${C.primary}cc` : C.panel }} />; })}</div>)}
    <div style={{ marginTop: 14, fontFamily: font.sans, fontSize: 32, color: C.text, textAlign: "center", width: 330 }}>{kind === "window" ? "sliding window" : kind}</div>
  </div>
);
const S06 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    <Pattern kind="full" x={140} f={f} at={at("restricts which tokens")} />
    <Pattern kind="window" x={560} f={f} at={at("Sliding-window attention")} />
    <Pattern kind="sparse" x={980} f={f} at={at("Sparse patterns")} />
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: fade(f, at("ring"), 12) }}>
      {Array.from({ length: 6 }).map((_, i) => { const a = (i / 6) * Math.PI * 2 + f / 60; return <rect key={i} x={1600 + 170 * Math.cos(a) - 30} y={430 + 170 * Math.sin(a) - 30} width={60} height={60} rx={10} fill={C.secondary} />; })}
    </svg>
    <div style={{ position: "absolute", left: 1460, top: 680, fontSize: 32, color: C.secondary, opacity: fade(f, at("ring"), 12) }}>ring attention across GPUs</div>
  </div>
));

const S07 = custom((f, at) => {
  const models = [["model A", 1, 0.25], ["model B", 0.8, 0.3], ["model C", 1, 0.5]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
      {models.map(([m, cl, ef], i) => (
        <React.Fragment key={m as string}>
          <div style={{ position: "absolute", left: 260 + i * 300, top: 820 - 500 * (cl as number), width: 100, height: lerp(0, 500 * (cl as number), progress(f, at("Harder tests"), 18)), background: C.muted, borderRadius: "8px 8px 0 0" }} />
          <div style={{ position: "absolute", left: 370 + i * 300, top: 820 - 500 * (ef as number), width: 100, height: lerp(0, 500 * (ef as number), progress(f, at("performance dropped"), 18)), background: C.secondary, borderRadius: "8px 8px 0 0" }} />
          <div style={{ position: "absolute", left: 250 + i * 300, top: 840, width: 240, textAlign: "center", fontSize: 30, color: C.text }}>{m}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 260, top: 900, fontSize: 30, color: C.muted, opacity: fade(f, at("Harder tests"), 12) }}>grey: claimed · amber: effective (schematic)</div>
      {["one needle ✓", "several needles", "trace a variable", "aggregate"].map((t, i) => <div key={t} style={{ position: "absolute", left: 1300, top: 280 + i * 100, padding: "12px 22px", borderRadius: 12, border: `3px solid ${i ? C.secondary : C.primary}`, fontSize: 32, color: C.text, opacity: fade(f, at(i ? "multiple needles" : "needle-in-a-haystack") + i * 6, 10) }}>{t}</div>)}
    </div>
  );
});

const S08 = custom((f, at) => (
  <div style={{ position: "absolute", inset: 0, fontFamily: font.sans }}>
    {[["retrieve", "fetch relevant pieces", "Retrieval fetches"], ["recur", "carry a fixed-size state", "Recurrent memory"], ["compress", "summarize old context", "compression summarizes"]].map(([t, s, cue], i) => (
      <div key={t} style={{ position: "absolute", left: 160 + i * 560, top: 320, width: 500, padding: 34, borderRadius: 18, border: `3px solid ${[C.primary, C.secondary, C.tertiary][i]}`, background: C.panel, opacity: fade(f, at(cue), 12) }}>
        <div style={{ fontSize: 46, fontWeight: 700, color: [C.primary, C.secondary, C.tertiary][i] }}>{t}</div><div style={{ fontSize: 34, color: C.text, marginTop: 12 }}>{s}</div>
      </div>
    ))}
  </div>
));

const S09 = statement([{ text: "A context window isn't a memory.", at: 0 }, { text: "test at your lengths, with your tasks", at: "Test long-context", color: "primary", size: size.label + 4 }]);

const S10 = notebookWith(custom((f, at) => {
  const a = at("No: it's about four times");
  return (
    <div style={{ position: "absolute", left: 1400, top: 300, fontFamily: font.sans, opacity: fade(f, a, 12) }}>
      {[["trained max", 4096 * SLOW, C.primary], ["16,000 as is", 16000 * SLOW, C.negative], ["16,000 interpolated", 4096 * SLOW, C.secondary]].map(([l, v, c], i) => (
        <div key={l as string} style={{ marginBottom: 30 }}>
          <div style={{ fontSize: 28, color: C.text }}>{l} · {(v as number).toFixed(2)} rad</div>
          <div style={{ marginTop: 8, height: 34, width: lerp(0, 120 * (v as number), progress(f, a + i * 8, 18)), borderRadius: 8, background: c as string }} />
        </div>
      ))}
    </div>
  );
}), { width: 1150 });

const SideNeedle: React.FC = () => {
  const out = usePanelOutput();
  const rows = out.map((l) => l.match(/^([\d.]+)\s+(\d+)\s+(.*)$/)).filter(Boolean) as RegExpMatchArray[];
  const Inner = custom((f, at) => (
    <div style={{ position: "absolute", left: 1420, top: 240, fontFamily: font.sans }}>
      {rows.map((m, i) => (
        <div key={i} style={{ marginBottom: 26, width: 460, padding: 20, borderRadius: 12, border: `3px solid ${m[3].includes("7419") ? C.primary : C.negative}`, opacity: fade(f, at("Almost certainly") + i * 8, 10) }}>
          <div style={{ fontSize: 30, color: C.muted }}>depth {Math.round(Number(m[1]) * 100)}% · {m[2]} tokens</div>
          <div style={{ fontFamily: font.mono, fontSize: 34, color: C.text }}>{m[3].trim()} {m[3].includes("7419") ? "✓" : "✗"}</div>
        </div>
      ))}
      <OutputChip text="Qwen3-0.6B · greedy" at={at("Almost certainly") + 20} left={0} top={420} />
    </div>
  ));
  return rows.length ? <Inner /> : null;
};
const S11 = notebookWith(SideNeedle, { width: 1150 });

export const lmEp16: EpisodeDefinition = {
  scenes: { s01: S01, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07, s08: S08, s09: S09, s10: S10, s11: S11 },
  keyScene: "s04",
  recapLabels: ["Cost, unseen positions, scarce data", "Interpolation, YaRN, sparse attention", "Effective context ≪ claimed"],
  citations: { s04: "Chen et al., 2023 (position interpolation)", s05: ["Peng et al., 2024 (YaRN)", "Fu et al., 2024"], s06: ["Beltagy et al., 2020", "Jiang et al., 2023", "Liu et al., 2024"], s07: ["Hsieh et al., 2024 (RULER)", "Liu et al., 2024"], s08: "Liu et al., 2025 (survey)" },
  thumbnailWords: "Reading Long Texts",
};
